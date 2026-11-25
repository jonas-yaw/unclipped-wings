# CLAUDE.md — Unclipped Wings

You are building the website and admin for **Unclipped Wings**, a Ghana-based advocacy and community support initiative (postpartum transitions, emotional challenges, family difficulties, isolation). Client project delivered by Kanware.

## Stack (fixed — do not substitute)

- **Laravel 12** (PHP 8.3+), MySQL in production, SQLite locally is fine.
- **Inertia.js 2 + React 18 + TypeScript** for the public website, **with SSR enabled**.
- **Tailwind CSS v4** for styling. Design tokens live in one place (see `docs/02-design-system.md`).
- **Admin panel at `/admin` is also Inertia + React + TypeScript** (custom-built, same codebase, no Filament or other admin packages). Auth uses the starter kit's Laravel auth (login + password reset only, no public registration).
- **Pest** for tests.
- Fonts self-hosted via `@fontsource/newsreader` and `@fontsource/poppins` (no Google Fonts CDN).

## How to work (token budget matters)

1. **One phase per session.** Only do the phase you were given. Do not start the next phase.
2. **Read only what the phase lists.** Each phase prompt names the docs and design-reference files it needs. Do not read the whole `docs/` or `design-reference/` folder unprompted.
3. **The design is approved.** Match `design-reference/*.dc.html` for layout, spacing, colours and copy. Do not redesign, add sections, or invent content. If something is ambiguous, pick the option closest to the reference and note it in your end-of-phase report.
4. **Copy comes from `content/site-content.md` or the database seeders.** Never invent statistics, testimonials, team members, dates or quotes.
5. **Keep it simple.** No taglines, helper text or secondary labels that the design doesn't have. No extra libraries unless the phase says so.
6. **Small, focused changes.** Prefer editing existing files to creating new abstractions. No speculative code.
7. **End every phase with:**
   - `npm run build` (and `php artisan test` once tests exist) passing,
   - a short report: what you built, files created/changed, anything you assumed, anything left for later,
   - a git commit: `feat(phase-XX): <summary>`.
8. If a command fails twice, stop and report instead of looping.

## About the design-reference files

`design-reference/*.dc.html` are exports from a design canvas. They are **reference markup, not production code**:

- `{{ }}` holes, `<sc-for>`, `<sc-if>` and `<dc-import>` are template syntax — translate them to React (map/conditionals/components).
- The `<script type="text/x-dc">` block at the bottom holds the data arrays (focus cards, stories, values…) and small logic (animations, curve clip-paths). Port the logic, take data from the DB/content.
- Inline `style="…"` values are the exact spacing/colour spec. Convert to Tailwind classes using the design tokens; arbitrary values (`[...]`) are fine where needed.
- Image `src="/_blob/<id>"` → see the mapping in `docs/03-pages-and-components.md` (assets live in `assets/images` and `assets/brand`; copy them to `public/images` in phase 00).
- `Nav`, `PageHeader` and `Footer` are shared components imported by the pages.

## Conventions

- React pages: `resources/js/pages/site/*` (public) and `resources/js/pages/admin/*` (admin).
- Components: `resources/js/components/site/*`, `resources/js/components/admin/*`, shared UI in `resources/js/components/ui/*`. Layouts: `layouts/site-layout.tsx`, `layouts/admin-layout.tsx`.
- Controllers: `app/Http/Controllers/Site/*` and `app/Http/Controllers/Admin/*`. Admin routes: `Route::prefix('admin')->name('admin.')->middleware(['auth','admin'])`.
- British English spelling in all copy ("programmes", "recognise").
- Accessibility: real `<a>`/`<button>`/`<label>`, visible focus styles, alt text, text contrast ≥ 4.5:1, `prefers-reduced-motion` respected, touch targets ≥ 44px.
- Privacy: stories are shared with permission and names withheld. Never add photos of people to stories, never show initials.

## Key docs

- `docs/01-project-brief.md` — goals, scope, exclusions
- `docs/02-design-system.md` — colours, type, spacing, radii, motion
- `docs/03-pages-and-components.md` — every page and component, mapped to design files
- `docs/04-data-model.md` — tables, models, admin resources
- `docs/05-deployment.md` — production setup
- `docs/OPEN-QUESTIONS.md` — items awaiting the client
