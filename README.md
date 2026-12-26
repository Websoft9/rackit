# Websoft9 Design System

Websoft9 shares design tokens, components and page layouts across its website, cloud console, marketplace, customer portal and documentation. Use the CSS variables in any framework, or add React 19 components for interactive controls, cloud management and marketing pages.

Documentation is English-only. See [Internationalization](specs/internationalization.md) for multilingual UI examples and the rules v2 migration.

The three navigation areas are Brand (`/brand/`), Marketing UI (`/marketing/`) and Product UI (`/product/`). Shared tools and release notes live at `/resources/`. The [navigation](apps/docs/app/navigation.ts) follows the content folders. Link to the canonical component API when another area uses the same control.

![Design system overview](tests/docs.spec.ts-snapshots/overview-linux.png)

## Run locally

Use Node.js 26 and pnpm 10.30.3. Browser tests also require Google Chrome. From the repository root, run:

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm dev                         # http://localhost:3000
```

Or use the grouped shortcuts: run `make help` to list them, `make dev` for the documentation site and `make storybook` for the component explorer on port 6006. After editing package sources, run `make prepare` (or `pnpm prepare:site`) to rebuild packages and registry entries.

External apps use local connector files. Run `make connectors` to check their status, and `make connector NAME=cloudflare` (or `npm`, `github`, `all`) to create `.secrets/.env.<name>` from the tracked templates in `config/connectors/`. Fill in credentials locally; `.secrets/` is ignored by Git.

## Write documentation

Edit [docs/](docs/) at the repository root. For a new article, add a file such as `docs/product/foundations/reading-order.md`:

```md
---
title: Reading order
order: 35
---

Start with the name of the resource.

## Keyboard navigation

Check that Tab follows the reading order.
```

Only `title` is required. Use lowercase letters, digits and hyphens for path segments. The site supplies the H1, so start sections with `##`. Use one English source per page. Put localization samples inside the relevant example.

`pnpm dev` watches the content directory. Fumadocs Core and MDX compile articles and extract headings and searchable text. The path below `docs/` gives the public URL: `/product/foundations/reading-order/`. Link to a heading with `/product/foundations/reading-order/#keyboard-navigation`. An `index.mdx` supplies its folder's page, so moving `button.mdx` to `button/index.mdx` preserves its URL. Repeated filenames in different folders are fine. Duplicate URLs fail the build.

The first subfolder groups related topics. Put each page in the folder for its section and URL, and give every section an `index.mdx` whose `title` and `order` label the group. Set `render: false` on a folder `index.mdx` when it should supply only group metadata and no rendered Overview page, route or sidebar link. Use `group` only when a page must stay at another path, such as the permanent `/brand/assets/logo/` download page that belongs to Visual identity in the sidebar. Navigation order defaults to 1000. Optional `description` and `icon` fields provide page metadata and a sidebar icon. Preserve any `id` when moving a file: it connects rules, demos and legacy links independently of the URL. [Legacy paths](apps/docs/legacy.json) cover the old `/docs/` structure. Old home hashes such as `/#button` still open the canonical article in a browser.

Use `.mdx` for trusted React examples. See [Colors](docs/product/foundations/colors.mdx) for token data and [Button](docs/product/components/button.mdx) for preview, rules and usage. Keep interactive code in `apps/docs/app/` and write shared guidance in `docs/`. Put page metadata and reusable values in frontmatter; keep requirements and checks in the Markdown body. `pnpm prepare:site` regenerates the ignored `apps/docs/.content/` modules shared by the site and Storybook. Never edit the generated modules.

## Build and test

```sh
pnpm test                        # Generate assets, check types and registry items, run unit tests
pnpm consumer                    # Install local tarballs in dist/consumer and test server rendering
pnpm build                       # Export the static documentation site and Storybook
pnpm e2e                         # Run browser, axe and visual regression tests on the build
pnpm run deploy                  # Direct production upload (bypasses the GitHub release gate)
pnpm deploy:preview              # Upload a preview of rackit at preview.design.websoft9.com
pnpm exec serve apps/docs/out -l 4173
```

Open [the overview](http://localhost:4173/), [installation guide](http://localhost:4173/product/installation/), [dashboard](http://localhost:4173/product/templates/dashboard/), [registry](http://localhost:4173/resources/registry/) or [Storybook](http://localhost:4173/storybook/). Press `Ctrl+K` or `⌘K` to search. Use the header to change theme. Examples use sample data and local interactions. They do not access live cloud services, billing systems or AI models.

Under [Templates → Reference pages](http://localhost:4173/resources/reference-pages/), choose an app on the [landing page](http://localhost:4173/landing/) and configure it in the [console](http://localhost:4173/applications/). Try **Failed → Manage → Retry deployment** for Nextcloud. Reload to restore the sample data. The Storybook reference stories embed these pages; run `pnpm dev` on port 3000 alongside `pnpm storybook` for local development.

Run `pnpm bundle` (or `make bundle`) to build two archives in `dist/`: the static site and a local installation kit with package tarballs and agent skills.

## Deploy

The documentation site is exported as static files to `apps/docs/out` and deployed as static assets of Cloudflare Worker `rackit`, configured in `wrangler.jsonc`. No Worker server code or runtime bindings are required.

GitHub Actions builds, tests and deploys on every successful push to `main` to the `preview` environment. Previews use Cloudflare Worker Previews with the fixed name `preview`, served at `https://preview.design.websoft9.com`, and do not change production traffic; the action log, notice and job summary show the preview URL.

Run **Verify design system** manually on `main` to refresh the preview. Pull requests run verification only.

### Publish a release

1. Review the preview, then open **Actions → Release → Run workflow** and select `main`. No existing tag or draft is required. Pushing a tag or saving a draft does not trigger deployment.
2. Enter `version` (for example `v1.2.3` or `v1.2.3-rc.1`). Optional `notes` appear above the generated notes. Select `prerelease` to mark the GitHub Release as a pre-release. **Pre-releases still deploy to production.** Select `publish_npm` to run Changesets afterwards; it uses the package versions in the repository.
3. Click **Run workflow**. The workflow checks the version, tag, tests, consumer installation, build and e2e results. It rejects conflicting tags and published versions before deployment. A failed gate leaves production, tags and releases unchanged.

After verification, the workflow checks `release-manifest.json` against the requested tag and source commit, deploys the tested files to [production](https://design.websoft9.com), creates the tag on the verified commit if needed and publishes the GitHub Release. The notes link the source and build run and list the workspace package versions. A matching draft gets the version as its title and the newly prepared notes as its body. The run summary links to the release and production site.

Configure the `preview` and `production` GitHub environments with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. The token needs deploy access to Worker `rackit` and its custom domain routes. See [release setup and recovery](specs/architecture.md#releases) for npm and retry details.

For a local deployment, create the connector file, fill in the Cloudflare credentials and run `make deploy` (builds and deploys):

```sh
make connector NAME=cloudflare
make deploy
```

## Packages

Explore [Business patterns](http://localhost:4173/product/patterns/) for interactive examples, including resource creation, reference selection, deployment, monitoring and recovery. Read [usage and migration](specs/business-patterns.md) and the [pattern catalog](docs/product/patterns/pattern-catalog.json), published at `/pattern-catalog.json`.

Start with the [object model](specs/object-model.md) when designing a product view. The [object catalog](docs/product/objects/object-catalog.json) is published in the installation kit and at `/object-catalog.json`. See [Objects](http://localhost:4173/product/objects/) for the searchable catalog, cross-view examples, hosting relationships, independent states and component gaps. In Storybook, open **Websoft9 → Library → Product Objects** and switch the page control.

| Package                | Purpose                                                                                                       | Entry points                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `@websoft9/brand`      | Logos, lockups and symbols                                                                                    | React ESM and types, SVG variants |
| `@websoft9/tokens`     | Framework-independent design tokens                                                                           | `tokens.css`, `design.json` |
| `@websoft9/styles`     | Scoped component styles and Tailwind CSS v4 mappings                                                          | `theme.css`, `tailwind.css` |
| `@websoft9/ui`         | Button, Input, Select, Field, Textarea, Checkbox, Switch, Badge, Alert, Dialog, ConfirmDialog, Tabs and Table | React ESM and types         |
| `@websoft9/components` | Apps, deployments, resource usage, logs, networking, billing and chat                                         | React ESM and types         |
| `@websoft9/blocks`     | Header, Hero, FeatureGrid, Pricing, FAQ, CTA and Footer                                                       | React ESM and types         |

For local development, see the tarball references and overrides in `dist/consumer/package.json` or the `workspace:^` dependencies in `apps/docs/package.json`. After the npm release, install the basic controls with `pnpm add @websoft9/styles @websoft9/ui`.

```tsx
import '@websoft9/styles/theme.css'
import { Button } from '@websoft9/ui'

export default function Home() {
  return (
    <main data-w9="product">
      <Button>Deploy app</Button>
    </main>
  )
}
```

Set `data-theme="dark"` or `data-theme="light"` on `<html>`. For Tailwind CSS v4, import `tailwindcss`, `@websoft9/styles/theme.css` and `@websoft9/styles/tailwind.css` in that order in your main stylesheet. This enables utilities such as `text-w9-primary` and `bg-w9-surface`.

For plain CSS, import `@websoft9/tokens/tokens.css` directly or download `theme.css` and `tokens.css` from the static site into the same directory. See `examples/` for Next.js, React and HTML examples.

## Website integration

`pnpm cms ../www.websoft9.com/cms` reads the website source and generates matching files under `dist/cms/` in this repository. It leaves the website, admin interface and database untouched. Run `pnpm check:cms` to validate TSX syntax and sample desktop and mobile layouts. Review the changes, build Payload in the website environment and check both English and Chinese pages before merging.

## Maintenance

- [Continuous governance](specs/governance.md) covers contribution review, compatibility, deprecation and consumer feedback. Use [Changelog](http://localhost:4173/resources/changelog/) and `release-manifest.json` in the site or installation kit to identify the build and match it to your package versions.
- [Design system plan](specs/master-plan.md) · [Design references](specs/references.md) · [Guidance for people and agents](docs/resources/skills.mdx).
- [Foundations](specs/foundations.md) · [Product content](specs/content.md). Explore `/product/foundations/internationalization/`, `/marketing/patterns/localization/`, `/product/content/localization/` and `/product/content/terminology/`.
- [Architecture and releases](specs/architecture.md) · [Brand](specs/brand.md) · [Design principles](specs/principles.md) · [Accessibility](specs/accessibility.md)
- [Agent instructions](AGENTS.md). Copy the four skill directories under `.agents/skills/` or reference a verified Git tag in the consuming project's manifest.
- Code is licensed under [Apache-2.0](LICENSE). See the [brand guidelines](packages/brand/README.md) for trademark terms.
