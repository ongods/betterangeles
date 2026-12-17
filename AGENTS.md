# AGENTS.md

This file provides guidance to coding agents when working with code in this repository.

## Commands

```bash
npm run dev          # Start development server (localhost:5173)
npm run build        # TypeScript check + Vite production build
npm run check        # Formatting, lint, types, tests, and content QA
npm run check:ci     # All checks plus production build and built-content QA
npm test             # Run loader regression tests once
npm run test:watch   # Watch mode while changing behavior
npm run typecheck    # TypeScript check without a Vite build
npm run lint         # Run ESLint
npm run lint:fix     # Auto-fix ESLint issues
npm run format       # Format with Prettier
npm run setup        # Interactive setup script for new installations
```

Pre-commit hook runs `lint-staged` automatically (ESLint + Prettier on staged files).
Pre-push runs `npm run check`. CI runs `npm run check:ci` on Linux and Windows.
Use Node.js from `.nvmrc` and `npm ci` for a reproducible installation.

## Quality Harness

Read [docs/system/DEVELOPMENT.md](docs/system/DEVELOPMENT.md) for the quality workflow,
architecture boundaries, test conventions, and tooling decisions.

- Reuse the existing loaders and UI primitives before adding abstractions.
- Shared code in `src/data`, `src/lib`, `src/hooks`, `src/types`, and
  `src/components/ui` must not import pages or composed site sections.
- Never import `content/reference` evidence into application code or reformat
  saved source snapshots. Reference evidence is excluded from Prettier.
- Handle rejected promises, or use `void` only when rejection is handled inside
  the called function. ESLint checks asynchronous code with type information.
- Add focused regression tests for behavior changes. Test public behavior using
  Vitest and the same Vite transforms as the application.
- Run `npm run check:ci` before handing off a code change. Report failing checks
  and existing limitations; do not disable checks to obtain a passing result.
- Keep changes focused and preserve unrelated work already in the working tree.
- Do not invent missing government content to satisfy QA. Existing source gaps
  are recorded in the source manifest and remain explicit.

## Engineering Governance

Act as a senior engineer, architect, and QA engineer. Every change must leave
the codebase at least as healthy as before: correct, simple, maintainable,
secure, and tested. Detailed procedures live in `.agents/skills/`; load the
matching skill before the work it covers.

| Skill                                                                | Use it for                                                    |
| -------------------------------------------------------------------- | ------------------------------------------------------------- |
| [engineering-workflow](.agents/skills/engineering-workflow/SKILL.md) | Every task: inspect, plan, implement, review, verify, report  |
| [code-review](.agents/skills/code-review/SKILL.md)                   | Design principles, quality rules, self-review checklist       |
| [refactor-structure](.agents/skills/refactor-structure/SKILL.md)     | File-size limits, splitting modules, moving or deleting files |
| [testing](.agents/skills/testing/SKILL.md)                           | Test strategy and the mandatory verification gate             |
| [security-review](.agents/skills/security-review/SKILL.md)           | External data, rendering, env vars, dependencies, servers     |
| [documentation-adr](.agents/skills/documentation-adr/SKILL.md)       | Docs upkeep, ADRs, and technical-debt records                 |
| [docs-organization](.agents/skills/docs-organization/SKILL.md)       | Placing, naming, moving, and linking docs and other documents |

Source files are capped at 500 lines (ESLint `max-lines`); aim for 300 or
fewer. Use Conventional Commits. Present a plan before substantial changes.

### Non-negotiable rules

1. Never sacrifice correctness for speed.
2. Never introduce unnecessary architectural complexity.
3. Never ignore existing conventions without justification.
4. Never duplicate established business logic unnecessarily.
5. Never silently swallow errors.
6. Never bypass security or authorization requirements.
7. Never claim unverified functionality works.
8. Never leave broken imports or references after restructuring.
9. Never arbitrarily split cohesive code to satisfy file-size limits.
10. Never modify unrelated functionality without a reason.
11. Never hide technical debt or known limitations.
12. Never weaken existing tests to accommodate an incorrect implementation.
13. Never perform destructive operations without understanding their impact.

## Architecture

This is a React 19 + TypeScript + Vite app for Philippine Local Government Units (LGUs). It uses React Router, Tailwind CSS, i18next for multilingual support, and a YAML-based content system.

### Routing

`src/App.tsx` defines these route families:

- `/` — Home page
- `/services` / `/services/:category` — Services listing
- `/government` / `/government/:category` — Government section listing
- `/services/:category/:documentSlug` — Service document viewer
- `/government/:category/:documentSlug` — Government document viewer
- `/:documentSlug` / `/:lang/:documentSlug` — Document viewer (markdown content, used by both services and government)

### Content System

Content is stored as YAML and Markdown files under `content/`. Two parallel content trees exist:

#### Services (`content/services/`)

1. **`content/site/services.yaml`** — Top-level service categories (name, slug, icon, description). The `icon` field must be a valid Lucide React icon name.
2. **`content/services/{category-slug}/index.yaml`** — Lists pages under each category (`pages:` array with `name`, `slug`, `description`).
3. **`content/services/{category-slug}/{page-slug}.md`** — Actual markdown content for each service page.

When adding a new service category, you must:

- Add an entry to `content/site/services.yaml`
- Create `content/services/{slug}/index.yaml`
- Nothing else: `yamlLoader.ts` discovers `index.yaml` files by glob

#### Government (`content/government/`)

1. **`content/site/government.yaml`** — Top-level government categories (name, slug, icon, description).
2. **`content/government/{category-slug}/index.yaml`** — Lists pages under each category.
3. **`content/government/{category-slug}/{page-slug}.md`** — Markdown content for each department/office page.

When adding a new government category, you must:

- Add an entry to `content/site/government.yaml`
- Create `content/government/{slug}/index.yaml`
- Nothing else: `yamlLoader.ts` discovers `index.yaml` files by glob

Every page must follow the content standard in
[docs/starter/CONTENT-GUIDE.md](docs/starter/CONTENT-GUIDE.md); site-specific
rules are in [content/README.md](content/README.md). Contribution rules for
content, code, UI, and docs are summarized in
[docs/starter/STANDARDS.md](docs/starter/STANDARDS.md).

Markdown files are loaded dynamically via `import()` in `src/lib/markdownLoader.ts`. The title is extracted from the first `# Heading` and the description from the first paragraph.

#### Companion JSON files

A markdown page can have an optional companion JSON file with the same slug (e.g. `executive.md` + `executive.json`). The loader attempts to import the JSON and passes it to `interpolate()`, which replaces `{PLACEHOLDER}` tokens in the markdown. Resolution order: JSON value → `VITE_<KEY>` env var → unchanged token.

Example: `{MAYOR}` in the markdown is replaced with the `MAYOR` value from `executive.json`, or `VITE_MAYOR` if no JSON file exists.

### Internationalization

- i18next with `HttpBackend` loads translation files from `public/locales/{lang}/common.json`
- Language detection order: `localStorage` → `navigator` → `htmlTag`
- Fallback language: `en`
- Language codes are listed in `src/types/index.ts` (`LanguageType`); the
  languages actually loaded are `supportedLngs` in `src/i18n.ts`
- Currently only `public/locales/en/common.json` exists

### Environment Variables

The app uses `VITE_GOVERNMENT_NAME` (referenced in `Services.tsx`) for branding. Additional env vars are configured via the setup script.

### UI Components

[docs/system/DESIGN-SYSTEM.md](docs/system/DESIGN-SYSTEM.md) is the authority
for all UI work: color tokens, shape and elevation, typography, layout and
spacing, component specifications, accessibility (WCAG 2.2 AA), and the
per-page quality gate. Read it before creating or restyling any component or
page, and follow it instead of ad-hoc styling.

- Reusable primitives live in `src/components/ui/`: `Section`, `Heading`,
  `Text`, `Breadcrumbs`, `ScrollToTop`, `SourceLinks`, `ServiceSearchForm`,
  and `CityMap`. Kapwa components (for example
  `@bettergov/kapwa/card`) supply cards. Use these instead of raw HTML elements.
- Use semantic tokens from Section 3; no raw hex colors or legacy Tailwind blue,
  `rounded-xl`, or pill classes in components. The design system is a baseline
  specification: `src/index.css` `@theme` still defines the legacy blue
  `primary` scale, so define the specified tokens there as part of the change
  that first needs them rather than adding new raw values.
- A new or restyled component must follow its specification in Section 7 of the
  design system; a redesigned page must pass the quality gate in Section 10.
- When a component or token is missing from the design system, extend the
  design system document in the same change rather than styling locally.
- Run multi-phase or multi-agent UI refactors by
  [docs/system/FRONTEND-REFACTOR-ORCHESTRATION.md](docs/system/FRONTEND-REFACTOR-ORCHESTRATION.md).

### Code Style

- Single quotes, 2-space indentation, trailing commas (ES5), semicolons, 80-char line width (enforced by Prettier)
- Arrow functions omit parens for single arguments
