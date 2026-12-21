# Design System

## Tokens (`app/globals.css`)
- **Brand palette**:
  - Negro carbón `#0C0C0C` (base: `--foreground` in light, `--background` in dark)
  - Hueso `#E8E0D2` (base: `--background` in light, `--foreground` in dark)
  - Cemento `#77736E` (secondary: `--secondary`, with `#595651` light / `#9A958E` dark `--muted-foreground` for AA contrast)
  - Rojo sangre `#BF092F` (punctual accent: `--primary`, `--ring`, `--destructive`)
- **Semantic colors**: `--background`, `--foreground`, `--card`, `--muted`, `--primary`, `--secondary`, `--border`, `--ring`.
- **Interaction & touch**: `--touch-target` (`44px`), `--press-duration` (`150ms`), `--press-scale` (`0.96`), `--tap-surface`, `--hover-surface`, `--focus-ring-color`.

## Shared Utilities
- `surface-card`: Card surface (`bg-card`, `border-border`, `rounded-xl`).
- `tap-surface` / `hover-surface`: Touch-first active feedback paired with `md:hover-surface`.
- `tap-press`: Spring scale press feedback on buttons/icon triggers.
- `focus-ring`: Consistent keyboard focus ring.
- `touch-target`: Minimum `44px x 44px` hit area.

## Typography
- **Display (`font-display` — Plus Jakarta Sans)**:
  - Weight: `font-medium` (500) across all headings (`h1`, `h2`, `h3`).
  - Tracking: `tracking-tighter` (`-0.05em`) on Hero `h1` (`leading-[0.85]`), `tracking-[-0.03em]` (`leading-[1.05]`) on sections.
  - Scale: `text-5xl sm:text-7xl md:text-8xl` (Hero `h1`), `text-3xl sm:text-4xl md:text-5xl` (Section `h2`), `text-4xl sm:text-6xl md:text-7xl` (Services/Contact display), `text-lg`–`text-xl` (Card `h3`).
- **Body & UI (`font-sans` — Instrument Sans)**:
  - Weight: `font-normal` (400) for body copy (`text-sm`–`text-lg`), `font-medium` (500) for navbar links and buttons (`text-xs`–`text-base`).
- **Labels & Technical (`font-mono` — JetBrains Mono)**:
  - Weight: `font-normal` (400), `text-xs uppercase tracking-[0.2em]` for eyebrows, indices (`01`–`05`), and metadata.

## Rules
- Never hardcode hex colors or `bg-white`/`text-black` in feature components; use semantic tokens.
- Gate hover effects behind `md:` and pair interactive elements with `tap-surface` or `tap-press` + `focus-ring`.
- Prefer standard Tailwind scale classes over arbitrary `text-[...]` or `max-w-[...]` values.
