# Documentation site shell

The Rackit site in `apps/docs/` renders the English documents and structured data under `docs/{brand,marketing,product,resources}/`. `apps/docs/content.mjs` compiles pages into `apps/docs/.content/`; `apps/docs/app/navigation.ts` builds areas, groups and URLs from the `docs/` tree. Edit the source under `docs/`.

## Global layout

`apps/docs/app/Docs.tsx` owns the header, sidebar, article and footer; `apps/docs/app/site.css` styles the shell. Keep these contracts when changing either file.

- **Header:** mobile menu button (`Menu` below 930 px), Rackit brand link on the left, then the right-aligned main menu with area links `Brand`, `Marketing UI` and `Product UI`, the `Resources` dropdown, search dialog (`⌘K` / `Ctrl+K`), theme toggle and GitHub link. Keep brand and navigation text vertically centered on one line.
- **Resources dropdown:** a keyboard-accessible menu listing every article under `docs/resources/` and `Storybook` in navigation order, without an `Overview` item. The trigger shows the active area on `/resources/*`. Escape closes the menu and restores focus. On narrow screens, the sidebar exposes `Resources`.
- **Sidebar:** lists the current area's groups and pages. Groups follow the first-level folders under each area, with an `index.mdx` supplying the title and order; `group` is a fallback for a page that must keep another URL. A folder `index.mdx` with `render: false` supplies group metadata without rendering an Overview page or route; `/brand/guidelines/index.mdx`, `/brand/editorial/index.mdx` and `/brand/assets/index.mdx` use this. The Resources area lists its articles and `Storybook` directly without an `Overview` group. On mobile it opens as an off-canvas panel. Current page uses `aria-current="page"`. Every Brand page expands all Brand groups by default; clicking a page link does not collapse them, and only the group toggle collapses a group. The `/brand/` entry opens the [brand overview](../docs/brand/index.mdx).
- **Footer:** one compact meta row with copyright on the left and these contribute links on the right: `Contributing` (`specs/governance.md`), `Report an issue`, `Consumer feedback` and `License`. Do not add a footer link menu or columns.
- **Responsive:** verify 1440 and 375 px in light and dark themes. The header area links collapse at 930 px; the header GitHub icon hides below 740 px; footer links wrap to two columns on mobile.
- **Contexts:** the shell keeps `data-w9="documentation"`; examples set their own `data-w9`.

## Verification

`tests/content.spec.ts` covers header navigation, the Resources menu, footer links, redirects and individual HTML exports. `tests/docs.spec.ts` covers sidebar navigation, responsiveness, themes and automated accessibility checks. Run `pnpm test`, `pnpm build` and `pnpm e2e` after shell changes, and review snapshot changes before accepting them.
