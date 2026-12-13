# Store Badges Component (`StoreBadges.astro`)

- **Source File**: `src/components/StoreBadges.astro`
- **Used On**: `Hero.astro`, `Cta.astro`

---

## Component Props

| Prop | Type | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `height` | `number` | `48` | Badge/button height in pixels |
| `lazy` | `boolean` | `false` | Sets `loading="lazy"` and `decoding="async"` on the App Store badge for below-the-fold placement |
| `playOnLime` | `boolean` | `false` | Uses dark `#0B0E11` border styling (`android-waitlist-btn--on-lime`) when rendered on the `#AAEC58` CTA banner |
| `class` | `string` | `''` | Additional layout classes (e.g., `hero-buttons`, `cta-buttons`) |

---

## Links & Media

- **App Store Link**: `APP_STORE_URL` (`https://apps.apple.com/app/leanreps/id6813911526`), `target="_blank" rel="noopener noreferrer"`, `aria-label="Download on the App Store"`, image `/app-store-badge.svg`.
- **Android Waitlist Button**: `/android/`, `aria-label="Join the Android waitlist"`, matched-height (`height`px) button with an inline `#AAEC58` Android head SVG icon, `JOIN THE` / `Android Waitlist` text lockup, and `#AAEC58` `→` arrow.
