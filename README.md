# Unclipped Wings

Website and admin for Unclipped Wings, an advocacy and community support initiative.

- **Public site:** Home, About, Our focus, Programmes, Stories and Contact.
- **Admin** at `/admin`: stories, programmes, activities, contact messages, site settings and admin users.

## Stack

- Laravel 12 (PHP 8.2+), MySQL 8 in production, SQLite locally
- Inertia 2 with React 19, TypeScript and server-side rendering
- Tailwind CSS v4
- Pest for tests

## Running locally

```
composer install && npm install
cp .env.example .env && php artisan key:generate
php artisan migrate --seed
php artisan storage:link
composer run dev
```

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` before seeding to create an admin login. The site runs at http://localhost:8000 and the admin at http://localhost:8000/admin.

`composer run dev` starts the web server, the queue worker, the log viewer and Vite together. The queue worker sends the contact-form emails.

## Checks

```
php artisan test          # feature tests
vendor/bin/pint           # PHP formatting
npm run lint:check        # ESLint
npm run format:check      # Prettier
npm run types:check       # TypeScript
npm run build:ssr         # client and SSR build
```

## Where things live

| Path | What it is |
|---|---|
| `config/site.php` | Fixed site copy: headings, page text, navigation, footer, error pages |
| `database/seeders/` | Starting content: stories, programmes, activities, settings, admin user |
| `content/site-content.md` | The client's approved copy, the source for the two above |
| `resources/js/pages/site/` | Public pages |
| `resources/js/pages/admin/` | Admin pages |
| `resources/js/components/site/` | Shared site components (nav, footer, cards, icons) |
| `public/images/` | Photos and logo |
| `design-reference/` | The approved design, exported from the design canvas |
| `docs/` | Brief, design system, page specs, data model, deployment, open questions |

Contact details, social links and the notification email are stored in the `settings` table and edited in the admin under Settings.

## Images

After adding or changing a photo in `public/images`, run:

```
php artisan images:optimise
```

This rebuilds the WebP sizes in `public/images/optimised/`, the srcset manifest in `resources/js/lib/image-manifest.json` and the share image `public/images/og-default.jpg`. Commit the output.

Programme images uploaded in the admin are stored in `storage/app/public/programmes` and served from `/storage`.

## Deployment

See `docs/05-deployment.md`. In short: a small DigitalOcean droplet with Nginx, PHP-FPM, MySQL, Node and Supervisor.

- First deploy: set up `.env`, run `./deploy.sh`, then `php artisan db:seed --force` once.
- Later deploys: `./deploy.sh` from `/var/www/unclippedwings/current`.
- Server config: `docs/nginx/` and `docs/supervisor/`.

Supervisor must keep both the SSR process and the queue worker running.

## Handover

- `HANDOVER.md` is the client's guide to using the admin.
- `docs/OPEN-QUESTIONS.md` lists content still waiting on the client.
