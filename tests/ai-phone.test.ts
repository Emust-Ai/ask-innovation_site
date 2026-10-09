import assert from 'node:assert/strict'
import { test } from 'node:test'
import { aiDemoPhone } from '../src/lib/i18n'
import { documentFor } from '../src/lib/legal-content'

test('the AI phone link and bilingual privacy drafts use the same number', () => {
  assert.equal(aiDemoPhone.href, 'tel:+33159134400')
  for (const locale of ['fr', 'en'] as const) {
    const privacy = documentFor(locale, 'privacy')
    assert.ok(privacy.blocks.some((block) => block.paragraphs?.some((paragraph) => paragraph.includes(aiDemoPhone.display))))
  }
})
