# BetterAngeles Design System

**Status:** Specification (v1.2)
**Scope:** Visual foundations, component standards, interaction and accessibility standards, homepage layout structure, and the scoped Heritage Exhibition mode.
**References:**

- **Visual language & rigidity:** [BetterGov.ph](https://bettergov.ph/) Kapwa "Broadsheet & Official Form" design discipline
- **Civic portal layout & task architecture:** [BetterSolano.org](https://bettersolano.org/) + BetterAngeles Planning Document (`layout` tab, Nov 7 snapshot)
- **Color identity:** Official Angeles City Government portal ([angelescity.gov.ph](https://angelescity.gov.ph/))

**How to use this document:** read Section 1 for the ideas behind the design. Before you build or restyle anything, find its rules here: colors (Section 2), corners and shadows (Section 3), text (Section 4), spacing (Section 5), components (Section 6), and the accessibility checks every page must pass (Section 7). The exact values in the tables are what the code uses; copy them, do not approximate them. If something you need is missing, add it to this document in the same change.

---

## 1. Design Philosophy & Guiding Principles

BetterAngeles is a **public service tool**, not a marketing site. People come to do one thing, such as renew a business permit, check what a civil registry request needs, find an office, or look up a public record. Many use a phone on a slow connection.

1. **Look like a newspaper or an official form:** Build structure from thin `1px` lines, flat blocks of color, clear heading sizes, and even spacing. Do not use soft shadows, gradients, or rounded "pill" shapes.
2. **Start with the task:** Organize pages around what residents and businesses need to do (_Apply, Verify, Locate, Check_), not around how the government is organized. Put answers, requirements, and links to official portals first.
3. **Use color sparingly:** Most of every page is white (`#FFFFFF`) with dark text (`#1E293B` / `#111111`). Angeles Crimson (`#D20404` / `#B40404`) is only for the site's identity, the main action, the current menu item, and links.
4. **Be honest about data:** Never make up live weather, emergency alerts, map locations, or budgets. Every number, live feed, and public record shows its source and date, or says plainly that it is not available.
5. **Accessible and fast by default:** Every component and page meets WCAG 2.2 Level AA (the international accessibility standard): enough contrast, full keyboard use, large enough touch targets, and less motion for people who ask for it.

---

## 2. Color System (Angeles City Identity)

Derived from `https://angelescity.gov.ph/`'s global palette (`#D20404`, `#B40404`, `#1E293B`, `#334155`, `#FFFFFF`, `#F0F5FA`, `#111111`, `#D1D5DB`) and expanded into a WCAG 2.2 AA–verified civic token scale defined in `src/index.css` `@theme`.

Use semantic tokens exclusively in components and pages—never raw hex values (except HTML `<meta name="theme-color">`) or legacy blue color scales (`bg-blue-*`, `text-blue-*`, `primary-*`).

### 2.1 Brand & Surface Tokens

| Token                    | Hex       | Role                                                                                                                         | Verified Contrast                                  |
| :----------------------- | :-------- | :--------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------- |
| `--color-brand-50`       | `#FDF2F2` | Subtle crimson tint (card hover / active notice tint)                                                                        | —                                                  |
| `--color-brand-100`      | `#FCE4E4` | Soft crimson highlight / selection fill                                                                                      | —                                                  |
| `--color-brand-200`      | `#F5BDBD` | Subtle crimson structural border                                                                                             | —                                                  |
| `--color-brand-500`      | `#D20404` | **Angeles Crimson** (`--ast-global-color-0`): Primary buttons, active top/bottom rules, brand marks                          | `5.59:1` on `#FFFFFF` (AA)                         |
| `--color-brand-600`      | `#B40404` | **Deep Angeles Crimson** (`--ast-global-color-1`): Body links, primary button hover, focus accent                            | `7.10:1` on `#FFFFFF` (AAA); `6.47:1` on `#F0F5FA` |
| `--color-brand-700`      | `#960303` | Pressed states, high-contrast links on tinted backgrounds                                                                    | `9.09:1` on `#FFFFFF` (AAA)                        |
| `--color-brand-800`      | `#8A0303` | **Band Crimson**: Flat homepage masthead / hero ground (dignified, never neon, zero gradient)                                | `10.02:1` with `#FFFFFF` text                      |
| `--color-brand-900`      | `#690202` | Deep crimson border/divider on Band Crimson surfaces                                                                         | `12.60:1` with `#FFFFFF` text                      |
| `--color-paper`          | `#FFFFFF` | **Paper White** (`--ast-global-color-4`): Default page ground and card surface                                               | —                                                  |
| `--color-paper-tint`     | `#F0F5FA` | **Cool Mist Tint** (`--ast-global-color-5`): Alternating structural bands (City Snapshot, secondary rails)                   | —                                                  |
| `--color-paper-subtle`   | `#F8FAFC` | Table header ground, recessed form panels, code/data blocks                                                                  | —                                                  |
| `--color-obsidian`       | `#111111` | **Obsidian** (`--ast-global-color-6`): Top utility strip, site footer ground                                                 | `18.88:1` with `#FFFFFF` text                      |
| `--color-gray-200`       | `#E9ECEF` | Secondary metadata and body text on Obsidian surfaces                                                                        | `16.09:1` on `#111111`                             |
| `--color-ink`            | `#1E293B` | **Heading Ink** (`--ast-global-color-2`): Primary headings, strong labels, primary card titles                               | `14.63:1` on `#FFFFFF`                             |
| `--color-ink-body`       | `#334155` | **Body Ink** (`--ast-global-color-3`): Primary reading prose, list items                                                     | `10.35:1` on `#FFFFFF`                             |
| `--color-ink-muted`      | `#475569` | Secondary descriptions, timestamps, metadata, captions                                                                       | `7.58:1` on `#FFFFFF`                              |
| `--color-rule`           | `#D1D5DB` | **Structural Hairline** (`--ast-global-color-7`): Card borders, section dividers, table rules _(decorative/structural only)_ | `1.47:1` (structural only)                         |
| `--color-rule-strong`    | `#94A3B8` | Heavy divider accents, table header bottom rule                                                                              | `2.85:1`                                           |
| `--color-control-border` | `#64748B` | **Interactive Control Border** (`input`, `select`, `checkbox`, ghost buttons — satisfies WCAG 1.4.11 ≥ 3:1)                  | `4.76:1` on `#FFFFFF` (AA UI)                      |

### 2.2 Semantic & Alert Tokens (Red-Brand Rule)

> **Guardrail:** Because Angeles City's primary brand color is Crimson (`#D20404`), **red must never be used for emergency alerts or warning banners**—otherwise urgent public advisories visually blend into brand chrome.

| Semantic Role                   | Ground                          | Border (Left 4px) | Ink       | Contrast               | CSS Tokens                                                                                          | Usage                                                                                                                   |
| :------------------------------ | :------------------------------ | :---------------- | :-------- | :--------------------- | :-------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| **Emergency / Urgent Advisory** | `#FEF3C7` (or `#FACC15` banner) | `#111111`         | `#111111` | `12.33:1` on `#FACC15` | `--color-advisory-bg`, `--color-advisory-banner`, `--color-advisory-border`, `--color-advisory-ink` | Real verified city advisories, weather warnings, suspensions (always paired with `[ADVISORY]` or `[URGENT]` mono flag). |
| **Caution / Verification Gap**  | `#FFFBEB`                       | `#B45309`         | `#78350F` | `7.80:1`               | `--color-caution-bg`, `--color-caution-border`, `--color-caution-ink`                               | Dated records, unverified contacts, incomplete source data notices.                                                     |
| **Success / Verified**          | `#F0FDF4`                       | `#15803D`         | `#14532D` | `9.20:1`               | `--color-success-bg`, `--color-success-border`, `--color-success-ink`                               | Confirmed online portals, quiz correct answers, live feed synced state.                                                 |
| **Informational / Neutral**     | `#F0F5FA`                       | `#1E293B`         | `#1E293B` | `13.40:1`              | `--color-info-bg`, `--color-info-border`, `--color-info-ink`                                        | Community-guide disclaimers, methodology notes, empty states.                                                           |
| **Form Error**                  | `#FDF2F2`                       | `#960303`         | `#7F1D1D` | `9.40:1`               | `--color-form-error-bg`, `--color-form-error-border`, `--color-form-error-ink`                      | Inline form validation errors (always paired with icon + explicit error text, never color alone).                       |
| **Editorial Gold Accent**       | —                               | `#B4832C`         | —         | Non-text only          | `--color-accent-gold`                                                                               | Rare non-interactive heritage accent (Antipulu Gold); never used for body text or links.                                |

Shared `.notice` classes: `.notice` (default neutral info), `.notice-info`, `.notice-advisory`, `.notice-advisory-banner`, `.notice-caution`, `.notice-success`, `.notice-error`.

---

## 3. Shape, Rigidness & Elevation

There are two kinds of corners. Layout pieces (sections, cards, panels, tables) have **square corners**. Things you can click or type in, and pop-ups that appear over the page, have **slightly rounded `2px` corners**. The table below lists each case.

| Surface Class                                                                                                                | Border Radius               | Border Rule                                                                        | Shadow                                                                     |
| :--------------------------------------------------------------------------------------------------------------------------- | :-------------------------- | :--------------------------------------------------------------------------------- | :------------------------------------------------------------------------- |
| **Structural Containers** (sections, masthead, cards, info panels, callouts, notices, tables, map frame, quiz panel, footer) | **`0px`** (`rounded-none`)  | `1px solid var(--color-rule)` (or full-bleed hairline between bands)               | `none`                                                                     |
| **Metadata Stamps** (eyebrows, status flags, date tags)                                                                      | **`0px`** (`rounded-none`)  | `1px solid` semantic border (optional)                                             | `none`                                                                     |
| **Interactive Controls** (`button`, `input`, `select`, `textarea`, `checkbox`, filter tags/chips, quick-search chips)        | **`2px`** (`rounded-[2px]`) | `1px solid var(--color-control-border)` (or `transparent` on solid primary button) | `none`                                                                     |
| **Transient Overlays** (search autocomplete dropdown, mobile menu drawer, popovers)                                          | **`2px`** (`rounded-[2px]`) | `1px solid var(--color-ink)` or `var(--color-control-border)`                      | `--shadow-overlay` (`shadow-overlay`: `0 4px 12px rgba(17, 17, 17, 0.12)`) |
| **Circular Exceptions** (radio buttons, validated map point markers)                                                         | `9999px` (`rounded-full`)   | `2px solid`                                                                        | `none`                                                                     |

**Prohibited Patterns:**

- No `rounded-lg`, `rounded-xl`, `rounded-2xl`, or `rounded-full` pills on cards, panels, buttons, inputs, or filter tags.
- No drop shadows on static cards or hero panels.
- No background gradients on headers, heroes, buttons, or cards.
- No hover effects that lift an element (`-translate-y-1`), and no bounce animations. To show hover, darken the border, add a thin crimson line on the top or left, or tint the background (`transition-colors duration-150`).

---

## 4. Typography System

The site uses three typefaces, each with its own job. They load with `display=swap` and fall back to system fonts, so text is readable right away on slow connections.

### 4.1 Font Stacks

- **Display (`--font-display`):** `'Figtree', ui-sans-serif, system-ui, -apple-system, sans-serif` — headings (`h1`–`h4`), hero titles, KPI numbers. Weights: `600` (Semibold) and `700` (Bold) only. Always upright, always sentence case (never italic, never all-caps).
- **Body & UI (`--font-sans`):** `'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif` — body copy, navigation, buttons, form labels, service instructions. Weights: `400`, `500`, `600`.
- **Metadata & Eyebrows (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` — eyebrows, flags, source dates, PSGC/school IDs, tabular statistics labels. Weights: `400`, `500`, `600`. Never used for full sentences.

### 4.2 Modular Type Scale

| Role                               | Font           | Mobile             | Desktop (`md+`)    | Weight  | Line Height | Tracking                   |
| :--------------------------------- | :------------- | :----------------- | :----------------- | :------ | :---------- | :------------------------- |
| **Display Hero (`h1` home)**       | Figtree        | `2rem` (32px)      | `2.75rem` (44px)   | 700     | `1.12`      | `-0.025em`                 |
| **Page Title (`h1` inner)**        | Figtree        | `1.75rem` (28px)   | `2.25rem` (36px)   | 700     | `1.18`      | `-0.02em`                  |
| **Section Heading (`h2`)**         | Figtree        | `1.375rem` (22px)  | `1.75rem` (28px)   | 700     | `1.22`      | `-0.015em`                 |
| **Subsection / Card Group (`h3`)** | Figtree        | `1.125rem` (18px)  | `1.25rem` (20px)   | 600     | `1.30`      | `-0.01em`                  |
| **Item / Card Title (`h4`)**       | Figtree        | `1rem` (16px)      | `1.0625rem` (17px) | 600     | `1.35`      | `-0.005em`                 |
| **Lead Paragraph**                 | Inter          | `1.0625rem` (17px) | `1.125rem` (18px)  | 400     | `1.55`      | `0`                        |
| **Body Copy (default)**            | Inter          | `1rem` (16px)      | `1rem` (16px)      | 400     | `1.60`      | `0`                        |
| **Compact UI / Secondary**         | Inter          | `0.875rem` (14px)  | `0.875rem` (14px)  | 400–500 | `1.50`      | `0`                        |
| **Eyebrow / Flag**                 | JetBrains Mono | `0.75rem` (12px)   | `0.75rem` (12px)   | 500–600 | `1.20`      | `0.08em` (`uppercase`)     |
| **KPI / Stat Numeral**             | Figtree        | `1.75rem` (28px)   | `2.25rem` (36px)   | 700     | `1.10`      | `-0.02em` + `tabular-nums` |

### 4.3 Eyebrow, Flag, Measure & Numeral Rules

- **Eyebrows** sit directly above section titles or card titles to orient category/scope (e.g., `SERVICES`, `CITY SNAPSHOT`, `PUBLIC RECORDS`, `08 GUIDES`).
- **Never place an eyebrow in a page masthead/hero**—the page `h1` stands alone.
- **No redundant eyebrows:** Never repeat the heading text immediately below an eyebrow (e.g., `SERVICES` above `Services`).
- **Flags** mark status, format, or provenance (`OFFICIAL PORTAL`, `LIVE FEED`, `ARCHIVED · 2026`, `UNVERIFIED CONTACT`). Always 1–3 words, uppercase mono, `0px` corners.
- **Measure & Numerals:** Cap prose paragraphs at `65ch` (`max-w-[65ch]`). Apply `font-variant-numeric: tabular-nums` on all populations, barangay counts, fees, dates, and table columns.

---

## 5. Layout Grid, Container & Spacing Rhythm

### 5.1 Container & Breakpoints

- **Max Container Width:** `75rem` (`1200px`), centered (`mx-auto w-full max-w-[75rem]`).
- **Horizontal Gutters:** `1rem` (`16px`) on `<640px`, `1.5rem` (`24px`) on `640px–1023px`, `2rem` (`32px`) on `≥1024px`.
- **Responsive Breakpoints:**
  - `sm`: `640px` (large phones / 2-col grids)
  - `md`: `768px` (tablets / split layouts)
  - `lg`: `1024px` (desktop / 12-col grids & sidebars)
  - `xl`: `1280px` (full horizontal desktop navigation bar)
- **Zero Page-Level Horizontal Overflow:** Every route must maintain `document.documentElement.scrollWidth <= window.innerWidth` across `375px`, `768px`, `1024px`, and `1440px` viewports; wide data tables scroll inside `.table-scroll`.

### 5.2 Spatial Scale & Band Separation (`4px` Base Unit)

- **Tight internal spacing:** `8px` (`gap-2`), `12px` (`gap-3`) — icon-to-label, eyebrow-to-heading, compact meta rows.
- **Card internal padding:** `20px` (`p-5`) standard; `24px` (`p-6`) for feature panels/sidebars.
- **Grid gutters:** `16px` (`gap-4`) for dense card grids; `24px–32px` (`gap-6 lg:gap-8`) for multi-column editorial bands; `48px` (`gap-12`) for primary-content + sidebar splits.
- **Section vertical rhythm:**
  - Masthead / Hero band: `py-10 md:py-14` (`40px` / `56px`).
  - Standard content bands: `py-12 md:py-16` (`48px` / `64px`).
  - Section header bottom margin: `mb-6 md:mb-8` (`24px` / `32px`).
- **Band Separation Rule:** Adjacent sections must either alternate surface ground (`Paper White` ↔ `Paper Tint`) OR be separated by a crisp `1px solid var(--color-rule)` border—never two undifferentiated white blocks colliding without a hairline divider.

---

## 6. Core Component Specifications

### 6.1 Buttons & Links

- **Semantic Split:** `<button>` performs an action (submit search, refresh feed, toggle filter, answer quiz). `<a>` / `<Link>` navigates to another view or external portal. Never style a standard page link as a solid primary button unless it is the sole primary CTA in a view.
- **One Primary CTA Rule:** Maximum **one solid Crimson button** (`#D20404`, hover `#B40404`, white text) per viewport/section.
- **Fixed Heights (Exact Alignment):**
  - `sm`: `h-9` (`36px`), `px-3.5`, `text-sm` (used only for non-touch-critical secondary density where explicitly paired; interactive controls follow the `44px` floor in Section 7)
  - `md` (default): `h-11` (`44px`), `px-5`, `text-sm font-semibold` (meets WCAG 44px touch target)
  - `lg` (hero search): `h-12` (`48px`), `px-6`, `text-base font-semibold`
- **Variants (`rounded-[2px]`):**
  - **Primary:** `bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700`
  - **Secondary / Ghost (light ground):** `bg-white text-ink border border-control-border hover:border-ink hover:bg-paper-subtle`
  - **Ghost (dark/crimson ground):** `bg-transparent text-white border border-white/50 hover:bg-white/10 hover:border-white`
  - **Inline Link:** `text-brand-600 underline decoration-brand-600/50 underline-offset-[0.2em] hover:text-brand-700 hover:decoration-brand-700`. Multi-line inline links (including prose links and `SourceLinks`) render inline with an inline `ExternalLink` icon (`ml-1 inline size-3.5 shrink-0 align-[-0.125em]`) so wrapped titles and `;` separators stay on-line.
  - **Arrow Link (section CTA):** Inline flex with `16px` `ArrowRight`, `font-semibold text-brand-600`, underline on hover.
- **Shared `.action-button` classes:** `.action-button` (default `md` `44px` primary), `.action-button-sm` (`36px`), `.action-button-md` (`44px`), `.action-button-lg` (`48px`), `.action-button-primary`, `.action-button-ghost`, `.action-button-ghost-dark`.
- **Prose Link Scoping:** Prose anchor rules are scoped strictly to `.markdown-content a, .prose-links a` so cards, navigation items, and buttons never inherit prose link styling.

### 6.2 Form Controls, Search & Overlays

- **Height Parity:** Every `<input>` and `<select>` uses the exact same height token (`h-11` or `h-12`) as its adjacent `<button>`.
- **Borders:** `1px solid var(--color-control-border)` (`#64748B`, `4.76:1` on white), `rounded-[2px]`, `bg-white text-ink`.
- **Focus State:** `outline: 3px solid var(--color-brand-600); outline-offset: 2px;` (on dark/crimson surfaces: `outline-color: var(--color-paper)`). Resting `outline-color` matches the active surface ground so `transition-colors` never flashes an unintended outline color. Never remove focus outlines.
- **Hero Search Composition:** Input (`h-12`) + Submit Button (`h-12`) separated by `8px` (`gap-2`), with the autocomplete dropdown (`rounded-[2px] border border-ink bg-paper shadow-overlay`) positioned as a floating overlay (`absolute inset-x-0 top-full z-30 mt-1.5`) inside the input's relative wrapper so suggestions sit directly beneath the input without shifting page layout or placing the submit button between the input and suggestions on mobile.
- **URL-Synced Filter Inputs:** Search inputs synced with URL query parameters maintain responsive local state and debounce URL commits so rapid typing never drops characters, while still syncing external resets (such as `Clear filters` or browser navigation).
- **Responsive Filter Panels:** Multi-filter panels collapse secondary controls behind an explicit toggle button on smaller viewports (`<md` on `/services`, `<lg` on `/map`) showing active filter counts, a rotating `ChevronDown`, and an active open label (`Hide filters` / `Hide map layers`). Search rows expand to full width when optional category selects are omitted, and active filter tags display human-readable labels.

### 6.3 Cards & Hairline Matrices

- **Geometry:** `rounded-none` (`0px`), `border border-rule bg-paper`.
- **Single-Target Link Card:** Entire card is a single `<Link>` (`block h-full p-5`). Contains at most:
  1. Top row: crisp `20px` Lucide icon (flat monochrome `text-brand-600`, no rounded colored bubble background) + optional right-aligned mono eyebrow (`08 GUIDES`).
  2. Card title (`Figtree`, `600`, `text-ink`).
  3. Concise 1–2 line description (`Inter`, `14px`, `text-ink-muted`).
- **Hover State:** `border-brand-600 bg-brand-50/40` plus a crisp `3px` top crimson bar indicator (`shadow-[inset_0_3px_0_0_var(--color-brand-500)]`). No nested links inside a clickable card.
- **Hairline Matrix:** High-density topic grids use a shared-border architectural grid (`bg-rule gap-px border border-rule`) with balanced cell counts per row so no exposed empty `bg-rule` block appears.

### 6.4 Editorial Ruled Lists, Disclosures & Data Tables

- **Editorial Ruled Lists:** Full-width rows separated by `1px solid var(--color-rule)` (`divide-y divide-rule border-y border-rule`) with a mono metadata eyebrow above a `Figtree` headline and optional right-aligned `ArrowRight` or `ExternalLink` (`16px`).
- **Disclosures (`<details>` / `<summary>`):** Hide the native browser disclosure marker (`list-none [&::-webkit-details-marker]:hidden`), enforce `min-h-11`, and render a right-aligned `ChevronDown` icon that rotates `180°` when `group-open` is active.
- **Definition Grids (`.facts-grid`):** `1px` bottom hairline dividers between rows, omitting the bottom border on the last row so borders do not double against the container edge.
- **Data Tables (`.table-scroll` + `.records-table`):** Wide tables scroll horizontally inside `.table-scroll` (`border border-rule bg-paper`). Render the visible mono caption bar directly above `.table-scroll` (with a mobile-only `"Swipe table sideways to view all columns →"` cue) and keep `<caption className="sr-only">` inside `<table>` for screen readers so captions never clip mid-word on narrow screens. Tabular markdown tables offer a `Table` / `List` switcher (`min-h-11`) defaulting to list view on mobile.

### 6.5 Navigation Shell (Utility Bar, Header, Sub-Navigation, Breadcrumbs & Footer)

1. **Top Utility Bar (`bg-obsidian text-gray-200`, `min-h-9`):**
   - Left: Community guide identifier (`BetterAngeles · Independent community guide to Angeles City, Pampanga` on `sm+`; `BetterAngeles · Angeles City guide` on `<sm`).
   - Right: Live Philippine Standard Time (`PHT`, tabular mono, updated once per minute without `aria-live`) + verified external link to `angelescity.gov.ph` (`min-h-11`, `ExternalLink` with `aria-hidden="true"`).
2. **Main Header (`sticky top-0 z-50 bg-paper border-b border-rule`):**
   - Left: Crisp wordmark (**BetterAngeles**) paired with a sharp square crimson mark (`bg-brand-500 text-paper rounded-[2px]`).
   - Center/Right (`xl+`): Single-row navigation (`Home`, `About Angeles`, `Services`, `Government`, `Transparency`, `Interactive Map`, `Contact & Help`). Active item gets `font-semibold text-ink` + a **flush `3px` bottom border in `#D20404`**.
   - Right controls: Search shortcut button (`44×44px`, `rounded-[2px]`) and Mobile Menu toggle (`<xl`, explicit `Menu` / `Close` label, `44×44px`).
   - **Mobile Drawer:** Traps `Tab`/`Shift+Tab` across drawer links and the `Close` toggle, closes on `Escape` and returns focus to the toggle, and marks the active route with a `3px` left crimson bar and `bg-paper-tint` fill.
3. **Contextual Sub-Navigation Rail (inner sections only):**
   - `bg-paper-tint border-b border-rule`, hidden native horizontal scrollbar (`.subnav-list`), `44×44px` left/right scroll chevron buttons rendered only when overflowing, active `[aria-current="page"]` tab auto-scrolled into view, `2px` `#D20404` active underline, and inset `-3px` `:focus-visible` outline.
4. **Breadcrumbs:**
   - `min-h-11` interactive link targets with compact wrapped row spacing (`-my-1 py-2`) and top-aligned `Home` / `ChevronRight` icons.
5. **Site Footer (`bg-obsidian text-gray-200 border-t-4 border-brand-500`):**
   - 4-column structured grid (`1.4fr 1fr 1fr 1fr`): Site identity + provenance statement, Government, Explore, About this guide.
   - Bottom legal/open-source rule (`border-t border-paper/15`): BetterLocalGov attribution, CC0 1.0 license, official-transactions disclaimer.

### 6.6 Honest System States

Every page must look finished in all of its states, not only when data is present. Show loading (`<Suspense>` fallback, feed or catalog loading), no search results, feed or network errors, and old or unconfirmed data with the same `.notice` and bordered panel components used elsewhere. Never show a plain, unstyled `<p>` message.

---

## 7. Accessibility & Performance Standards

Every component and page must satisfy these standards:

- **Contrast (WCAG 2.2 AA):** Normal text ≥ `4.5:1`, large text (`≥18.66px bold` or `≥24px`) ≥ `3.0:1`, interactive control borders & focus indicators ≥ `3.0:1`.
- **Keyboard & Focus:** Full `Tab`/`Shift+Tab` operability, `Escape` closes mobile drawers and autocomplete popovers, visible `3px` focus ring on every focusable element across light, obsidian, and crimson grounds, and a working `Skip to main content` link as the first focusable DOM node.
- **Touch Targets:** Minimum `44×44px` hit area on all interactive controls on mobile and desktop (`min-h-11`).
- **Landmarks & Headings:** Exactly one `<h1>` per page; no skipped heading levels (`h1 → h2 → h3`); explicit `aria-label` on multiple `<nav>` regions; `aria-current="page"` on active nav items; `role="status"` / `aria-live="polite"` on dynamic search counts and feed refresh notices.
- **Motion:** Honor `@media (prefers-reduced-motion: reduce)` globally; keep state transitions under `150ms`. The only exception is the scoped Heritage Exhibition mode in Section 9.
- **External Links & Provenance:** Every link leaving BetterAngeles (e.g., `angelescity.gov.ph`, eBPLS, Health ID portal, PAGASA) displays an `ExternalLink` icon (`aria-hidden="true"`) and clear destination wording.

---

## 8. Homepage Layout Structure (`src/pages/Home.tsx`)

The Homepage presents citizen-oriented civic tasks on a rigid broadsheet grid using only verified data:

| #     | Band                                    | Ground                                                      | Layout & Components                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Data Source                                                 |
| :---- | :-------------------------------------- | :---------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------- |
| **0** | **Utility Strip + Sticky Header**       | Obsidian (`#111111`) + Paper White (`#FFFFFF`)              | Community guide label, live PHT clock, `angelescity.gov.ph` link; sticky white nav with `3px` `#D20404` active bar.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `site`, `mainNavigation`                                    |
| **1** | **Hero Masthead**                       | Flat Band Crimson (`#8A0303`), white ink, bottom `1px` rule | 2-column grid (`lg:grid-cols-[minmax(0,1fr)_22rem]`, `gap-10`):<br>**Left:** Standalone `h1` (_no eyebrow_), 1-sentence subtitle, `48px` Search Input + `48px` Obsidian Submit button with floating autocomplete overlay, and `2px` quick-search chips (`44px` touch target).<br>**Right:** Bordered sharp-cornered **"Start Here"** panel (`bg-obsidian/20 border border-paper/25 rounded-none`) with ruled top-task links + `Browse all guides →`.                                                                                                                                                           | `useServiceCatalog`, `ServiceSearchForm`                    |
| **2** | **Service Topics & Quick Pathways**     | Paper White (`#FFFFFF`), `border-b border-rule`             | Header row (`SERVICES` mono eyebrow, `Browse city services` `h2`, `All service topics →`).<br>**Main Matrix:** 8-tile architectural shared-border grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-rule border border-rule`) with icon, title, and live mono guide count.<br>**Common Situations Strip:** Slim ruled horizontal row (`COMMON SITUATIONS`) linking to high-intent resident journeys.                                                                                                                                                                                                  | `serviceCategories`, `useServiceCatalog`                    |
| **3** | **City Updates (News & Calendar)**      | Paper Tint (`#F0F5FA`), `border-b border-rule`              | Header row (`LIVE OFFICIAL FEEDS` mono eyebrow, `From the city` `h2`, `Refresh updates` `md` ghost button).<br>2-column broadsheet split (`lg:grid-cols-2 gap-10`):<br>**Left — Announcements & News:** Non-emergency verification notice + ruled list of official news items with mono dates and `ExternalLink`.<br>**Right — Upcoming Events:** Ruled list of upcoming official calendar events or structured empty state. Independent error & timestamp notices per feed.                                                                                                                                   | `useCityFeeds`, `eventsPageUrl`, `newsPageUrl`              |
| **4** | **Angeles at a Glance (City Snapshot)** | Paper White (`#FFFFFF`), `border-b border-rule`             | Header row (`CITY SNAPSHOT` mono eyebrow, `Angeles at a glance` `h2`, `Full city profile →`).<br>2-column asymmetric split (`lg:grid-cols-[1.15fr_0.85fr] gap-10`):<br>**Left:** Sharp-bordered (`0px`) interactive `CityMap` (`compact`) with frame header (`MAP PREVIEW · OPENSTREETMAP`) and `Explore interactive map →`.<br>**Right:** 2×2 architectural KPI stat grid (`gap-px bg-rule border border-rule`): Population (`2024 POPCEN`), Barangays (`33 · PSA`), Published Service Guides (live count), Public Records (`6 documented`), plus PSA source attribution and bordered **Weather Status** box. | `cityData`, `useServiceCatalog`, `publicRecords`, `CityMap` |
| **5** | **Documented Projects & Heritage**      | Paper Tint (`#F0F5FA`), `border-b border-rule`              | 2-column split (`lg:grid-cols-2 gap-10`):<br>**Left — Documented City Projects:** Mono eyebrow `TRANSPARENCY`, `h2`, dated-source caveat, ruled list of project records linking to `/transparency/:id`, and `Browse all transparency records →`.<br>**Right — Heritage & Local Knowledge:** Mono eyebrow `CULTURE & HERITAGE`, `h2` (`A city with stories to tell`), heritage overview, and action links to `/about#heritage` and `/about#heritage-quiz`.                                                                                                                                                      | `publicRecords`, `/about#heritage`, `/about#heritage-quiz`  |
| **6** | **City Directory Index Strip**          | Paper White (`#FFFFFF`)                                     | 3-column architectural hairline grid (`md:grid-cols-3 gap-px bg-rule border border-rule`) covering **Government** (`/government/departments`), **Public Records** (`/transparency`), and **Culture & Events** (`/culture`)—each cell with mono eyebrow, `h3`, 2-line summary, and arrow link.                                                                                                                                                                                                                                                                                                                  | Static route index                                          |
| **7** | **Site Footer**                         | Obsidian (`#111111`), `border-t-4 border-brand-500`         | 4-column structured navigation + provenance & CC0 open-source bar.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `footerNavigation`, `site`                                  |

---

## 9. Heritage Exhibition Mode (`src/pages/About.tsx`)

The history, heritage places, and Kapampangan heritage sections of the About page form a **Heritage Exhibition**: a paced, museum-like visit through the city's documented heritage. It is the only place on the site where this mode applies. Everything outside it, including the About intro and city profile, follows Sections 1–7 unchanged.

### 9.1 Scope & Structure

- **Applies to:** `#history` (Gallery I · Historical milestones), `#heritage` (Gallery II · Heritage places), and `#kapampangan-heritage` (Gallery III · Kapampangan heritage, ending with `#heritage-quiz`). The ids `#heritage` and `#heritage-quiz` are linked from the homepage and must be kept.
- **Opt-in container:** Exhibition styles apply only inside a wrapper with `data-mode="exhibition"`. No exhibition token, size, or motion may be used outside it.
- **Exits stay visible:** The exhibition opens with a gallery index (links to each gallery and exhibit) and a `Skip the exhibition` link to the next non-exhibition content.
- **Honesty rules are unchanged:** Every fact keeps its `SourceLinks`; the `notice-caution` "Unconfirmed visitor details" notice stays visible in Gallery II; nothing is invented to fill a frame or a placard.

### 9.2 Rule Changes Inside the Exhibition

| Rule (section)                  | Inside the exhibition                                                                                                                   |
| :------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------- |
| Colour restraint (1, 2)         | **Relaxed:** full-bleed flat Umber and Capiz grounds (Section 9.3) replace Paper White and Tint bands.                                  |
| Motion under `150ms` (7)        | **Relaxed:** entrance and exhibit-change transitions of `300–500ms` (Section 9.6). Controls keep `150ms`.                               |
| Type scale (4.2)                | **Extended:** two exhibition display sizes (Section 9.5). Font families are unchanged.                                                  |
| No gradients (3)                | **Kept.** Text never sits on an image; placards sit beside or below frames, so no scrim is needed.                                      |
| No shadows on static panels (3) | **Kept.** Depth comes from the frame border and inner mat (Section 9.4).                                                                |
| `0px` structural corners (3)    | **Kept.** Frames, placards, and rooms are square; controls keep `2px`.                                                                  |
| Red-brand rule (2.2)            | **Kept.** Crimson appears only in the tricolour rule and in links and focus on light grounds; never as a heritage fill.                 |
| Native scrolling (new)          | **Required.** No scroll hijacking, scroll snapping that traps the visitor, or wheel interception. Pinning uses `position: sticky` only. |

### 9.3 Colour: Hybrid Earth + Kapampangan Tricolour

**Direction:** earth-tone grounds and inks carry the exhibition; the Kapampangan tricolour appears only as a sparing identity accent.

**Earth tokens** (add to `src/index.css` `@theme` in the change that first uses them; contrast measured against the stated ground):

| Token                          | Hex       | Role                                                                    | Verified Contrast                                          |
| :----------------------------- | :-------- | :---------------------------------------------------------------------- | :--------------------------------------------------------- |
| `--color-heritage-umber`       | `#2A1D14` | **Narra Umber:** dark room ground; heading ink on Capiz                 | `14.54:1` with Capiz Cream                                 |
| `--color-heritage-umber-body`  | `#4A3728` | Body ink on Capiz; outer frame border on Capiz                          | `10.00:1` on `#F7F1E6`                                     |
| `--color-heritage-umber-muted` | `#6B5443` | Captions, placard metadata on Capiz; structural rule on Umber           | `6.28:1` on `#F7F1E6`; `2.32:1` (structural only) on Umber |
| `--color-heritage-cream`       | `#F7F1E6` | **Capiz Cream:** light room and placard ground; primary ink on Umber    | `14.54:1` on `#2A1D14`                                     |
| `--color-heritage-cream-muted` | `#D6C7B0` | Secondary ink and control borders on Umber                              | `9.85:1` on `#2A1D14`                                      |
| `--color-heritage-rule`        | `#D9CBB4` | Structural hairline and inner frame mat line on Capiz                   | `1.42:1` (structural only)                                 |
| `--color-heritage-control`     | `#8A7360` | Interactive control borders on Capiz                                    | `3.97:1` on `#F7F1E6` (AA UI)                              |
| `--color-heritage-gold-light`  | `#E0B35A` | Date numerals and eyebrows on Umber                                     | `8.38:1` on `#2A1D14`                                      |
| `--color-accent-gold`          | `#B4832C` | Existing Antipulu Gold: non-text accent on Capiz; text allowed on Umber | `3.00:1` on Capiz (non-text only); `4.85:1` on Umber       |

**Kapampangan tricolour accent** (green · gold · red):

- **Provenance:** Community sources describe a Kapampangan flag of green (_aluntian_), yellow or gold (_dilo_, _gintu_), and red (_kundiman_), with no fixed official specification ([Anak ning Siuala, 2014](https://anakningsiuala.blogspot.com/2014/05/pandi-ning-indung-kapampangan-flag-of.html)). Until a Kapampangan cultural institution confirms the design, the tricolour is **decorative only**: never label it "the Kapampangan flag" on the page and never attach meanings to its colours.
- **Colours:** green `--color-heritage-green` `#2F6B3A` (`5.69:1` on Capiz), gold `--color-accent-gold` `#B4832C`, and red **reuses `--color-brand-600`** `#B40404`. Do not add a second red.
- **Form:** the three colours always appear **together, in equal bands, in the order green · gold · red**, as a `4px` horizontal rule or a `4px × 24px` vertical tick. Permitted uses: the top edge of each gallery, the active marker on the timeline, and the active entry in the gallery index. Never use them as fills, text colours, button colours, or status signals.
- **Ground:** place the tricolour on Capiz Cream, or on Umber with a `1px` Capiz Cream separator, because green and red fall below `3:1` against Umber.

**Ground pairing:** Gallery I uses Umber, Gallery II alternates Capiz rooms with Umber placards or the reverse as the layout requires, and Gallery III uses Capiz. The `HeritageQuiz` keeps its standard panel on `bg-paper`. Umber containers carry the `dark-surface` class so the existing Paper White focus ring applies; links on Umber are Capiz Cream with a permanent underline.

### 9.4 Exhibit Frame (`ExhibitFrame`)

Every image slot in the exhibition uses one component that renders a placeholder until a licensed image is supplied.

- **Anatomy:** outer `1px` border (`umber-body` on Capiz, `cream-muted` on Umber) → `12px` mat (`md:` `16px`) in the room ground → inner `1px` hairline (`heritage-rule` on Capiz, `umber-muted` on Umber) → image area. Corners `0px`; no shadow.
- **Aspect ratio:** fixed per slot (`4/3` for exhibits, `3/2` or `16/9` for full-bleed rooms), set with `aspect-ratio` so a later image causes no layout shift.
- **Placeholder state (no image):** the image area stays empty in the room ground, with a centered mono flag `IMAGE PENDING · SOURCE TO BE CONFIRMED` in the muted ink. No generated, stock, illustrated, or textured fill. Placeholders carry `role="img"` and an `aria-label` naming the place, for example "Image placeholder: Holy Rosary Church".
- **Image state:** requires `src`, descriptive `alt`, `credit`, and `licence`; the credit line renders below the frame in mono `0.75rem` muted ink. Images are lazy-loaded below the fold. Adding an image is a data change, and each image needs maintainer approval of its source and licence.

### 9.5 Exhibition Typography

Font families are unchanged (Section 4.1). Two sizes are added for exhibition use only:

| Role                     | Font    | Mobile        | Desktop (`md+`) | Weight | Line Height | Tracking                   |
| :----------------------- | :------ | :------------ | :-------------- | :----- | :---------- | :------------------------- |
| **Gallery Title (`h2`)** | Figtree | `2rem` (32px) | `3rem` (48px)   | 700    | `1.08`      | `-0.025em`                 |
| **Exhibit Date Numeral** | Figtree | `3rem` (48px) | `5rem` (80px)   | 700    | `1.00`      | `-0.03em` + `tabular-nums` |

- Date numerals are supporting text; the date is also written in the placard text so it is announced once in context. Mark the large numeral `aria-hidden="true"` when it repeats the placard.
- **Placard:** mono eyebrow (gallery and exhibit number, for example `GALLERY II · 03 / 06`), exhibit `h3`, one or two sentences of sourced summary (`65ch` maximum), published location, and `SourceLinks`.

### 9.6 Motion & Interaction

- **Durations:** entrance reveals and exhibit changes `300–500ms`, `ease-out` (`cubic-bezier(0.2, 0, 0, 1)`); opacity and translation only (maximum `24px`). No scale, bounce, parallax, looping, or autoplay.
- **Triggers:** an element entering the viewport (`IntersectionObserver` or CSS scroll-driven animation, feature-detected) or a visitor action (next, previous, index jump). View Transitions may be used for exhibit changes where supported.
- **Reduced motion and no JavaScript:** under `prefers-reduced-motion: reduce`, every reveal is an instant state change. Without JavaScript, every gallery and exhibit renders in reading order, fully visible.
- **Exhibit navigation:** `Previous` and `Next` buttons (`min-h-11`, `2px` corners), Left and Right arrow keys while focus is inside the exhibit region, and the gallery index. The current position is announced through a `role="status"` / `aria-live="polite"` line (for example "Exhibit 3 of 6: Pamintuan Mansion"). Focus moves to the new exhibit's heading after an index jump.
- **No libraries by default:** adding an animation or carousel dependency requires a written justification in the change.
