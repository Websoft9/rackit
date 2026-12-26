# Websoft9 Design System

Start with `specs/master-plan.md`. Read the applicable guides under `docs/` and report checks by page and section or by an existing rule ID. Use `specs/references.md` to select external guidance for unresolved decisions.

Check `specs/component-strategy.md` and `docs/product/components/component-catalog.json` before selecting or adding a component. Only `available` entries are WDS exports. Update the catalog with any export change.

For domain decisions, read `specs/object-model.md` and `docs/product/objects/object-catalog.json`. Apply `object.*` rules, separate state dimensions and trace proposals to `specs/product-research/`. WDS owns design decisions; consumer schemas, routes and permissions stay local.

For task flows, match `docs/product/patterns/pattern-catalog.json` to `pattern.*` guides by page. Follow `specs/business-patterns.md`, including recovery checks. Keep examples local and use only redacted samples.

For maintenance and contribution work, use `specs/governance.md`. Record review evidence by ID, link consumer evidence, describe migration and check `release-manifest.json` before mixing assets, package versions and guidance.

Use the local `websoft9-design` skill for UI changes. Add `websoft9-marketing`, `websoft9-dashboard` or `websoft9-accessibility` according to the task. Read `specs/` first.

- Write documentation, its navigation and contributor guidance in English only. Keep localized UI examples, original-language quotations and consumer language selectors where relevant.
- Author published guidance and its data in `docs/`. Edit token sources alongside the [token guide](docs/product/foundations/tokens.mdx) and [color guide](docs/brand/guidelines/colors.mdx). Run `pnpm prepare:site`. Commit generated `design.json`, `tokens.css`, `tailwind.css` and `mark.svg` with their inputs. Never edit generated files directly.
- Reuse `packages/ui` controls and `packages/styles/theme.css`. Preserve keyboard interaction and focus. Keep cloud credentials, API calls, mutations and authentication outside this repository.
- Add an example to `apps/docs/app/catalog.tsx` and a Storybook story for new views. Registry entries come from named exports. Keep one declaration per top-level statement and use named imports. Validate every entry with `pnpm test`.
- Run `pnpm consumer`, `pnpm build`, `pnpm e2e` after public changes. Review screenshots before accepting updates. Include a changeset for public package changes.
- Run `make help` for grouped task shortcuts. `make dev`, `make test`, `make build`, `make consumer` and `make deploy` wrap the matching pnpm scripts. The static site deploys to Cloudflare Worker `rackit` via `wrangler.jsonc`.
- Store external app credentials in ignored `.secrets/.env.<name>` files. Generate them with `make connector NAME=<name|all>` from `config/connectors/<name>.env`; check status with `make connectors`. Never commit `.secrets/` or `.env*` files.
- Work only in this checkout unless explicitly authorized. Do not publish packages, change DNS or deploy as part of a local build.
