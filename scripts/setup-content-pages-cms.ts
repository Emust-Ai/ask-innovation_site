import { existsSync } from 'node:fs'
import path from 'node:path'
import env from '@next/env'
import { createClient } from '@libsql/client'
import { contentPagesSchema } from '../src/migrations/content-pages-schema'
import { contentPageDefinitions, type ContentPageSlug } from '../src/lib/content-page-fields'
import { resolvePageText } from '../src/lib/page-text'

env.loadEnvConfig(process.cwd())
const url = process.env.DATABASE_URL || 'file:./ask-innovation.db'
if (!url.startsWith('file:')) throw new Error('This setup supports local SQLite. Back up and migrate a remote database through its deployment migration process.')
if (!existsSync(path.resolve(url.slice(5)))) throw new Error('Initialize a new database with npm run db:init before running this setup.')
const client = createClient({ url })
try {
  const backup = path.resolve(`ask-innovation-before-content-pages-${new Date().toISOString().replace(/[:.]/g, '-')}.db`)
  await client.execute({ sql: 'VACUUM INTO ?', args: [backup] })
  console.log(`Database backup saved: ${backup}`)
  const columns = await client.execute('PRAGMA table_info(payload_locked_documents)')
  const statements = [...contentPagesSchema]
  if (!columns.rows.some(column => column.name === 'global_slug')) statements.push('ALTER TABLE payload_locked_documents ADD COLUMN global_slug text')
  statements.push('CREATE INDEX IF NOT EXISTS payload_locked_documents_global_slug_idx ON payload_locked_documents (global_slug)')
  await client.batch(statements, 'write')
} finally { client.close() }

process.env.PAYLOAD_DB_PUSH = 'false'
const { default: config } = await import('../payload.config')
const { getPayload } = await import('payload')
const payload = await getPayload({ config })
try {
  for (const slug of Object.keys(contentPageDefinitions) as ContentPageSlug[]) {
    const definition = contentPageDefinitions[slug]
    const current = await payload.findGlobal({ slug, locale: 'all', depth: 0 })
    const saved = current.texts as Record<string, unknown> | undefined
    for (const locale of ['fr', 'en'] as const) {
      if (saved?.[locale]) { console.log(`${slug} ${locale}: existing edits preserved.`); continue }
      const previous = await payload.find({ collection: 'site-pages', locale, fallbackLocale: false, where: { key: { equals: definition.legacy } }, limit: 1, depth: 0 })
      const legacy = previous.docs[0]
      const text = resolvePageText(definition.fields, locale, {
        hero_eyebrow: legacy?.eyebrow, hero_title: legacy?.title, hero_description: legacy?.description,
      })
      await payload.updateGlobal({ slug, locale, data: { texts: text }, depth: 0 })
      console.log(`${slug} ${locale}: initialized with existing wording and hero edits.`)
    }
  }
} finally { await payload.destroy() }
console.log('About, Pricing, and Métiers editors are ready under Website in the CMS.')
process.exit(0)
