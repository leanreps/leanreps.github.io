## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Website Documentation & Consistency

The `docs/` directory is the canonical source of truth for the LeanReps website (`https://leanreps.com`). Every page, layout token, component, visible string, link, and structured-data invariant is documented independently:

- [Documentation Index](docs/README.md)
- [Design System & Layout](docs/design-system.md)
- [Website TODO](docs/todo.md)
- Component Specs: [Nav](docs/components/nav.md), [Hero](docs/components/hero.md), [How It Works](docs/components/how-it-works.md), [Form Scoring](docs/components/form-scoring.md), [Streak](docs/components/streak.md), [Progress & Privacy](docs/components/progress-privacy.md), [FAQ](docs/components/faq.md), [CTA](docs/components/cta.md), [Footer](docs/components/footer.md)
- Page Specs: [Home](docs/pages/home.md), [Support](docs/pages/support.md), [Privacy Policy](docs/pages/privacy-policy.md)

### Mandatory Rules for Every Change

1. **Read Docs Before Editing**: Before changing any file under `src/`, read `docs/README.md`, `docs/design-system.md`, and the matching `docs/components/*.md` or `docs/pages/*.md` spec.
2. **Keep Code & `docs/` Strictly Synchronized**:
   - Every change to visible copy, stats, UI mockups, links, metadata/JSON-LD, layout structure, or responsive breakpoints in `src/` MUST also update the corresponding file(s) in `docs/` in the same change.
   - When implementing a change requested against a `docs/` file, update the source file(s) so visible content, links, and behavior match the doc verbatim.
   - If you add a new component or page under `src/`, create a matching independent spec in `docs/components/` or `docs/pages/` and register it in `docs/README.md` and `AGENTS.md`.
3. **Verify Cross-Site Invariants**:
   - **Anchors**: Keep `Nav.astro` anchor links (`#how`, `#rep-scoring`, `#streak`, `#your-data`, `#faq`, `#cta`) aligned with section `id` attributes on `src/pages/index.astro`.
   - **Trailing Slashes**: Keep trailing slashes on all internal routes (`/support/`, `/privacypolicy/`, `/#how`) to match `trailingSlash: 'always'` in `astro.config.mjs`.
   - **Shared Brand Facts**: Keep OS support (`iOS 18.2+`, `Android 8.0+`), App Store URL (`https://apps.apple.com/in/app/leanreps/id6813911526`), emails (`support@leanreps.com`, `privacy@leanreps.com`), official social profiles (`https://x.com/Lean_Reps` / `@Lean_Reps`, `https://www.youtube.com/@Lean_Reps`), scored dimensions (`Form`, `Depth`, `Tempo`, with `Depth`/`Elbow tuck`/`Tempo` in the `FormScoring.astro` example mockup), and on-device privacy claims aligned across all components, pages, and JSON-LD schemas.
   - **FAQ Parity**: Keep FAQ items and `FAQPage` JSON-LD synchronized between `src/components/Faq.astro` and `src/pages/support/index.astro` (and their docs).
   - **Subpage Nav & Footer Awareness**: `src/pages/support/index.astro` and `src/pages/privacypolicy/index.astro` currently inline their own `<nav>`, while all pages share `src/components/Footer.astro`; check both subpages alongside `Nav.astro` when updating shared header details.
4. **Build Verification**: Run `npm run build` after website changes to verify clean Astro compilation and sitemap output.
5. **TODO Maintenance (`docs/todo.md`)**: Check `docs/todo.md` when starting or wrapping up work; whenever any TODO item is finished, delete that completed part from `docs/todo.md` in the same change.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
