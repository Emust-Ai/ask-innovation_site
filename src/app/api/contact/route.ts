import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function POST(request: Request) {
  try {
    const data = await request.json()
    if (data.website) return NextResponse.json({ ok: true })
    const name = typeof data.name === 'string' ? data.name.trim() : ''
    const email = typeof data.email === 'string' ? data.email.trim() : ''
    const company = typeof data.company === 'string' ? data.company.trim() : ''
    const message = typeof data.message === 'string' ? data.message.trim() : ''
    if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 || company.length > 120 || message.length < 10 || message.length > 5000) {
      return NextResponse.json({ error: 'Invalid form' }, { status: 400 })
    }
    const payload = await getPayload({ config })
    await payload.create({ collection: 'inquiries', data: { name, email, company, message, language: data.locale === 'en' ? 'en' : 'fr' } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Unable to submit' }, { status: 500 })
  }
}
