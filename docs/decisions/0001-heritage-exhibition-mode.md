# 0001. Heritage Exhibition Mode

- Status: Accepted
- Date: 2026-12-17

## Context

BetterAngeles is a broadsheet civic utility governed by [DESIGN-SYSTEM.md](../system/DESIGN-SYSTEM.md). Sections 1–7 enforce Paper White (`#FFFFFF`) and Cool Mist Tint (`#F0F5FA`) grounds, state transitions under `150ms`, a restrained type scale, and strict provenance.

On the About Angeles page (`src/pages/About.tsx`), three consecutive sections—historical milestones, documented heritage places (`cityData.heritage`), and Kapampangan heritage ending with `HeritageQuiz`—carry cultural and historical storytelling rather than transactional government forms. Treating them as plain ruled lists underplayed the city's identity, while loosening the civic broadsheet rules site-wide would erode clarity and authority on service and transparency pages.

## Problem

How do we give the heritage sections of `About.tsx` a museum-like, paced exhibition experience—with warmer earth grounds, larger display numerals, and deliberate transitions—without relaxing the broadsheet civic standard elsewhere, without adding third-party animation or carousel dependencies, and without inventing facts or unverified images?

## Options considered

1. **Apply exhibition styling site-wide or across all About/Culture pages.**
   - _Benefits:_ Simpler CSS without scoping.
   - _Costs:_ Dilutes the civic broadsheet identity on `About.tsx`'s PSA profile and `/culture`'s live official event feeds.
2. **Adopt a third-party carousel/animation library with full-screen scroll-jacking.**
   - _Benefits:_ Out-of-the-box slide transitions.
   - _Costs:_ Adds bundle weight, risks scroll trapping, complicates WCAG 2.2 AA keyboard/screen-reader support, and weakens no-JS fallback.
3. **Scoped `[data-mode="exhibition"]` wrapper with native progressive enhancement and `ExhibitFrame` placeholders.**
   - _Benefits:_ Isolates Section 9's relaxed rules (Narra Umber/Capiz Cream grounds, `300–500ms` transitions, two exhibition display sizes) strictly to the three galleries; preserves native scrolling, `0px` structural corners, no gradients/shadows, and full provenance; requires zero new runtime dependencies.
   - _Costs:_ Requires a small set of scoped CSS rules in `src/index.css` and explicit `ExhibitFrame` placeholder discipline until licensed photos are approved.

## Decision

We adopt **Option 3**, implementing [DESIGN-SYSTEM.md](../system/DESIGN-SYSTEM.md) Section 9:

- **Strict scoping:** Exhibition tokens and rules apply only inside `[data-mode="exhibition"]` around Galleries I–III (`#history`, `#heritage`, `#kapampangan-heritage` + `#heritage-quiz`). The About intro, PSA civic profile, and closing `#after-exhibition` exit band remain standard civic broadsheet sections. A visible gallery index and `Skip the exhibition` link open the exhibition.
- **Hybrid Earth + Kapampangan tricolour palette:** Narra Umber (`#2A1D14`) and Capiz Cream (`#F7F1E6`) carry rooms and placards. The green · gold · red tricolour (`#2F6B3A`, `#B4832C`, reusing `#B40404`) is strictly decorative (gallery top rules and active index/timeline ticks) and is never labeled "the Kapampangan flag" on the page.
- **Interaction model:**
  - _Gallery I:_ Vertical timeline with a sticky desktop rail (`position: sticky`, `IntersectionObserver`).
  - _Gallery II:_ Paced single-exhibit stage with `Previous`/`Next` buttons, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard support, a 6-exhibit jump index moving focus to the exhibit `h3`, a `role="status"` live announcement, and a `View all 6 exhibits` toggle (which is also the SSR/no-JS reading-order default). The `notice-caution` "Unconfirmed visitor details" notice stays visible.
  - _Gallery III:_ Sisig Festival (`2003`) and Kapampangan language alcoves closing with the existing `HeritageQuiz` on `bg-paper`.
- **Placeholders first (`ExhibitFrame`):** All image slots render an empty framed placeholder (`IMAGE PENDING · SOURCE TO BE CONFIRMED`) at a fixed aspect ratio until licensed photos are approved as a separate data change.
- **Zero new dependencies:** Motion uses CSS transitions/keyframes, `IntersectionObserver`, and feature-detected `document.startViewTransition`, all collapsing to instant state changes under `prefers-reduced-motion: reduce`.

## Consequences

- **Positive:** Service, government, transparency, and live culture-feed pages remain strictly broadsheet-rigid; every heritage fact remains traced to `SourceLinks`; zero new runtime packages are introduced; keyboard, reduced-motion, and no-JS paths are first-class.
- **Negative:** Contributors adding future heritage photos must supply `src`, `alt`, `credit`, and `licence` through `exhibitionData.ts` after maintainer approval, and must never import exhibition tokens outside `[data-mode="exhibition"]`.
- **Follow-up:** If licensed photos are later sourced (city tourism office, NHCP, or Wikimedia Commons), add them via `exhibitionPlaces` / `GalleryKapampangan` props without changing `ExhibitFrame` layout geometry.
