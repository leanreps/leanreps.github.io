# How It Works Component (`HowItWorks.astro`)

- **Source File**: `src/components/HowItWorks.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: `#how` (linked from `Nav.astro` and `src/pages/support/index.astro` via `/#how`)

---

## Exact Visible Content

- **Eyebrow** (uppercase): `Hands-Free Workout Flow`
- **Section Heading (`<h2>`)**: `Prop your phone. Reps count automatically.`
- **3 Step Cards**:
  1. **Step `01`**
     - Title: `Pick your movement`
     - Body: `Choose from supported bodyweight movements and start right away — with new ones added regularly.`
  2. **Step `02`**
     - Title: `Set the phone down`
     - Body: `About four feet away at floor level, upright or landscape, whole body in frame. A countdown gives you time to get in position.`
  3. **Step `03`**
     - Title: `Automatic rep counting`
     - Body: `Reps count themselves via camera. Audio cues keep you honest without looking at the screen. Stop when you're done.`

---

## Layout & Responsive Behavior

- Uses `.section-pad`, `.section-eyebrow`, `.section-title`, `.how-grid`, and `.card-surface` from `src/styles/global.css`.
- **`<= 900px`**: `.how-grid` collapses to `1fr`, `gap: 16px`.
- **`<= 640px`**: `.section-pad` becomes `padding: 72px 20px 0`; `.section-title` shrinks from `40px` to `32px`.

---

## Consistency Rules & Invariants

- Preserve `id="how"` on the `<section>` element because both `Nav.astro` (`/#how`) and `src/pages/support/index.astro` (`/#how`) link directly to it.
- Setup instructions (`About four feet away at floor level, upright or landscape, whole body in frame`) must stay aligned with `src/data/faqs.ts` and `src/pages/support/index.astro`.
