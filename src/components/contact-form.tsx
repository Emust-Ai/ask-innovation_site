'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, LoaderCircle } from 'lucide-react'
import Link from 'next/link'
import { localizedPath, ui, type Locale } from '@/lib/i18n'

export function ContactForm({ locale }: { locale: Locale }) {
  const t = ui[locale].form
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form).entries())
    setState('sending')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, locale }) })
      if (!response.ok) throw new Error('Failed to send')
      setState('sent')
      form.reset()
    } catch { setState('error') }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-heading"><span>✳ &nbsp; ASK / CONTACT</span><span>01 — 04</span></div>
    <label>{t.name}<input name="name" required minLength={2} maxLength={120} autoComplete="name" placeholder={locale === 'fr' ? 'Votre nom' : 'Your name'} /></label>
    <label>{t.email}<input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="hello@company.com" /></label>
    <label>{t.message}<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder={locale === 'fr' ? 'Nous aimerions vous connaître...' : 'We would love to hear from you...'} /></label>
    <label className="form-consent"><input type="checkbox" name="privacyAcknowledged" value="yes" required /><span>{locale === 'fr' ? 'J’ai lu la ' : 'I have read the '}<Link href={localizedPath(locale, 'legal/privacy')} target="_blank" rel="noopener noreferrer">{locale === 'fr' ? 'politique de confidentialité (nouvel onglet)' : 'privacy policy (opens a new tab)'}</Link>{locale === 'fr' ? ' et comprends que mes coordonnées seront utilisées pour répondre à ma demande, sans inscription à une liste marketing.' : ' and understand my details will be used to answer my request, not for marketing sign-up.'}</span></label>
    <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className="form-submit"><button className="button button-dark" disabled={state === 'sending'} type="submit">{state === 'sending' ? <LoaderCircle size={18} className="spin" /> : state === 'sent' ? <Check size={18} /> : null}{state === 'sent' ? (locale === 'fr' ? 'Message envoyé' : 'Message sent') : t.send}<ArrowUpRight size={17} /></button><p>{t.note} <a href="mailto:front@ask-innovation.com">front@ask-innovation.com</a></p></div>
    {state === 'error' && <p role="alert" className="form-error">{locale === 'fr' ? 'Impossible d’envoyer le message pour le moment. Contactez-nous par e-mail.' : 'Unable to send right now. Please email us directly.'}</p>}
    {state === 'sent' && <p role="status" className="form-success">{locale === 'fr' ? 'Merci ! Votre message a bien été reçu.' : 'Thank you! Your message has been received.'}</p>}
  </form>
}
