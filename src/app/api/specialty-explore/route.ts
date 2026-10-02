import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { findClosestSpecialty, generateSpecialtyPages, hasGenerationModel, normalizeSpecialty, specialtyPath } from '@/lib/specialties'
import { isLocale, locales, type Locale } from '@/lib/i18n'

export const maxDuration = 60

type SavedPage = { id: number | string; slug: string; status?: string; updatedAt?: string }
const generationAttempts = new Map<string, { count: number; reset: number }>()

function limited(request: Request) {
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'local'
  const now = Date.now()
  const item = generationAttempts.get(ip)
  if (!item || item.reset < now) { generationAttempts.set(ip, { count: 1, reset: now + 3600000 }); return false }
  if (item.count >= 10) return true
  item.count++
  return false
}

async function findExisting(key: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({ collection: 'specialty-pages', where: { key: { equals: key } }, limit: 1, depth: 0 })
  return result.docs[0] as SavedPage | undefined
}

async function findSimilar(query: NonNullable<ReturnType<typeof normalizeSpecialty>>) {
  const payload = await getPayload({ config })
  const criteria = { collection: 'specialty-pages' as const, where: { status: { equals: 'ready' as const } }, sort: 'createdAt', limit: 500, depth: 0 as const, fallbackLocale: false as const }
  const [french, english] = await Promise.all([
    payload.find({ ...criteria, locale: 'fr' }),
    payload.find({ ...criteria, locale: 'en' }),
  ])
  const englishById = new Map(english.docs.map((doc) => [String(doc.id), doc.content as { specialtyLabel?: string; searchAliases?: string[] } | null]))
  const match = findClosestSpecialty(query, french.docs.map((doc) => {
    const fr = doc.content as { specialtyLabel?: string; searchAliases?: string[] } | null
    const en = englishById.get(String(doc.id))
    return {
      id: doc.id,
      key: doc.key,
      slug: doc.slug,
      specialty: doc.specialty,
      createdAt: doc.createdAt,
      labels: [fr?.specialtyLabel, en?.specialtyLabel].filter((label): label is string => Boolean(label)),
      aliases: [...(fr?.searchAliases || []), ...(en?.searchAliases || [])],
    }
  }))
  return match ? { ...match, status: 'ready' } as SavedPage : undefined
}

async function findReusable(query: NonNullable<ReturnType<typeof normalizeSpecialty>>) {
  // For known sectors, prefer the oldest saved page, even if later duplicate
  // pages already exist under other phrasings (doctor / medical practice / health).
  if (query.group) return (await findSimilar(query)) || (await findExisting(query.key))
  const exact = await findExisting(query.key)
  return exact || (await findSimilar(query))
}

function resultFor(page: SavedPage, locale: Locale) {
  if (page.status === 'generating' && page.updatedAt && Date.now() - new Date(page.updatedAt).getTime() > 120000) return NextResponse.json({ status: 'stale' }, { status: 404 })
  return NextResponse.json({ status: page.status === 'ready' ? 'ready' : 'generating', path: specialtyPath(locale, page.slug) }, { status: page.status === 'ready' ? 200 : 202 })
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const normalized = normalizeSpecialty(url.searchParams.get('specialty'))
  const locale = url.searchParams.get('locale') || 'fr'
  if (!normalized || !isLocale(locale)) return NextResponse.json({ error: 'Invalid specialty' }, { status: 400 })
  const page = await findReusable(normalized)
  return page ? resultFor(page, locale) : NextResponse.json({ status: 'missing' }, { status: 404 })
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 })
  let data: { specialty?: unknown; locale?: unknown; privacyAcknowledged?: unknown }
  try {
    const raw = await request.text()
    if (raw.length > 1000) return NextResponse.json({ error: 'Request too large' }, { status: 413 })
    data = JSON.parse(raw)
  } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }) }
  if (!data || typeof data !== 'object') return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  if (data.privacyAcknowledged !== true) return NextResponse.json({ error: 'Please acknowledge the privacy notice before submitting.' }, { status: 400 })
  const normalized = normalizeSpecialty(data.specialty)
  const locale = typeof data.locale === 'string' && isLocale(data.locale) ? data.locale : null
  if (!normalized || !locale) return NextResponse.json({ error: 'Enter a specialty of 3–70 characters, not personal information.' }, { status: 400 })

  const payload = await getPayload({ config })
  const existing = await findReusable(normalized)
  if (existing?.status === 'generating' && existing.updatedAt && Date.now() - new Date(existing.updatedAt).getTime() > 120000) {
    // A server may have stopped mid-generation. Release its expired reservation.
    await payload.delete({ collection: 'specialty-pages', id: existing.id }).catch(() => undefined)
    const current = await findExisting(normalized.key)
    if (current) return resultFor(current, locale)
  } else if (existing) return resultFor(existing, locale)
  if (!hasGenerationModel()) return NextResponse.json({ error: 'AI generation is not configured on this site yet.' }, { status: 503 })
  if (limited(request)) return NextResponse.json({ error: 'Please try again later.' }, { status: 429 })

  let created: SavedPage | undefined
  try {
    created = await payload.create({ collection: 'specialty-pages', data: { specialty: normalized.label, key: normalized.key, slug: normalized.slug, status: 'generating' }, depth: 0 })
  } catch (error) {
    // A concurrent request may have won the unique-key insert. Reuse its page.
    const duplicate = await findExisting(normalized.key)
    if (duplicate) return resultFor(duplicate, locale)
    payload.logger.error({ err: error, msg: 'Could not reserve specialty page' })
    return NextResponse.json({ error: 'Could not create a page. Please try again.' }, { status: 500 })
  }

  try {
    const pages = await generateSpecialtyPages(normalized.label)
    for (const code of locales) await payload.update({ collection: 'specialty-pages', id: created.id, locale: code, data: { content: pages[code] }, depth: 0 })
    await payload.update({ collection: 'specialty-pages', id: created.id, data: { status: 'ready' }, depth: 0 })
    return resultFor({ ...created, status: 'ready' }, locale)
  } catch (error) {
    payload.logger.error({ err: error, msg: `Specialty generation failed for ${normalized.key}` })
    // Release only the reservation created by this request so a later attempt can retry.
    await payload.delete({ collection: 'specialty-pages', id: created.id }).catch((cleanupError) => payload.logger.error({ err: cleanupError, msg: 'Could not clean up failed specialty reservation' }))
    return NextResponse.json({ error: 'The page could not be generated right now. Please try again.' }, { status: 502 })
  }
}
