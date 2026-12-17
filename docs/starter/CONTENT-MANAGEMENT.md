# Editing content through GitHub

This guide shows non-technical contributors how to edit and add pages using
only the GitHub website: no software to install and no command line. _What_ to
write is defined in [CONTENT-GUIDE.md](CONTENT-GUIDE.md); read it before your
first change.

## Contents

1. [Before you start](#before-you-start)
2. [How content is organized](#how-content-is-organized)
3. [Edit an existing page](#edit-an-existing-page)
4. [Add a page to an existing category](#add-a-page-to-an-existing-category)
5. [Add a new category](#add-a-new-category)
6. [Update officials on government pages](#update-officials-on-government-pages)
7. [After you open a pull request](#after-you-open-a-pull-request)
8. [Markdown quick reference](#markdown-quick-reference)
9. [Troubleshooting](#troubleshooting)

## Before you start

You need a free GitHub account and the official source for every fact you will
add (a Citizen's Charter, ordinance, or official page). If you cannot cite a
source, do not add the fact; see
[Stating gaps](CONTENT-GUIDE.md#6-stating-gaps).

All changes go through a **pull request** so that a reviewer and the automatic
checks can confirm them before they reach the live site. GitHub creates the
pull request for you when you save an edit; never choose an option that
commits directly to `main`.

## How content is organized

All content lives in the `content/` folder at the top of the repository:

```
content/
├── site/
│   ├── services.yaml        # List of service categories
│   └── government.yaml      # List of government categories
├── services/
│   └── <category-slug>/
│       ├── index.yaml       # List of pages in this category
│       └── <page-slug>.md   # One file per page
├── government/
│   └── <category-slug>/
│       ├── index.yaml
│       ├── <page-slug>.md
│       └── <page-slug>.json # Optional values for {PLACEHOLDER} tokens
└── reference/               # Saved source evidence: never edit
```

Three kinds of file matter to you:

| File         | Holds                                                     |
| ------------ | --------------------------------------------------------- |
| `index.yaml` | The name, slug, and one-sentence description of each page |
| `*.md`       | The page itself, written in Markdown                      |
| `*.json`     | Optional values (such as officials' names) for a page     |

See [content/README.md](../../content/README.md) for the folders this site
uses.

## Edit an existing page

1. Open the repository on GitHub and go to `content/services/<category>/` (or
   `content/government/<category>/`).
2. Open the page file, for example `apply-for-a-marriage-license.md`.
3. Select the **pencil icon** ("Edit this file"). If you do not have write
   access, GitHub makes a copy (a fork) for you automatically.
4. Make your change. Follow the page anatomy and formatting rules in
   [CONTENT-GUIDE.md](CONTENT-GUIDE.md).
5. If you change a fact, update the source note's date and the `## Sources`
   list.
6. If you change the first paragraph, make the same change to the
   `description` in that folder's `index.yaml`. They must match exactly.
7. Select **Commit changes...**, write a message such as
   `fix(content): update marriage license fee`, choose **Create a new branch
   for this commit and start a pull request**, and select **Propose changes**.
8. Fill in the pull request template, including the content checklist, and
   select **Create pull request**.

## Add a page to an existing category

A new page needs two changes in the same pull request.

### 1. Create the page

1. Go to the category folder and select **Add file → Create new file**.
2. Name it `<page-slug>.md`: lowercase words joined by hyphens, starting with
   the action, for example `apply-for-a-health-card.md`.
3. Write the page using the anatomy in
   [CONTENT-GUIDE.md](CONTENT-GUIDE.md#3-page-anatomy). The first line is
   `# <Name> — <LGU name>`.
4. Commit it to a **new branch** (not `main`) and start a pull request.

### 2. List the page in `index.yaml`

On the **same branch**, open the category's `index.yaml` and add an entry:

```yaml
pages:
  - name: 'Apply for a health card for work or study'
    slug: 'apply-for-a-health-card'
    description: 'Get the health card required for food handlers and other workers in <LGU name>.'
```

- `name` equals the page title without ` — <LGU name>`.
- `slug` equals the file name without `.md`.
- `description` equals the page's first paragraph, character for character.

A page that is not listed in `index.yaml` does not appear on the site.

## Add a new category

A new category also needs a code-free registration in `content/site/`:

1. Add an entry to `content/site/services.yaml` (or `government.yaml`):

   ```yaml
   - category: 'Transport and Traffic'
     slug: 'transport-traffic'
     description: 'Tricycle franchises, traffic violations, and terminal information in <LGU name>.'
     icon: 'Bus'
   ```

   `icon` must be a [Lucide icon](https://lucide.dev/icons/) name, written as
   in its React component (`Bus`, `HeartPulse`).

2. Create `content/services/<slug>/index.yaml` listing the category's pages.
3. Add one `.md` file per page, as above.

The site finds the new `index.yaml` automatically; no code change is needed.

## Update officials on government pages

Some government pages use tokens such as `{MAYOR}`. Their values live in a
JSON file with the same name as the page:

```json
{
  "MAYOR": "Full Name",
  "VICE_MAYOR": "Full Name",
  "YEAR_ELECTED": "2025"
}
```

When an official changes, edit only the JSON file, and cite the official
source (for example the COMELEC proclamation or the LGU's announcement) in the
pull request. Keep the quotes and commas exactly as they are; a missing comma
breaks the file.

## After you open a pull request

- Automatic checks run on every pull request. A red cross means a check failed;
  open **Details** to read the message. Common content failures and their
  fixes are under [Troubleshooting](#troubleshooting).
- A reviewer compares your change with its sources and may ask for edits. Make
  them on the same branch; the pull request updates itself.
- Once approved and merged, the change goes live with the next deployment.

## Markdown quick reference

| You type                                                      | You get            |
| ------------------------------------------------------------- | ------------------ |
| `## Where to go`                                              | Section heading    |
| `### On-time registration`                                    | Subsection heading |
| `**₱250**`                                                    | Bold text          |
| `- Valid ID.`                                                 | Bullet point       |
| `1. Submit the form.`                                         | Numbered step      |
| `[office schedule](/government/departments/office-schedules)` | Link               |
| `> Based on ... documents.`                                   | Note (blockquote)  |

Tables:

```markdown
| Item             | Fee  |
| ---------------- | ---- |
| Marriage license | ₱250 |
```

Do not add `# ` headings after the first line, `---` lines between sections,
or emoji in headings.

## Troubleshooting

| Check message                           | What to do                                                                  |
| --------------------------------------- | --------------------------------------------------------------------------- |
| `Incorrect description`                 | Make the page's first paragraph and the `index.yaml` description identical  |
| `Listing title mismatch`                | Make `name` in `index.yaml` equal the title without ` — <LGU name>`         |
| `Broken link`                           | Fix the path; internal links look like `/services/<category>/<slug>`        |
| `Unlisted linked page`                  | Add the linked page to its `index.yaml`, or link to a listed page           |
| `New missing page`                      | A page listed in `index.yaml` has no `.md` file; add it or remove the entry |
| `Wrong locality or unresolved template` | Remove text about another LGU or a leftover `{PLACEHOLDER}` token           |
| Prettier / format check failed          | A maintainer can run `npm run format`; or match the spacing of nearby files |

Other problems:

- **I cannot find a page.** Service pages are in `content/services/<category>/`;
  office pages are in `content/government/<category>/`.
- **My change is not on the live site.** It appears only after the pull request
  is merged and the site is redeployed.
- **I made a mistake.** Edit the file again on the same branch, or close the
  pull request and start over. Nothing reaches the site until it is merged.

Still stuck? Open an issue describing what you tried, or ask in your pull
request.

Found something wrong but do not want to edit it yourself? Open an issue and
choose **Bug report**. The steps are in
[STANDARDS.md](STANDARDS.md#bugs).
