# Support & FAQ Page (`src/pages/support/index.astro`)

- **Route**: `/support/`
- **Canonical URL**: `https://leanreps.com/support/`
- **Source File**: `src/pages/support/index.astro`

---

## Layout Props & SEO Metadata

Passed to `src/layouts/Layout.astro`:

- **`title`**: `Support, Setup Guide & FAQ — LeanReps`
- **`description`**: `Customer support, phone setup tips, and FAQs for LeanReps. Learn how to frame upright or landscape workouts, troubleshoot rep counting, and contact our team.`
- **`canonicalUrl`**: `https://leanreps.com/support/`
- **`schema`**: `@graph` containing `BreadcrumbList` (`Home` → `Support & FAQ`) and `FAQPage` generated from all 16 items in `FAQS` (`src/data/faqs.ts`).

---

## Exact Visible Content

### 1. Shared Navigation (`Nav.astro` with `variant="subpage"`)
- Brand mark + `← Back to Home` (`/`).

### 2. Hero Header
- **Eyebrow**: `Support & Help Center`
- **Heading (`<h1>`)**: `How can we help you?`
- **Subtitle**: `Whether you need assistance with rep counting, have a question about device setup, or want to suggest new features, our team is ready to assist.`

### 3. Primary Contact Card (`.support-hero-card`)
- `Email Customer Support` -> `mailto:support@leanreps.com?subject=LeanReps%20Support%20Request` (`within 24 hours` SLA).

### 4. Info & Compatibility Cards (`.support-info-grid`)
1. **Compatibility (`Platform Requirements`)**: `LeanReps is available now on iOS 18.2+, with Android 8.0+ coming soon. Standard device cameras work with zero extra hardware.` + link `Android waitlist →` (`/android/`).
2. **Privacy First (`100% Local On-Device`)**: Camera frames analyzed in real time and discarded immediately; no video stored or transmitted.
3. **Resources (`Helpful Links`)**: `Privacy Policy →` (`/privacypolicy/`), `How It Works Guide →` (`/#how`), `Supported Exercises →` (`/#exercises`), `Updates on X →` (`https://x.com/Lean_Reps`).

### 5. Phone Framing & Troubleshooting Section (`Quick Setup Checklist`)
- 3 concise setup cards:
  1. `Upright or Landscape` — Both orientations supported, ~4 feet away at floor level, whole body in frame.
  2. `Floor vs. Standing Moves` — Floor lean for push-ups and plank shoulder taps; full head-to-toe clearance for squats, lunges, jumping jacks, and knee raises.
  3. `Lighting & Permissions` — Normal room lighting without harsh backlighting; verify Camera access in device Settings if feed stays blank.

### 6. Knowledge Base (`Frequently Asked Questions`)
- Renders all 16 `<details class="faq-item">` items from `FAQS` in `src/data/faqs.ts`.

### 7. Footer (`Footer.astro` with `active="support" showHomeLink compact`)

---

## Consistency Rules & Invariants

- All 16 FAQ items and `FAQPage` JSON-LD are sourced from `src/data/faqs.ts`.
- Keep OS availability (`iOS 18.2+` live, `Android 8.0+` coming soon), setup orientation (`upright or landscape`), 6 supported exercises, and `support@leanreps.com` aligned with `src/data/site.ts`.
