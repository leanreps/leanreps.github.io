# Hero Component (`Hero.astro`)

- **Source File**: `src/components/Hero.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: None (top fold section inside `<main>`)

---

## Exact Visible Content

### Left Column (Copy, CTAs & Stats)
- **Eyebrow** (inside `<h1>`, uppercase): `Reps Counter & Form Tracker`
- **Main Headline (`<h1>`)**:
  ```text
  Focus on your set,
  We’ll handle the rest.
  ```
- **Lead Paragraph**:
  > LeanReps uses your camera to automatically count your reps and score your form, depth, and tempo. No mid-set screen taps. Everything runs entirely on your device for total privacy.
- **Download Badges**:
  1. App Store badge image (`/app-store-badge.svg`, alt: `Download on the App Store`)
  2. Google Play badge image (`/google-play-badge.svg`, alt: `Get it on Google Play (Coming soon)`) with an overlaid `Coming soon` pill badge
- **Hero Stats Row** (3 metrics):
  1. `Live` — `form & rep scoring`
  2. `0` — `taps during a set`
  3. `100%` — `on-device`

### Right Column (Animated Phone Mockup)
- **Status Bar**: `9:41` (left) | `5G` `98` (right)
- **Live Rep Counter**:
  - Value: `12` (animated with `@keyframes pfCount`)
  - Unit label (uppercase): `reps`
- **Bottom Action Pill**: `Stop set` (visual mockup button only; non-interactive)

---

## Links, Media & Animation

- **App Store Link**: `https://apps.apple.com/in/app/leanreps/id6813911526` (`target="_blank" rel="noopener noreferrer"`, `aria-label="Download on the App Store"`)
- **Google Play Badge (Coming Soon)**: Non-interactive `<div>` wrapper (`cursor: default`) displaying muted `/google-play-badge.svg` (`opacity: .55; filter: saturate(.75)`) with an uppercase `Coming soon` pill (`#0B0E11` background, `rgba(170,236,88,.55)` border, `#AAEC58` `Space Grotesk` text).
- **Badge Media**: `/app-store-badge.svg` and `/google-play-badge.svg` rendered at `height: 48px; width: auto`.
- **Counter Animation**: Uses global `@keyframes pfCount` (`2.6s ease-in-out infinite`) defined in `src/layouts/Layout.astro`.

---

## Layout & Responsive Behavior

- **Section Wrapper (`.hero-section`)**: `max-width: 1120px`, `margin: 0 auto`, `padding: 16px 32px 0`.
- **Grid (`.hero-grid`)**: `grid-template-columns: 1.05fr .95fr; gap: 56px; align-items: start`.
- **Typography**:
  - Eyebrow: `13px`, `Space Grotesk`, uppercase, `letter-spacing: .14em`, color `#AAEC58`.
  - `<h1>`: `56px`, weight `700`, `line-height: 1.05`, `letter-spacing: -.035em`.
  - Paragraph: `16.5px`, `max-width: 460px`, color `rgba(242,244,245,.65)`.
  - Stats values: `26px` `Space Grotesk` bold; labels: `11.5px` `#8b99b0`.
- **Phone Mockup**: `286x582px` outer bezel (`#000`, `border-radius: 44px`), `#0B0E11` screen with diagonal stripe gradient and a `340x340px` blurred `#AAEC58` (`opacity: .12`) ambient glow behind it.
- **Breakpoints (`Layout.astro`)**:
  - `<= 900px`: `.hero-grid` switches to `1fr`, `gap: 48px`, `padding-top: 12px`, centered text/buttons/stats; `.hero-heading` shrinks to `52px`; `.hero-stats` gap becomes `28px`.
  - `<= 640px`: `.hero-heading` shrinks to `40px`.

---

## Consistency Rules & Invariants

- Must keep core metrics aligned with the rest of the site: live form & rep scoring (`form, depth, and tempo`), 0 mid-set taps, and 100% on-device processing.
- Must point the App Store badge to `https://apps.apple.com/in/app/leanreps/id6813911526`.
