# Phase 08 — Admin resources

Read `CLAUDE.md` and `docs/04-data-model.md` (programmes, activities, contact_messages, settings, Admin section). Reuse the admin UI components from phase 07 — **do not create new variants of existing components**. No admin packages.

## Goal
Complete the admin: Programmes, Activities, Contact messages, Site settings and Admin users.

## Tasks
1. **Programmes** (`/admin/programmes`): index (thumbnail, title, status, order ↑/↓, actions) · form: title, slug (auto), description, image upload (jpg/png/webp, max 4 MB, live preview, keep existing if none chosen; store on `public` disk under `programmes/`, delete the old file on replace), image position (Top / Centre / Bottom presets + custom CSS value), published toggle. Make sure `storage:link` is documented.
2. **Activities** (`/admin/activities`): index + form (title, description, icon select with live icon preview using the site `icon.tsx`, order, published).
3. **Contact messages** (`/admin/messages`): index with unread rows in bold, filter (All / Unread), search by name or contact, paginated · show page (full message, sender, contact as `mailto:`/`tel:` link, received time) — opening marks it read · actions: mark unread, delete (confirm), bulk delete selected. No create/edit. Sidebar badge updates.
4. **Site settings** (`/admin/settings`): single form for phone, email, address, emergency number, Instagram URL, Facebook URL, notification email (validate emails/URLs). Saving updates the `settings` table and clears the settings cache; show a toast.
5. **Admin users** (`/admin/users`): list (name, email, created), create (name, email, password + confirmation; `is_admin = true`), delete with confirm — cannot delete yourself or the last admin.
6. Policies for each model (admins only).
7. **Tests (Pest):** programme create with image upload (fake storage), settings update clears cache and appears on the public footer, viewing a message marks it read, cannot delete self/last admin.

## Done when
- Every admin section works end-to-end and changes show on the public site immediately.
- `php artisan test`, `npm run build` and `npm run build:ssr` pass.
- Report + commit `feat(phase-08): admin resources`.
