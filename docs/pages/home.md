# Home Page (`src/pages/index.astro`)

- **Route**: `/`
- **Canonical URL**: `https://leanreps.com/`
- **Source File**: `src/pages/index.astro`

---

## Layout Props & SEO Metadata

Passed to `src/layouts/Layout.astro`:

- **`title`**: `LeanReps — Reps Counter & Form Tracker App`
- **`description`**: `LeanReps automatically counts your reps and scores form, depth, and tempo with your camera. 100% on-device & private. Download free.`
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
     - `alternateName`: `LeanReps — Reps Counter & Form Tracker`
     - `operatingSystem`: `iOS 18.2+, Android 8.0+`
     - `applicationCategory`: `HealthAndFitnessApplication`
     - `offers`: `price: "0"`, `priceCurrency: "USD"`, `availability: "https://schema.org/InStock"`
     - `description`: `LeanReps automatically counts your reps and scores form, depth, and tempo using your phone's camera. 100% on-device and private.`
     - `downloadUrl` / `installUrl`: `https://apps.apple.com/in/app/leanreps/id6813911526`
     - `screenshot`: `https://leanreps.com/og-image.png`
     - `featureList`:
       - `Hands-free automatic rep counting via device camera`
       - `Real-time depth and range of motion (ROM) scoring`
       - `Joint alignment and safety tracking across movements`
       - `Cadence and tempo analysis`
       - `100% on-device processing with zero cloud video upload`
       - `Offline workout tracking without account or login`

---

## Component Composition Order

Rendered inside `<div style="background:#05070a;color:#F2F4F5;font-family:'Outfit',sans-serif;min-height:100vh;overflow-x:clip">`:

1. [`Nav`](../components/nav.md) (`src/components/Nav.astro`)
2. `<main>` containing in order:
   1. [`Hero`](../components/hero.md) (`src/components/Hero.astro`)
   2. [`HowItWorks`](../components/how-it-works.md) (`src/components/HowItWorks.astro` — `#how`)
   3. [`FormScoring`](../components/form-scoring.md) (`src/components/FormScoring.astro` — `#rep-scoring`)
   4. [`Streak`](../components/streak.md) (`src/components/Streak.astro` — `#streak`)
   5. [`ProgressPrivacy`](../components/progress-privacy.md) (`src/components/ProgressPrivacy.astro` — `#your-data`)
   6. [`Faq`](../components/faq.md) (`src/components/Faq.astro` — `#faq`)
   7. [`Cta`](../components/cta.md) (`src/components/Cta.astro` — `#cta`)
3. [`Footer`](../components/footer.md) (`src/components/Footer.astro`)

---

## Consistency Rules & Invariants

- The `MobileApplication` JSON-LD metadata (`operatingSystem`, `downloadUrl`, `price: "0"`, `featureList`) and `Organization.contactPoint.email` (`support@leanreps.com`) must stay aligned with the visible copy inside the composed components and `/support/`.
- Section order and anchor IDs inside `<main>` must match the order of links in `Nav.astro`: `#how`, `#rep-scoring`, `#streak`, `#your-data`, `#faq`, `#cta`.
