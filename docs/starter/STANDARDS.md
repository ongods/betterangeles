# Contribution standards

This document is the starting point for everyone who works on this
repository: content writers, developers, designers, reviewers, people who
report bugs, and coding agents. It says what "done" means for each kind of
change and links to the document that holds the full rules. If two documents
disagree, the linked document is correct; fix the other one in the same pull
request.

- **Must** and **must not** are requirements. A change that breaks one is not
  merged.
- **Should** is the expected practice. If you break a _should_ rule, explain
  why in the pull request.

## Which standard applies

| You are                                                   | Full rules                                                       |
| --------------------------------------------------------- | ---------------------------------------------------------------- |
| Reporting or fixing a bug                                 | [Bugs](#bugs) in this document                                   |
| Changing service guides, office pages, `index.yaml`, YAML | [CONTENT-GUIDE.md](CONTENT-GUIDE.md)                             |
| Editing content through the GitHub website                | [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md)                   |
| Changing TypeScript, React, loaders, scripts, or tests    | [DEVELOPMENT.md](../system/DEVELOPMENT.md) and `.agents/skills/` |
| Changing components, pages, colors, or accessibility      | [DESIGN-SYSTEM.md](../system/DESIGN-SYSTEM.md)                   |
| Writing or moving documentation                           | [Documentation changes](#documentation-changes) below            |
| Changing hosting or environment variables                 | [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md) and `env.example`     |

## Rules for every change

1. **Work on a branch and open a pull request.** Nobody pushes to `main`. Name
   branches `<area>/<short-description>`, for example
   `content/update-health-card-fees` or `fix/missing-category-index`.
2. **Keep the change focused.** One purpose per pull request. Do not reformat
   or rewrite unrelated files.
3. **Use Conventional Commits:** `<type>(<scope>): <summary>` in the imperative,
   lowercase, no period, 72 characters or fewer. Types: `feat`, `fix`,
   `docs`, `refactor`, `test`, `chore`, `perf`, `security`. Content uses the
   `content` scope: `feat(content): add health card guide` for new pages,
   `fix(content): update health card fees` for corrections.
4. **Pass the checks.** Run `npm run check` while working and
   `npm run check:ci` before asking for review. CI runs `check:ci` on Linux and
   Windows. Never disable, skip, or weaken a check to make it pass.
5. **Fill in the pull request template** and the checklist for your change type
   below. Say what you could not verify.
6. **Never commit secrets.** `.env`, `.env.local`, tokens, and credentials stay
   out of the repository. Document new variables in `env.example` without real
   values.
7. **Record decisions and debt.** Significant design decisions get an ADR in
   `docs/decisions/`. Temporary compromises are written down with their reason,
   impact, and fix; they are never hidden.

## Content changes

Follow [CONTENT-GUIDE.md](CONTENT-GUIDE.md). In short:

- Every fact comes from a cited official source; missing facts are stated as
  missing, never guessed.
- Each page has the fixed anatomy: titled `# <Name> — <LGU name>`, a
  description identical to `index.yaml`, a dated source note, standard
  sections, and `## Sources` last.
- No personal data, no placeholder tokens in service guides, no text from
  another LGU.
- Content QA (`npm run qa:content`, included in `npm run check`) must pass.

## Code changes

Follow [DEVELOPMENT.md](../system/DEVELOPMENT.md). In short:

- **Formatting:** Prettier (`.prettierrc`): single quotes, semicolons, 2-space
  indent, ES5 trailing commas, 80-character lines, LF line endings, no parens
  for single arrow-function arguments. The pre-commit hook applies it.
- **Lint and types:** ESLint with zero warnings and strict TypeScript. Handle
  every promise; use `void` only when the callee handles its own rejection.
- **Boundaries:** code depends in one direction: pages and composed sections
  use shared modules, and shared modules read content. `src/data`, `src/lib`, `src/hooks`, `src/types`, and
  `src/components/ui` must not import pages or composed sections. Application
  code must never import `content/reference`.
- **Reuse first:** use the existing loaders and UI primitives. Add no new
  content-loading path, dependency, or abstraction without a demonstrated need;
  a new runtime dependency needs an ADR.
- **Size:** files are capped at 500 lines; aim for 300 or fewer. Split by
  responsibility, never arbitrarily.
- **Naming:** components and their files in `PascalCase`; hooks as
  `useThing.ts` in `src/hooks`; other modules, variables, and functions in
  `camelCase`; tests named after the module they cover (`yamlLoader.test.ts`).
- **Errors:** never swallow an error. Degrade gracefully on unreliable external
  data and show an honest error or empty state.
- **Tests:** a behavior change comes with a focused Vitest test beside the code
  (`*.test.ts` or `*.test.tsx`). Test public behavior, not internals. Fixtures
  must not depend on current officials' names or network responses.

## UI changes

Follow [DESIGN-SYSTEM.md](../system/DESIGN-SYSTEM.md). In short:

- **Tokens only:** use the semantic color, spacing, and type tokens defined in
  `src/index.css` `@theme`. No raw hex values, legacy Tailwind blue classes, or
  one-off styles in components. If a token is missing, add it to the design
  system document and `@theme` in the same change.
- **Primitives first:** build with `src/components/ui` (`Section`, `Heading`,
  `Text`, `Breadcrumbs`, `SourceLinks`, and others) and Kapwa components
  instead of raw HTML elements.
- **Shape:** square structural containers, 2px radius only on interactive
  controls, no decorative shadows, gradients, pills, or hover lifts.
- **Accessibility (WCAG 2.2 AA):** contrast at least 4.5:1 for text, visible
  focus on every control, full keyboard operation, 44×44px touch targets, one
  `<h1>` per page with no skipped heading levels, and respect for
  `prefers-reduced-motion`.
- **Honest states:** design what the page shows while loading, after an error,
  when there are no results, and when data is out of date. Never show made-up
  live data.
- **Verification:** check 375, 768, 1024, and 1440px widths with no horizontal
  overflow, and meet the accessibility and performance standards in the design
  system.
- **Interface text** lives in `public/locales/<lang>/common.json`, not hard-coded
  in components.

## Documentation changes

- Put each document where its audience looks (see
  `.agents/skills/docs-organization/SKILL.md`). `docs/starter/` stays generic:
  no names, data, or decisions specific to one LGU.
- Name docs in `docs/` as `UPPER-KEBAB-CASE.md`. Start each with one `# Title`
  and a sentence stating its purpose.
- Keep one authoritative document per topic; link to it instead of copying it.
- When setup, commands, environment variables, or architecture change, update
  `README.md`, `AGENTS.md`, `docs/system/DEVELOPMENT.md`, and `env.example` in
  the same pull request.
- Use `git mv` for moves and fix every reference to the old path.
- Write in plain language for a reader who is new to the project:
  - Use short sentences (aim for 25 words or fewer) and everyday words.
  - Say who does what: "Run `npm run check`", not "Checks should be run".
  - Explain a technical term or acronym the first time you use it, or link to
    where it is explained.
  - Prefer a list or a table to a long paragraph.
  - Do not put emoji in headings.

## Review

Reviewers check the change against the written standard, not personal
preference, and should:

1. Confirm CI passed and the pull request checklist is complete.
2. For content, spot-check facts against the cited sources.
3. For code, check correctness, error handling, boundaries, and tests.
4. For UI, check tokens, keyboard use, and the mobile layout.
5. For a bug fix, follow the steps in the linked issue and confirm the bug no
   longer happens.
6. Ask for an ADR or a debt record when a decision or compromise is not
   written down.

A change that does not meet a _must_ rule is not merged until it does. A broken
_should_ rule needs a reason in the pull request.

## Bugs

A bug is anything on the site or in the repository that does not work as it
should. Examples:

- **Wrong information:** a fee, requirement, office, or schedule that does not
  match the official source.
- **Broken page:** a page that does not load, a broken link, or a missing
  download.
- **Display or accessibility problem:** a layout that breaks on a phone, text
  that is hard to read, or a control you cannot use with a keyboard.
- **Developer problem:** a check, test, build, or script that fails on a clean
  copy of `main`.

Every bug follows the same five steps. Anyone can do steps 1 and 2; you do not
need to write code.

### 1. Check

1. Make sure it is a bug. Reload the page and try again. For wrong information,
   compare the page with its official source.
2. Open the repository's **Issues** tab on GitHub and search for the same
   problem. If it is already reported, add what you saw as a comment
   instead of opening a new issue.

> **Security problems and leaked personal data are different.** Do not open a
> public issue. Contact a maintainer privately so the problem can be fixed
> before it is made public.

### 2. Report

Open a new issue on GitHub and choose **Bug report**. The form asks for:

| Field               | What to write                                                          |
| ------------------- | ---------------------------------------------------------------------- |
| Summary             | One sentence: what is wrong and where                                  |
| Type of bug         | Wrong information, broken page, display or accessibility, or developer |
| Where it happens    | The page address (URL) or the file path                                |
| Steps to reproduce  | Numbered steps someone else can follow to see the bug                  |
| What you expected   | What should have happened                                              |
| What happened       | What happened instead, with any error message copied as text           |
| Device and browser  | For example "Android phone, Chrome" or "Windows laptop, Firefox"       |
| Evidence (optional) | A screenshot, or for wrong information a link to the official source   |

Report one bug per issue. Do not include personal information such as phone
numbers or ID numbers in screenshots.

### 3. Sort (maintainers)

A maintainer reads each new bug report within a week and:

1. Follows the steps to reproduce. If the report is missing details, asks the
   reporter. If there is no reply after 14 days, the issue is closed; anyone
   can reopen it with the missing details.
2. Sets the priority:

   | Priority | Meaning                                                                                                 | Aim to fix      |
   | -------- | ------------------------------------------------------------------------------------------------------- | --------------- |
   | Urgent   | The site is down, or wrong information could cost residents money or a wasted trip (fee, office, hours) | Within 2 days   |
   | High     | A page or feature does not work for some residents, or fails the accessibility rules                    | Within 2 weeks  |
   | Normal   | Something works but is wrong or confusing                                                               | Next few months |
   | Low      | A typo or a small visual detail                                                                         | When convenient |

3. Writes the priority in a comment (for example "Priority: urgent"), and
   assigns the issue or says it is open for anyone to take.

Every bug report carries the `bug` label, which the bug report form adds
automatically. Do not create other labels for bugs.

For urgent wrong information that cannot be fixed within 2 days, remove the
wrong fact and state that it is not confirmed, as described in
[Stating gaps](CONTENT-GUIDE.md#6-stating-gaps). A missing fact is better than
a wrong one.

### 4. Fix

1. Comment on the issue that you are working on it, so work is not repeated.
2. Create a branch named `fix/<short-description>`, for example
   `fix/health-card-fee` or `fix/navbar-focus-trap`.
3. Prove the bug before you fix it:
   - **Code:** write a test that fails because of the bug. It must pass after
     your fix. See [Testing changes](../system/DEVELOPMENT.md#testing-changes).
   - **Content:** cite the official source that shows the correct fact, and
     update the page's source note and `## Sources` list.
   - **Display or accessibility:** note the screen widths and keyboard steps
     you checked.
4. Fix the cause, not only the symptom. Keep the change to this one bug.
5. Commit with the `fix` type, for example
   `fix(content): correct health card fee`.
6. Open a pull request. Write `Fixes #<issue number>` in the description so
   the issue closes when the pull request is merged. Briefly say what caused
   the bug.

### 5. Confirm and close

The reviewer follows the original steps to reproduce on the fixed version and
confirms the bug is gone. Merging the pull request closes the issue. If the bug
comes back later, reopen the issue instead of opening a new one, and link the
pull request that last fixed it.
