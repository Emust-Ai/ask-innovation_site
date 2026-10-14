import type { CollectionAfterChangeHook } from 'payload'
import { locales, type Locale } from './i18n'

type TranslationRecord = Record<string, unknown>

function hasTranslationProvider() {
  return Boolean(process.env.AZURE_TRANSLATOR_KEY || (process.env.AI_TRANSLATION_BASE_URL && process.env.AI_TRANSLATION_API_KEY && process.env.AI_TRANSLATION_MODEL))
}

async function translateWithModel(source: TranslationRecord, sourceLocale: string, targetLocale: string): Promise<TranslationRecord> {
  const baseUrl = process.env.AI_TRANSLATION_BASE_URL?.replace(/\/$/, '')
  const apiKey = process.env.AI_TRANSLATION_API_KEY
  const model = process.env.AI_TRANSLATION_MODEL
  if (!baseUrl || !apiKey || !model) throw new Error('AI translation is not configured')

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: { [process.env.AI_TRANSLATION_AUTH_HEADER === 'api-key' ? 'api-key' : 'Authorization']: process.env.AI_TRANSLATION_AUTH_HEADER === 'api-key' ? apiKey : `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: `Translate this website content from ${sourceLocale} to ${targetLocale}. Return only valid JSON with exactly the same keys and object/array structure. Translate human-readable strings, including rich-text text values and metadata, but preserve URLs, identifiers, formatting, brand names, and technical keys. Write natural, polished marketing copy. For English, use American spelling and phrasing (inquiries, organization, personalized, optimize, center). Preserve AI disclosures, channel conditions, and human-handoff qualifications. Never insert new claims.` },
        { role: 'user', content: JSON.stringify(source) },
      ],
    }),
    signal: AbortSignal.timeout(45000),
  })
  if (!response.ok) throw new Error(`Translation API returned ${response.status}`)
  const result = await response.json()
  const text = result.choices?.[0]?.message?.content
  if (typeof text !== 'string') throw new Error('Translation API did not return text')
  const translated = JSON.parse(text) as TranslationRecord
  for (const key of Object.keys(source)) {
    if (!(key in translated) || typeof translated[key] !== typeof source[key]) throw new Error(`Translation missing or invalid field: ${key}`)
  }
  return translated
}

// Azure Translator translates only the content, never Lexical structure or URLs.
// This keeps article formatting and links intact when using the F0 service.
async function translateWithAzure(source: TranslationRecord, sourceLocale: string, targetLocale: string): Promise<TranslationRecord> {
  const output = structuredClone(source)
  const segments: Array<{ value: string; set: (translated: string) => void }> = []
  for (const [key, value] of Object.entries(output)) {
    if (typeof value === 'string' && value.trim()) segments.push({ value, set: (text) => { output[key] = text } })
    else if (key === 'body' && value && typeof value === 'object') {
      const walk = (node: unknown) => {
        if (!node || typeof node !== 'object') return
        if (Array.isArray(node)) { node.forEach(walk); return }
        const item = node as { type?: string; text?: string; root?: unknown; children?: unknown }
        if (item.type === 'text' && typeof item.text === 'string' && item.text.trim()) segments.push({ value: item.text, set: (text) => { item.text = text } })
        if (item.root) walk(item.root)
        if (item.children) walk(item.children)
      }
      walk(value)
    }
  }
  const endpoint = (process.env.AZURE_TRANSLATOR_ENDPOINT || 'https://api.cognitive.microsofttranslator.com').replace(/\/$/, '')
  const headers: Record<string, string> = { 'Ocp-Apim-Subscription-Key': process.env.AZURE_TRANSLATOR_KEY || '', 'Content-Type': 'application/json' }
  if (process.env.AZURE_TRANSLATOR_REGION) headers['Ocp-Apim-Subscription-Region'] = process.env.AZURE_TRANSLATOR_REGION

  for (let start = 0; start < segments.length;) {
    const batch: typeof segments = []
    let characters = 0
    while (start < segments.length && batch.length < 100 && characters + segments[start].value.length < 45000) {
      if (segments[start].value.length > 10000) throw new Error('A text segment is too long for Azure Translator; split the paragraph before publishing')
      batch.push(segments[start]); characters += segments[start].value.length; start++
    }
    if (!batch.length) throw new Error('A text segment is too long for Azure Translator')
    const url = new URL(`${endpoint}/translate`)
    url.searchParams.set('api-version', '3.0')
    url.searchParams.set('from', sourceLocale)
    url.searchParams.set('to', targetLocale)
    const response = await fetch(url, { method: 'POST', headers, body: JSON.stringify(batch.map(({ value }) => ({ Text: value }))), signal: AbortSignal.timeout(45000) })
    if (!response.ok) throw new Error(`Azure Translator returned ${response.status}`)
    const result = await response.json() as Array<{ translations?: Array<{ text?: string }> }>
    if (!Array.isArray(result) || result.length !== batch.length) throw new Error('Azure Translator returned an unexpected number of segments')
    result.forEach((item, index) => {
      const text = item.translations?.[0]?.text
      if (typeof text !== 'string' || !text.trim()) throw new Error('Azure Translator returned an empty translation')
      batch[index].set(text)
    })
  }
  return output
}

export async function translateRecord(source: TranslationRecord, sourceLocale: string, targetLocale: string) {
  return process.env.AZURE_TRANSLATOR_KEY
    ? translateWithAzure(source, sourceLocale, targetLocale)
    : translateWithModel(source, sourceLocale === 'fr' ? 'French' : sourceLocale, targetLocale === 'en' ? 'American English' : targetLocale)
}

// Translation runs after publication. Existing translations are never overwritten by automation.
// A missing provider leaves the source published and can be configured later.
export function autoTranslate(collection: 'posts' | 'site-pages', fields: string[]): CollectionAfterChangeHook {
  return async ({ doc, req, context }) => {
    if (context.skipTranslation || req.locale !== 'fr' || (collection === 'posts' && doc._status !== 'published')) return doc
    if (!hasTranslationProvider()) return doc
    try {
      const source = await req.payload.findByID({ collection, id: doc.id, locale: 'fr', fallbackLocale: false, depth: 0 }) as unknown as TranslationRecord
      const sourceFields = Object.fromEntries(fields.filter((key) => source[key] != null).map((key) => [key, source[key]]))
      if (Object.keys(sourceFields).length === 0) return doc
      for (const locale of locales.filter((item) => item !== 'fr')) {
        const target = await req.payload.findByID({ collection, id: doc.id, locale, fallbackLocale: false, depth: 0 }) as unknown as TranslationRecord
        // Translate only missing fields; never replace an editor's existing translation.
        const missingFields = Object.fromEntries(Object.entries(sourceFields).filter(([key]) => target[key] == null || target[key] === ''))
        if (!Object.keys(missingFields).length) continue
        const translated = await translateRecord(missingFields, 'fr', locale)
        await req.payload.update({ collection, id: doc.id, locale: locale as Locale, data: translated, context: { skipTranslation: true }, depth: 0 })
      }
    } catch (error) {
      req.payload.logger.error({ err: error, msg: `Automatic translation failed for ${collection} ${doc.id}; source content was saved.` })
    }
    return doc
  }
}
