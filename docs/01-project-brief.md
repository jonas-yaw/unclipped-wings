# 01 — Project brief

## Client

**Unclipped Wings** — an inclusive advocacy and community support initiative based in Accra, Ghana. Supports individuals navigating postpartum transitions, emotional challenges, family difficulties, isolation and other significant life circumstances — regardless of gender, age or background.

Tagline (from logo): *Rooted in strength. Rising in grace.*

## Goal

A trustworthy, calm, modern website that explains the organisation's mission, shows its programmes and stories, and gives people a clear way to get in touch. Plus a simple admin so the client can manage stories, programmes, activities, contact details and read contact messages without a developer.

## Audience

1. People who need support (and their families) — must feel safe, calm, not clinical.
2. Partners, donors and community members — need credibility and clarity.

## Pages

Home · About us · Our focus · Our programmes · Our stories (+ single story page) · Contact

## In scope

- Responsive public website (desktop, tablet, phone) matching the approved design.
- Subtle animations: hero pill slices, focus cards dropping in, collage pop-in, programme card slide-up on hover.
- Contact form that stores messages and emails the organisation.
- Admin at `/admin` (custom Inertia + React, same Laravel app): stories, programmes, activities, site settings, contact messages, admin users.
- Basic SEO: titles, descriptions, Open Graph/WhatsApp previews, sitemap, robots.
- SSL, production build, deployment guide.

## Out of scope (do not build)

- Online donations, payments, donor databases.
- Volunteer/member registration, newsletters, live chat, WhatsApp integration, CRM.
- Clinical screening, counselling booking, medical records or collecting health histories.
- Blog comments, multi-language.

## Tone

Gentle, dignified, hopeful. Short sentences. No hype. No invented numbers.

## Success criteria

- Lighthouse ≥ 90 for Performance, Accessibility, Best Practices, SEO on the Home page (mobile).
- Link previews show the correct title, description and image on WhatsApp/Facebook (SSR).
- Client can publish a story from the admin in under two minutes.
