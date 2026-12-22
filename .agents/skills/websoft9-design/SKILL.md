---
name: websoft9-design
description: Build or review Websoft9 interfaces across websites, consoles and documentation.
---

1. Inspect the consumer's framework, installed @websoft9 versions, locale and existing components. Keep its lockfile and theme provider. Read `specs/design-rules.json` in the checkout or installation kit, or `/design-rules.json` from the matching documentation site. For version 1, consult `guides` for cross-product decisions, `terms` for translations and `rules` for registry components. Match `when` to the task, apply `action` in the chosen language and report `check` results by ID. Flag missing coverage or unsupported versions. Verify available props against installed types.
2. Import `@websoft9/styles/theme.css` once in the public layout. CSS-only consumers may use `@websoft9/tokens/tokens.css`. Apply `data-theme="light|dark"` at the document root so portals inherit it. Pick `data-w9="product|marketing|documentation"` on the feature wrapper.
3. Use `--w9-color-{ink,muted,primary,on-primary,surface,line,wash}` and `--w9-space-{xs,sm,md,lg,xl}`. Use `@websoft9/ui` for controls, `@websoft9/components` for cloud views, `@websoft9/blocks` for sections. Inspect exported types before coding. Keep data fetching and authentication in the consumer.
4. Verify at 375 and 1440 px, light and dark, English and Chinese. Exercise focus, error and empty states. Report unverified combinations.
