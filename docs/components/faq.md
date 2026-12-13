# FAQ Component (`Faq.astro`)

- **Source File**: `src/components/Faq.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: `#faq` (linked from `Nav.astro`)

---

## Exact Visible Content

### Section Header
- **Eyebrow** (uppercase): `Common Questions`
- **Section Heading (`<h2>`)**: `Frequently Asked Questions`
- **Subtitle**:
  > Quick answers about hands-free rep counting, device setup, on-device privacy, and compatibility.

### Direct Support Contact Card (`.support-card`)
- **Heading (`<h3>`)**: `Need direct help or have feedback?`
- **Description**:
  > Whether you are running into tracking issues, have questions about your form scores, or want to suggest new features — we’re here for you.
- **CTA Button**: `Email Support` -> `mailto:support@leanreps.com?subject=LeanReps%20Support%20Request`
- **Contact Caption**: `support@leanreps.com • Replies within 24h`

### Accordion FAQ Items (6 core items from `HOME_FAQS` in `src/data/faqs.ts`)
1. `Which movements does it support?`
2. `How do I set up my phone?`
3. `Does it really count every rep?`
4. `Is my video recorded or uploaded?`
5. `Which phones does it work on?`
6. `Is it free?`

### Bottom Knowledge Base CTA
- Outline button (`.btn-outline`): `View full setup guide & all 16 FAQs →` -> `/support/`

---

## Structured Data & Sync Rules

- `FAQPage` JSON-LD is intentionally emitted **only on `/support/`** (`src/pages/support/index.astro`) so `/` and `/support/` do not compete for identical FAQ rich results.
- All FAQ items live in `src/data/faqs.ts` (`HOME_FAQS` for `/`, `FAQS` for `/support/`).
- Preserve `id="faq"` on `<section>`.
