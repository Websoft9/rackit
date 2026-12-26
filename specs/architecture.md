# Architecture and releases

## Architecture principles

Websoft9 owns the experience across products. Choose how much code to maintain by identifying the decision each layer needs to enforce.

1. **Own the Design.** Define brand assets, tokens, typography, density, motion and visual states in WDS. Give Product UI and Marketing UI room to use those foundations differently.
2. **Reuse the Behavior.** Start with native HTML and existing controls. Use accessible headless primitives for complex interactions. Evaluate specialist libraries when a task requires them. Verify keyboard and assistive technology behavior after composition.
3. **Build the Domain.** Invest in Websoft9 objects and workflows: application identity, deployment progress, resource readings and failure recovery. Keep requests, permissions and retries in the consuming product.
4. **Standardize the Experience.** Define consistent labels, states, consequences and recovery actions across surfaces. For example, a missing CPU reading must remain distinguishable from a measured zero in both a dashboard and a server detail view.
5. **Share the Knowledge.** `docs/` is the sole source for published design guidance and its structured data, including tokens and catalogs. Keep prose and data together. Build the site and machine-readable artifacts from that source. `specs/` holds indexes, research and decision records.
6. **Learn from Products.** Observe real tasks, recurring interactions, domain objects and operational constraints. Remove product-specific details and validate the shared requirement. WDS governs visual standards, interaction contracts and accessibility. Consumers adopt those decisions and report results.

## Product feedback

```mermaid
flowchart LR
  Product[AppOS and other consumers] --> Evidence[Task and source evidence]
  Evidence --> Decision{Shared requirement?}
  Decision -->|One product| Local[Keep local]
  Decision -->|Reusable| Spec[WDS object or interaction rule]
  Spec --> Example[Prototype with WDS foundations]
  Example --> Review[Verify accessibility and consumer cases]
  Review --> Product
```

Record the product revision, user task, repeated cases, excluded details and verification in [product research](product-research/appos.md). A repeated requirement may justify a specification before a public component meets the [shared control criteria](#when-to-add-a-shared-control).

## System architecture

Arrows show how decisions and capabilities reach a user experience. See [package dependencies](#package-dependencies) for runtime imports.

```mermaid
flowchart TD
    WDS[Websoft9 Design System] --> Knowledge[Design knowledge]
    WDS --> Implementation[Shared implementation]
    Knowledge --> Docs[docs/: guidance and structured data]
    Docs --> Artifacts[Site, catalogs and design tokens]
    Artifacts --> Foundations
    Implementation --> Foundations[Shared foundations: brand, tokens and styles]
    Implementation --> UI[Shared controls: @websoft9/ui]
    Native[Native HTML and Radix UI] --> UI
    Foundations --> UI
    Foundations --> Product[Product UI: cloud components and workflows]
    Foundations --> Brand[Marketing UI: marketing blocks and pages]
    UI --> Product
    UI --> Brand
    Engines[Specialist libraries as needed] -.-> Product
    Product --> Console[Console, portal and marketplace operations]
    Brand --> Website[Website and marketplace discovery]
```

Product UI composes `@websoft9/components` with shared controls. Marketing UI pages can compose `@websoft9/blocks` alongside those controls. The marketplace uses both: comparing apps is a Marketing UI task; deploying one is a Product UI task. Documentation is a reading context for both.

### When to add a shared control

Document two real consumer cases and the WDS decision they share. Try composing existing controls first. Add a wrapper when it enforces a useful contract, such as a consistent destructive action or an accessible field error. If a library's public API and theme already meet the need, document its use and keep the integration local until reuse is established. Record the decision and its verification in the pull request.

## Package dependencies

`brand` and `tokens` have no runtime dependencies. `styles` uses the tokens and exposes Tailwind CSS v4 mappings through a separate entry point. Consumers can use the styles without a global reset.

`ui` follows the shadcn/ui approach to composition and source distribution. It uses Radix Dialog, Tabs, Switch and Slot, and native elements for Input, Select and Table. `components` depends on `ui`. `blocks` only needs React. The static Next.js documentation site consumes the workspace packages. Storybook previews components independently with Vite.

`pnpm prepare:site` generates DTCG tokens, CSS and downloadable catalogs from `docs/`. Documentation components take editorial content from MDX or its data; code owns rendering and interaction. Track the original brand assets, generated package tokens and component sources in Git. JavaScript packages ship ESM and type declarations. Consuming applications supply React and React DOM.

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

Follow the [governance and compatibility process](governance.md) when planning a release. The site and installation kit include `release-manifest.json`, which maps the source commit to package versions and design assets. The site release tag and npm package versions are independent.

1. Run `pnpm changeset` and describe compatibility and migration steps. All six packages share a fixed version group. CI checks builds, types, packaging, accessibility and visual changes on pushes and pull requests.
2. Configure the Cloudflare Worker `rackit` from `wrangler.jsonc` to serve `apps/docs/out` at the domain root. Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in both `preview` and `production` GitHub environments. Grant deploy access to the Worker and its custom domain routes. Enable previews on `design.websoft9.com`. A push to `main` or a manual **Verify design system** run on `main` updates `preview.design.websoft9.com` after verification.
3. Use [Actions → Release](../README.md#publish-a-release) on `main` for production. The dispatch SHA identifies the verified build, tag and optional npm checkout. Before deployment the workflow checks the remote tag again, rejects published versions or ambiguous drafts and prepares notes against that SHA. Only after Cloudflare accepts the upload does it create a missing tag and publish the release. Tag pushes and GitHub Release events do not start workflows.
4. For `publish_npm`, check scope ownership and package versions. Set `NPM_TOKEN` in the `npm` environment with publish access to `@websoft9` and allow Actions to open version pull requests. Pending changesets can produce a version PR; otherwise Changesets can publish unpublished package versions. This job does not push additional package tags or create GitHub Releases. The `prerelease` flag applies only to GitHub.
5. Cloudflare and GitHub publish independently. If tag creation or release publication fails after deployment, check the production SHA and GitHub Releases before retrying. If the release is still unpublished, rerun the failed job on the original run to reuse the same SHA and any matching tag. If only npm failed, rerun that job alone.
6. Commit the consuming application's lockfile on each upgrade. To roll back a site, redeploy the previous build. For npm, restore the consumer lockfile and publish a corrected version. Never overwrite a published version.

## Consumer responsibilities

`scripts/cms.mjs` generates website integration files while preserving existing selectors and layouts. The console, marketplace, customer portal and AI applications own their data, routing, permissions, retries and localization. Distribute `.agents/skills/websoft9-*/SKILL.md` unchanged. External manifests should reference the actual release repository and tag.
