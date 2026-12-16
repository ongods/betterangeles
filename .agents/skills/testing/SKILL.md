---
name: testing
description: Testing strategy, Vitest conventions, and the mandatory verification gate for this repository. Use when adding or changing behavior, fixing a defect, or before claiming any change is complete.
---

# Testing and verification

Detailed test conventions live in `docs/system/DEVELOPMENT.md`
("Testing changes"). This skill states the policy.

## Strategy

- **Unit:** loaders, interpolation, parsing, and pure helpers.
- **Integration:** modules working together, e.g. a loader plus its content
  registration, or a page rendering loaded data.
- **Regression:** every reproducible defect fix gets a test that fails before
  the fix.
- **Content QA:** `npm run qa:content` checks curated content, links,
  reference integrity, and downloads.
- **Security-relevant:** malformed external responses, unsafe links, and
  rendering of untrusted Markdown (see `security-review`).

End-to-end tests are not part of the harness. Do not add an E2E framework
without an ADR; describe manual browser checks in the completion report.

## Requirements

- Place `*.test.ts` / `*.test.tsx` beside the behavior. Import APIs from
  `vitest`; globals are disabled.
- Test public behavior, not implementation details.
- Include positive, negative, boundary, and empty cases.
- Mock network and external services; tests must be deterministic and run
  offline.
- Never commit focused tests (`it.only`, `describe.only`); CI rejects them.
- Never remove, skip, or weaken a test to make a build pass.

## Mandatory verification gate

Before reporting completion:

1. `npm run check:ci` (format, lint, typecheck, tests, content QA, build,
   built-content QA).
2. Inspect `git diff` and `git status`; confirm only intended files changed.
3. Verify existing behavior still works where tests do not cover it.

Never claim a check passed unless it ran successfully. Report any check that
could not run, the reason, and any pre-existing failures separately from
failures introduced by your change.
