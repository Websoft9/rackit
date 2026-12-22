# Architecture and releases

## Package dependencies

`brand` and `tokens` have no runtime dependencies. `styles` uses the tokens and exposes Tailwind CSS v4 mappings through a separate entry point. Consumers can use the styles without a global reset.

`ui` follows the shadcn/ui approach to composition and source distribution. It uses Radix Dialog, Tabs, Switch and Slot, and native elements for Input, Select and Table. `components` depends on `ui`. `blocks` only needs React. The static Next.js documentation site consumes the workspace packages. Storybook previews components independently with Vite.

`scripts/build.mjs` converts `base.json` and `palette.json` into DTCG tokens and CSS. Track the original brand assets, generated tokens and component sources in Git. The build generates `apps/docs/public/`, `apps/docs/out/` and `dist/`; edit the source files instead of these directories. JavaScript packages ship ESM and type declarations. Consuming applications supply React and React DOM.

## Registry

`scripts/registry.mjs` uses the TypeScript syntax tree to generate a source file for each exported component, including its local dependencies. `registry.json` lists all entries. Each entry is available at `r/<name>.json`. `pnpm test` checks types and unused imports for each entry independently.

Publish the required style and UI packages to npm before distributing registry items. Once the registry domain is live, merge this configuration into the consuming application's `components.json`:

```json
{
  "registries": { "@websoft9": "https://design.websoft9.com/r/{name}.json" }
}
```

```sh
npx shadcn@latest add @websoft9/app-card
```

Import `@websoft9/styles/theme.css` once per application. Choose one distribution method per component. Upgrade npm components through dependency versions. For registry components, record the source version and merge upstream changes into the local copy during upgrades.

## Releases

1. Run `pnpm changeset` and describe compatibility and migration steps. All six packages share a fixed version group. CI checks builds, types, packaging, accessibility and visual changes on pushes and pull requests.
2. Check npm scope ownership and package name availability. Configure the GitHub `npm` environment, an `NPM_TOKEN` with publish access to `@websoft9`, and permission to open release pull requests. Run **Package release** manually on `main`. Changesets opens a version pull request if changesets are pending. After merging, run the workflow again to publish. With no pending changesets, the workflow can publish any unpublished versions immediately.
3. Configure the Cloudflare Worker `rackit` from `wrangler.jsonc` to serve the static export in `apps/docs/out`. Set up the GitHub `preview` and `production` environments with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; the token needs deploy access to the existing `rackit` Worker. Attach `design.websoft9.com` to the production Worker. Successful pushes to `main` upload a Worker version with the `preview` alias (`preview-rackit.<subdomain>.workers.dev`) without changing production traffic; publishing through **Package release** deploys production. Run **Verify design system** manually on `main` to deploy to the selected `preview` or `production` environment. The site uses root-relative assets at the domain root; subpath hosting requires path changes. For local deployment, create `.secrets/.env.cloudflare` with `make connector NAME=cloudflare` and run `make deploy` (production) or `pnpm deploy:preview` after a build.
4. Commit the consuming application's lockfile on each upgrade. To roll back a site, redeploy the previous build. For npm, restore the consumer lockfile and publish a corrected version. Never overwrite a published version.

## Consumer responsibilities

`scripts/cms.mjs` generates website integration files while preserving existing selectors and layouts. The console, marketplace, customer portal and AI applications own their data, routing, permissions, retries and localization. Distribute `.agents/skills/websoft9-*/SKILL.md` unchanged. External manifests should reference the actual release repository and tag.
