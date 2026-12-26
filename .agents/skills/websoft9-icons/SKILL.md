---
name: websoft9-icons
description: Create Websoft9 domain icons from Lucide's official context when Lucide has no clear match.
---

Use `lucide-react` for ordinary interface icons. Use this skill only for a Websoft9 domain concept that Lucide cannot express clearly.

## Read Lucide's official context first

- Full AI context index: https://lucide.dev/llms.txt
- Choose and label icons: https://lucide.dev/how-to/icon-guide and https://lucide.dev/how-to/accessibility
- Design language: https://lucide.dev/contribute/icons/design-principles
- Design specification: https://lucide.dev/contribute/icons/specification
- SVG conventions: https://lucide.dev/contribute/icons/code-conventions
- Custom icons and Lucide Lab: https://lucide.dev/guide/react/advanced/with-lucide-lab
- Official MCP when available: https://lucide.dev/mcp

Follow the official rules directly. Do not restate or replace the Lucide specification in this repository. If this skill and the official docs differ, the official docs win.

## Websoft9 additions

- Confirm in `/brand/assets/icons/` that no Lucide or Lucide Lab icon fits. Record the concept, decision and owner.
- Save the approved SVG in `docs/brand/assets/icons/<slug>.svg`. Add it to the custom domain icon table and run `pnpm prepare:site`.
- Do not put `<title>` or `aria-hidden` in the source SVG. The consuming component owns the accessible name or hides a decorative icon.
- Verify 16, 20 and 24 px in light and dark themes, 3:1 icon contrast and a 24 × 24 CSS px interactive target.
- Add a changeset when the icon ships in a public package.
