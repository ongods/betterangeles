# BetterAngeles Master UI/UX & Design System

**Status:** Baseline Specification (v1.0)
**Scope:** System-wide foundations, component standards, accessibility & UX guardrails, and Page 1 (Homepage) blueprint.
**References:**

- **Visual language & rigidity:** [BetterGov.ph](https://bettergov.ph/) Kapwa "Broadsheet & Official Form" design discipline
- **Civic portal layout & task architecture:** [BetterSolano.org](https://bettersolano.org/) + BetterAngeles Planning Document (`layout` tab, Nov 7 snapshot)
- **Color identity:** Official Angeles City Government portal ([angelescity.gov.ph](https://angelescity.gov.ph/))

---

## 1. Design Philosophy & Guiding Principles

BetterAngeles is a **civic utility**, not a consumer marketing site. Citizens arrive with a concrete task—renewing a business permit, verifying civil registry requirements, finding an office, or checking public records—often on mobile devices and variable connections.

1. **Broadsheet & Official Form Rigidity:** Structure comes from crisp `1px` hairline rules, flat color bands, typographic hierarchy, and predictable spatial rhythm—never soft drop shadows, decorative gradients, or pill-heavy SaaS styling.
2. **Task-First Information Architecture:** Organize around what residents and businesses need to do (_Apply, Verify, Locate, Check_) before internal bureaucracy. Front-load answers, requirements, and official portal destinations.
3. **Color Restraint & Authority:** Most of every page is stark Paper White (`#FFFFFF`) and high-contrast Slate/Obsidian Ink (`#1E293B` / `#111111`). Angeles Crimson (`#D20404` / `#B40404`) is reserved for institutional identity, primary actions, active navigation states, and links.
4. **Honest Data & Explicit Provenance:** Never fabricate live weather, active emergency alerts, verified coordinates, or budgets. Every statistic, live feed, and public record carries its source, date, or explicit unavailable state.
5. **Accessible & Fast by Default:** WCAG 2.2 Level AA is the hard floor—not a post-launch polish pass. Every interactive control meets contrast, keyboard, touch-target, and reduced-motion requirements.

---

## 2. Diagnosis: What Makes the Current UI Feel "Sloppy"

Before changing any page, the design system explicitly eliminates six structural defects present in the current codebase:

| Current Defect                                           | Where It Exists                                                                                           | Systemic Fix in This Spec                                                                                                          |
| :------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| **Broken dynamic Tailwind class & arbitrary truncation** | `src/components/ui/Text.tsx` (`text-${size}` outputs invalid `text-md`; hardcoded `max-w-lg mb-2`)        | Replace with explicit variant map (`sm`, `base`, `lg`, `lead`) and opt-in measure (`max-w-[65ch]`).                                |
| **Global anchor specificity leak**                       | `src/index.css` (`main a, #page-content section a` forces underlined primary color everywhere)            | Scope prose link styles to `.prose-links` / `.markdown-content`; style cards, nav links, and buttons explicitly without overrides. |
| **Conflicting theme token sources**                      | `tailwind.config.js` (v3 legacy) vs. `@theme` in `src/index.css` (v4) vs. Kapwa blue defaults             | Single source of truth in `src/index.css` `@theme` tokens mapped to Angeles City semantic variables.                               |
| **Inconsistent corner geometry**                         | Mixing `rounded-xl`, `rounded-lg`, `rounded-md`, and `rounded-full` pills across cards, panels, and chips | Enforce strict two-tier geometry: `0px` on all structural surfaces, `2px` micro-radius on interactive controls only.               |
| **Misaligned control heights**                           | `ServiceSearchForm.tsx` (`h-14` input paired with `min-h-12` button)                                      | Lock strict fixed heights (`36px` sm, `44px` md, `48px` lg) so paired inputs, selects, and buttons align to the exact pixel.       |
| **Unanchored, flat page sections**                       | `Home.tsx` bottom sections dumped into a single white `<Section>` with ad-hoc heading overrides           | Every section has a defined ground token, top hairline rule, mono eyebrow, clear grid tracks, and consistent vertical cadence.     |

---

## 3. Color System (Angeles City Identity)

Derived directly from `https://angelescity.gov.ph/`'s global palette (`#D20404`, `#B40404`, `#1E293B`, `#334155`, `#FFFFFF`, `#F0F5FA`, `#111111`, `#D1D5DB`) and expanded into a WCAG 2.2 AA–verified civic token scale.

### 3.1 Brand & Surface Tokens

| Token                    | Hex       | Source / Role                                                                                                                | Verified Contrast                                  |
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
| `--color-ink`            | `#1E293B` | **Heading Ink** (`--ast-global-color-2`): Primary headings, strong labels, primary card titles                               | `14.63:1` on `#FFFFFF`                             |
| `--color-ink-body`       | `#334155` | **Body Ink** (`--ast-global-color-3`): Primary reading prose, list items                                                     | `10.35:1` on `#FFFFFF`                             |
| `--color-ink-muted`      | `#475569` | Secondary descriptions, timestamps, metadata, captions                                                                       | `7.58:1` on `#FFFFFF`                              |
| `--color-rule`           | `#D1D5DB` | **Structural Hairline** (`--ast-global-color-7`): Card borders, section dividers, table rules _(decorative/structural only)_ | `1.47:1` (structural only)                         |
| `--color-rule-strong`    | `#94A3B8` | Heavy divider accents, table header bottom rule                                                                              | `2.85:1`                                           |
| `--color-control-border` | `#64748B` | **Interactive Control Border** (`input`, `select`, `checkbox`, ghost buttons — satisfies WCAG 1.4.11 ≥ 3:1)                  | `4.76:1` on `#FFFFFF` (AA UI)                      |

### 3.2 Semantic & Alert Tokens (Critical Red-Brand Rule)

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

## 4. Shape, Rigidness & Elevation Contract

This project uses a strict **two-tier geometric system**: architectural sharpness for layout structure, paired with subtle micro-rounding exclusively on interactive form/action controls.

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
- No decorative hover lifts (`-translate-y-1`) or bounce animations. Hover communicates via crisp border darkening, hairline crimson top/left accent, or clean surface tint shift (`transition-colors duration-150`).

---

## 5. Typography System

Three typefaces with non-overlapping roles, loaded with `display=swap` and clean system fallbacks so low-bandwidth devices remain readable immediately.

### 5.1 Font Stacks

- **Display (`--font-display`):** `'Figtree', ui-sans-serif, system-ui, -apple-system, sans-serif` — headings (`h1`–`h4`), hero titles, KPI numbers. Weights: `600` (Semibold) and `700` (Bold) only. Always upright, always sentence case (never italic, never all-caps).
- **Body & UI (`--font-sans`):** `'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif` — body copy, navigation, buttons, form labels, service instructions. Weights: `400`, `500`, `600`.
- **Metadata & Eyebrows (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` — eyebrows, flags, source dates, PSGC/school IDs, tabular statistics labels. Weights: `400`, `500`, `600`. Never used for full sentences.

### 5.2 Modular Type Scale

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

### 5.3 Eyebrow & Flag Grammar (Strict Rules)

- **Eyebrows** sit directly above section titles or card titles to orient category/scope (e.g., `SERVICES`, `CITY SNAPSHOT`, `PUBLIC RECORDS`, `08 GUIDES`).
- **Never place an eyebrow in a page masthead/hero**—the page `h1` stands alone.
- **Delete redundant eyebrows:** If the eyebrow repeats the heading immediately below it (e.g., `SERVICES` above `Services`), remove it.
- **Flags** mark status, format, or provenance (`OFFICIAL PORTAL`, `LIVE FEED`, `ARCHIVED · 2026`, `UNVERIFIED CONTACT`). Always 1–3 words, uppercase mono, `0px` corners.
- **Measure & Numerals:** Cap prose paragraphs at `65ch` (`max-w-[65ch]`). Apply `font-variant-numeric: tabular-nums` on all populations, barangay counts, fees, dates, and table columns.

---

## 6. Layout Grid, Container & Spacing Rhythm

### 6.1 Container & Breakpoints

- **Max Container Width:** `75rem` (`1200px`), centered (`mx-auto w-full max-w-[75rem]`).
- **Horizontal Gutters:** `1rem` (`16px`) on `<640px`, `1.5rem` (`24px`) on `640px–1023px`, `2rem` (`32px`) on `≥1024px`.
- **Responsive Breakpoints:**
  - `sm`: `640px` (large phones / 2-col grids)
  - `md`: `768px` (tablets / split layouts)
  - `lg`: `1024px` (desktop / 12-col grids & sidebars)
  - `xl`: `1280px` (full horizontal desktop navigation bar)

### 6.2 Spatial Scale (`4px` Base Unit)

- **Tight internal spacing:** `8px` (`gap-2`), `12px` (`gap-3`) — icon-to-label, eyebrow-to-heading, compact meta rows.
- **Card internal padding:** `20px` (`p-5`) standard; `24px` (`p-6`) for feature panels/sidebars.
- **Grid gutters:** `16px` (`gap-4`) for dense card grids; `24px–32px` (`gap-6 lg:gap-8`) for multi-column editorial bands; `48px` (`gap-12`) for primary-content + sidebar splits.
- **Section vertical rhythm:**
  - Masthead / Hero band: `py-10 md:py-14` (`40px` / `56px`).
  - Standard content bands: `py-12 md:py-16` (`48px` / `64px`).
  - Section header bottom margin: `mb-6 md:mb-8` (`24px` / `32px`).
- **Band Separation Rule:** Adjacent sections must either alternate surface ground (`Paper White` ↔ `Paper Tint`) OR be separated by a crisp `1px solid var(--color-rule)` border—never two undifferentiated white blocks colliding without a hairline divider.

---

## 7. Core Component Specifications

### 7.1 Buttons & Links

- **Semantic Split:** `<button>` performs an action (submit search, refresh feed, toggle filter, answer quiz). `<a>` / `<Link>` navigates to another view or external portal. Never style a standard page link as a solid primary button unless it is the sole primary CTA in a view.
- **One Primary CTA Rule:** Maximum **one solid Crimson button** (`#D20404`, hover `#B40404`, white text) per viewport/section.
- **Fixed Heights (Exact Alignment):**
  - `sm`: `h-9` (`36px`), `px-3.5`, `text-sm`
  - `md` (default): `h-11` (`44px`), `px-5`, `text-sm font-semibold` (meets WCAG 44px touch target)
  - `lg` (hero search): `h-12` (`48px`), `px-6`, `text-base font-semibold`
- **Variants (`rounded-[2px]`):**
  - **Primary:** `bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700`
  - **Secondary / Ghost (light ground):** `bg-white text-ink border border-control-border hover:border-ink hover:bg-paper-subtle`
  - **Ghost (dark/crimson ground):** `bg-transparent text-white border border-white/50 hover:bg-white/10 hover:border-white`
  - **Inline Link:** `text-brand-600 underline decoration-brand-600/50 underline-offset-[0.2em] hover:text-brand-700 hover:decoration-brand-700`
  - **Arrow Link (section CTA):** Inline flex with `16px` `ArrowRight`, `font-semibold text-brand-600`, underline on hover.
- **Shared `.action-button` classes:** `.action-button` (default `md` `44px` primary), `.action-button-sm` (`36px`), `.action-button-md` (`44px`), `.action-button-lg` (`48px`), `.action-button-primary`, `.action-button-ghost`, `.action-button-ghost-dark`.

### 7.2 Form Controls & Search Bar

- **Height Parity:** Every `<input>` and `<select>` uses the exact same height token (`h-9`, `h-11`, or `h-12`) as its adjacent `<button>`.
- **Borders:** `1px solid var(--color-control-border)` (`#64748B`, `4.76:1` on white), `rounded-[2px]`, `bg-white text-ink`.
- **Focus State:** `outline: 3px solid var(--color-brand-600); outline-offset: 2px;` (on dark/crimson surfaces: `outline-color: #FFFFFF`). Never remove focus outlines.
- **Hero Search Composition:** Input (`h-12`) + Primary Submit Button (`h-12`) flush or separated by `8px` (`gap-2`), with a `2px` autocomplete dropdown anchored directly below (`border border-ink bg-white shadow-overlay`), showing matching guide title + mono category eyebrow + `ArrowRight`.

### 7.3 Cards (Square-Cornered Link & Info Targets)

- **Geometry:** `rounded-none` (`0px`), `border border-rule bg-paper`.
- **Single-Target Link Card:** Entire card is a single `<Link>` (`block h-full p-5`). Contains at most:
  1. Top row: crisp `20px` Lucide icon (flat monochrome `text-brand-600`, no rounded colored bubble background) + optional right-aligned mono eyebrow (`08 GUIDES`).
  2. Card title (`Figtree`, `600`, `text-ink`).
  3. Concise 1–2 line description (`Inter`, `14px`, `text-ink-muted`).
- **Hover State:** `border-brand-600 bg-brand-50/40` plus a crisp `2px` top or left crimson bar indicator (`shadow-[inset_0_3px_0_0_#D20404]`). No nested links inside a clickable card.
- **Collapsed Grid Alternative (Hairline Matrix):** For high-density topic grids (e.g., 8 service topics), cards can also sit in a **shared-border architectural grid** (`bg-rule gap-px border border-rule`) where every cell shares razor-sharp `1px` internal hairlines—maximizing the broadsheet/form precision.

### 7.4 Editorial Ruled Lists (News, Events, Projects, Quick Links)

- Used for chronological updates, quick links, and public record lists instead of bulky stacked cards.
- **Structure:** Full-width rows separated by `1px solid var(--color-rule)` (`divide-y divide-rule border-t border-b border-rule`).
- **Row Anatomy:** Mono metadata eyebrow (`PUBLISHED 14 NOV 2026 · OFFICIAL NEWS`) above a crisp `Figtree` linked headline (`16px–17px`), with optional right-aligned `ArrowRight` or `ExternalLink` (`16px`).

### 7.5 Navigation Shell (Header & Footer)

1. **Top Utility Bar (`bg-obsidian text-gray-200`, `min-h-9`):**
   - Left: Community guide identifier (`BetterAngeles · Independent community guide to Angeles City, Pampanga`).
   - Right: Live Philippine Standard Time (`PHT`, tabular mono) + verified external link to `angelescity.gov.ph` (`ExternalLink`). _(Note: No unverified hotlines or fake weather tickers in the bar.)_
2. **Main Header (`sticky top-0 z-50 bg-paper border-b border-rule`):**
   - Left: Crisp wordmark (**BetterAngeles**) paired with a sharp square crimson mark (`bg-brand-500 text-white rounded-[2px]`).
   - Center/Right (`xl+`): Single-row navigation (`Home`, `About Angeles`, `Services`, `Government`, `Transparency`, `Interactive Map`, `Contact & Help`). Active item gets `font-semibold text-ink` + a **flush `3px` bottom border in `#D20404`**.
   - Right controls: Search shortcut button (`44×44px`, `rounded-[2px]`) and Mobile Menu toggle (`<xl`, explicit `Menu` / `Close` label, `44×44px`).
3. **Contextual Sub-Navigation Rail (inner sections only):**
   - `bg-paper-tint border-b border-rule`, horizontal hairline tabs with `2px` `#D20404` active underline.
4. **Site Footer (`bg-obsidian text-gray-200 border-t-4 border-brand-500`):**
   - 4-column structured grid (`1.4fr 1fr 1fr 1fr`): Site identity + provenance statement, Government, Explore, About this guide.
   - Bottom legal/open-source rule (`border-t border-white/15`): BetterLocalGov attribution, CC0 1.0 license, official-transactions disclaimer.

---

## 8. Accessibility, Performance & Quality Standards

Every component and page must satisfy these non-negotiable standards before merge:

- **Contrast (WCAG 2.2 AA):** Normal text ≥ `4.5:1`, large text (`≥18.66px bold` or `≥24px`) ≥ `3.0:1`, interactive control borders & focus indicators ≥ `3.0:1`.
- **Keyboard & Focus:** Full Tab/Shift+Tab operability, Escape closes mobile drawers and autocomplete popovers, visible `3px` focus ring on every focusable element, working `Skip to main content` link as first focusable DOM node.
- **Touch Targets:** Minimum `44×44px` hit area on all interactive controls on mobile and desktop (`min-h-11 min-w-11`).
- **Landmarks & Headings:** Exactly one `<h1>` per page; no skipped heading levels (`h1 → h2 → h3`); explicit `aria-label` on multiple `<nav>` regions; `aria-current="page"` on active nav items; `role="status"` / `aria-live="polite"` on dynamic search counts and feed refresh notices.
- **Motion:** Honor `@media (prefers-reduced-motion: reduce)` globally; keep state transitions under `150ms`.
- **External Links & Provenance:** Every link leaving BetterAngeles (e.g., `angelescity.gov.ph`, eBPLS, Health ID portal, PAGASA) displays an `ExternalLink` icon (`aria-hidden="true"`) and clear destination wording.

---

## 9. Page 1 Blueprint: Homepage (`src/pages/Home.tsx`)

The Homepage combines `bettersolano.org`'s citizen-oriented information architecture with `bettergov.ph`'s rigid broadsheet grid and Angeles City's Crimson/Slate/Obsidian palette—using **only real, verified data** already wired in the codebase.

### Band-by-Band Structure

| #     | Band                                    | Ground                                                      | Layout & Components                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Real Data Source                                            |
| :---- | :-------------------------------------- | :---------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------- |
| **0** | **Utility Strip + Sticky Header**       | Obsidian (`#111111`) + Paper White (`#FFFFFF`)              | Community guide label, PHT clock, `angelescity.gov.ph` link; sticky white nav with `3px` `#D20404` active bar.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `site`, `mainNavigation`                                    |
| **1** | **Hero Masthead**                       | Flat Band Crimson (`#8A0303`), white ink, bottom `1px` rule | 2-column grid (`lg:grid-cols-[minmax(0,1fr)_22rem]`, `gap-10`):<br>**Left:** Standalone `h1` (_no eyebrow_), concise 1-sentence subtitle, flush `48px` Search Input + `48px` Obsidian/White Submit button with crisp autocomplete dropdown, and square-micro (`2px`) quick-search chips (`Business permit`, `Health ID`, `Cedula`, `Civil registry`).<br>**Right:** Bordered sharp-cornered **"Start Here"** panel (`bg-black/15 border border-white/25 rounded-none`) with ruled top-task links + `Browse all guides →`.                                                                                                                                                  | `useServiceCatalog`, `ServiceSearchForm`                    |
| **2** | **Service Topics & Quick Pathways**     | Paper White (`#FFFFFF`), `border-b border-rule`             | Header row (`SERVICES` mono eyebrow, `Browse city services` `h2`, `All service topics →`).<br>**Main Matrix:** 8-tile architectural shared-border grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-rule border border-rule`) with crisp icon, title, and live mono guide count (`06 GUIDES`).<br>**Life-Event Strip (below matrix):** Slim ruled horizontal row (`COMMON SITUATIONS`) linking directly to high-intent resident journeys (_Starting a business_, _Civil documents_, _Worker health ID_, _Senior & PWD support_, _City Hall schedules_).                                                                                                           | `serviceCategories`, `useServiceCatalog`                    |
| **3** | **City Updates (News & Calendar)**      | Paper Tint (`#F0F5FA`), `border-b border-rule`              | Header row (`LIVE OFFICIAL FEEDS` mono eyebrow, `From the city` `h2`, `Refresh updates` `sm` ghost button).<br>2-column broadsheet split (`lg:grid-cols-2 gap-10`):<br>**Left — Announcements & News:** Explicit non-emergency verification notice (Neutral Info callout) + ruled list of latest official WordPress news items with mono publish dates and `ExternalLink`.<br>**Right — Upcoming Events:** Ruled list of upcoming official calendar events (status flags, dates) or clean structured empty state with link to Heritage & Culture. Independent error & timestamp notices per feed.                                                                          | `useCityFeeds`, `eventsPageUrl`, `newsPageUrl`              |
| **4** | **Angeles at a Glance (City Snapshot)** | Paper White (`#FFFFFF`), `border-b border-rule`             | Header row (`CITY SNAPSHOT` mono eyebrow, `Angeles at a glance` `h2`, `Full city profile →`).<br>2-column asymmetric split (`lg:grid-cols-[1.15fr_0.85fr] gap-10`):<br>**Left:** Sharp-bordered (`0px`) interactive `CityMap` (`compact`) with clean frame header (`MAP PREVIEW · OPENSTREETMAP`) and `Explore interactive map →`.<br>**Right:** 2×2 architectural KPI stat grid (`gap-px bg-rule border border-rule`): Population (`2024 POPCEN`), Barangays (`33 · PSA`), Published Service Guides (live count), Public Records (`6 documented`), plus PSA source attribution and a bordered **Weather Status** box (honest unavailable state + `PAGASA` external link). | `cityData`, `useServiceCatalog`, `publicRecords`, `CityMap` |
| **5** | **Documented Projects & Heritage**      | Paper Tint (`#F0F5FA`), `border-b border-rule`              | 2-column split (`lg:grid-cols-2 gap-10`):<br>**Left — Documented City Projects:** Mono eyebrow `TRANSPARENCY`, `h2`, dated-source caveat, ruled list of project records linking to `/transparency/:id`, and `Browse all transparency records →`.<br>**Right — Heritage & Local Knowledge:** Mono eyebrow `CULTURE & HERITAGE`, `h2` (`A city with stories to tell`), concise Kapampangan/Angeles heritage overview (Museo ning Angeles, Pamintuan Mansion), and two structured action links: `Explore heritage places →` and `Take the Angeles heritage quiz →`.                                                                                                           | `publicRecords`, `/about#heritage`, `/about#heritage-quiz`  |
| **6** | **City Directory Index Strip**          | Paper White (`#FFFFFF`)                                     | 3-column architectural hairline grid (`md:grid-cols-3 gap-px bg-rule border border-rule`) covering **Government** (`/government/departments`), **Public Records** (`/transparency`), and **Culture & Events** (`/culture`)—each cell with mono eyebrow, `h3`, 2-line summary, and arrow link.                                                                                                                                                                                                                                                                                                                                                                              | Static route index                                          |
| **7** | **Site Footer**                         | Obsidian (`#111111`), `border-t-4 border-brand-500`         | 4-column structured navigation + provenance & CC0 open-source bar.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `footerNavigation`, `site`                                  |

---

## 10. Anti-Slop Quality Gate (Definition of Done Per Page)

No page redesign is considered complete until every item passes:

1. **Zero Token Drift:** No raw hex colors or legacy Tailwind blue classes (`bg-blue-*`, `text-blue-*`, `rounded-xl`, `rounded-full` pills) inside page or component files—use semantic tokens exclusively.
2. **Alignment Precision:** All paired inputs/selects/buttons share identical pixel heights (`36px`, `44px`, or `48px`); grid rows align across columns without jagged card heights.
3. **Visual Rhythm:** Every section band has an explicit ground (`paper`, `paper-tint`, `brand-800`, or `obsidian`) and clean `1px` boundary; no two sections collide without separation.
4. **Responsive Verification:** Verified cleanly at `375px` (mobile), `768px` (tablet), `1024px` (laptop), and `1440px` (desktop) with zero horizontal overflow (`scrollWidth <= innerWidth`).
5. **Accessibility Verification:** Full keyboard tab order checked, focus rings visible on both light and dark/crimson grounds, contrast ratios verified against Section 3, and semantic heading hierarchy intact.
6. **Honest States:** Loading, error, and empty states styled with the same rigid broadsheet polish as populated states—no unstyled plain `<p>` dumps.
7. **Repository Harness:** `npm run check:ci` passes completely (Prettier, ESLint with zero warnings, TypeScript strict check, Vitest suite, production build, and built-content QA).
