import assert from 'node:assert/strict'
import { test } from 'node:test'
import { plans } from '../src/lib/pricing'

test('pricing has four matching plans in French and English', () => {
  assert.deepEqual(plans.fr.map((plan) => plan.id), plans.en.map((plan) => plan.id))
  assert.equal(plans.fr.length, 4)
  assert.deepEqual(plans.fr.map((plan) => plan.price), ['0 €', '79 €', '149 €', 'Sur devis'])
})

test('free-plan overage is per conversation; paid prices are per account', () => {
  assert.ok(plans.fr[0].features.some((feature) => feature.includes('0,25 € / conversation')))
  assert.ok(plans.fr[1].features.some((feature) => feature.includes('0,18 € / conversation')))
  assert.ok(plans.fr[2].features.some((feature) => feature.includes('3 000 conversations')))
  assert.ok(plans.fr[1].features.includes('3 utilisateurs minimum'))
  assert.ok(plans.fr[2].features.includes('Engagement annuel'))
})
