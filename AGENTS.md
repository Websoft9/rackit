# Websoft9 Design System

Use the local `websoft9-design` skill for UI changes. Add `websoft9-marketing`, `websoft9-dashboard` or `websoft9-accessibility` according to the task. Read `specs/` first.

- Keep brand and semantic values in `packages/tokens/base.json` and `palette.json`. Run `pnpm prepare:site`. Commit generated `design.json`, `tokens.css`, `tailwind.css` and `mark.svg` with their inputs. Never edit generated files directly.
- Reuse `packages/ui` controls and `packages/styles/theme.css`. Preserve keyboard interaction and focus. Keep cloud credentials, API calls, mutations and authentication outside this repository.
- Add an example to `apps/docs/app/catalog.tsx` and a Storybook story for new views. Registry entries come from named exports. Keep one declaration per top-level statement and use named imports. Validate every entry with `pnpm test`.
- Run `pnpm consumer`, `pnpm build`, `pnpm e2e` after public changes. Review screenshots before accepting updates. Include a changeset for public package changes.
- Work only in this checkout unless explicitly authorized. Do not publish packages, change DNS or deploy as part of a local build.
