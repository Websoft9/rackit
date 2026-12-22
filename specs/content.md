# Product content

Use English by default and honor an explicit locale. Maintain the bilingual cloud glossary in `terms` in [design-rules.json](design-rules.json). Keep product names, versions, hostnames and API values unchanged. Translate visible labels only. Show unknown state as text when no supported provider state matches.

| Situation | English | 中文 |
|---|---|---|
| Action | Create backup | 创建备份 |
| Empty | No backups yet. Create one before upgrading. | 暂无备份。请先创建备份再升级。 |
| Pending | Creating backup for web-01… | 正在为 web-01 创建备份…… |
| Error | Changes to web-01 were not saved. Port 443 is in use. Choose another port. | web-01 的更改未保存。端口 443 已被占用。请选择其他端口。 |

Use sentence case and omit punctuation on buttons. Keep whole sentences together for translation. Explain the outcome, verified cause and available recovery. Preserve entered values. Avoid exposing raw logs or sensitive identifiers in errors.

Format timestamps with `Intl.DateTimeFormat` and an explicit time zone. Preserve the instant in `<time dateTime>`. Format supplied charges with `Intl.NumberFormat`, an explicit currency and a localized billing period. Switching languages preserves the currency, amount and instant. Check `#formats` in both languages.
