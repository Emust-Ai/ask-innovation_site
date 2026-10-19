'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowDownUp, ArrowUpRight, Building2, Check, CheckCheck, ChevronDown, ChevronUp, EllipsisVertical, FileText, Headset, Inbox, Info, Mail, MessageCircle, MessageSquare, Mic, Monitor, PanelLeftClose, Paperclip, PenLine, Phone, Search, Send, Smile, Sparkles, Tag, Users, Video } from 'lucide-react'
import type { Locale } from '@/lib/i18n'

const people = [
  {
    name: 'Camille Laurent', initials: 'CL', channel: 'MyCompany', time: '14:10', color: 'peach',
    fr: 'C’est déverrouillé, Camille. Le câble se retire ?', en: 'It’s unlocked, Camille. Does the cable come free?',
    questionFr: 'Oui, la recharge est terminée. Vous pouvez déverrouiller la prise.', questionEn: 'Yes, charging has stopped. Please unlock the connector.',
    replyFr: 'C’est déverrouillé, Camille. Vous pouvez retirer le câble doucement. Est-ce qu’il se libère bien ?', replyEn: 'It’s unlocked, Camille. You can gently remove the cable now. Does it come free?',
    summaryFr: 'Camille a confirmé la fin de la recharge et autorisé le déverrouillage à distance. ASK a déverrouillé la prise et attend son retour.', summaryEn: 'Camille confirmed charging had stopped and approved the remote unlock. ASK unlocked the connector and is waiting for her reply.',
    nextFr: 'Vérifier avec Camille que le câble se retire.', nextEn: 'Check that Camille can remove the cable.',
  },
  {
    name: 'Noah Martin', initials: 'NM', channel: 'WhatsApp', time: '13:52', color: 'mint',
    fr: 'Quelle heure vous conviendrait samedi ?', en: 'What time works for you on Saturday?',
    questionFr: 'Bonjour, êtes-vous ouverts samedi ?', questionEn: 'Hi, are you open on Saturday?',
    replyFr: 'Oui, Noah, nous sommes ouverts samedi de 10 h à 18 h. Souhaitez-vous prendre rendez-vous ? Dites-moi l’heure qui vous conviendrait et je vérifie les disponibilités.', replyEn: 'Yes, Noah, we’re open Saturday from 10 am to 6 pm. Shall I book you an appointment? Tell me what time works for you and I’ll check availability.',
    summaryFr: 'Noah souhaite venir samedi. ASK a indiqué les horaires et proposé un rendez-vous. Aucun créneau n’est encore réservé.', summaryEn: 'Noah wants to visit on Saturday. ASK shared the opening hours and offered an appointment. No time has been booked yet.',
    nextFr: 'Recueillir l’horaire souhaité et vérifier le calendrier.', nextEn: 'Ask for his preferred time and check the calendar.',
  },
  {
    name: 'Lina Moreau', initials: 'LM', channel: 'voice', time: '12:34', color: 'pink',
    fr: 'Alex reprend avec le contexte de votre appel.', en: 'Alex is taking over with your call details.',
    questionFr: 'Je souhaite parler à votre équipe.', questionEn: 'I would like to speak with your team.',
    replyFr: 'Bien sûr, Lina. Je vous mets en relation avec Alex et lui transmets notre échange pour vous éviter de tout répéter. Préférez-vous rester en ligne ou être rappelée ?', replyEn: 'Of course, Lina. I’ll connect you with Alex and share our conversation so you won’t need to repeat it. Would you prefer to hold or have Alex call you back?',
    summaryFr: 'Lina souhaite parler à une personne. ASK propose un transfert vers Alex ou un rappel, avec le contexte de l’appel.', summaryEn: 'Lina wants to speak to a person. ASK offered a transfer to Alex or a callback, with the call context included.',
    nextFr: 'Confirmer si Lina préfère attendre ou être rappelée.', nextEn: 'Confirm whether Lina prefers to hold or get a callback.',
  },
  {
    name: 'Alex Bernard', initials: 'AB', channel: 'Telegram', time: '11:48', color: 'blue',
    fr: 'Dans quelle ville cherchez-vous une borne ?', en: 'Which area are you looking in?',
    questionFr: 'Pouvez-vous m’aider à trouver une borne ?', questionEn: 'Can you help me find a charging station?',
    replyFr: 'Bien sûr. Dans quelle ville ou près de quel point de repère êtes-vous ? Indiquez-moi aussi le modèle de votre véhicule et je cherche une borne compatible à proximité.', replyEn: 'Of course. Which town or nearby landmark should I search around? Tell me your vehicle model too, and I’ll find a compatible charging station nearby.',
    summaryFr: 'Alex cherche une borne de recharge. ASK demande sa zone de recherche et le modèle du véhicule pour trouver une borne compatible.', summaryEn: 'Alex is looking for a charger. ASK asked for an area and vehicle model to find a compatible station.',
    nextFr: 'Trouver une borne adaptée à sa zone et à son véhicule.', nextEn: 'Find a charger that matches his area and vehicle.',
  },
  {
    name: 'Jules Petit', initials: 'JP', channel: 'Instagram', time: '10:21', color: 'violet',
    fr: 'Vous préférez un appel ou continuer ici ?', en: 'Would you prefer a call or to continue here?',
    questionFr: 'Où trouver vos informations de contact ?', questionEn: 'Where can I find your contact details?',
    replyFr: 'Nos coordonnées sont dans la rubrique Contact. Vous pouvez aussi me dire ce dont vous avez besoin ici : je vous aide ou vous mets en relation avec la bonne personne. Vous préférez un appel ?', replyEn: 'Our details are on the Contact page. You can also tell me what you need right here: I’ll help or connect you with the right person. Would you prefer a call?',
    summaryFr: 'Jules cherche à nous contacter. ASK lui a indiqué la rubrique Contact et proposé de poursuivre ici ou par téléphone.', summaryEn: 'Jules asked how to get in touch. ASK pointed to the Contact page and offered to continue here or arrange a call.',
    nextFr: 'Préciser sa demande et son canal préféré.', nextEn: 'Find out what he needs and how he prefers to talk.',
  },
  {
    name: 'Lou Dubois', initials: 'LD', channel: 'SMS', time: '09:46', color: 'pink',
    fr: 'Un souci de connexion, de facture ou autre chose ?', en: 'Is it about signing in, a bill, or something else?',
    questionFr: 'J’ai une question sur mon compte.', questionEn: 'I have a question about my account.',
    replyFr: 'Je vous aide, Lou. Il s’agit d’un souci de connexion, d’une facture ou d’une modification de vos coordonnées ? Dites-moi ce qui bloque et on regarde ça ensemble.', replyEn: 'I can help, Lou. Is it about signing in, a bill, or updating your details? Tell me what’s going wrong and we’ll work through it together.',
    summaryFr: 'Lou a une question sur son compte. ASK cherche à préciser le sujet avant de proposer une solution.', summaryEn: 'Lou has an account question. ASK is clarifying the issue before suggesting a solution.',
    nextFr: 'Identifier le problème pour proposer la bonne démarche.', nextEn: 'Identify the issue and guide Lou through the next step.',
  },
]

export function AskDashboard({ locale, preview = false, stage = 'unified' }: { locale: Locale; preview?: boolean; stage?: string }) {
  const fr = locale === 'fr'
  const [selected, setSelected] = useState(0)
  const [query, setQuery] = useState('')
  const [inspector, setInspector] = useState<'contact' | 'summary'>('contact')
  const [resolved, setResolved] = useState<number[]>([])
  const [draft, setDraft] = useState('')
  const [note, setNote] = useState(false)
  const [messages, setMessages] = useState<{ person: number; text: string; note: boolean }[]>([])
  const messageList = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (messages.length && messageList.current) messageList.current.scrollTop = messageList.current.scrollHeight
  }, [messages])
  const person = people[selected]
  const done = resolved.includes(selected)
  const t = (f: string, e: string) => fr ? f : e
  const send = (event: FormEvent) => {
    event.preventDefault()
    if (!draft.trim()) return
    setMessages(current => [...current, { person: selected, text: draft.trim(), note }])
    setDraft('')
  }
  return <div className={`ask-dashboard-shell${preview ? ' is-preview' : ''}`} inert={preview || undefined} aria-hidden={preview || undefined}>
    <div className="ask-dashboard" data-demo-stage={stage} data-inspector={inspector}>
      <aside className="db-sidebar">
        <div className="db-workspace"><b>Ask!</b><strong>MyCompany</strong><ChevronDown /></div>
        <label className="db-search"><Search /><input value={query} onChange={event => setQuery(event.target.value)} placeholder={t('Rechercher…', 'Search…')} aria-label={t('Rechercher une conversation de démonstration', 'Search demo conversations')} /><PenLine /></label>
        <div className="db-navigation"><div><Inbox />My Inbox</div><div className="db-nav-heading"><MessageCircle />{t('Conversations', 'Conversations')}<ChevronUp /></div><div className="db-nav-children"><span className="is-active">{t('Toutes les conversations', 'All conversations')}</span><span>Mentions</span><span>{t('Conversations assignées', 'Assigned conversations')}</span><span>{t('Sans suivi', 'Unattended')}</span></div><div className="db-nav-heading db-muted"><Users />{t('Équipes', 'Teams')}</div><div className="db-nav-children"><span>ask i.t. of a.i. teams</span></div><div className="db-nav-heading db-muted"><Inbox />{t('Canaux', 'Channels')}</div><div className="db-nav-children db-channel-list"><span><Send />Ask_MyCompany_bot</span><span><MessageSquare />MyCompany</span><span><MessageSquare />MyCompany</span><span><Monitor />MyCompany {t('site vitrine', 'website')}</span><span><Phone />voice</span><span><MessageCircle />Whatsapp</span></div></div>
        <div className="db-profile"><span className="db-profile-mark">a<span /></span><div><strong>Ask Innovation</strong><small>demo@exemple.fr</small></div><ChevronDown /></div>
      </aside>
      <section className="db-conversations" aria-label={t('Conversations de démonstration', 'Demo conversations')}>
        <header><strong>Conversations</strong><span className="db-open">{t('Ouvert', 'Open')}</span><span className="db-tools" aria-hidden="true"><ArrowDownUp /><PanelLeftClose /></span></header>
        <div className="db-list-tabs"><span>{t('Les miens', 'Mine')} <b>3</b></span><span>{t('Non assigné', 'Unassigned')} <b>3</b></span><span className="is-active">{t('Tous', 'All')} <b>6</b></span></div>
        <div className="db-contacts">{people.map((item, index) => item.name.toLocaleLowerCase().includes(query.toLocaleLowerCase()) && <button className={`db-contact${selected === index ? ' is-selected' : ''}`} key={item.name} aria-pressed={selected === index} onClick={() => { setSelected(index); setDraft('') }}><span className={`db-avatar ${item.color}`}>{item.initials}</span><span className="db-contact-text"><small>{item.channel === 'voice' ? <Phone /> : <MessageSquare />}{item.channel}</small><strong>{item.name}</strong><span>{fr ? item.fr : item.en}</span></span><span className="db-contact-meta"><small>{item.time}</small>{resolved.includes(index) ? <Check size={14} /> : <b>{index === 0 ? 3 : 1}</b>}</span></button>)}{!people.some(item => item.name.toLocaleLowerCase().includes(query.toLocaleLowerCase())) && <p className="db-empty">{t('Aucune conversation trouvée.', 'No conversations found.')}</p>}</div>
      </section>
      <section className="db-chat" aria-label={t('Aperçu de conversation', 'Conversation preview')}>
        <header className="db-chat-head"><span className={`db-avatar ${person.color}`}>{person.initials}</span><span><strong>{person.name}</strong><small>#{373 + selected} · <MessageSquare /> {person.channel}</small></span><button className={`db-resolve${done ? ' is-resolved' : ''}`} onClick={() => setResolved(current => done ? current.filter(id => id !== selected) : [...current, selected])}>{done ? <Check /> : null}{done ? t('Résolu', 'Resolved') : t('Résoudre', 'Resolve')}<ChevronDown /></button><EllipsisVertical className="db-kebab" aria-hidden="true" /></header>
        <div className="db-messages" ref={messageList} key={selected}>
          <span className="db-date">{t('Aujourd’hui', 'Today')} · {t('Démonstration', 'Demo')}</span>
          <div className="db-message db-outgoing db-intro"><p>{selected === 0 ? t('Je peux déverrouiller la prise à distance pour vous. La recharge est bien terminée ? Ne forcez pas le câble.', 'I can unlock the connector remotely for you. Has charging stopped? Please don’t force the cable.') : t('Bonjour, je suis ASK, l’assistant IA de MyCompany. Dites-moi ce dont vous avez besoin, on regarde ça ensemble.', 'Hi, I’m ASK, MyCompany’s AI assistant. Tell me what you need and we’ll take it from there.')}</p>{selected === 0 && <p>{t('Confirmez-moi que je peux lancer le déverrouillage et je m’en occupe.', 'Confirm that you’d like me to unlock it, and I’ll take care of it.')}</p>}<small>{selected === 0 ? '14:09' : person.time} <CheckCheck /></small><span className="db-bot"><Headset /></span></div>
          <div className="db-message db-incoming"><p>{fr ? person.questionFr : person.questionEn}</p><small>{person.time}</small></div>
          <div className="db-message db-outgoing db-reply"><p>{fr ? person.replyFr : person.replyEn}</p><small>{person.time} <CheckCheck /></small><span className="db-bot"><Headset /></span></div>
          {(stage === 'handoff' || messages.some(item => item.person === selected)) && <span className="db-handoff"><Headset />{t('Alex a rejoint la conversation', 'Alex joined the conversation')}</span>}
          {messages.filter(item => item.person === selected).map((item, index) => <div className={`db-message ${item.note ? 'db-note' : 'db-outgoing'}`} key={index}><p>{item.text}</p><small>{item.note ? t('Note privée', 'Private note') : t('Vous · Démo', 'You · Demo')} <CheckCheck /></small></div>)}
          {done && <span className="db-handoff" role="status"><Check />{t('Conversation marquée comme résolue', 'Conversation marked as resolved')}</span>}
        </div>
        <form className="db-composer" onSubmit={send}><div className="db-composer-tabs"><button type="button" aria-pressed={!note} onClick={() => setNote(false)}>{t('Répondre', 'Reply')}</button><button type="button" aria-pressed={note} onClick={() => setNote(true)}>{t('Note privée', 'Private note')}</button><Sparkles aria-hidden="true" /></div><textarea aria-label={t('Rédiger un message de démonstration', 'Write a demo message')} placeholder={t('Écrivez un message pour essayer… Rien ne sera envoyé.', 'Write a message to try it… Nothing will be sent.')} value={draft} onChange={event => setDraft(event.target.value)} /><div className="db-composer-bottom"><span aria-hidden="true"><Smile /><Paperclip /><Mic /><PenLine /><Video /></span><button disabled={!draft.trim()} type="submit">{t('Envoyer', 'Send')}<Send /></button></div></form>
      </section>
      <aside className="db-inspector"><header><button type="button" aria-pressed={inspector === 'contact'} onClick={() => setInspector('contact')}>Contact</button><button type="button" aria-pressed={inspector === 'summary'} onClick={() => setInspector('summary')}>{t('Résumé', 'Summary')}</button><Info aria-hidden="true" /></header>{inspector === 'contact' ? <div className="db-inspector-content"><span className={`db-avatar db-avatar-large ${person.color}`}>{person.initials}</span><h3>{person.name}<ArrowUpRight /></h3><div className="db-contact-details"><span><Mail />{person.name.split(' ')[0].toLowerCase()}@exemple.fr</span><span><Phone />{t('Non disponible', 'Not available')}</span><span><Building2 />{t('Non disponible', 'Not available')}</span></div><div className="db-contact-actions" aria-hidden="true"><MessageCircle /><PenLine /><Tag /></div><div className="db-panel"><h4>{t('Actions de conversation', 'Conversation actions')}<ChevronUp /></h4><div><label>{t('Agent assigné', 'Assigned agent')}<select defaultValue="Alex L."><option>Alex L.</option><option>{t('Aucun', 'None')}</option></select></label><label>{t('Équipe assignée', 'Assigned team')}<select defaultValue="Support"><option>Support</option><option>{t('Aucune', 'None')}</option></select></label><label>{t('Priorité', 'Priority')}<select defaultValue="normal"><option value="normal">{t('Normale', 'Normal')}</option><option value="high">{t('Haute', 'High')}</option></select></label><span>{t('Étiquettes de conversation', 'Conversation labels')}</span><span className="db-tag"><Tag />{selected === 0 ? t('Recharge · Assistance', 'Charging · Support') : person.channel}</span></div></div><div className="db-macros">Macros<ChevronDown /></div></div> : <div className="db-summary"><FileText /><h3>{t('Le contexte, en un regard.', 'The context, at a glance.')}</h3><p>{fr ? person.summaryFr : person.summaryEn}</p><dl><dt>{t('Canal', 'Channel')}</dt><dd>{person.channel}</dd><dt>{t('Prise en charge', 'Handled by')}</dt><dd>{selected === 2 || stage === 'handoff' || messages.some(item => item.person === selected) ? 'ASK → Alex L.' : 'ASK'}</dd><dt>{t('Prochaine étape', 'Next step')}</dt><dd>{fr ? person.nextFr : person.nextEn}</dd></dl><small>{t('Résumé illustratif · Données fictives', 'Illustrative summary · Sample data')}</small></div>}</aside>
    </div>
  </div>
}
