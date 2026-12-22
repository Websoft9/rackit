# Page and component principles

| Context | Page elements | Guidelines |
|---|---|---|
| `marketing` | Header → Hero → FeatureGrid → Pricing → FAQ → CTA → Footer | Use one H1 and emphasize the primary action. Get prices, billing periods and currencies from the CMS. |
| `product` | Dashboard, Table, DeploymentStatus, ResourceUsage, Tabs | Prioritize readings, status and actions. Confirm high-risk operations and preserve context on failure. |
| `documentation` | Contents, headings, examples, code and next steps | Link directly to sections and keep text selectable. On narrow screens, confine horizontal scrolling to code and table containers. |

Choose the `data-w9` context first. Space elements at 4, 8, 16, 24 and 32px intervals. Use `line` for component boundaries and `control` for interactive controls. Apply the `sm`, `md`, `lg` and `pill` radius tokens to compact elements, buttons, groups and badges respectively. Default transitions to 150ms and respect reduced-motion preferences.

## Cloud interfaces

Map provider states to `Running`, `Stopped`, `Deploying`, `Failed`, `Warning`, `Pending` or `Updating` in the application adapter. Label missing readings as unknown instead of substituting zero. Show deployment steps, timestamps and results. Pass only redacted text to log views. The application supplies charges and download URLs and controls chat messages and pending states.

## Shared components

Start new features in the consuming application. Once a second real use case emerges, assess whether to extract a shared component. Include migration examples for public API changes. Consumers should use versioned releases rather than tracking the main branch.
