# Call-to-Action Banner Component (`Cta.astro`)

- **Source File**: `src/components/Cta.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: `#cta` (linked from `Nav.astro` "Get the app" button)

---

## Exact Visible Content

- **Banner Heading (`<h2>`)**: `Put the phone down and start counting reps.`
- **Subtitle**:
  > Free to start. No account, no wearable required. Just prop your phone and let LeanReps track your reps.
- **Download Badges**:
  1. App Store badge image (`/app-store-badge.svg`, alt: `Download on the App Store`)
  2. Google Play badge image (`/google-play-badge.svg`, alt: `Get it on Google Play (Coming soon)`) with an overlaid `Coming soon` pill badge

---

## Links & Media

- **App Store Link**: `https://apps.apple.com/in/app/leanreps/id6813911526` (`target="_blank" rel="noopener noreferrer"`, `aria-label="Download on the App Store"`)
- **Google Play Badge (Coming Soon)**: Non-interactive `<div>` wrapper (`#0B0E11` backdrop, `border-radius: 6px`, `cursor: default`) displaying muted `/google-play-badge.svg` (`opacity: .6; filter: saturate(.75)`) with an uppercase `Coming soon` pill (`#0B0E11` background, `1.5px solid #AAEC58` border, `#AAEC58` `Space Grotesk` text).
- **Badge Media**: `/app-store-badge.svg` and `/google-play-badge.svg` rendered at `height: 50px; width: auto` (slightly larger than the `48px` height in `Hero.astro`) with `loading="lazy"` and `decoding="async"` since this section sits below the fold.

---

## Layout & Responsive Behavior

- **Section Wrapper (`#cta.section-pad`)**: `max-width: 1120px`, `margin: 0 auto`, `padding: 112px 32px 0`.
- **Banner Box (`.cta-container.cta-banner`)**: `border-radius: 32px`, `#AAEC58` background, `#0B0E11` text, `padding: 64px 56px`, `display: flex; align-items: center; justify-content: space-between; gap: 40px`.
- **Typography**: `<h2>` `44px`, weight `700`, `line-height: 1.04`, `max-width: 460px`; `<p>` `16px`, weight `500`, `opacity: .8`, `max-width: 420px`.
- **Breakpoints (`Layout.astro`)**:
  - `<= 900px`: `.cta-container` switches to `flex-direction: column`, `padding: 44px 32px`, `text-align: center`, full-width `h2`/`p`, centered `.cta-buttons`.
  - `<= 640px`: `.section-pad` becomes `padding: 72px 20px 0`; `.cta-banner` tightens to `padding: 40px 24px` and `h2` shrinks to `32px`.

---

## Consistency Rules & Invariants

- Preserve `id="cta"` on the `<section>` element because `Nav.astro` ("Get the app") jumps to `#cta`.
- App Store URL must match `Hero.astro` and `src/pages/index.astro` schema (`https://apps.apple.com/in/app/leanreps/id6813911526`).
