import assert from 'node:assert/strict'
import { test } from 'node:test'
import { featureGroups, featurePageCopy } from '../src/lib/features-content'
import { featuresPath } from '../src/lib/i18n'

test('features page has bilingual, distinct and limited capability descriptions', () => {
  assert.equal(featureGroups.length, 3)
  assert.equal(new Set(featureGroups.map((group) => group.id)).size, featureGroups.length)
  const cards = featureGroups.flatMap((group) => group.features)
  assert.equal(cards.length, 12)
  assert.equal(new Set(cards.map((card) => card.id)).size, cards.length)
  assert.deepEqual(featureGroups[0].features.map((feature) => feature.id), ['voice', 'sms', 'widget', 'whatsapp', 'instagram', 'telegram'])
  for (const locale of ['fr', 'en'] as const) {
    assert.ok(featurePageCopy[locale].title && featurePageCopy[locale].description)
    for (const group of featureGroups) {
      assert.ok(group[locale].title && group[locale].description)
      for (const feature of group.features) assert.ok(feature[locale].title && feature[locale].description)
    }
  }
  const publishedCopy = JSON.stringify({ featureGroups, featurePageCopy })
  assert.doesNotMatch(publishedCopy, /Captain|Copilot|Triage|Monitors|\bSLA\b|audit logs|SAML|SSO|SOC\s*2|TikTok|auto-assignment|agent capacity|custom roles/i)
})

test('feature routes have correct locale-specific paths', () => {
  assert.equal(featuresPath('fr'), '/fr/fonctionnalites')
  assert.equal(featuresPath('en'), '/en/features')
})
