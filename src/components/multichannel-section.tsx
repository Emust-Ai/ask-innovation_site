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
        <span className="eyebrow eyebrow-small">{fr ? 'Une conversation, plusieurs points d’entrée' : 'One conversation, more ways in'}</span>
        <h2>{fr ? <>Vos clients vous parlent partout. <em>Restez dans la conversation.</em></> : <>Your customers are everywhere. <em>Keep the conversation connected.</em></>}</h2>
        <p>{fr ? 'Voix, SMS, Instagram, WhatsApp, Telegram ou widget web : retrouvez les conversations sur les canaux activés pour votre organisation, avec votre équipe quand elle est nécessaire.' : 'Voice, SMS, Instagram, WhatsApp, Telegram or a web widget: meet customers on the channels enabled for your organization, with your team when a person is needed.'}</p>
        <Link className="text-link" href={featuresPath(locale)}>{fr ? 'Voir les fonctionnalités' : 'Explore features'} <ArrowUpRight size={18} /></Link>
      </div>
      <InboxDemo locale={locale} />
    </div>
  </section>
}
