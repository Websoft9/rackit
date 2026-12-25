# Continuous governance

Use this process for changes to shared WDS decisions, assets and packages. Start with the [master plan](master-plan.md). The [pull request template](../.github/pull_request_template.md) captures the handoff from evidence to implementation. The [consumer feedback template](../.github/ISSUE_TEMPLATE/consumer-feedback.md) captures evidence after adoption or evaluation.

## Responsibilities

| Role                              | Decision or evidence owned                                                                                                                                                       |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Contributor                       | Describe the task, affected consumers and proposed change. Implement the accepted scope and record verification.                                                                 |
| WDS maintainer                    | Triage the proposal, decide what belongs in WDS, assign reviewers and approve the shared contract. Record acceptance, deferral or a decision to keep the change in the consumer. |
| Design and accessibility reviewer | Review rule IDs and sample behavior, including the recovery path, localization, keyboard and relevant assistive technology. Record what was actually tested.                     |
| Consumer owner                    | Confirm the product case, impact and rollout. Own schemas, routes, permissions and execution. Report the installed version or copied registry revision and any exception.        |
| Release maintainer                | Review compatibility, migration and the release manifest. Run the existing release workflow when authorized, and coordinate recovery if a stage fails.                           |

Name the responsible reviewers in the issue or PR. For a public contract or shared behavior change, a WDS maintainer reviews the PR, with a design/accessibility reviewer for interaction or visual changes and the affected consumer owner consulted for changes that require migration. During triage, the maintainer assigns an owner and review date to unresolved issues.

## Contribution and verification

1. **Capture evidence.** Link a consumer revision or release, the user task and reproducible, redacted observations. Start with [AppOS research](product-research/appos.md) for product decisions. Describe one-off needs in the consumer; use the [shared control criteria](architecture.md#when-to-add-a-shared-control) before adding a public export. A reproducible issue or a PR can start the review.
2. **Agree on the contract.** Record the accepted scope, alternatives, owners and affected rule IDs in the issue or PR. Update the matching rules, catalogs, examples and translations together. Update `base.json` or `palette.json` for token changes and regenerate the assets. See [component strategy](component-strategy.md) and [business patterns](business-patterns.md).
3. **Verify the result.** Record `passed`, `failed` or `unverified` with evidence for each applicable rule ID. Run the repository checks; review screenshot changes before accepting them. Record the browser, viewport, locale, theme and assistive technology for manual checks. Resolve failed acceptance checks before merging. For an outstanding manual check, record the affected scenario, rollout impact, owner and follow-up date. A sample, CI result or design review cannot establish consumer adoption by itself.
4. **Describe the change for consumers.** Include a changeset for each affected public package. Record the old and new behavior, risk and migration. For changes to registry items, rules, catalogs or assets that ship only with the site or kit, include release-note copy in the PR and review it for the site release. See [release and recovery](architecture.md#releases).

| Check ID              | Verification                                                                                                                                                                                                                                                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `governance.change`   | Trace the task and evidence to the decision and checks. On PRs, CI checks that changed package code, CSS, SVG and JSON have a new or edited changeset naming the affected package. Version-only package manifest edits are exempt. Reviewers check changeset semantics, shared build impacts and migration notes. |
| `governance.release`  | CI regenerates tracked assets and compares them to the commit. The production workflow checks the exported manifest against the release tag and clean source commit before deployment. Reviewers use the manifest to match package versions, catalogs and assets.                                                 |
| `governance.adoption` | A consumer owner provides the installed version or registry revision, scenario and outcome before marking adoption verified. An exception has a reason, reviewer, owner and review date.                                                                                                                          |

After `pnpm test`, run `pnpm check:governance` to compare generated assets to the committed files. Before committing a planned regeneration, inspect the diff and include the generated files with the sources. To check changesets for a committed branch locally, also pass its base ref: `pnpm check:governance origin/main`.

## Compatibility, deprecation and recovery

- **Patch:** fix behavior within the documented contract. **Minor:** add a compatible API or mark an old API deprecated. **Major:** remove or incompatibly change a documented API or behavior. Review visual tokens, CSS selectors, focus paths, and rule/catalog fields as contracts as well as props. Increment the relevant JSON format version for incompatible machine-readable changes.
- For a deprecation, keep the current export and catalog entry usable, identify the replacement and add a migration example to the docs and changeset. Record the first affected version, migration owner and earliest intended removal version. Before removal, verify affected consumers or agree on a transition, remove the old export and references together, and include a major changeset for the affected package. Keep links or aliases during the stated transition where feasible.
- Release notes state who is affected, old and new usage, how to verify the upgrade and how to roll back. Consumers pin the package versions in their lockfile and record the commit or tag for copied registry sources. Restore the previous versions or revert the locally copied source to roll back. For static-site or release workflow recovery, follow [Architecture and releases](architecture.md#releases).

## Build and release manifest

Open **Changelog** (`/resources/changelog/`) to find release notes and `/release-manifest.json`. Both the exported site and the installation kit carry the same manifest. Version 1 records the Git commit and dirty status (`null` when Git metadata is unavailable), the intended site release tag (`null` on local and preview builds), the workspace package versions, the filenames and format versions of the published catalogs, and the published site asset paths. The kit contains the guides under `docs/`, the catalogs under `specs/` and the design assets in its package tarballs. GitHub Release notes link the verified build and source commit and show its package versions separately from the site tag. Confirm publication in the relevant channel before claiming adoption or availability.

Match this manifest against the consumer's lockfile or recorded registry revision before using guidance. For a downstream design artifact, record the source commit or site release tag beside its token or package version and link its actual asset revision. A dirty local build can be useful for previews; it is not reproducible from the commit alone.

## Review cadence and consumer feedback

At least monthly, the WDS maintainer reviews open consumer feedback, recurring exceptions, regressions, provider updates and outstanding deprecations. Before a release, review the issues tied to that release. Record decisions and owners on the existing issues or in a single review issue when multiple consumers are affected. Move a repeated exception into the contribution process with evidence. Close resolved issues with a verified release or commit and notify affected consumers.

Report adoption per consumer, version and task: `proposed` (identified), `evaluating` (test in progress), `verified` (the consumer owner confirmed the task on that version), or `exception` (a documented deviation with a review date). An evaluation can use a redacted fixture; describe its scope. Reserve production adoption claims for evidence from the production consumer. No reporting integration with consumer products is required.

### Example trace: monitoring

The [AppOS study](product-research/appos.md) records utilization and diagnostic cases. [The monitoring guide](../docs/product/patterns/operation-monitoring.mdx) defines gaps versus measured zero and a text alternative. The [monitoring contract](business-patterns.md#task-contracts) connects that decision to Chart, TimeRangeSelector and the read-only transcript on `/product/patterns/operation-monitoring/` and to its Storybook story. The [pattern browser tests](../tests/patterns.spec.ts) verify the sample. The contribution's `.changeset/business-patterns.md` records the adapter and upgrade impact; Changesets transfers that note to the package changelogs during versioning. Use the changelogs and manifest to identify the shipped revision. This trace establishes workspace verification; consumer verification remains a separate record.
