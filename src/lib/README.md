# src/lib

This folder holds shared helpers: loading and displaying Markdown pages,
reading the live city feeds, and small utilities. Pages and components use
them; they must not import pages or composed site sections.

## Files

| File                     | What it does                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| `markdownLoader.ts`      | Loads a page's Markdown and optional companion JSON, and fills in `{PLACEHOLDER}` values |
| `markdownComponents.tsx` | Maps each Markdown element (heading, list, table, link) to a styled React element        |
| `typographyThemes.ts`    | The design-system classes used for each Markdown element                                 |
| `TableWithToggle.tsx`    | Shows Markdown tables with a Table / List switch for small screens                       |
| `tableData.ts`           | Reads rows and columns from a Markdown table                                             |
| `cityFeed.ts`            | Loads events and news from the official city website                                     |
| `contacts.ts`            | Formats contact text and builds phone links                                              |
| `serviceResultsUrl.ts`   | Rebuilds the service search address when going back to results                           |
| `utils.ts`               | Small shared helpers (`cn` for class names, date formatting, text shortening)            |

Each `*.test.ts` or `*.test.tsx` file tests the module with the same name.

## Markdown styling

There is one typography theme, `default`, in `typographyThemes.ts`. Its
classes follow the type scale and color tokens in
[DESIGN-SYSTEM.md](../../docs/system/DESIGN-SYSTEM.md). To change how
Markdown looks, edit that theme; do not add raw colors or a second theme
without updating the design system first.

See [DEVELOPMENT.md](../../docs/system/DEVELOPMENT.md) for architecture and
testing rules.
