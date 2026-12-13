# Android Waitlist Page (`src/pages/android/index.astro`)

- **Route**: `/android/`
- **Canonical URL**: `https://leanreps.com/android/`
- **Source File**: `src/pages/android/index.astro`

---

## Layout Props & SEO Metadata

Passed to `src/layouts/Layout.astro`:

- **`title`**: `LeanReps for Android (Coming Soon) — Early Access Waitlist`
- **`description`**: `LeanReps is coming soon to Android 8.0+. Join the waitlist to get notified at launch or request early closed beta access for automatic camera rep counting and form coaching.`
- **`canonicalUrl`**: `https://leanreps.com/android/`
- **`schema`**: `BreadcrumbList` (`Home` → `Android Waitlist`).

---

## Exact Visible Content

1. **Shared Header**: [`Nav`](../components/nav.md) (`variant="subpage"`).
2. **Hero**:
   - Eyebrow: `Android 8.0+ • Coming Soon`
   - Heading (`<h1>`): `LeanReps for Android`
   - Subtitle: `Automatic camera rep counting and real-time form coaching are on the way to Android. Leave your email to get notified on launch day or request early closed beta access.`
3. **Waitlist CTA Card**:
   - Heading (`<h2>`): `Join the Android Waitlist`
   - Primary CTA Button (`.btn-lime`): `Join Waitlist Form →` -> `ANDROID_WAITLIST_URL` (`https://forms.gle/jAqn8b8rJmwTPAMw8`, `target="_blank" rel="noopener noreferrer"`)
4. **3 Highlight Cards**:
   - `On-Device AI` (`100% Local Processing`)
   - `Movements` (`All 6 Bodyweight Exercises`)
   - `Available Today` (`Also Have an iPhone or iPad?` -> `APP_STORE_URL`)
5. **Shared Footer**: [`Footer`](../components/footer.md) (`active="android" showHomeLink compact`).
