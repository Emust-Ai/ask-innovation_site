import { homepageFields } from './homepage-fields'
import type { Locale } from './i18n'

export type HomepageTextKey = (typeof homepageFields)[number]['key']
export type HomepageCopy = Partial<Record<HomepageTextKey, string>>

const defaults = Object.fromEntries(homepageFields.map(field => [field.key, field])) as Record<HomepageTextKey, (typeof homepageFields)[number]>

export function resolveHomepageCopy(locale: Locale, value: unknown): Record<HomepageTextKey, string> {
  const source = value && typeof value === 'object' ? value as Record<string, unknown> : {}
  return Object.fromEntries(homepageFields.map(field => {
    const text = source[field.key]
    return [field.key, typeof text === 'string' && text.trim() && text.length <= field.maxLength ? text : field[locale]]
  })) as Record<HomepageTextKey, string>
}

export function getHomepageText(locale: Locale, copy?: HomepageCopy) {
  return (key: HomepageTextKey) => {
    const value = copy?.[key]
    return typeof value === 'string' && value.trim() ? value : defaults[key][locale]
  }
}
