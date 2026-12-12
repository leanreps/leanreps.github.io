# Navigation Component (`Nav.astro`)

- **Source File**: `src/components/Nav.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: None (top sticky navigation bar)

---

## Exact Visible Content

- **Brand Link** (`href="/"`, `aria-label="LeanReps Home"`):
  - Brand SVG icon (`28x28`)
  - Wordmark text: `LeanReps` (`Lean` bold + `Reps` regular at `0.75` opacity, `20px`)
- **Navigation Links** (`.nav-links`, in left-to-right order):
  1. `How it works` -> `#how`
  2. `Rep scoring` -> `#rep-scoring`
  3. `Streak` -> `#streak`
  4. `Your Data` -> `#your-data`
  5. `FAQ` -> `#faq`
- **Primary CTA Button Link**:
  - `Get the app` -> `#cta`

---

## Layout & Visual Specification

- **Container**: Sticky `<nav>` (`position: sticky; top: 0; z-index: 20`) with translucent dark background (`rgba(11,14,17,.85)`), `backdrop-filter: blur(14px)`, and `1px solid rgba(255,255,255,.07)` bottom border.
- **Inner Wrapper (`.nav-inner`)**: `max-width: 1120px`, centered, `padding: 16px 32px`, `display: flex; align-items: center; justify-content: space-between`.
- **Nav Links Row (`.nav-links`)**: `gap: 28px`, text links at `13.5px`, weight `500`, color `rgba(242,244,245,.65)`.
- **CTA Button Styling**: `padding: 10px 18px; border-radius: 12px; background: #AAEC58; color: #0B0E11; font-size: 13.5px; font-weight: 700`.

---

## Responsive Behavior (`Layout.astro`)

- **`<= 640px`**:
  - `.nav-inner` padding tightens to `14px 20px`.
  - `.nav-links` is hidden (`display: none`), leaving only the `LeanReps` brand link visible.

---

## Consistency Rules & Notes

- Every `#anchor` in `.nav-links` must match an existing section `id` on `src/pages/index.astro` (`#how`, `#rep-scoring`, `#streak`, `#your-data`, `#faq`, `#cta`).
- **Subpage Note**: `src/pages/support/index.astro` and `src/pages/privacypolicy/index.astro` do **not** import `Nav.astro`; they render their own inline sticky `<nav>` with the `LeanReps` brand link and a single `← Back to Home` (`href="/"`) link.
