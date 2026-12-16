# Frontend Refactor Agent Orchestration Tutorial

This tutorial explains how to configure and run multi-agent orchestration in Google Antigravity to refactor the BetterAngeles frontend against the [Master UI/UX & Design System](./DESIGN-SYSTEM.md).

**Status:** Operational Guide (2026-12-16)

> **Verify tool names before relying on them.** The repository facts in this guide (files, routes, CSS classes, scripts) were checked against the codebase. Antigravity specifics — model names, Orchestrator settings paths, `/plan`, `/teamwork`, `/browser`, `/goal`, and the `run_workflow` API (`agent`, `phase`, `log`, `workspace`) — were not verified against Antigravity documentation. Dry-run the workflow script on one slice before running all four.

---

## 1. Why Staged Orchestration Matters

A full-site UI/UX refactor touches global CSS tokens, shared component classes, primitives, layout chrome, and twelve page components. Spawning parallel page agents immediately causes merge collisions because every agent tries to fix shared root issues in `src/index.css` and `src/components/ui/` at the same time.

Instead, run the refactor as **Phase 0 (setup) plus four phases**: lock shared tokens, shared CSS classes, and primitives sequentially first; validate the pattern on the Homepage blueprint; fan out workers across isolated page slices; and close with automated and visual verification.

```mermaid
flowchart TD
  P0["Phase 0: Workspace & Orchestrator Setup"] --> P1["Phase 1: Sequential Foundations<br/>(index.css tokens + shared classes, ui primitives, Navbar & Footer)"]
  P1 --> G1{"Gate 1:<br/>check:ci + browser check"}
  G1 -->|Pass: commit| P2["Phase 2: Reference Blueprint<br/>(Home.tsx + src/components/home)"]
  G1 -->|Fail| P1
  P2 --> G2{"Gate 2:<br/>check:ci + browser QA"}
  G2 -->|Pass: commit| P3["Phase 3: Inner-Page Fan-Out"]
  G2 -->|Fail| P2

  P3 --> S1["Slice 1: Guides<br/>(Services, Government, Document, ServiceFacts)"]
  P3 --> S2["Slice 2: Records & Directory<br/>(Transparency, RecordDetail, Directory, DirectoryDetail)"]
  P3 --> S3["Slice 3: Civic Profile<br/>(About, Culture, HeritageQuiz)"]
  P3 --> S4["Slice 4: Map & Utility<br/>(InteractiveMap, NotFound)"]

  S1 & S2 & S3 & S4 --> G3{"Gate 3:<br/>each slice passes npm run check<br/>and is committed"}
  G3 --> P4["Phase 4: Legacy Cleanup, Visual Audit & CI Harness"]
```

### Repository Context for Agents

This repository provides:

- [`AGENTS.md`](../../AGENTS.md) — architecture rules, ESLint module boundaries, 500-line file cap, and non-negotiable engineering rules.
- [`.agents/skills/`](../../.agents/skills/) — on-demand procedural skills (`engineering-workflow`, `code-review`, `refactor-structure`, `testing`, `security-review`, `documentation-adr`, `docs-organization`).

Confirm that your agent tool loads `AGENTS.md` automatically. Either way, name [`docs/system/DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md) and [`docs/system/DEVELOPMENT.md`](./DEVELOPMENT.md) explicitly in every worker prompt so agents treat them as their primary specification.

### Prompt Rules for Every Phase

- **Use token names, never hex.** Section 10.1 of the design system bans raw hex in components, and agents copy what prompts say. After Phase 1, refer to `bg-brand-800`, `bg-paper-tint`, `border-brand-500`, or the `.notice` caution variant — not their hex values.
- **Precedence:** `DESIGN-SYSTEM.md` wins on token names, values, and component specifications; the phase prompt wins on scope, order, and process. Agents record every conflict they resolve in their summary.
- **Never edit ESLint or TypeScript configuration, and never add `eslint-disable`, to make checks pass.**

---

## 2. Phase 0 — Configure Antigravity & the Workspace

### 2.1 Enable Dual-Model `Orchestrator` Mode

Antigravity's **Orchestrator** mode pairs a high-reasoning **Planner** model with a fast **Executor** model inside a single conversation thread:

1. Open the **Model Selector** dropdown in the chat canvas (or open **Settings → Models**).
2. Select **Orchestrator**.
3. Under **Settings → Models → Orchestrator Settings**, verify your model pairing:
   - **Planner Model:** **Gemini 4 Neon** (`High`) or **Gemini 4 Carbon** — performs initial codebase exploration, designs the component refactor plan, and automatically takes back control if verification fails twice.
   - **Executor Model:** **Gemini 4 Hydrogen** — applies JSX/Tailwind edits and runs lint, typecheck, and test commands at high speed and lower quota cost.

> **Quota & Latency Rule:** Use **Orchestrator** mode for single-thread phases (Phases 1, 2, and 4). When running multi-agent fan-outs in Phase 3 (`/teamwork` or `run_workflow`), pin individual worker agents to a single model (`Carbon` or `Hydrogen`) rather than nesting dual-model Orchestrator loops inside every subagent.

### 2.2 Recommended Project Permissions

Open **Settings → Project Settings** for this workspace and configure:

- **Terminal Sandbox:** `Enabled`
- **Auto-Execution Policy:** `proceed-in-sandbox` (lets agents run `npm run check`, `npm run check:ci`, and their component commands without manual approval prompts on every turn)
- **Browser Allowlist:** Include `localhost` and `127.0.0.1` so the `browser` subagent can inspect the running Vite dev server (`http://localhost:5173`) across mobile and desktop viewports.

### 2.3 Pre-Flight Repository Check

Before starting Phase 1, confirm a clean baseline in a terminal:

```bash
git status
npm run check:ci
```

Commit or stash every uncommitted change — including configuration edits such as `eslint.config.js` — before launching refactor agents. A dirty tree makes the check baseline ambiguous and mixes your work into the agent's diff.

---

## 3. Phase 1 — Sequential Foundations (`Orchestrator` + `/plan`)

Phase 1 eliminates the systemic defects listed in Section 2 of [`DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md) and establishes every token, shared CSS class, and shared component that downstream page agents will consume.

### Scope Owned by Phase 1

- `index.html` (font loading) and `src/components/SEO.tsx` (`theme-color` meta still uses the legacy blue `#0066eb`; no page slice owns this file)
- `src/index.css`:
  - `@theme` color and font tokens
  - scoping the global anchor rule (`main a, #page-content section a`) to `.markdown-content`
  - restyling the **cross-slice** component classes: `.action-button`, `.notice`, `.search-panel`, `.text-link`, `.facts-grid`, `.civic-container`, `.civic-nav-link`, `.skip-link`
  - re-tokening (token swap only, no layout change) every other component class
- `src/App.tsx` (root shell wrapper and `<Suspense>` loading state per Section 10.6)
- `src/components/ui/` (`Text.tsx`, `Heading.tsx`, `Section.tsx`, `Breadcrumbs.tsx`, `ServiceSearchForm.tsx`, `SourceLinks.tsx`, `CityMap.tsx`, `ScrollToTop.tsx`)
- `src/components/layout/` (`Navbar.tsx`, `Footer.tsx`)
- `docs/system/DESIGN-SYSTEM.md` (only to add a token or specification that is missing)

### Phase 1 Kickoff Prompt

Run this in a fresh chat session with **Orchestrator** selected:

```text
/plan Execute Phase 1 (Foundations & Navigation Shell) of the BetterAngeles UI/UX refactor.

Read docs/system/DESIGN-SYSTEM.md (Sections 1–8 and 10) and docs/system/DEVELOPMENT.md first. Follow the engineering-workflow and code-review skills.
Precedence: DESIGN-SYSTEM.md wins on token names, values, and component specs. This prompt wins on scope, order, and process. Record every conflict you resolve in the summary.

Owned files (edit only these):
index.html, src/index.css, src/App.tsx, src/components/SEO.tsx (theme-color only), src/components/ui/*, src/components/layout/Navbar.tsx, src/components/layout/Footer.tsx, docs/system/DESIGN-SYSTEM.md (only to add a missing token or spec)

1. Tokens & fonts (do first; everything else depends on it)
   - Define every Section 3.1 and 3.2 token in @theme by its documented name (brand-50…900, paper, paper-tint, paper-subtle, obsidian, ink, ink-body, ink-muted, rule, rule-strong, control-border) plus alert tokens for advisory, caution, success, info, form-error and the gold accent. Band Crimson is brand-800: do not create a separate band-crimson token. If a value has no documented name, add the name to DESIGN-SYSTEM.md Section 3 in this change. Later phases must never need a raw hex.
   - Set --font-display, --font-sans, and --font-mono in @theme per Section 5.1, replacing the Kapwa font variables. Load Figtree, Inter, and JetBrains Mono in index.html with preconnect and display=swap, using only the weights Section 5.1 lists.
   - Keep the legacy --color-primary-* scale. src/pages, Hero, and BrowseTopics still use it, and Tailwind silently drops unknown classes, so check:ci would not catch the breakage. Leave it in place, marked as deprecated, until Phase 4 removes it.
   - Replace the global anchor rule (`main a, #page-content section a`) with link styles scoped to `.markdown-content`. Cards, nav items, and buttons must not inherit anchor styles. Move the global :focus-visible outline to 3px brand-600 (white on obsidian and brand-800 grounds), per Section 7.2.
   - SEO.tsx: change the theme-color meta to the brand-500 value (a meta tag needs a literal; this is the only allowed hex in a component).

2. Shared component classes in src/index.css (several slices use these, so they belong to Phase 1)
   - Restyle these to Sections 4 and 7 with tokens only: .action-button (sm, md, and lg heights of 36/44/48px; primary and ghost variants), .notice (semantic variants from Section 3.2; red is never used for advisories), .search-panel, .text-link, .facts-grid, .civic-container, .civic-nav-link, .skip-link.
   - Re-token page-specific classes (.topic-card, .hero-*, .filter-tag, .topic-links, .document-layout, .markdown-content, .records-table, .table-scroll, .map-*, .layer-list, .quiz-*) by swapping primary-*, raw hex, radius, and shadow values for the new tokens only. Do not change their layout. Phases 2 and 3 own the redesign of these classes.

3. Primitives (src/components/ui/*)
   - Text.tsx: fix the variant mapping, and add an opt-in prop for a 65ch line length.
   - Heading, Section, Breadcrumbs, ServiceSearchForm, SourceLinks, CityMap, ScrollToTop: apply Sections 4–7. Structural surfaces get 0px corners. Interactive controls and overlays get 2px corners. Paired controls share an exact 36/44/48px height. Focus outlines are 3px and visible.
   - src/components/ui must never import pages, layout, home, or sections.

4. Shell
   - App.tsx: style the Suspense fallback as an honest loading state per Section 10.6.
   - Navbar (Section 7.5), utility bar:
     - Use the obsidian ground, with the community guide label on the left.
     - Add a live PHT clock on the right (Intl.DateTimeFormat, timeZone Asia/Manila, tabular mono digits). It updates once a minute, clears its timer on unmount, and causes no per-tick screen-reader announcements (no aria-live on the clock).
     - Add an angelescity.gov.ph link with the ExternalLink icon (aria-hidden), target="_blank" and rel="noopener noreferrer".
   - Navbar, sticky header:
     - Sticky header on paper with border-b border-rule. Nav items follow the Section 7.5 list.
     - The aria-current="page" item gets a 3px border-brand-500 bottom rule.
     - Keep the skip link as the first focusable element, and keep it working.
     - Add a 44x44px search shortcut and a mobile menu toggle with a visible Menu/Close label.
     - The drawer traps focus, closes on Escape, and returns focus to the toggle.
   - Footer: obsidian ground, border-t-4 border-brand-500, a 4-column grid (1.4fr 1fr 1fr 1fr), and a bottom bar with the attribution, CC0 license, and official-transactions disclaimer.

Do not refactor src/pages/*. If a primitive signature change forces a page edit, keep it minimal and list it in the summary.

Done when:
- npm run check:ci passes. ESLint already enforces zero warnings.
- A browser check at 375px and 1440px confirms:
  - the drawer opens, Tab stays inside it, and Escape closes it and returns focus
  - focus outlines show on paper, obsidian, and brand-800 grounds
  - the header stays sticky
  - the skip link works
  - no horizontal overflow
  - /, /services, and /transparency still render with their existing colors (proves the legacy scale survived)
- Do not edit ESLint or TS config, and do not add eslint-disable.

Summary: files changed, tokens added (and any added to DESIGN-SYSTEM.md), which shared CSS classes were restyled and which were only re-tokened, decisions made under ambiguity, any page files touched and why.
```

### Phase 1 Exit Gate

Do not advance to Phase 2 until:

1. `npm run check:ci` passes (ESLint runs with `--max-warnings=0`).
2. The browser check in the prompt's "Done when" list passes.
3. You commit Phase 1 (`git commit -m "refactor(ui): establish design system tokens, primitives, and shell"`) so every later phase and branch inherits a stable foundation.

---

## 4. Phase 2 — Reference Homepage Blueprint

Refactoring `src/pages/Home.tsx` second proves out the tokens and primitives on the complete Band 0–7 layout (Section 9 of [`DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md)) and establishes a concrete reference example in the repo for inner-page workers. Bands 0 and 7 (header and footer) were finished in Phase 1.

### Scope Owned by Phase 2

- `src/pages/Home.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/home/BrowseTopics.tsx`
- `src/components/home/CityUpdates.tsx`
- New files under `src/components/home/` for Bands 4–6 (City Snapshot, Projects & Heritage, Directory Index)
- `src/index.css` blocks used only by the homepage: `.hero-all`, `.hero-chip`, `.hero-shortcut`, `.topic-card`

### Phase 2 Kickoff Prompt

```text
/plan Execute Phase 2 (Homepage Blueprint) of the BetterAngeles UI/UX refactor.

Read docs/system/DESIGN-SYSTEM.md Sections 3–10 first. Follow the engineering-workflow and code-review skills. DESIGN-SYSTEM.md wins on token names and component specs; this prompt wins on scope.

Owned files (edit only these):
src/pages/Home.tsx, src/components/sections/Hero.tsx, src/components/home/* (including new files for Bands 4–6), and only these src/index.css blocks: .hero-all, .hero-chip, .hero-shortcut, .topic-card.
Do not edit other src/index.css blocks, src/components/ui/*, or src/components/layout/*. Report a missing token or primitive prop in the summary instead.

Build Section 9 Bands 1–6 with Phase 1 tokens and src/components/ui primitives (no raw hex, no primary-* classes):
- Band 1: flat bg-brand-800 hero masthead with a standalone h1 (no eyebrow), the 48px ServiceSearchForm with autocomplete, 2px quick-search chips, and a sharp-cornered "Start Here" panel.
- Band 2: 8-tile shared-border service matrix (gap-px bg-rule border border-rule) with live mono guide counts, plus the Common Situations strip.
- Band 3: bg-paper-tint 2-column City Updates split (official news and calendar events, each with its own honest error, empty, and timestamp states).
- Band 4: bg-paper City Snapshot asymmetric split (sharp-framed compact CityMap, 2x2 KPI grid with tabular numerals, PAGASA weather link box).
- Band 5: bg-paper-tint Documented Projects & Heritage 2-column split.
- Band 6: bg-paper 3-column City Directory Index hairline grid.

Keep every file under the 500-line ESLint cap (aim for 300 or fewer; extract focused home subcomponents). Do not invent government data.

Done when:
- npm run check:ci passes.
- git grep "primary-" -- src/pages/Home.tsx src/components/home src/components/sections/Hero.tsx returns nothing.
- A browser check at 375px, 768px, 1024px, and 1440px shows no horizontal overflow, equal-height paired controls, visible focus outlines on paper and brand-800 grounds, and a single h1.

Summary: files changed or created, shared gaps found, decisions made under ambiguity.
```

Commit Phase 2 once `npm run check:ci` and the visual checks pass.

---

## 5. Phase 3 — Multi-Agent Orchestration Across Inner Pages

With tokens, shared classes, primitives, layout chrome, and `Home.tsx` committed, the remaining eleven page files can be split into four slices that own non-overlapping files.

### 5.1 Non-Overlapping Worker Ownership Matrix

Keep these strict file boundaries so workers never conflict. Each slice also owns the `src/index.css` component blocks that only its files use; Phase 1 owns every class that more than one slice uses.

| Slice       | Worker Role                | Owned Files                                                                                                                | Owned `index.css` Blocks                                               | Key Design System Focus                                                                                                                                            |
| :---------- | :------------------------- | :------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Slice 1** | Guides & Content Views     | `src/pages/Services.tsx`, `src/pages/Government.tsx`, `src/pages/Document.tsx`, `src/components/sections/ServiceFacts.tsx` | `.filter-tag`, `.topic-links`, `.document-layout`, `.markdown-content` | Contextual sub-nav rail, shared-border topic grids, `.markdown-content` prose typography, rigid `ServiceFacts` table/callout rules, regression test                |
| **Slice 2** | Transparency & Directory   | `src/pages/Transparency.tsx`, `src/pages/RecordDetail.tsx`, `src/pages/Directory.tsx`, `src/pages/DirectoryDetail.tsx`     | `.records-table`, `.table-scroll`                                      | Editorial ruled record lists (`divide-y divide-rule`), mono provenance/date flags, `.notice` caution variant for verification gaps, aligned search/filter controls |
| **Slice 3** | Civic Profile & Culture    | `src/pages/About.tsx`, `src/pages/Culture.tsx`, `src/components/sections/HeritageQuiz.tsx`                                 | `.quiz-panel`, `.quiz-choice`                                          | Alternating `paper` / `paper-tint` bands, tabular POPCEN/PSA stats, `HeritageQuiz` with `44px` controls and semantic success/error states                          |
| **Slice 4** | Interactive Map & Fallback | `src/pages/InteractiveMap.tsx`, `src/pages/NotFound.tsx`                                                                   | `.map-layout`, `.layer-list`, `.map-results`                           | Sharp `0px` map filter sidebar with `2px` controls, structured `404` recovery view with search/top-task pathways                                                   |

Notes on ownership:

- Several page files serve more than one route. `Document.tsx` (Slice 1) also renders `/contact` and `/accessibility`; `Directory.tsx` and `DirectoryDetail.tsx` (Slice 2) also render `/government/barangays` and `/government/barangays/:id`.
- **Contextual sub-navigation rail (Section 7.5.3):** Slice 1 builds it as a new composed component, `src/components/sections/SubNav.tsx`, which it owns. In the sequential mode, later slices may import it unchanged. If a later slice needs a change to it, that is a shared gap.
- `.map-frame`, `.city-map`, `.mini-map`, and `.map-status` belong to the `CityMap` primitive and stay with Phase 1.

> **Shared-File Escalation Rule:** Workers must **not** edit `src/components/ui/*`, `src/components/layout/*`, `content/reference/*`, or any `src/index.css` block outside their row. If a worker finds a missing token, shared class variant, or primitive prop, it reports the gap in its summary. In the sequential mode, the coordinator fixes the gap **before the next slice starts**, so later slices never work around it.

---

### 5.2 Option A — Interactive Multi-Agent Team (`/teamwork`)

Use `/teamwork` when you want Antigravity to coordinate a team of autonomous agents interactively in the UI:

```text
/teamwork Orchestrate Phase 3 of the BetterAngeles frontend refactor across the 4 page slices defined in docs/system/FRONTEND-REFACTOR-ORCHESTRATION.md (Section 5.1).

Rules for every teammate:
1. Read docs/system/DESIGN-SYSTEM.md (Sections 3–8 and 10), AGENTS.md, and src/pages/Home.tsx (as the reference implementation) before editing.
2. Edit only the files and src/index.css blocks in your slice's row of Section 5.1. Do NOT modify other src/index.css blocks, src/components/ui/*, src/components/layout/*, or content/reference/*.
3. Use token names only: no raw hex, no primary-* or blue classes, no rounded-lg/xl/2xl, no rounded-full pills.
4. Enforce 0px structural corners, 2px interactive control corners, 36/44/48px control height parity, WCAG 2.2 AA contrast and focus rings, and the 500-line file limit (aim for 300 or fewer).
5. Do not invent government data or hide documented source gaps.
6. Run npm run check (format, lint, types, tests, content QA) and report shared gaps instead of editing shared files.

Coordinator: run the slices one at a time. After each slice, fix any reported shared gaps, run npm run check, and commit the slice (refactor(<area>): ...) before starting the next. After the last slice, run npm run check:ci.
```

---

### 5.3 Option B — Programmatic Workflow Script (`run_workflow`)

Use Antigravity's `run_workflow` tool when you want repeatable, code-driven orchestration with structured JSON handoffs and an automated QA review stage.

#### Choosing Sequential vs. Parallel Workspaces

- **Sequential (`workspace="inherit"` — recommended default):** Runs one slice agent after another directly in your workspace. Each slice runs `npm run check` and commits before the next starts, and the coordinator fixes shared gaps between slices. No branch merging and no risk of losing ephemeral branch state.
- **Parallel (`workspace="branch"`):** Runs all four slice agents simultaneously in isolated clones. Because `"branch"` workspaces are ephemeral and deleted when each agent exits, every worker **must** commit and export a patch (or return a unified diff) before exiting. Slices edit different `index.css` blocks, so patches usually apply cleanly, but shared gaps can only be fixed after every slice has finished.

#### Ready-to-Use Workflow Script (Sequential + Gap Fixing + Reviewer Gate)

Ask the agent: _"Run the Phase 3 refactor workflow script from `docs/system/FRONTEND-REFACTOR-ORCHESTRATION.md` using `run_workflow`."_ The coordinator executes the following Python workflow:

```python
SLICES = [
    {
        "name": "Guides & Documents",
        "files": [
            "src/pages/Services.tsx",
            "src/pages/Government.tsx",
            "src/pages/Document.tsx",
            "src/components/sections/ServiceFacts.tsx",
            "src/components/sections/SubNav.tsx (new)",
        ],
        "css": [".filter-tag", ".topic-links", ".document-layout", ".markdown-content"],
        "notes": (
            "Build the contextual sub-navigation rail as src/components/sections/SubNav.tsx, "
            "use 0px shared-border card grids, style .markdown-content prose, and make "
            "ServiceFacts a rigid official-form panel. Check /contact and /accessibility, "
            "which also render Document. Keep ServiceFacts.test.tsx passing and add tests "
            "if behavior changes."
        ),
    },
    {
        "name": "Transparency & Directory",
        "files": [
            "src/pages/Transparency.tsx",
            "src/pages/RecordDetail.tsx",
            "src/pages/Directory.tsx",
            "src/pages/DirectoryDetail.tsx",
        ],
        "css": [".records-table", ".table-scroll"],
        "notes": (
            "Use editorial ruled lists (divide-y divide-rule), mono provenance/date flags, "
            "the .notice caution variant for verification gaps, and exact height-matched "
            "filter/search inputs and buttons. Check /government/barangays and "
            "/government/barangays/:id, which also render these pages. SubNav.tsx from "
            "the previous slice may be imported unchanged."
        ),
    },
    {
        "name": "Civic Profile & Culture",
        "files": [
            "src/pages/About.tsx",
            "src/pages/Culture.tsx",
            "src/components/sections/HeritageQuiz.tsx",
        ],
        "css": [".quiz-panel", ".quiz-choice"],
        "notes": (
            "Alternate paper and paper-tint bands with 1px rules, apply tabular-nums to "
            "statistics, style honest live-feed loading/error states, and refactor "
            "HeritageQuiz with 44px touch targets and the success and form-error "
            "semantic tokens (never brand red for feedback)."
        ),
    },
    {
        "name": "Interactive Map & Fallback",
        "files": [
            "src/pages/InteractiveMap.tsx",
            "src/pages/NotFound.tsx",
        ],
        "css": [".map-layout", ".layer-list", ".map-results"],
        "notes": (
            "Frame the filter rail with 0px structural borders and 2px controls (the map "
            "frame itself belongs to the CityMap primitive), and style NotFound as a "
            "crisp civic utility recovery page with search and top-task links."
        ),
    },
]

RESULT_SCHEMA = {
    "type": "object",
    "properties": {
        "slice": {"type": "string"},
        "modified_files": {"type": "array", "items": {"type": "string"}},
        "shared_gaps": {"type": "array", "items": {"type": "string"}},
        "checks_passed": {"type": "boolean"},
        "commit": {"type": "string"},
    },
    "required": ["slice", "modified_files", "shared_gaps", "checks_passed", "commit"],
}

DRIFT_PATTERN = (
    r"bg-blue-|text-blue-|border-blue-|primary-|rounded-(lg|xl|2xl)|rounded-full|"
    r"#[0-9A-Fa-f]{3,6}\b"
)


def slice_prompt(item):
    owned = "\n".join(f"- {f}" for f in item["files"])
    css = ", ".join(item["css"])
    return f"""Refactor slice '{item["name"]}' to match docs/system/DESIGN-SYSTEM.md.

Read first:
- docs/system/DESIGN-SYSTEM.md (Sections 3–8 and Section 10 Anti-Slop Quality Gate)
- AGENTS.md and .agents/skills/code-review/SKILL.md
- src/pages/Home.tsx (reference pattern)

Owned files (edit ONLY these):
{owned}
Owned src/index.css blocks (edit ONLY these blocks): {css}
Do NOT touch other src/index.css blocks, src/components/ui/*, src/components/layout/*, or content/reference/*.

Slice requirements:
{item["notes"]}

Use token names only. DESIGN-SYSTEM.md wins on token names and specs; this prompt wins on scope.
Do not invent government data or hide documented source gaps.
Do not edit ESLint or TypeScript configuration and do not add eslint-disable.

Before calling finish:
1. `git grep -nE "{DRIFT_PATTERN}"` on your owned .tsx files returns nothing (rounded-full is allowed only for radio buttons and map markers).
2. Every edited file is under 500 lines (aim for 300 or fewer).
3. `npm run check` passes.
4. Commit only your owned files: `git commit -m "refactor(<area>): <summary>"` and return the commit hash.
5. Record any missing shared token, class variant, or primitive prop in `shared_gaps` instead of editing shared files."""


phase("Refactor Inner-Page Slices")

slice_reports = []
for item in SLICES:
    report = await agent(
        prompt=slice_prompt(item),
        schema=RESULT_SCHEMA,
        role=f"Refactor: {item['name']}",
        workspace="inherit",
    )
    slice_reports.append(report)
    log(f"[{report['slice']}] checks_passed={report['checks_passed']} commit={report['commit']}")

    if report["shared_gaps"] or not report["checks_passed"]:
        log(f"  shared_gaps: {report['shared_gaps']}")
        fix = await agent(
            prompt=f"""Coordinator gap fix after slice '{report["slice"]}'.

Shared gaps reported: {report["shared_gaps"]}
Slice checks passed: {report["checks_passed"]}

1. For each gap, apply the smallest correct shared change in src/index.css @theme or shared classes, src/components/ui/*, or src/components/layout/*. If the design system lacks the token or pattern, add it to docs/system/DESIGN-SYSTEM.md in the same change.
2. Update the finished slice's files to use the shared fix instead of any workaround.
3. Run `npm run check` until it passes, then commit (`refactor(ui): <summary>`).
4. Return a short summary of what changed.""",
            schema={"type": "string"},
            role="Shared Gap Fixer",
            workspace="inherit",
        )
        log(fix)

phase("Anti-Slop Gate & CI Harness Review")

audit = await agent(
    prompt=f"""Audit the completed Phase 3 frontend refactor against docs/system/DESIGN-SYSTEM.md Section 10.

1. Run `git grep -nE "{DRIFT_PATTERN}" -- 'src/pages/*.tsx' 'src/components/*.tsx'`. The only allowed hits are the theme-color meta in src/components/SEO.tsx and rounded-full on radio buttons or map markers. Fix anything else.
2. Run `npm run check:ci` and fix any formatting, lint, type, test, build, or content-QA failures.
3. Return a concise pass/fail audit summary listing any remaining defects.""",
    schema={"type": "string"},
    role="Design System QA Auditor",
    workspace="inherit",
)
log(audit)
```

---

## 6. Phase 4 — Legacy Cleanup, Visual Audit & Final Verification

Static checks (`npm run check:ci`) validate formatting, ESLint boundaries, TypeScript types, Vitest regression tests, production build chunks, and content QA—but as noted in [`DEVELOPMENT.md`](./DEVELOPMENT.md), Node tests do not verify visual alignment or keyboard focus rings. Tailwind also drops unknown classes silently, so a removed token produces no build error. Always close the refactor with a cleanup step and a live browser pass.

### 6.1 Remove the Legacy `primary` Scale

Phase 1 kept `--color-primary-*` so unrefactored pages kept their colors. Once nothing uses it, remove it:

```bash
git grep -n "primary-" -- src/
```

When this returns nothing outside the `@theme` definitions in `src/index.css`, delete the `--color-primary-*` scale, run `npm run check:ci`, and commit (`refactor(ui): remove legacy primary color scale`). If anything still uses it, fix that file first.

### 6.2 Run Visual & Accessibility Verification via `/browser`

Start the local dev server and delegate responsive checks to the `browser` subagent:

```text
/browser Start the Vite dev server (`npm run dev`) in the background and audit http://localhost:5173 across these routes:
- /
- /services, /services/business, and /services/business/renew-permits-and-pay-local-business-taxes
- /search?q=permit
- /government and /government/city-guide/contact
- /contact and /accessibility
- /government/barangays and the first barangay detail page linked from it
- /transparency and the first record linked from it (/transparency/:id)
- /directory and the first entry linked from it (/directory/:type/:id)
- /about
- /culture
- /map
- /this-page-does-not-exist (NotFound)

At 375px, 768px, 1024px, and 1440px widths, verify Section 10 of docs/system/DESIGN-SYSTEM.md:
1. Zero horizontal overflow (document.documentElement.scrollWidth <= window.innerWidth).
2. Paired search inputs, selects, and buttons share identical rendered pixel heights (36px, 44px, or 48px).
3. Structural cards/panels have 0px border-radius and no drop shadows; controls have 2px border-radius.
4. Skip-to-content link, keyboard Tab focus outlines (3px, visible on paper, obsidian, and brand-800 grounds), mobile menu focus trap and Escape key closing, and a single <h1> per page all work.
5. No element renders with browser-default or missing colors (a sign of a class that references a deleted token).
Report any visual or accessibility defects with exact route, viewport, and component selector.
```

### 6.3 Final Repository Quality Gate

Before opening a pull request or merging, run the token-drift scan and the mandatory harness:

```bash
# 1. Token drift: legacy blue/primary classes, banned radii, pills, raw hex.
#    Allowed hits: SEO.tsx theme-color meta; rounded-full on radio buttons or map markers.
git grep -nE "bg-blue-|text-blue-|border-blue-|primary-|rounded-(lg|xl|2xl)|rounded-full|#[0-9A-Fa-f]{3,6}\b" -- 'src/pages/*.tsx' 'src/components/*.tsx'

# 2. Run the full CI quality gate (format, lint, typecheck, test, build, built-content QA)
npm run check:ci

# 3. Confirm no unrelated files or content/reference snapshots were touched
git status
```

---

## 7. Troubleshooting & Operational Guardrails

- **Agent hits the 500-line ESLint `max-lines` limit on a complex page:** Load the [`refactor-structure`](../../.agents/skills/refactor-structure/SKILL.md) skill and extract cohesive composed sub-sections into `src/components/sections/` or `src/components/home/`—never into `src/components/ui/` if the component is page-specific.
- **UI primitive needs pages/section imports:** Prohibited by ESLint (`src/components/ui` cannot import from `src/pages` or `src/components/{layout,home,sections}`). Pass data or render callbacks down via props instead.
- **Missing design token or component pattern:** Extend [`docs/system/DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md) and `src/index.css` `@theme` in the coordinator session (per [`AGENTS.md`](../../AGENTS.md)), between slices, rather than allowing page workers to hardcode one-off colors or spacing.
- **A page lost its colors after a token change:** Tailwind does not report unknown classes. Search for the old class name with `git grep` and replace it with the current token.
- **Long unattended refactor runs:** Prefix your coordinator prompt with `/goal` if you want the agent to iterate through remaining slices and verification gates without stopping early until every Section 10 criterion passes.
