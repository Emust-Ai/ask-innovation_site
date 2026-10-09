import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { BasePayload } from 'payload'
import { editorialArticles, editorialBody } from '../src/lib/blog-editorial'
import { seedEditorialPosts } from '../src/lib/seed-blog-posts'

test('the blog has two adapted themes, one original guide and three company updates', () => {
  assert.equal(editorialArticles.length, 6)
  assert.equal(new Set(editorialArticles.map((article) => article.slug)).size, 6)
  assert.equal(editorialArticles.filter((article) => article.originalSource).length, 5)
  for (const slug of ['ask-innovation-icnc26', 'ask-innovation-microsoft-for-startups', 'ask-innovation-sqy-cub']) {
    const article = editorialArticles.find((item) => item.slug === slug)
    assert.ok(article?.originalSource)
    assert.equal(article.fr.category, 'Actualités')
    assert.equal(article.en.category, 'Company news')
  }
  for (const article of editorialArticles) {
    for (const locale of ['fr', 'en'] as const) {
      const copy = article[locale]
      assert.ok(copy.title && copy.excerpt && copy.sections.length >= 3)
      assert.ok(copy.sections.every((section) => section.heading && section.paragraphs.every(Boolean)))
      const body = editorialBody(copy)
      assert.equal(body.root.children.filter((node) => node.type === 'heading').length, copy.sections.length)
    }
  }
})

test('blog seeding preserves existing CMS posts and does not auto-translate', async () => {
  const existing = { id: 1, slug: editorialArticles[0].slug, title: 'Editor version' }
  const saved = new Map([[existing.slug, existing]])
  let nextId = 2
  let translated = 0
  const payload = {
    find: async ({ where }: { where: { slug: { equals: string } } }) => ({ docs: saved.has(where.slug.equals) ? [saved.get(where.slug.equals)] : [] }),
    create: async ({ data, context }: { data: { slug: string; title: string; _status: string }; context: { skipTranslation: boolean } }) => {
      assert.equal(data._status, 'published')
      if (!context.skipTranslation) translated++
      const doc = { id: nextId++, slug: data.slug, title: data.title }
      saved.set(data.slug, doc)
      return doc
    },
    update: async ({ context }: { context: { skipTranslation: boolean } }) => { if (!context.skipTranslation) translated++ },
  } as unknown as BasePayload

  await seedEditorialPosts(payload)
  await seedEditorialPosts(payload)
  assert.equal(saved.size, editorialArticles.length)
  assert.equal(saved.get(existing.slug)?.title, existing.title)
  assert.equal(translated, 0)
})
