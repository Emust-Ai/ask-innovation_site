'use client'

import { useId, useState } from 'react'
import { ArrowUpRight, BookOpenText, Check, MapPin, MessageSquare, Sparkles, Users } from 'lucide-react'
import type { Locale } from '@/lib/i18n'

const examples = {
  fr: [
    { label: 'Les horaires', question: 'À quelle heure ouvrez-vous demain ?', answer: 'Nous ouvrons à 9 h.\nÀ demain !', source: 'Vos horaires', icon: BookOpenText, human: false },
    { label: 'Un renseignement', question: 'Comment venir chez vous ?', answer: 'L’entrée se trouve côté jardin.\nLe parking est juste à côté.', source: 'Vos informations d’accès', icon: MapPin, human: false },
    { label: 'Le relais humain', question: 'Ma situation est un peu particulière…', answer: 'Prenons le temps.\nVotre équipe peut prendre le relais.', source: 'L’historique reste disponible', icon: Users, human: true },
  ],
  en: [
    { label: 'Opening hours', question: 'What time do you open tomorrow?', answer: 'We open at 9 AM.\nSee you tomorrow!', source: 'Your opening hours', icon: BookOpenText, human: false },
    { label: 'A practical question', question: 'How do I get to you?', answer: 'Use the garden entrance.\nParking is right next door.', source: 'Your access information', icon: MapPin, human: false },
    { label: 'A human handoff', question: 'My situation is a little different…', answer: 'Let’s take a moment.\nYour team can take over.', source: 'Conversation history stays available', icon: Users, human: true },
  ],
} as const

export function ConversationPreview({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const [active, setActive] = useState(0)
  const id = useId()
  const fr = locale === 'fr'
  const example = examples[locale][active]
  const SourceIcon = example.icon

  return <figure className={`conversation-preview ${compact ? 'conversation-preview-compact' : ''}`} data-human={example.human}>
    <figcaption>
      <span><MessageSquare size={14} aria-hidden="true" />{fr ? 'EXEMPLE DE CONVERSATION' : 'EXAMPLE CONVERSATION'}</span>
      <span className="conversation-status"><i />{fr ? 'À VOUS D’ESSAYER' : 'YOUR TURN'}</span>
    </figcaption>
    <div className="conversation-options" role="group" aria-label={fr ? 'Choisir un exemple de conversation' : 'Choose a conversation example'}>
      {examples[locale].map((item, index) => <button key={item.label} type="button" aria-pressed={active === index} aria-controls={id} onClick={() => setActive(index)}>{item.label}</button>)}
    </div>
    <div id={id} className="conversation-stage" aria-live="polite" aria-atomic="true">
      <div key={active} className="conversation-scene">
        <div className="conversation-question"><span className="signal-avatar" aria-hidden="true">C</span><div><small>Camille / {fr ? 'Widget web' : 'Web widget'}</small><p>{example.question}</p></div></div>
        <div className="conversation-answer">{example.human ? <Users size={20} aria-hidden="true" /> : <Sparkles size={20} aria-hidden="true" />}<div><small>{example.human ? (fr ? 'RELAIS HUMAIN' : 'HUMAN HANDOFF') : (fr ? 'ASSISTANT IA' : 'AI ASSISTANT')}</small><p>{example.answer}</p><span className="conversation-source"><SourceIcon size={13} aria-hidden="true" />{example.source}</span></div></div>
      </div>
    </div>
    <div className="conversation-preview-foot"><Check size={13} aria-hidden="true" /><span>{fr ? 'Simulation locale. Aucun message envoyé.' : 'Local simulation. No messages are sent.'}</span>{compact && <a href="#signal-messages" aria-label={fr ? 'Explorer la messagerie' : 'Explore messaging'}><ArrowUpRight size={17} aria-hidden="true" /></a>}</div>
  </figure>
}
