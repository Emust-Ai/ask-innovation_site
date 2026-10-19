'use client'

import { memo, useId, useState } from 'react'
import { ArrowDownUp, ArrowRight, CheckCheck, ChevronDown, ChevronRight, CircleHelp, Inbox, Instagram, LayoutDashboard, Mail, MessageCircle, MessageSquare, Mic, MoreVertical, Paperclip, Pencil, Phone, Plus, Search, Send, SlidersHorizontal, Smile, Sparkles, Users, X } from 'lucide-react'
import type { Locale } from '@/lib/i18n'

export const HeroDashboard = memo(function HeroDashboard({ locale, foreground = false }: { locale: Locale; foreground?: boolean }) {
  const fr = locale === 'fr'
  const panelId = useId()
  const [tab, setTab] = useState<'contact' | 'summary'>('summary')
  const text = (f: string, e: string) => fr ? f : e
  const conversations = [
    { name: 'Camille Martin', initials: 'CM', channel: 'WhatsApp', preview: text('Merci, Alex. À demain !', 'Thanks, Alex. See you tomorrow!'), time: '2 min' },
    { name: '+1 (202) 555-0147', initials: '+', channel: text('Appel', 'Voice'), preview: text('Enregistrement de l’appel', 'Call recording'), time: '18 min' },
    { name: 'Noah Dubois', initials: 'ND', channel: 'Instagram', preview: text('Bonjour, une petite question…', 'Hello, a quick question…'), time: '34 min' },
    { name: '+1 (202) 555-0193', initials: '+', channel: 'SMS', preview: text('Votre rendez-vous est confirmé.', 'Your appointment is confirmed.'), time: '1 h' },
    { name: 'Emma Laurent', initials: 'EL', channel: 'Telegram', preview: text('Merci pour votre aide !', 'Thanks for your help!'), time: '2 h' },
    { name: 'Léo Moreau', initials: 'LM', channel: text('Widget web', 'Web widget'), preview: text('Quels sont vos horaires ?', 'What are your opening hours?'), time: '3 h' },
  ]
  return <div className={`hero-dashboard ask-demo ${foreground ? 'hero-dashboard-foreground' : 'hero-dashboard-background'}`} aria-hidden={foreground ? undefined : true}>
    <div className="ask-demo-shell">
      <aside className="ask-demo-nav">
        <div className="ask-demo-workspace"><span>Ask!</span><b>Maison Alba</b><ChevronDown /></div>
        <div className="ask-demo-search"><Search /><span>{text('Rechercher…', 'Search…')}</span><Pencil /></div>
        <div className="ask-demo-nav-row"><Inbox />{text('Ma boîte de réception', 'My Inbox')}</div>
        <div className="ask-demo-nav-row"><MessageCircle /><b>Conversations</b><ChevronDown /></div>
        <div className="ask-demo-nav-branch"><div className="is-selected">{text('Toutes les conversations', 'All Conversations')}</div><div>Mentions</div><div>{text('Participations', 'Participating')}</div><div>{text('Sans réponse', 'Unattended')}</div></div>
        <div className="ask-demo-nav-row"><Users />{text('Équipes', 'Teams')}</div><div className="ask-demo-nav-branch"><div>{text('Accueil & relation client', 'Customer care')}</div></div>
        <div className="ask-demo-nav-row"><LayoutDashboard />{text('Canaux', 'Channels')}</div>
        <div className="ask-demo-channel-list"><span><Send />Telegram</span><span><MessageSquare />{text('Widget web', 'Web widget')}</span><span><Instagram />Instagram</span><span><MessageSquare />SMS</span><span><Phone />{text('Appels', 'Calls')}</span><span><MessageCircle />WhatsApp</span></div>
        <div className="ask-demo-account"><i>AL<span /></i><div><b>Alex Laurent</b><small>alex@maison-alba.example</small></div></div>
      </aside>
      <section className="ask-demo-list">
        <header><strong>Conversations</strong><span className="ask-demo-open">{text('Ouvertes', 'Open')}</span><div><SlidersHorizontal /><ArrowDownUp /><ArrowRight /></div></header>
        <div className="ask-demo-list-tabs"><span className="is-active">{text('Les miennes', 'Mine')} <i>12</i></span><span>{text('Non assignées', 'Unassigned')} <i>8</i></span><span>{text('Toutes', 'All')} <i>46</i></span></div>
        <div className="ask-demo-conversations">{conversations.map((item, index) => <div className={`ask-demo-conversation ${index === 0 ? 'is-selected' : ''}`} key={item.name}><i className={item.initials === '+' ? 'is-call' : ''}>{item.initials}</i><div><small>{item.channel === text('Appel', 'Voice') ? <Phone /> : <MessageCircle />}{item.channel}</small><b>{item.name}</b><p>↳ {item.preview}</p></div><time>{item.time}</time></div>)}</div>
      </section>
      <section className="ask-demo-chat">
        <header className="ask-demo-chat-header"><i>CM</i><div><b>Camille Martin</b><small>#1042 · WhatsApp</small></div><span className="ask-demo-resolve">{text('Résoudre', 'Resolve')}<ChevronDown /></span><MoreVertical /></header>
        <div className="ask-demo-messages">
          <div className="ask-demo-bubble is-customer"><p>{text('Bonjour, êtes-vous ouverts demain ? Je voudrais passer en boutique.', 'Hello, are you open tomorrow? I’d like to visit your store.')}</p><small>09:41</small></div>
          <div className="ask-demo-bubble is-reply"><span><Sparkles />{text('Assistant ASK', 'ASK Assistant')}</span><p>{text('Bonjour Camille ! Oui, nous vous accueillons de 9 h à 18 h. Puis-je vous aider à préparer votre visite ?', 'Hello Camille! Yes, we’re open from 9 AM to 6 PM. Can I help you plan your visit?')}</p><small>09:41 <CheckCheck /></small></div>
          <div className="ask-demo-bubble is-customer"><p>{text('Oui, j’aimerais réserver une démonstration avec votre équipe.', 'Yes, I’d like to book a demo with your team.')}</p><small>09:42</small></div>
          <div className="ask-demo-handoff"><Users />{text('Conversation transmise à Alex · Historique conservé', 'Transferred to Alex · Full history preserved')}</div>
          <div className="ask-demo-bubble is-reply"><span><i>AL</i>Alex Laurent</span><p>{text('Bonjour Camille, je prends le relais. Je vous réserve un créneau demain à 10 h. À très bientôt !', 'Hello Camille, I’m taking over. I’ll book you in tomorrow at 10 AM. See you soon!')}</p><small>09:43 <CheckCheck /></small></div>
        </div>
        <div className="ask-demo-composer"><div><span>{text('Répondre', 'Reply')}</span><span>{text('Note privée', 'Private Note')}</span><Sparkles /></div><p>{text('Écrivez votre réponse…', 'Write your reply…')}</p><footer><Smile /><Paperclip /><Mic /><MessageCircle /><span>{text('Envoyer', 'Send')} <Send /></span></footer></div>
      </section>
      <aside className="ask-demo-details">
        <div className="ask-demo-detail-tabs" role={foreground ? 'tablist' : undefined} aria-label={foreground ? text('Informations de la conversation', 'Conversation details') : undefined}>{(['contact', 'summary'] as const).map(value => foreground ? <button key={value} type="button" role="tab" aria-controls={panelId} aria-selected={tab === value} tabIndex={tab === value ? 0 : -1} onKeyDown={event => { if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return; event.preventDefault(); const next = event.key === 'Home' ? 'contact' : event.key === 'End' ? 'summary' : value === 'contact' ? 'summary' : 'contact'; setTab(next); const buttons = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('button'); buttons?.[next === 'contact' ? 0 : 1]?.focus() }} onClick={() => setTab(value)}>{value === 'contact' ? 'Contact' : text('Résumé IA', 'AI Summary')}</button> : <span className={tab === value ? 'is-active' : ''} key={value}>{value === 'contact' ? 'Contact' : text('Résumé IA', 'AI Summary')}</span>)}<X /></div>
        <div className="ask-demo-detail-body" id={panelId} role={foreground ? 'tabpanel' : undefined} aria-label={foreground ? (tab === 'contact' ? 'Contact' : text('Résumé IA', 'AI Summary')) : undefined}>
          <div className="ask-demo-contact"><i>CM</i><b>Camille Martin</b><span><Mail />camille@exemple.test</span><span><Phone />+1 (202) 555-0136</span><div><MessageCircle /><Pencil /><CircleHelp /></div></div>
          {tab === 'summary' && <div className="ask-demo-summary"><h4><Sparkles />{text('Résumé de l’échange', 'Conversation summary')}</h4><p>{text('Camille souhaite visiter la boutique et réserver une démonstration.', 'Camille wants to visit the store and book a demo.')}</p><small>{text('DEMANDE', 'REQUEST')}</small><p>{text('Horaires & rendez-vous', 'Opening hours & appointment')}</p><small>{text('ACTION SUIVANTE', 'NEXT ACTION')}</small><p>{text('Démonstration demain à 10 h avec Alex.', 'Demo tomorrow at 10 AM with Alex.')}</p><span className="ask-demo-summary-status"><CheckCheck />{text('Prise en charge humaine', 'Handled by your team')}</span></div>}
          <div className="ask-demo-actions"><h4>{text('Actions de conversation', 'Conversation Actions')}<span>−</span></h4><label>{text('Agent assigné', 'Assigned Agent')}</label><div><i>AL</i>Alex Laurent<ChevronDown /></div><label>{text('Équipe assignée', 'Assigned Team')}</label><div>{text('Accueil', 'Customer care')}<ChevronDown /></div><label>{text('Priorité', 'Priority')}</label><div>{text('Normale', 'Normal')}<ChevronDown /></div><label>{text('Étiquettes', 'Conversation Labels')}</label><span className="ask-demo-tag"><Plus />{text('Visite en boutique', 'Store visit')}</span></div>
          <div className="ask-demo-macros">Macros <Plus /></div>
        </div>
      </aside>
    </div>
  </div>
})
