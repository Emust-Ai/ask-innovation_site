import assert from 'node:assert/strict'
import { test } from 'node:test'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import type { Client } from '@libsql/client'
import { buildConfig, getPayload } from 'payload'
import { Homepage } from '../src/cms/homepage'
import { resolveHomepageCopy } from '../src/lib/homepage-copy'
import { homepageSchema } from '../src/migrations/homepage-schema'
import { homepageFields } from '../src/lib/homepage-fields'

test('homepage saves preserve the other language, unrelated text, and history', async () => {
  const config = buildConfig({
    secret: 'isolated-homepage-text-test-secret',
    globals: [{ ...Homepage, lockDocuments: false }],
    collections: [{ slug: 'users', auth: true, fields: [{ name: 'role', type: 'text' }] }],
    localization: { locales: ['fr', 'en'], defaultLocale: 'fr', fallback: false },
    db: sqliteAdapter({ client: { url: 'file::memory:' }, push: false }),
    telemetry: false,
  })
  const payload = await getPayload({ config })
  const database = payload.db.client as unknown as Client
  try {
    const editableFields = payload.config.globals.find(global => global.slug === 'homepage')!.flattenedFields.filter(field => 'virtual' in field && field.virtual)
    assert.equal(editableFields.length, homepageFields.length)
    for (const field of editableFields) assert.equal(field.admin?.readOnly, false, `Homepage field ${field.name} must stay editable after Payload config sanitization`)
    await database.batch([...homepageSchema], 'write')
    await database.batch([...homepageSchema], 'write')
    await assert.rejects(payload.updateGlobal({ slug: 'homepage', locale: 'en', overrideAccess: false, data: { hero_your_customer: 'Unauthorized edit' } }), { status: 403 })
    await payload.updateGlobal({ slug: 'homepage', locale: 'fr', overrideAccess: false, user: { id: 1, collection: 'users', email: 'editor@example.test', role: 'admin' }, data: { hero_your_customer: 'Votre accueil client', closing_write_to_us: 'Contactez-nous' } })
    const first = await payload.findGlobalVersions({ slug: 'homepage', locale: 'fr', limit: 1, sort: '-createdAt' })
    await payload.updateGlobal({ slug: 'homepage', locale: 'en', data: { hero_your_customer: 'Your customer hub' } })
    await payload.updateGlobal({ slug: 'homepage', locale: 'fr', data: { hero_your_customer: 'Votre nouveau contact' } })
    const fr = await payload.findGlobal({ slug: 'homepage', locale: 'fr', fallbackLocale: false })
    const en = await payload.findGlobal({ slug: 'homepage', locale: 'en', fallbackLocale: false })
    assert.equal(fr.hero_your_customer, 'Votre nouveau contact')
    assert.equal(fr.closing_write_to_us, 'Contactez-nous')
    assert.equal(en.hero_your_customer, 'Your customer hub')
    assert.equal(en.closing_write_to_us, 'Write to us')
    assert.equal(fr.hero_book_a_demo, 'Réserver une démo')
    await payload.updateGlobal({ slug: 'homepage', locale: 'en', data: { texts: { closing_write_to_us: 'Start a conversation', unknown: 'discard me' } } })
    const apiEdit = await payload.findGlobal({ slug: 'homepage', locale: 'en' })
    assert.equal(apiEdit.hero_your_customer, 'Your customer hub')
    assert.equal(apiEdit.closing_write_to_us, 'Start a conversation')
    assert.equal('unknown' in (apiEdit.texts as Record<string, unknown>), false)
    await payload.updateGlobal({ slug: 'homepage', locale: 'fr', data: { hero_your_customer: '' } })
    assert.equal((await payload.findGlobal({ slug: 'homepage', locale: 'fr' })).hero_your_customer, 'Votre centre')
    assert.ok(first.docs.length)
    await payload.restoreGlobalVersion({ slug: 'homepage', id: first.docs[0].id })
    assert.equal((await payload.findGlobal({ slug: 'homepage', locale: 'fr' })).hero_your_customer, 'Votre accueil client')
  } finally {
    await payload.destroy()
    database.close()
  }
})

test('blank or malformed homepage values use that language’s current wording', () => {
  const result = resolveHomepageCopy('fr', { hero_your_customer: '  ', hero_contact_center: { en: 'Wrong locale' }, hero_with_ai_built_in: 'x'.repeat(10000), unknown: 'discard me' })
  assert.equal(result.hero_your_customer, 'Votre centre')
  assert.equal(result.hero_contact_center, 'de contact,')
  assert.equal(result.hero_with_ai_built_in, 'avec l’IA intégrée.')
  assert.equal(result.hero_full_headline, '')
  assert.equal('unknown' in result, false)
})
