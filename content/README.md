# Content

All editable data lives here. `src/` holds code only.

| Folder               | What you edit                                                                       |
| -------------------- | ----------------------------------------------------------------------------------- |
| `site/`              | Category lists (`services.yaml`, `government.yaml`), city facts, barangay officials |
| `services/<slug>/`   | `index.yaml` (page list) and one `.md` per page, optional companion `.json`         |
| `government/<slug>/` | Same layout as services                                                             |
| `reference/`         | Saved source evidence. Read-only; never imported by application code                |

## Add a category

1. Add an entry to `site/services.yaml` or `site/government.yaml`. The `icon`
   must be a valid Lucide icon name.
2. Create `services/<slug>/index.yaml` (or under `government/`) listing its pages.
3. Add one `<page-slug>.md` per page. No code change is needed: the loader finds
   every `index.yaml` by glob.

Then run `npm run check`.

## Downloadable PDFs

PDFs served to the public stay in `public/documents/` (Vite serves only that
folder as static files). Link them from Markdown as `/documents/<folder>/<file>.pdf`.
