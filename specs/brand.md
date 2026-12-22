# Brand and visual assets

The [Pajamas brand introduction](https://design.gitlab.com/brand-introduction) informed the separation of voice, assets and visual guidance. Websoft9 uses its own artwork, typography and terminology. The `brand.*` entries in [design-rules.json](design-rules.json) supply the bilingual identity toolkit (`#brand-system`) and marketing guidance (`#brand-ui`). Keep `#brand` as the permanent logo download page.

## Mission, vision and culture

Use the four statements from [About Websoft9](https://www.websoft9.com/about-us) stored in `culture.statements`. The Chinese original combines mission and vision. Keep that grouping and label English translations as working copy. Check the source before publishing corporate copy. The following are design interpretations:

- Accessibility of cloud technology: show prerequisites and costs before commitment.
- Connection and integration: distinguish publisher, platform and infrastructure responsibilities.
- Long-term commitment: preserve workflows during upgrades and provide recovery paths.

## Identity and voice

Write **Websoft9** in both languages. Distinguish the platform from the software it hosts. For example, “Deploy PostgreSQL on your server with Websoft9” identifies the app, environment and platform. Avoid inventing publisher relationships or guarantees.

| Context | Emphasis | Example |
|---|---|---|
| Website | Outcome the visitor can verify | Deploy an app on your own server |
| Marketplace | Destination or next decision | Choose a version |
| Console | Affected resource and safe action | Port 443 is in use. Choose another port. |
| Documentation | Reproducible step and expected result | Open Logs. The latest deployment appears first. |

Check every claim against the product, CMS or approved offer. Follow [content guidance](content.md) for error messages and localization.

## Style and formatting

Use sentence case for English headings, navigation and actions. Keep Websoft9, PostgreSQL, API and CPU in their established forms. Preserve identifiers such as `DB_HOST` verbatim. Use full sentences for instructions and parallel verbs for steps. Choose localized punctuation and keep units precise. See `#brand-style` for bilingual examples and [Pajamas capitalization](https://design.gitlab.com/brand-messaging/style-formatting#capitalization) for the reference.

## Logo

`packages/brand/websoft9.svg` comes from the website's `source/src/assets/images/logo/w9.svg`. `mark.svg` preserves the original symbol and gradient. Use the horizontal logo on light backgrounds. On dark backgrounds, pair the symbol with high-contrast text. Leave about a quarter of the symbol's width between it and adjacent text. Preserve the aspect ratio. Use an empty `alt` attribute when the brand name appears beside the image.

## Color

Use `#294fe4` (blue-600) as the primary interface color in light mode and `#92b4ff` in dark mode. Keep the original logo gradient. Pair `primary` with `on-primary` for prominent actions. Use `ink` for body text and `muted` for supporting text. Avoid the legacy website color `#086AD8` in new components. Communicate product status with text, icons and semantic colors together.

## Typography and imagery

The documentation site serves Inter Variable locally. Components fall back to system fonts, including PingFang SC and Microsoft YaHei for Chinese. Use 16px body text, 14px for dense information and a paragraph line height of 1.6–1.72. Allow long Chinese headings to wrap and avoid tight letter spacing or uppercase transformations. Set code and logs in a monospace font.

Use Lucide icons at 16, 20 or 24px. Use authentic application imagery and keep licensing records. The layered illustration on the documentation homepage lives in `apps/docs/app/Art.tsx`.

## Asset review

- Check the horizontal logo and symbol against both backgrounds. Keep the artwork separate from partner marks; never recolor, stretch or add a shadow. See [trademark terms](../packages/brand/README.md).
- Capture a real workflow with sample data. Record product version, locale, source and usage rights alongside the asset. Review the full frame for private data before publishing.
- Use arrows and labels to explain dependencies in diagrams. Provide the conclusion in text. Mark decorative illustrations as hidden from assistive technology.
- For motion, show one transition at a time, caption narration and supply a still result. Verify the same information remains available with reduced motion.

## Design tools

Import `@websoft9/tokens/design.json` using the DTCG format. Map the `light` and `dark` groups to modes of the same semantic variables. Import color scales, dimensions and fonts by group. External Figma files are maintained separately.
