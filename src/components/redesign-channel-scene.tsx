'use client'

import Image from 'next/image'
import { CheckCheck, Globe, MessageSquareText, PhoneCall, Play, ArrowDownLeft, Send, Mic } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'
import { useShowcaseCycle } from './use-showcase-cycle'

const channels = [
  { id: 'whatsapp', label: 'WhatsApp', color: '#25d366', logo: '/channel-logos/whatsapp.svg', icon: MessageSquareText, person: 'Camille L.', initials: 'CL' },
  { id: 'instagram', label: 'Instagram', color: '#e16bad', logo: '/channel-logos/instagram.svg', icon: MessageSquareText, person: 'Noah M.', initials: 'NM' },
  { id: 'telegram', label: 'Telegram', color: '#48baf2', logo: '/channel-logos/telegram.svg', icon: Send, person: 'Alex B.', initials: 'AB' },
  { id: 'calls', label: 'Appels', color: '#bda2ff', logo: null, icon: PhoneCall, person: 'Lina M.', initials: 'LM' },
  { id: 'sms', label: 'SMS', color: '#b9de73', logo: null, icon: MessageSquareText, person: 'Lou D.', initials: 'LD' },
  { id: 'web', label: 'Widget web', color: '#7cceff', logo: null, icon: Globe, person: 'Jules P.', initials: 'JP' },
]

export function RedesignChannelScene({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  const cycle = useShowcaseCycle(channels.length, 7500)
  const active = channels[cycle.active]
  const label = (id: string, name: string) => fr ? name : id === 'calls' ? 'Calls' : id === 'web' ? 'Web widget' : name
  const questions = fr ? ['Bonjour, vous êtes ouverts samedi ?', 'Ce modèle existe en bleu ?', 'Où puis-je trouver vos tarifs ?', 'Bonjour, j’aurais besoin d’un conseil.', 'Je peux déplacer mon rendez-vous ?', 'Comment prendre rendez-vous ?'] : ['Hi, are you open on Saturday?', 'Does this come in blue?', 'Where can I find your pricing?', 'Hi, I could use some advice.', 'Can I move my appointment?', 'How can I book an appointment?']
  const replies = fr ? [
    'Oui, de 10 h à 18 h. Souhaitez-vous prendre rendez-vous ? Quelle heure vous conviendrait ?',
    'Oui, il existe en bleu. Quelle taille cherchez-vous ? Je vérifie la disponibilité pour vous.',
    'Nos offres sont dans la rubrique Tarifs. Combien de personnes utiliseront le service ? Je vous aide à choisir.',
    'Bien sûr, Lina. Dites-moi ce que vous cherchez et je vous guide. Vous préférez parler à notre équipe ?',
    'Bien sûr. Quel jour et quelle heure vous conviendraient ? Je vérifie le calendrier avant de confirmer le changement.',
    'On peut le faire ici. Pour quel service et quel jour ? Je vous propose les créneaux disponibles.',
  ] : [
    'Yes, from 10 am to 6 pm. Shall I book you an appointment? What time works for you?',
    'Yes, it comes in blue. Which size do you need? I’ll check availability for you.',
    'Our plans are on the Pricing page. How many people will use the service? I’ll help you choose.',
    'Of course, Lina. Tell me what you need and I’ll walk you through it. Would you prefer to speak to our team?',
    'Of course. What day and time work better? I’ll check the calendar before we confirm the change.',
    'We can arrange that here. Which service and day do you have in mind? I’ll find the available times.',
  ]

  return <div ref={cycle.root} className="ask-channel-scene" data-playing={cycle.playing} data-manual={cycle.manual} data-channel={active.id} style={{ '--channel-accent': active.color } as CSSProperties}>
    <svg className="ask-channel-connections" viewBox="0 0 1100 430" preserveAspectRatio="none" aria-hidden="true">
      {['M110 60 C270 60 270 130 405 130', 'M110 215 C250 215 270 215 405 215', 'M110 370 C270 370 270 300 405 300', 'M990 60 C830 60 830 130 695 130', 'M990 215 C850 215 830 215 695 215', 'M990 370 C830 370 830 300 695 300'].map((path, index) => <g key={path} data-active={cycle.active === index}><path d={path} /><path className="ask-channel-pulse" d={path} pathLength="100" /></g>)}
    </svg>
    <div className="ask-channel-points" aria-label={fr ? 'Explorer les canaux' : 'Explore channels'}>{channels.map((channel, index) => <button className={`ask-channel-point ask-channel-point-${channel.id}`} type="button" key={channel.id} aria-pressed={cycle.active === index} onClick={() => cycle.select(index)} style={{ '--point-color': channel.color } as CSSProperties}><span className="ask-channel-icon">{channel.logo ? <Image src={channel.logo} alt="" width={40} height={40} /> : <channel.icon size={36} strokeWidth={1.7} aria-hidden="true" />}</span><span className="ask-channel-name">{label(channel.id, channel.label)}</span><span className="ask-channel-notification" aria-hidden="true" /></button>)}</div>
    <div className="ask-channel-inbox" aria-label={fr ? 'Aperçu de la boîte de réception partagée' : 'Shared inbox preview'}>
      <div className="ask-channel-inbox-head"><AskMark /><strong>{fr ? 'Un seul espace.' : 'One workspace.'}</strong><span>{fr ? 'Votre équipe' : 'Your team'}</span></div>
      <div className="ask-channel-inbox-body">
        <div className="ask-channel-inbox-title"><span>{fr ? 'Conversations' : 'Conversations'}</span><span className="ask-channel-online" />ASK</div>
        <div className="ask-channel-inbox-thread" key={active.id}>
          <div className="ask-channel-contact"><span>{active.initials}</span><div><strong>{active.person}</strong><small>{label(active.id, active.label)}</small></div><ArrowDownLeft size={16} aria-hidden="true" /></div>
          <div className="ask-channel-preview" data-call={active.id === 'calls'}>
            {active.id === 'calls' ? <><div className="ask-channel-call"><PhoneCall size={20} aria-hidden="true" /><span>{fr ? 'Appel entrant' : 'Incoming call'}</span><div className="ask-channel-wave" aria-hidden="true">{[12, 25, 17, 36, 26, 42, 21, 33, 15, 27, 12].map((height, index) => <i key={index} style={{ height, animationDelay: `${index * -.12}s` }} />)}</div></div><div className="ask-channel-transcript"><Mic size={12} aria-hidden="true" />{questions[cycle.active]}</div></> : <div className="ask-channel-bubble">{questions[cycle.active]}<CheckCheck size={13} aria-hidden="true" /></div>}
            <div className="ask-channel-inbox-reply"><AskMark /><span>{replies[cycle.active]}</span></div>
          </div>
        </div>
        <div className="ask-channel-shared"><span>AL</span><span>SM</span><div>{fr ? 'Le contexte suit la conversation.' : 'The context stays with the conversation.'}</div></div>
      </div>
      <div className="ask-channel-inbox-foot">{fr ? 'Aperçu illustratif' : 'Illustrative preview'}{cycle.manual && <button type="button" onClick={cycle.resume}><Play size={11} aria-hidden="true" />{fr ? 'Reprendre' : 'Resume'}</button>}</div>
    </div>
    <div className="ask-channel-scene-caption"><CheckCheck size={14} aria-hidden="true" />{fr ? 'Vos canaux. Le même fil de conversation.' : 'Your channels. One continuous conversation.'}</div>
  </div>
}
