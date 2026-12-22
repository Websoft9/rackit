# Foundations

Choose `data-w9` on the feature wrapper. [Theme CSS](../packages/styles/theme.css) applies density overrides to the [base tokens](../packages/tokens/base.json).

| Context | Body | Line height | `space-md` | `radius-lg` |
|---|---:|---:|---:|---:|
| product | 14 px | 1.6 | 12 px | 10 px |
| documentation | 16 px | 1.72 | 16 px | 14 px |
| marketing | 16 px | 1.6 | 20 px | 18 px |

Font sizes assume a 16 px root. Keep `rem` sizing. Use `display` for brief headlines, `title` for sections, `body` for prose and `sm` for dense readings. Preserve heading order, code in monospace and normal Chinese letter spacing.

## Layout and states

- Use `w9-row` for wrapping actions and `w9-grid` for cards. Stack when two 200 px columns plus the gap no longer fit. Keep table overflow inside the table wrapper. Check at 375 and 1440 px and at 200% zoom.
- Pair `ink` with `surface` and `on-primary` with `primary`. Use `line` for separation, `control` for input boundaries and `shadow-sm` for slight elevation. Check [contrast](accessibility.md) in both themes.
- Give hover interactions keyboard equivalents. Preserve the focus outline. Show selected tabs with text, an underline and `aria-selected`. Explain disabled actions nearby. Associate validation text with the invalid input.
- Use `duration-fast` for short feedback. Remove nonessential transitions under reduced motion. Keep operation progress visible with text and timestamps.

Review `#layout`, `#interaction` and `#typography` with the matching [guide checks](design-rules.json).
