'use client'

import { useHomepageText } from './homepage-copy-provider'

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
  const t = useHomepageText(locale)
  const fr = locale === 'fr'
  const { running } = useAskMotion()
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [manual, setManual] = useState(false)
  const [focused, setFocused] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const labels = [t('heroScene_the_message'), t('heroScene_the_ai_response'), t('heroScene_human_handoff'), t('heroScene_one_workspace')]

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
      <div className="ask-scene-float ask-scene-incoming"><span><MessageCircle size={16} /> WhatsApp <small>09:41</small></span><strong>{t('heroScene_hi_my_charging_cable_is_stuck')}</strong><span className="ask-scene-float-foot">{t('heroScene_a_new_message')}<ArrowUpRight size={15} /></span></div>
      <div className="ask-scene-float ask-scene-answer"><span><Sparkles size={16} /> {t('heroScene_ask_responds')}</span><strong>{t('heroScene_has_charging_stopped_confirm_and_ill')}</strong><div className="ask-scene-answer-source"><Check size={12} />{t('heroScene_action_after_your_confirmation')}</div></div>
      <div className="ask-scene-float ask-scene-human"><span><Headset size={16} /> {t('heroScene_human_handoff_2')}</span><strong>{t('heroScene_camille_i_have_the_context_ill')}</strong><div className="ask-scene-human-person"><i>AL</i><span>Alex L.<small>{t('heroScene_your_team')}</small></span><Check size={16} /></div></div>
      <div className="ask-scene-unified-label"><Check size={15} />{t('heroScene_every_conversation_in_one_place')}</div>
    </div>
    <div className="ask-scene-controls" aria-label={t('heroScene_explore_the_animated_demonstration')}>{labels.map((label, index) => <button type="button" key={label} aria-pressed={active === index} onClick={() => { setActive(index); setManual(true) }}><span className="ask-scene-timer" /><span>{label}</span></button>)}</div>
    <div className="ask-scene-caption"><span>{t('heroScene_illustrative_interface_sample_data')}</span>{manual && <button type="button" onClick={() => { setManual(false); setFocused(false) }}>{t('heroScene_resume_playback')}</button>}</div>
  </div>
}
