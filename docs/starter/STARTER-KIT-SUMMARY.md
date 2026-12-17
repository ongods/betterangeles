# Starter kit summary

This page summarizes what the starter kit contains, what an adopting LGU must
replace, and which document to read for each task. For step-by-step setup, see
[STARTER-KIT-README.md](STARTER-KIT-README.md).

## Document map

| Read this                                      | When you                                    |
| ---------------------------------------------- | ------------------------------------------- |
| [STARTER-KIT-README.md](STARTER-KIT-README.md) | Set up and adapt the kit for your LGU       |
| [STANDARDS.md](STANDARDS.md)                   | Make any change: content, code, UI, or docs |
| [STANDARDS.md](STANDARDS.md#bugs)              | Report or fix a bug                         |
| [CONTENT-GUIDE.md](CONTENT-GUIDE.md)           | Write or review a page                      |
| [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md) | Edit content through the GitHub website     |
| [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md)     | Publish the site                            |
| [DEVELOPMENT.md](../system/DEVELOPMENT.md)     | Change code, tests, or tooling              |
| [DESIGN-SYSTEM.md](../system/DESIGN-SYSTEM.md) | Change components, pages, or visual design  |

## Generic and reusable as-is

- Application code: routing, content loaders, search, Markdown rendering, and
  UI primitives.
- The content model: category YAML, `index.yaml` page lists, Markdown pages,
  and optional JSON placeholders.
- The quality harness: Prettier, ESLint, strict TypeScript, Vitest, content
  QA, Git hooks, and the CI workflow.
- The standards in this folder.

## Must be replaced by each adopter

| Item                                  | Location                                                 |
| ------------------------------------- | -------------------------------------------------------- |
| LGU name, contacts, and site settings | `.env.local` and hosting environment variables           |
| City facts and structured data        | `content/site/`                                          |
| Every service guide and office page   | `content/services/`, `content/government/`               |
| Downloadable forms and charters       | `public/documents/`                                      |
| Saved source evidence and manifest    | `content/reference/`                                     |
| Brand tokens and design system values | `src/index.css` `@theme`, `docs/system/DESIGN-SYSTEM.md` |
| LGU name used by content QA           | `scripts/qa-content.mjs`                                 |
| Site-specific planning docs           | `docs/system/`                                           |

Do not publish an inherited page with your LGU's name swapped in: procedures,
fees, and offices differ between LGUs. Rewrite each page from your own
sources, or leave it out.

## Known limitations

- Only English interface text is included.
- Content QA currently validates service guides; government pages rely on
  review against [CONTENT-GUIDE.md](CONTENT-GUIDE.md).
- Some content QA checks are specific to the reference site's saved datasets
  and must be adapted or removed by an adopting LGU.
