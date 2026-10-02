import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'

const attempts = new Map<string, { count: number; resetAt: number }>()

function tooManyRequests(request: Request) {
  const address = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'local'
  const now = Date.now()
  const current = attempts.get(address)
  if (!current || current.resetAt < now) { attempts.set(address, { count: 1, resetAt: now + 3600000 }); return false }
  if (current.count >= 10) return true
  current.count++
  return false
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 })
  try {
    const raw = await request.text()
    if (raw.length > 6000) return NextResponse.json({ error: 'Request too large' }, { status: 413 })
    const data = JSON.parse(raw)
    if (!data || typeof data !== 'object' || Array.isArray(data)) return NextResponse.json({ error: 'Invalid form' }, { status: 400 })
    return await saveInquiry(request, data)
  } catch {
    return NextResponse.json({ error: 'Invalid form' }, { status: 400 })
  }
}

async function saveInquiry(request: Request, data: Record<string, unknown>) {
  try {
    if (data.website) return NextResponse.json({ ok: true })
    const name = typeof data.name === 'string' ? data.name.trim() : ''
    const email = typeof data.email === 'string' ? data.email.trim() : ''
    const message = typeof data.message === 'string' ? data.message.trim() : ''
    if (data.privacyAcknowledged !== 'yes' || name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 || message.length < 10 || message.length > 5000) {
      return NextResponse.json({ error: 'Invalid form' }, { status: 400 })
    }
    if (tooManyRequests(request)) return NextResponse.json({ error: 'Please try again later' }, { status: 429 })
    const payload = await getPayload({ config })
    await payload.create({ collection: 'inquiries', data: { name, email, message, language: data.locale === 'en' ? 'en' : 'fr' } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Unable to submit' }, { status: 500 })
  }
}
