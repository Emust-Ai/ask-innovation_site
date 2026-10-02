'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowUpRight, LoaderCircle, Sparkles } from 'lucide-react'
import { localizedPath, type Locale } from '@/lib/i18n'

const examples = {
  fr: ['Immobilier', 'Hôtellerie', 'E-commerce', 'Santé'],
  en: ['Real estate', 'Hospitality', 'E-commerce', 'Healthcare'],
}

export function SpecialtyExplorer({ locale }: { locale: Locale }) {
  const router = useRouter()
  const fr = locale === 'fr'
  const [specialty, setSpecialty] = useState('')
  const [acknowledged, setAcknowledged] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/specialty-explore', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ specialty, locale, privacyAcknowledged: acknowledged }) })
      const result = await response.json()
      if (!response.ok && response.status !== 202) throw new Error(response.status === 503 ? (fr ? 'La génération personnalisée sera disponible dès que le modèle IA sera configuré.' : 'Personalized generation will be available once the AI model is configured.') : result.error || 'Something went wrong')
      if (result.status === 'ready') { router.push(result.path); return }
      // Another visitor is generating this specialty. Wait for its saved result.
      for (let attempt = 0; attempt < 30; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 2000))
        const check = await fetch(`/api/specialty-explore?specialty=${encodeURIComponent(specialty)}&locale=${locale}`, { cache: 'no-store' })
        if (check.status === 404) throw new Error(fr ? 'La génération a échoué. Réessayez.' : 'Generation failed. Please try again.')
        if (!check.ok && check.status !== 202) throw new Error(fr ? 'Impossible de charger cette page.' : 'Unable to load this page.')
        const ready = await check.json()
        if (ready.status === 'ready') { router.push(ready.path); return }
      }
      throw new Error(fr ? 'La génération prend plus de temps que prévu. Réessayez dans un instant.' : 'Generation is taking longer than expected. Please try again shortly.')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : (fr ? 'Une erreur est survenue.' : 'Something went wrong.'))
      setLoading(false)
    }
  }

  return <section className="specialty-explorer" id="specialite"><div className="wrap specialty-explorer-grid">
    <div className="specialty-intro"><span className="section-kicker"><span>ASK / MADE FOR YOUR WORLD</span><span className="kicker-rule" /></span><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> {fr ? 'UNE IA À VOTRE IMAGE' : 'AI MADE FOR YOUR WORLD'}</span><h2>{fr ? <>Dites-nous quelle est <em>votre spécialité.</em></> : <>Tell us what <em>your specialty is.</em></>}</h2><p>{fr ? 'Chaque métier a ses propres conversations. Découvrez comment la voix, la messagerie et l’intelligence de vos équipes peuvent travailler ensemble dans le vôtre.' : 'Every industry has its own conversations. See how voice, messaging and your team’s expertise could work together in yours.'}</p><span className="specialty-decoration" aria-hidden="true">✳</span></div>
    <div className="specialty-input-panel"><div className="specialty-panel-head"><span>ASK / YOUR WORLD</span><span className="specialty-panel-live"><i /> {fr ? 'À VOUS DE JOUER' : 'YOUR TURN'}</span></div><div className="specialty-panel-main"><div className="specialty-step">01 / {fr ? 'PERSONNALISONS VOTRE EXPÉRIENCE' : 'LET’S MAKE IT PERSONAL'}</div><label htmlFor="specialty-input">{fr ? 'Quel est votre secteur ou métier ?' : 'What is your industry or profession?'}</label><form onSubmit={submit} className="specialty-form"><div className="specialty-form-row"><input id="specialty-input" name="specialty" value={specialty} onChange={(event) => setSpecialty(event.target.value)} minLength={3} maxLength={70} required autoComplete="off" placeholder={fr ? 'Ex. immobilier, hôtellerie…' : 'E.g. real estate, hospitality…'} /><button type="submit" disabled={loading}>{loading ? <LoaderCircle className="spin" size={19} /> : null}<span>{loading ? (fr ? 'Création…' : 'Creating…') : (fr ? 'Créer ma page' : 'Create my page')}</span><ArrowUpRight size={18} /></button></div><label className="specialty-consent"><input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} required /><span>{fr ? 'Je confirme saisir seulement un secteur, sans donnée personnelle. Je comprends que ce texte pourra être transmis au fournisseur IA et que la page générée pourra être publiée. ' : 'I confirm this is an industry only, with no personal information. I understand it may be sent to an AI provider and the generated page may be published. '}<Link href={localizedPath(locale, 'legal/privacy')} target="_blank" rel="noopener noreferrer">{fr ? 'Lire la politique de confidentialité (nouvel onglet)' : 'Read the privacy policy (opens a new tab)'}</Link></span></label></form><p className="specialty-help">{fr ? 'N’indiquez ni nom, ni coordonnées, ni données confidentielles ou de santé.' : 'Do not include names, contact details, confidential or health information.'}</p><div className="specialty-examples"><span>{fr ? 'OU ESSAYEZ' : 'OR TRY'}</span>{examples[locale].map((example) => <button type="button" key={example} onClick={() => { setSpecialty(example); setError('') }}>{example} <span>↗</span></button>)}</div>{error && <p className="specialty-error" role="alert">{error}</p>}</div><div className="specialty-panel-foot"><Sparkles size={17} /><span>{loading ? (fr ? 'Nous préparons votre page personnalisée…' : 'Preparing your personalized page…') : (fr ? 'UNE PAGE IMAGINÉE POUR VOTRE MÉTIER' : 'A PAGE BUILT AROUND YOUR WORK')}</span><span>↗</span></div></div>
  </div></section>
}
