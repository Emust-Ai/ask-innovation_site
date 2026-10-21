import type { Locale } from './i18n'

export type TextFieldSpec = { key: string; section: string; label: string; fr: string; en: string; maxLength: number; description?: string }
export type PageText = Record<string, string>

export function textField(section: string, key: string, label: string, fr: string, en: string, maxLength = Math.max(160, Math.max(fr.length, en.length) * 3), description?: string): TextFieldSpec {
  return { section, key, label, fr, en, maxLength, description }
}

export function resolvePageText(fields: readonly TextFieldSpec[], locale: Locale, value: unknown): PageText {
  const source = value && typeof value === 'object' ? value as Record<string, unknown> : {}
  return Object.fromEntries(fields.map(field => {
    const text = source[field.key]
    return [field.key, typeof text === 'string' && text.trim() && text.length <= field.maxLength ? text : field[locale]]
  }))
}

export function pageTextReader(fields: readonly TextFieldSpec[], locale: Locale, copy?: PageText) {
  const resolved = resolvePageText(fields, locale, copy)
  return (key: string, values: Record<string, string | number> = {}) => (resolved[key] || '').replace(/\{(\w+)\}/g, (token, name: string) => values[name] === undefined ? token : String(values[name]))
}
