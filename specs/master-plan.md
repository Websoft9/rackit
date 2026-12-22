# Websoft9 design system plan

People and agents should reach the same decision from the same evidence. Start with a task: deploy an app from the marketplace, inspect its status in the console and recover from failure. Use sample data. The consuming product owns permissions, requests and retries.

## Where decisions belong

These are documentation destinations. Add navigation when there is useful content. Keep existing URLs working as pages move.

| Area | First question to answer |
|---|---|
| Overview | Where should a designer, developer or agent start? |
| Brand | How do logos, imagery and voice identify Websoft9? |
| Foundations | Which token, layout, density and motion apply here? |
| Components | Which control, props and keyboard behavior fit this action? |
| Patterns | How do validation, waiting, confirmation and recovery work across pages? |
| Objects | Which identity, status and actions follow an app, server or deployment across views? |
| Data visualization | How are units, trends, thresholds and absent readings conveyed? |
| Templates | How do the six existing page examples compose these decisions? |
| Content | How do English and Chinese labels, errors, dates and costs correspond? |
| Accessibility | How can a reviewer verify each interaction with assistive technology? |
| Resources | Where are tokens, assets, Storybook, registry items and agent rules? |
| Contribute | Who reviews a change, and how do consumers migrate? |

## One decision, two audiences

Author shared decisions in [design-rules.json](design-rules.json). The component page renders the guidance in the selected language. Agents read the same file from the installation kit or `/design-rules.json` on the matching documentation site.

- `version` identifies the file format. Increment it for incompatible changes. Keep `id` stable for the same decision and assign a new ID when its meaning changes.
- `component` is a registry name with a corresponding documentation example. `when`, `action` and `check` each require `en` and `zh`. Describe a user situation, the expected behavior and an observable outcome.
- `guides` uses the same decision fields with a documentation `page` slug instead of a component. Use this for brand, layout, interactions and content. `terms` maps English cloud labels to Chinese. Both are additive version 1 fields. See [brand](brand.md), [foundations](foundations.md) and [content](content.md).
- A component page should also include a live example, alternatives, API, states and keyboard behavior. Link to related patterns. Exported types define the API; token sources define values.
- Agents select applicable rules by task and component, cite IDs and report each check as passed, failed or unverified. If a rule is missing, record the gap. Reviewers verify both translations and actual behavior. A successful JSON check alone only establishes structure and distribution.

Example: ask a person and an agent to display a server with missing CPU data beside one reporting 0%. Both should preserve the measured zero and label the absent reading as unknown (`resource.missing-reading`). Verify the distinction visually and with a screen reader.

## Delivery and acceptance

| Stage | Scope | Evidence required to finish |
|---|---|---|
| 1. Shared guidance | Pilot Button, DeploymentStatus and ResourceUsage. | The three bilingual pages and agent download agree; a reviewer and an agent independently apply the CPU example above. |
| 2. Visual language and content | Document layout, interaction states, typography, brand and cloud terminology. | Review the same app identity and status in marketplace and console examples at 375 and 1440 px, both themes and languages. |
| 3. Controls | Start with field errors, alert messages, confirmation and table actions. Assess Checkbox, Textarea, Menu and Pagination against real usage. | Document two consumer cases before extracting a shared control. Include API, states, keyboard checks, Storybook, registry and consumer tests. |
| 4. Workflows | Define Application, Server and Deployment. Separate reusable interaction patterns from page templates. | Walk through deployment, missing metrics, failure and recovery with sample data. Verify preserved input, redacted logs, timestamps and focus. |
| 5. Maintenance | Assign reviewers, map design assets to shipped versions and document changes. | Trace one change through design review, rules, examples, tests and release notes. Include migration steps for breaking changes. |

For each change, record the task, affected consumers, decision and verification in the pull request. Check [principles](principles.md), [accessibility](accessibility.md) and [architecture](architecture.md) first. Use [external references](references.md) for the specific question still open.
