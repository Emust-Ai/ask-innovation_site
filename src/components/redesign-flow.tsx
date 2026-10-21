'use client'

import { useHomepageText } from './homepage-copy-provider'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Headset, MessageCircle, PhoneCall, Sparkles } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { useAskMotion } from './redesign-motion'



export function RedesignFlow({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState(false)
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const frameContent = useRef<HTMLDivElement>(null)
  const geometry = useRef({ top: 0, distance: 1, pinned: false })
  const { reduced } = useAskMotion()
  const t = useHomepageText(locale)
  const fr = locale === 'fr'
  const scenes = [
    { label: t('journey_first_contact'), title: t('journey_a_question_comes_in'), body: t('journey_a_call_or_message_reaches_one'), customer: t('journey_hi_are_you_open_on_saturday'), answer: t('journey_new_request_received'), note: t('journey_whatsapp_0941') },
    { label: t('journey_the_answer'), title: t('journey_ask_responds_from_your_content'), body: t('journey_the_assistant_answers_the_question_and'), customer: t('journey_hi_are_you_open_on_saturday'), answer: t('journey_yes_were_open_saturday_from_10'), note: t('journey_assistant_response_example') },
    { label: t('journey_the_handoff'), title: t('journey_your_team_takes_over'), body: t('journey_for_a_specific_request_a_person'), customer: t('journey_it_would_be_for_a_group'), answer: t('journey_of_course_ill_ask_alex_to'), note: t('journey_human_handoff_example') }
  ]
  const scene = scenes[active]

  useEffect(() => {
    const element = root.current
    if (!element || !track.current || !frameContent.current) return
    let frame = 0
    let measureFrame = 0
    const update = () => {
      frame = 0
      const { top, distance, pinned } = geometry.current
      if (!pinned) return
      const progress = Math.max(0, Math.min(1, (window.scrollY - top) / distance))
      element.style.setProperty('--flow-progress', String(progress))
      setActive(Math.min(2, Math.floor(progress * 3)))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const measure = () => {
      measureFrame = 0
      const sticky = element.querySelector<HTMLElement>('.ask-flow-sticky')!
      const style = getComputedStyle(sticky)
      const viewportHeight = parseFloat(style.minHeight)
      // Reserve the tallest of the three scenes before deciding whether it fits.
      const contentHeight = frameContent.current!.offsetHeight + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
      const canPin = !reduced && contentHeight <= viewportHeight - 8
      const bounds = track.current!.getBoundingClientRect()
      geometry.current = {
        top: bounds.top + window.scrollY,
        distance: Math.max(1, viewportHeight * 1.8),
        pinned: canPin,
      }
      setPinned(geometry.current.pinned)
      schedule()
    }
    const queueMeasure = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure) }
    const observer = new ResizeObserver(queueMeasure)
    observer.observe(element)
    observer.observe(frameContent.current)
    observer.observe(document.body)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', queueMeasure)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      cancelAnimationFrame(measureFrame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', queueMeasure)
    }
  }, [reduced])

  const select = (index: number) => {
    const { top, distance, pinned } = geometry.current
    if (pinned) window.scrollTo({ top: top + distance * ((index + .35) / 3), behavior: 'instant' })
    setActive(index)
  }

  return <section ref={root} className="ask-flow" id="how-it-works" data-step={active} data-pinned={pinned} aria-label={t('journey_from_first_question_to_human_handoff')}>
    <div className="ask-flow-intro"><h2>{<>{t('journey_your_teams_knowledge')}<br /><i>{t('journey_in_every_conversation')}</i></>}</h2><p>{t('journey_your_opening_hours_services_and_guidance')}</p></div>
    <div ref={track} className="ask-flow-track"><div className="ask-flow-sticky"><div ref={frameContent} className="ask-flow-frame"><div className="ask-flow-stage">
      <div className="ask-flow-tabs" role="tablist" aria-label={t('journey_journey_steps')}>{scenes.map((item, index) => <button key={item.label} id={`ask-flow-tab-${index}`} type="button" role="tab" aria-controls="ask-flow-panel" aria-selected={active === index} tabIndex={active === index ? 0 : -1} onClick={() => select(index)} onKeyDown={(event) => {
        const next = event.key === 'ArrowRight' ? (index + 1) % 3 : event.key === 'ArrowLeft' ? (index + 2) % 3 : event.key === 'Home' ? 0 : event.key === 'End' ? 2 : -1
        if (next < 0) return
        event.preventDefault()
        select(next)
        document.getElementById(`ask-flow-tab-${next}`)?.focus({ preventScroll: true })
      }}><span>0{index + 1}</span>{item.label}<ArrowUpRight size={18} aria-hidden="true" /></button>)}</div>
      <div className="ask-flow-copy" id="ask-flow-panel" role="tabpanel" aria-labelledby={`ask-flow-tab-${active}`} tabIndex={0}><span className="ask-flow-index">0{active + 1} / 03</span><div className="ask-flow-copy-stack">{scenes.map((item, index) => <div key={item.label} className="ask-flow-copy-inner" data-active={active === index} aria-hidden={active !== index}><h3>{item.title}</h3><p>{item.body}</p></div>)}</div></div>
      <div className="ask-flow-device" aria-label={t('journey_illustrative_conversation_example')}><div className="ask-flow-device-head"><span><span className="ask-flow-live" />{t('journey_current_conversation')}</span><MessageCircle size={20} aria-hidden="true" /></div><div className="ask-flow-person"><span>NL</span><div><strong>Nora L.</strong><small>WhatsApp · {t('journey_example')}</small></div><span>09:41</span></div><div className="ask-flow-messages">{scenes.map((item, index) => <div className="ask-flow-conversation" key={item.label} data-active={active === index} aria-hidden={active !== index}><p className="ask-flow-bubble ask-flow-customer">{item.customer}</p><p className="ask-flow-bubble ask-flow-answer"><span>{index === 2 ? <Headset size={15} /> : index === 0 ? <PhoneCall size={15} /> : <Sparkles size={15} />} ASK</span>{item.answer}</p></div>)}</div><div className="ask-flow-device-foot"><span>{scene.note}</span><ArrowUpRight size={14} aria-hidden="true" /></div></div>
    </div>
    <div className="ask-flow-progress"><span className="ask-flow-scroll-label">{pinned && <ArrowDown size={15} aria-hidden="true" />}{pinned ? (t('journey_scroll_to_follow_the_conversation')) : (t('journey_choose_a_step_to_follow_the'))}</span><div aria-hidden="true"><span style={pinned ? undefined : { transform: `scaleX(${(active + 1) / 3})` }} /></div><span>0{active + 1}<span className="ask-flow-progress-total"> / 03</span></span></div>
  </div></div></div></section>
}
