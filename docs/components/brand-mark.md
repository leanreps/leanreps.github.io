# Brand Mark Component (`BrandMark.astro`)

- **Source File**: `src/components/BrandMark.astro`
- **Used On**: `Nav.astro`, `Footer.astro`

---

## Component Props

| Prop | Type | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `size` | `number` | `28` | Width and height of the SVG brand icon in pixels |
| `wordmarkSize` | `string` | `'20px'` | Font size for the `LeanReps` wordmark |
| `compactWordmark` | `boolean` | `false` | Applies tighter `-0.01em` letter-spacing (`brand-wordmark--compact`) |

---

## Exact Visible Content & Styling

- **SVG Icon**: `viewBox="0 0 200 200"`, `fill="none"`, `aria-hidden="true"`, `#AAEC58` chevrons and bottom bar.
- **Wordmark**: Continuous inline text node `Lean<span class="brand-wordmark-light">Reps</span>` (`#F2F4F5` color, `700` weight on `Lean`, `400` weight and `0.75` opacity on `Reps`).
