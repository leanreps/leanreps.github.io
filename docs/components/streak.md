# Streak Component (`Streak.astro`)

- **Source File**: `src/components/Streak.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: `#streak` (linked from `Nav.astro`)

---

## Exact Visible Content

### Section Header
- **Eyebrow** (uppercase): `Daily Habit Tracking`
- **Section Heading (`<h2>`)**: `Build daily consistency. Beat your longest streak.`
- **Header Description**:
  > Your current streak follows you across Home, History and Progress, so the next day is always the obvious one. Your longest streak sits beside it as the number to chase.

### Left Card (Lime Streak Card)
- **Current Streak**: `5` / `day streak`
- **Weekday Activity Grid Labels**: `M` `T` `W` `T` `F` `S` `S`
  - Visual states: `M` and `T` inactive (`rgba(11,14,17,.16)`); `W`, `T`, `F`, `S` completed (`#0B0E11`); final `S` completed with active focus ring (`box-shadow: 0 0 0 4px rgba(11,14,17,.14)`).
- **Progress Caption**: `6 more days to beat your best`
- **Bottom Summary Metrics**:
  1. `11` — `longest streak`
  2. `24` — `sessions`
  3. `412` — `total reps`

### Right Card (In-App Placement Preview)
- **Eyebrow** (uppercase): `Where you'll see it`
- **Placement Rows** (3 inner cards):
  1. `Home` — mini streak widget displaying `5` `day streak` + 7 mini day squares (2 inactive, 5 `#AAEC58`, final square highlighted)
  2. `History` — `Above the session list`
  3. `Progress` — `Full card, top of tab`

---

## Layout & Responsive Behavior

- **Section Wrapper (`#streak.section-pad`)**: `max-width: 1120px`, `margin: 0 auto`, `padding: 112px 32px 0`.
- **Grid (`.streak-grid`)**: `margin-top: 40px; display: grid; grid-template-columns: 1.15fr .85fr; gap: 20px; align-items: stretch`.
- **Left Card (`.streak-card-inner`)**: `border-radius: 26px`, `#AAEC58` background, `#0B0E11` text, `padding: 34px 34px 32px`.
- **Right Card**: `border-radius: 26px`, `rgba(255,255,255,.045)`, `border: 1px solid rgba(255,255,255,.06)`, `padding: 30px 30px 32px`.
- **Breakpoints (`Layout.astro`)**:
  - `<= 900px`: `.streak-grid` collapses to `1fr`, `gap: 16px`.
  - `<= 640px`: `.section-pad` becomes `padding: 72px 20px 0`; `.section-title` shrinks to `32px`; `.streak-card-inner` padding tightens to `24px 20px 24px`.

---

## Consistency Rules & Invariants

- Preserve `id="streak"` on the `<section>` element for `Nav.astro`.
- Keep the displayed example numbers internally consistent between the left lime card (`5 day streak`, `6 more days to beat your best`, `11 longest streak`) and the mini `Home` preview on the right (`5 day streak`, 5 lit day squares).
