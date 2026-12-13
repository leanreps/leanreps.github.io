# Call-to-Action Banner Component (`Cta.astro`)

- **Source File**: `src/components/Cta.astro`
- **Used On**: Home page (`src/pages/index.astro`)
- **Section Anchor**: `#cta` (linked from `Nav.astro` "Get the app" button)

---

## Exact Visible Content

- **Banner Heading (`<h2>`)**: `Put the phone down and start counting reps.`
- **Subtitle**:
  > Free to start. No account, no wearable required. Just prop your phone and let LeanReps track your reps.
- **Download Badges**: Rendered via [`StoreBadges`](./store-badges.md) with `height={50} lazy playOnLime class="cta-buttons"`.

---

## Consistency Rules & Invariants

- Preserve `id="cta"` on the `<section>` element because `Nav.astro` ("Get the app") jumps to `/#cta`.
- Store URLs are managed centrally in `src/data/site.ts` via `StoreBadges.astro`.
