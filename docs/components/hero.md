# Hero Component (`Hero.astro`)

- **Source File**: `src/components/Hero.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: None (top fold section inside `<main>`)

---

## Exact Visible Content

### Left Column (Copy, CTAs & Stats)
- **Eyebrow** (inside `<h1>`, uppercase): `AI Camera Rep Counter & Form Tracker`
- **Main Headline (`<h1>`)**:
  ```text
  Count Every Rep.
  Coach Every Movement.
  ```
- **Lead Paragraph**:
  > Focus on your set — LeanReps handles the rest. On-device AI counts reps and scores depth, alignment, and tempo across 6 exercises. Zero taps. 100% private.
- **Download Badges**: Rendered via [`StoreBadges`](./store-badges.md) (App Store global link + matched `Android Waitlist →` button linking to `/android/`).
- **Hero Stats Row** (3 metrics):
  1. `Live` — `form & rep scoring`
  2. `0` — `taps during a set`
  3. `100%` — `on-device`

### Right Column (Animated Phone Mockup)
- **Status Bar**: `9:41` (left) | `5G` `98` (right)
- **Live Rep Counter**: `12` (`@keyframes pfCount`) / `reps`
- **Bottom Action Pill**: `Stop set` (decorative UI)

---

## Consistency Rules & Invariants

- Must keep core metrics aligned with the rest of the site: live form & rep scoring (`depth, alignment, and tempo`), 0 mid-set taps, 6 bodyweight exercises, and 100% on-device processing.
- Store links come from `StoreBadges.astro` (`src/data/site.ts`).
