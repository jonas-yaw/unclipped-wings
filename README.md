# Unclipped Wings — Claude Code kickoff pack

Everything Claude Code needs to build the Unclipped Wings website and admin, one phase at a time.

## What's in here

| Path | What it is |
|---|---|
| `CLAUDE.md` | Project rules Claude Code reads automatically at the start of every session. |
| `prompts/` | Eleven phase prompts (`phase-00` … `phase-10`). Paste **one per session**. |
| `docs/` | Brief, design system, page/component specs, data model, deployment, open questions. |
| `content/site-content.md` | All approved client copy (from the client's document). Single source of truth for text. |
| `design-reference/` | The approved design, as `.dc.html` files exported from the design canvas. Exact markup, spacing and colours. |
| `assets/` | Logo files and all photos used in the design. |

## How to use it

1. Create an empty folder for the project, e.g. `unclipped-wings/`.
2. Copy the **contents** of this pack into it (so `CLAUDE.md` sits at the root).
3. Open a terminal in that folder and start Claude Code.
4. Paste the contents of `prompts/phase-00-setup.md`. Let it finish. Review what it did.
5. Start a **new session** (or run `/clear`) and paste the next phase prompt.
6. Repeat until `phase-10`.

Why one phase per session: each phase is small and self-contained, so Claude Code only reads the files that phase needs. That keeps token use low and makes each step easy to review. Every phase ends with a short report and a git commit, so you can always roll back.

## Running locally

```
composer install && npm install
cp .env.example .env && php artisan key:generate
php artisan migrate --seed
php artisan storage:link   # serves admin uploads (programme images) from /storage
composer run dev
```

After changing a photo in `public/images`, run `php artisan images:optimise` to rebuild the WebP versions, the srcset manifest and the share image, then commit the output.

## Phases

| # | Phase | Result |
|---|---|---|
| 00 | Setup | Laravel + Inertia (React) + Tailwind + SSR scaffold, fonts, assets in place |
| 01 | Data layer | Migrations, models, seeders with the client's real content |
| 02 | Design system & layout | Tokens, Nav, Footer, PageHeader, buttons, shared components |
| 03 | Home page | Hero with pill animation, focus cards, collage, stories preview |
| 04 | About & Our focus | Curved sage band, mission/vision/approach, values, focus areas |
| 05 | Programmes & Stories | Slide-up programme cards, activities, story list + story page |
| 06 | Contact | Contact page, form, saved messages, email notification, spam protection |
| 07 | Admin foundation | Inertia admin at `/admin`: login, admin layout, dashboard, Stories management |
| 08 | Admin resources | Programmes (image upload), Activities, Contact messages, Site settings, Admin users |
| 09 | SEO, accessibility, performance | Meta/OG tags, sitemap, a11y pass, image optimisation, reduced motion |
| 10 | Tests & deployment | Feature tests, production build, deploy guide for DigitalOcean/Forge |

Before you start, skim `docs/OPEN-QUESTIONS.md` — a few things still need the client's answer. The build works without them; they're marked as placeholders.
