# Phase 10 — Tests & deployment readiness

Read `CLAUDE.md` and `docs/05-deployment.md`.

## Goal
Confidence before launch and a repeatable deploy.

## Tasks
1. Pest feature tests: every public route returns 200 (and SSR-friendly meta present in the Inertia response props); unpublished story returns 404; sitemap lists published stories only; contact flow (already exists — keep green); admin access rules.
2. `php artisan test` and `npm run build && npm run build:ssr` must pass.
3. Add `deploy.sh` implementing the steps in `docs/05-deployment.md` (idempotent, `set -e`).
4. Add `docs/supervisor/` with the SSR and queue worker configs from the deployment doc, filled with this app's paths.
5. Add a short `HANDOVER.md` for the client: how to log in, publish a story, edit a programme, update contact details, read messages (plain language, with the admin URLs).
6. Final review against `docs/OPEN-QUESTIONS.md`: list which placeholders are still in place.

## Done when
- All tests pass, builds pass, deploy script and handover doc exist.
- Report (include the remaining open questions) + commit `chore(phase-10): tests and deployment readiness`.
