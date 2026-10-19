import { readFile, writeFile, mkdir, rename } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = 'https://n8n.io/integrations/'
const input = process.argv[2]
const html = input ? await readFile(resolve(input), 'utf8') : await fetch(source, { signal: AbortSignal.timeout(30000) }).then(response => {
  if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`)
  return response.text()
})
const payload = html.match(/<script\b[^>]*\bid="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)?.[1]
if (!payload) throw new Error('Official catalog payload not found; existing snapshot preserved.')
const values = JSON.parse(payload)
const pointer = values.find(value => value && !Array.isArray(value) && typeof value === 'object' && 'integrations-overview-nodes-all' in value)?.['integrations-overview-nodes-all']
if (!Number.isInteger(pointer)) throw new Error('Catalog node index not found.')
const cache = new Map()
function decode(index) {
  if (index < 0) return null
  if (cache.has(index)) return cache.get(index)
  const value = values[index]
  if (value === null || typeof value !== 'object') return value
  const result = Array.isArray(value) ? [] : {}
  cache.set(index, result)
  for (const [key, reference] of Object.entries(value)) result[key] = decode(reference)
  return result
}
const nodes = decode(pointer)
if (!Array.isArray(nodes) || nodes.length < 1000) throw new Error('Unexpected catalog size; existing snapshot preserved.')
const iconHosts = new Set(['n8n.io', 'n8niostorageaccount.blob.core.windows.net', 'raw.githubusercontent.com'])
const categoryNames = new Map()
const ids = new Set()
const entries = nodes.map(node => {
  // Some providers publish distinct packages under the same public slug.
  const id = node.name ? `${node.slug}:${node.name}` : node.slug
  if (!node.slug || !node.displayName || ids.has(id)) throw new Error(`Invalid or duplicate connector: ${id}`)
  ids.add(id)
  const categories = (node.categories || []).map(category => {
    const id = category.url.split('/').filter(Boolean).at(-1)
    if (!id || !category.name) throw new Error('Invalid category')
    categoryNames.set(id, category.name)
    return id
  })
  let icon = ''
  if (node.logoUrl) {
    const url = new URL(node.logoUrl, source)
    if (url.protocol === 'https:' && iconHosts.has(url.hostname)) icon = url.href
  }
  return { id, name: node.displayName, aliases: (node.alias || []).filter(alias => typeof alias === 'string'), categories, icon }
})
// Preserve official popularity order. Every connector, including triggers and community nodes, remains searchable.
const featuredIds = ['google-sheets', 'slack', 'hubspot', 'salesforce', 'microsoft-outlook', 'notion']
const featured = featuredIds.map(id => entries[nodes.findIndex(node => node.slug === id)])
if (featured.some(entry => !entry)) throw new Error('A featured connector is missing.')
const metadata = { source, updatedAt: new Date().toISOString().slice(0, 10), count: entries.length, categories: [...categoryNames].map(([id, name]) => ({ id, name })).sort((a, b) => a.name.localeCompare(b.name)), featured }
await mkdir(resolve(root, 'public/data'), { recursive: true })
await mkdir(resolve(root, 'src/data'), { recursive: true })
const catalogPath = resolve(root, 'public/data/integrations.json')
const metadataPath = resolve(root, 'src/data/integrations-featured.json')
await writeFile(`${catalogPath}.tmp`, JSON.stringify(entries) + '\n')
await writeFile(`${metadataPath}.tmp`, JSON.stringify(metadata, null, 2) + '\n')
await rename(`${catalogPath}.tmp`, catalogPath)
await rename(`${metadataPath}.tmp`, metadataPath)
console.log(`Updated ${entries.length} connectors from ${source}`)
