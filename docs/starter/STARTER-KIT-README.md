# Local government website starter kit

This guide explains how a Philippine local government unit (LGU) or civic team
adapts this repository into its own resident-facing website: setup, branding,
content, and contribution. It is generic; replace every `<placeholder>` with
your LGU's values.

## What you get

- **Task-first service guides** grouped by category, written in Markdown with
  YAML indexes, editable through the GitHub website.
- **Government section** for departments, officials, and advisories.
- **Content QA** that checks page structure, links, downloads, and source
  evidence before every merge.
- **Accessible, mobile-first UI** built on a documented design system
  (WCAG 2.2 AA target).
- **Translation-ready interface** with i18next. English ships today; other
  languages are added as locale files.
- **Static hosting:** the build is plain files that run on Vercel, Netlify,
  GitHub Pages, S3, or any web server.

Built with React 19, TypeScript, Vite, Tailwind CSS v4,
[@bettergov/kapwa](https://github.com/bettergov/kapwa), React Router, i18next,
and Lucide icons.

## Quick start

### Prerequisites

- Node.js at the version in `.nvmrc` (22.14.0 or later)
- npm (comes with Node.js)
- Git

### Install

```bash
git clone https://github.com/<your-account>/<your-repository>.git
cd <your-repository>
npm ci                  # Reproducible install; also installs Git hooks
cp env.example .env.local
npm run dev             # http://localhost:5173
```

Edit `.env.local` with your LGU's values, or run `npm run setup` for an
interactive version. `.env.local` is never committed.

### Check your work

```bash
npm run check      # Formatting, lint, types, tests, content QA
npm run check:ci   # Everything above plus production build and built-content QA
```

CI runs `npm run check:ci` on every push and pull request.

## Adapting the kit to your LGU

Work through these in order. Each step is a separate, reviewable pull request.

### 1. Identity and configuration

| What                             | Where                                                                                    |
| -------------------------------- | ---------------------------------------------------------------------------------------- |
| LGU name, type, region, contacts | `.env.local` / hosting environment (see `env.example`)                                   |
| City facts and structured data   | `content/site/city.json`                                                                 |
| Interface text                   | `public/locales/en/common.json`                                                          |
| Favicon                          | Replace `public/favicon.svg`, keeping the file name                                      |
| Social sharing image             | `public/og-image.jpg` or `VITE_OG_IMAGE_URL`; start from `public/og-image-template.html` |

### 2. Brand and design

Colors, type, spacing, and shape are design tokens in the `@theme` block of
`src/index.css`, specified by the design system document
([docs/system/DESIGN-SYSTEM.md](../system/DESIGN-SYSTEM.md)).

- Change brand colors by editing the tokens, not component classes.
- Keep text contrast at 4.5:1 or higher against its background.
- Record your brand tokens in your copy of the design system document so later
  contributors use them.

See the UI rules in [STANDARDS.md](STANDARDS.md#ui-changes).

### 3. Categories

- Service categories: `content/site/services.yaml`
- Government categories: `content/site/government.yaml`

Each category has a `category` name, `slug`, `description`, and Lucide `icon`.
Each slug needs a folder with an `index.yaml`. See
[CONTENT-GUIDE.md](CONTENT-GUIDE.md#2-files-and-naming).

### 4. Content

Replace every inherited page with your own LGU's verified content, following
[CONTENT-GUIDE.md](CONTENT-GUIDE.md). Start with the services residents use
most (civil registry, business permits, real property tax, health), using your
Citizen's Charter as the primary source.

- Remove pages you cannot source yet from `index.yaml`, or record them as known
  source gaps; do not publish another LGU's procedure.
- Downloadable forms go in `public/documents/<collection>/`.
- Update the LGU name in `scripts/qa-content.mjs`, which checks page titles and
  rejects text about other localities.

### 5. Languages

1. Add the language code to `LanguageType` in `src/types/index.ts` if missing.
2. Add it to `supportedLngs` in `src/i18n.ts`.
3. Copy `public/locales/en/common.json` to `public/locales/<code>/common.json`
   and translate it.

Translated pages follow the rules in
[CONTENT-GUIDE.md](CONTENT-GUIDE.md#10-translations).

### 6. Deploy

Follow [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md).

## Project structure

```
content/            Editable content (see content/README.md)
  site/             Category lists and structured city data
  services/         Service guides by category
  government/       Government pages by category
  reference/        Saved source evidence (read-only)
docs/
  starter/          Generic guides for any LGU (this folder)
  system/           Engineering, design, and planning docs for this site
public/             Static files served as-is (locales, documents, icons)
scripts/            Content QA, setup, and import scripts
src/
  pages/            Route-level pages
  components/
    layout/         Navbar and footer
    home/           Home page sections
    sections/       Other composed sections
    ui/             Reusable primitives (Section, Heading, Text, ...)
  data/             Content loading, navigation, curated data
  lib/              Shared rendering and content utilities
  hooks/            Shared React hooks
  types/            Shared TypeScript types
.agents/skills/     Procedures for coding agents
terraform/          Optional AWS S3 hosting
```

Architecture boundaries and testing conventions are in
[docs/system/DEVELOPMENT.md](../system/DEVELOPMENT.md).

## Contributing

All contributions follow [STANDARDS.md](STANDARDS.md):

- **Content contributors:** edit through the GitHub website using
  [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md).
- **Developers and designers:** branch from `main`, make a focused change,
  run `npm run check:ci`, and open a pull request using the template.

### Keeping a fork up to date

```bash
git remote add upstream https://github.com/<upstream-account>/<upstream-repository>.git
git fetch upstream
git switch main
git merge upstream/main
git push origin main
```

Sync before starting a new branch.

## Troubleshooting

| Symptom                     | Check                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------ |
| Install fails               | Node version matches `.nvmrc`; use `npm ci`, not `npm install`                       |
| A category shows no pages   | Its folder has `index.yaml` and the slug matches the category YAML                   |
| A page shows "not found"    | The page is listed in `index.yaml` and the file name equals the slug                 |
| `{TOKEN}` appears on a page | Add the key to the page's JSON file or set `VITE_<TOKEN>`                            |
| Content QA fails            | Read the message; see [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md#troubleshooting) |

## License

Released under CC0 1.0 (public domain dedication); see [LICENSE](../../LICENSE).
Attribution is appreciated but not required.
