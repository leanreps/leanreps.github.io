# Design System & Base Layout (`Layout.astro`)

- **Source File**: `src/layouts/Layout.astro`
- **Used By**: All pages (`src/pages/index.astro`, `src/pages/support/index.astro`, `src/pages/privacypolicy/index.astro`)

---

## Component Props & Defaults

`Layout.astro` accepts the following optional props:

| Prop | Type | Default Value |
| :--- | :--- | :--- |
| `title` | `string` | `"LeanReps — Reps Counter & Form Tracker App"` |
| `description` | `string` | `"LeanReps automatically counts your reps and scores form, depth, and tempo with your camera. 100% on-device & private. Download free."` |
| `image` | `string` | `"https://leanreps.com/og-image.png"` |
| `canonicalUrl` | `string` | `"https://leanreps.com/"` |
| `schema` | `Record<string, any>` | `undefined` (optional JSON-LD injected into `<head>`) |

---

## Document Head & Metadata Contract

Every page wrapped in `Layout.astro` emits:

- **Document Language**: `<html lang="en">`
- **Viewport & Charset**: `utf-8`, `width=device-width, initial-scale=1`
- **Favicons & App Icons**:
  - `/favicon.svg` (`image/svg+xml`)
  - `/favicon-48x48.png` (`48x48`)
  - `/favicon-32x32.png` (`32x32`)
  - `/favicon-16x16.png` (`16x16`)
  - `/favicon.ico` (`sizes="any"`)
  - `/apple-touch-icon.png` (`180x180`)
- **Theme Color**: `#05070a`
- **Canonical & Sitemap**: `<link rel="canonical" href={canonicalUrl} />` and `<link rel="sitemap" href="/sitemap-index.xml" />`
- **iOS Smart App Banner**: `<meta name="apple-itunes-app" content="app-id=6813911526" />`
- **Open Graph**:
  - `og:type`: `website`
  - `og:site_name`: `LeanReps`
  - `og:locale`: `en_US`
  - `og:url`: `{canonicalUrl}`
  - `og:title`: `{title}`
  - `og:description`: `{description}`
  - `og:image`: `{image}` (`1200x630`, `og:image:alt`: `"LeanReps counting reps on a phone screen"`)
- **Twitter Card** (`name="twitter:*"`):
  - `twitter:card`: `summary_large_image`
  - `twitter:site`: `@Lean_Reps`
  - `twitter:creator`: `@Lean_Reps`
  - `twitter:url`: `{canonicalUrl}`
  - `twitter:title`: `{title}`
  - `twitter:description`: `{description}`
  - `twitter:image`: `{image}`
- **JSON-LD**: Rendered via `<script type="application/ld+json">` inside `<head>` when `schema` prop is passed.
- **Fonts**: Google Fonts preconnect + stylesheet for:
  - `Outfit` (weights `300;400;500;600;700;800`) — primary body & heading font
  - `Space Grotesk` (weights `400;500;600;700`) — numeric counters, uppercase eyebrows, scores, and metric highlights

---

## Color Tokens (`:root`)

Defined globally in `Layout.astro` (`<style is:global>`):

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#05070a` | Page background |
| `--bg-surface` | `#0B0E11` | Sticky nav backdrop base, phone screen background, dark text on lime surfaces |
| `--accent-lime` | `#AAEC58` | Primary brand accent, active links, eyebrow labels, CTA cards, indicator dots |
| `--accent-lime-hover` | `#bcf772` | Link and button hover highlight |
| `--accent-dark` | `#0B0E11` | Dark foreground on `--accent-lime` surfaces |
| `--text-primary` | `#F2F4F5` | Primary foreground text |
| `--text-muted` | `#8b99b0` | Secondary descriptions, stat labels, footer links |
| `--text-faint` | `rgba(242, 244, 245, 0.45)` | Faint foreground text |
| `--card-bg` | `rgba(255, 255, 255, 0.045)` | Card background |
| `--card-bg-subtle` | `rgba(255, 255, 255, 0.05)` | Nested card/pill background |
| `--border-subtle` | `rgba(255, 255, 255, 0.07)` | Nav/footer hairline borders and subtle container borders |
| `--border-card` | `rgba(255, 255, 255, 0.12)` | Elevated card border |

---

## Global Base Rules & Keyframes

- `html, body`: `margin: 0; padding: 0; background: var(--bg-primary); color: var(--text-primary); font-family: 'Outfit', sans-serif; min-height: 100vh; overflow-x: clip; scroll-behavior: smooth;` with antialiased font smoothing.
- `*`: `box-sizing: border-box;`
- `a`: `color: var(--accent-lime); text-decoration: none; transition: color 0.15s ease, opacity 0.15s ease;` (`:hover` -> `var(--accent-lime-hover)`).
- `button`: `font-family: inherit; border: none; cursor: pointer;`
- `@keyframes pfCount`: Used by the `12` rep counter inside `Hero.astro` (`0%, 42%` and `100%` at `translateY(0) scale(1)`; `55%` at `translateY(4px) scale(0.97)`).

---

## Global Responsive Breakpoints

All global breakpoints are defined in `Layout.astro` using `!important` overrides on utility classes:

### Tablet / Narrow Desktop (`@media (max-width: 900px)`)
- `.hero-grid`: Collapses to `1fr`, `gap: 48px`, `padding-top: 12px`, `text-align: center`.
- `.hero-heading`: `font-size: 52px`, horizontally centered.
- `.hero-desc`: Horizontally centered (`margin-left/right: auto`).
- `.hero-buttons`, `.hero-stats`: Centered (`justify-content: center`), `.hero-stats` gap tightened to `28px`.
- `.how-grid`, `.form-grid`, `.streak-grid`, `.privacy-grid`: Collapse to `1fr` (`gap: 16px`, except `.form-grid` with `gap: 48px`).
- `.cta-container`: `flex-direction: column`, `padding: 44px 32px`, centered text, `h2`/`p` `max-width: 100%`.
- `.cta-buttons`: `width: 100%`, `justify-content: center`.

### Mobile (`@media (max-width: 640px)`)
- `.nav-inner`: `padding: 14px 20px`.
- `.nav-links`: Hidden (`display: none`).
- `.hero-heading`: `font-size: 40px`.
- `.section-pad`: `padding: 72px 20px 0` (left/right `20px`, top `72px`).
- `.section-title`: `font-size: 32px`.
- `.streak-card-inner`: `padding: 24px 20px 24px`.
- `.cta-banner`: `padding: 40px 24px`, `h2` `font-size: 32px`.
- `.footer-inner`: `flex-direction: column`, `gap: 20px`, `text-align: center`, `padding: 40px 20px 36px`.

---

## Brand Logo & Wordmark Specification

Used consistently in `Nav.astro`, `Footer.astro`, and subpage headers/footers:

- **SVG Icon**: `viewBox="0 0 200 200"`, `fill="none"`, `aria-hidden="true"`, size `28x28` in nav / `22x22` in footer:
  - Top chevron: `M52 68 L100 108 L148 60`, stroke `#AAEC58`, `stroke-width="18"`, round cap/join
  - Overlapping chevron: `M52 108 L100 68 L148 108`, stroke `#AAEC58`, `stroke-width="18"`, round cap/join, `opacity="0.55"`
  - Bottom bar: `line` from `(80, 140)` to `(120, 140)`, stroke `#AAEC58`, `stroke-width="12"`, round cap, `opacity="0.85"`
- **Wordmark**: `LeanReps` rendered as two `<span>`s:
  - `Lean`: color `#F2F4F5`, `font-weight: 700`
  - `Reps`: color `#F2F4F5`, `font-weight: 400`, `opacity: 0.75`

---

## Public Assets Inventory (`public/`)

| File | Purpose |
| :--- | :--- |
| `public/app-store-badge.svg` | Apple App Store download badge (used in `Hero.astro` and `Cta.astro`) |
| `public/google-play-badge.svg` | Google Play badge (used in `Hero.astro` and `Cta.astro` with a `Coming soon` pill) |
| `public/og-image.png` | Default Open Graph & schema screenshot (`1200x630`) |
| `public/apple-touch-icon.png` | `180x180` icon (also referenced as `Organization.logo` in `index.astro` schema) |
| `public/favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png` | Site favicons |
| `public/robots.txt` | Crawler rules & sitemap URL |
| `public/CNAME` | Custom domain (`leanreps.com`) |
| `public/.nojekyll` | Disables Jekyll processing on GitHub Pages |
