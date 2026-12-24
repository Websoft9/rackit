# Internationalization

English defines the design contract. Consumers choose locales, own message catalogs and translate their interfaces. The documentation site uses English regardless of browser locale or stored demo preferences. Open `#internationalization` for the optional Chinese reference edition (`?translation=zh`). Translations of decisions live in `apps/docs/app/rules.zh.json`, keyed by rule ID. Remove a stale translation until reviewed; missing entries fall back to English.

## Rules v2 migration

Check `version` before reading `/design-rules.json`. For both `rules` and `guides`, replace `rule.when.en`, `rule.action.en` and `rule.check.en` with `rule.when`, `rule.action` and `rule.check`. Version 2 sets `sourceLocale` to `en`. Consumers that displayed `.zh` should supply their own translations by rule ID and fall back to the English string. Existing IDs, `terms`, `contexts` and original `culture` statements retain their meaning. The component catalog has its own version.

## Shared foundations · `i18n.layout`

- Respect explicit language choices. Resolve supported locale, base language and application fallback in that order. Mark fallback passages with their actual `lang`. Select region, time zone and currency independently.
- Provide whole messages through labels, children and accessible name props. Include icon labels, validation, empty states and live announcements. Keep the visible label in the accessible name.
- Use logical margins and padding. Set `dir` at the appropriate boundary, isolate mixed-direction names with `bdi`, and keep keyboard order consistent with reading order. Mirror navigation arrows; preserve logos, code and media controls.
- Let labels wrap before hiding an action. Test German expansion, CJK font fallback and line breaks, and Arabic shaping. Review at 320, 375 and 1440 CSS pixels, both themes and 200% zoom. Check keyboard access and spoken labels with native readers.

## Marketing UI · `brand.localization`

Use `#brand-localization` to compare headlines and destinations. Adapt the headline, CTA, image and alternative text together. Preserve the offer and verified limits. Check the target locale through the next step. For indexed pages, publish translated titles, descriptions, locale-specific canonical URLs and reciprocal `hreflang` links. Record asset rights per market. See [Brand](brand.md).

## Product UI · `product.localization`

Use `#product-localization` to compare counts, failures and recovery. Choose plural forms with the locale's message formatter or `Intl.PluralRules`; translate complete messages with named placeholders. Keep provider values, input, selection and focus stable. Sort display names with `Intl.Collator`. Use the [cloud glossary and formatting rules](content.md) for labels, timestamps and prices. Verify zero, one, many and missing readings separately.
