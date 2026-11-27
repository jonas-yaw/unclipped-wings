#!/usr/bin/env bash
#
# Deploy Unclipped Wings on the production server (docs/05-deployment.md).
# Run from the app directory as the deploy user:
#
#   cd /var/www/unclipped-wings && ./deploy.sh
#
# Safe to run repeatedly. The site shows the maintenance page while it runs
# and comes back up even if a step fails.

set -euo pipefail

# Defaults to the folder this script lives in.
APP_DIR="${APP_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)}"
BRANCH="${BRANCH:-main}"

cd "$APP_DIR"

if [ ! -f .env ]; then
    echo "Missing $APP_DIR/.env — copy .env.example and fill in the production values first." >&2
    exit 1
fi

php artisan down --retry=15 || true
trap 'php artisan up || true' EXIT

echo "→ Pulling $BRANCH"
git fetch --prune origin
git checkout "$BRANCH"
git pull --ff-only origin "$BRANCH"

echo "→ PHP dependencies"
composer install --no-dev --optimize-autoloader --no-interaction --prefer-dist

echo "→ Front-end build (client + SSR)"
npm ci --no-audit --no-fund
npm run build:ssr

echo "→ Database"
php artisan migrate --force

echo "→ Public storage link"
if [ ! -L public/storage ]; then
    php artisan storage:link
fi

echo "→ Caches"
php artisan optimize:clear
php artisan optimize

echo "→ Permissions"
# PHP-FPM runs as www-data and must be able to write logs, sessions and caches.
if [ "$(id -u)" -eq 0 ]; then
    chown -R www-data:www-data storage bootstrap/cache
elif sudo -n true 2>/dev/null; then
    sudo chown -R www-data:www-data storage bootstrap/cache
else
    echo "  Skipped: run as root or with passwordless sudo to set www-data ownership." >&2
fi

echo "→ Restarting workers"
# Supervisor restarts both processes with the new code.
php artisan inertia:stop-ssr || true
php artisan queue:restart

echo "✓ Deployed $(git rev-parse --short HEAD)"
