# Contribution standards

This document is the entry point for everyone who changes this repository:
content writers, developers, designers, reviewers, and coding agents. It states
what "done" means for each kind of change and links to the document that owns
each rule. When documents disagree, the linked owner wins; fix the conflict in
the same pull request.

The words **must**, **must not**, and **should** are used as in RFC 2119.

## Which standard applies

| You are changing                                          | Owner of the rules                                               |
| --------------------------------------------------------- | ---------------------------------------------------------------- |
| Service guides, office pages, `index.yaml`, category YAML | [CONTENT-GUIDE.md](CONTENT-GUIDE.md)                             |
| Content files through the GitHub website                  | [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md)                   |
| TypeScript, React, loaders, scripts, tests, tooling       | [DEVELOPMENT.md](../system/DEVELOPMENT.md) and `.agents/skills/` |
| Components, pages, colors, typography, accessibility      | [DESIGN-SYSTEM.md](../system/DESIGN-SYSTEM.md)                   |
| Documentation files and their location                    | `.agents/skills/docs-organization/` and `documentation-adr/`     |
| Hosting and environment variables                         | [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md) and `env.example`     |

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
- **Boundaries:** flow is pages and composed sections → shared modules →
  content. `src/data`, `src/lib`, `src/hooks`, `src/types`, and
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
- **Honest states:** loading, error, empty, and stale data are designed states.
  Never show fabricated live data.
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
- Write in plain English without emoji in headings.

## Review

Reviewers check the change against the owning standard, not personal
preference, and should:

1. Confirm CI passed and the pull request checklist is complete.
2. For content, spot-check facts against the cited sources.
3. For code, check correctness, error handling, boundaries, and tests.
4. For UI, check tokens, keyboard use, and the mobile layout.
5. Ask for an ADR or a debt record when a decision or compromise is not
   written down.

A change that does not meet a _must_ rule is not merged until it does. A broken
_should_ rule needs a reason in the pull request.
