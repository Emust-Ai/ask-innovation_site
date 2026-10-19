// Internal asset preparation only; no vendor URLs are served by the frontend.
import { mkdir, writeFile } from 'node:fs/promises'
import { askIntegrations } from '../src/lib/ask-integrations.ts'

const origin = 'https://n8n.io'
const response = await fetch(`${origin}/sitemap-integrations.xml`)
if (!response.ok) throw new Error(`Catalog source returned ${response.status}`)
const xml = await response.text()
const slugs = [...xml.matchAll(/<loc>https:\/\/n8n\.io\/integrations\/([^/<]+)\/?<\/loc>/g)].map(match => match[1]).filter(slug => !slug.includes('n8n') && !['partner-built'].includes(slug))
const curated = new Map(askIntegrations.map(tool => [tool.slug, tool.name]))
const terms = { ai: 'AI', api: 'API', aws: 'AWS', crm: 'CRM', css: 'CSS', csv: 'CSV', ftp: 'FTP', github: 'GitHub', graphql: 'GraphQL', http: 'HTTP', hubspot: 'HubSpot', imap: 'IMAP', json: 'JSON', mysql: 'MySQL', oauth: 'OAuth', openai: 'OpenAI', postgres: 'Postgres', postgresql: 'PostgreSQL', redis: 'Redis', rss: 'RSS', s3: 'S3', sms: 'SMS', sql: 'SQL', ssh: 'SSH', supabase: 'Supabase', url: 'URL', woocommerce: 'WooCommerce', wordpress: 'WordPress', xml: 'XML', youtube: 'YouTube', zendesk: 'Zendesk' }
const catalog = [...new Set(slugs)].map(slug => ({ slug, name: curated.get(slug) || slug.split('-').map(word => terms[word] || word[0]?.toUpperCase() + word.slice(1)).join(' ') })).sort((a, b) => a.name.localeCompare(b.name))
if (catalog.length < 1000) throw new Error(`Unexpected catalog size: ${catalog.length}`)
await mkdir('public/integrations', { recursive: true })
await writeFile('public/integrations/catalog.json', JSON.stringify(catalog))
await Promise.all(askIntegrations.map(async tool => {
  const response = await fetch(`${origin}/nodes/${tool.slug}.svg`)
  if (!response.ok) throw new Error(`Icon unavailable: ${tool.slug}`)
  const svg = (await response.text()).replace(/<!--[\s\S]*?-->/g, '').replace(/<metadata[\s\S]*?<\/metadata>/g, '')
  if (!svg.includes('<svg') || /<script|onload=|https?:\/\//i.test(svg.replace(/http:\/\/www\.w3\.org\/[^"']+/g, ''))) throw new Error(`Unexpected SVG content: ${tool.slug}`)
  await writeFile(`public/integrations/${tool.slug}.svg`, svg)
}))
console.log(JSON.stringify({ catalogEntries: catalog.length, localIcons: askIntegrations.length }))
