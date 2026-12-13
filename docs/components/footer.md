# Footer Component (`Footer.astro`)

- **Source File**: `src/components/Footer.astro`
- **Used On**: All pages (`index.astro`, `support/index.astro`, `privacypolicy/index.astro`, `android/index.astro`, `404.astro`)
- **Section Anchor**: None (`<footer>` landmark at bottom of page)

---

## Component Props

| Prop | Type | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `active` | `'privacy' \| 'support' \| 'android'` | `undefined` | Highlights the active subpage link in `#AAEC58` |
| `showHomeLink` | `boolean` | `false` | Prepends `Home` (`href="/"`) to the page link group on subpages |
| `compact` | `boolean` | `false` | Uses subpage spacing (`.footer-root--compact`) and `14px` wordmark |

---

## Exact Visible Content

- **Left Side (Brand & Copyright)**:
  - `<BrandMark size={22} wordmarkSize={compact ? '14px' : '15px'} compactWordmark />`
  - Copyright text: `© {year} LeanReps. All rights reserved`
- **Right Side (Page Links & Social Channels)**:
  - **Page Navigation Links** (all trailing-slash routes):
    1. `Home` -> `/` *(only when `showHomeLink` is `true`)*
    2. `Android` -> `/android/` *(highlighted `#AAEC58` when `active === 'android'`)*
    3. `Privacy` -> `/privacypolicy/` *(highlighted `#AAEC58` when `active === 'privacy'`)*
    4. `Support` -> `/support/` *(highlighted `#AAEC58` when `active === 'support'`)*
  - **Social Media Links** (`SOCIAL_LINKS` from `src/data/site.ts`, `target="_blank" rel="noopener noreferrer me"`):
    1. `@Lean_Reps` -> `https://x.com/Lean_Reps`
    2. `YouTube` -> `https://www.youtube.com/@Lean_Reps`

---

## Consistency Rules & Invariants

- All internal route hrefs must retain trailing slashes (`/`, `/android/`, `/privacypolicy/`, `/support/`).
- External social links must match `Organization.sameAs` in `src/pages/index.astro` and include `rel="noopener noreferrer me"`.
