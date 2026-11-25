# Phase 09 — SEO, accessibility & performance

Read `CLAUDE.md` and `docs/01-project-brief.md` (success criteria). Open individual components only as needed.

## Goal
Production polish: correct previews and metadata, accessible, fast.

## Tasks
1. **Meta:** a `seo.tsx` component (title, description, canonical, Open Graph + Twitter tags, `og:image` = a 1200×630 share image generated once from the logo on ivory, saved to `public/images/og-default.jpg`). Every page passes its own title/description. Verify SSR HTML contains them.
2. **Sitemap & robots:** `/sitemap.xml` (static pages + published stories, `lastmod`), `public/robots.txt` allowing all except `/admin`.
3. **Accessibility pass:** headings in order, skip link works, focus styles visible on every interactive element, nav mobile menu keyboard-operable (Esc closes), alt text present, colour contrast as per design system, `lang="en"`, form errors announced.
4. **Images:** generate responsive WebP versions of the seeded photos (e.g. via `spatie/image` in an artisan command or pre-built files) and use `srcset`/`sizes`; `loading="lazy"` below the fold; hero image `fetchpriority="high"`; set width/height to avoid layout shift.
5. **Performance:** preload the two main font files; ensure only one CSS bundle; no unused JS libraries.
6. Remove the `/_kit` route.
7. Error pages: friendly 404 and 500 in the site style (Inertia error handling).

## Done when
- Lighthouse (mobile) on Home ≥ 90 in all four categories (report the scores).
- Report + commit `feat(phase-09): seo, accessibility, performance`.
