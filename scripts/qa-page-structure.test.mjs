import { describe, expect, it } from 'vitest';
import { pageStructureProblems } from './qa-page-structure.mjs';

const procedure = (overrides = {}) => {
  const {
    note = '> Based on office documents retrieved on August 11, 2026.',
    body = '## Where to go\n\nCity Hall.\n\n### Hours\n\nWeekdays.',
    sources = '## Sources\n\n- [Charter](https://example.gov.ph)',
  } = overrides;
  return ['# Do a thing — Example City', 'Do a thing.', note, body, sources]
    .filter(Boolean)
    .join('\n\n');
};

describe('pageStructureProblems', () => {
  it('accepts a procedure guide with LF or CRLF line endings', () => {
    expect(pageStructureProblems(procedure())).toEqual([]);
    expect(pageStructureProblems(procedure().replace(/\n/g, '\r\n'))).toEqual(
      []
    );
  });

  it('accepts a referral page with a dated closing source section', () => {
    const page = [
      '# Find a thing — Example City',
      'Find a thing.',
      '## Where to start',
      'Ask the office.',
      '## Source scope',
      'Records captured in August 2026.',
    ].join('\n\n');
    expect(pageStructureProblems(page)).toEqual([]);
  });

  it('requires a full date in the source note', () => {
    expect(
      pageStructureProblems(procedure({ note: '> Based on office documents.' }))
    ).toEqual(['Source note must give a full date (Month D, YYYY)']);
  });

  it('requires Sources as the last section of a procedure guide', () => {
    expect(
      pageStructureProblems(procedure({ sources: '## Notes\n\nCall first.' }))
    ).toEqual(['Last section must be "## Sources", not "Notes"']);
  });

  it('requires provenance when there is no source note', () => {
    expect(pageStructureProblems(procedure({ note: '' }))).toEqual([
      '"## Sources" must state when its sources were dated',
    ]);
    expect(
      pageStructureProblems(
        procedure({ note: '', sources: '## Contact\n\nCall first.' })
      )
    ).toHaveLength(1);
  });

  it('rejects extra titles, skipped levels, and formatted headings', () => {
    const body = '# Second title\n\n#### Deep\n\n## **Bold** [link](/x)';
    expect(pageStructureProblems(procedure({ body }))).toEqual([
      'Page must start with exactly one # title',
      'Skipped heading level before "Deep"',
      'Formatting, link, or emoji in heading "**Bold** [link](/x)"',
    ]);
  });

  it('rejects horizontal rules but ignores headings inside code fences', () => {
    expect(
      pageStructureProblems(procedure({ body: '## Where to go\n\n---' }))
    ).toEqual(['Remove --- horizontal rules; headings separate sections']);
    const fenced = '## Example\n\n```markdown\n# Not a title\n```';
    expect(pageStructureProblems(procedure({ body: fenced }))).toEqual([]);
  });
});
