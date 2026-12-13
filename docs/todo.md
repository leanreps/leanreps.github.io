# Website TODO

> **Maintenance Rule**: Whenever a TODO item below is completed and verified, delete the finished item (or its completed section) from this file in the same change.
>
> **Execution Order**: Complete Phases 1–3 below first in chronological sequence, then proceed to Phase 4 (YouTube Video SEO, off-page launches, and review schema), and finally Phase 5 (App Store Connect listing updates).

---

## 1. Phase 1 Wrap-Up: Build Verification & Search Consoles (Do First)

1. **Verify build & deploy**:
   - Run `npm ci && npm run build && npm run preview` locally (or push to `main` via `.github/workflows/deploy.yml`) and verify `/`, `/support/`, `/privacypolicy/`, `/android/`, `/404.html`, and `/sitemap-index.xml` → `/sitemap-0.xml`.
2. **Check Google Form waitlist settings (`https://forms.gle/jAqn8b8rJmwTPAMw8`)**:
   - Confirm **Limit to 1 response** is **Off** (avoids requiring Google login) and submit one test entry.
3. **Connect & verify Google Search Console (GSC) and Bing Webmaster Tools**:
   - Verify `leanreps.com` in GSC via DNS `TXT` record, submit `https://leanreps.com/sitemap-index.xml`, and run **URL Inspection → Request Indexing** on `/`, `/support/`, `/privacypolicy/`, and `/android/`.
   - Import the verified site into Bing Webmaster Tools, confirm `sitemap-index.xml`, and submit updated URLs under **URL Submission**.

---

## 2. Phase 1 Follow-Up: Real App Screenshots & `MobileApplication.screenshot`

1. **Export 3–4 clean in-app screenshots**:
   - Capture or crop screenshots without personal status/navigation bars covering the Exercise Picker, Active Rep Counter, Post-Set Form Cue & Score breakdown, and Streak/Progress view.
2. **Compress & place under `public/screenshots/`**:
   - Export as WebP/PNG with explicit `width`, `height`, and descriptive `alt` text, and display real product screenshots on `/`.
3. **Update `MobileApplication.screenshot` schema in `src/pages/index.astro`**:
   - Replace `https://leanreps.com/og-image.png` with the array of real product screenshot URLs.
4. **Sync docs, build & re-index**:
   - Update `docs/pages/home.md` and `docs/design-system.md`, run `npm run build`, and request re-indexing for `/` in GSC and Bing.

---

## 3. Phase 2: Dedicated Landing Pages & Multi-Page Navigation

1. **Build `/exercises/` hub & 6 equal-footing movement pages**:
   - Create `src/pages/exercises/index.astro` plus individual pages powered by shared movement data (`src/data/exercises.ts` or Content Collection):
     - `/exercises/push-ups/`
     - `/exercises/squats/`
     - `/exercises/jumping-jacks/`
     - `/exercises/standing-knee-raises/`
     - `/exercises/plank-shoulder-taps/`
     - `/exercises/lunges/`
   - Link each card in `src/components/ExercisesGrid.astro` to its corresponding `/exercises/<slug>/` route.
2. **Build feature differentiator pages**:
   - `/form-tracker/` (Depth & Range of Motion, Alignment & Joint Safety, Cadence & Tempo, and single-cue coaching).
   - `/privacy/` (non-legal plain-English explainer of RAM-only on-device camera processing, linking to `/privacypolicy/`).
3. **Upgrade `Nav.astro` & `Footer.astro` internal linking**:
   - Update `Nav.astro` with top-level links (`Exercises`, `Form Tracker`, `Privacy`, `Support`, `Get the app`) plus a zero-JS `<details>` mobile drawer for `<= 780px`.
   - Upgrade `Footer.astro` to a multi-column link layout covering `App`, `Exercises`, and `Support & Legal`.
4. **Sync docs, schema, build & submit URLs**:
   - Add `BreadcrumbList` JSON-LD on all new pages, update `docs/` + `AGENTS.md`, run `npm run build`, and submit new URLs in GSC and Bing Webmaster Tools.

---

## 4. Phase 3: Topic Cluster Guides (`/guides/`) & AI Search Readiness

1. **Create Astro Content Collection for `/guides/`**:
   - Set up `src/content/guides/`, `/guides/` index page, and `/guides/[...slug].astro` emitting `Article` + `BreadcrumbList` JSON-LD and `<lastmod>`:
     - **Cross-exercise setup & mechanics guides**: phone positioning (upright vs. landscape for standing & floor moves), camera AI vs. watches vs. manual trackers, why depth/alignment/tempo beat half-reps, on-device AI vs. cloud video fitness apps.
     - **Balanced technique guides**: form and cue guides across all 6 live exercises (`Push-ups`, `Squats`, `Jumping jacks`, `Standing knee raises`, `Plank shoulder taps`, `Lunges`).
2. **Add `public/llms.txt`**:
   - Summarize LeanReps, all 6 live exercises, platform availability (`iOS 18.2+`, `Android 8.0+` coming soon), on-device privacy architecture, and canonical links.
3. **Sync docs, build & submit URLs**:
   - Update `docs/` + `AGENTS.md`, run `npm run build`, and submit `/guides/` URLs in GSC and Bing Webmaster Tools.

---

## 5. Phase 4: Video SEO, Off-Page Authority & Review Schema (Do After Phases 1–3)

Target YouTube channel: `https://www.youtube.com/@Lean_Reps`

1. **Publish initial demo/setup video on YouTube**:
   - Record and upload a short (30–60s) video demonstrating how to prop the phone (~4 feet away at floor level, upright or landscape, whole body in frame), automatic hands-free rep counting across movements, and post-set form/depth/tempo scoring.
2. **Add privacy-safe video demo card in `src/components/HowItWorks.astro` (`#how`)**:
   - Place a lightweight click-to-play demo card / static poster facade below the 3 step cards (`01`–`03`) that only loads `https://www.youtube-nocookie.com/embed/<VIDEO_ID>` (or opens YouTube) on user click so initial page load preserves zero third-party requests and zero tracking cookies. Embed movement demos on `/exercises/<slug>/` where available.
3. **Add `VideoObject` JSON-LD schema in `src/pages/index.astro`**:
   - Add a `VideoObject` node to the homepage `@graph` schema (`name`, `description`, `thumbnailUrl`, `uploadDate`, `duration`, `contentUrl`, `embedUrl`, and `publisher: { "@id": "https://leanreps.com/#organization" }`).
4. **Add contextual YouTube tutorial links**:
   - Add `Setup & Form Demos on YouTube →` inside the `Resources` card on `src/pages/support/index.astro`.
5. **Off-page launches & community citations**:
   - Publish on Product Hunt, Hacker News (`Show HN` focused on 100% on-device pose estimation), Indie Hackers, BetaList, AlternativeTo, and share helpful demos in `r/bodyweightfitness` and `r/calisthenics`.
6. **Add App Store review schema**:
   - Add `aggregateRating` to `MobileApplication` JSON-LD in `src/pages/index.astro` once verified App Store ratings accumulate.
7. **Sync docs, build & re-index**:
   - Update `docs/components/how-it-works.md`, `docs/pages/home.md`, and `docs/pages/support.md`, remove completed items from `docs/todo.md`, run `npm run build`, and request re-indexing in GSC and Bing.

---

## 6. Phase 5: App Store Connect Listing Alignment & ASO (Do Last)

1. **Align App Store Connect copy**:
   - Update the App Store listing subtitle, description, and screenshots to cover all 6 live exercises (`Push-ups`, `Squats`, `Jumping jacks`, `Standing knee raises`, `Plank shoulder taps`, `Lunges`) and both upright and landscape phone setup so App Store Connect and `leanreps.com` stay aligned.
