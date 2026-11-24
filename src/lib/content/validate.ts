// --------------------------------JavaScript----------------------------------
// Build-time checks on CMS content (ticket T-003). Errors fail the build so bad
// content never ships.

// Public Properties:
/** A CMS document as returned by Sanity: an id, a type, then its fields. */
export interface ContentDocument {
  _id: string;
  _type: string;
  [field: string]: unknown;
}

/** Per document type: fields that must have a value. References are checked on every field automatically. */
export type ContentRules = Record<string, { required: string[] }>;

export interface ContentReport {
  /** Problems that fail the build. */
  errors: string[];
  /** Open questions for the clinic, recorded in a document's `clinicQuestion` field. Must be cleared before launch (T-052). */
  warnings: string[];
}

// Functions:
/**
 * Every `_ref` anywhere inside a value, at any depth. Uploaded image and file
 * assets (ids starting `image-` or `file-`) are skipped: they live in Sanity's
 * asset store, not in the document set being validated.
 */
function referencesIn(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(referencesIn);
  if (!value || typeof value !== 'object') return [];
  const record = value as Record<string, unknown>;
  const own =
    typeof record._ref === 'string' && !/^(image|file)-/.test(record._ref)
      ? [record._ref]
      : [];
  return [...own, ...Object.values(record).flatMap(referencesIn)];
}

function isEmpty(value: unknown): boolean {
  return (
    value === undefined ||
    value === null ||
    (typeof value === 'string' && value.trim() === '')
  );
}

/** Checks every document against the rules for its type. */
export function validateContent(
  documents: ContentDocument[],
  rules: ContentRules
): ContentReport {
  const report: ContentReport = { errors: [], warnings: [] };
  const ids = new Set(documents.map((document) => document._id));
  for (const document of documents) {
    if (!isEmpty(document.clinicQuestion))
      report.warnings.push(
        `${document._type} "${document._id}" needs clinic input: ${document.clinicQuestion}`
      );

    for (const field of rules[document._type]?.required ?? []) {
      if (isEmpty(document[field]))
        report.errors.push(
          `${document._type} "${document._id}" is missing required field "${field}"`
        );
    }
    for (const [field, value] of Object.entries(document)) {
      for (const target of referencesIn(value)) {
        if (!ids.has(target))
          report.errors.push(
            `${document._type} "${document._id}" field "${field}" points to missing document "${target}"`
          );
      }
    }
  }
  return report;
}
