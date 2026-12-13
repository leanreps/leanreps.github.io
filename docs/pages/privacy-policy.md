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
- **`schema`**: `BreadcrumbList` (`Home` → `Privacy Policy`).

---

## Page Structure

1. Shared [`Nav`](../components/nav.md) (`variant="subpage"`)
2. Hero header (`Privacy Policy for LeanReps`, `Last Updated: September 4, 2026`, intro paragraph)
3. 6 policy sections (`01` Information Collection and Use, `02` Service Providers, `03` Data Retention and Deletion, `04` Children’s Privacy, `05` Changes to This Privacy Policy, `06` Contact Us with `privacy@leanreps.com`)
4. Shared [`Footer`](../components/footer.md) (`active="privacy" showHomeLink compact`)

---

## Consistency Rules & Invariants

- Whenever privacy practices, analytics tools, account features, or local storage behavior change on the product or landing page, update this policy and its `Last Updated:` date together with `docs/pages/privacy-policy.md`.
- Preserve `mailto:privacy@leanreps.com` in Section 06 and trailing slashes on `/`, `/android/`, `/privacypolicy/`, and `/support/`.
