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

/** Per document type: fields that must have a value. */
export type ContentRules = Record<
  string,
  { required: string[]; references?: string[] }
>;

export interface ContentReport {
  /** Problems that fail the build. */
  errors: string[];
  /** Open questions for the clinic, recorded in a document's `clinicQuestion` field. Must be cleared before launch (T-052). */
  warnings: string[];
}

// Functions:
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

    const rule = rules[document._type];
    if (!rule) continue;
    for (const field of rule.required) {
      if (isEmpty(document[field]))
        report.errors.push(
          `${document._type} "${document._id}" is missing required field "${field}"`
        );
    }
    for (const field of rule.references ?? []) {
      const target = (document[field] as { _ref?: string } | undefined)?._ref;
      if (target && !ids.has(target))
        report.errors.push(
          `${document._type} "${document._id}" field "${field}" points to missing document "${target}"`
        );
    }
  }
  return report;
}
