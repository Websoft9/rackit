# Websoft9 design system plan

Read [Rackit’s design philosophy](principles.md#industrial-minimalism) at `/brand/identity/philosophy/`. Apply `design.philosophy` and `design.principles` before styling a view. Compare the two unapproved studies at `/brand/identity/visual-directions/` using `design.directions`.

Start with [Websoft9 product positioning](brand.md#product-positioning). Applications and infrastructure are the two management domains. Use `positioning.statement` in [design-rules.json](design-rules.json) for introductions. Treat the AppOS product brief, PRD and proposed resource taxonomy as design inputs. Keep release claims tied to verified capabilities.

People and agents should reach the same decision from the same evidence. The current self-hosted example follows one task: deploy an app from the marketplace, inspect its status in the console and recover from failure. For future objects, distinguish hosting arrangements from app capabilities: an AI application can be self-hosted or delivered as SaaS. Model a connection or dependency without assuming a deployment. Use sample data. The consuming product owns permissions, requests and retries.

Use the [six architecture principles and system diagram](architecture.md#architecture-principles) to decide what WDS owns, what to reuse and what stays in the consuming product.

## Phase 4 · Product objects

1. **Discovery:** [AppOS research](product-research/appos.md) records evidence and exclusions. Apply the [object model](object-model.md) before promoting a concept.
2. **Taxonomy:** [object-catalog.json](object-catalog.json) supplies type IDs, evidence, attributes, state dimensions and allowed relationships. Use `/product/objects/catalog/` to explore it.
3. **Representation:** compare the same identity across views (`/product/objects/views/`), inspect [relationships](object-relationships.md) (`/product/objects/relations/`) and exercise [independent states](state-model.md) (`/product/objects/states/`). Verify a connected account without a server and an unsuccessful update with a running release.
4. **Component gaps:** review the [candidate decisions](component-strategy.md#product-evidence-and-gaps) and `/product/objects/gaps/`. Keep candidates separate from package exports. Run `pnpm test`, `pnpm consumer`, `pnpm build` and `pnpm e2e` before adoption.

Before choosing a control or dependency, follow the [component strategy](component-strategy.md) and check the [catalog](component-catalog.json) for existing exports and evaluation criteria.

## Phase 5 · Business patterns

Use [business patterns](business-patterns.md) and [pattern-catalog.json](pattern-catalog.json) to map a task to objects, controls, steps and recovery. Open `/product/patterns/` for examples. Preserve `/product/templates/` for Templates. Apply `pattern.*` checks from [design rules](design-rules.json).

## Phase 6 · Continuous governance

Use [Continuous governance](governance.md) to review contributions, record consumer adoption and plan upgrades or deprecations. Follow the PR checks by ID and use `/resources/changelog/` and `/release-manifest.json` to match documentation, assets and knowledge files to a source revision and package versions. The release workflow checks that the verified site matches the release commit and tag.

## Choose by task

The documentation site shell is described in [site](site.md). The site has three primary areas: Brand (`/brand/`), Marketing UI (`/marketing/`) and Product UI (`/product/`). Brand covers identity, messaging and visual assets. Each UI area explains its own installation and foundations. Link to shared controls at their canonical URL. [Navigation](../apps/docs/app/navigation.ts) follows the English documents under `docs/`. An `index.mdx` represents its directory, and the first folder under each area forms its sidebar group. Use the frontmatter `group` field only when a page must keep a different URL, such as the permanent `/brand/logo/` page. Keep page IDs stable for examples, rules and compatibility redirects.

Start at `/resources/ui-contexts/` to choose a UI. [Primer](https://primer.style/) informed this division. The same team can build both experiences with the existing packages.

|                        | Marketing UI · `/marketing/`                                                                | Product UI · `/product/`                                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Outcome                | Recognize, compare and choose                                                               | Complete work safely and recover from failure                                                                           |
| Composition            | `marketing` · `@websoft9/blocks` with shared controls                                       | `product` · `@websoft9/ui` and `@websoft9/components`                                                                   |
| Density and expression | Spacious sections, one primary destination, editorial imagery                               | Compact readings, predictable landmarks, precise units and states                                                       |
| Change policy          | Campaign composition may vary. Review claims, destinations, artwork rights and translation. | Keep control placement, keyboard paths and APIs stable. Test workflows and supply migration steps for breaking changes. |

`/brand/` is the identity and writing toolkit for both. `/product/foundations/` supplies shared tokens, interaction conventions and accessibility. `documentation` remains the reading context. In the marketplace, use Marketing UI to compare apps and Product UI for installed instances, billing and deployment. Place the boundary at the task transition. Use full paths for articles and reserve fragments for headings. Preserve legacy home hashes through browser redirects.

## Reference pages

Open `/resources/reference-pages/` for two full-page examples. `/landing/` uses Marketing UI for discovery, with a Product UI preview inside the hero. Template links carry only an allowlisted app name to `/applications/?app=Redis`. The Product UI page owns local configuration, sample progress, server filtering, activity history and recovery. Both read the same template list and status glossary. Versions, prices, logs and state changes are illustrative. Reloading restores the sample data.

Check `tests/references.spec.ts` when changing the handoff. Verify `brand.composition`, `ui.context`, `layout.density`, `content.terms`, `field.validation`, `resource.missing-reading`, `deployment.failed`, `confirm.destructive` and `table.row-action`. Keep the six-row list searchable with direct actions. Reconsider pagination and a menu only when actual consumer data warrants them.

## Where decisions belong

These are documentation destinations. Add navigation when there is useful content. Keep existing URLs working as pages move.

| Area               | First question to answer                                                             |
| ------------------ | ------------------------------------------------------------------------------------ |
| Overview           | Where should a designer, developer or agent start?                                   |
| Brand              | How do logos, imagery and voice identify Websoft9?                                   |
| Foundations        | Which token, layout, density and motion apply here?                                  |
| Components         | Which control, props and keyboard behavior fit this action?                          |
| Patterns           | How do validation, waiting, confirmation and recovery work across pages?             |
| Objects            | Which identity, status and actions follow an app, server or deployment across views? |
| Data visualization | How are units, trends, thresholds and absent readings conveyed?                      |
| Templates          | How do the six existing page examples compose these decisions?                       |
| Content            | How do English and Chinese labels, errors, dates and costs correspond?               |
| Accessibility      | How can a reviewer verify each interaction with assistive technology?                |
| Resources          | Where are tokens, assets, Storybook, registry items and agent rules?                 |
| Contribute         | Who reviews a change, and how do consumers migrate?                                  |

## One decision, two audiences

Author shared decisions in English in [design-rules.json](design-rules.json). Component pages and agents read the same rules from the checkout, installation kit or `/design-rules.json` on the matching documentation site. Follow [Internationalization](internationalization.md) for consumer localization and format migration.

- `version` identifies the file format. Increment it for incompatible changes. Keep `id` stable for the same decision and assign a new ID when its meaning changes.
- `component` is a registry name with a corresponding documentation example. In version 2, `when`, `action` and `check` are English strings. Describe a user situation, the expected behavior and an observable outcome.
- `guides` uses the same decision fields with a stable documentation `page` ID instead of a component. Match it to the article's frontmatter `id`, independently of the filename. Use this for brand, layout, interactions and content. `terms` maps English cloud labels to Chinese. Both are additive version 1 fields. See [brand](brand.md), [foundations](foundations.md) and [content](content.md).
- `contexts` maps `data-w9` to navigation groups, packages and review IDs. `culture` records the original locale, source and working translations. `api` is a concise reminder for selected controls; consult package types for full signatures.
- A component page should also include a live example, alternatives, API, states and keyboard behavior. Link to related patterns. Exported types define the API; token sources define values.
- Agents select applicable rules by task and component, cite IDs and report each check as passed, failed or unverified. If a rule is missing, record the gap. Reviewers verify actual behavior and any supplied translations. A successful JSON check alone only establishes structure and distribution.

Example: ask a person and an agent to display a server with missing CPU data beside one reporting 0%. Both should preserve the measured zero and label the absent reading as unknown (`resource.missing-reading`). Verify the distinction visually and with a screen reader.

## Delivery and acceptance

| Stage                          | Scope                                                                                                                                       | Evidence required to finish                                                                                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Shared guidance             | Pilot Button, DeploymentStatus and ResourceUsage.                                                                                           | The three English pages and agent download agree; a reviewer and an agent independently apply the CPU example above.                          |
| 2. Visual language and content | Document layout, interaction states, typography, brand and cloud terminology.                                                               | Review the same app identity and status in marketplace and console examples at 375 and 1440 px, both themes and languages.                    |
| 3. Controls                    | Start with field errors, alert messages, confirmation and table actions. Assess Checkbox, Textarea, Menu and Pagination against real usage. | Document two consumer cases before extracting a shared control. Include API, states, keyboard checks, Storybook, registry and consumer tests. |
| 4. Workflows                   | Define Application, Server and Deployment. Separate reusable interaction patterns from page templates.                                      | Walk through deployment, missing metrics, failure and recovery with sample data. Verify preserved input, redacted logs, timestamps and focus. |
| 5. Maintenance                 | Assign reviewers, map design assets to shipped versions and document changes.                                                               | Trace one change through design review, rules, examples, tests and release notes. Include migration steps for breaking changes.               |

### Stage 3 use cases

| Control       | Examples in the catalog                      | Acceptance                                                                        |
| ------------- | -------------------------------------------- | --------------------------------------------------------------------------------- |
| Field         | Server name and deployment notes             | Visible label, attached hint and error, focus on the first invalid input          |
| Textarea      | Deployment and backup notes                  | Multiline input, length limits and native keyboard behavior                       |
| Checkbox      | Backup before deployment and export scope    | Label and Space toggle a pending choice                                           |
| Alert         | Configuration checks and deployment failures | Polite progress, urgent errors, retained focus                                    |
| ConfirmDialog | Backup deletion and application row removal  | Cancel by default, Escape returns focus, explicit confirmation affects one target |
| Table         | Application and server lists                 | Resource-specific action names and a predictable focus destination after removal  |

These examples use local data. Confirm production adoption with consumers. Keep direct actions for short lists. Revisit Menu when multiple secondary actions compete for space, and Pagination when applications and invoices have real page boundaries, counts and loading behavior.

For each change, record the task, affected consumers, decision and verification in the pull request. Check [principles](principles.md), [accessibility](accessibility.md) and [architecture](architecture.md) first. Use [external references](references.md) for the specific question still open.
