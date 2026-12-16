---
name: engineering-workflow
description: Mandatory six-phase workflow (inspect, plan, implement, self-review, verify, report) and change-management rules for any meaningful code, content-pipeline, or tooling change in this repository. Use at the start of every implementation task and before handing work off.
---

# Engineering workflow

Treat the repository as a long-term product. Every change must leave the
codebase at least as healthy as it was. Prefer correctness, simplicity, and
maintainability over speed.

Related skills: `code-review` (design and quality checklist),
`refactor-structure` (file size and moves), `testing` (verification),
`security-review`, and `documentation-adr`.

## Phase 1: Inspect the repository

1. Run `git status` and note existing uncommitted work. Never overwrite or
   discard it; keep it out of your change.
2. Read `AGENTS.md` and `docs/system/DEVELOPMENT.md`.
3. Find existing implementations before writing new ones. Reuse loaders in
   `src/data` and `src/lib`, and primitives in `src/components/ui`.
4. Identify affected conventions, tests, ESLint boundaries, and content QA in
   `scripts/qa-content.mjs`.

Do not assume the repository follows any generic example structure. The actual
layout is documented in `docs/system/DEVELOPMENT.md`.

## Phase 2: Plan

1. Restate the requested behavior and identify affected modules.
2. Note integration points: routes in `src/App.tsx`, `categoryIndexMap` in
   `src/data/yamlLoader.ts` (globs category indexes), `content/site` YAML, locales, and content indexes.
3. Consider security, data integrity, and edge cases (empty, missing,
   malformed, network failure).
4. Decide which tests prove the behavior and which regressions are possible.
5. Choose the simplest maintainable implementation.

For substantial changes (new route families, new dependencies, cross-cutting
refactors, structural moves), present a concise plan and wait for approval.

## Phase 3: Implement

- Follow existing conventions; make focused, logically grouped changes.
- Preserve architectural boundaries; add no speculative abstractions.
- Keep files and functions within the limits in `refactor-structure`.
- Add or update tests and relevant documentation in the same change.
- Do not invent government content to satisfy QA; record real source gaps.

## Phase 4: Self-review

Run the checklist in the `code-review` skill against your diff and fix every
finding before verifying.

## Phase 5: Verify

Run `npm run check:ci` (formatting, lint, types, tests, content QA, build, and
built-content QA). Then inspect `git diff` and confirm no unrelated files
changed. Never claim a check passed unless it ran successfully. Do not disable
or weaken checks to obtain a passing result.

## Phase 6: Completion report

Report concisely:

1. What was implemented.
2. Files created, modified, or removed.
3. Architectural decisions (link an ADR if one was written).
4. Checks run and their results; checks that could not run and why.
5. Known limitations or unresolved issues.
6. Technical debt introduced: reason, impact, recommended resolution.

Separate verified results from assumptions.

## Git and change management

- Use Conventional Commits: `feat`, `fix`, `refactor`, `test`, `docs`,
  `chore`, `perf`, `security`, with a scope where useful, e.g.
  `fix(services): handle missing category index`.
- Inspect `git status` before disruptive operations (moves, deletes, resets).
- Never commit secrets, `.env.local`, or generated `dist` output.
- Preserve backward compatibility of public routes and content slugs unless the
  change explicitly removes them.
- Never perform destructive operations without understanding their impact.
