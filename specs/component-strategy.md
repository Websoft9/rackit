# Component strategy

Use the [component catalog](../docs/product/components/component-catalog.json) to choose an implementation. Use [component documentation](../docs/product/components/index.mdx) to decide how it should behave in the task. WDS owns visual consistency, composition and verification across all five categories.

## Choose by task

1. Identify the task and context (`ui.context`). Search `available` by `name` or `use`. Check the installed package types and try composing existing components.
2. If there is a gap, try native HTML with WDS styles. For complex focus, keyboard or overlay behavior, prefer the existing Radix primitives. Use public composition and theming APIs. Avoid selectors tied to a provider's internal markup.
3. For specialized behavior, look for a matching `candidates[].when` condition. Evaluate the smallest viable integration in the consumer. A candidate is a research option; it grants no approval to install, publish or import it from WDS.
4. Keep one-off work local. Apply the [shared control criteria](architecture.md#when-to-add-a-shared-control) before adding a public export. Capture the recurring decision in the component API and guidance.

## Who owns what?

Classify by the main contract exposed to consumers. A component can compose several lower-level mechanisms.

| Category | Implementation boundary | Example |
|---|---|---|
| `native` | Use HTML semantics and browser interactions. WDS supplies labels, relationships, styles and defaults. | `Button` uses a native button by default; Radix Slot supports composition. |
| `primitive` | Delegate interaction mechanics to a headless provider. WDS defines structure and action semantics. | `ConfirmDialog` uses Radix AlertDialog; the caller names the target and handles failure (`confirm.destructive`). |
| `integration` | Delegate specialized computation or rendering to an engine. Define a narrow adapter and an accessible fallback where needed. | Evaluate a table engine when selection, sorting and filtering must work together. |
| `domain` | WDS defines the cloud object, states and presentation. The consumer supplies normalized data, permissions and operations. | `ResourceUsage` accepts measured numbers. Callers display localized unknown text for missing data (`resource.missing-reading`). |
| `brand` | WDS defines section layout and hierarchy. The site supplies approved copy, assets, prices and links. | `FAQ` uses native disclosure behavior within a marketing section. |

For example, a server list with one action per row can use `Table` and `Button` (`table.row-action`). Consider a menu when secondary actions compete for space. That change alone does not justify a new table engine.

## Product evidence and gaps

Phase 5 implements the 24 reviewed candidates in the workspace. The decisions below record the original evaluation. `available[].when` and `priority` preserve the original task and review order. Check [business patterns](business-patterns.md) for current contracts, provider choices and limits. Validate with consumer data before broad adoption.

The [AppOS study](product-research/appos.md) informs the optional `priority` on candidates: P0 review first, P1 review with a matching task, P2 wait for stronger evidence. Omitted priorities remain unranked. A priority never implies an installed provider, available export or delivery commitment.

| Evidence | Decision | Acceptance before promotion |
|---|---|---|
| Docker and file actions | Evaluate DropdownMenu. Keep the frequent action visible. | Arrow navigation, Escape, focus return, narrow screens and named targets. |
| Sidebar and observation timestamps | Evaluate Tooltip. Keep critical text visible. | Hover, focus, dismissal, persistence and independent accessible names. |
| Resource and user editing | Evaluate Sheet on Dialog. | Preserve list context, form input and focus. Test long forms at 320 px. |
| Multiple lists and mixed group references | Prototype ObjectIdentity and StatusIndicator with plain text, Lucide and Badge. | Distinguish equal names; combine running workload and failed update without ambiguity. |
| Relation fields and credential selection | Use Select for short lists; evaluate Combobox underneath ObjectPicker. | Test filtered selection, denial, empty results, inline creation and cancellation. |
| ResourcePage across five kinds | Document Resource Collection and Resource Form as patterns. Compose Table, Field, Alert and ConfirmDialog. | Evaluate DataTable only with genuine coordinated sort, filters and selection. Preserve selection across refresh. |
| Workflow and deployment history | Evaluate OperationTimeline. Keep DeploymentTimeline for simple steps. | Show retry attempts, timestamps, failed step and redacted evidence. |
| Monitoring panels and charts | Compare Chart and TimeRangeSelector with ResourceUsage. | Check missing samples, time zones, units and a text equivalent. |

Keep toolbars, advanced configuration, connection testing, refresh, bulk operations and dependency binding as patterns until a stable shared contract emerges. No AppOS-specific schema, API or data-fetching dependency belongs in a WDS control.

## Evaluate a provider

Record these decisions in the pull request before adoption:

- **Need:** the two consumer cases, current limitation, alternatives tried and smallest working example. Distinguish sample screens from confirmed use in a product.
- **Fit:** keyboard paths, focus restoration, screen reader output, localization, themes, responsive layout, server rendering and measured bundle impact.
- **Maintenance:** license, upstream activity, peer dependencies, overlap with installed providers, upgrade owner and replacement path. Prefer one provider per capability. Explain any exception.
- **Contract:** what WDS standardizes, which operations stay in the consumer, and how consumers migrate. For copied registry source, record its origin, version, license and who reviews upstream changes.

## Catalog contract and updates

Version 1 uses collection membership as status. `available` contains public component exports, including aliases. Availability describes the current API and makes no claim about production adoption. `package` is the import source; `provider` describes implementation and is a display label. `ownership[category]` explains responsibility. `candidates` have an evaluation trigger and no WDS package. Increment `version` for incompatible format changes.

For example, look up the implementation of `Dialog` from the repository root:

```sh
node -p "require('./docs/product/components/component-catalog.json').available.find(c => c.name === 'Dialog')"
```

1. When promoting a candidate, remove it from `candidates`, add its public export and `available` record together, and include a changeset. Keep aliases listed until removal. Update records on rename or provider changes.
2. Add the documentation example, Storybook story and tests. Write requirements and checks on the component documentation page. Report results by page and section or an existing rule ID, including unverified manual checks.
3. Run `pnpm test` to compare the catalog with generated registry entries and the distributed JSON. Review the declared provider and usage against the implementation. Follow the [release checks](../AGENTS.md) for public changes.

`pnpm prepare:site` publishes `/component-catalog.json` from `docs/`. The installation kit includes the artifact beside `release-manifest.json`. Use the same release as the consuming application and flag unknown catalog versions.
