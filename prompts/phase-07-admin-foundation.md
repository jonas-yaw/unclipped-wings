# Phase 07 — Admin foundation (Inertia + React)

Read `CLAUDE.md`, `docs/02-design-system.md` (colours, type, buttons) and `docs/04-data-model.md` (users, stories, and the Admin section). Do not read design-reference files. **No Filament or other admin packages** — build it with Inertia + React + Tailwind in this same app.

## Goal
A secure, branded admin at `/admin` with login, layout, dashboard and full Stories management. Later resources (phase 08) reuse everything built here.

## Tasks
1. **Access control**
   - `EnsureUserIsAdmin` middleware (alias `admin`): non-admins get 403.
   - Routes: `Route::prefix('admin')->name('admin.')->middleware(['auth','admin'])->group(...)`.
   - Auth: reuse the starter kit's login/logout/password-reset pages, restyled to the brand (logo, ivory background, green button). After login redirect to `/admin`. Registration stays disabled. Rate-limit login (starter kit default is fine).
   - Admin pages are client-rendered (no SSR needed); add `<meta name="robots" content="noindex">` in the admin layout.
2. **Shared admin UI** (`resources/js/components/ui/*`, reusable in phase 08):
   - `admin-layout.tsx`: teal sidebar (light logo, nav: Dashboard, Stories, Programmes, Activities, Messages [unread badge], Settings, Admin users), top bar with page title + user menu (logout), ivory content area; collapses to a menu button on small screens.
   - `page-title`, `card`, `data-table` (columns, empty state, pagination links from Laravel paginator), `search-input` (debounced, query string), `badge`, `button` (primary/secondary/danger/ghost), form fields (`text-field`, `textarea-field`, `select-field`, `toggle-field`, `date-field`, all with label + error + hint), `confirm-dialog` (accessible modal, focus-trapped), `toast` (reads Laravel flash `success`/`error` shared via Inertia).
   - Share `auth.user`, `flash`, and `unreadMessagesCount` through `HandleInertiaRequests` (only for authenticated admin requests).
3. **Dashboard** (`/admin`): three stat cards (unread messages, published stories, programmes) + latest 5 messages table linking to the message.
4. **Stories** (`/admin/stories`, resource controller + Form Requests):
   - Index: search by title, columns (title, status badge, published date, order with ↑/↓ buttons, actions: edit, view on site, delete with confirm), paginated 15.
   - Create/Edit form: title, slug (auto-filled from title until edited, unique), excerpt (300 max, live counter), body (large textarea, hint "Separate paragraphs with a blank line"), privacy note, tint (swatch radio group: blush/sage/sand/blue), published toggle + published date.
   - Store/update/destroy/reorder actions, success toasts, validation errors inline.
   - `StoryPolicy` (admins only).
5. **Tests (Pest):** guest redirected to login from `/admin`; non-admin gets 403; admin can view dashboard, create, update, reorder and delete a story; validation errors on empty title/body.

## Done when
- Log in with the seeded admin, create a story, publish it, and see it on `/stories` immediately.
- `php artisan test`, `npm run build` and `npm run build:ssr` pass.
- Report + commit `feat(phase-07): admin foundation and stories`.
