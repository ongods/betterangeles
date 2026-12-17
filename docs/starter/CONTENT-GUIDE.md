# Content standard

This is the authoritative standard for resident-facing content: service guides,
government office pages, and their index entries. Every new or edited page must
follow it. Where a rule is checked automatically, the check is named.

- **Who it is for:** anyone writing or reviewing content, including
  non-technical contributors and coding agents.
- **How to edit files:** see [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md).
- **Where the files live in this site:** see
  [content/README.md](../../content/README.md).
- **Code, UI, and pull request rules:** see [STANDARDS.md](STANDARDS.md).

**Must** and **must not** are requirements: a page that breaks one is not
merged. **Should** is the expected practice: if you break a _should_ rule,
explain why in the pull request.

**Content QA** is the automatic check that runs on every pull request (and
locally with `npm run qa:content`). Rules it checks are marked below.

Found a mistake on a published page but do not want to fix it yourself?
[Report it as a bug](STANDARDS.md#bugs).

## 1. Principles

1. **Accuracy over coverage.** Residents act on this information: they travel to
   offices, pay fees, and miss work. A missing fact stated honestly is better
   than a plausible fact that is wrong.
2. **Never invent or infer.** Every name, fee, requirement, schedule, address,
   phone number, and step must come from a source you can cite. Do not fill
   gaps from general knowledge, another LGU's procedure, or "typical"
   national requirements.
3. **Say what is missing.** When the source does not publish a fact, write that
   plainly (see [Section 6](#6-stating-gaps)).
4. **Resident first.** Write for a resident with no government background, on a
   phone, in a hurry. Lead with what to do and where to go.
5. **Show sources and dates.** Every page lists its sources and says when
   they were published or retrieved.

## 2. Files and naming

| Item              | Rule                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------ |
| Category folder   | `content/services/<category-slug>/` or `content/government/<category-slug>/`               |
| Page file         | `<page-slug>.md` in its category folder                                                    |
| Companion data    | Optional `<page-slug>.json` with the same slug (see [Section 9](#9-placeholders))          |
| Slugs             | Lowercase ASCII, words joined by single hyphens, no dates or LGU names unless essential    |
| Service slugs     | Match the page name: `apply-for-a-marriage-license`, not `marriage.md` or `form-12`        |
| Category registry | Every category is listed in `content/site/services.yaml` or `content/site/government.yaml` |
| Page registry     | Every page is listed in its category's `index.yaml`                                        |

Slugs are public URLs. Do not rename a published slug without keeping the old
URL working; treat a rename as a breaking change and say so in the pull request.

### Category entry (`content/site/*.yaml`)

```yaml
categories:
  - category: 'Health Services' # Display name, title case
    slug: 'health-services' # Must equal the folder name
    description: 'Health-center consultations, immunization, and health cards in <LGU name>.'
    icon: 'Heart' # A valid Lucide React icon name
```

### Page entry (`index.yaml`)

```yaml
pages:
  - name: 'Apply for a marriage license'
    slug: 'apply-for-a-marriage-license'
    description: 'Prepare the documents and seminar requirements listed by the <LGU name> Local Civil Registry.'
```

- Quote every string with single quotes.
- `name` must equal the page title without the LGU suffix (checked by content
  QA).
- `description` must equal the page's first paragraph character for character
  (checked by content QA). Keep it to one sentence of about 80–160 characters.

## 3. Page anatomy

Every service guide and government office page has this shape, in this order:

```markdown
# <Name> — <LGU name>

<One-sentence description, identical to index.yaml.>

> Based on <office or publisher> documents retrieved on <Month D, YYYY>.
> Confirm current arrangements with the office before visiting.

## Where to go

## Eligibility and requirements

## Steps

## Fees

## Processing time

## Sources
```

1. **Title (must).** The first line is `# <Name> — <LGU name>`, using an em dash
   (`—`) with a space on each side. It is the only `#` heading on the page.
2. **Description (must).** A blank line, then one sentence that matches
   `index.yaml`. The loader uses it as the page and search description. Do not
   start it with `>` or formatting.
3. **Source note (must).** A blockquote giving the source and its full date
   (`Month D, YYYY`). Add further dated blockquotes for later notices that change what the page says,
   for example `> **Schedule update (October 15, 2026):** ...`.
4. **Body sections.** Use the standard headings below, in this order, and only
   those the evidence supports. Do not keep an empty heading.
5. **Sources (must).** `## Sources` is the last section of the page.

Content QA checks this structure on every service guide:

- exactly one `#` title;
- no skipped heading levels;
- no formatting, links, or emoji in headings;
- no `---` rules;
- a dated source note, with `## Sources` as the last section (or the referral
  pattern below).

### Standard section headings

| Heading                           | Contains                                                  |
| --------------------------------- | --------------------------------------------------------- |
| `## Where to go`                  | Office name, building and floor, days and hours, contacts |
| `## Eligibility and requirements` | Who qualifies; documents to bring, as a list              |
| `## Steps`                        | Numbered steps, one action each                           |
| `## Fees`                         | Each published amount and what it covers                  |
| `## Processing time`              | Published times, with the conditions the source states    |
| `## Sources`                      | Every source cited on the page                            |

When one page covers several procedures (for example on-time and delayed
registration), give each procedure its own `##` section between
`## Where to go` and `## Sources`, named after the procedure, and keep the
requirements, fee, and time inside it.

### Referral and directory pages

Some pages point residents to an office or a list rather than describing one
procedure. They may omit the source note and instead end with a dated source
section:

```markdown
## Where to start

## Source scope
```

The closing section is `## Source scope`, `## Sources`, or (for a single
source) `## Source`. It states which records the page is based on, when they
were published or retrieved (at least the month and year), and what they do
not cover. Content QA rejects a page that has neither a dated source note nor
a dated closing source section. Do not use this pattern for a procedure
guide.

### Headings

- Use sentence case: `## Where to go`, not `## Where To Go`.
- Do not number headings or put emoji, links, or bold text in them.
- Do not skip levels: `##` then `###`. Use `###` only inside a `##` section.
- Do not use `---` horizontal rules between sections; headings already
  separate them.

## 4. Writing style

- **Plain language.** Short sentences (aim for 20 words or fewer). One idea per
  paragraph; three sentences at most.
- **Second person, active voice, action first.** "Bring two valid IDs to the
  Treasurer's Office," not "Applicants are required to present identification."
- **Expand acronyms on first use** on each page: "City Social Welfare and
  Development Office (CSWDO)". Use the short form afterwards.
- **Quote, do not paraphrase, legal and money terms.** Copy fee names,
  requirement names, and legal conditions exactly as the source prints them.
  You may fix obvious typography (spacing, capitalization of a heading) but not
  meaning.
- **Attribute uncertain or dated facts.** "The saved charter lists..." or "The
  October 7, 2026 report states..." when the fact may have changed.
- **Neutral tone.** No praise of officials, campaign language, or opinions.
  Name officials only by their official role and name.
- **Local terms.** Use the names residents use for places and offices, and add
  the formal name once if it differs.

### Service names

Name a service by what the resident does: **[action verb] + [service or
benefit] + [for whom or why, if needed]**, in sentence case, usually 5–10
words.

| Do                                         | Do not                          |
| ------------------------------------------ | ------------------------------- |
| Apply for a health card for work or study  | Health Card Application Process |
| Secure a sanitary permit for your business | Sanitary Permit Requirements    |
| Get free family planning counseling        | LGU Family Planning Services    |

Preferred verbs: Apply, Get, Request, Register, Pay, Renew, Join, Find, Report,
Access, Receive.

## 5. Formatting conventions

| Item               | Write                                                      | Not                                |
| ------------------ | ---------------------------------------------------------- | ---------------------------------- |
| Dates in prose     | `October 7, 2026`                                          | `10/07/26`, `7 Oct`, `Oct. 7`      |
| Dates in data/JSON | `2026-10-07` (ISO 8601)                                    | Any other form                     |
| Days               | `Monday–Friday` (en dash)                                  | `Mon-Fri`                          |
| Times              | `8:00 a.m.–5:00 p.m.`                                      | `8AM-5PM`, `08:00-17:00`           |
| Money              | `₱1,500` or `₱1,500.00` exactly as the source prints it    | `PHP 1500`, `P1,500`, `1500 pesos` |
| Free service       | "No fee is published" or the source's own wording ("free") | "Free" when the source is silent   |
| Landline           | `(045) 123-4567`                                           | `045-1234567`, `+63451234567`      |
| Mobile (official)  | `0917 123 4567`                                            | Personal numbers of any kind       |
| Email              | Plain text: `office@example.gov.ph`                        | Personal addresses                 |
| Durations          | `10 minutes`, `3 working days`, as the source states       | `10 mins`, `3d`                    |
| Ranges             | En dash with no spaces: `18–20 years old`, `pages 3–5`     | Hyphen or "to" mixed in one page   |

- **Bold** only the fact a resident acts on: an amount, a deadline, an office
  location, a required document. Never bold whole sentences.
- Use numbered lists for steps that happen in order; bullets for everything
  else. End list items with a period when they are sentences.
- Use a table only for data with two or more comparable columns (fees by
  item, offices by barangay). Every table has a header row.
- Use _italics_ sparingly, and not for emphasis of warnings; use a blockquote
  for a warning or notice.

### Links

- Link text says where the link goes: `[office schedule advisory](...)`, never
  `[click here](...)` or a bare URL.
- Internal pages use root-relative paths without `.md`:
  `/services/<category>/<slug>` and `/government/<category>/<slug>`. Linked
  service pages must exist and be listed in their `index.yaml` (checked by
  content QA).
- Downloads use `/documents/<collection>/<file>.pdf`, and the file must exist
  in `public/documents/` (checked by content QA).
- External links go to the official source, not to a search result, shortener,
  or tracking URL.

### Images

Prefer text and tables to images. When an image is necessary, give it alt text
that states what the image shows and says, keep it under 200 KB, and do not
put essential information only inside an image.

## 6. Stating gaps

When a source does not publish something, say so in the section where a
resident would look for it, then tell them what to do:

- "The city has not published a fee for this service. Ask the office before you
  go."
- "No processing time is published."
- "Direct telephone numbers for this office are not published in the October
  2026 reports."

Do not remove a section only because its fact is missing if residents would
expect it (fees, requirements, where to go). Do not guess.

## 7. Sources and evidence

### Source tiers

| Tier | Source                                                                      | Use                                                                     |
| ---- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| T1   | The LGU's own documents: Citizen's Charter, ordinances, official pages      | Primary evidence for procedures, fees, offices, officials               |
| T2   | National agencies (`*.gov.ph`) within their own mandate                     | Primary evidence for that agency's services                             |
| T3   | Web archive captures of T1 or T2 pages                                      | Primary evidence, dated by the capture                                  |
| T4   | Established news organizations                                              | Corroboration and leads; never the only source for a fee or requirement |
| T5   | OpenStreetMap, Wikipedia, community or unofficial social media pages        | Leads only                                                              |
| None | SEO "requirements" sites, content farms, AI summaries, other LGUs' charters | Never cite                                                              |

### Rules

- Cite every source the page relies on in `## Sources`.
- When two sources disagree, keep both with their dates and say they differ.
  Do not pick one unless the newer one says it replaces the older one.
- Do not mix facts from an older and a newer document into one statement.
- Saved source evidence is read-only. Never edit, rename, reformat, or delete
  saved evidence; add a new dated snapshot instead.
- Do not list a page in `index.yaml` until it can be written from sources.
  Pages already listed without a source are recorded as known source gaps in
  the site's source manifest; that record changes only after a real source
  review, never to make a check pass.

### Sources section format

One list item per source, with title, publisher, and the published or
retrieved date:

```markdown
## Sources

- [Issuance of Marriage License (Citizen's Charter, retrieved August 11, 2026)](https://example.gov.ph/charter.pdf)
- Business permit: [saved PDF](/documents/<collection>/001-business-permit.pdf) · [official PDF](https://example.gov.ph/permit.pdf) · [source page](https://example.gov.ph/charter)
```

## 8. Privacy and safety

- Publish only officials' names, official roles, and official office contacts.
- Never publish personal mobile numbers, personal email addresses, home
  addresses, or details about private individuals, even if a source shows them.
- Do not publish anything residents could mistake for an official form,
  receipt, or payment channel. Link to the official one instead.
- Files in `public/` are published as-is. Put only resident-facing documents
  there, and check them for personal data first.

## 9. Placeholders

A page may use `{PLACEHOLDER}` tokens for values that differ per deployment,
such as officials' names. Values resolve from the companion `<slug>.json`, then
from a `VITE_<KEY>` environment variable; otherwise the token stays visible.

- Use uppercase snake case: `{MAYOR}`, `{YEAR_ELECTED}`.
- Use placeholders only on government office pages, for values that change
  with an election or deployment. Write everything else directly.
- Service guides must not contain placeholders (checked by content QA).
- When an official changes, update the JSON file only.

## 10. Translations

English is the source language. A translated page must match the English page
in facts, dates, and sources; translate meaning, not word for word, and keep
office names, fees, and document names exactly as the source prints them.
Interface text lives in `public/locales/<lang>/common.json`.

## 11. Review checklist

Copy this into the pull request for content changes.

- [ ] Title is `# <Name> — <LGU name>` and `<Name>` matches `index.yaml`.
- [ ] First paragraph matches the `index.yaml` description exactly.
- [ ] A dated source note follows the description.
- [ ] Standard headings, in order, sentence case, with `## Sources` last.
- [ ] Every fact traces to a cited T1–T3 source (T4 only as corroboration).
- [ ] Missing facts are stated as missing, not guessed.
- [ ] Dates, money, times, and phone numbers follow Section 5.
- [ ] Acronyms are expanded on first use.
- [ ] Link text is descriptive; internal links and downloads resolve.
- [ ] No personal data, no placeholders in service guides, no other LGU's text.
- [ ] `npm run check` passes (includes content QA).
