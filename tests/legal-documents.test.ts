import assert from 'node:assert/strict'
import { test } from 'node:test'
import { documentFor, slugs } from '../src/lib/legal-content'
import { legalDocumentToLexical } from '../src/lib/legal-lexical'
import { RichText } from '../src/components/rich-text'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { BasePayload } from 'payload'
import { seedLegalDocuments } from '../src/lib/seed-legal-documents'

test('all five legal drafts exist in both languages and convert to editable rich text', () => {
  assert.equal(slugs.length, 5)
  for (const locale of ['fr', 'en'] as const) {
    for (const slug of slugs) {
      const draft = documentFor(locale, slug)
      const body = legalDocumentToLexical(draft)
      assert.ok(draft.title && draft.introduction && draft.blocks.length)
      assert.equal(body.root.type, 'root')
      assert.equal(body.root.children.filter((node) => node.type === 'heading').length, draft.blocks.length)
      assert.ok(body.root.children.every((node) => Array.isArray(node.children) && node.children.length > 0))
    }
  }
})

test('legal rich text renders structure without making unsafe links clickable', () => {
  const body = legalDocumentToLexical(documentFor('en', 'privacy'))
  const rendered = renderToStaticMarkup(createElement(RichText, { value: body }))
  assert.match(rendered, /<h2>Controller and contact<\/h2>/)
  assert.match(rendered, /<ul><li>/)
  const links = { root: { children: [{ type: 'paragraph', children: [
    { type: 'link', fields: { url: 'https://cnil.fr' }, children: [{ type: 'text', text: 'CNIL' }] },
    { type: 'link', fields: { url: 'javascript:alert(1)' }, children: [{ type: 'text', text: 'Unsafe' }] },
  ] }] } }
  const linked = renderToStaticMarkup(createElement(RichText, { value: links }))
  assert.match(linked, /href="https:\/\/cnil.fr"/)
  assert.doesNotMatch(linked, /javascript:|href="#"/)
})

test('default legal drafts appear automatically without changing existing edits', async () => {
  const records = new Map<string, { id: number; status: string; fr?: string; en?: string }>([
    ['privacy', { id: 1, status: 'published', fr: 'Editor-approved title' }],
  ])
  let nextId = 2
  const payload = {
    find: async ({ where }: { where: { key: { equals: string } } }) => ({ docs: records.has(where.key.equals) ? [records.get(where.key.equals)] : [] }),
    create: async ({ data }: { data: { key: string; _status: string; title: string } }) => {
      assert.equal(data._status, 'draft')
      const doc = { id: nextId++, status: data._status, fr: data.title }
      records.set(data.key, doc)
      return doc
    },
    update: async ({ id, data }: { id: number; data: { title: string; _status: string } }) => {
      assert.equal(data._status, 'draft')
      const doc = [...records.values()].find((item) => item.id === id)!
      doc.en = data.title
      return doc
    },
  } as unknown as BasePayload

  await seedLegalDocuments(payload)
  await seedLegalDocuments(payload)
  assert.equal(records.size, 5)
  assert.equal(nextId, 6)
  assert.equal(records.get('privacy')?.fr, 'Editor-approved title')
  for (const key of slugs.filter((slug) => slug !== 'privacy')) {
    assert.equal(records.get(key)?.status, 'draft')
    assert.ok(records.get(key)?.fr && records.get(key)?.en)
  }
})
