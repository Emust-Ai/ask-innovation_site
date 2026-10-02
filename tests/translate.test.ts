import assert from 'node:assert/strict'
import { test } from 'node:test'
import { translateRecord } from '../src/lib/translate'

test('Azure Translator preserves rich-text structure and only translates readable text', async () => {
  const previousFetch = globalThis.fetch
  const previousKey = process.env.AZURE_TRANSLATOR_KEY
  const previousRegion = process.env.AZURE_TRANSLATOR_REGION
  process.env.AZURE_TRANSLATOR_KEY = 'test-key'
  process.env.AZURE_TRANSLATOR_REGION = 'westeurope'
  const requests: Array<{ url: string; headers: Headers; body: Array<{ Text: string }> }> = []
  globalThis.fetch = async (input, init) => {
    const body = JSON.parse(String(init?.body)) as Array<{ Text: string }>
    requests.push({ url: String(input), headers: new Headers(init?.headers), body })
    return new Response(JSON.stringify(body.map(({ Text }) => ({ translations: [{ text: `EN: ${Text}` }] }))), { status: 200 })
  }

  try {
    const source = {
      title: 'Bonjour',
      seoDescription: 'Une aide immédiate',
      body: { root: { children: [
        { type: 'paragraph', children: [{ type: 'text', text: 'Une conversation' }] },
        { type: 'link', url: 'https://example.com', children: [{ type: 'text', text: 'En savoir plus' }] },
      ] } },
    }
    const translated = await translateRecord(source, 'fr', 'en') as typeof source
    assert.equal(translated.title, 'EN: Bonjour')
    assert.equal(translated.seoDescription, 'EN: Une aide immédiate')
    assert.equal(translated.body.root.children[0].children[0].text, 'EN: Une conversation')
    assert.equal(translated.body.root.children[1].url, 'https://example.com')
    assert.equal(translated.body.root.children[1].children[0].text, 'EN: En savoir plus')
    assert.equal(source.body.root.children[0].children[0].text, 'Une conversation')
    assert.equal(requests.length, 1)
    assert.equal(requests[0].body.length, 4)
    assert.equal(requests[0].headers.get('Ocp-Apim-Subscription-Key'), 'test-key')
    assert.equal(requests[0].headers.get('Ocp-Apim-Subscription-Region'), 'westeurope')
    assert.match(requests[0].url, /from=fr&to=en/)
  } finally {
    globalThis.fetch = previousFetch
    if (previousKey === undefined) delete process.env.AZURE_TRANSLATOR_KEY
    else process.env.AZURE_TRANSLATOR_KEY = previousKey
    if (previousRegion === undefined) delete process.env.AZURE_TRANSLATOR_REGION
    else process.env.AZURE_TRANSLATOR_REGION = previousRegion
  }
})
