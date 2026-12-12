# Progress & Privacy Component (`ProgressPrivacy.astro`)

- **Source File**: `src/components/ProgressPrivacy.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: `#your-data` (linked from `Nav.astro`)

---

## Exact Visible Content

### Section Header
- **Eyebrow** (uppercase): `Progress & Data Security`
- **Section Heading (`<h2>`)**: `Track your workout progress. Keep 100% of your data private.`

### Left Card (Analytics & Personal Bests)
- **Card Title (`<h3>`)**: `Push-Up Analytics & Personal Bests`
- **Description**:
  > Reps per workout session, form breakdown averages, and personal records — all in one clean tab.
- **Decorative Bar Chart**: 7 vertical bars (heights: `48%`, `62%`, `44%`, `76%`, `58%`, `88%` in translucent white; 7th bar at `70%` in `#AAEC58` with glow)
- **3 Summary Stat Boxes**:
  1. `28` — `most reps`
  2. `9.1` — `best form`
  3. `7.8` — `avg form`

### Right Card (On-Device Privacy)
- **Card Title (`<h3>`)**: `100% On-Device Camera Privacy`
- **Description**:
  > Camera frames are analyzed in real time on your phone and discarded immediately. No video is ever recorded, uploaded, or transmitted.
- **4 Privacy Guarantee Rows**:
  1. `On-device processing only`
  2. `No video saved, ever`
  3. `No login, no cloud sync`
  4. `History stored locally`

---

## Layout & Responsive Behavior

- **Section Wrapper (`#your-data.section-pad`)**: `max-width: 1120px`, `margin: 0 auto`, `padding: 112px 32px 0`.
- **Grid (`.privacy-grid`)**: `display: grid; grid-template-columns: 1fr 1fr; gap: 20px`.
- **Cards**: `background: rgba(255,255,255,.045)`, `border: 1px solid rgba(255,255,255,.06)`, `border-radius: 26px`, `padding: 34px 32px 36px`.
- **Breakpoints (`Layout.astro`)**:
  - `<= 900px`: `.privacy-grid` collapses to `1fr`, `gap: 16px`.
  - `<= 640px`: `.section-pad` becomes `padding: 72px 20px 0`; `.section-title` shrinks from `40px` to `32px`.

---

## Consistency Rules & Invariants

- Preserve `id="your-data"` on the `<section>` element for `Nav.astro`.
- Privacy statements ("On-device processing only", "No video saved, ever", "No login, no cloud sync", "History stored locally") must stay consistent with `Hero.astro`, `Faq.astro`, `src/pages/support/index.astro`, and `src/pages/privacypolicy/index.astro`.
