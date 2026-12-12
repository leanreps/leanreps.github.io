# Website TODO

> **Maintenance Rule**: Whenever a TODO item below is completed and verified, delete the finished item (or its completed section) from this file in the same change.

---

## YouTube Video & Video SEO Integration (Phase 2 — Deferred until video is published)

Target channel: `https://www.youtube.com/@Lean_Reps`

1. **Publish initial demo/setup video on YouTube**:
   - Record and upload a short (30–60s) video demonstrating how to prop the phone (~4 feet away at floor level, landscape, whole body in frame), automatic hands-free rep counting, and post-set form/depth/tempo scoring.
2. **Add privacy-safe video demo card in `src/components/HowItWorks.astro` (`#how`)**:
   - Place a lightweight click-to-play demo card / static poster facade below the 3 step cards (`01`–`03`) that only loads `https://www.youtube-nocookie.com/embed/<VIDEO_ID>` (or opens YouTube) on user click so initial page load preserves zero third-party requests and zero tracking cookies.
3. **Add `VideoObject` JSON-LD schema in `src/pages/index.astro`**:
   - Add a `VideoObject` node to the homepage `@graph` schema (`name`, `description`, `thumbnailUrl`, `uploadDate`, `duration`, `contentUrl`, `embedUrl`, and `publisher: { "@id": "https://leanreps.com/#organization" }`) to unlock Google Video Rich Results and YouTube-to-site ranking reinforcement.
4. **Add contextual YouTube tutorial links**:
   - Add `Setup & Form Demos on YouTube →` inside the `Resources` card on `src/pages/support/index.astro`.
   - Optionally reference the setup video in FAQ item #4 (`How do I set up my phone?`) or add a dedicated FAQ item across both `src/components/Faq.astro` and `src/pages/support/index.astro` (keeping both strictly identical).
5. **Sync docs and verify**:
   - Update `docs/components/how-it-works.md`, `docs/pages/home.md`, `docs/pages/support.md`, and `docs/components/faq.md` (if FAQs change), remove this completed item from `docs/todo.md`, and run `npm run build`.
