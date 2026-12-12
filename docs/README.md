# LeanReps Website Documentation

This directory is the canonical specification for the **LeanReps** marketing website (`https://leanreps.com`). Every page, layout token, component, visible string, link target, and structured-data invariant is documented independently so website changes remain consistent across the codebase.

---

## Tech Stack & Site Configuration

- **Framework**: Astro `^7.2.4` (`package.json`)
- **Integrations**: `@astrojs/sitemap` `^3.7.4`
- **Site URL**: `https://leanreps.com` (`astro.config.mjs`)
- **Trailing Slash Policy**: `trailingSlash: 'always'` (`astro.config.mjs`) — all internal route links must end with `/` (e.g., `/support/`, `/privacypolicy/`).
- **Custom Domain**: `leanreps.com` (`CNAME`, `public/CNAME`)
- **Robots & Sitemap**: `public/robots.txt` allows all crawlers and points to `https://leanreps.com/sitemap-index.xml`.
- **Deployment**: GitHub Pages via `.github/workflows/deploy.yml` on pushes to `main` or `master` (Node 22).

---

## Site Map & Page Specifications

| Route | Source File | Documentation | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | [Home Page](./pages/home.md) | Primary landing page composing all 9 shared components and root JSON-LD graph |
| `/support/` | `src/pages/support/index.astro` | [Support Page](./pages/support.md) | Customer support contact card, platform info cards, and 16-item FAQ accordion |
| `/privacypolicy/` | `src/pages/privacypolicy/index.astro` | [Privacy Policy Page](./pages/privacy-policy.md) | 6-section privacy policy and privacy contact box |

---

## Layout & Design System

| Concern | Source File | Documentation |
| :--- | :--- | :--- |
| HTML shell, SEO meta, CSS variables, breakpoints, SVG brand mark | `src/layouts/Layout.astro` | [Design System & Layout](./design-system.md) |

---

## Independent Component Specifications

Each file in `docs/components/` maps 1:1 to a component in `src/components/` and documents its **exact visible content**, links, layout rules, and invariants:

| Order on `/` | Component | Source File | Anchor ID | Documentation |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Navigation | `src/components/Nav.astro` | — | [Nav](./components/nav.md) |
| 2 | Hero | `src/components/Hero.astro` | — | [Hero](./components/hero.md) |
| 3 | How It Works | `src/components/HowItWorks.astro` | `#how` | [How It Works](./components/how-it-works.md) |
| 4 | Form Scoring | `src/components/FormScoring.astro` | `#rep-scoring` | [Form Scoring](./components/form-scoring.md) |
| 5 | Streak | `src/components/Streak.astro` | `#streak` | [Streak](./components/streak.md) |
| 6 | Progress & Privacy | `src/components/ProgressPrivacy.astro` | `#your-data` | [Progress & Privacy](./components/progress-privacy.md) |
| 7 | FAQ & Direct Support | `src/components/Faq.astro` | `#faq` | [FAQ](./components/faq.md) |
| 8 | Call to Action | `src/components/Cta.astro` | `#cta` | [CTA](./components/cta.md) |
| 9 | Footer | `src/components/Footer.astro` | — | [Footer](./components/footer.md) |

---

## Canonical Brand Facts & Cross-Site Invariants

Any copy or structural edit across pages or components must keep these facts consistent:

- **Brand Name**: `LeanReps` (styled wordmark: `Lean` bold + `Reps` regular at `0.75` opacity)
- **Supported Platforms**: `iOS 18.2+` and `Android 8.0+`
- **App Store ID & URL**: `6813911526` / `https://apps.apple.com/in/app/leanreps/id6813911526`
- **Support Email**: `support@leanreps.com` (response SLA stated as within 24 hours)
- **Privacy Email**: `privacy@leanreps.com`
- **Social Channels**:
  - X (Twitter): `https://x.com/Lean_Reps` (`@Lean_Reps`)
  - YouTube: `https://www.youtube.com/@Lean_Reps`
- **Core Product Claims**:
  - Automatic hands-free rep counting via device camera (0 mid-set screen taps)
  - Scores **form**, **depth**, and **tempo** (example mockup in `FormScoring.astro` illustrates **Depth**, **Elbow tuck**, and **Tempo**)
  - 100% on-device processing — no video recorded, saved, uploaded, or transmitted; no account/login required; works offline
  - Supports multiple bodyweight movements — including push-ups, squats, and more — with new variations added regularly
  - Free during initial rollout with zero ads and no credit card required

---

## Known Asymmetries in Current Code (Documented As-Is)

These differences exist in the current implementation and are explicitly noted in the respective component/page docs so contributors are aware before making changes:

1. **Google Play Badge (Coming Soon)**: Both `Hero.astro` and `Cta.astro` render `/google-play-badge.svg` inside a non-interactive container with a `Coming soon` pill overlay instead of an active Play Store link until the Android listing is live.
2. **Duplicated FAQ Content**: The 16-item `faqs` array and `FAQPage` JSON-LD schema are duplicated in both `src/components/Faq.astro` and `src/pages/support/index.astro`. Updates to FAQs must keep both files (and both docs) synchronized.
3. **Subpage Navigation**: `src/pages/support/index.astro` and `src/pages/privacypolicy/index.astro` currently inline their own `<nav>` ("← Back to Home") instead of importing `Nav.astro` (while `Footer.astro` is shared across all pages).

---

## Deferred Work

- Pending follow-up tasks (including Phase 2 YouTube video & `VideoObject` schema integration) are tracked in [Website TODO](./todo.md). Completed items are deleted from `docs/todo.md` upon completion.

---

## Maintenance Workflow

Per the root `AGENTS.md`:

1. **Read before editing**: Inspect `docs/README.md`, `docs/design-system.md`, and the target component/page doc before editing `src/`.
2. **Update together**: Whenever visible text, links, stats, layout rules, or schemas change, update the matching `docs/` file(s) in the same change.
3. **Verify**: Run `npm run build` after changes to confirm Astro builds cleanly and generates valid HTML and sitemap output.
