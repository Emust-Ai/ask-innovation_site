import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findClosestSpecialty, generateSpecialtyPages, hasGenerationModel, normalizeSpecialty, validateSpecialtyPages } from '../src/lib/specialties'

const page = (language: string) => ({
  specialtyLabel: language === 'fr' ? 'Immobilier' : 'Real estate',
  headline: language === 'fr' ? 'Une conversation plus intelligente pour l’immobilier' : 'Better conversations for real estate teams',
  intro: 'Des échanges pertinents pour accompagner vos clients à chaque étape.',
  challenge: 'Les équipes répondent souvent aux mêmes questions à toute heure.',
  approach: 'Un assistant vocal et des messages peuvent guider les premiers échanges.',
  outcome: 'Votre équipe peut consacrer plus de temps aux conversations importantes.',
  searchAliases: language === 'fr' ? ['cabinet immobilier', 'agence immobilière'] : ['property agency', 'real estate office'],
  useCases: [
    { title: 'Premiers contacts', description: 'Répondre aux questions courantes des nouveaux clients.', channel: 'Messagerie' },
    { title: 'Suivi des demandes', description: 'Garder le contexte de chaque échange avec votre équipe.', channel: 'Voix' },
    { title: 'Passage à un conseiller', description: 'Faire intervenir une personne quand la demande le nécessite.', channel: 'Humain' },
  ],
})

test('specialty cache key ignores case, accents and extra spaces', () => {
  const a = normalizeSpecialty('  Énergie   solaire ')
  const b = normalizeSpecialty('energie solaire')
  assert.deepEqual({ key: a?.key, slug: a?.slug }, { key: b?.key, slug: b?.slug })
  assert.equal(normalizeSpecialty('Real estate')?.slug, normalizeSpecialty('Immobilier')?.slug)
  assert.equal(normalizeSpecialty('https://example.com'), null)
  assert.equal(normalizeSpecialty('customer@example.com'), null)
  assert.equal(normalizeSpecialty('I am a'), null)
})

test('doctor, medical practice and healthcare reuse the oldest health page', () => {
  const candidates = [
    { id: 2, key: 'im a doctor', specialty: "I'm a doctor", slug: 'doctor-page', createdAt: '2026-01-01' },
    { id: 3, key: 'cabine medicale', specialty: 'Cabiné medicale', slug: 'clinic-page', createdAt: '2026-01-02' },
    { id: 4, key: 'sante', specialty: 'Santé', slug: 'health-page', createdAt: '2026-01-03' },
  ]
  for (const phrase of ["I'm a doctor", 'I have a doctor cabinet', 'cabiné medicale', 'healthcare', 'Santé', 'medical practice']) {
    const query = normalizeSpecialty(phrase)
    assert.ok(query, phrase)
    assert.equal(findClosestSpecialty(query, candidates)?.slug, 'doctor-page', phrase)
  }
  const other = normalizeSpecialty('medical software')
  assert.ok(other)
  assert.equal(findClosestSpecialty(other, candidates), undefined)
})

test('saved aliases and small typos reuse a page without merging unrelated niches', () => {
  const candidates = [
    { id: 1, key: 'fleuriste', specialty: 'Fleuriste', slug: 'florist-page', labels: ['Florist'], aliases: ['flower shop', 'boutique de fleurs'] },
    { id: 2, key: 'restaurant chappati', specialty: 'Restaurant chappati', slug: 'restaurant-page', aliases: ['restaurant'] },
    { id: 3, key: 'immobilier', specialty: 'Immobilier', slug: 'real-estate-page' },
  ]
  assert.equal(findClosestSpecialty(normalizeSpecialty('Flower shop')!, candidates)?.slug, 'florist-page')
  assert.equal(findClosestSpecialty(normalizeSpecialty('immobiler')!, candidates)?.slug, 'real-estate-page')
  assert.equal(findClosestSpecialty(normalizeSpecialty('restaurant')!, candidates), undefined)
})

test('generated page validation requires complete bilingual content', () => {
  assert.equal(validateSpecialtyPages({ fr: page('fr'), en: page('en') }).fr.useCases.length, 3)
  assert.ok(validateSpecialtyPages({ fr: page('fr'), en: page('en') }).en.searchAliases?.includes('property agency'))
  assert.throws(() => validateSpecialtyPages({ fr: page('fr') }))
})

test('long or formatted AI copy is cleaned and unsupported outcome claims are ignored', () => {
  const verbose = page('fr')
  verbose.challenge = `<p>${'Une réponse adaptée aux demandes récurrentes. '.repeat(16)}</p>`
  verbose.outcome = 'Vous ne perdez plus aucun lead grâce à une intégration magique.'
  verbose.useCases[1].channel = 'AI'
  const result = validateSpecialtyPages({ fr: verbose, en: page('en') })
  assert.ok(result.fr.challenge.length <= 600)
  assert.ok(!result.fr.challenge.includes('<p>'))
  assert.ok(!result.fr.outcome.includes('aucun lead'))
  assert.equal(result.fr.useCases[1].channel, 'Messagerie IA')
  assert.ok(!result.fr.useCases[0].description.includes('rendez-vous'))
})

test('AI page generation requests both languages in one call', async () => {
  const previousFetch = globalThis.fetch
  const previous = { url: process.env.AI_GENERATION_BASE_URL, key: process.env.AI_GENERATION_API_KEY, model: process.env.AI_GENERATION_MODEL, azure: process.env.AZURE_TRANSLATOR_KEY }
  process.env.AI_GENERATION_BASE_URL = 'https://model.example/v1'
  process.env.AI_GENERATION_API_KEY = 'test-only'
  process.env.AI_GENERATION_MODEL = 'test-model'
  delete process.env.AZURE_TRANSLATOR_KEY
  let calls = 0
  globalThis.fetch = async (input, init) => {
    calls++
    assert.equal(String(input), 'https://model.example/v1/chat/completions')
    const body = JSON.parse(String(init?.body))
    assert.equal(body.model, 'test-model')
    assert.match(body.messages[0].content, /fr \(French\).*en \(English\)/)
    return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ fr: page('fr'), en: page('en') }) } }] }), { status: 200 })
  }
  try {
    const result = await generateSpecialtyPages('Immobilier')
    assert.equal(calls, 1)
    assert.equal(result.fr.specialtyLabel, 'Immobilier')
    assert.equal(result.en.specialtyLabel, 'Real estate')
  } finally {
    globalThis.fetch = previousFetch
    for (const [key, value] of Object.entries({ AI_GENERATION_BASE_URL: previous.url, AI_GENERATION_API_KEY: previous.key, AI_GENERATION_MODEL: previous.model, AZURE_TRANSLATOR_KEY: previous.azure })) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
})

test('DeepSeek translation model is reused for generation without a second key', async () => {
  const previousFetch = globalThis.fetch
  const names = ['AI_GENERATION_BASE_URL', 'AI_GENERATION_API_KEY', 'AI_GENERATION_MODEL', 'AI_TRANSLATION_BASE_URL', 'AI_TRANSLATION_API_KEY', 'AI_TRANSLATION_MODEL', 'AI_TRANSLATION_AUTH_HEADER'] as const
  const previous = Object.fromEntries(names.map((name) => [name, process.env[name]]))
  process.env.AI_GENERATION_BASE_URL = 'https://incomplete.example/v1'
  delete process.env.AI_GENERATION_API_KEY
  delete process.env.AI_GENERATION_MODEL
  process.env.AI_TRANSLATION_BASE_URL = 'https://foundry.example/openai/v1'
  process.env.AI_TRANSLATION_API_KEY = 'test-key'
  process.env.AI_TRANSLATION_MODEL = 'DeepSeek-V4-Flash'
  process.env.AI_TRANSLATION_AUTH_HEADER = 'api-key'
  globalThis.fetch = async (input, init) => {
    assert.equal(String(input), 'https://foundry.example/openai/v1/chat/completions')
    assert.equal(new Headers(init?.headers).get('api-key'), 'test-key')
    assert.equal(JSON.parse(String(init?.body)).model, 'DeepSeek-V4-Flash')
    return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ fr: page('fr'), en: page('en') }) } }] }), { status: 200 })
  }
  try {
    assert.equal(hasGenerationModel(), true)
    assert.equal((await generateSpecialtyPages('Immobilier')).en.specialtyLabel, 'Real estate')
  } finally {
    globalThis.fetch = previousFetch
    for (const name of names) {
      if (previous[name] === undefined) delete process.env[name]
      else process.env[name] = previous[name]
    }
  }
})
