# Sangre Pura Design System

## 1. Visual Anchor & Narrative

The entire site derives its grammar from the **Navbar** and **Hero**.

- **Core idea**: *Character without noise.* Calm editorial paper warmed by analog print atmosphere, with punctual crimson conviction.
- **Spatial metaphor (page arc)**:
  1. **Opening (`Navbar` + `Hero`)** — Atmospheric dithered print clouds (`hero-clouds.jpg`) dissolve from the top edge into solid **Hueso** ground. The brand mark and primary pill anchor the eye; typography breathes.
  2. **Narrative (`StudioIntro`)** — Solid Hueso canvas, zero clutter and no separator hairlines. A single statement with a red highlight and CTA flows into alternating left/right split project cards (Zoka, Bien Hecho, Kioskito) with bottom-anchored mobile mockups as proof.
  3. **FAQ (`FaqSection`)** — Always-open sticky split on Hueso: quiet heading and WhatsApp link stay anchored while numbered hairline Q&A rows scroll cleanly beside them, zero badges or accordions.
  4. **Closing (`SiteFooter`)** — The dithered clouds return full-bleed behind the closing headline and WhatsApp pill, dissolving into Hueso above a quiet meta row. A floating Rojo sangre button scrolls back to the top.

Every section must feel printed on the same sheet of paper—never like a collage of unrelated SaaS blocks.

---

## 2. The 80/20 Principle

- **80% Structure (Calm)** — Solid Hueso (`#E8E0D2`) canvas, Negro carbón (`#0C0C0C`) ink, Cemento (`#77736E` / `#595651`) metadata, generous negative space, single-pixel `border` hairlines, open grids.
- **20% Signature (Identity)** — Custom stacked wordmark in Rojo sangre (`#BF092F`), dithered atmospheric horizon photography (`hero-clouds.jpg`) at the top and bottom of the page, primary pill actions, and crisp display headlines.

---

## 3. Tokens (`app/globals.css`)

### Brand & Semantic Palette
| Role | Light | Dark | Token |
|------|-------|------|-------|
| Canvas (80% base) | Hueso `#E8E0D2` | Negro carbón `#0C0C0C` | `--background` |
| Ink / Authority | Negro carbón `#0C0C0C` | Hueso `#E8E0D2` | `--foreground` |
| Subtle surface | `#DFD6C5` | `#161513` | `--card`, `--muted` |
| Hairline divider | `#C8C0B2` | `#2B2926` | `--border` |
| Secondary neutral | Cemento `#77736E` | Cemento `#77736E` | `--secondary` |
| AA body/caption ink | `#595651` | `#9A958E` | `--muted-foreground` |
| Signature accent (punctual) | Rojo sangre `#BF092F` | Rojo sangre `#BF092F` | `--primary`, `--ring`, `--destructive` |

### Interaction & Touch Tokens
- `--touch-target`: `44px` minimum hit area on interactive elements.
- `--control-height`: `48px` for form controls.
- `--press-duration`: `150ms`.
- `--press-scale`: `0.96` with `--ease-spring: cubic-bezier(0.2, 0.8, 0.2, 1)`.
- `--tap-surface`, `--hover-surface`, `--focus-ring-color`: derived via `color-mix()` from `--foreground` and `--ring`.

---

## 4. Typography

Only three Google Fonts are loaded in `app/layout.tsx` (JetBrains Mono was removed):

| Role | Font | Token | Weight & Rhythm |
|------|------|-------|-----------------|
| Display & Headings | Plus Jakarta Sans | `font-display` | `font-medium` (500) only. Tight negative tracking. |
| Body & UI | Instrument Sans | `font-sans` | `font-normal` (400) for prose, `font-medium` (500) for links/controls. |
| Editorial accent | Instrument Serif | `font-serif` | `font-normal` (400), reserved for special display moments. |

### Strict Type Hierarchy
- **Hero `h1`**: `text-5xl sm:text-7xl md:text-8xl leading-[0.85] tracking-tighter font-medium` (the only element at this scale).
- **Section `h2`**: `text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-[-0.03em] font-medium`.
- **Index / Row Title `h3`**: `text-2xl sm:text-3xl md:text-4xl leading-[1.08] tracking-[-0.025em] font-medium` (never competes with Hero `h1`).
- **Editorial Prose**: `text-lg sm:text-xl leading-relaxed`.
- **Body / Controls**: `text-sm sm:text-base` (inputs always `>= 16px` / `text-base`+ to prevent iOS Safari zoom).
- **Metadata / Eyebrow**: `.eyebrow` (`font-sans text-xs uppercase tracking-[0.2em] text-primary`).

> **Note**: `pura_sangre_decisiones_identidad.md` originally explored Bricolage Grotesque Bold; this system intentionally locks **Plus Jakarta Sans `font-medium`** to match the approved Hero and Navbar.

---

## 5. Shared Primitives (`app/globals.css`)

- `btn-primary-pill` — Primary conversion action: rounded-full solid Rojo sangre pill, `44px` min height, spring press, keyboard focus ring.
- `link-editorial` — Secondary action & navigation link: bare text with `underline-offset-4`, subtle foreground decoration shifting to Rojo sangre on desktop hover.
- `chip-editorial` — Toggleable pill selector for contact filters: neutral hairline outline when idle, solid Rojo sangre fill when `data-active="true"`.
- `eyebrow` — Uppercase sans label used sparingly (avoid generic badges above sections).
- `surface-card` / `surface-section` — Shared surface primitives when a container is genuinely required (use sparingly; prefer open hairline layouts).
- `tap-surface` / `hover-surface` / `tap-press` / `focus-ring` / `touch-target` — Touch-first interaction parity.

---

## 6. Atmospheric & Surface Rules

- **Allowed**: `hero-clouds.jpg` dithered print horizon fading smoothly into `bg-background` at the **top** (Hero) and full-bleed in the closing `SiteFooter`.
- **Forbidden**:
  - Giant CSS `blur-3xl` gradient blobs or neon SaaS glows.
  - Harsh highlighter `<mark>` blocks over body paragraphs.
  - Unnecessary card boxes (`surface-card`) wrapping short lists that read cleaner with `border-t`/`border-b` hairlines.
  - Glassmorphism as a default surface (reserved strictly for the scrolled fixed `Navbar`).

---

## 7. Voice & Motion

- **Voice**: Direct, grounded Rioplatense Spanish (voseo), short sentences, concrete verbs. Say *"Contanos tu problema"* instead of corporate jargon.
- **Motion**: Subtle fade-and-rise reveals (`FadeIn`), `150ms` spring press feedback (`tap-press`), zero distracting loops or parallax gimmicks.

---

## 8. Regression Guards (`tests/design-system-guard.test.mjs`)

Run `npm test` after UI changes. The automated guard fails on:
- Missing required tokens or utilities in `app/globals.css`.
- Hardcoded Tailwind palette colors, hex utilities, or `bg-white`/`text-black`.
- Arbitrary `shadow-[...]` or ad-hoc `active:scale-*`.
- Decorative `blur-3xl` mesh blobs in feature components.
- Verbose `font-[family-name:var(--font-display)]` instead of `font-display`.
- Raw `<select>` controls outside `components/ui`.
