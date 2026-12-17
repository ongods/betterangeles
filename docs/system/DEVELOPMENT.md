# Development and quality harness

This guide is for developers. It explains how to check your work, how the code
is organized, and how to write tests. The **quality harness** is the set of
automatic checks (formatting, lint, types, tests, and content QA) that every
change must pass.

Use Node.js 22.14.0 from `.nvmrc`, then run `npm ci`. In Windows PowerShell,
use `npm.cmd` if the execution policy blocks `npm.ps1`.

## Daily workflow

1. Read `AGENTS.md` and inspect `git status` before changing code.
   Agent procedures (workflow, review, refactoring, testing, security, and
   ADRs) live in `.agents/skills/`.
2. Follow the existing module and content conventions. Keep changes focused.
3. Add a regression test when application behavior changes. When fixing a
   bug, follow the [bug workflow](../starter/STANDARDS.md#bugs).
4. Run `npm run check` while working and `npm run check:ci` before review.

| Command                             | What it checks                                                                                                      |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `npm run check` / `npm run harness` | Formatting, lint, types, tests, and content QA                                                                      |
| `npm run check:ci`                  | All local checks, production build, and built-content QA                                                            |
| `npm run lint`                      | TypeScript/React rules, typed promise checks, import boundaries, 500-line file cap, and Node scripts; warnings fail |
| `npm run typecheck`                 | Strict application and tooling TypeScript projects                                                                  |
| `npm test`                          | All loader regression tests once                                                                                    |
| `npm run test:watch`                | Vitest watch mode                                                                                                   |
| `npm run format:check`              | Read-only Prettier check                                                                                            |
| `npm run format`                    | Apply the repository's Prettier style                                                                               |
| `npm run qa:content`                | Curated content, links, reference integrity, and downloads                                                          |

Checks stop at the first failure. Fix that failure and run the command again.

- `check:ci` rebuilds the site before it checks `dist`, so it never checks an
  old build.
- After `npm ci`, the checks need no passwords, no running dev server, and no
  network access.
- CI runs in a clean environment without `.env.local`.

Git hooks run some checks for you. `npm ci` installs them (through Husky).

- **Before each commit:** ESLint and Prettier run on the files you staged.
- **Before each push:** `npm run check` runs.
- **On GitHub:** `npm run check:ci` runs on Linux and Windows for every push
  and pull request.

## Architecture and readability

Code depends in one direction: pages and composed components use shared
modules, and shared modules read content.

- `src/pages`: route behavior, state, and page composition.
- `src/components/layout`, `home`, and `sections`: composed site sections.
- `src/components/ui`: reusable presentation primitives.
- `src/data`: curated navigation, categories, and YAML loading.
- `src/lib`: shared rendering and content utilities.
- `src/hooks` and `src/types`: shared hooks and types.
- `content/site`: curated structured data (category lists, city facts, officials).
- `content/services` and `content/government`: publishable Markdown and indexes.
- `content/reference`: retained evidence and source review snapshots.

ESLint enforces these rules:

- Shared modules and UI primitives must not import pages or composed sections.
- Application code must not import `content/reference`.
- Code may nest at most four levels deep. Use early returns and small named
  functions to keep it readable.
- Every promise is awaited or has an error handler. Use `void` only when the
  called function already handles its own errors.

Use the existing loaders instead of adding another way to load content. Give
exported functions explicit types, and do not use type casts to hide
uncertain data from outside the app.

## Testing changes

Put a focused `*.test.ts` or `*.test.tsx` file beside the code it tests
(`*.test.mjs` for modules under `scripts/`).

- Import `describe`, `it`, and `expect` from `vitest`; they are not global.
- Tests use the same Vite setup as the app, so Markdown, YAML, and JSON files
  load in tests exactly as they do on the site.
- Tests run in Node, not in a browser. They do not prove that a page works in
  a browser or is accessible; check those by hand.

The existing loader tests cover: Windows and Linux line endings in page
metadata, optional companion JSON, which placeholder value wins (JSON or
environment variable), missing documents, service index registration,
government loading, unknown categories, and cache reuse.

Content QA (`npm run qa:content`) checks the real pages: page structure and
dated sources (`scripts/qa-page-structure.mjs`), local links, saved-evidence
hashes, directory entries, and PDFs. With `--build` it also checks the built
site: page files, download files, and that reference data was left out.

When you write a test:

- Test what the code returns or does, not how it does it. Avoid large
  snapshots.
- When you fix a bug, first write a test that fails because of the bug.
- When you fix error handling, add a test for the failure case.
- Do not depend on current officials' names or on network responses.
- Vitest restores mocks and environment changes after each test.
- `it.only` and `describe.only` fail in CI.

Some government categories have no `index.yaml` yet, and some pages are
unfinished drafts. These are recorded source gaps; do not invent content to
fill them. To add a category, create its folder with an `index.yaml` (the
loader finds it automatically) and add it to the category YAML in
`content/site`. Only add a source-gap record after a real source review, never
just to make a check pass.

## Formatting and saved evidence

Prettier follows `.prettierrc` and `.editorconfig`. `.gitattributes` keeps
line endings the same on Windows and Linux and leaves binary files untouched.

`content/reference` is not formatted or linted. It holds saved source evidence
whose recorded hashes must match byte for byte, so even a whitespace change
would break it. All published content and application code are still checked.

### Planning data

The November 2026 planning import saved a Google Doc snapshot and a
publication inventory in `content/reference/angeles-city`. These files never
change.

- `scripts/import-angeles-planning.mjs` runs offline and writes the curated
  records to `content/site/city.json`. The app reads `city.json`, never the
  reference files.
- `scripts/qa-angeles-planning.mjs` runs as part of content QA. It checks
  source IDs, barangay rows, the snapshot and inventory, and that the planning
  evidence is left out of the build.

### Live city feeds

The Culture and events page loads events and news straight from the official
city website, in the visitor's browser.

- Requests send no cookies, skip the browser cache, and give up after 15
  seconds.
- The page refreshes when opened, every five minutes while visible, when the
  tab regains focus, and when the visitor presses refresh.
- If one feed fails, the other still shows. If a refresh fails, the last good
  result stays, labeled with when it was last updated.
- There is no saved copy of events to fall back on. If the city website stops
  allowing these requests, the page shows its error state and a link to the
  official site.
- Tests use fake feed responses, so the checks never need the network.

## Existing tools considered

The repository already had ESLint, Prettier, strict TypeScript, Husky,
lint-staged, and a substantial content QA command. The harness composes these
tools through npm scripts instead of replacing them with another framework.

- [Vitest](https://vitest.dev/guide/features) reuses Vite transforms and supports
  TypeScript and module mocks. It supplies the missing regression-test layer.
- [Node's test runner](https://nodejs.org/api/test.html) is a useful built-in
  alternative, but would need extra transformation support for this app's raw
  YAML/Markdown imports and Vite environment variables.
- [Knip](https://knip.dev/explanations/how-knip-works) can find unused code and
  dependencies. It is deferred: the immediate gaps are executable tests and
  consistent gates; dynamic content imports would also need careful graph
  configuration before unused-file reports could become a reliable gate.
- [typescript-eslint typed rules](https://typescript-eslint.io/getting-started/typed-linting/)
  add promise correctness checks using the existing dependency.
- [ESLint import restrictions](https://eslint.org/docs/latest/rules/no-restricted-imports)
  enforce this repository's shared-module boundaries without another plugin.

Add further tooling only to address an observed gap. Keep commands documented
here and in `AGENTS.md`, and keep local and CI entry points aligned.
