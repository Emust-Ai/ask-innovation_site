'use client'

import { ArrowUpRight, Check, Headset, MessageCircle, PhoneCall, Globe, Play } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'
import { useShowcaseCycle } from './use-showcase-cycle'

export function RedesignEveryday({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  const cycle = useShowcaseCycle(3, 8000)
  const examples = [
    { icon: MessageCircle, channel: 'WhatsApp', person: 'Camille', initials: 'CL', question: fr ? 'Vous êtes ouverts samedi ?' : 'Are you open on Saturday?', answer: fr ? 'Oui, de 10 h à 18 h. Souhaitez-vous prendre rendez-vous ? Dites-moi l’heure qui vous conviendrait.' : 'Yes, from 10 am to 6 pm. Shall I book you an appointment? Tell me what time works for you.', context: fr ? 'À partir de vos horaires' : 'From your opening hours', human: false },
    { icon: Globe, channel: fr ? 'Widget web' : 'Web widget', person: 'Noah', initials: 'NM', question: fr ? 'Comment suivre ma commande ?' : 'How can I track my order?', answer: fr ? 'Le suivi est dans votre e-mail de confirmation. Vous ne le retrouvez pas ? Donnez-moi votre référence de commande et je vérifie où en est la livraison.' : 'The tracking link is in your confirmation email. Can’t find it? Share your order reference and I’ll check the delivery status for you.', context: fr ? 'À partir de votre suivi de commandes' : 'From your order tracking', human: false },
    { icon: PhoneCall, channel: fr ? 'Appels' : 'Calls', person: 'Lina', initials: 'LM', question: fr ? 'Je préfère en parler à quelqu’un.' : 'I’d rather speak to someone.', answer: fr ? 'Bien sûr, Lina. Je vous mets en relation avec Alex et lui transmets notre échange pour vous éviter de tout répéter.' : 'Of course, Lina. I’ll connect you with Alex and share what we’ve discussed, so you won’t have to start over.', context: fr ? 'Votre équipe prend le relais' : 'Your team takes over', human: true },
  ]
  const example = examples[cycle.active]
  const ChannelIcon = example.icon

  return <div ref={cycle.root} className="ask-everyday" data-playing={cycle.playing} data-manual={cycle.manual} data-example={cycle.active} data-human={example.human}>
    <div className="ask-everyday-stage" key={cycle.active} role="group" aria-label={fr ? `Conversation illustrative sur ${example.channel}` : `Illustrative conversation on ${example.channel}`}>
      <div className="ask-everyday-meta"><span><ChannelIcon size={17} aria-hidden="true" />{example.channel}</span><span>{fr ? 'Exemple de conversation' : 'Sample conversation'}</span></div>
      <div className="ask-everyday-customer"><span className="ask-everyday-avatar">{example.initials}</span><span>{example.person}<small>{fr ? 'Votre client' : 'Your customer'}</small></span></div>
      <blockquote className="ask-everyday-question">{example.question}</blockquote>
      <div className="ask-everyday-response">
        <div className="ask-everyday-response-head"><AskMark /><strong>{example.human ? (fr ? 'ASK → Votre équipe' : 'ASK → Your team') : 'ASK'}</strong>{example.human ? <Headset size={18} aria-hidden="true" /> : <Check size={18} aria-hidden="true" />}</div>
        <div className="ask-everyday-answer">{example.answer}</div>
        <div className="ask-everyday-source">{example.human ? <ArrowUpRight size={13} aria-hidden="true" /> : <Check size={13} aria-hidden="true" />}{example.context}</div>
      </div>
      <div className="ask-everyday-receipt"><span /><span /><span /><small>{example.human ? (fr ? 'Le bon relais, sans repartir de zéro.' : 'The right handoff, without starting over.') : (fr ? 'Une question de moins. Du temps en plus.' : 'One less question. More time for people.')}</small></div>
    </div>
    <div className="ask-everyday-controls" aria-label={fr ? 'Choisir un exemple' : 'Choose an example'}>{examples.map((item, index) => <button key={item.channel} type="button" aria-pressed={cycle.active === index} onClick={() => cycle.select(index)}><item.icon size={15} aria-hidden="true" />{item.channel}<span key={`${cycle.active}-${index}`} /></button>)}</div>
    <div className="ask-everyday-foot">{fr ? 'Données et échanges illustratifs' : 'Illustrative data and conversations'}{cycle.manual && <button type="button" onClick={cycle.resume}><Play size={11} aria-hidden="true" />{fr ? 'Reprendre' : 'Resume'}</button>}</div>
  </div>
}
