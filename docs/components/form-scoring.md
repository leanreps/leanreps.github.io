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
  1. `Depth` — `8.0` (`80%`)
  2. `Elbow tuck` — `7.4` (`74%`)
  3. `Tempo` — `8.8` (`88%`)
- **Bottom Mockup Buttons** (decorative UI): `Done`, `Start another set`

### Right Column (Explanation & Breakdown)
- **Eyebrow** (uppercase): `Rep Form Analysis`
- **Section Heading (`<h2>`)**: `Real-time form tracking. One cue, not a report card.`
- **Body Copy**:
  > After every set, LeanReps evaluates your biomechanics and gives you the single most impactful cue for your next workout.
- **3 Feature Bullets**:
  1. `Depth & Range of Motion` — `Measures whether you reach full range of motion on each repetition.`
  2. `Alignment & Joint Safety` — `Tracks key joint angles and alignment to keep every rep safe and controlled.`
  3. `Cadence & Tempo` — `Ensures controlled descent and steady pacing as muscular fatigue sets in.`

---

## Consistency Rules & Invariants

- Preserve `id="rep-scoring"` on the `<section>` element for `Nav.astro`.
- Do not include `"rep-by-rep breakdown"` copy.
