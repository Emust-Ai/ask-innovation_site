import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { test } from 'node:test'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import projectConfig from '../payload.config'

test('admin API keys edit CMS content; publisher keys cannot escalate; revoked keys stop authenticating', async () => {
  // Run the real collection/global configuration against a disposable database.
  const config = await projectConfig
  const payload = await getPayload({ config: {
    ...config,
    secret: randomUUID(),
    db: { ...sqliteAdapter({ client: { url: 'file::memory:' }, push: true }), allowIDOnCreate: false, name: config.db.name },
    telemetry: false,
    onInit: async () => {},
  } })
  try {
    const account = await payload.create({ collection: 'users', data: { email: 'admin@example.test', password: randomUUID(), role: 'admin' } })
    const humanAdmin = { ...account, collection: 'users' as const }
    const adminKey = randomUUID()
    const publisherKey = randomUUID()
    const adminClient = await payload.create({ collection: 'api-clients', user: humanAdmin, overrideAccess: false, data: { name: 'CMS automation', role: 'admin', apiKey: adminKey } })
    // Omit role intentionally to verify its runtime default, despite the generated required type.
    const publisherData = { name: 'Publishing automation', apiKey: publisherKey } as RequiredDataFromCollectionSlug<'api-clients'>
    const publisherClient = await payload.create({ collection: 'api-clients', user: humanAdmin, overrideAccess: false, data: publisherData })
    assert.equal(publisherClient.role, 'publisher')

    const authenticate = (key: string) => payload.auth({ headers: new Headers({ Authorization: `api-clients API-Key ${key}` }) })
    const { user: admin } = await authenticate(adminKey)
    const { user: publisher } = await authenticate(publisherKey)
    assert.equal(admin?.collection, 'api-clients')
    assert.equal(admin?.role, 'admin')
    assert.equal(publisher?.role, 'publisher')

    // Exercise real page hooks and access checks with identities resolved from API keys.
    for (const slug of ['homepage', 'about-page', 'pricing-page', 'sectors-page'] as const) {
      const field = slug === 'homepage' ? 'hero_your_customer' : 'hero_title'
      await payload.updateGlobal({ slug, locale: 'en', user: admin, overrideAccess: false, data: { [field]: 'Edited by admin API key' } })
      const saved = await payload.findGlobal({ slug, locale: 'en' })
      assert.equal(saved[field as keyof typeof saved], 'Edited by admin API key')
      await assert.rejects(payload.updateGlobal({ slug, locale: 'en', user: publisher, overrideAccess: false, data: { [field]: 'Forbidden' } }), { status: 403 })
      await assert.rejects(payload.updateGlobal({ slug, locale: 'en', overrideAccess: false, data: { [field]: 'Forbidden' } }), { status: 403 })
    }

    // Admin API keys can administer accounts and generate other keys too.
    await payload.find({ collection: 'users', user: admin, overrideAccess: false })
    const childKey = randomUUID()
    await payload.create({ collection: 'api-clients', user: admin, overrideAccess: false, data: { name: 'Delegated publisher', role: 'publisher', apiKey: childKey } })
    assert.equal((await authenticate(childKey)).user?.role, 'publisher')
    for (const user of [publisher, null]) {
      await assert.rejects(payload.create({ collection: 'api-clients', user, overrideAccess: false, data: { name: 'Unauthorized admin', role: 'admin', apiKey: randomUUID() } }), { status: 403 })
      await assert.rejects(payload.update({ collection: 'api-clients', id: publisherClient.id, user, overrideAccess: false, data: { role: 'admin' } }), { status: 403 })
      await assert.rejects(payload.find({ collection: 'api-clients', user, overrideAccess: false }), { status: 403 })
    }

    // Role changes take effect for an existing key on the next request.
    await payload.update({ collection: 'api-clients', id: adminClient.id, user: humanAdmin, overrideAccess: false, data: { role: 'publisher' } })
    const demoted = (await authenticate(adminKey)).user
    assert.equal(demoted?.role, 'publisher')
    await assert.rejects(payload.updateGlobal({ slug: 'homepage', user: demoted, overrideAccess: false, data: { hero_your_customer: 'Forbidden' } }), { status: 403 })

    // Matches the built-in Revoke API Key control's payload.
    await payload.update({ collection: 'api-clients', id: adminClient.id, user: humanAdmin, overrideAccess: false, data: { apiKey: null, enableAPIKey: false } })
    assert.equal((await authenticate(adminKey)).user, null)
    assert.equal((await authenticate(randomUUID())).user, null)
  } finally {
    await payload.destroy()
  }
})
