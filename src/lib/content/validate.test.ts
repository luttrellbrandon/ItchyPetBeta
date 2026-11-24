import { describe, expect, it } from 'vitest';
import { validateContent, type ContentRules } from './validate';

const rules: ContentRules = {
  location: { required: ['name', 'phone'] },
  teamMember: { required: ['name'], references: ['location'] }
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
