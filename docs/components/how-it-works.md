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
     - Body: `About four feet away at floor level, whole body in frame. A countdown gives you time to get in position.`
  3. **Step `03`**
     - Title: `Automatic rep counting`
     - Body: `Reps count themselves via camera. Audio cues keep you honest without looking at the screen. Stop when you're done.`

---

## Layout & Responsive Behavior

- **Section Wrapper (`#how.section-pad`)**: `max-width: 1120px`, `margin: 0 auto`, `padding: 112px 32px 0`.
- **Grid (`.how-grid`)**: `margin-top: 42px; display: grid; grid-template-columns: repeat(3,1fr); gap: 20px`.
- **Card Styling**: `background: rgba(255,255,255,.045)`, `border: 1px solid rgba(255,255,255,.06)`, `border-radius: 22px`, `padding: 28px 26px 30px`.
- **Number Badge (`01`–`03`)**: `34x34px`, `border-radius: 10px`, `#AAEC58` background, `#0B0E11` text, `15px` `Space Grotesk` bold.
- **Breakpoints (`Layout.astro`)**:
  - `<= 900px`: `.how-grid` collapses to `1fr`, `gap: 16px`.
  - `<= 640px`: `.section-pad` becomes `padding: 72px 20px 0`; `.section-title` shrinks from `40px` to `32px`.

---

## Consistency Rules & Invariants

- Preserve `id="how"` on the `<section>` element because both `Nav.astro` (`#how`) and `src/pages/support/index.astro` (`/#how`) link directly to it.
- Supported movement scope ("multiple bodyweight movements — including push-ups, squats, and more — with new variations added regularly") and setup distance ("About four feet away at floor level, whole body in frame") must stay aligned with the corresponding FAQ answers in `Faq.astro` and `src/pages/support/index.astro`.
