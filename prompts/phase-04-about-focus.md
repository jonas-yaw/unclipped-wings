# Phase 04 — About us & Our focus

Read `CLAUDE.md`, `docs/03-pages-and-components.md` (CurvedBand, curveClip, About, Our focus), and design files `design-reference/About.dc.html` and `design-reference/Focus.dc.html`.

## Goal
Both pages matching their design files, sharing one `CurvedBand` component.

## Tasks
1. `curved-band.tsx` — the sage band with the top-dip SVG and bottom-arch SVG; props: `heading`, `text`, `children` (card row).
2. `lib/curve-clip.ts` — port the `curve()` function from `Focus.dc.html` (polygon from index, count, gap, height, topDepth, bottomDepth=0). Use it only when the row is multi-column (`matchMedia('(min-width: 900px)')`; SSR renders the clip for desktop, client removes it on small screens after mount).
3. About page (`/about`): own centred header with italic accent title; band with Mission / Vision (teal) / Approach cards — **plain 28px rounded rectangles**, photo tucked bottom-right; values section (heading row + tile grid: portrait tile, 6 value tiles with varied tints from the design, green "You are not alone" tile with 3 overlapping round photos linking to Contact); closing quote. All copy from `config/site.php`.
4. Our focus page (`/our-focus`): `PageHeader` with intro; lead paragraph + photo; band "Where we focus" with 4 cards using `curveClip` + `rounded-b-[220px]`; closing statement; emergency notice (hidden if `settings.emergency_number` empty).
5. Meta titles/descriptions for both.

## Done when
- Both pages match their design files at 1440px; band curves render; cards stack cleanly on phones (no clip).
- Report + commit `feat(phase-04): about and our focus pages`.
