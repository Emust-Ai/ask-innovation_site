import env from '@next/env'

env.loadEnvConfig(process.cwd())

const { default: config } = await import('../payload.config')
const { getPayload } = await import('payload')
const { documentFor, slugs } = await import('../src/lib/legal-content')
const { legalDocumentToLexical } = await import('../src/lib/legal-lexical')

const payload = await getPayload({ config })
try {
  for (const key of slugs) {
    const existing = await payload.find({ collection: 'legal-documents', where: { key: { equals: key } }, limit: 1, depth: 0 })
    if (existing.docs.length) { console.log(`Already exists: ${key}`); continue }

    const french = documentFor('fr', key)
    const english = documentFor('en', key)
    const created = await payload.create({
      collection: 'legal-documents', locale: 'fr', draft: true, depth: 0,
      data: { key, title: french.title, introduction: french.introduction, body: legalDocumentToLexical(french), _status: 'draft' },
    })
    // The shared draft status stays in place. Save EN to the main document as
    // well so both translations are present when an admin later publishes it.
    await payload.update({
      collection: 'legal-documents', id: created.id, locale: 'en', depth: 0,
      data: { title: english.title, introduction: english.introduction, body: legalDocumentToLexical(english), _status: 'draft' },
    })
    console.log(`Created draft: ${key} (FR and EN)`)
  }
} finally {
  await payload.db.destroy?.()
}
process.exit(0)
