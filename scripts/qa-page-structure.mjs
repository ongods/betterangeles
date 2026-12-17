// Structural rules for resident-facing pages (docs/starter/CONTENT-GUIDE.md,
// Section 3). Returns a list of problems so the caller can report them all.

const MONTHS =
  'January|February|March|April|May|June|July|August|September|October|November|December';
const FULL_DATE = new RegExp(`\\b(?:${MONTHS}) \\d{1,2}, \\d{4}\\b`);
const MONTH_YEAR = new RegExp(`\\b(?:${MONTHS})(?: \\d{1,2},)? \\d{4}\\b`);
const CLOSING_SOURCE_HEADINGS = new Set(['Source', 'Sources', 'Source scope']);

const headingsOf = lines => {
  const headings = [];
  let inFence = false;
  lines.forEach((line, index) => {
    if (/^(```|~~~)/.test(line)) inFence = !inFence;
    const match = !inFence && /^(#{1,6})\s+(.*)$/.exec(line);
    if (match) {
      headings.push({ level: match[1].length, text: match[2], index });
    }
  });
  return headings;
};

const headingProblems = headings => {
  const problems = [];
  const titles = headings.filter(heading => heading.level === 1);
  if (titles.length !== 1 || headings[0]?.level !== 1) {
    problems.push('Page must start with exactly one # title');
  }
  let previous = 1;
  for (const { level, text } of headings) {
    if (level > previous + 1) {
      problems.push(`Skipped heading level before "${text}"`);
    }
    if (/[*_`[\]]/.test(text) || /\p{Extended_Pictographic}/u.test(text)) {
      problems.push(`Formatting, link, or emoji in heading "${text}"`);
    }
    previous = level;
  }
  return problems;
};

const sectionBody = (lines, headings, heading) => {
  const next = headings.find(
    item => item.index > heading.index && item.level <= heading.level
  );
  return lines.slice(heading.index + 1, next?.index).join('\n');
};

const provenanceProblems = (lines, blocks, headings) => {
  const sections = headings.filter(heading => heading.level === 2);
  const last = sections.at(-1);
  if (!last) return ['Page has no ## sections'];

  // Procedure guides: a dated source note follows the description.
  if (blocks[2]?.startsWith('>')) {
    const problems = [];
    if (!FULL_DATE.test(blocks[2])) {
      problems.push('Source note must give a full date (Month D, YYYY)');
    }
    if (last.text !== 'Sources') {
      problems.push(`Last section must be "## Sources", not "${last.text}"`);
    }
    return problems;
  }

  // Directory and referral pages: a dated closing source section instead.
  if (!CLOSING_SOURCE_HEADINGS.has(last.text)) {
    return [
      'Add a dated source note after the description, or end with a dated ## Source scope / ## Sources section',
    ];
  }
  if (!MONTH_YEAR.test(sectionBody(lines, headings, last))) {
    return [`"## ${last.text}" must state when its sources were dated`];
  }
  return [];
};

export const pageStructureProblems = markdown => {
  const text = markdown.replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  const blocks = text.split(/\n{2,}/);
  const headings = headingsOf(lines);
  const problems = [
    ...headingProblems(headings),
    ...provenanceProblems(lines, blocks, headings),
  ];
  if (/^\s*---\s*$/m.test(text)) {
    problems.push('Remove --- horizontal rules; headings separate sections');
  }
  return problems;
};
