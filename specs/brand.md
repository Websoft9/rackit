# Brand and visual assets

The published [Brand documentation](../docs/brand/index.mdx) is the source for brand guidance. The [Pajamas brand introduction](https://design.gitlab.com/brand-introduction) informed the separation of voice, assets and visual guidance. Websoft9 uses its own artwork, typography and terminology.

## Product positioning

See the [brand introduction](../docs/brand/guidelines/introduction.mdx) for the approved definition, campaign headline and management domains. See [brand values](../docs/brand/guidelines/values.mdx) for design values.

## Identity and voice

See [Brand voice](../docs/brand/editorial/voice.mdx) and [Writing style](../docs/brand/editorial/style.mdx) for requirements, examples and review checks.

## Visual assets

Use the [logo download and guidance](../docs/brand/assets/logo.mdx), [visual elements guidance](../docs/brand/assets/elements.mdx), [diagram guidance](../docs/brand/assets/diagrams.mdx), [icon guidance](../docs/brand/assets/icons.mdx), [template guidance](../docs/brand/assets/templates.mdx), [illustration guidance](../docs/brand/assets/illustrations.mdx), [guidelines index](../docs/brand/guidelines/index.mdx) and [tokens reference](../docs/product/foundations/tokens.mdx). The horizontal logo comes from `source/src/assets/images/logo/w9.svg` in the website project. The documentation homepage illustration is implemented in `apps/docs/app/Art.tsx`.

## AppOS evidence and implications for future objects

Reviewed [AppOS at d25dbbd](https://github.com/Websoft9/AppOS/tree/d25dbbdef7f960ed1ee79380c52d2825b851fb67). Use this evidence for product examples and terminology. The two-domain positioning comes from Websoft9's product direction.

- The [product brief](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/specs/planning-artifacts/product-brief.md) separates long-lived app state from individual operations. The [PRD](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/specs/planning-artifacts/prd.md) connects lifecycle, resources and diagnostics. Show the affected app and infrastructure when explaining a failed change. A failed update alone does not establish that the running app is down.
- The [proposed resource taxonomy](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/specs/adr/resource-taxonomy-instance-connector.md) distinguishes a dependency, a provider account and a connector. An application may use an externally operated database. Do not infer ownership or require a customer-managed server for every application.
- The [connector page](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/web/src/routes/_app/_auth/resources/connectors.tsx) and [AI Skills page](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/web/src/routes/_app/_auth/_superuser/ai-assets.skills.tsx) illustrate distinct management tasks. A route, planned capability or architecture proposal alone is insufficient evidence of release availability.
