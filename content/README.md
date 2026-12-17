# Content

All editable site data lives here; `src/` holds code only. This file covers
where things are in this site and the rules specific to it. The full writing
and formatting standard is
[docs/starter/CONTENT-GUIDE.md](../docs/starter/CONTENT-GUIDE.md); every page
must follow it. Editing through the GitHub website is explained in
[docs/starter/CONTENT-MANAGEMENT.md](../docs/starter/CONTENT-MANAGEMENT.md).

## Layout

| Folder               | What it holds                                                                       | Edit?        |
| -------------------- | ----------------------------------------------------------------------------------- | ------------ |
| `site/`              | Category lists (`services.yaml`, `government.yaml`), city facts, barangay officials | Yes          |
| `services/<slug>/`   | `index.yaml` (page list) and one `<page-slug>.md` per page                          | Yes          |
| `government/<slug>/` | Same layout as services, plus optional `<page-slug>.json` placeholder values        | Yes          |
| `reference/`         | Saved source evidence, hashes, and the source manifest                              | **Add only** |

Downloadable PDFs are in `public/documents/<collection>/` (the only folder
Vite serves as static files). Link to them as `/documents/<collection>/<file>.pdf`.

## Site-specific rules

These apply on top of the content standard.

- **LGU suffix.** Page titles end with ` — Angeles City`:
  `# Apply for a marriage license — Angeles City`. Content QA strips exactly
  this suffix to compare the title with `name` in `index.yaml`.
- **Locality.** Text about another LGU (for example leftover Lapu-Lapu or Cebu
  text from the original template) fails content QA. Neighboring offices that
  serve Angeles residents, such as a Central Luzon regional office, are fine
  when the page says why they are listed.
- **Source notes.** Pages based on the Citizen's Charter state its retrieval
  date. When a later city notice changes part of a page (for example the
  October 15, 2026 City Hall schedule), add a dated blockquote under the
  source note and link to the advisory page instead of editing the charter
  facts.
- **Primary sources.** The [Angeles City Government site](https://www.angelescity.gov.ph/)
  and its Citizen's Charter are tier 1. National agencies are tier 2 within
  their own mandate. See the source tiers in the content standard.
- **Saved charter copies.** Where a page cites a charter PDF, link the saved
  copy in `public/documents/angeles-services/` and the official PDF and source
  page, in that order.

## Page types in use

| Type            | Sections after the source note                                                               | Example                                                                        |
| --------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Procedure guide | `Where to go`, `Eligibility and requirements`, `Steps`, `Fees`, `Processing time`, `Sources` | `services/social-welfare/receive-relief-goods-or-cash-aid-during-disasters.md` |
| Multi-procedure | `Where to go`, one section per procedure, `Sources`                                          | `services/civil-documents/register-birth-certificate.md`                       |
| Referral page   | `Where to start`, then a dated `Source scope` (no source note at the top)                    | `services/business/rent-stalls-in-public-markets.md`                           |
| Office page     | Office role, officials (via placeholders where used), advisories, `Sources`                  | `government/departments/office-schedules.md`                                   |

Older pages use some variant headings (for example `## Requirements` or
`## Steps, fee, and release`). Bring a page to the standard headings when you
next edit it for another reason; do not rename headings across many pages in an
unrelated change.

## Add a page or category

**Page:** add `<page-slug>.md` to the category folder and an entry to that
folder's `index.yaml`, in the same change. `name` equals the title without
` — Angeles City`; `description` equals the first paragraph exactly.

**Category:**

1. Add an entry to `site/services.yaml` or `site/government.yaml`. The `icon`
   must be a valid Lucide React icon name.
2. Create `services/<slug>/index.yaml` (or under `government/`) listing its
   pages.
3. Add one `<page-slug>.md` per page.

No code change is needed: the loader finds every `index.yaml` by glob.

## Evidence and source gaps

- Never edit, rename, reformat, or delete anything under `reference/`.
  Content QA checks its record counts and hashes. Add new evidence as a new
  dated folder.
- Application code must never import `reference/`.
- Known source gaps (pages listed in an `index.yaml` but not yet written) are
  recorded in `reference/angeles-city/source-manifest.json`. Content QA fails
  when a listed page has no file and is not a recorded gap. The manifest is
  saved evidence too: do not edit it to make a check pass. If you cannot
  source a new page, leave it out of `index.yaml`; changes to recorded gaps
  need a real source review and a maintainer.
- Where the city has not published a fact, the page says so; see "Stating
  gaps" in the content standard.

## Before you open a pull request

Run `npm run check` (formatting, lint, types, tests, and content QA), then
complete the content checklist in the pull request template. Content QA
verifies titles, descriptions, listing names, locality, placeholders, internal
links, downloads, and the saved source evidence.
