'use client'

import { useHomepageText } from './homepage-copy-provider'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowDownUp, ArrowUpRight, Building2, Check, CheckCheck, ChevronDown, ChevronUp, EllipsisVertical, FileText, Headset, Inbox, Info, Mail, MessageCircle, MessageSquare, Mic, Monitor, PanelLeftClose, Paperclip, PenLine, Phone, Search, Send, Smile, Sparkles, Tag, Users, Video } from 'lucide-react'
import type { Locale } from '@/lib/i18n'



export function AskDashboard({ locale, preview = false, stage = 'unified' }: { locale: Locale; preview?: boolean; stage?: string }) {
  const t = useHomepageText(locale)
  const fr = locale === 'fr'
  const people = [
    { name: t('dashboard_camille_laurent'), initials: 'CL', channel: 'MyCompany', time: '14:10', color: 'peach', preview: t('dashboard_its_unlocked_camille_does_the_cable'), question: t('dashboard_yes_charging_has_stopped_please_unlock'), reply: t('dashboard_its_unlocked_camille_you_can_gently'), summary: t('dashboard_camille_confirmed_charging_had_stopped_and'), next: t('dashboard_check_that_camille_can_remove_the') },
    { name: t('dashboard_noah_martin'), initials: 'NM', channel: 'WhatsApp', time: '13:52', color: 'mint', preview: t('dashboard_what_time_works_for_you_on'), question: t('dashboard_hi_are_you_open_on_saturday'), reply: t('dashboard_yes_noah_were_open_saturday_from'), summary: t('dashboard_noah_wants_to_visit_on_saturday'), next: t('dashboard_ask_for_his_preferred_time_and') },
    { name: t('dashboard_lina_moreau'), initials: 'LM', channel: 'voice', time: '12:34', color: 'pink', preview: t('dashboard_alex_is_taking_over_with_your'), question: t('dashboard_i_would_like_to_speak_with'), reply: t('dashboard_of_course_lina_ill_connect_you'), summary: t('dashboard_lina_wants_to_speak_to_a'), next: t('dashboard_confirm_whether_lina_prefers_to_hold') },
    { name: t('dashboard_alex_bernard'), initials: 'AB', channel: 'Telegram', time: '11:48', color: 'blue', preview: t('dashboard_which_area_are_you_looking_in'), question: t('dashboard_can_you_help_me_find_a'), reply: t('dashboard_of_course_which_town_or_nearby'), summary: t('dashboard_alex_is_looking_for_a_charger'), next: t('dashboard_find_a_charger_that_matches_his') },
    { name: t('dashboard_jules_petit'), initials: 'JP', channel: 'Instagram', time: '10:21', color: 'violet', preview: t('dashboard_would_you_prefer_a_call_or'), question: t('dashboard_where_can_i_find_your_contact'), reply: t('dashboard_our_details_are_on_the_contact'), summary: t('dashboard_jules_asked_how_to_get_in'), next: t('dashboard_find_out_what_he_needs_and') },
    { name: t('dashboard_lou_dubois'), initials: 'LD', channel: 'SMS', time: '09:46', color: 'pink', preview: t('dashboard_is_it_about_signing_in_a'), question: t('dashboard_i_have_a_question_about_my'), reply: t('dashboard_i_can_help_lou_is_it'), summary: t('dashboard_lou_has_an_account_question_ask'), next: t('dashboard_identify_the_issue_and_guide_lou') }
  ]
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
  const send = (event: FormEvent) => {
    event.preventDefault()
    if (!draft.trim()) return
    setMessages(current => [...current, { person: selected, text: draft.trim(), note }])
    setDraft('')
  }
  return <div className={`ask-dashboard-shell${preview ? ' is-preview' : ''}`} inert={preview || undefined} aria-hidden={preview || undefined}>
    <div className="ask-dashboard" data-demo-stage={stage} data-inspector={inspector}>
      {!preview && <label className="db-mobile-picker">{t('dashboard_conversation')}<select value={selected} onChange={event => { setSelected(Number(event.target.value)); setDraft('') }}>{people.map((item, index) => <option key={item.name} value={index}>{item.name} · {item.channel === 'voice' ? t('dashboard_calls') : item.channel}</option>)}</select></label>}
      <aside className="db-sidebar">
        <div className="db-workspace"><b>Ask!</b><strong>MyCompany</strong><ChevronDown /></div>
        <label className="db-search"><Search /><input value={query} onChange={event => setQuery(event.target.value)} placeholder={t('dashboard_search')} aria-label={t('dashboard_search_demo_conversations')} /><PenLine /></label>
        <div className="db-navigation"><div><Inbox />My Inbox</div><div className="db-nav-heading"><MessageCircle />{t('dashboard_conversations')}<ChevronUp /></div><div className="db-nav-children"><span className="is-active">{t('dashboard_all_conversations')}</span><span>Mentions</span><span>{t('dashboard_assigned_conversations')}</span><span>{t('dashboard_unattended')}</span></div><div className="db-nav-heading db-muted"><Users />{t('dashboard_teams')}</div><div className="db-nav-children"><span>ask i.t. of a.i. teams</span></div><div className="db-nav-heading db-muted"><Inbox />{t('dashboard_channels')}</div><div className="db-nav-children db-channel-list"><span><Send />Ask_MyCompany_bot</span><span><MessageSquare />MyCompany</span><span><MessageSquare />MyCompany</span><span><Monitor />MyCompany {t('dashboard_website')}</span><span><Phone />voice</span><span><MessageCircle />Whatsapp</span></div></div>
        <div className="db-profile"><span className="db-profile-mark">a<span /></span><div><strong>Ask Innovation</strong><small>demo@exemple.fr</small></div><ChevronDown /></div>
      </aside>
      <section className="db-conversations" aria-label={t('dashboard_demo_conversations')}>
        <header><strong>Conversations</strong><span className="db-open">{t('dashboard_open')}</span><span className="db-tools" aria-hidden="true"><ArrowDownUp /><PanelLeftClose /></span></header>
        <div className="db-list-tabs"><span>{t('dashboard_mine')} <b>3</b></span><span>{t('dashboard_unassigned')} <b>3</b></span><span className="is-active">{t('dashboard_all')} <b>6</b></span></div>
        <div className="db-contacts">{people.map((item, index) => item.name.toLocaleLowerCase().includes(query.toLocaleLowerCase()) && <button className={`db-contact${selected === index ? ' is-selected' : ''}`} key={item.name} aria-pressed={selected === index} onClick={() => { setSelected(index); setDraft('') }}><span className={`db-avatar ${item.color}`}>{item.initials}</span><span className="db-contact-text"><small>{item.channel === 'voice' ? <Phone /> : <MessageSquare />}{item.channel}</small><strong>{item.name}</strong><span>{item.preview}</span></span><span className="db-contact-meta"><small>{item.time}</small>{resolved.includes(index) ? <Check size={14} /> : <b>{index === 0 ? 3 : 1}</b>}</span></button>)}{!people.some(item => item.name.toLocaleLowerCase().includes(query.toLocaleLowerCase())) && <p className="db-empty">{t('dashboard_no_conversations_found')}</p>}</div>
      </section>
      <section className="db-chat" aria-label={t('dashboard_conversation_preview')}>
        <header className="db-chat-head"><span className={`db-avatar ${person.color}`}>{person.initials}</span><span><strong>{person.name}</strong><small>#{373 + selected} · <MessageSquare /> {person.channel}</small></span><button className={`db-resolve${done ? ' is-resolved' : ''}`} onClick={() => setResolved(current => done ? current.filter(id => id !== selected) : [...current, selected])}>{done ? <Check /> : null}{done ? t('dashboard_resolved') : t('dashboard_resolve')}<ChevronDown /></button><EllipsisVertical className="db-kebab" aria-hidden="true" /></header>
        <div className="db-messages" ref={messageList} key={selected}>
          <span className="db-date">{t('dashboard_today')} · {t('dashboard_demo')}</span>
          <div className="db-message db-outgoing db-intro"><p>{selected === 0 ? t('dashboard_i_can_unlock_the_connector_remotely') : t('dashboard_hi_im_ask_mycompanys_ai_assistant')}</p>{selected === 0 && <p>{t('dashboard_confirm_that_youd_like_me_to')}</p>}<small>{selected === 0 ? '14:09' : person.time} <CheckCheck /></small><span className="db-bot"><Headset /></span></div>
          <div className="db-message db-incoming"><p>{person.question}</p><small>{person.time}</small></div>
          <div className="db-message db-outgoing db-reply"><p>{person.reply}</p><small>{person.time} <CheckCheck /></small><span className="db-bot"><Headset /></span></div>
          {(stage === 'handoff' || messages.some(item => item.person === selected)) && <span className="db-handoff"><Headset />{t('dashboard_alex_joined_the_conversation')}</span>}
          {messages.filter(item => item.person === selected).map((item, index) => <div className={`db-message ${item.note ? 'db-note' : 'db-outgoing'}`} key={index}><p>{item.text}</p><small>{item.note ? t('dashboard_private_note') : t('dashboard_you_demo')} <CheckCheck /></small></div>)}
          {done && <span className="db-handoff" role="status"><Check />{t('dashboard_conversation_marked_as_resolved')}</span>}
        </div>
        <form className="db-composer" onSubmit={send}><div className="db-composer-tabs"><button type="button" aria-pressed={!note} onClick={() => setNote(false)}>{t('dashboard_reply')}</button><button type="button" aria-pressed={note} onClick={() => setNote(true)}>{t('dashboard_private_note')}</button><Sparkles aria-hidden="true" /></div><textarea aria-label={t('dashboard_write_a_demo_message')} placeholder={t('dashboard_write_a_message_to_try_it')} value={draft} onChange={event => setDraft(event.target.value)} /><div className="db-composer-bottom"><span aria-hidden="true"><Smile /><Paperclip /><Mic /><PenLine /><Video /></span><button disabled={!draft.trim()} type="submit">{t('dashboard_send')}<Send /></button></div></form>
      </section>
      <aside className="db-inspector"><header><button type="button" aria-pressed={inspector === 'contact'} onClick={() => setInspector('contact')}>Contact</button><button type="button" aria-pressed={inspector === 'summary'} onClick={() => setInspector('summary')}>{t('dashboard_summary')}</button><Info aria-hidden="true" /></header>{inspector === 'contact' ? <div className="db-inspector-content"><span className={`db-avatar db-avatar-large ${person.color}`}>{person.initials}</span><h3>{person.name}<ArrowUpRight /></h3><div className="db-contact-details"><span><Mail />{person.name.split(' ')[0].toLowerCase()}@exemple.fr</span><span><Phone />{t('dashboard_not_available')}</span><span><Building2 />{t('dashboard_not_available')}</span></div><div className="db-contact-actions" aria-hidden="true"><MessageCircle /><PenLine /><Tag /></div><div className="db-panel"><h4>{t('dashboard_conversation_actions')}<ChevronUp /></h4><div><label>{t('dashboard_assigned_agent')}<select defaultValue="Alex L."><option>Alex L.</option><option>{t('dashboard_none')}</option></select></label><label>{t('dashboard_assigned_team')}<select defaultValue="Support"><option>Support</option><option>{t('dashboard_none_2')}</option></select></label><label>{t('dashboard_priority')}<select defaultValue="normal"><option value="normal">{t('dashboard_normal')}</option><option value="high">{t('dashboard_high')}</option></select></label><span>{t('dashboard_conversation_labels')}</span><span className="db-tag"><Tag />{selected === 0 ? t('dashboard_charging_support') : person.channel}</span></div></div><div className="db-macros">Macros<ChevronDown /></div></div> : <div className="db-summary"><FileText /><h3>{t('dashboard_the_context_at_a_glance')}</h3><p>{person.summary}</p><dl><dt>{t('dashboard_channel')}</dt><dd>{person.channel}</dd><dt>{t('dashboard_handled_by')}</dt><dd>{selected === 2 || stage === 'handoff' || messages.some(item => item.person === selected) ? 'ASK → Alex L.' : 'ASK'}</dd><dt>{t('dashboard_next_step')}</dt><dd>{person.next}</dd></dl><small>{t('dashboard_illustrative_summary_sample_data')}</small></div>}</aside>
    </div>
  </div>
}
