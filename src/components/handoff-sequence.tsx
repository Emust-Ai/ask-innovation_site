'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageSquare, Sparkles, Users, ArrowDown } from 'lucide-react'
import type { Locale } from '@/lib/i18n'

export function HandoffSequence({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  const section = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)
  // CSS applies the same viewport and motion fallbacks before hydration.
  const [sticky, setSticky] = useState(true)
  const steps = fr ? [
    { title: 'Le client vous contacte', subtitle: 'Un appel ou un message', detail: 'Tout commence par une question. Un appel, un message WhatsApp ou une conversation sur votre site.', icon: MessageSquare },
    { title: 'L’IA traite le courant', subtitle: 'À partir de vos informations', detail: 'L’assistant répond aux questions prévues avec vos informations métier. Vous définissez son périmètre.', icon: Sparkles },
    { title: 'Votre équipe peut reprendre', subtitle: 'Avec le contexte disponible', detail: 'Quand il faut une personne, votre équipe retrouve l’échange et l’historique disponible pour prendre le relais.', icon: Users },
  ] : [
    { title: 'A customer reaches out', subtitle: 'A call or a message', detail: 'It starts with a question: a call, a WhatsApp message, or a conversation on your website.', icon: MessageSquare },
    { title: 'AI handles common questions', subtitle: 'Using your business information', detail: 'The assistant answers supported questions using your business information. You define its scope.', icon: Sparkles },
    { title: 'Your team can take over', subtitle: 'With the available context', detail: 'When a person is needed, your team can pick up the conversation with the available history.', icon: Users },
  ]
  useEffect(() => {
    const element = section.current
    if (!element) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const short = matchMedia('(max-height: 600px), (max-width: 360px) and (max-height: 740px)')
    let frame = 0
    const update = () => {
      frame = 0
      if (reduced.matches || short.matches) return
      const rect = element.getBoundingClientRect()
      const range = Math.max(1, element.offsetHeight - window.innerHeight)
      const progress = Math.max(0, Math.min(1, -rect.top / range))
      element.style.setProperty('--handoff-progress', String(progress))
      const percent = Math.round(progress * 100)
      progressRef.current?.setAttribute('aria-valuenow', String(percent))
      if (percentRef.current) percentRef.current.textContent = `${percent}%`
      setActive(previous => { const next = Math.min(2, Math.floor(progress * 3)); return previous === next ? previous : next })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const preferences = () => { setSticky(!reduced.matches && !short.matches); schedule() }
    preferences()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', preferences)
    reduced.addEventListener('change', preferences)
    short.addEventListener('change', preferences)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', preferences); reduced.removeEventListener('change', preferences); short.removeEventListener('change', preferences) }
  }, [])
  const choose = (index: number) => {
    const element = section.current
    if (sticky && element) {
      const top = element.getBoundingClientRect().top + window.scrollY
      const range = Math.max(0, element.offsetHeight - window.innerHeight)
      window.scrollTo({ top: top + range * (index + .15) / 3, behavior: 'smooth' })
    } else setActive(index)
  }
  const Icon = steps[active].icon
  return <section ref={section} id="signal-team" className="signal-human signal-content handoff-sequence" data-sticky={sticky} data-step={active + 1} data-signal-chapter="4" data-drawing-section="team" aria-labelledby="signal-human-title">
    <div className="handoff-stage">
      <div className="signal-section-label"><span>04 / {fr ? 'L’HUMAIN' : 'THE HUMAN SIDE'}</span><span>{fr ? 'VOTRE ÉQUIPE GARDE LA MAIN.' : 'YOUR TEAM STAYS IN CONTROL.'}</span></div>
      <div className="handoff-heading"><h2 id="signal-human-title">{fr ? <>L’IA commence.<br /><em>Vous décidez.</em></> : <>AI starts.<br /><em>You decide.</em></>}</h2><p>{fr ? 'Du premier contact au relais humain. Faites défiler pour suivre l’échange.' : 'From first contact to a human handoff. Scroll to follow the conversation.'}</p></div>
      <div className="handoff-card" aria-live="polite" aria-atomic="true"><div key={active} className="handoff-card-scene"><span className="handoff-step-icon"><Icon size={30} strokeWidth={1.5} aria-hidden="true" /></span><div><small>0{active + 1} / 03</small><h3>{steps[active].title}</h3><p>{steps[active].detail}</p></div></div></div>
      <ol className="signal-handoff">{steps.map((step, index) => <li key={step.title} data-current={active === index} data-complete={active > index}><button type="button" className="handoff-step-button" aria-current={active === index ? 'step' : undefined} onClick={() => choose(index)}><span className={`signal-handoff-node ${active === index ? 'signal-handoff-human' : ''}`}>0{index + 1}</span><strong>{step.title}</strong><small>{step.subtitle}</small></button></li>)}</ol>
      <div className="handoff-scroll-hint"><span>{fr ? 'DÉFILEZ POUR CONTINUER' : 'SCROLL TO CONTINUE'}</span><ArrowDown size={14} aria-hidden="true" /><div ref={progressRef} className="handoff-progress-track" role="progressbar" aria-label={fr ? 'Progression du défilement de l’échange' : 'Conversation scroll progress'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}><i /></div><span ref={percentRef} className="handoff-progress-percent" aria-hidden="true">0%</span></div>
    </div>
  </section>
}
