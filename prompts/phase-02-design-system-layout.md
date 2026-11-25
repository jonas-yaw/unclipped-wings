# Phase 02 — Design system & shared layout

Read `CLAUDE.md`, `docs/02-design-system.md`, `docs/03-pages-and-components.md` (sections: Image mapping, Shared components only), and design files `design-reference/Nav.dc.html`, `design-reference/PageHeader.dc.html`, `design-reference/Footer.dc.html`.

## Goal
The shared building blocks every page uses, pixel-close to the design.

## Tasks
1. `HandleInertiaRequests::share()`: `settings` (cached), `site` (footer copy, nav), `currentRoute` name.
2. Components in `resources/js/components/site/`:
   - `button.tsx` — variants: primary, outline, dark, light-on-dark, light-on-band; renders `<Link>` or `<a>` or `<button>`.
   - `nav.tsx` — as specified; active state from current route; **mobile menu** (button with `aria-expanded`, panel listing links + Contact us) below 900px.
   - `page-header.tsx` — props `title`, `intro?`, `active`; centred; renders `Nav`.
   - `footer.tsx` — CTA band (prop `showCta`, default true) + teal footer; contact values from shared settings; doodle SVGs from the design file; social icons with `aria-label`.
   - `icon.tsx` — one component mapping keys (`heart`, `people`, `home`, `leaf`, `shield`, `megaphone`, `chat`, `gift`, `phone`, `mail`, `pin`, `arrow-right`, `arrow-up-right`, `info`, `quote`, `instagram`, `facebook`) to the inline SVG paths used in the design files.
   - `container.tsx` — max-width 1240 + 24px padding.
3. `layouts/site-layout.tsx` — `<Head>` defaults, skip-to-content link, `<main id="main">`, Footer (with `showCta` prop).
4. A temporary route `/_kit` (local env only) showing Nav, PageHeader, buttons and Footer together for review. Remove in phase 08.

## Done when
- `/_kit` matches the three design files at 1440px and wraps cleanly at 390px.
- `npm run build` + `build:ssr` pass.
- Report + commit `feat(phase-02): design system and layout`.
