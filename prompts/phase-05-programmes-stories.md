# Phase 05 — Our programmes & Our stories

Read `CLAUDE.md`, `docs/03-pages-and-components.md` (Programmes, Stories), and design files `design-reference/Programs.dc.html` and `design-reference/Stories.dc.html`.

## Goal
Programmes page with the slide-up cards and activities; Stories list page and single story page.

## Tasks
1. `/programmes` — `Site\ProgrammeController@index`: published programmes + activities from DB, intro/closing from config.
   - `programme-card.tsx` — port the `.uw-pcard` / `.uw-panel` CSS exactly (aspect 1/1.08, rounded 28px, white panel with rounded top-left and the concave notch via `::before` radial-gradient, panel `translateY(calc(100% - 108px))` → 0 on `:hover`/`:focus-visible`, description fades in, image scales 1.05; `@media (hover:none)` shows description; reduced motion = no transitions). Card is focusable (`tabIndex={0}`).
   - Activities panel with icon chips + italic closing line.
2. `/stories` — `Site\StoryController@index`: published stories in order. `story-card.tsx` = large tinted two-column card (quote icon, title, privacy note | body paragraphs). Each card `id={slug}` and a small "Share" link to the single page.
3. `/stories/{story:slug}` — `show`: single story in the same style, centred, max-width ~860px, "← All stories" link; 404 if unpublished. Meta title = story title; description = excerpt.
4. Body rendering: split on blank lines into `<p>`; escape everything (no HTML from the DB).

## Done when
- Hover/focus behaviour matches the design recording described in the docs; touch devices show descriptions.
- Report + commit `feat(phase-05): programmes and stories`.
