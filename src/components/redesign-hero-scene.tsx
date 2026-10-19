'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Check, Headset, Instagram, MessageCircle, MessageSquareText, Monitor, PhoneCall, Send, Sparkles } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { useAskMotion } from './redesign-motion'
import { AskDashboard } from './ask-dashboard'

const stages = ['incoming', 'answer', 'handoff', 'unified'] as const
const channels = [
  { name: 'WhatsApp', icon: MessageCircle },
  { name: 'Instagram', icon: Instagram },
  { name: 'Telegram', icon: Send },
  { name: 'SMS', icon: MessageSquareText },
  { name: 'Web', icon: Monitor },
  { name: 'Calls', icon: PhoneCall },
]

export function RedesignHeroScene({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  const { running } = useAskMotion()
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [manual, setManual] = useState(false)
  const [focused, setFocused] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const labels = fr ? ['Le message', 'La réponse IA', 'Le relais humain', 'Un seul dashboard'] : ['The message', 'The AI response', 'Human handoff', 'One workspace']

  useEffect(() => {
    const element = root.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!running || !visible || focused || manual) return
    const timer = window.setInterval(() => setActive(current => (current + 1) % stages.length), 5200)
    return () => clearInterval(timer)
  }, [running, visible, focused, manual])

  return <div ref={root} className="ask-scene" data-stage={stages[active]} data-playing={running && visible && !manual && !focused} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }} onPointerMove={event => {
    if (!running || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--scene-pointer-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 2}`)
    event.currentTarget.style.setProperty('--scene-pointer-y', `${((event.clientY - bounds.top) / bounds.height - .5) * 2}`)
  }} onPointerLeave={event => {
    event.currentTarget.style.setProperty('--scene-pointer-x', '0')
    event.currentTarget.style.setProperty('--scene-pointer-y', '0')
  }}>
    <div className="ask-scene-space" aria-hidden="true">
      <div className="ask-scene-orbit ask-scene-orbit-a" /><div className="ask-scene-orbit ask-scene-orbit-b" />
      <div className="ask-scene-channels">{channels.map((channel, index) => <span key={channel.name} style={{ '--channel-index': index } as CSSProperties}><channel.icon size={18} /><b>{channel.name === 'Calls' && fr ? 'Appels' : channel.name}</b></span>)}</div>
      <div className="ask-scene-window"><AskDashboard locale={locale} preview stage={stages[active]} /></div>
      <div className="ask-scene-float ask-scene-incoming"><span><MessageCircle size={16} /> WhatsApp <small>09:41</small></span><strong>{fr ? 'Bonjour, le câble de ma borne est bloqué.' : 'Hi, my charging cable is stuck.'}</strong><span className="ask-scene-float-foot">{fr ? 'Un nouveau message' : 'A new message'}<ArrowUpRight size={15} /></span></div>
      <div className="ask-scene-float ask-scene-answer"><span><Sparkles size={16} /> {fr ? 'ASK répond' : 'ASK responds'}</span><strong>{fr ? 'La recharge est terminée ? Confirmez et je déverrouille la prise pour vous.' : 'Has charging stopped? Confirm and I’ll unlock the connector for you.'}</strong><div className="ask-scene-answer-source"><Check size={12} />{fr ? 'Action après votre confirmation' : 'Action after your confirmation'}</div></div>
      <div className="ask-scene-float ask-scene-human"><span><Headset size={16} /> {fr ? 'Relais humain' : 'Human handoff'}</span><strong>{fr ? 'Camille, j’ai le contexte. Je prends le relais.' : 'Camille, I have the context. I’ll take it from here.'}</strong><div className="ask-scene-human-person"><i>AL</i><span>Alex L.<small>{fr ? 'Votre équipe' : 'Your team'}</small></span><Check size={16} /></div></div>
      <div className="ask-scene-unified-label"><Check size={15} />{fr ? 'Tous vos échanges. Au même endroit.' : 'Every conversation. In one place.'}</div>
    </div>
    <div className="ask-scene-controls" aria-label={fr ? 'Explorer la démonstration animée' : 'Explore the animated demonstration'}>{labels.map((label, index) => <button type="button" key={label} aria-pressed={active === index} onClick={() => { setActive(index); setManual(true) }}><span className="ask-scene-timer" /><span>{label}</span></button>)}</div>
    <div className="ask-scene-caption"><span>{fr ? 'Votre interface ASK · Données fictives' : 'Illustrative interface · Sample data'}</span>{manual && <button type="button" onClick={() => { setManual(false); setFocused(false) }}>{fr ? 'Reprendre la lecture' : 'Resume playback'}</button>}</div>
  </div>
}
