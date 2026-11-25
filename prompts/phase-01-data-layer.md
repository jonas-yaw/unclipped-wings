# Phase 01 — Data layer

Read `CLAUDE.md`, `docs/04-data-model.md`, and `content/site-content.md`. Nothing else.

## Goal
Database schema, models and seeders holding the client's real content; static copy in `config/site.php`.

## Tasks
1. Migrations + models for `stories`, `programmes`, `activities`, `contact_messages`, `settings`, and `is_admin` on `users` — exactly as in `docs/04-data-model.md`.
2. Model details: casts, `$fillable`, `Story::published()` scope, slug auto-generation on create (unique), default ordering by `sort_order` then `published_at desc`.
3. `App\Support\Settings` helper: `Settings::get('phone')`, `Settings::all()`, cached forever, cache cleared when a setting saves.
4. Seeders (`DatabaseSeeder` calls all): admin user from `.env`, the 4 stories (verbatim body, excerpt, tint), 3 programmes (with `image` pointing to the seeded files under `public/images/images/...` — store the public path; admin uploads later go to the public storage disk, so add an `image_url` accessor that resolves either), 2 activities, settings.
5. Fill `config/site.php` with the static copy from `content/site-content.md`: hero, home sections, about (intro, who we are, mission, vision, approach, values array with icon keys, closing), focus (intro, lead, band, areas array, closing), programmes intro + closing line, footer copy, focus cards (title, href, tint, image, position, icon key).
6. API Resources (or simple `->only()` arrays) for Story, Programme, Activity so controllers send only what pages need.

## Done when
- `php artisan migrate:fresh --seed` runs cleanly and the 4 stories, 3 programmes, 2 activities and settings exist.
- Report + commit `feat(phase-01): data layer and seeders`.
