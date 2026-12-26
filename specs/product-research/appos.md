# AppOS · primary product reference

Source: [Websoft9/AppOS web](https://github.com/Websoft9/AppOS/tree/d25dbbdef7f960ed1ee79380c52d2825b851fb67/web) at `d25dbbdef7f960ed1ee79380c52d2825b851fb67`. This is a static source review. The [brand positioning](../brand.md#product-positioning) sets the product direction. A source observation cannot confirm deployment, user demand or support in any release.

## Observations and decisions

Paths below are relative to `web/src` at the pinned revision. The first column supplies evidence keys for [the catalog](../../docs/product/objects/object-catalog.json).

| Key | Evidence | Task and WDS decision |
|---|---|---|
| `groups` | `lib/object-types.ts`, `lib/groups.ts` | Group 11 kinds of references: app, server, topic, secret, shared environment, service instance, AI provider, platform account, certificate, connector and script. Keep type and stable identity together. A group membership grants no permissions. |
| `store` | `lib/store-types.ts` | Compare catalog entries and distributions before installation. Keep the product, template and distribution distinct from an installed instance. |
| `apps` | `pages/apps/types.ts` | Inspect releases, endpoints and publication separately. Preserve runtime, health and connectivity when the last operation changes. |
| `resources` | `components/resources/resource-page-types.ts`, `ResourcePage.tsx`, `ReferenceSelect.tsx` in the same folder | Pick, filter or create related resources. Five pages use the resource collection: servers, service instances, AI providers, platform accounts and connectors. A relation control receives options and callbacks. |
| `runtime` | `components/docker`, `components/servers`, `components/layout/Sidebar.tsx` | Inspect images, containers, networks and volumes. Separate the host from what it runs. Gateway and tunnel are different ways of exposing or reaching resources. |
| `assets` | `lib/assets-api.ts` | Find scripts, prompts and Skills by kind. Source (local or reference) and packaging (file or folder) are independent attributes. |
| `actions` | `pages/deploy/actions/action-types.ts`, `lib/workflows-api.ts` | Follow an operation, failed step and retry. Separate a workflow definition from each run and step. |
| `monitor` | `lib/monitor-api.ts`, `components/monitor`, `components/resources/resource-status.tsx` | Show measurements with units, time and availability. Enabled configuration and actual reachability answer different questions. |
| `navigation` | `components/layout/Sidebar.tsx`, `locales/en/navigation.json` | Identify task areas such as credentials, audit and activity. A navigation destination can be a view over multiple records. |
| `direction` | [Positioning](../brand.md#product-positioning) and [proposed resource taxonomy](https://github.com/Websoft9/AppOS/blob/d25dbbdef7f960ed1ee79380c52d2825b851fb67/specs/adr/resource-taxonomy-instance-connector.md) | Candidate concepts support future SaaS, AI and infrastructure cases. Validate against a consumer task before promotion. |

## Reproducible usage signal

At this revision, enumerate `.tsx` files under `web/src/`, excluding paths containing `.test.` and `/components/ui/`. For each of the 191 files count each distinct JSX tag matching `<([A-Z][A-Za-z0-9]*)[\s/>]` once. This heuristic misses aliases and indirect composition and can include similarly named components. It measures files, not users, installations or independent products.

| Tag | Files | Examples |
|---|---:|---|
| DropdownMenu | 37 | DockerPanel, FileManagerPanel |
| AlertDialog | 32 | AssetFamilyPage, ContainersTab |
| Table | 28 | ImagesTab, VolumesTab |
| Tooltip | 17 | Sidebar, ResourceStatusTimestamp |
| Sheet | 7 | ResourcePage, EditUserSheet |
| Popover / Collapsible | 5 each | MonitorTargetPanel / Sidebar |
| ResourcePage | 5 | Connectors, servers |
| TimeSeriesChart | 4 | OverviewPage, PlatformStatusPage |
| MonitorTargetPanel / ResourceStatusTimestamp | 3 each | ServerMonitorTab / AI providers |
| ReferenceSelect / RefreshButton | 2 each | ResourceFormField / ResourceHub |

## Adoption boundary

Keep AppOS routes, record fields, credential handling, query logic, authorization, styling and layout in AppOS. Rebuild the interaction with WDS tokens and accessible controls. Compare the [gap decisions](../component-strategy.md#product-evidence-and-gaps) with another task before adding an export. For updates, record a new revision and changed observations, validate the affected rules and report adoption separately. No AppOS checkout or network request is required to build WDS.
