# Page and component principles

| Context | Page elements | Guidelines |
|---|---|---|
| `marketing` | Header → Hero → FeatureGrid → Pricing → FAQ → CTA → Footer | Use one H1 and emphasize the primary action. Get prices, billing periods and currencies from the CMS. |
| `product` | Dashboard, Table, DeploymentStatus, ResourceUsage, Tabs | Prioritize readings, status and actions. Confirm high-risk operations and preserve context on failure. |
| `documentation` | Contents, headings, examples, code and next steps | Link directly to sections and keep text selectable. On narrow screens, confine horizontal scrolling to code and table containers. |

Choose the `data-w9` context first. Use [context spacing](foundations.md) for panels, rows and sections. Use `line` for component boundaries and `control` for interactive controls. Apply the `sm`, `md`, `lg` and `pill` radius tokens to compact elements, buttons, groups and badges respectively. Default transitions to 150ms and respect reduced-motion preferences.

## Cloud interfaces

Map provider observations to [independent dimensions](state-model.md) in the application adapter. Keep the existing seven-value status API for compatible labels. Label missing readings as unknown instead of substituting zero. Show deployment steps, timestamps and results. Pass only redacted text to log views. The application supplies charges and download URLs and controls chat messages and pending states.

## Shared components

Start new features in the consuming application. Once a second real use case emerges, apply the [shared control criteria](architecture.md#when-to-add-a-shared-control). Include migration examples for public API changes. Consumers should use versioned releases rather than tracking the main branch.
