# 05 — Deployment

Domain is registered at **Namecheap**; the app is hosted on a **small VPS** (DigitalOcean droplet, Ubuntu 24.04, 1–2 GB RAM). Optionally managed with **Laravel Forge**.

## Server

- Nginx, PHP 8.3-FPM, MySQL 8, Node 20 (for building assets and running Inertia SSR), Composer, Supervisor, Certbot.
- Document root: `/var/www/unclippedwings/current/public`.

## Environment (`.env` production)

```
APP_ENV=production
APP_DEBUG=false
APP_URL=https://unclippedwings.com
DB_CONNECTION=mysql
MAIL_MAILER=smtp            # hosting mailbox SMTP, or Resend/Mailgun
MAIL_FROM_ADDRESS=info@unclippedwings.com
MAIL_FROM_NAME="Unclipped Wings"
INERTIA_SSR_ENABLED=true
ADMIN_EMAIL=...
ADMIN_PASSWORD=...
```

## Deploy steps

`./deploy.sh` (in the project root) runs these steps with maintenance mode, `set -euo pipefail` and a queue restart. Run it from `/var/www/unclippedwings/current` as the deploy user.

```
composer install --no-dev --optimize-autoloader
npm ci && npm run build:ssr
php artisan migrate --force
php artisan storage:link
php artisan optimize        # config/route/view cache
php artisan inertia:stop-ssr   # Supervisor restarts it
```

Ready-made config files, with this app's paths:

- `docs/nginx/unclippedwings.conf` — site config with gzip and long caching for `/build` and `/fonts` (needed for the Lighthouse score).
- `docs/supervisor/unclippedwings-ssr.conf` and `docs/supervisor/unclippedwings-queue.conf`.

## Supervisor: Inertia SSR

```
[program:unclippedwings-ssr]
command=php /var/www/unclippedwings/current/artisan inertia:start-ssr
autostart=true
autorestart=true
user=www-data
redirect_stderr=true
stdout_logfile=/var/log/unclippedwings-ssr.log
```

Queue worker (for contact emails) — same pattern with `php artisan queue:work --tries=3`.

## DNS at Namecheap

- `A @` → droplet IP
- `A www` → droplet IP (or `CNAME www` → `@`)
- Keep the existing MX records for the mailbox.
- Then `certbot --nginx -d unclippedwings.com -d www.unclippedwings.com`.

## Backups

- Nightly `mysqldump` + `storage/app/public` to DigitalOcean Spaces (or droplet backups enabled).

## Handover checklist

- [ ] Client admin account created; password changed by client.
- [ ] Client shown how to publish a story, edit a programme, update contact details, read messages.
- [ ] Hosting and domain accounts owned by the client; developer has delegated access.
- [ ] 14-day defect correction window starts on acceptance.
