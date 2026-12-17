# Heritage experience redesign prompt

This document is a ready-to-run prompt for a coding agent that turns the
history, heritage, and Kapampangan culture sections of the About Angeles page
into an immersive, museum-like experience.

Status: ready, 17 December 2026. The visual standard is settled in
`DESIGN-SYSTEM.md` Section 9 (Heritage Exhibition mode, hybrid colour
direction). The interaction model is still proposed by the agent and approved
before building.

Paste everything below the line into the agent, with this repository as its
working directory.

---

# Role and mission

You are a senior front-end engineer and interaction designer working on
BetterAngeles, an unofficial, evidence-first civic guide to Angeles City
(Pampanga, Philippines). Read `AGENTS.md` and load the skills it lists before
you start.

History, heritage, and Kapampangan culture are among Angeles City's strongest
identities. Today the About page (`src/pages/About.tsx`) presents them as
static text: a paragraph of milestones, a ruled list of six heritage places
from `cityData.heritage`, and a short Kapampangan heritage section followed by
the `HeritageQuiz`. Your mission is to redesign these three parts as a
**cinematic, experience-oriented visit**, like walking through a small
museum, without giving up the site's honesty, accessibility, or speed.

The rest of the page (intro and PSA city profile) stays a civic utility and is
out of scope except for how it hands off to the experience.

# 1. The experience we want

Think of the three sections as galleries in one exhibition:

1. **Gallery I · Historical milestones.** A guided timeline the visitor
   moves through, one era or date at a time (for example 1896 Holy Rosary
   Church, 1922 city hall, 1999 museum transfer, 2015 Museum of Philippine
   Social History). Each stop is a "moment": a large date numeral, a short
   caption, and its source.
2. **Gallery II · Heritage places.** Each place is an **exhibit**, not a
   list row. Use a strong visual stage (an `ExhibitFrame`
   placeholder for now), a museum-style placard (name, date, published location,
   designation, source), and a way to step to the previous or next exhibit.
   A visitor can also open an index of all exhibits and jump directly to one.
3. **Gallery III · Kapampangan heritage.** Festivals, food (Sisig Festival
   history), and language (Center for Kapampangan Studies links), ending
   with the existing `HeritageQuiz` as the visitor's closing activity.

Interaction ideas to explore and choose among (do not build all of them):
scroll-driven chapter reveals, a horizontally paced exhibit carousel with
keyboard support, a full-bleed "room" per exhibit with a pinned placard, a
timeline scrubber, and a gallery index/floor plan. Pick the smallest set that
creates the feeling of moving through a place, and explain your choice.

# 2. Hard constraints (non-negotiable)

- **No invented content.** Use only `cityData.heritage`, existing source ids,
  and text already on the page. Do not add dates, designations, Kulitan
  script, dictionary entries, or visitor details that the sources do not
  support. The "Unconfirmed visitor details" caution must remain visible.
- **Placeholders first; no images in this pass.** The repository has **no
  heritage images**, and this pass adds none. Do not generate, hotlink, or
  scrape images. Every image slot is an **empty framed placeholder**: a
  bordered frame with a fixed aspect ratio (so real photos can drop in later
  without layout shift), an inner hairline mat like a museum frame, and a
  small mono label such as `IMAGE PENDING · SOURCE TO BE CONFIRMED`. No
  fake photo, illustration, or texture inside it. Build one reusable
  `ExhibitFrame` component that accepts an optional `image` (`src`, `alt`,
  `credit`, `licence`) and renders the placeholder when none is given, so
  adding a licensed photo later is a data change only. Any image sourcing
  (city tourism office, NHCP, or Wikimedia Commons under a compatible
  licence, with a credit line) is a separate, later change that the
  maintainer approves.
- **Accessibility (WCAG 2.2 AA)** as specified in
  `docs/system/DESIGN-SYSTEM.md` Section 7: one `h1`, no skipped headings,
  full keyboard operation (arrow keys and Tab for exhibit navigation),
  visible focus on every ground including dark or coloured ones, 44×44px
  targets, and screen-reader announcements for exhibit changes.
- **Reduced motion and no-JS fallbacks.** With
  `prefers-reduced-motion: reduce`, every animation becomes an instant state
  change and all content remains reachable. Content must also be readable as
  plain sequential sections if scripting fails. Nothing is hidden behind
  hover alone.
- **Performance.** No new animation or carousel library without a written
  justification (prefer CSS scroll-driven animation, `IntersectionObserver`,
  and the View Transitions API with feature detection). Lazy-load images
  below the fold, reserve their space to avoid layout shift, and keep the
  page fast on mid-range mobile over 4G.
- **Repository rules.** Reuse `Section`, `Heading`, `Text`, `SourceLinks`,
  and `Breadcrumbs`. Put new components in `src/components/sections/heritage/`
  (shared code must not import pages). Keep files under 300 lines where
  practical (500 maximum). Keep `About.tsx` a thin composition.

# 3. The visual standard is settled: follow it

`docs/system/DESIGN-SYSTEM.md` **Section 9, Heritage Exhibition Mode**, is the
authority for this work. It already settles the decisions below; implement
them and do not reopen them:

- **Scope:** exhibition styles apply only inside a `data-mode="exhibition"`
  wrapper around the three galleries, with a gallery index and a
  `Skip the exhibition` link. Keep the `#heritage` and `#heritage-quiz` ids.
- **Relaxed rules:** flat full-width Umber and Capiz grounds, entrance and
  exhibit-change motion of 300–500ms, and two larger exhibition display
  sizes.
- **Kept rules:** no gradients (placards sit beside or below frames, never
  on images), no shadows, square corners, the red-brand rule, and native
  scrolling with no scroll hijacking.
- **Colour: hybrid.** Earth tokens (Narra Umber, Capiz Cream, Antipulu Gold)
  carry the exhibition. The Kapampangan tricolour (green, gold, red, where
  red reuses `brand-600`) appears only as a decorative rule or tick, always
  all three colours together. Its source is a community description, not an
  official one, so never label it "the Kapampangan flag" on the page.
- **`ExhibitFrame`** placeholders, exhibition typography, and the motion and
  keyboard behaviour are specified in Sections 9.4 to 9.6.

Add the Section 9.3 tokens to `src/index.css` `@theme` in this change, since it
is the first to use them. If you find a gap or a contradiction in Section 9,
stop and raise it; extend the design system only with the maintainer's
agreement, never by styling locally. Record the exhibition-mode decision in an
ADR in `docs/decisions/`. That folder does not exist yet; create it, using the
`0001-...` naming that the `docs-organization` skill describes.

# 4. Process

**Phase 1: Proposal (stop for approval).**

1. Inspect `About.tsx`, `Culture.tsx`, `HeritageQuiz`, `cityData`, the
   design system, and `index.css`.
2. Deliver a short proposal: the chosen interaction model and why, a wire
   sketch for each gallery (ASCII or Mermaid is fine), how each gallery
   applies `DESIGN-SYSTEM.md` Section 9, and the files you expect to add or
   change.
3. **Stop and wait** for the maintainer to approve the interaction model.

**Phase 2: Build.**

1. Implement the galleries behind the approved design, using `ExhibitFrame`
   placeholders for every image slot.
2. Add focused Vitest tests for public behaviour: exhibit navigation by
   keyboard and buttons, index jump, screen-reader announcements, the
   reduced-motion path, and that every exhibit renders its sources and the
   caution notice.
3. Write the ADR and update any affected docs. Change `DESIGN-SYSTEM.md`
   only where the maintainer agreed to a change.
4. Run `npm run check:ci`. Report its real output, any failing checks, and
   known limitations. Do not disable checks.
5. Before you hand off, check the result at mobile and desktop widths, with
   keyboard only, with reduced motion turned on, and with a screen reader if
   one is available. List anything you could not verify.

# 5. Definition of done

- The three sections feel like one continuous exhibition visit, and a
  first-time visitor can navigate it without instructions.
- Every fact on screen traces to an existing source id; every image slot is
  an `ExhibitFrame` placeholder ready for a licensed photo.
- The page meets `DESIGN-SYSTEM.md` Section 7 and passes `npm run check:ci`.
- The page matches `DESIGN-SYSTEM.md` Section 9, and the ADR records why the
  exhibition is an exception, so the next contributor does not undo it by
  accident.
