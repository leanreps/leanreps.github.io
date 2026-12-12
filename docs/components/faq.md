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
- **CTA Button**: `Email Support`
- **Contact Caption**: `support@leanreps.com • Replies within 24h`

### Accordion FAQ Items (16 `<details class="faq-item">` items)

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
6. **Q:** `Which push-ups does it support?`
   **A:** `Standard push-ups, front view, right now. Incline, knee, and diamond variations are next, followed by squats and other bodyweight movements.`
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

---

## Links, Interactive Behavior & Structured Data

- **Email CTA Link**: `mailto:support@leanreps.com?subject=LeanReps%20Support%20Request`
- **Accordion Behavior**: Native HTML `<details>` / `<summary>` disclosure elements with custom chevron SVG rotation (`180deg`), hover state, and `[open]` `#AAEC58` border accent defined in component-scoped `<style>`.
- **JSON-LD Schema**: Emits `<script type="application/ld+json">` inside `<section id="faq">` with `@type: "FAQPage"` containing `mainEntity` mapped directly from the `faqs` array.

---

## Layout & Responsive Behavior

- **Section Wrapper (`#faq.section-pad`)**: `max-width: 960px`, `margin: 0 auto`, `padding: 112px 32px 0`.
- **Breakpoints**:
  - `<= 768px` (component `<style>`): `.support-card` stacks vertically (`flex-direction: column`, `padding: 24px 20px`), `.support-action-box` aligns left, `.support-mail-btn` spans `100%` width.
  - `<= 640px`: Global `.section-pad` (`padding: 72px 20px 0`) and `.section-title` (`32px`); component `<style>` adjusts `<summary>` padding to `18px 20px` (`15px` font) and answer padding to `0 20px 18px` (`14px` font).

---

## Consistency Rules & Invariants

- Preserve `id="faq"` on the `<section>` element for `Nav.astro`.
- **CRITICAL SYNC RULE**: The exact same 16-item `faqs` array and `FAQPage` JSON-LD generator exist in `src/pages/support/index.astro`. Any addition, removal, or wording edit to FAQs must be applied identically to both `src/components/Faq.astro` and `src/pages/support/index.astro`, as well as `docs/components/faq.md` and `docs/pages/support.md`.
- Keep OS requirements (`Android 8.0` and `iOS 18.2`), setup distance (`about four feet away at floor level`), and `support@leanreps.com` aligned with `HowItWorks.astro`, `src/pages/index.astro` schema, and `src/pages/support/index.astro`.
