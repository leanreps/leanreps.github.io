# Navigation Component (`Nav.astro`)

- **Source File**: `src/components/Nav.astro`
- **Used On**: All pages (`src/pages/index.astro`, `src/pages/support/index.astro`, `src/pages/privacypolicy/index.astro`, `src/pages/android/index.astro`, `src/pages/404.astro`)
- **Section Anchor**: None (top sticky `<header class="site-header">` landmark)

---

## Component Props

| Prop | Type | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `variant` | `'home' \| 'subpage'` | `'home'` | Renders either homepage anchor links + `Get the app` CTA or the subpage `← Back to Home` link |

---

## Exact Visible Content

- **Brand Link** (`href="/"`, `aria-label="LeanReps Home"`): `<BrandMark size={28} wordmarkSize="20px" />`
- **`variant === 'home'` Navigation Links** (`.nav-links`, in left-to-right order):
  1. `How it works` -> `/#how`
  2. `Exercises` -> `/#exercises`
  3. `Rep scoring` -> `/#rep-scoring`
  4. `Streak` -> `/#streak`
  5. `Your Data` -> `/#your-data`
  6. `FAQ` -> `/#faq`
  7. Primary CTA (`.nav-cta`): `Get the app` -> `/#cta`
- **`variant === 'subpage'`**:
  - Single return link (`.nav-back`): `← Back to Home` -> `/`

---

## Layout & Responsive Behavior (`src/styles/global.css`)

- **Container**: Sticky `<header class="site-header">` wrapping `<nav class="nav-inner" aria-label="Main navigation">`.
- **`<= 780px`**: `.nav-link-item` text links hide (`display: none`) while `.nav-cta` (`Get the app`) remains visible next to the brand mark.
- **`<= 640px`**: `.nav-inner` padding tightens to `14px 20px`.

---

## Consistency Rules & Notes

- Every `/#<anchor>` in `.nav-links` must match an existing section `id` on `src/pages/index.astro` (`#how`, `#exercises`, `#rep-scoring`, `#streak`, `#your-data`, `#faq`, `#cta`).
