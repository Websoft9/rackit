# Page and component principles

## Industrial minimalism

**Industrial precision, digital simplicity.** Rackit puts a simple interface over a complex, precisely engineered system. The rack is a design analogy: rails align modules, a faceplate summarizes what matters and each reading leads back to evidence. See `/brand/identity/philosophy/` and `/brand/identity/principles/`. The [Arco introduction](https://arco.design/docs/spec/introduce) informed the choice to explain the philosophy with a single illustration. The assembly drawing in `Industrial.tsx` is original Rackit artwork and illustrates a concept, not a deployment topology.

Apply `design.philosophy` and `design.principles` with `object.state` and `ui.context`. For the [AppOS update example](product-research/appos.md), verify:

| Principle  | Review question                                                                      |
| ---------- | ------------------------------------------------------------------------------------ |
| Precision  | Can readers distinguish a running version from a failed update?                      |
| Order      | Can they identify the app before interpreting its readings?                          |
| Modularity | Do the app and host retain their identities when panels reflow?                      |
| Control    | Can they inspect impact before retrying and return with focus and filters preserved? |
| Simplicity | With diagnostics closed, are the affected version and route to evidence visible?     |

## Visual studies under review

Use `design.directions` at `/brand/identity/visual-directions/`. Both studies use the existing palette, outlined icons with explicit labels and the same original exploded view. Reserve blue for emphasis and scales for actual readings. Compare without a logo, in both locales and themes. Record which version is running, which update failed and which visual cue people remember. Keep both treatments local pending a decision; no package migration is required.

| Element                  | A · Light industrial                | B · Strong industrial                           |
| ------------------------ | ----------------------------------- | ----------------------------------------------- |
| Geometry and rhythm      | Rounded group, open spacing         | Square frame, rails and ruled slots             |
| Color and type           | Tinted surface, sans-serif readings | Ink nameplate, monospaced readings              |
| Illustration and pattern | Blue outlines on a soft field       | Technical outlines, registration marks and grid |
| Motion proposal          | Fade in detail                      | Reveal along a rail                             |
| Trial context            | Reading and routine work            | Brand artwork and architecture                  |

Both motion proposals must preserve a readable static frame and skip movement under reduced motion. Keep `brand.visual` and `brand.imagery` in force for production.

## Contexts

| Context         | Page elements                                              | Guidelines                                                                                                                        |
| --------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `marketing`     | Header → Hero → FeatureGrid → Pricing → FAQ → CTA → Footer | Use one H1 and emphasize the primary action. Get prices, billing periods and currencies from the CMS.                             |
| `product`       | Dashboard, Table, DeploymentStatus, ResourceUsage, Tabs    | Prioritize readings, status and actions. Confirm high-risk operations and preserve context on failure.                            |
| `documentation` | Contents, headings, examples, code and next steps          | Link directly to sections and keep text selectable. On narrow screens, confine horizontal scrolling to code and table containers. |

Choose the `data-w9` context first. Use [context spacing](foundations.md) for panels, rows and sections. Use `line` for component boundaries and `control` for interactive controls. Apply the `sm`, `md`, `lg` and `pill` radius tokens to compact elements, buttons, groups and badges respectively. Default transitions to 150ms and respect reduced-motion preferences.

## Cloud interfaces

Map provider observations to [independent dimensions](state-model.md) in the application adapter. Keep the existing seven-value status API for compatible labels. Label missing readings as unknown instead of substituting zero. Show deployment steps, timestamps and results. Pass only redacted text to log views. The application supplies charges and download URLs and controls chat messages and pending states.

## Shared components

Start new features in the consuming application. Once a second real use case emerges, apply the [shared control criteria](architecture.md#when-to-add-a-shared-control). Include migration examples for public API changes. Consumers should use versioned releases rather than tracking the main branch.
