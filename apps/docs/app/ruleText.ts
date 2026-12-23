import translations from './rules.zh.json'

type Text = { when: string; action: string; check: string }
const chinese: Record<string, Text | undefined> = translations

export function ruleText(rule: Text & { id: string }, zh: boolean) {
  const translation = zh && chinese[rule.id]
  return translation ? { ...translation, lang: 'zh-CN' } : { ...rule, lang: 'en' }
}
