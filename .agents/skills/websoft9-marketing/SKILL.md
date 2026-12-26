---
name: websoft9-marketing
description: Compose localized Websoft9 marketing pages with reusable sections.
---

Read `/product/foundations/internationalization/` and `/marketing/patterns/localization/` in the matching release. Verify the promise, localized destination, image rights and metadata for each market.

Use the approved definition and campaign headline in `/brand/guidelines/introduction/`. Follow `/brand/editorial/voice/`, `/brand/editorial/style/` and `/resources/ui-contexts/`. The corresponding MDX files live under `docs/` in the checkout and installation kit. Verify support in the intended release. Reserve `/brand/guidelines/values/` for Websoft9 design values. Switch to Product UI before configuration, payment or irreversible operations.

Read approved content and routes first. Require `@fontsource-variable/inter` (or equivalent Inter font files) and import it before `@websoft9/styles/theme.css`. Use a single H1 in Hero, then FeatureGrid, Pricing, FAQ and CTA as needed from @websoft9/blocks. Wrap in data-w9="marketing". Use a real link for navigation, a button for actions. Bind plans, pricing periods and claims to supplied data. Preserve CMS locale fallbacks, heading order and canonical URLs. Check long English titles, Chinese punctuation, image alt text, mobile stacking and every CTA destination.
