# Phase 06 — Contact

Read `CLAUDE.md`, `docs/03-pages-and-components.md` (Contact), `docs/04-data-model.md` (contact_messages, settings), and `design-reference/Contact.dc.html`.

## Goal
Working contact page: validated form, saved message, email notification, spam protection, friendly feedback.

## Tasks
1. `/contact` GET → page; POST → `Site\ContactController@send`.
2. `ContactRequest` validation: first_name (required, max 80), last_name (nullable, max 80), contact (required, max 120; email *or* phone pattern), message (required, 10–3000 chars).
3. Spam protection: hidden honeypot field + minimum fill time (reject if submitted < 3s after render, via signed timestamp), `throttle:5,1` on the route.
4. Save to `contact_messages` (with `ip_hash`), then queue `NewContactMessage` mailable to `settings.notify_email` (fallback `settings.email`). Use `Mail::to()->queue()`; local `.env` can use `log` mailer.
5. Inertia `useForm` on the page: field errors under fields (with `aria-describedby`), disabled button while sending, success state replaces the form with the success message from `content/site-content.md`; error flash shows the error message.
6. Footer on this page: `showCta={false}`.
7. Feature test: valid submit stores a message and queues mail; honeypot rejects; validation errors returned.

## Done when
- Form works end-to-end locally (mail in `storage/logs`).
- `php artisan test` passes.
- Report + commit `feat(phase-06): contact page and form`.
