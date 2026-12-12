# Footer Component (`Footer.astro`)

- **Source File**: `src/components/Footer.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: None (`<footer>` landmark at bottom of page)

---

## Exact Visible Content

- **Left Side (Brand & Copyright)**:
  - Brand SVG icon (`22x22`)
  - Wordmark text: `LeanReps` (`Lean` bold + `Reps` regular at `0.75` opacity, `15px`)
  - Copyright text: `© {year} LeanReps. All rights reserved`
    - `{year}` is dynamically computed in frontmatter via `new Date().getFullYear()` (e.g., `© 2026 LeanReps. All rights reserved`).
- **Right Side (Footer Navigation Links)**:
  1. `Privacy` -> `/privacypolicy/`
  2. `Support` -> `/support/`

---

## Links & Styling

- **Internal Links** (both include trailing slashes per `astro.config.mjs`):
  - `Privacy`: `/privacypolicy/`
  - `Support`: `/support/`
- **Container (`<footer>`)**: `max-width: 1120px`, `margin: 56px auto 0`, `padding: 56px 32px 48px`, `border-top: 1px solid rgba(255,255,255,.07)`.
- **Inner Row (`.footer-inner`)**: `display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px`.
- **Colors & Typography**:
  - Copyright (`.footer-copy`): `12.5px`, weight `400`, color `rgba(139,153,176,.65)`.
  - Links container: `gap: 26px`, `13px`, weight `500`, color `#8b99b0`.

---

## Responsive Behavior (`Layout.astro`)

- **`<= 640px`**:
  - `.footer-inner` stacks vertically (`flex-direction: column`), `gap: 20px`, `text-align: center`, and updates padding to `40px 20px 36px`.

---

## Consistency Rules & Subpage Variant Note

- All internal route hrefs must retain trailing slashes (`/privacypolicy/`, `/support/`).
- **Subpage Footer Divergence**: `src/pages/support/index.astro` and `src/pages/privacypolicy/index.astro` currently render **inline** `<footer>` blocks instead of importing `Footer.astro`. Those inline footers differ from `Footer.astro` in four ways:
  1. Copyright text is hardcoded to `© 2026 LeanReps. All rights reserved` rather than `{year}`.
  2. Wordmark font size is `14px` (vs `15px` here).
  3. Three links are shown (`Home` -> `/`, `Privacy` -> `/privacypolicy/`, `Support` -> `/support/`) instead of two (`Privacy`, `Support`).
  4. The current page's footer link is highlighted in `#AAEC58`.
