'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Camera, Headset, MessageCircle, MessageSquareText, Monitor, MoreHorizontal, PhoneCall, Send } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'

const channels = [
  { id: 'voice', fr: 'Voix', en: 'Voice', customer: 'Alex', time: '09:41', icon: PhoneCall },
  { id: 'sms', fr: 'SMS', en: 'SMS', customer: 'Sam', time: '09:37', icon: MessageSquareText },
  { id: 'instagram', fr: 'Instagram', en: 'Instagram', customer: 'Camille', time: '09:22', icon: Camera },
  { id: 'whatsapp', fr: 'WhatsApp', en: 'WhatsApp', customer: 'Nora', time: '09:15', icon: MessageCircle },
  { id: 'telegram', fr: 'Telegram', en: 'Telegram', customer: 'Léa', time: '08:56', icon: Send },
  { id: 'widget', fr: 'Widget web', en: 'Web widget', customer: 'Morgan', time: '08:40', icon: Monitor },
] as const

type Channel = (typeof channels)[number]['id']
type Sample = { question: string; answer: string; followup: string; handoff: string }

const samples: Record<Locale, Record<Channel, Sample>> = {
  fr: {
    voice: { question: 'Bonjour, pouvez-vous me renseigner sur vos horaires ?', answer: 'Je peux vous indiquer les horaires fournis par l’équipe.', followup: 'Et si je souhaite parler à une personne ?', handoff: 'Votre équipe peut reprendre l’appel avec son contexte.' },
    sms: { question: 'Où puis-je suivre ma commande ?', answer: 'Je peux vous orienter vers les informations de suivi fournies par l’équipe.', followup: 'Je ne retrouve pas ma référence.', handoff: 'Votre équipe reprend la demande avec le contexte.' },
    instagram: { question: 'Bonjour, comment vous contacter ?', answer: 'Je peux vous communiquer les coordonnées publiées par l’équipe.', followup: 'J’ai une question plus précise.', handoff: 'Votre équipe reprend la conversation avec le contexte.' },
    whatsapp: { question: 'Bonjour, quels sont vos horaires ?', answer: 'Je peux vous indiquer les horaires partagés par l’équipe.', followup: 'Et pour une demande particulière ?', handoff: 'Votre équipe prend le relais avec le contexte.' },
    telegram: { question: 'Comment accéder à votre établissement ?', answer: 'Je peux partager les indications fournies par l’équipe.', followup: 'Et si j’arrive plus tard ?', handoff: 'Votre équipe reprend la demande avec le contexte.' },
    widget: { question: 'Où trouver vos tarifs ?', answer: 'Je peux vous guider vers les tarifs publiés par l’équipe.', followup: 'J’aimerais un devis adapté.', handoff: 'Votre équipe prend le relais pour cette demande.' },
  },
  en: {
    voice: { question: 'Hi, can you tell me your opening hours?', answer: 'I can share the hours provided by the team.', followup: 'What if I need to speak with someone?', handoff: 'Your team can take over the call with its context.' },
    sms: { question: 'Where can I track my order?', answer: 'I can point you to the tracking information provided by the team.', followup: 'I can’t find my order reference.', handoff: 'Your team takes over with the context.' },
    instagram: { question: 'Hi, how can I contact you?', answer: 'I can share the contact details published by the team.', followup: 'I have a more specific question.', handoff: 'Your team takes over the conversation with context.' },
    whatsapp: { question: 'Hi, what are your opening hours?', answer: 'I can share the opening hours provided by the team.', followup: 'And if I have a specific request?', handoff: 'Your team takes over with the context.' },
    telegram: { question: 'How do I get to your location?', answer: 'I can share the directions provided by the team.', followup: 'What if I arrive later?', handoff: 'Your team takes over with the context.' },
    widget: { question: 'Where can I find your prices?', answer: 'I can guide you to the prices published by the team.', followup: 'I would like a tailored quote.', handoff: 'Your team takes over this request.' },
  },
}

export function InboxDemo({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  const [active, setActive] = useState<Channel>('whatsapp')
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<Partial<Record<Channel, string[]>>>({})
  const [status, setStatus] = useState('')
  const [lastSent, setLastSent] = useState<Channel | null>(null)
  const messageList = useRef<HTMLDivElement>(null)
  const selected = channels.find((channel) => channel.id === active)!
  const sample = samples[locale][active]

  useEffect(() => {
    if (lastSent === active && messageList.current) messageList.current.scrollTop = messageList.current.scrollHeight
  }, [active, lastSent, messages])

  const select = (channel: Channel) => {
    setActive(channel)
    setDraft('')
    setStatus('')
    setLastSent(null)
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = draft.trim()
    if (active === 'voice' || !value) return
    setMessages((current) => ({ ...current, [active]: [...(current[active] || []), value].slice(-3) }))
    setDraft('')
    setLastSent(active)
    setStatus(fr ? 'Message ajouté à cet aperçu, sans aucun envoi.' : 'Message added to this preview; nothing was sent.')
  }

  return <figure className="inbox-demo">
    <div className="inbox-demo-window">
      <div className="inbox-demo-topbar"><span className="inbox-demo-brand"><AskMark /> ask<span>.</span></span><span>{fr ? 'Aperçu de l’espace de travail' : 'Workspace preview'}</span><span className="inbox-demo-topbar-dots" aria-hidden="true"><i /><i /><i /></span></div>
      <div className="inbox-demo-main">
        <div className="inbox-demo-sidebar" role="group" aria-label={fr ? 'Choisir un canal dans l’aperçu' : 'Choose a channel in the preview'}>
          <span className="inbox-demo-label">{fr ? 'CANAUX' : 'CHANNELS'}</span>
          {channels.map(({ id, icon: Icon, fr: french, en: english }) => <button type="button" className={`inbox-demo-channel${active === id ? ' inbox-demo-channel-active' : ''}`} key={id} onClick={() => select(id)} aria-pressed={active === id}>
            <Icon size={16} strokeWidth={1.8} aria-hidden="true" /><span>{fr ? french : english}</span>
          </button>)}
        </div>
        <div className="inbox-demo-list" role="group" aria-label={fr ? 'Choisir une conversation dans l’aperçu' : 'Choose a conversation in the preview'}>
          <div className="inbox-demo-list-head"><strong>Conversations</strong><span>{String(channels.length).padStart(2, '0')}</span></div>
          <div className="inbox-demo-thread-scroll">{channels.map(({ id, icon: Icon, customer, time, fr: french, en: english }) => <button type="button" className={`inbox-demo-thread${active === id ? ' inbox-demo-thread-active' : ''}`} key={id} onClick={() => select(id)} aria-pressed={active === id}>
            <span className={`inbox-demo-avatar inbox-demo-avatar-${id}`} aria-hidden="true">{customer[0]}<span className="inbox-demo-avatar-channel"><Icon size={10} /></span></span><span className="inbox-demo-thread-copy"><strong>{customer}</strong><small>{samples[locale][id].question}</small></span><time dateTime={time}>{time}</time><span className="inbox-demo-sr-only">{fr ? 'Canal' : 'Channel'} : {fr ? french : english}</span>
          </button>)}</div>
          <span className="inbox-demo-list-foot"><span className="tiny-green-dot" /> {fr ? '6 conversations fictives' : '6 sample conversations'}</span>
        </div>
        <div className="inbox-demo-conversation">
          <div className="inbox-demo-conversation-head"><span className="inbox-demo-avatar" aria-hidden="true">{selected.customer[0]}<span className="inbox-demo-avatar-channel"><selected.icon size={10} /></span></span><div><strong>{selected.customer}</strong><small>{selected[locale]} · {fr ? 'Exemple' : 'Sample'}</small></div><MoreHorizontal size={20} aria-hidden="true" /></div>
          <div className="inbox-demo-messages" ref={messageList} key={active}>
            <span className="inbox-demo-date">{active === 'voice' ? (fr ? 'EXEMPLE DE TRANSCRIPTION' : 'SAMPLE TRANSCRIPT') : (fr ? 'EXEMPLE DE CONVERSATION' : 'SAMPLE CONVERSATION')}</span>
            <p className="inbox-demo-message inbox-demo-message-customer">{sample.question}</p>
            <p className="inbox-demo-message inbox-demo-message-ai"><small>✳ ASK AI</small>{sample.answer}</p>
            <p className="inbox-demo-message inbox-demo-message-customer">{sample.followup}</p>
            <div className="inbox-demo-handoff"><Headset size={15} aria-hidden="true" /><span>{sample.handoff}</span></div>
            {messages[active]?.map((message, index) => <p className="inbox-demo-message inbox-demo-message-preview" key={`${active}-${index}`}>{message}</p>)}
          </div>
          {active === 'voice' ? <div className="inbox-demo-composer inbox-demo-composer-voice">{fr ? 'Aperçu d’une transcription d’appel' : 'Preview of a call transcript'}</div> :
            <form className="inbox-demo-composer" onSubmit={submit}>
              <input value={draft} onChange={(event) => { setDraft(event.target.value); setStatus('') }} maxLength={120} autoComplete="off" aria-label={fr ? 'Écrire un message dans la simulation' : 'Write a message in the simulation'} placeholder={fr ? 'Écrire un message (simulation)…' : 'Write a message (simulation)…'} />
              <button type="submit" disabled={!draft.trim()} aria-label={fr ? 'Ajouter le message à la simulation' : 'Add message to the simulation'}><Send size={16} aria-hidden="true" /></button>
            </form>}
        </div>
      </div>
    </div>
    <figcaption>{fr ? 'Simulation interactive : rien n’est envoyé et aucune IA n’est appelée. Interface et canaux selon votre configuration.' : 'Interactive simulation: nothing is sent and no AI is called. Interface and channels depend on your setup.'}</figcaption>
    <span className="inbox-demo-status" role="status">{status}</span>
  </figure>
}
