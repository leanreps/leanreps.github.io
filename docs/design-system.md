# Design System & Base Layout (`Layout.astro` + `global.css`)

- **Source Files**: `src/layouts/Layout.astro`, `src/styles/global.css`
- **Used By**: All pages (`src/pages/index.astro`, `src/pages/support/index.astro`, `src/pages/privacypolicy/index.astro`, `src/pages/android/index.astro`, `src/pages/404.astro`)

---

## Component Props & Defaults

`Layout.astro` accepts the following optional props:

| Prop | Type | Default Value |
| :--- | :--- | :--- |
| `title` | `string` | `"LeanReps — AI Camera Rep Counter & Form Tracker App"` |
| `description` | `string` | `"Count bodyweight reps automatically with your camera. Real-time AI form, depth, alignment, and tempo scoring across 6 exercises — 100% on-device and private."` |
| `image` | `string` | `"https://leanreps.com/og-image.png"` |
| `imageAlt` | `string` | `"LeanReps counting reps on a phone screen"` |
| `canonicalUrl` | `string` | `"https://leanreps.com/"` |
| `noindex` | `boolean` | `false` (when `true`, emits `<meta name="robots" content="noindex, nofollow" />` and omits `<link rel="canonical">`) |
| `schema` | `Record<string, unknown>` | `undefined` (optional JSON-LD injected into `<head>`) |

---

## Document Head & Metadata Contract

Every page wrapped in `Layout.astro` emits:

- **Document Language**: `<html lang="en">`
- **Viewport & Charset**: `utf-8`, `width=device-width, initial-scale=1`
- **Favicons & App Icons**: `/favicon.svg`, `/favicon-48x48.png`, `/favicon-32x32.png`, `/favicon-16x16.png`, `/favicon.ico`, `/apple-touch-icon.png`
- **Theme Color**: `#05070a`
- **Canonical, Robots & Sitemap**: `<link rel="canonical" href={canonicalUrl} />` (unless `noindex` is `true`), optional `<meta name="robots" content="noindex, nofollow" />`, and `<link rel="sitemap" href="/sitemap-index.xml" />`
- **iOS Smart App Banner**: `<meta name="apple-itunes-app" content="app-id=6813911526" />`
- **Open Graph** (`og:type` `website`, `og:site_name` `LeanReps`, `og:locale` `en_US`, `og:url`, `og:title`, `og:description`, `og:image`, `1200x630`, `og:image:alt`)
- **Twitter Card** (`summary_large_image`, `@Lean_Reps`)
- **JSON-LD**: Rendered via `<script type="application/ld+json">` inside `<head>` when `schema` prop is passed.
- **Fonts**: Google Fonts preconnect + stylesheet for `Outfit` (`300;400;500;600;700;800`) and `Space Grotesk` (`400;500;600;700`) matching the mobile app typography.

---

## Color Tokens (`:root` in `src/styles/global.css`)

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

## Global Shared Classes & Responsive Breakpoints (`src/styles/global.css`)

- Shared layout & surface primitives: `.page-shell`, `.page-shell--col`, `.subpage-main`, `.subpage-main--narrow`, `.site-header`, `.section-pad`, `.section-eyebrow`, `.section-title`, `.card-surface`, `.card-surface--lg`, `.card-subtle`, `.dot-lime`, `.btn-lime`, `.btn-outline`, `.store-badges`, `.faq-list`, `.faq-item`, `.exercises-grid`, `.footer-root`.
- **`<= 900px`**: `.hero-grid`, `.how-grid`, `.exercises-grid`, `.form-grid`, `.streak-grid`, and `.privacy-grid` collapse to `1fr`; `.hero-heading` shrinks to `52px`; `.cta-container` stacks vertically.
- **`<= 780px`**: `.nav-link-item` hides while `.nav-cta` (`Get the app`) remains visible; `.support-card` stacks vertically.
- **`<= 640px`**: `.nav-inner` tightens to `14px 20px`; `.hero-heading` shrinks to `40px`; `.section-pad` tightens to `72px 20px 0`; `.section-title` shrinks to `32px`; `.footer-inner` stacks vertically.

---

## Brand Logo & Wordmark (`src/components/BrandMark.astro`)

- **SVG Icon**: `viewBox="0 0 200 200"`, `fill="none"`, `aria-hidden="true"`, size `28x28` in nav / `22x22` in footer.
- **Wordmark**: Continuous inline text node `Lean<span class="brand-wordmark-light">Reps</span>`:
  - `Lean`: `#F2F4F5`, `font-weight: 700`
  - `Reps`: `#F2F4F5`, `font-weight: 400`, `opacity: 0.75`

---

## Public Assets Inventory (`public/`)

| File | Purpose |
| :--- | :--- |
| `public/app-store-badge.svg` | Apple App Store download badge |
| `public/google-play-badge.svg` | Google Play badge asset (reserved for Play Store launch) |
| `public/og-image.png` | Default Open Graph & schema image (`1200x630`) |
| `public/apple-touch-icon.png` | `180x180` icon (also referenced as `Organization.logo`) |
| `public/favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png` | Site favicons |
| `public/robots.txt` | Crawler rules & sitemap URL |
| `public/CNAME` | Custom domain (`leanreps.com`) |
| `public/.nojekyll` | Disables Jekyll processing on GitHub Pages |
