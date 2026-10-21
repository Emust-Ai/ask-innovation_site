import { existsSync } from 'node:fs'
import path from 'node:path'
import env from '@next/env'
import { createClient } from '@libsql/client'
import { resolveHomepageCopy } from '../src/lib/homepage-copy'
import { content } from '../src/lib/content'
import { homepageSchema } from '../src/migrations/homepage-schema'

env.loadEnvConfig(process.cwd())
const url = process.env.DATABASE_URL || 'file:./ask-innovation.db'
if (!url.startsWith('file:')) throw new Error('For a remote database, apply the deployment migration and backup procedure first. This setup command is for local SQLite only.')

if (existsSync(path.resolve(url.slice(5)))) {
  const backup = path.resolve(`ask-innovation-before-homepage-${new Date().toISOString().replace(/[:.]/g, '-')}.db`)
  const client = createClient({ url })
  try { await client.execute({ sql: 'VACUUM INTO ?', args: [backup] }) }
  finally { client.close() }
  console.log(`Database backup saved: ${backup}`)
}

const schemaClient = createClient({ url })
try {
  const lockColumns = await schemaClient.execute('PRAGMA table_info(payload_locked_documents)')
  const statements: string[] = [...homepageSchema]
  if (!lockColumns.rows.some(row => row.name === 'global_slug')) statements.push('ALTER TABLE payload_locked_documents ADD COLUMN global_slug text')
  statements.push('CREATE INDEX IF NOT EXISTS payload_locked_documents_global_slug_idx ON payload_locked_documents (global_slug)')
  await schemaClient.batch(statements, 'write')
} finally { schemaClient.close() }

process.env.PAYLOAD_DB_PUSH = 'false'
const { default: config } = await import('../payload.config')
const { getPayload } = await import('payload')
const payload = await getPayload({ config })
try {
  const current = await payload.findGlobal({ slug: 'homepage', locale: 'all', depth: 0 })
  const savedLocales = current.texts as Record<string, unknown> | undefined
  for (const locale of ['fr', 'en'] as const) {
    if (!savedLocales?.[locale]) {
      const copy = resolveHomepageCopy(locale, undefined)
      const previous = await payload.find({ collection: 'site-pages', locale, fallbackLocale: false, where: { key: { equals: 'home' } }, limit: 1, depth: 0 })
      const legacy = previous.docs[0]
      if (legacy?.title?.trim() && legacy.title !== content[locale].home.title) copy.hero_full_headline = legacy.title
      if (legacy?.description?.trim() && legacy.description !== content[locale].home.description) copy.hero_bring_calls_and_messages_into_one = legacy.description
      await payload.updateGlobal({ slug: 'homepage', locale, data: copy, depth: 0 })
      console.log(`Homepage text initialized in ${locale}. Existing hero overrides were preserved.`)
    } else console.log(`Homepage text in ${locale} already exists; no editorial values were changed.`)
  }
} finally { await payload.destroy() }
console.log('Homepage editor ready at /admin/globals/homepage')
process.exit(0)
