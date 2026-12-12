# Privacy Policy Page (`src/pages/privacypolicy/index.astro`)

- **Route**: `/privacypolicy/`
- **Canonical URL**: `https://leanreps.com/privacypolicy/`
- **Source File**: `src/pages/privacypolicy/index.astro`

---

## Layout Props & SEO Metadata

Passed to `src/layouts/Layout.astro`:

- **`title`**: `Privacy Policy — LeanReps`
- **`description`**: `Privacy Policy for the LeanReps mobile application operated by The LeanReps Team. Learn how on-device camera processing and workout data are handled.`
- **`canonicalUrl`**: `https://leanreps.com/privacypolicy/`
- **`schema`**: None

---

## Exact Visible Content

### 1. Inline Sticky Navigation Bar
*(Not imported from `Nav.astro`)*
- **Left Brand Link** (`href="/"`): `28x28` SVG brand mark + `20px` `LeanReps` wordmark
- **Right Back Link** (`href="/"`, `#AAEC58`): `← Back to Home`

### 2. Hero Header
- **Page Heading (`<h1>`)**: `Privacy Policy for LeanReps`
- **Last Updated Stamp**: `Last Updated: September 4, 2026`
- **Introduction**:
  > The LeanReps Team ("we," "our," or "us") operates the **LeanReps** mobile application. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service.

### 3. Policy Sections (`01`–`06`)

#### `01` `Information Collection and Use`
> While using LeanReps, we prioritize your privacy by processing data locally. We do not require account registration or any personal identification to use the app.

- **Camera and Video Data:** `We require access to your device's camera to count your repetitions, measure range of motion, and score form and tempo. Important: All image and pose processing happens locally on your device. We do not upload, store, stream, or share your photos or camera feed to the cloud or our servers.`
- **No Account Data:** `We do not collect names, email addresses, passwords, phone numbers, or social media profiles.`
- **No Diagnostic Data:** `We currently do not use any third-party crash reporting or usage analytics tools. Your app activity remains entirely on your device.`

#### `02` `Service Providers`
> Because we process all functionality on-device and do not use third-party analytics, we do not share any data with external service providers for tracking or diagnostic purposes. We rely solely on the native **Apple App Store** and **Google Play Services** for basic app delivery, distribution, and security across supported mobile devices.

#### `03` `Data Retention and Deletion`
- **Retention:** `Since we do not collect personal identifiers or maintain user accounts, we do not retain your personal data in a central database.`
- **User Control:** `All workout history, session counts, and streak data are stored locally on your device. Deleting the app will remove any locally stored cached data.`

#### `04` `Children’s Privacy`
> Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you are aware that your child has provided us with personal data, please contact us so that we will be able to take necessary actions.

#### `05` `Changes to This Privacy Policy`
> We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top.

#### `06. Contact Us` *(Lime Callout Card)*
- **Heading (`<h2>`)**: `06. Contact Us`
- **Prompt**: `If you have any questions about this Privacy Policy, please contact us:`
- **Contact Pill**: `By email:` `privacy@leanreps.com` (`mailto:privacy@leanreps.com`)

### 4. Footer (`Footer.astro`)
*(Uses shared [`Footer`](../components/footer.md) with `active="privacy" showHomeLink compact`)*
- **Left**: `22x22` SVG brand mark + `14px` `LeanReps` wordmark + `© {year} LeanReps. All rights reserved`
- **Right Links**:
  - `Home` -> `/` (`#8b99b0`)
  - `Privacy` -> `/privacypolicy/` (active highlight `#AAEC58`)
  - `Support` -> `/support/` (`#8b99b0`)
  - `@Lean_Reps` -> `https://x.com/Lean_Reps`
  - `YouTube` -> `https://www.youtube.com/@Lean_Reps`

---

## Layout & Styling

- `<main>`: `flex: 1; max-width: 860px; margin: 0 auto; padding: 64px 32px 80px; width: 100%`.
- Sections `01`–`05`: `background: rgba(255,255,255,.045)`, `border-radius: 24px`, `padding: 32px 30px`, `border: 1px solid rgba(255,255,255,.07)`.
- Section `06`: `background: #AAEC58`, `color: #0B0E11`, `border-radius: 24px`, `padding: 34px 32px`, with `#0B0E11` email pill (`color: #AAEC58`).
- Uses global `.nav-inner` and `.footer-inner` responsive rules from `Layout.astro`.

---

## Consistency Rules & Invariants

- Whenever privacy practices, analytics tools, account features, or local storage behavior change on the product or landing page (`ProgressPrivacy.astro`, `Faq.astro`, `support/index.astro`), update this policy and its `Last Updated:` date together with `docs/pages/privacy-policy.md`.
- Preserve `mailto:privacy@leanreps.com` in Section 06 and trailing slashes on `/`, `/privacypolicy/`, and `/support/`.
