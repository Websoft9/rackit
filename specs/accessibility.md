# WCAG 2.2 AA checks

Run `pnpm test`, `pnpm build` and `pnpm e2e` before merging. Automated checks cover semantic colors, axe rules on selected pages and dialogs, focus restoration, search, themes, mobile navigation and visual snapshots.

Linux Chrome reference images live in `tests/docs.spec.ts-snapshots/`. For intentional visual changes, run `pnpm e2e --update-snapshots` and review each image.

## Manual review

1. Reach every action using only the keyboard. Keep focus visible and unobscured. Verify that Escape closes dialogs and returns focus to the trigger.
2. Use a screen reader to check heading order, table headers, dialog titles, status updates, input errors and image alternatives. Give icon buttons accessible names.
3. Check contrast ratios of at least 4.5:1 for ordinary text and 3:1 for large text and essential control boundaries. Review hover, selected, disabled and error states in both themes.
4. Check reflow and interaction at 320px width and 200% zoom. Test long English and Chinese text, reduced motion, high contrast and touch input. Targets should measure at least 24×24 CSS pixels or meet the spacing exception.

Automated results apply only to the tested scenarios. Assess conformance with real content, devices and assistive technologies.
