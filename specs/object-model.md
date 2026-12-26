# Product objects

The [catalog](../docs/product/objects/object-catalog.json) describes what a person needs to recognize and act on across Websoft9 products. It is a design contract. Consumers maintain their own domain models, access decisions, API adapters and translations. See [AppOS research](product-research/appos.md) for the source evidence.

## Scope and admission

Applications and infrastructure are the two management domains. Connections and dependencies, assets, operations and execution, observability and governance organize supporting concepts for design work. Do not turn the seven groups into mandatory navigation or marketing categories.

| Concept | Admission test | Example |
|---|---|---|
| Entity | Can users identify the same thing across tasks? | Server, workflow definition, release |
| Value | Does meaning depend on an owner or measurement context? | Port, access endpoint, reading |
| Relationship | Does a link carry its own scope or attributes? | Permission grant. Simple links live in `relations`. |
| Operation | Is there an intent or a timed execution with an outcome? | Deployment, workflow run, step run |
| Event | Is it a past observation or change? | Log entry, audit record |
| State | Does it answer one question about an object? | Runtime: Running. See [state model](state-model.md). |
| View | Does it combine several objects for a task? | Dashboard, activity history |
| Pattern | Is it a reusable interaction sequence? | Reference selection, bulk operations |
| Component | Is it a reusable rendering or interaction implementation? | Badge, Table, ConfirmDialog |

Only the first five receive catalog entries. Treat backup creation, restore, rollback and restart as operation intents. A backup snapshot persists beyond a backup job. Represent a script's source and packaging as attributes. An orchestration file specializes configuration. A connection profile maps to a connector unless it has an independent lifetime. Activity is a view of events and operations. A template, a distribution, an advertised version and a release activated on an instance answer different questions.

## Identity and representation

Keep a stable `(scope, type ID, opaque record ID)` through selection, navigation and locale changes. For a value, include its owner and relevant qualifiers such as metric and sample time. Display names, icons, translated labels and table positions cannot serve as record keys. Include scope or another safe qualifier when names collide. Use an optional trusted app mark or the group icon next to text. Never expose raw credentials or unredacted URLs.

| Surface | Required information | Interaction |
|---|---|---|
| List | Name, disambiguator, summary, task-relevant dimension | Label row actions with the target. Return focus after edits. |
| Card | Same name and qualifier, icon, one useful reading or outcome | One clear destination. Preserve unknown readings. |
| Detail | Type, name, scope, permitted metadata, relationships, timestamps and individual states | Link to causes, history and safe recovery. |
| Picker | Type, name, qualifier, eligibility and selected state | Select by stable ID. Explain unavailable choices. Preserve the parent form on cancel. |
| Confirmation | Exact target, scope, consequences and affected dependencies | Default to Cancel. Recheck authority in the product. |

Loading retains the last confirmed identity and announces progress. Empty results explain how to clear filters or create an eligible resource. On failure preserve input, identify the failed request and expose retry when permitted. For denied or removed references show a safe label without leaking protected metadata. Use the same representation rules in all locales.

### Core examples

| Subject | Identity and summary | Decision |
|---|---|---|
| Application | PostgreSQL · publisher · version 17 | Compare distributions; deploy only if offered. |
| App instance | orders · production · PostgreSQL 17 | Inspect runtime, release and dependencies. |
| Server | db-02 · production · region | Check connectivity and affected apps before maintenance. |
| Deployment | deploy-42 · orders · release 18 | Inspect the failed step, time and attempt before retrying. |
| Connector | reports · team account | Verify reachability independently of the enabled setting. |
| Reading | db-02 · CPU · sample time | Preserve measured zero; label missing and stale values. |

## Catalog v1

`id` is a stable type ID. `group` and `kind` classify it. `source` refers to an evidence key; `direction` marks a candidate. Source observations justify design exploration only. `identity` and `summary` describe display fields in English. `actions` are possible verbs subject to capabilities, state and permission. `dimensions` lists applicable axes; a consumer may omit an irrelevant one. `relations` lists supported directed examples. English is the source language. `zh` supplies reference labels. Match `rules` to `ruleIds` in the [object guides](../docs/product/objects/index.mdx).

Example: find `app-instance`, join `dimensions` by name and follow `relations` in both directions. Never import a catalog ID as a React component. Resolve actual controls against [the component catalog](../docs/product/components/component-catalog.json). When an ID changes meaning, allocate a new ID and document migration. Increment the format version for incompatible schema changes. Run `pnpm test` to validate cross-references and distribution. Consumers should flag unsupported versions.
