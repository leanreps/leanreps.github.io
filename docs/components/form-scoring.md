# Form Scoring Component (`FormScoring.astro`)

- **Source File**: `src/components/FormScoring.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: `#rep-scoring` (linked from `Nav.astro`)

---

## Exact Visible Content

### Left Column (Post-Set Summary Phone Mockup)
- **Top Status Line**: `Nice work`
- **Session Summary**: `18 reps · 4:02`
- **Overall Score**: `8.8`
- **Lime Focus Cue Card**:
  - Uppercase Label: `Your one cue for next time`
  - Primary Cue: `Keep your elbows closer to your ribs on the way down.`
  - Pill Tag: `Focus cue · Elbow tuck`
- **3 Metric Bars**:
  1. `Depth` — `8.0` (bar fill: `80%`)
  2. `Elbow tuck` — `7.4` (bar fill: `74%`)
  3. `Tempo` — `8.8` (bar fill: `88%`)
- **Bottom Mockup Buttons** (decorative UI):
  - Primary button: `Done`
  - Secondary text action: `Start another set`

### Right Column (Explanation & Breakdown)
- **Eyebrow** (uppercase): `Rep Form Analysis`
- **Section Heading (`<h2>`)**: `Real-time form tracking. One cue, not a report card.`
- **Body Copy**:
  > After every set, LeanReps evaluates your biomechanics and gives you the single most impactful correction for your next workout. Open the rep-by-rep breakdown anytime for granular details.
- **3 Feature Bullets**:
  1. **Title**: `Depth & Range of Motion`
     - **Description**: `Measures whether you reach full range of motion on each repetition.`
  2. **Title**: `Alignment & Joint Safety`
     - **Description**: `Tracks key joint angles and alignment to keep every rep safe and controlled.`
  3. **Title**: `Cadence & Tempo`
     - **Description**: `Ensures controlled descent and steady pacing as muscular fatigue sets in.`

---

## Layout & Responsive Behavior

- **Section Wrapper (`#rep-scoring.section-pad`)**: `max-width: 1120px`, `margin: 0 auto`, `padding: 112px 32px 0`.
- **Grid (`.form-grid`)**: `display: grid; grid-template-columns: .95fr 1.05fr; gap: 60px; align-items: center`.
- **Phone Mockup**: `262x534px` outer bezel (`border-radius: 42px`, `#000`), `#0B0E11` screen (`padding: 40px 18px 18px`).
- **Breakpoints (`Layout.astro`)**:
  - `<= 900px`: `.form-grid` collapses to `1fr`, `gap: 48px`.
  - `<= 640px`: `.section-pad` becomes `padding: 72px 20px 0`; `.section-title` shrinks from `40px` to `32px`.

---

## Consistency Rules & Invariants

- Preserve `id="rep-scoring"` on the `<section>` element for `Nav.astro`.
- Form scoring messaging (**form, depth, and tempo**; example mockup showing **Depth**, **Elbow tuck**, **Tempo**) must stay consistent across `Hero.astro`, `FormScoring.astro`, `Layout.astro` meta descriptions, and `src/pages/index.astro` JSON-LD `featureList`.
