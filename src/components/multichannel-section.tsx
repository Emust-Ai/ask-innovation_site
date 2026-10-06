import Link from 'next/link'
import { ArrowUpRight, Camera, MessageCircle, MessageSquareText, Monitor, PhoneCall, Send } from 'lucide-react'
import { industryPath, type Locale } from '@/lib/i18n'

export function MultichannelSection({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  const channels = [
    { name: fr ? 'Voix' : 'Voice', icon: PhoneCall },
    { name: 'SMS', icon: MessageSquareText },
    { name: 'Instagram', icon: Camera },
    { name: 'WhatsApp', icon: MessageCircle },
    { name: 'Telegram', icon: Send },
    { name: fr ? 'Widget web' : 'Web widget', icon: Monitor },
  ]

  return <section className="multichannel-section" id="multicanal">
    <div className="wrap multichannel-grid">
      <div className="multichannel-copy">
        <span className="section-kicker"><span>{fr ? '03 / LES CANAUX' : '03 / CHANNELS'}</span><span className="kicker-rule" /></span>
        <span className="eyebrow eyebrow-small">{fr ? 'Une conversation, plusieurs points d’entrée' : 'One conversation, more ways in'}</span>
        <h2>{fr ? <>Vos clients vous parlent partout. <em>Restez dans la conversation.</em></> : <>Your customers are everywhere. <em>Keep the conversation connected.</em></>}</h2>
        <p>{fr ? 'Voix, SMS, Instagram, WhatsApp, Telegram ou widget web : retrouvez les conversations sur les canaux activés pour votre organisation, avec votre équipe quand elle est nécessaire.' : 'Voice, SMS, Instagram, WhatsApp, Telegram or a web widget: meet customers on the channels enabled for your organization, with your team when a person is needed.'}</p>
        <Link className="text-link" href={industryPath(locale)}>{fr ? 'Explorer les métiers' : 'Explore sectors'} <ArrowUpRight size={18} /></Link>
        <span className="multichannel-note">{fr ? 'Canaux et fonctionnalités selon la configuration choisie.' : 'Channels and features depend on your configuration.'}</span>
      </div>
      <div className="channel-map" aria-hidden="true">
        <div className="channel-map-ring channel-map-ring-outer" />
        <div className="channel-map-ring channel-map-ring-inner" />
        <svg className="channel-connections" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <path d="M50 50 L18 18" /><path d="M50 50 L50 10" /><path d="M50 50 L82 18" />
          <path d="M50 50 L18 82" /><path d="M50 50 L50 90" /><path d="M50 50 L82 82" />
        </svg>
        <div className="channel-hub"><span className="channel-hub-symbol">✳</span><strong>ask<span>.</span></strong><small>{fr ? 'UNE SEULE EXPÉRIENCE' : 'ONE CONNECTED EXPERIENCE'}</small></div>
        {channels.map(({ name, icon: Icon }, index) => <div className={`channel-node channel-node-${index + 1}`} key={name}>
          <span className="channel-node-icon"><Icon size={19} strokeWidth={1.8} /></span>
          <span className="channel-node-name">{name}</span>
          <span className="channel-node-signal" />
        </div>)}
      </div>
    </div>
  </section>
}
