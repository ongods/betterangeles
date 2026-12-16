---
name: docs-organization
description: Where Markdown and other documents belong in this repository, how to name them, and how to add, move, rename, or delete them without breaking links. Use when creating a doc, reorganizing docs/, adding images, PDFs, or diagrams, or touching root-level Markdown files.
---

# Documentation organization

This skill decides _where_ a document lives and _how_ it is filed. For _what_
to write and when to update it (README sync, ADR template, technical debt),
use `documentation-adr`.

## Placement

Choose the location by audience first, then by topic.

| Document                                   | Location                                   |
| ------------------------------------------ | ------------------------------------------ |
| Project overview, setup, quick start       | `README.md` (root)                         |
| Agent entry point                          | `AGENTS.md` (root); `CLAUDE.md` defers     |
| Release history                            | `CHANGELOG.md` (root)                      |
| Agent procedures                           | `.agents/skills/<skill-name>/SKILL.md`     |
| This site's engineering, design, planning  | `docs/system/`                             |
| Reusable starter kit for any LGU           | `docs/starter/`                            |
| Architecture decisions                     | `docs/decisions/NNNN-short-title.md`       |
| Images or diagrams used by a doc           | `docs/<area>/assets/` beside that doc      |
| Citizen-facing downloads (forms, charters) | `public/documents/<collection>/`           |
| Saved government source evidence           | `content/reference/` (read-only, below)    |
| Site content (service and office pages)    | `content/services/`, `content/government/` |

- `docs/system/` is specific to BetterAngeles. `docs/starter/` must stay
  generic: no Angeles-specific names, data, or decisions.
- Keep the root limited to the files listed above. A new root Markdown file
  needs a reason that a `docs/` location cannot satisfy.
- Create a new `docs/<area>/` folder only for a distinct audience or at least
  three related documents; otherwise use an existing area.
- Prefer one authoritative document per topic. Link to it instead of copying
  its content; `AGENTS.md` and the skills point to docs rather than restating
  them.

## Naming

- Docs in `docs/system/` and `docs/starter/`: `UPPER-KEBAB-CASE.md`, matching
  the existing files (for example `DESIGN-SYSTEM.md`).
- ADRs: `NNNN-kebab-case-title.md`, zero-padded and never renumbered.
- Skills: a kebab-case folder whose name matches the `name:` frontmatter,
  containing `SKILL.md`. Put supporting files for a skill inside its folder.
- Assets and downloads: lowercase kebab-case, no spaces. Keep any numeric
  prefix that an existing collection uses (`001-...pdf`).
- Start every Markdown document with one `# Title`, then a sentence that
  states its purpose. Add a status or date line for plans and inventories.

## Non-Markdown documents

- Do not commit binary documents (PDF, DOCX, images) under `docs/` unless a
  doc embeds or links them; put them in that doc's `assets/` folder.
- Files under `public/` are published with the site. Put only documents meant
  for residents there, and never anything with personal data.
- Never edit, reformat, rename, or import files in `content/reference/`. It is
  saved evidence excluded from Prettier, and application code must not import
  it.
- Prefer text formats for diagrams (Mermaid in Markdown) so they can be
  reviewed in diffs.

## Adding, moving, renaming, or deleting

1. Check `git status`; the docs tree may hold uncommitted reorganization work.
   Do not overwrite or revert it.
2. Use `git mv` for moves and renames so history follows the file.
3. Find every reference to the old path and fix it:

   ```bash
   git grep -n "OLD-NAME.md"
   ```

   Check `README.md`, `AGENTS.md`, `.agents/skills/`, `docs/`, code comments,
   and relative links inside the moved file itself.

4. Before deleting a doc, move any content still needed into its replacement
   and update links to point there. Do not leave links to deleted files.
5. A repository-wide reorganization of docs needs an ADR (see
   `documentation-adr`).
6. Update the placement table above and the table in `documentation-adr` when
   a location changes, and the skill table in `AGENTS.md` when a skill is
   added, renamed, or removed.

## Checklist

- [ ] The document is in the location its audience and topic call for.
- [ ] The file name follows the naming rules.
- [ ] No content is duplicated from another authoritative doc.
- [ ] `git grep` finds no references to old or deleted paths.
- [ ] Relative links resolve from the document's new location.
- [ ] `npm run format:check` passes (Prettier formats Markdown).
