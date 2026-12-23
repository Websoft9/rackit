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
2. Configure the Cloudflare Worker `rackit` from `wrangler.jsonc` to serve `apps/docs/out` at the domain root. Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in both `preview` and `production` GitHub environments. Grant deploy access to the Worker and its custom domain routes. Enable previews on `design.websoft9.com`. A push to `main` or a manual **Verify design system** run on `main` updates `preview.design.websoft9.com` after verification.
3. Use [Actions → Release](../README.md#publish-a-release) on `main` for production. The dispatch SHA identifies the verified build, tag and optional npm checkout. Before deployment the workflow checks the remote tag again, rejects published versions or ambiguous drafts and prepares notes against that SHA. Only after Cloudflare accepts the upload does it create a missing tag and publish the release. Tag pushes and GitHub Release events do not start workflows.
4. For `publish_npm`, check scope ownership and package versions. Set `NPM_TOKEN` in the `npm` environment with publish access to `@websoft9` and allow Actions to open version pull requests. Pending changesets can produce a version PR; otherwise Changesets can publish unpublished package versions. This job does not push additional package tags or create GitHub Releases. The `prerelease` flag applies only to GitHub.
5. Cloudflare and GitHub publish independently. If tag creation or release publication fails after deployment, check the production SHA and GitHub Releases before retrying. If the release is still unpublished, rerun the failed job on the original run to reuse the same SHA and any matching tag. If only npm failed, rerun that job alone.
4. Commit the consuming application's lockfile on each upgrade. To roll back a site, redeploy the previous build. For npm, restore the consumer lockfile and publish a corrected version. Never overwrite a published version.

## Consumer responsibilities

`scripts/cms.mjs` generates website integration files while preserving existing selectors and layouts. The console, marketplace, customer portal and AI applications own their data, routing, permissions, retries and localization. Distribute `.agents/skills/websoft9-*/SKILL.md` unchanged. External manifests should reference the actual release repository and tag.
