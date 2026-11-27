# Design reference

Approved design exported from the design canvas, one file per page/component.

| File | Page / component |
|---|---|
| `Main.dc.html` | Home |
| `About.dc.html` | About us |
| `Focus.dc.html` | Our focus |
| `Programs.dc.html` | Our programmes |
| `Stories.dc.html` | Our stories |
| `Contact.dc.html` | Contact |
| `Nav.dc.html` | Navigation (shared) |
| `PageHeader.dc.html` | Centred page header (shared) |
| `Footer.dc.html` | CTA band + teal footer (shared) |

These are **reference markup**, not production code:

- `{{ }}` holes, `<sc-for>`, `<sc-if>` and `<dc-import>` are the canvas's template syntax. The React pages use maps, conditionals and components instead.
- The `<script type="text/x-dc">` block at the bottom holds the sample data and small bits of logic (animations, curve clip-paths). The live site takes its data from the database and `config/site.php`.
- Inline `style="…"` values are the exact spacing and colour spec, translated to Tailwind classes with the design tokens.
- Image `src="/_blob/<id>"` values map to real files; see the table in `docs/03-pages-and-components.md`.
- `Nav`, `PageHeader` and `Footer` are shared components imported by the pages.

Note: the Home focus cards in `Main.dc.html` still say Mothers / Partners / Families / Community — see `docs/OPEN-QUESTIONS.md` #1.
