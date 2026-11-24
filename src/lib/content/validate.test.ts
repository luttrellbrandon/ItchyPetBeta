import { describe, expect, it } from 'vitest';
import { validateContent, type ContentRules } from './validate';

const rules: ContentRules = {
  location: { required: ['name', 'phone'] },
  teamMember: { required: ['name'] }
};

describe('validateContent', () => {
  it('reports a missing required field with the document and field name', () => {
    const report = validateContent(
      [{ _id: 'loc-rockledge', _type: 'location', name: 'Rockledge' }],
      rules
    );
    expect(report.errors).toEqual([
      'location "loc-rockledge" is missing required field "phone"'
    ]);
  });

  it('reports a reference to a document that does not exist', () => {
    const report = validateContent(
      [
        {
          _id: 'dr-doerr',
          _type: 'teamMember',
          name: 'Dr. Katherine Doerr',
          location: { _ref: 'loc-missing' }
        }
      ],
      rules
    );
    expect(report.errors).toEqual([
      'teamMember "dr-doerr" field "location" points to missing document "loc-missing"'
    ]);
  });

  it('lists unresolved clinic questions as warnings without failing', () => {
    const report = validateContent(
      [
        {
          _id: 'loc-rockledge',
          _type: 'location',
          name: 'Rockledge',
          phone: '(407) 986-3376',
          clinicQuestion: 'Wednesday/Thursday closing time: 4:30 or 3:30?'
        }
      ],
      rules
    );
    expect(report.errors).toEqual([]);
    expect(report.warnings).toEqual([
      'location "loc-rockledge" needs clinic input: Wednesday/Thursday closing time: 4:30 or 3:30?'
    ]);
  });

  it('finds broken references nested inside arrays and objects', () => {
    const report = validateContent(
      [
        {
          _id: 'page-about',
          _type: 'page',
          relatedTeam: [{ _key: 'a', member: { _ref: 'dr-gone' } }]
        }
      ],
      rules
    );
    expect(report.errors).toEqual([
      'page "page-about" field "relatedTeam" points to missing document "dr-gone"'
    ]);
  });

  it('ignores references to uploaded image and file assets', () => {
    const report = validateContent(
      [
        {
          _id: 'page-about',
          _type: 'page',
          heroImage: { asset: { _ref: 'image-abc123-1200x800-jpg' } },
          handout: { asset: { _ref: 'file-def456-pdf' } }
        }
      ],
      rules
    );
    expect(report.errors).toEqual([]);
  });

  it('accepts a reference to a document in the set', () => {
    const report = validateContent(
      [
        {
          _id: 'loc-altamonte',
          _type: 'location',
          name: 'Altamonte Springs',
          phone: '(407) 986-3376'
        },
        {
          _id: 'dr-doerr',
          _type: 'teamMember',
          name: 'Dr. Katherine Doerr',
          location: { _ref: 'loc-altamonte' }
        }
      ],
      rules
    );
    expect(report.errors).toEqual([]);
  });
});
