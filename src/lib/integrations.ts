export type Integration = { id: string; name: string; aliases: string[]; categories: string[]; icon: string }
export type SearchableIntegration = Integration & { search: string }

export const normalizeToolSearch = (value: string) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

export function indexIntegrations(entries: Integration[]): SearchableIntegration[] {
  return entries.map(entry => ({ ...entry, search: normalizeToolSearch([entry.name, entry.id, ...entry.aliases].join(' ')) }))
}

export function filterIntegrations(entries: SearchableIntegration[], query: string, category = '') {
  const terms = normalizeToolSearch(query).split(' ').filter(Boolean)
  return entries.filter(entry => (!category || entry.categories.includes(category)) && terms.every(term => entry.search.includes(term)))
}
