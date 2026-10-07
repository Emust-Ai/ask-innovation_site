import Link from 'next/link'
import { ArrowUpRight, Camera, Headset, MessageCircle, MessageSquareText, Monitor, MoreHorizontal, PhoneCall, Send } from 'lucide-react'
import { industryPath, type Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'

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
      <figure className="inbox-demo">
        <div className="inbox-demo-window" role="img" aria-label={fr ? 'Illustration d’une boîte de réception : les canaux Voix, SMS, Instagram, WhatsApp, Telegram et widget web sont affichés à gauche ; un assistant IA répond à une conversation WhatsApp et transmet la demande à une personne.' : 'Illustration of an inbox: Voice, SMS, Instagram, WhatsApp, Telegram and web widget appear in the sidebar; an AI assistant replies to a WhatsApp conversation and hands the request to a person.'}>
          <div className="inbox-demo-topbar"><span className="inbox-demo-brand"><AskMark /> ask<span>.</span></span><span>{fr ? 'Espace de travail' : 'Workspace'}</span><span className="inbox-demo-topbar-dots" aria-hidden="true"><i /><i /><i /></span></div>
          <div className="inbox-demo-main">
            <div className="inbox-demo-sidebar"><span className="inbox-demo-label">{fr ? 'CANAUX' : 'CHANNELS'}</span>{channels.map(({ name, icon: Icon }) => <div className={`inbox-demo-channel${name === 'WhatsApp' ? ' inbox-demo-channel-active' : ''}`} key={name}><Icon size={16} strokeWidth={1.8} aria-hidden="true" /><span>{name}</span></div>)}</div>
            <div className="inbox-demo-list"><div className="inbox-demo-list-head"><strong>Conversations</strong><span>03</span></div>
              <div className="inbox-demo-thread inbox-demo-thread-active"><span className="inbox-demo-avatar">C</span><div><strong>{fr ? 'Client · WhatsApp' : 'Customer · WhatsApp'}</strong><small>{fr ? 'Quels sont vos horaires ?' : 'What are your hours?'}</small></div><time>09:41</time></div>
              <div className="inbox-demo-thread"><span className="inbox-demo-avatar inbox-demo-avatar-sms">S</span><div><strong>SMS</strong><small>{fr ? 'Question sur une commande' : 'Question about an order'}</small></div></div>
              <div className="inbox-demo-thread"><span className="inbox-demo-avatar inbox-demo-avatar-call"><PhoneCall size={14} aria-hidden="true" /></span><div><strong>{fr ? 'Appel entrant' : 'Incoming call'}</strong><small>{fr ? 'Demande à suivre' : 'Needs follow-up'}</small></div></div>
              <span className="inbox-demo-list-foot"><span className="tiny-green-dot" /> {fr ? '3 demandes à suivre' : '3 enquiries to review'}</span>
            </div>
            <div className="inbox-demo-conversation"><div className="inbox-demo-conversation-head"><span className="inbox-demo-avatar">C</span><div><strong>{fr ? 'Conversation client' : 'Customer conversation'}</strong><small>WhatsApp · {fr ? 'En cours' : 'Open'}</small></div><MoreHorizontal size={20} aria-hidden="true" /></div>
              <div className="inbox-demo-messages"><span className="inbox-demo-date">{fr ? 'AUJOURD’HUI' : 'TODAY'}</span><p className="inbox-demo-message inbox-demo-message-customer">{fr ? 'Bonjour, quels sont vos horaires ?' : 'Hi, what are your opening hours?'}</p><p className="inbox-demo-message inbox-demo-message-ai"><small>✳ ASK AI</small>{fr ? 'Je peux vous indiquer les horaires partagés par l’équipe.' : 'I can share the opening hours provided by the team.'}</p><p className="inbox-demo-message inbox-demo-message-customer">{fr ? 'Et pour une demande particulière ?' : 'And if I have a specific request?'}</p><div className="inbox-demo-handoff"><Headset size={15} aria-hidden="true" /><span>{fr ? 'Votre équipe prend le relais avec le contexte.' : 'Your team takes over with the context.'}</span></div></div>
              <div className="inbox-demo-composer"><span>{fr ? 'Répondre au client…' : 'Reply to customer…'}</span><Send size={16} aria-hidden="true" /></div>
            </div>
          </div>
        </div>
        <figcaption>{fr ? 'Illustration du parcours — interface et canaux selon votre configuration.' : 'Illustrative workflow — interface and channels depend on your setup.'}</figcaption>
      </figure>
    </div>
  </section>
}
