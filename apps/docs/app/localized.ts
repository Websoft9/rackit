export type LocalizedText = { en?: string; zh?: string }

/** Default to English. Use the requested language when present, otherwise fall back to the other one. */
export function localized(value: LocalizedText, zh = false) {
  if (zh) return value.zh || value.en || ''
  return value.en || value.zh || ''
}
