import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { featuresPath, type Locale } from '@/lib/i18n'
import { InboxDemo } from './inbox-demo'

export function MultichannelSection({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <section className="multichannel-section" id="multicanal">
    <div className="wrap multichannel-grid">
      <div className="multichannel-copy">
        <span className="section-kicker"><span>{fr ? '03 / LES CANAUX' : '03 / CHANNELS'}</span><span className="kicker-rule" /></span>
        <span className="eyebrow eyebrow-small">{fr ? 'Un aperçu de votre espace de travail' : 'A look inside your workspace'}</span>
        <h2>{fr ? <>Plusieurs canaux. <em>Un fil à retrouver.</em></> : <>More channels. <em>One place to catch up.</em></>}</h2>
        <p>{fr ? 'Consultez les messages de vos canaux activés et retrouvez le contexte disponible avant de répondre. Explorez ci-contre un exemple de parcours, de la question au suivi.' : 'Review messages from your enabled channels and catch up on the available context before replying. Explore the sample workflow here, from the first question to follow-up.'}</p>
        <Link className="text-link" href={featuresPath(locale)}>{fr ? 'Voir les fonctionnalités' : 'Explore features'} <ArrowUpRight size={18} /></Link>
      </div>
      <InboxDemo locale={locale} />
    </div>
  </section>
}
