import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { MiniDashboard } from './visuals'
import { localizedPath, type Locale } from '@/lib/i18n'

export function ProductOverview({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  const steps = fr ? [
    ['Vos clients vous contactent', 'Appel, SMS, messagerie ou widget web, selon les canaux que vous activez.'],
    ['L’IA utilise vos informations', 'L’assistant oriente les demandes courantes à partir des contenus que vous fournissez.'],
    ['Votre équipe garde la main', 'Une personne peut reprendre les demandes qui le nécessitent, avec le contexte de l’échange.'],
  ] : [
    ['Customers get in touch', 'By phone, SMS, messaging or web widget, depending on the channels you enable.'],
    ['AI uses your information', 'The assistant guides common inquiries using the content you provide.'],
    ['Your team stays in control', 'A person can take over when human support is needed, with the available conversation context.'],
  ]

  return <section className="section section-difference" id="fonctionnement" aria-labelledby="product-overview-title">
    <div className="wrap difference-grid">
      <div className="difference-copy">
        <span className="section-kicker"><span>{fr ? '01 / LE PRODUIT' : '01 / THE PRODUCT'}</span><span className="kicker-rule" /></span>
        <span className="eyebrow eyebrow-small">{fr ? 'De la première question au relais humain' : 'From the first question to a human handoff'}</span>
        <h2 id="product-overview-title">{fr ? <>L’IA répond aux demandes courantes. <em>Votre équipe prend la suite.</em></> : <>AI handles common questions. <em>Your team takes it from there.</em></>}</h2>
        <p>{fr ? 'Un client appelle ou écrit : l’assistant cherche une réponse dans les informations que vous lui avez fournies. Si la situation demande une personne, votre équipe peut reprendre l’échange.' : 'A customer calls or writes: the assistant looks for an answer in the information you have provided. When a request needs a person, your team can take over.'}</p>
        <ol className="product-steps">{steps.map(([title, description], index) => <li key={title}><span className="product-step-number">0{index + 1}</span><div><strong>{title}</strong><span>{description}</span></div></li>)}</ol>
        <Link href={localizedPath(locale, 'tarifs')} className="text-link">{fr ? 'Voir les offres et tarifs' : 'See plans and pricing'} <ArrowUpRight size={18} /></Link>
      </div>
      <div className="difference-visual"><div className="difference-visual-title"><span>{fr ? 'ASK / BOÎTE DE RÉCEPTION' : 'ASK / INBOX'}</span><span aria-hidden="true">✳</span></div><MiniDashboard locale={locale} /><div className="difference-visual-foot"><span><Check size={17} aria-hidden="true" /> {fr ? 'Exemple illustratif du parcours' : 'Illustrative example of the workflow'}</span><span aria-hidden="true">↗</span></div></div>
    </div>
  </section>
}
