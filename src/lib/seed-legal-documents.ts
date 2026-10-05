import type { BasePayload } from 'payload'
import { documentFor, slugs } from './legal-content'
import { legalDocumentToLexical } from './legal-lexical'

// Safe to run more than once: only missing keys are created, and all starter
// documents remain drafts. Existing edits and published pages are untouched.
export async function seedLegalDocuments(payload: BasePayload) {
  for (const key of slugs) {
    const find = () => payload.find({ collection: 'legal-documents', where: { key: { equals: key } }, limit: 1, depth: 0 })
    if ((await find()).docs.length) continue

    const french = documentFor('fr', key)
    const english = documentFor('en', key)
    let created: Awaited<ReturnType<typeof payload.create>>
    try {
      created = await payload.create({
        collection: 'legal-documents', locale: 'fr', draft: true, depth: 0,
        data: { key, title: french.title, introduction: french.introduction, body: legalDocumentToLexical(french), _status: 'draft' },
      })
    } catch (error) {
      // Another server may have seeded the same unique key concurrently.
      if ((await find()).docs.length) continue
      throw error
    }
    // Save EN to the main draft document as well, so both languages are present
    // if an admin publishes it later. Never auto-publish or auto-translate law.
    await payload.update({
      collection: 'legal-documents', id: created.id, locale: 'en', depth: 0,
      data: { title: english.title, introduction: english.introduction, body: legalDocumentToLexical(english), _status: 'draft' },
    })
  }
}
