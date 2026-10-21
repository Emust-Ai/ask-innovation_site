import 'server-only'
import { getPayload } from 'payload'
import config from '@payload-config'
import { content, type PageKey } from './content'
import type { Locale } from './i18n'
import { validateSpecialtyPages, type SpecialtyContent } from './specialties'
import { documentFor, type Document, type Slug } from './legal-content'
import { resolveHomepageCopy } from './homepage-copy'
import { contentPageDefinitions, type ContentPageSlug } from './content-page-fields'
import { resolvePageText } from './page-text'

export async function getHomepageCopy(locale: Locale) {
  try {
    const payload = await cms()
    const page = await payload.findGlobal({ slug: 'homepage', locale, fallbackLocale: false, depth: 0 })
    return resolveHomepageCopy(locale, page)
  } catch (error) {
    console.error('Could not load homepage text; using the current built-in wording.', error)
    return resolveHomepageCopy(locale, undefined)
  }
}

export async function getContentPageText(locale: Locale, slug: ContentPageSlug) {
  const definition = contentPageDefinitions[slug]
  try {
    const payload = await cms()
    const page = await payload.findGlobal({ slug, locale, fallbackLocale: false, depth: 0 })
    // Keep old hero edits working until the one-time setup has initialized this locale.
    const stored = page.texts && typeof page.texts === 'object' ? page.texts as Record<string, unknown> : {}
    if (['hero_eyebrow', 'hero_title', 'hero_description'].every(key => Object.prototype.hasOwnProperty.call(stored, key))) return resolvePageText(definition.fields, locale, stored)
    const legacy = await getPageCopy(locale, definition.legacy)
    return resolvePageText(definition.fields, locale, { hero_eyebrow: legacy.eyebrow, hero_title: legacy.title, hero_description: legacy.description, ...stored })
  } catch (error) {
    console.error('Could not load page text; using original wording.', { slug, locale, error })
    const legacy = await getPageCopy(locale, definition.legacy)
    return resolvePageText(definition.fields, locale, { hero_eyebrow: legacy.eyebrow, hero_title: legacy.title, hero_description: legacy.description })
  }
}

export type BlogPost = {
  id: number | string
  slug: string
  title: string
  excerpt?: string
  body?: { root?: { children?: unknown[] } }
  cover?: { url?: string; alt?: string; rightsConfirmed?: boolean } | number | string
  category?: string
  publishedAt?: string
  createdAt?: string
  seoTitle?: string
  seoDescription?: string
}

let payloadPromise: ReturnType<typeof getPayload> | undefined
function cms() {
  if (!payloadPromise) payloadPromise = getPayload({ config }).catch((error) => { payloadPromise = undefined; throw error })
  return payloadPromise
}

export async function getPageCopy(locale: Locale, key: PageKey) {
  const fallback = content[locale][key]
  try {
    const payload = await cms()
    const result = await payload.find({ collection: 'site-pages', locale, fallbackLocale: false, where: { key: { equals: key } }, limit: 1, depth: 0 })
    const page = result.docs[0]
    return { eyebrow: page?.eyebrow || fallback.eyebrow, title: page?.title || fallback.title, description: page?.description || fallback.description }
  } catch {
    return fallback
  }
}

export type LegalPageContent = Document | { title: string; introduction: string; body: { root: { children: unknown[] } } }

export async function getLegalPageCopy(locale: Locale, key: Slug): Promise<LegalPageContent> {
  const fallback = documentFor(locale, key)
  try {
    const payload = await cms()
    // Local API access may be bypassed by default; always filter unpublished
    // documents explicitly and never fall back to another language.
    const result = await payload.find({ collection: 'legal-documents', locale, fallbackLocale: false, where: { and: [{ key: { equals: key } }, { _status: { equals: 'published' } }] }, limit: 1, depth: 0 })
    const page = result.docs[0]
    if (typeof page?.title !== 'string' || !page.title.trim() || typeof page.introduction !== 'string' || !page.introduction.trim() || !page.body?.root?.children?.length) return fallback
    return { title: page.title, introduction: page.introduction, body: page.body as { root: { children: unknown[] } } }
  } catch (error) {
    console.error('Could not load legal document; using built-in draft', { locale, key, error })
    return fallback
  }
}

export async function getPosts(locale: Locale, limit = 50): Promise<BlogPost[]> {
  try {
    const payload = await cms()
    const result = await payload.find({ collection: 'posts', locale, fallbackLocale: false, where: { _status: { equals: 'published' } }, sort: '-publishedAt', limit, depth: 1 })
    return result.docs.filter((post) => post.title).map((post) => post as unknown as BlogPost)
  } catch {
    return []
  }
}

export async function getPost(locale: Locale, slug: string): Promise<BlogPost | null> {
  try {
    const payload = await cms()
    const result = await payload.find({ collection: 'posts', locale, fallbackLocale: false, where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] }, limit: 1, depth: 1 })
    return result.docs[0]?.title ? result.docs[0] as unknown as BlogPost : null
  } catch (error) {
    console.error('Could not load blog post', { locale, slug, error })
    throw error
  }
}

export async function getCollection<T>(collection: 'team' | 'faqs' | 'testimonials', locale: Locale): Promise<T[]> {
  try {
    const payload = await cms()
    const result = await payload.find({ collection, locale, fallbackLocale: false, sort: 'order', limit: 100, depth: 1 })
    return result.docs as unknown as T[]
  } catch {
    return []
  }
}

export async function getSpecialtyPage(locale: Locale, slug: string): Promise<{ specialty: string; content: SpecialtyContent } | null> {
  const payload = await cms()
  const result = await payload.find({ collection: 'specialty-pages', locale, fallbackLocale: false, where: { and: [{ slug: { equals: slug } }, { status: { equals: 'ready' } }] }, limit: 1, depth: 0 })
  const page = result.docs[0]
  if (!page || !page.content || typeof page.content !== 'object') return null
  // Older generated pages may predate the grounded copy rules. Render their
  // sector-specific context with the same verified capability text as new pages.
  try {
    const content = validateSpecialtyPages({ fr: page.content, en: page.content })[locale]
    return { specialty: page.specialty, content }
  } catch {
    return null
  }
}

export async function getSpecialtySlugs() {
  const payload = await cms()
  const result = await payload.find({ collection: 'specialty-pages', where: { status: { equals: 'ready' } }, limit: 500, depth: 0 })
  return result.docs.map((page) => page.slug)
}
