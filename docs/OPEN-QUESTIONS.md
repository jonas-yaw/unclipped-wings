# Open questions (awaiting the client)

Build with the placeholder noted; these are all editable later (settings or seeders).

1. **Home focus cards & footer "Focus" column** — design currently says *Mothers, Partners, Families, Community*. The client's document is broader ("regardless of gender, age or background"). Alternative: use the four focus areas from the Our focus page (*Mental and emotional wellbeing · Families and support networks · Addressing social isolation · Confidence, resilience and purpose*). **Default for the build: keep the design labels; make them come from `config/site.php` so they're a one-line change.**
2. **Emergency number** for the notice on Our focus — placeholder empty; hide the notice when the setting is empty.
3. **Full address** — currently "Accra, Ghana". Confirm or keep general for privacy.
4. **Social links** — real Instagram/Facebook URLs.
5. **Domain** — `unclippedwingsfoundation.org` (GoDaddy). The contact email `info@unclippedwings.com` is on a different domain and the new domain has no mailbox (no MX records) — confirm the real address.
6. **Team section** on About — not built (no photos/names supplied). Add later if provided.
7. **Photo consent** — confirm the organisation has permission for every identifiable person in the photos used.
8. **Story review** — health-related story content should be reviewed by the client before launch (per scope).
9. **Error page wording** — the 404 page uses the placeholder heading “Page not found”; the 500 page reuses the approved contact-form error message. Confirm or supply wording (`config/site.php` → `errors`).
