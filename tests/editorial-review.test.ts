import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { content } from '../src/lib/content'
import { featureGroups, featurePageCopy } from '../src/lib/features-content'
import { plans } from '../src/lib/pricing'
import { ui } from '../src/lib/i18n'

test('authored marketing copy uses American English and distinct page positioning', () => {
  const copy = JSON.stringify({ content, featureGroups, featurePageCopy, plans, ui })
  assert.doesNotMatch(copy, /\b(?:enquir(?:y|ies)|organisation|personalised|optimise|centre)\b/i)
  for (const locale of ['fr', 'en'] as const) {
    const titles = Object.values(content[locale]).map(page => page.title)
    assert.equal(new Set(titles).size, titles.length)
    assert.ok(!titles.includes(featurePageCopy[locale].title))
  }
  assert.doesNotMatch(copy, /for the rest|needs them|following conversations|advanced features/i)
})

test('feature copy preserves conditional channel availability and available history', () => {
  const whatsapp = featureGroups[0].features.find(feature => feature.id === 'whatsapp')!
  const handoff = featureGroups[1].features.find(feature => feature.id === 'handoff')!
  assert.match(whatsapp.en.description, /inquiries.*channel is enabled/)
  assert.match(whatsapp.fr.description, /canal est activé/)
  assert.match(handoff.en.description, /can take over.*available conversation history/)
  assert.match(handoff.fr.description, /peut reprendre.*historique disponible/)
})

test('light logo treatment preserves original marks on a contrast surface', () => {
  const css = readFileSync('src/app/(frontend)/light-theme.css', 'utf8')
  assert.match(css, /html\[data-theme=light\].*\.trust-logo \{[^}]*background: #253044/)
})
