# Support & FAQ Page (`src/pages/support/index.astro`)

- **Route**: `/support/`
- **Canonical URL**: `https://leanreps.com/support/`
- **Source File**: `src/pages/support/index.astro`

---

## Layout Props & SEO Metadata

Passed to `src/layouts/Layout.astro`:

- **`title`**: `Support & FAQ — LeanReps`
- **`description`**: `Customer Support and Frequently Asked Questions for LeanReps. Contact our team, get troubleshooting assistance, and discover how to get the most out of your workouts.`
- **`canonicalUrl`**: `https://leanreps.com/support/`
- **`schema`**: `FAQPage` JSON-LD generated from the 16-item `faqs` array.

---

## Exact Visible Content

### 1. Inline Sticky Navigation Bar
*(Not imported from `Nav.astro`)*
- **Left Brand Link** (`href="/"`): `28x28` SVG brand mark + `20px` `LeanReps` wordmark
- **Right Back Link** (`href="/"`, `#AAEC58`): `← Back to Home`

### 2. Hero Header
- **Eyebrow** (uppercase): `Support & Help Center`
- **Page Heading (`<h1>`)**: `How can we help you?`
- **Subtitle**:
  > Whether you need assistance with rep counting, have a question about device setup, or want to suggest new features, our team is ready to assist.

### 3. Primary Contact Card (`.support-hero-card`)
- **Heading (`<h2>`)**: `Email Customer Support`
- **Description**:
  > Send us an email with details about your inquiry, bug report, or feedback. We respond directly to every user inquiry.
- **Status Indicator**: `Average response time: within 24 hours` (`within 24 hours` in `<strong>`)
- **Primary Button (`.support-mail-btn`)**: `Email Support` -> `mailto:support@leanreps.com?subject=LeanReps%20Support%20Request`
- **Direct Email Line**: `Direct: support@leanreps.com` (`support@leanreps.com` -> `mailto:support@leanreps.com`)

### 4. Info & Compatibility Cards (`.support-info-grid`, 3 cards)
1. **Compatibility**
   - Heading (`<h3>`): `Platform Requirements`
   - Body: `LeanReps runs on iOS 18.2+ and Android 8.0+. Standard device cameras are fully supported with zero extra hardware needed.`
2. **Privacy First**
   - Heading (`<h3>`): `100% Local On-Device`
   - Body: `Camera frames are analyzed in real time on your phone and discarded immediately. No video is ever stored or transmitted.`
3. **Resources**
   - Heading (`<h3>`): `Helpful Links`
   - Links:
     - `Privacy Policy →` (`/privacypolicy/`)
     - `How It Works Guide →` (`/#how`)
     - `Updates on X →` (`https://x.com/Lean_Reps`)

### 5. FAQ Section
- **Eyebrow** (uppercase): `Knowledge Base`
- **Heading (`<h2>`)**: `Frequently Asked Questions`
- **Subtitle**: `Everything you need to know about workout counting, privacy, and device setup.`
- **Accordion Items (16 `<details class="faq-item">` items)**:
  1. **Q:** `How do I get in touch with customer support?`
     **A:** `You can email our team directly at support@leanreps.com. Whether you need help setting up your phone, have encountered a bug, or want to suggest new exercise movements, we are here to help and typically respond within 24 hours.`
  2. **Q:** `Does it really count every rep?`
     **A:** `Yes, and it's watching your body, not a timer. If a rep doesn't reach depth it still counts, but it pulls your depth score down — that's the point.`
  3. **Q:** `What if it miscounts?`
     **A:** `It can, mostly when your whole body isn't in frame or the room is very dark. Reframe and it recovers. There is no manual mid-set editing — just reframe and keep going.`
  4. **Q:** `How do I set up my phone?`
     **A:** `Prop it about four feet away at floor level, landscape, whole body in frame. A countdown gives you time to get down and set.`
  5. **Q:** `Do I need a tripod?`
     **A:** `No. Lean it against a wall, a water bottle, a shoe. It just needs to sit still and see all of you.`
  6. **Q:** `Which movements does it support?`
     **A:** `LeanReps supports multiple bodyweight movements — including push-ups, squats, and more — with new variations added regularly.`
  7. **Q:** `Does it work in a dark room?`
     **A:** `It needs enough light to clearly see your body outline. Normal indoor room lighting or daylight is plenty, but pitch darkness won't work.`
  8. **Q:** `Is my video recorded or uploaded?`
     **A:** `No. Frames are processed on your device and discarded immediately. Nothing is saved, nothing is sent, and there's no server to send it to.`
  9. **Q:** `Do I need an account?`
     **A:** `No account, no email, no login. Open it and start.`
  10. **Q:** `Does it work offline?`
      **A:** `Yes. Everything runs on your phone, so airplane mode is fine.`
  11. **Q:** `Which phones does it work on?`
      **A:** `LeanReps supports devices running Android 8.0 and above, as well as iOS 18.2 and newer.`
  12. **Q:** `Will it drain my battery?`
      **A:** `Very little — typically around 1–2% for a standard 10–15 minute workout session.`
  13. **Q:** `Is it free?`
      **A:** `LeanReps is completely free during our initial rollout while we bring the system to production grade with real users. You get full access to all features with zero ads and no credit card required. Once we reach our target standards and build our core community, we plan to introduce paid options.`
  14. **Q:** `Do I need a watch or any other hardware?`
      **A:** `No. Just your phone.`
  15. **Q:** `What happens to my history if I get a new phone?`
      **A:** `Your workout history is stored strictly on your local device for privacy. We are working on a local data export and transfer feature for an upcoming update.`
  16. **Q:** `Do I need headphones for the voice cues?`
      **A:** `No, your phone's built-in speaker is plenty. Voice cues can be toggled on or off per exercise in Settings, and you can also adjust default values and targets for each exercise.`

### 6. Footer (`Footer.astro`)
*(Uses shared [`Footer`](../components/footer.md) with `active="support" showHomeLink compact`)*
- **Left**: `22x22` SVG brand mark + `14px` `LeanReps` wordmark + `© {year} LeanReps. All rights reserved`
- **Right Links**:
  - `Home` -> `/` (`#8b99b0`)
  - `Privacy` -> `/privacypolicy/` (`#8b99b0`)
  - `Support` -> `/support/` (active highlight `#AAEC58`)
  - `@Lean_Reps` -> `https://x.com/Lean_Reps`
  - `YouTube` -> `https://www.youtube.com/@Lean_Reps`

---

## Layout & Page-Scoped Styles

- `<main>`: `flex: 1; max-width: 920px; margin: 0 auto; padding: 64px 32px 80px; width: 100%`.
- `<style>` block handles `<summary>` marker removal, `.faq-item` hover/open styling, `.support-mail-btn:hover`, `@media (max-width: 768px)` (`.support-hero-card` padding `28px 22px`), and `@media (max-width: 640px)` accordion padding/font sizing.
- Uses global `.nav-inner` and `.footer-inner` rules from `Layout.astro` (so `.nav-inner` padding changes to `14px 20px` and `.footer-inner` stacks at `<= 640px`).

---

## Consistency Rules & Invariants

- **CRITICAL SYNC RULE**: Keep the 16 `faqs` items identical to `src/components/Faq.astro` (`docs/components/faq.md`).
- Keep `iOS 18.2+`, `Android 8.0+`, `support@leanreps.com`, and `within 24 hours` SLA aligned with `src/pages/index.astro` schema and `Faq.astro`.
- Preserve trailing slashes on `/`, `/privacypolicy/`, `/support/`, and `/#how`.
