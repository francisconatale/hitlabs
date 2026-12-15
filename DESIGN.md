# Design System

## Tokens (`app/globals.css`)
- **Semantic colors**: `--background`, `--foreground`, `--card`, `--muted`, `--primary`, `--border`, `--ring`.
- **Interaction & touch**: `--touch-target` (`44px`), `--press-duration` (`150ms`), `--press-scale` (`0.96`), `--tap-surface`, `--hover-surface`, `--focus-ring-color`.

## Shared Utilities
- `surface-card`: Card surface (`bg-card`, `border-border`, `rounded-xl`).
- `tap-surface` / `hover-surface`: Touch-first active feedback paired with `md:hover-surface`.
- `tap-press`: Spring scale press feedback on buttons/icon triggers.
- `focus-ring`: Consistent keyboard focus ring.
- `touch-target`: Minimum `44px x 44px` hit area.

## Rules
- Never hardcode hex colors or `bg-white`/`text-black` in feature components; use semantic tokens.
- Gate hover effects behind `md:` and pair interactive elements with `tap-surface` or `tap-press` + `focus-ring`.
- Prefer standard Tailwind scale classes over arbitrary `text-[...]` or `max-w-[...]` values.
