---
name: refactor-structure
description: File-size and function-length governance plus the safe procedure for splitting modules and creating, moving, renaming, or deleting files and directories. Use when a file approaches size limits, when reorganizing code or docs, or before any structural move.
---

# Refactoring and directory structure

## File-size limits

Applies to handwritten source (`src`, `scripts`, configuration code), not to
content, locales, lockfiles, saved evidence, or generated output.

| Lines   | Expectation                                        |
| ------- | -------------------------------------------------- |
| <= 300  | Target                                             |
| 301-400 | Review for decomposition                           |
| 401-500 | Refactoring strongly expected                      |
| > 500   | Must be split unless a documented exception exists |

ESLint enforces the 500-line ceiling (`max-lines`, ignoring blank and comment
lines). Run `npm run lint` to check.

**Exceptions** are allowed for generated files, declarative schemas, large
static data definitions, and files whose cohesion would be damaged by
splitting. Document an exception with a file-level directive that states the
reason, for example:

```ts
/* eslint-disable max-lines -- Static barangay dataset; splitting would
   separate rows that are validated together. */
```

Record the exception in the completion report.

## Function length (review thresholds, not hard rules)

- Prefer functions under 40 lines.
- Review functions over 50 lines.
- Refactor functions over 80 lines unless the structure is clearly justified
  (for example, a flat JSX layout with no logic).

## Splitting a module

1. List the file's distinct responsibilities.
2. Choose cohesive boundaries; never split arbitrarily to meet a number.
3. Extract into well-named modules next to their owner (page-specific helpers
   stay with the page; reused helpers move to `src/lib`, `src/hooks`, or
   `src/components/ui`).
4. Preserve the public interface where possible.
5. Update all imports; confirm no circular dependencies or boundary
   violations.
6. Move or add tests beside the extracted behavior.
7. Run `npm run check:ci`.

## Directory ownership

- Page- or section-specific code stays with its owner.
- Shared directories hold only genuinely reused code.
- Avoid single-trivial-file directories and needless nesting.
- Keep API response shapes, domain types, and rendering props distinct when
  their responsibilities differ.

## Creating, moving, renaming, or deleting files

1. Run `git status`; do not disturb unrelated uncommitted work.
2. Inspect the existing structure and conventions.
3. Determine correct ownership and search for an existing implementation.
4. Find every reference: `grep -rn "<old-path-or-name>"` across `src`,
   `scripts`, `content`, `docs`, `README.md`, `AGENTS.md`, `.github`, and
   configuration files. Include content QA scripts, which reference doc paths.
5. Perform the change and update all references in the same change.
6. Run `npm run check:ci` and confirm no broken imports or links remain.

Never reorganize the repository without a concrete architectural reason.
Directory-wide reorganizations require an ADR (see `documentation-adr`).
