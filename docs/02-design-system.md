# 02 — Design system

Define these once as Tailwind v4 theme tokens (`@theme` in `resources/css/app.css`) and use the token names everywhere. Do not hard-code hex values in components except inside SVG fills where a token can't be used.

## Colour

| Token | Hex | Use |
|---|---|---|
| `ivory` | `#FAF7F2` | Page background |
| `white` | `#FFFFFF` | Cards, form panel |
| `teal` (deep) | `#064054` | Headings, body text, footer background, outline buttons |
| `teal-muted` | `#4E6670` | Secondary text (paragraphs, dates, idle nav links) |
| `green` | `#4A7262` | Primary buttons, links, icons, accents, CTA band |
| `sage` | `#8CA098` | Logo wing colour; decorative dots and shapes |
| `sage-tint` | `#CFDDD5` | Hero map fill (75% opacity), light buttons on teal |
| `sage-light` | `#E4ECE7` | Curved bands, soft panels, icon chips |
| `sage-pale` | `#DCE5DF` | Card tint |
| `blush` | `#E8D9D3` | Card tint |
| `sand` | `#E3D3BC` | Card tint, borders, doodles |
| `blue-tint` | `#D6E0E8` | Card tint |
| `honey` | `#C9A97A` | Decorative dots only (never text) |
| `blush-deep` | `#D9B8AE` | Decorative dot |
| `dusty-blue` | `#7C93A8` | Decorative dot only |
| `mint` | `#C5D6CF` | Text/links on the teal footer |
| `sage-on-dark` | `#A9C2B8` | Tagline + icons on the teal footer |
| `field-border` | `#7F8F96` | Form field borders (≥3:1 contrast) |

Contrast is verified: teal on ivory 10.5:1, teal-muted on ivory 5.7:1, white on green 5.4:1, mint on teal 7.4:1. Keep text in these pairings.

**Balance:** ~60% ivory/white, ~25–30% sage family, ~10–15% deep teal. Green is for things you click; teal is for reading and anchoring.

## Typography

| Role | Font | Weight | Size (desktop) | Line height | Notes |
|---|---|---|---|---|---|
| Display / page title | Newsreader | 400 | 80px (h1 hero 76px) | 1.04–1.06 | letter-spacing −0.02em; accent words *italic* in `green` |
| Section heading (h2) | Newsreader | 400 | 48–56px | 1.06–1.1 | −0.01em |
| Card title | Newsreader | 400 | 26–34px | 1.1–1.2 | |
| Lead paragraph | Poppins | 400 | 19–22px | 1.6–1.7 | |
| Body | Poppins | 400 | 16–18px | 1.7–1.75 | `teal-muted` for secondary |
| Labels / nav / buttons | Poppins | 500–600 | 15px | — | |
| Footer column headings | Poppins | 600 | 14px | — | uppercase, 0.08em tracking |

Scale headings down on phones (h1 ≈ 44–52px, h2 ≈ 34–38px) with `clamp()`.

Self-host: `@fontsource/newsreader` (400, 500, 400-italic) and `@fontsource/poppins` (400, 500, 600).

## Layout

- Content max width **1240px**, side padding **24px**.
- Section vertical rhythm: **120–140px** between sections on desktop, ~72–88px on phones.
- Grids use `repeat(auto-fit, minmax(…, 1fr))` so they wrap naturally.

## Radii

- Buttons: full pill (`9999px`), min height 50–52px.
- Cards: 28px. Large panels: 32–40px. Small chips/icons: full circle.
- Focus arch cards: `28px 28px 999px 999px` (Home) / curved-top + `0 0 220px 220px` (Our focus).

## Shadows

Mostly flat. Only use a soft shadow if needed for separation: `0 30px 70px -30px rgba(6,64,84,.35)`.

## Motion

- Easing: `cubic-bezier(.2,.8,.2,1)` for everything.
- Hero pills: 4 slices, each 1s, delays .15/.30/.45/.60s, alternating from bottom-left `translate(-70px,78px)` and top-right `translate(70px,-78px)`, fading in.
- Focus cards (Home): drop from `translateY(-40px)` + fade, 0.8s, staggered 0.12s, triggered when scrolled into view.
- Collage photos: scale 0.86 → 1 + fade, 0.9s, staggered 0.15s, on scroll into view.
- Programme cards: panel slides up 0.55s, description fades in, photo scales to 1.05.
- **Respect `prefers-reduced-motion`:** show everything in its final state with no animation.

## Buttons

- **Primary:** green bg, white text, pill.
- **Outline:** 1.5px teal border, teal text, pill.
- **Dark:** teal bg, white text (used on About "Talk to us").
- **Light on dark:** `sage-tint` bg, teal text (footer "Contact us").
- **Light on green band:** sand bg, teal text.

## Icons

Inline stroke SVGs (24px viewBox, 1.6–1.8 stroke, round caps/joins). The paths are in the design-reference files. No icon library needed. Never use emoji.
