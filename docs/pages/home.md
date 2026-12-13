# Home Page (`src/pages/index.astro`)

- **Route**: `/`
- **Canonical URL**: `https://leanreps.com/`
- **Source File**: `src/pages/index.astro`

---

## Layout Props & SEO Metadata

Passed to `src/layouts/Layout.astro`:

- **`title`**: `LeanReps — AI Camera Rep Counter & Form Tracker App`
- **`description`**: `Count bodyweight reps automatically with your camera. Real-time AI form, depth, alignment, and tempo scoring across 6 exercises — 100% on-device and private.`
- **`canonicalUrl`**: Default (`https://leanreps.com/`)
- **`image`**: Default (`https://leanreps.com/og-image.png`)
- **`schema`**: JSON-LD `@graph` containing 3 entities:
  1. `WebSite` (`https://leanreps.com/#website`):
     - `name`: `LeanReps`
     - `url`: `https://leanreps.com/`
     - `description`: `AI-powered camera rep counter and form analysis app that runs 100% on-device.`
     - `publisher`: `https://leanreps.com/#organization`
  2. `Organization` (`https://leanreps.com/#organization`):
     - `name`: `LeanReps`
     - `url`: `https://leanreps.com/`
     - `logo`: `https://leanreps.com/apple-touch-icon.png` (`180x180`)
     - `sameAs`: `["https://x.com/Lean_Reps", "https://www.youtube.com/@Lean_Reps"]`
     - `contactPoint`: `Customer Support` / `support@leanreps.com`
  3. `MobileApplication` (`https://leanreps.com/#app`):
     - `name`: `LeanReps`
     - `alternateName`: `LeanReps — AI Camera Rep Counter & Form Tracker`
     - `operatingSystem`: `iOS 18.2+`
     - `applicationCategory`: `HealthAndFitnessApplication`
     - `author`: `https://leanreps.com/#organization`
     - `offers`: `price: "0"`, `priceCurrency: "USD"`, `availability: "https://schema.org/InStock"`
     - `description`: `LeanReps automatically counts your reps and scores form, depth, alignment, and tempo using your phone's camera across 6 bodyweight exercises. 100% on-device and private.`
     - `downloadUrl` / `installUrl`: `https://apps.apple.com/app/leanreps/id6813911526`
     - `screenshot`: `https://leanreps.com/og-image.png`
     - `featureList`:
       - `Automatic rep counting for push-ups, squats, jumping jacks, standing knee raises, plank shoulder taps, and lunges`
       - `Real-time depth and range of motion (ROM) scoring`
       - `Joint alignment and safety tracking across bodyweight movements`
       - `Cadence and tempo analysis with audio coaching cues`
       - `100% on-device processing with zero cloud video upload`
       - `Offline workout tracking without account or login`

---

## Component Composition Order

Rendered inside `<div class="page-shell">`:

1. [`Nav`](../components/nav.md) (`variant="home"`)
2. `<main>` containing in order:
   1. [`Hero`](../components/hero.md)
   2. [`HowItWorks`](../components/how-it-works.md) (`#how`)
   3. [`ExercisesGrid`](../components/exercises-grid.md) (`#exercises`)
   4. [`FormScoring`](../components/form-scoring.md) (`#rep-scoring`)
   5. [`Streak`](../components/streak.md) (`#streak`)
   6. [`ProgressPrivacy`](../components/progress-privacy.md) (`#your-data`)
   7. [`Faq`](../components/faq.md) (`#faq`)
   8. [`Cta`](../components/cta.md) (`#cta`)
3. [`Footer`](../components/footer.md)

---

## Consistency Rules & Invariants

- Section order and anchor IDs inside `<main>` must match the links in `Nav.astro`: `/#how`, `/#exercises`, `/#rep-scoring`, `/#streak`, `/#your-data`, `/#faq`, `/#cta`.
- `MobileApplication` JSON-LD must stay aligned with `src/data/site.ts`, visible components, and `/support/`.
