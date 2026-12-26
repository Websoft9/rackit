---
name: websoft9-dashboard
description: Build Websoft9 cloud dashboards, marketplace cards and operational views.
---

Read `docs/product/patterns/pattern-catalog.json` or `/pattern-catalog.json` from the matching release. For version 1 match the task ID to the `id` of a guide under `docs/product/patterns/`, or choose that guide on `/product/patterns/`. Resolve object IDs and control names, verify the recovery path and report the guide and check. Keep diagnostic playback read-only.

Apply `i18n.layout` and `product.localization`. Keep identifiers stable, translate full messages and accessible names, and verify plural forms, time zones, currencies and recovery in the consumer's locales.

Require `@fontsource-variable/inter` (or equivalent Inter font files) before `@websoft9/styles/theme.css`. Use data-w9="product". Read `docs/product/objects/object-catalog.json` or `/object-catalog.json` from the matching site. In version 1 resolve the type ID, follow incoming and outgoing relations and map observations to the allowed dimensions. Apply `object.identity`, `object.representation`, `object.relationship` and `object.state`. Preserve scope and record identity. A failed operation does not establish runtime failure. Keep account connection independent of server deployment. Use DeploymentStatus only for compatible labels. Show unknown states as text and use ResourceUsage for measured values. Expose timestamps, loading, stale, empty, permission and retry states. Keep side effects outside presentation components, redact logs, confirm destructive actions and check keyboard access to tables and dialogs. Never connect a demo command field directly to a shell.
