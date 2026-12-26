# Object relationships

Read each [catalog edge](../docs/product/objects/object-catalog.json) as `from → verb → to`. `count` is the number of target records per source in the illustrated relationship: `1` required, `0..1` optional, `0..*` optional and repeatable. It does not constrain the reverse direction. `specializes` describes a type relationship: a deployment is an operation, sharing its identity. Other edges refer to records or values. This is a design vocabulary, not an exhaustive database schema.

```mermaid
flowchart LR
  Instance[Application instance] -->|realizes| Application
  Instance -->|runs on| Server
  Instance -->|uses account| Account[Platform account]
  Instance -->|depends on| Dependency[Service instance]
  Instance -->|uses| Connector
  Connector -->|references| Credential[Credential reference]
  Instance -->|has active release| Release
  Deployment -->|targets| Instance
  Deployment -->|produces| Release
  Instance -->|publishes through| Exposure
  Exposure -->|targets| Endpoint
```

## Decisions by task

- **Self-hosted:** select an eligible template and server before deployment. A logical instance can span hosts. Keep the instance identity separate from any container or host.
- **SaaS:** select or connect a provider account. Omit server selection and unavailable runtime controls. A connection alone does not imply permission to change provider resources.
- **AI:** classify AI as a capability independent of hosting. A self-hosted AI app can use an external AI provider. A SaaS AI app may use a managed provider without exposing its configuration.
- **Dependencies:** show an attached database under the consuming app, then show authorized dependents on the database. A PostgreSQL app and a service reference can describe the same underlying resource in different roles. Avoid double counting. Unbinding a reference leaves its target intact.
- **Execution:** keep workflow and run IDs separate. A retry adds a new attempt. Preserve earlier events and step outcomes. A failed attempt may produce no release.
- **Governance:** object groups organize references. Permission checks belong to the consumer. A hidden edge may mean restricted access. Never infer that deletion is safe from an empty list alone.

## Reference selection and impact

Show the source, direction, target type and qualifier. On reverse lookup name the affected sources. Handle unavailable, restricted and stale references explicitly. Do not traverse cycles indefinitely; render one hop and let the user navigate further. Keep the current selection while refreshing options. When an eligible option is created inline, return focus to the picker and retain the parent form. Validate membership and permissions again on submit. For destructive changes distinguish detach, delete and cascade; disclose the verified scope before confirmation.

Verify `object.relationship` at `/product/objects/relations/`: change hosting while keeping the AI application fixed. Confirm that account selection replaces the server requirement and that the sample connection leaves the host unchanged.
