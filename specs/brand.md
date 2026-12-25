# Brand and visual assets

The [Pajamas brand introduction](https://design.gitlab.com/brand-introduction) informed the separation of voice, assets and visual guidance. Websoft9 uses its own artwork, typography and terminology. The `brand.*` entries in [design-rules.json](design-rules.json) supply the identity toolkit (`/brand/`) and marketing guidance (`/marketing/`). Apply [brand localization](internationalization.md) to campaign copy, imagery and destinations. Keep `/brand/logo/` as the permanent logo download page.

## Product positioning

**Websoft9 is a unified control panel for applications and infrastructure.**

**Websoft9 是集中管理应用与基础设施的控制面板。**

These are the approved definitions in `positioning.statement` in [design-rules.json](design-rules.json). Use `positioning.headline` for a shorter campaign heading. The product definition takes precedence over earlier website copy and the AppOS repository tagline. The corporate mission describes why the company exists. It has a separate source and translation policy.

| Management domain | Scope | A question to answer |
|---|---|---|
| Applications | Self-hosted applications, SaaS applications and AI applications | Who runs the app, how do I access it and what can I change? |
| Infrastructure | Servers, containers, storage, networks and cloud resources | Which applications depend on this resource and what will a change affect? |

Keep the introduction to these two domains. “Services” overlaps both. Use precise terms such as “database service” or “system service” in operational guidance. Describe APIs, Model Context Protocol (MCP) connections and Skills under integration and automation. A Skill can contain reusable instructions; an MCP server can expose tools. Keep these concepts distinct when describing what a person configures.

The scope describes product direction. Verify availability and permissions in the target release before publishing a feature claim. The [landing page example](../apps/docs/app/references/Landing.tsx) demonstrates a self-hosted workflow with sample servers. It does not establish SaaS or AI integration coverage.

### AppOS evidence and implications for future objects

Reviewed [AppOS at d25dbbd](https://github.com/Websoft9/AppOS/tree/d25dbbdef7f960ed1ee79380c52d2825b851fb67). Use this evidence for product examples and terminology. The two-domain positioning comes from Websoft9's product direction.

- The [product brief](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/specs/planning-artifacts/product-brief.md) separates long-lived app state from individual operations. The [PRD](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/specs/planning-artifacts/prd.md) connects lifecycle, resources and diagnostics. Show the affected app and infrastructure when explaining a failed change. A failed update alone does not establish that the running app is down.
- The [proposed resource taxonomy](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/specs/adr/resource-taxonomy-instance-connector.md) distinguishes a dependency, a provider account and a connector. An application may use an externally operated database. Do not infer ownership or require a customer-managed server for every application.
- The [connector page](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/web/src/routes/_app/_auth/resources/connectors.tsx) and [AI Skills page](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/web/src/routes/_app/_auth/_superuser/ai-assets.skills.tsx) illustrate distinct management tasks. A route, planned capability or architecture proposal alone is insufficient evidence of release availability.

## Mission, vision and culture

Use [About Websoft9](https://www.websoft9.com/about-us) and `culture.statements` for corporate context only. The earlier ecosystem description is preserved as a historical quotation. The Chinese original combines mission and vision. Keep that grouping and label English translations of corporate quotations as working copy. Check the source before publishing corporate copy. The following are design interpretations:

- Accessibility of cloud technology: show prerequisites and costs before commitment.
- Connection and integration: distinguish the panel, application publisher and infrastructure operator responsibilities.
- Long-term commitment: preserve workflows during upgrades and provide recovery paths.

## Identity and voice

Write **Websoft9** in both languages. Distinguish the panel, application publisher and infrastructure operator. For a self-hosted example, “Deploy PostgreSQL on your server with Websoft9” identifies the app, environment and panel. Avoid inventing publisher relationships or guarantees.

| Context | Emphasis | Example |
|---|---|---|
| Website | Product category and scope | One control panel for applications and infrastructure |
| Marketplace | Destination or next decision | Choose a version |
| Console | Affected resource and safe action | Changes to web-01 were not saved. Port 443 is in use. Choose another port. |
| Documentation | Reproducible step and expected result | Open Logs. The latest deployment appears first. |
| Support | Confirmed status and recovery | The app is still running on web-01 with v2.3. Reconnect the account to retry the update. |

Check every claim against the product, CMS or approved offer. Follow [content guidance](content.md) for error messages and localization.

## Style and formatting

Use sentence case for English headings, navigation and actions. Keep Websoft9, PostgreSQL, API, CPU and HTTPS in their established forms. Preserve identifiers such as `DB_HOST` verbatim. Use full sentences for instructions and parallel verbs for steps. Choose localized punctuation and keep units precise. See `/brand/messaging/style/` for bilingual examples and [Pajamas capitalization](https://design.gitlab.com/brand-messaging/style-formatting#capitalization) for the reference.

## Logo

`packages/brand/websoft9.svg` comes from the website's `source/src/assets/images/logo/w9.svg`. `mark.svg` preserves the original symbol and gradient. Use the horizontal logo on light backgrounds. On dark backgrounds, pair the symbol with high-contrast text. Leave about a quarter of the symbol's width between it and adjacent text. Preserve the aspect ratio. Use an empty `alt` attribute when the brand name appears beside the image.

## Color

Use `#294fe4` (blue-600) as the primary interface color in light mode and `#92b4ff` in dark mode. Keep the original logo gradient. Pair `primary` with `on-primary` for prominent actions. Use `ink` for body text and `muted` for supporting text. Avoid the legacy website color `#086AD8` in new components. Communicate product status with text, icons and semantic colors together.

## Typography and imagery

The documentation site serves Inter Variable locally. Components fall back to system fonts, including PingFang SC and Microsoft YaHei for Chinese. Use the [context type scale](foundations.md) for 16px reading and marketing text, 14px product text and paragraph leading of 1.6–1.72. Allow long Chinese headings to wrap and avoid tight letter spacing or uppercase transformations. Set code and logs in a monospace font.

Use Lucide icons at 16, 20 or 24px. Use authentic application imagery and keep licensing records. The layered illustration on the documentation homepage lives in `apps/docs/app/Art.tsx`.

## Asset review

- Check the horizontal logo and symbol against both backgrounds. Keep the artwork separate from partner marks; never recolor, stretch or add a shadow. See [trademark terms](../packages/brand/README.md).
- Capture a real workflow with sample data. Record product version, locale, source and usage rights alongside the asset. Review the full frame for private data before publishing.
- Use arrows and labels to explain dependencies in diagrams. Provide the conclusion in text. Mark decorative illustrations as hidden from assistive technology.
- For motion, show one transition at a time, caption narration and supply a still result. Verify the same information remains available with reduced motion.

## Design tools

Import `@websoft9/tokens/design.json` using the DTCG format. Map the `light` and `dark` groups to modes of the same semantic variables. Import color scales, dimensions and fonts by group. External Figma files are maintained separately.
