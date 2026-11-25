# Phase 00 — Project setup

Read `CLAUDE.md` first. For this phase also read `docs/02-design-system.md` (tokens only) and `docs/05-deployment.md` (SSR section). Do not read other docs or the design-reference files yet.

## Goal
A clean Laravel 12 + Inertia 2 + React + TypeScript + Tailwind v4 project with SSR configured, fonts self-hosted, design tokens defined, and assets in place. No pages beyond a placeholder home.

## Tasks
1. Scaffold in the current folder (it already contains `CLAUDE.md`, `docs/`, `content/`, `design-reference/`, `assets/` — keep them). Use the official Laravel React starter kit (Inertia + React + TS + Tailwind). If the installer refuses a non-empty folder, scaffold into a temp folder and move the files in, keeping the pack's files.
2. Remove the starter kit's demo dashboard/settings pages. **Keep its auth** (login, logout, password reset) — the admin uses it in phase 07. Disable public registration (remove the register routes/pages).
3. Enable Inertia SSR (`resources/js/ssr.tsx`, `npm run build:ssr`, `config/inertia.php` ssr enabled).
4. Install `@fontsource/newsreader` (400, 500, 400-italic) and `@fontsource/poppins` (400, 500, 600). Import them in `resources/js/app.tsx` / CSS.
5. Define all colour tokens, font families and radii from `docs/02-design-system.md` in `resources/css/app.css` with Tailwind v4 `@theme`. Body: ivory background, teal text, Poppins.
6. Copy `assets/images/*` and `assets/brand/*` into `public/images/` (keep sub-folder names `images/` and `brand/` → `public/images/brand/logo.png`, etc.).
7. Create `config/site.php` (empty arrays for now: `nav`, `focus_cards`, `values`, …) — filled in phase 01.
8. Placeholder route `/` rendering `pages/site/home.tsx` with "Unclipped Wings" in Newsreader to prove fonts and tokens work.
9. `.env.example`: add `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `INERTIA_SSR_ENABLED`.
10. `git init` if needed, `.gitignore` sane defaults.

## Done when
- `composer install`, `npm run build`, `npm run build:ssr` all succeed.
- `php artisan serve` shows the placeholder in Newsreader on an ivory background.
- Report + commit `feat(phase-00): project setup`.
