# Business patterns

Open **Business patterns** (`/product/patterns/`) in the documentation or Storybook. Each example owns local state. The [pattern catalog](../docs/product/patterns/pattern-catalog.json) records steps, recovery and JSX examples. Match `patterns[].id` to the page `id` in the [pattern documentation](../docs/product/patterns/index.mdx). Resolve `objects` against [object IDs](../docs/product/objects/object-catalog.json) and `controls` against [available exports](../docs/product/components/component-catalog.json). Version 1 uses English source text.

## Task contracts

| Rule | Consumer cases | Interaction and recovery |
|---|---|---|
| `pattern.collection` | Server inventory; installed apps | Sort by keyboard, use Space to select, filter and change pages. Review hidden selections before a bulk operation. Preserve IDs on refresh and retry. |
| `pattern.detail` | Server labels; user profiles | Check breadcrumb and scope. Open the sheet, cancel with Escape or save, then verify focus returns. Expand history and scroll by keyboard. |
| `pattern.creation` | Server registration; scheduled maintenance | Validate the name, preserve the region and reveal optional fields. Type a date or open the calendar by keyboard. |
| `pattern.reference` | Host binding; provider account selection | Search by qualifier, use arrows and Enter, explain unavailable options. Preserve the parent draft on Escape. Create inline only with permission. |
| `pattern.connection` | Connector endpoints; AI providers | An enabled connector may be unreachable. Clear obsolete results on target change. Announce progress, time and a correction. |
| `pattern.deployment` | Application upgrade; configuration rollout | Check JSON, target and impact. Return to edit or confirm explicitly. Tab leaves the editor. The sample accepts a numeric version string and one to five replicas. |
| `pattern.monitoring` | Server utilization; container diagnostics | Select inclusive dates. Preserve gaps and zero. Provide a table, full list and transcript. |
| `pattern.recovery` | Port conflict; workflow failure | Keep the prior release and failed attempt. Prevent duplicate retries. Append the new outcome, timestamp and step. |
| `pattern.destructive` | Instance deletion; backup removal | Name the scope and loss, focus Cancel, verify Escape. After removal focus the next action or reset. |

These are design use cases. See [AppOS research](product-research/appos.md) for observed use. External adoption still requires consumer verification. Products own requests, permissions, real timestamps, mutations and retries. Revalidate selection and impact before execution.

## Integration contracts

- Import `@websoft9/styles/theme.css` once. Use `data-w9="product"` and set `data-theme` on the document root for portals. Supply localized text and accessible names. Radix triggers require a single focusable child forwarding props and refs. Use Sheet for edits, Popover for short nonmodal tasks and ConfirmDialog for irreversible actions.
- Native HTML covers breadcrumbs, pagination, separators and loading announcements. React Aria handles searchable selection and date segmentation. Supply valid `YYYY-MM-DD` strings or `null`; ranges contain `start` and `end`. TimeRangeSelector reserves `custom`. Consumers convert dates to instants in an explicit time zone.
- TanStack Table v8 uses stable row IDs, controlled selection and optional one-based pagination. Filter and sort before slicing. TanStack Virtual is for read-only streams. Preserve full-list access for text search and assistive technology. Prefer Table for simple lists.
- Chart.js draws one series with a table equivalent. Points contain a `label` and finite `value` or `null`. CodeMirror provides JSON editing, undo and syntax diagnostics. Consumers validate domain rules. xterm.js provides read-only ANSI playback and a transcript. Pass only bounded, trusted, redacted output. No network or shell connection is included.
- These three engines load on mount. Support dynamic imports including the xterm stylesheet in the consumer bundler. Dependencies install with the package. Review bundle size and licenses before adoption. Chart.js was selected for the single-series adapter and CodeMirror for JSON diagnostics. The table, textarea and transcript provide fallback access.

Upgrade styles, UI and product packages together. Existing Table, Select, DeploymentTimeline, DeploymentStatus and Terminal calls remain supported. Use OperationTimeline for separate attempts and StatusIndicator for independent axes. Find live examples, import snippets and registry links under `/product/components/`, `/product/cloud-components/` and `/product/data-visualization/`.
