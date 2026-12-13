# LeanReps Website Documentation

This directory is the canonical specification for the **LeanReps** marketing website (`https://leanreps.com`). Every page, layout token, component, visible string, link target, and structured-data invariant is documented independently so website changes remain consistent across the codebase.

---

## Tech Stack & Site Configuration

- **Framework**: Astro `^7.2.4` (`package.json`)
- **Integrations**: `@astrojs/sitemap` `^3.7.4` (configured in `astro.config.mjs` to exclude `/404/` and emit `<lastmod>` timestamps)
- **Shared Data Modules**: `src/data/site.ts` (brand constants, URLs, 6 live exercises) and `src/data/faqs.ts` (16 FAQs + 6 homepage subset)
- **Site URL**: `https://leanreps.com` (`astro.config.mjs`)
- **Trailing Slash Policy**: `trailingSlash: 'always'` (`astro.config.mjs`) — all internal route links must end with `/` (e.g., `/support/`, `/privacypolicy/`, `/android/`).
- **Custom Domain**: `leanreps.com` (`CNAME`, `public/CNAME`)
- **Robots & Sitemap**: `public/robots.txt` allows all crawlers and points to `https://leanreps.com/sitemap-index.xml`.
- **Deployment**: GitHub Pages via `.github/workflows/deploy.yml` on pushes to `main` or `master` (Node 22).

---

## Site Map & Page Specifications

| Route | Source File | Documentation | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | [Home Page](./pages/home.md) | Primary landing page composing shared components and root JSON-LD graph |
| `/support/` | `src/pages/support/index.astro` | [Support Page](./pages/support.md) | Customer support contact card, setup checklist, platform info cards, 16-item FAQ accordion, and `FAQPage` + `BreadcrumbList` schema |
| `/privacypolicy/` | `src/pages/privacypolicy/index.astro` | [Privacy Policy Page](./pages/privacy-policy.md) | 6-section privacy policy, privacy contact box, and `BreadcrumbList` schema |
| `/android/` | `src/pages/android/index.astro` | [Android Waitlist Page](./pages/android.md) | Android `8.0+` coming soon page linking to the Google Form waitlist (`https://forms.gle/jAqn8b8rJmwTPAMw8`) and `BreadcrumbList` schema |
| `/404.html` | `src/pages/404.astro` | [404 Page](./pages/404.md) | Branded `noindex` error page with navigation links back into the site |

---

## Layout & Design System

| Concern | Source Files | Documentation |
| :--- | :--- | :--- |
| HTML shell, SEO meta, CSS variables, shared styles, breakpoints | `src/layouts/Layout.astro`, `src/styles/global.css` | [Design System & Layout](./design-system.md) |

---

## Independent Component Specifications

Each file in `docs/components/` maps 1:1 to a component in `src/components/` and documents its **exact visible content**, links, layout rules, and invariants:

| Usage | Component | Source File | Anchor ID | Documentation |
| :--- | :--- | :--- | :--- | :--- |
| Shared UI | Brand Mark | `src/components/BrandMark.astro` | — | [Brand Mark](./components/brand-mark.md) |
| Shared UI | Store Badges | `src/components/StoreBadges.astro` | — | [Store Badges](./components/store-badges.md) |
| 1 on `/` & all subpages | Navigation | `src/components/Nav.astro` | — | [Nav](./components/nav.md) |
| 2 on `/` | Hero | `src/components/Hero.astro` | — | [Hero](./components/hero.md) |
| 3 on `/` | How It Works | `src/components/HowItWorks.astro` | `#how` | [How It Works](./components/how-it-works.md) |
| 4 on `/` | Exercises Grid | `src/components/ExercisesGrid.astro` | `#exercises` | [Exercises Grid](./components/exercises-grid.md) |
| 5 on `/` | Form Scoring | `src/components/FormScoring.astro` | `#rep-scoring` | [Form Scoring](./components/form-scoring.md) |
| 6 on `/` | Streak | `src/components/Streak.astro` | `#streak` | [Streak](./components/streak.md) |
| 7 on `/` | Progress & Privacy | `src/components/ProgressPrivacy.astro` | `#your-data` | [Progress & Privacy](./components/progress-privacy.md) |
| 8 on `/` | FAQ & Direct Support | `src/components/Faq.astro` | `#faq` | [FAQ](./components/faq.md) |
| 9 on `/` | Call to Action | `src/components/Cta.astro` | `#cta` | [CTA](./components/cta.md) |
| 10 on `/` & all subpages | Footer | `src/components/Footer.astro` | — | [Footer](./components/footer.md) |

---

## Canonical Brand Facts & Cross-Site Invariants

Any copy or structural edit across pages or components must keep these facts consistent (`src/data/site.ts`):

- **Brand Name**: `LeanReps` (styled wordmark: `Lean` bold + `Reps` regular at `0.75` opacity inside a continuous node)
- **Supported Platforms**: `iOS 18.2+` (live on App Store); `Android 8.0+` (coming soon via `/android/` waitlist)
- **App Store ID & Global URL**: `6813911526` / `https://apps.apple.com/app/leanreps/id6813911526`
- **Android Waitlist Google Form**: `https://forms.gle/jAqn8b8rJmwTPAMw8`
- **Support Email**: `support@leanreps.com` (response SLA stated as within 24 hours)
- **Privacy Email**: `privacy@leanreps.com`
- **Social Channels**:
  - X (Twitter): `https://x.com/Lean_Reps` (`@Lean_Reps`)
  - YouTube: `https://www.youtube.com/@Lean_Reps`
- **Live Supported Exercises (6)**:
  1. `Push-ups` (`Upper body` — `Depth, elbow tuck & tempo`)
  2. `Squats` (`Lower body` — `Depth, knee tracking & tempo`)
  3. `Jumping jacks` (`Cardio` — `Overhead reach, stance & symmetry`)
  4. `Standing knee raises` (`Core` — `Knee height, posture & control`)
  5. `Plank shoulder taps` (`Core` — `Full reach, hip stability & tempo`)
  6. `Lunges` (`Legs` — `Depth, torso posture & tempo`)
- **Phone Setup**: ~4 feet away at floor level, **upright or landscape**, whole body in frame
- **Core Product Claims**:
  - Automatic hands-free rep counting via device camera (0 mid-set screen taps)
  - Scores **form**, **depth**, **alignment**, and **tempo** (example mockup in `FormScoring.astro` illustrates **Depth**, **Elbow tuck**, and **Tempo**)
  - 100% on-device processing — no video recorded, saved, uploaded, or transmitted; no account/login required; works offline
  - Free during initial rollout with zero ads and no credit card required

---

## Deferred Work

- Pending follow-up tasks (including YouTube video & `VideoObject` schema integration, screenshots once exported, and Phase 2–3 landing pages/guides) are tracked in [Website TODO](./todo.md). Completed items are deleted from `docs/todo.md` upon completion.

---

## Maintenance Workflow

Per the root `AGENTS.md`:

1. **Read before editing**: Inspect `docs/README.md`, `docs/design-system.md`, and the target component/page doc before editing `src/`.
2. **Update together**: Whenever visible text, links, stats, layout rules, or schemas change, update the matching `docs/` file(s) in the same change.
3. **Verify**: Run `npm run build` after changes to confirm Astro builds cleanly and generates valid HTML and sitemap output.
