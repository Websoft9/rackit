# Independent state dimensions

Use `dimensions` and `states` in the [object catalog](../docs/product/objects/object-catalog.json) as the vocabulary. Each fact carries its subject, dimension, normalized value, source and observation time. Add reason and next action where known. Consumers map provider values and decide freshness thresholds. Label the dimension and value in text. A tone or icon alone cannot communicate the fact.

| Dimension | Question | Example |
|---|---|---|
| Lifecycle | Where is the managed record in its lifetime? | Active |
| Runtime | Is this workload executing? | Running |
| Health | What did the check report? | Degraded |
| Connectivity | Can the observer reach the target? | Disconnected |
| Operation | What happened to this particular attempt? | Failed |
| Publication | Is the route published? | Published |
| Configuration | Is the feature enabled by policy? | Enabled |

An application detail view may join facts from an instance, a server and the latest deployment. Label each source. Updating one fact does not overwrite the others. For a compact view prioritize the question the user asked; keep failures discoverable beside the affected action. List the observed time and time zone. Never derive runtime from a failed update, publication from health, or connectivity from configuration.

## Transitions and gaps

1. An attempt starts Pending, moves to In progress and ends Succeeded, Failed or Cancelled. A retry has a new identity. Keep the previous attempt and the last confirmed release visible. Only a separate activation observation changes the displayed active release.
2. If the host disconnects, show Disconnected. Mark the previous runtime observation as stale with its timestamp or use Unknown if no measurement exists. Do not infer Stopped. If an axis is inapplicable (for example, runtime hidden by a SaaS provider), omit it.
3. Unknown, unavailable and denied have different meanings. Map unmapped provider codes to Unknown. A permission failure can require hiding the entire record. A missing CPU reading has no meter; a measured zero has a zero-valued meter. Preserve numeric units and sample times.
4. Announce progress politely and urgent failures once. Preserve keyboard focus, inputs and redacted evidence. Show the failed step and a permitted recovery action. Test `object.state`, `deployment.failed`, `interaction.feedback` and `resource.missing-reading`.

## Compatibility

`DeploymentStatus`, `ServerStatus` and `BackupStatus` still accept the original seven-value vocabulary for existing consumers. Use a compatible component only where its label and meaning match. New designs should keep a per-dimension state in the adapter and render an explicit label with `Badge` or text. For example, use **Runtime: Running** beside **Update: Failed**. A new multidimensional public component must meet the shared control criteria before release.
