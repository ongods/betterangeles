# src/data

This folder holds the code that loads site content and the small sets of
curated data that pages use. It contains code only.

**Editing content?** You do not need this folder. Service and government
pages, category lists, and city data live in `content/`; see
[content/README.md](../../content/README.md).

## Files

| File                 | What it does                                                                      |
| -------------------- | --------------------------------------------------------------------------------- |
| `yamlLoader.ts`      | Reads the category lists in `content/site/` and finds every category `index.yaml` |
| `serviceCatalog.ts`  | Builds the searchable list of service pages and runs service search               |
| `serviceMetadata.ts` | Extra facts per service: search synonyms, online links, office, and audiences     |
| `navigation.ts`      | Main menu, footer links, and section sub-menus                                    |
| `site.ts`            | Site name and other site-wide settings                                            |
| `cityData.ts`        | Reads `content/site/city.json` and formats its numbers and dates                  |
| `directory.ts`       | Office directory entries and directory search                                     |
| `transparency.ts`    | Public records and their search                                                   |
| `map.ts`             | Map layers, settings, and checked map locations                                   |
| `culture.ts`         | Date and status rules for city events                                             |
| `heritageQuiz.ts`    | Questions for the heritage quiz                                                   |

Each `*.test.ts` file tests the module with the same name.

## Rules

- Code here must not import pages or composed site sections (ESLint checks
  this).
- Never import anything from `content/reference/`.
- Reuse these loaders; do not add another way to load content.

See [DEVELOPMENT.md](../../docs/system/DEVELOPMENT.md) for the full
architecture and testing rules.
