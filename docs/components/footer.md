# Footer Component (`Footer.astro`)

- **Source File**: `src/components/Footer.astro`
- **Used On**: All pages (`src/pages/index.astro`, `src/pages/support/index.astro`, `src/pages/privacypolicy/index.astro`)
- **Section Anchor**: None (`<footer>` landmark at bottom of page)

---

## Component Props

| Prop | Type | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `active` | `'privacy' \| 'support'` | `undefined` | Highlights the active subpage link in `#AAEC58` |
| `showHomeLink` | `boolean` | `false` | Prepends `Home` (`href="/"`) to the page link group on subpages |
| `compact` | `boolean` | `false` | Uses subpage spacing (`padding: 48px 32px`, no top margin, `width: 100%`) and `14px` wordmark |

---

## Exact Visible Content

- **Left Side (Brand & Copyright)**:
  - Brand SVG icon (`22x22`)
  - Wordmark text: `LeanReps` (`Lean` bold + `Reps` regular at `0.75` opacity, `15px` default / `14px` when `compact`)
  - Copyright text: `© {year} LeanReps. All rights reserved`
    - `{year}` is dynamically computed in frontmatter via `new Date().getFullYear()` (e.g., `© 2026 LeanReps. All rights reserved`).
- **Right Side (Page Links & Social Channels)**:
  - **Page Navigation Links**:
    1. `Home` -> `/` *(only when `showHomeLink` is `true`)*
    2. `Privacy` -> `/privacypolicy/` *(highlighted `#AAEC58` when `active === 'privacy'`)*
    3. `Support` -> `/support/` *(highlighted `#AAEC58` when `active === 'support'`)*
  - **Social Media Links** (`target="_blank" rel="noopener noreferrer me"`):
    1. `@Lean_Reps` (`aria-label="LeanReps on X"`) -> `https://x.com/Lean_Reps`
    2. `YouTube` (`aria-label="LeanReps on YouTube"`) -> `https://www.youtube.com/@Lean_Reps`

---

## Links & Styling

- **Internal Links** (all include trailing slashes per `astro.config.mjs`):
  - `Home`: `/` *(subpages only)*
  - `Privacy`: `/privacypolicy/`
  - `Support`: `/support/`
- **External Social Links**:
  - `@Lean_Reps`: `https://x.com/Lean_Reps` (`target="_blank" rel="noopener noreferrer me"`, `15x15` X mark SVG + `@Lean_Reps` label)
  - `YouTube`: `https://www.youtube.com/@Lean_Reps` (`target="_blank" rel="noopener noreferrer me"`, `15x15` YouTube mark SVG + `YouTube` label)
- **Container (`<footer>`)**:
  - Default (`/`): `max-width: 1120px`, `margin: 56px auto 0`, `padding: 56px 32px 48px`, `border-top: 1px solid rgba(255,255,255,.07)`.
  - Compact (`compact={true}` on subpages): `max-width: 1120px`, `margin: 0 auto`, `padding: 48px 32px`, `border-top: 1px solid rgba(255,255,255,.07)`, `width: 100%`.
- **Inner Row (`.footer-inner`)**: `display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px`.
- **Colors & Typography**:
  - Copyright (`.footer-copy`): `12.5px`, weight `400`, color `rgba(139,153,176,.65)`.
  - Right links container (`.footer-links`): `display: flex; align-items: center; flex-wrap: wrap; gap: 24px`.
  - Page & social links (`.footer-link`): `13px`, weight `500`, color `#8b99b0`, hover `#AAEC58`.

---

## Responsive Behavior (`Layout.astro`)

- **`<= 640px`**:
  - `.footer-inner` stacks vertically (`flex-direction: column`), `gap: 20px`, `text-align: center`, and updates padding to `40px 20px 36px`.
  - `.footer-links` centers wrapped link groups (`justify-content: center`).

---

## Consistency Rules & Invariants

- All internal route hrefs must retain trailing slashes (`/`, `/privacypolicy/`, `/support/`).
- External social links must match `Organization.sameAs` in `src/pages/index.astro` (`https://x.com/Lean_Reps`, `https://www.youtube.com/@Lean_Reps`) and include `rel="noopener noreferrer me"`.
