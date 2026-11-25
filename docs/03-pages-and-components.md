# 03 — Pages and components

Each page below lists its design-reference file. Open **only** the file(s) for the page you're building.

## Image mapping (`/_blob/<id>` in design files → real files)

Copy `assets/images/*` and `assets/brand/*` into `public/images/` in phase 00.

| Blob id in design file | File |
|---|---|
| `3a96c78d714cfd2ec88ad8ad7bebdf33` | `brand/logo.png` (dark logo, for light backgrounds) |
| `1f4ca4fb060da4de3c0a159c2f9e8094` | `brand/logo-light.png` (cream logo, for the teal footer) |
| `a29b29423428ffe75f16c37b508d0ab2` | `images/hero-woman.jpg` (hero pills) |
| `0660b8257d9e24fd649b05c29f008acf` | `images/focus-mothers.jpg` |
| `df8fed70d1b4733dadb87322f96ed6cb` | `images/focus-partners.jpg` |
| `73d1a8d63661f84690362655710f2e57` | `images/focus-families.jpg` |
| `8d3efa79b451cab3e7a0410b9cd4a43c` | `images/focus-community.jpg` |
| `e1bb044bce1e77578eff28603824f4ef` | `images/collage-portrait-bw.jpg` |
| `f4c278b5e9aed4db0517431501d76778` | `images/collage-selfie.jpg` |
| `3868a7c900642d0d71b4e3ed9bdb4dd8` | `images/collage-women-group.jpg` |

Images that the admin uploads (programme photos) go to `storage/app/public` (public disk, via the admin upload form) and are served from `/storage`.

## Shared components

### `Nav` — `design-reference/Nav.dc.html`
Logo (60px tall) left · links centre: Home, About, Our Focus, Programmes, Stories · green pill "Contact us" right. Active link: teal, 600 weight, 2px green underline (`aria-current="page"`). Idle: `teal-muted`, 500. Wraps on small screens — on phones, collapse links into an accessible menu button (disclosure, `aria-expanded`). Transparent background (sits on the page header/hero).

### `PageHeader` — `design-reference/PageHeader.dc.html`
Used by Our focus, Programmes, Stories, Contact. Ivory background, Nav on top, then a **centred** title (Newsreader 80px) and an optional intro paragraph (19px, `teal-muted`, max 660px). Padding `88px 24px 120px`. Props: `title`, `intro?`, `active`.

### `Footer` — `design-reference/Footer.dc.html`
Two parts:
1. **CTA band** (green `#4A7262`, `showCta` prop, hidden on Contact): centred Newsreader 60px heading "Together, we can help everyone find their wings again.", then two contact items (white circle icon + small label "Contact us:" / "Call us anytime:" + value). Decorative doodles: blush hand-drawn circle at left, sand looped arrow at top-right. Padding `128px 24px 136px`.
2. **Teal footer** (`#064054`): light logo (84px) + italic tagline "Rooted in strength. Rising in grace." + one-line description + light "Contact us" button · columns **Contact** (location, phone, email with icons), **Explore** (About us, Our focus, Programmes, Stories), **Focus** (see OPEN-QUESTIONS) · bottom row: © year + Instagram/Facebook circle icon links. Text `mint`, headings white.

Contact details come from the `settings` table (phase 07); seed with the values in `content/site-content.md`.

### `CurvedBand` — see About/Focus files
Full-width `sage-light` section. **Top edge dips down in the middle** (ivory SVG overlay at top: `M0 0 H1440 C1080 90 360 90 0 0 Z`, height 90px). **Bottom edge arches up in the middle** (ivory SVG at bottom: `M0 48 Q720 -48 1440 48 Z`, height 48px). Both SVGs `preserveAspectRatio="none"`, width 100%. Padding `160px 24px 170px`. Children: a heading row (h2 left, paragraph right) and a card row.

### `curveClip()` helper
Used by Our focus cards so their **tops follow the band's curve** (outer cards taller). See the `curve()` function in `Focus.dc.html`'s script block: builds a `clip-path: polygon(...)` from the card's index, count, gap, height and curve depth. Bottom stays straight; rounded bottom comes from `border-radius`. On screens where cards stack (single column), disable the clip (plain cards).

## Pages

### Home — `design-reference/Main.dc.html`
1. **Hero** (ivory, `overflow:hidden`): faint sage-tint map of Africa (SVG path in file) with a green pin on Ghana; decorative dots (honey, sage, dusty-blue) and a sage half-pill on the right edge. Left: h1 "Every *individual* deserves to be heard." (accent word italic green + small 4-point sparkle), lead paragraph, buttons "Talk to us" (primary) and "About us" (outline). Right: the hero photo cut into **4 rotated pill slices** using four `clipPath`s (`objectBoundingBox`, `rotate(-48 0.5 0.5)`), one `<img>` per slice, stacked; slices animate in on load (see design system → motion).
2. **Our focus**: 4 cards (rounded top, full round bottom), each with white icon circle, Newsreader title, white arrow circle; photo fills the lower card with a soft top mask fade (`mask-image` gradient, starts 120px down). Drop-in animation on scroll. Links to Our focus / Programmes.
3. **Mission**: left a 2-col collage (tall B&W portrait + two stacked photos, pop-in animation); right h2 "Everyone deserves compassion, dignity and support.", mission paragraph, outline "About us" button.
4. **Our stories** preview: h2 + "View all" link; 3 text cards (tinted backgrounds, quote mark, title, excerpt, "Read her story →"). **No photos** (privacy). Pull the latest 3 published stories from the DB.
5. Footer with CTA band.

### About us — `design-reference/About.dc.html`
Own centred header (not PageHeader) with title "About *Unclipped Wings*" (italic green accent) + intro. Then **CurvedBand**: "Who we are" + paragraph; three cards — Our mission (white), Our vision (deep teal, white text), Our approach (white) — each with title + ↗ arrow, text, and a photo tucked into the bottom-right (`border-top-left-radius: 24px`). These three cards are **plain rounded rectangles (28px), no curve clip**. Then "Our values": heading left, paragraph + dark "Talk to us" button right; tile grid = B&W portrait tile + 6 value tiles (icon chip, title, text, varied tints) + green "You are not alone — Reach out to us" tile with 3 overlapping round photos. Then a centred closing quote. Footer.

### Our focus — `design-reference/Focus.dc.html`
PageHeader with intro. Intro paragraph + photo (2 columns). **CurvedBand** "Where we focus" with the 4 focus-area cards using `curveClip()` (tops follow the curve, `0 0 220px 220px` bottoms). Centred closing statement. Emergency notice box (white, sand border, info icon) — number from settings. Footer.

### Our programmes — `design-reference/Programs.dc.html`
PageHeader. Centred intro. **3 programme cards** (`ProgrammeCard`): square-ish (aspect 1/1.08), photo fills, white bottom panel with rounded top-left and a small concave notch at top-right (`::before` with radial-gradient), showing the title; on hover/focus the panel slides up to reveal the description and the photo scales 1.05. `@media (hover:none)` shows the description permanently. Cards are focusable (`tabindex=0`). Then a sage-light "Our activities" panel with 2 activity items + italic closing line. Footer.

### Our stories — `design-reference/Stories.dc.html`
PageHeader. Each story is a large tinted card: left column (quote mark, title, italic "Shared with permission. Name withheld to protect privacy."), right column (body paragraphs). Cards alternate tints (blush, sage-pale, sand, blue-tint). Each card has an `id` = slug so "Read her story" links can jump to it. **Also add a single story page** `/stories/{slug}` (same visual language, one story, "← All stories" link) for sharing and SEO.

### Contact — `design-reference/Contact.dc.html`
PageHeader. One white panel (radius 32px, padding 72/80px), two columns: left "Need more information? Get in touch with us" + phone/email/address rows (tinted icon circle, bold label, value); right "Send a message" form: first name + last name (row), email or phone, message textarea, green "Send message →" button. Labels are visually hidden (`sr-only`) with placeholders. Footer **without** CTA band.
