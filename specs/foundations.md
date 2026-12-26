# Foundations

Use [Internationalization](internationalization.md) (`/product/foundations/internationalization/`) for language, direction, text expansion and localized workflows.

## Shared foundations and context

Choose the task with `data-w9` on each feature wrapper (`ui.context`). Set `data-theme="light|dark"` independently on the document root, including for portaled dialogs. Product UI and Marketing UI share the same identity, fonts, icons, color roles, control semantics, focus, motion and language conventions. A change of task can change density without changing the theme or the meaning of an action.

- **Product UI** (`product`): inspect and operate resources. Use compact controls, tabular readings and stable action placement. Keep status, error recovery and consequences visible.
- **Marketing UI** (`marketing`): discover and compare. Use larger headings and section gaps, space for artwork and one primary destination. Switch to Product UI before configuration, payment or confirmation (`brand.composition`).
- **Documentation** (`documentation`): explain a task with longer line spacing. Wrap each live example in its own task context.

```html
<main data-w9="marketing">
  <h1>Explore PostgreSQL</h1>
  <a class="w9-btn" data-variant="primary" href="#setup">Configure PostgreSQL</a>
  <section id="setup" data-w9="product">
    <h2 class="w9-title">Server settings</h2>
    <label>Server name <input class="w9-input" name="server" /></label>
  </section>
</main>
```

Each boundary resets the full set of context-sensitive variables. An element rendered through a portal inherits its DOM container's context. Set `data-w9` on the body for application-wide defaults. Within a mixed page, wrap portaled content in the intended context if its density should differ from the body.

## Token source

See [Design tokens](../docs/product/foundations/tokens.mdx) for the source files and build outputs, and [Layout & density](../docs/product/foundations/layout.mdx) for the resolved values by context.

## Layout and states

- Use `w9-row` for wrapping actions and `w9-grid` for cards. Stack when two 200 px columns plus the gap no longer fit. Keep table overflow inside the table wrapper. Check at 375 and 1440 px and at 200% zoom.
- Pair `ink` with `surface` and `on-primary` with `primary`. Use `line` for separation, `control` for input boundaries and `shadow-sm` for slight elevation. Check [contrast](accessibility.md) in both themes.
- Keep `on-primary` and `on-danger` paired with their respective default, `-hover` and `-active` fills. Focus uses a 3 px ring and offset. Disabled controls retain their explanation outside the faded control. Use `log` and `on-log` for log output.
- Give hover interactions keyboard equivalents. Preserve the focus outline. Show selected tabs with text, an underline and `aria-selected`. Explain disabled actions nearby. Associate validation text with the invalid input.
- Use `duration-fast` for short feedback. Remove nonessential transitions under reduced motion. Keep operation progress visible with text and timestamps.

## Upgrade and review

Existing token names remain available. CSS-only consumers now get density variables from `tokens.css` wherever `data-w9` is present. Replace fixed control heights with `min-height: var(--w9-size-control)`. Check custom overrides on the nearest wrapper, particularly when nesting a product form inside a campaign. Keep default button semantics and keyboard behavior in both contexts.

Review `/product/foundations/layout/`, `/product/foundations/interaction/` and `/product/foundations/typography/` with the checks on those pages: `layout.density`, `interaction.feedback` and `type.hierarchy`. The Shared Foundations story and the layout guide use the same comparison. Verify both themes and languages.
