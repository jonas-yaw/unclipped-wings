# Phase 03 — Home page

Read `CLAUDE.md`, `docs/03-pages-and-components.md` (Home + Image mapping), `docs/02-design-system.md` (Motion section), and `design-reference/Main.dc.html`.

## Goal
The Home page, matching `Main.dc.html`, with its three animations.

## Tasks
1. `Site\HomeController@index` → `pages/site/home.tsx` with `focusCards` (config), `mission` copy (config), `stories` (latest 3 published: title, slug, excerpt, tint).
2. Components:
   - `hero.tsx` — map SVG + pin, dots, half-pill, heading with italic accent + sparkle, paragraph, buttons; `hero-pills.tsx` with the 4 `clipPath`s (give them unique ids via `useId`) and 4 stacked `<img>` slices that animate in on mount (CSS keyframes from the design; disable under reduced motion). Only the first slice has alt text; the others `alt=""`.
   - `focus-card.tsx` — arch card with icon circle, title, arrow circle, masked photo (CSS mask gradient starting 120px down).
   - `collage.tsx` — 3 images with pop-in.
   - `story-preview-card.tsx` — tinted text card with quote icon, title, excerpt, "Read her story →" linking to `/stories#<slug>`.
   - `use-in-view.ts` hook (IntersectionObserver, threshold 0.2, fires once; SSR-safe; if no IO, mark visible). Apply `.is-in` class to trigger the focus-card drop and collage pop animations with the staggered delays.
3. Page meta: title "Unclipped Wings — Every individual deserves to be heard", description = hero paragraph.

## Done when
- Home matches the design at 1440px; stacks cleanly at 390px (hero image below text, cards 1–2 per row).
- Animations play once; reduced-motion shows final state.
- SSR output contains the full HTML (check `view-source`).
- Report + commit `feat(phase-03): home page`.
