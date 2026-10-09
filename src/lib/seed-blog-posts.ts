import type { BasePayload } from 'payload'
import { editorialArticles, editorialBody } from './blog-editorial'

// These are curated site-owned articles, not user records. Unique slugs make
// startup safe to repeat; existing drafts, published edits and deletions of
// content other than these slugs remain untouched.
export async function seedEditorialPosts(payload: BasePayload) {
  for (const article of editorialArticles) {
    const find = () => payload.find({ collection: 'posts', where: { slug: { equals: article.slug } }, limit: 1, depth: 0 })
    if ((await find()).docs.length) continue

    let created: Awaited<ReturnType<typeof payload.create>>
    try {
      created = await payload.create({
        collection: 'posts', locale: 'fr', depth: 0, context: { skipTranslation: true },
        data: { slug: article.slug, title: article.fr.title, excerpt: article.fr.excerpt, category: article.fr.category, body: editorialBody(article.fr), publishedAt: article.publishedAt, _status: 'published' },
      })
    } catch (error) {
      // Multiple Next workers can initialise the same persistent database.
      if ((await find()).docs.length) continue
      throw error
    }
    await payload.update({
      collection: 'posts', id: created.id, locale: 'en', depth: 0, context: { skipTranslation: true },
      data: { title: article.en.title, excerpt: article.en.excerpt, category: article.en.category, body: editorialBody(article.en), _status: 'published' },
    })
  }
}
