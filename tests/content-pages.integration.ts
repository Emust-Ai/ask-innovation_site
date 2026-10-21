import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Client } from '@libsql/client'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { buildConfig, getPayload } from 'payload'
import { ContentPages } from '../src/cms/content-pages'
import { contentPagesSchema } from '../src/migrations/content-pages-schema'
import { contentPageDefinitions, type ContentPageSlug, sectorKey, pricingFields, sectorFields } from '../src/lib/content-page-fields'
import { editedIndustries, editedPlans } from '../src/lib/content-page-copy'
import { industries } from '../src/lib/industries'
import { plans } from '../src/lib/pricing'
import { pageTextReader, resolvePageText } from '../src/lib/page-text'

test('all page editors are editable, preserve partial localized saves, and restore history', async () => {
  const config = buildConfig({
    secret: 'isolated-content-pages-test-secret',
    globals: ContentPages.map(global => ({ ...global, lockDocuments: false })),
    collections: [{ slug: 'users', auth: true, fields: [{ name: 'role', type: 'text' }] }],
    localization: { locales: ['fr', 'en'], defaultLocale: 'fr', fallback: false },
    db: sqliteAdapter({ client: { url: 'file::memory:' }, push: false }), telemetry: false,
  })
  const payload = await getPayload({ config })
  const database = payload.db.client as unknown as Client
  try {
    await database.batch(contentPagesSchema, 'write')
    await database.batch(contentPagesSchema, 'write')
    for (const slug of Object.keys(contentPageDefinitions) as ContentPageSlug[]) {
      const fields = payload.config.globals.find(global => global.slug === slug)!.flattenedFields.filter(field => 'virtual' in field && field.virtual)
      assert.equal(fields.length, contentPageDefinitions[slug].fields.length)
      for (const field of fields) assert.equal(field.admin?.readOnly, false, `${slug}.${field.name} must be editable`)
      await assert.rejects(payload.updateGlobal({ slug, locale: 'en', overrideAccess: false, data: { hero_title: 'Unauthorized' } }), { status: 403 })
      await assert.rejects(payload.updateGlobal({ slug, locale: 'en', overrideAccess: false, user: { id: 2, collection: 'users', email: 'publisher@example.test', role: 'publisher' }, data: { hero_title: 'Unauthorized' } }), { status: 403 })
      await payload.updateGlobal({ slug, locale: 'fr', overrideAccess: false, user: { id: 1, collection: 'users', email: 'admin@example.test', role: 'admin' }, data: { hero_title: 'Titre modifié', closing_button: 'Parlons ensemble' } })
      await payload.updateGlobal({ slug, locale: 'en', data: { hero_title: 'Edited headline' } })
      const versions = await payload.findGlobalVersions({ slug, limit: 1, sort: '-createdAt' })
      await payload.updateGlobal({ slug, locale: 'fr', data: { hero_title: 'Deuxième titre' } })
      const fr = await payload.findGlobal({ slug, locale: 'fr' })
      assert.equal(fr.hero_title, 'Deuxième titre')
      assert.equal(fr.closing_button, 'Parlons ensemble')
      assert.equal((await payload.findGlobal({ slug, locale: 'en' })).hero_title, 'Edited headline')
      await payload.updateGlobal({ slug, locale: 'fr', data: { hero_title: '' } })
      assert.equal((await payload.findGlobal({ slug, locale: 'fr' })).hero_title, contentPageDefinitions[slug].fields.find(field => field.key === 'hero_title')!.fr)
      await payload.restoreGlobalVersion({ slug, id: versions.docs[0].id })
      assert.equal((await payload.findGlobal({ slug, locale: 'fr' })).hero_title, 'Titre modifié')
      assert.equal((await payload.findGlobal({ slug, locale: 'en' })).hero_title, 'Edited headline')
    }
    await payload.updateGlobal({ slug: 'sectors-page', locale: 'en', data: { [sectorKey('healthcare', 'name')]: 'Health services', [sectorKey('healthcare', 'question_0')]: 'Can I arrange a visit?' } })
    const sector = await payload.findGlobal({ slug: 'sectors-page', locale: 'en' })
    const edited = editedIndustries('en', sector.texts as Record<string, string>)
    assert.equal(edited[0].en.name, 'Health services')
    assert.equal(edited[0].en.questions[0], 'Can I arrange a visit?')
    assert.deepEqual(edited[1], industries[1])
    await payload.updateGlobal({ slug: 'pricing-page', locale: 'en', data: { plan_1_price: '€89', plan_1_features: 'First feature\nSecond feature' } })
    const pricing = await payload.findGlobal({ slug: 'pricing-page', locale: 'en' })
    const changedPlans = editedPlans('en', pricing.texts as Record<string, string>)
    assert.equal(changedPlans[1].price, '€89')
    assert.deepEqual(changedPlans[1].features, ['First feature', 'Second feature'])
    assert.equal(changedPlans[1].id, plans.en[1].id)
  } finally { await payload.destroy(); database.close() }
})

test('defaults preserve every sector and plan; invalid content falls back safely', () => {
  for (const locale of ['en', 'fr'] as const) {
    assert.deepEqual(editedIndustries(locale), industries)
    assert.deepEqual(editedPlans(locale), plans[locale])
    for (const definition of Object.values(contentPageDefinitions)) assert.equal(new Set(definition.fields.map(field => field.key)).size, definition.fields.length)
  }
  const text = resolvePageText(pricingFields, 'en', { plan_0_name: { fr: 'Wrong locale' }, plan_0_price: 'x'.repeat(1000), hero_title: '  ', unknown: 'discard' })
  assert.equal(text.plan_0_price, '€0')
  assert.equal(text.plan_0_name, 'Free Trial')
  assert.equal('unknown' in text, false)
  assert.equal(pageTextReader(sectorFields, 'en')('directory_eyebrow', { count: 20 }), 'Browse 20 sectors')
})
