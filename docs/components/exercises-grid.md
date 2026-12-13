# Exercises Grid Component (`ExercisesGrid.astro`)

- **Source File**: `src/components/ExercisesGrid.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: `#exercises` (linked from `Nav.astro` and `src/pages/support/index.astro`)

---

## Exact Visible Content

- **Eyebrow** (uppercase): `Supported Exercises`
- **Section Heading (`<h2>`)**: `Six bodyweight movements. Tailored form scoring for each.`
- **Exercise Cards (6, driven by `EXERCISES` in `src/data/site.ts`)**:
  1. `Upper body` — **Push-ups**: `Depth, elbow tuck & tempo`
  2. `Lower body` — **Squats**: `Depth, knee tracking & tempo`
  3. `Cardio` — **Jumping jacks**: `Overhead reach, stance & symmetry`
  4. `Core` — **Standing knee raises**: `Knee height, posture & control`
  5. `Core` — **Plank shoulder taps**: `Full reach, hip stability & tempo`
  6. `Legs` — **Lunges**: `Depth, torso posture & tempo`

---

## Layout & Responsive Behavior

- Uses `.section-pad`, `.section-eyebrow`, `.section-title`, `.exercises-grid`, `.card-surface`, and `.exercise-card-category` from `src/styles/global.css`.
- Desktop: 3 columns × 2 rows (`grid-template-columns: repeat(3, 1fr); gap: 20px`).
- **`<= 900px`**: `.exercises-grid` collapses to `1fr`, `gap: 16px`.
- **`<= 640px`**: `.section-pad` becomes `padding: 72px 20px 0`; `.section-title` shrinks from `40px` to `32px`.

---

## Consistency Rules & Invariants

- Keep `id="exercises"` on `<section>` for `Nav.astro` and `support/index.astro`.
- Exercise titles and metric labels must stay synchronized with `EXERCISES` in `src/data/site.ts` and the mobile app.
