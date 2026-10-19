'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Headset, MessageCircle, PhoneCall, Sparkles } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { useAskMotion } from './redesign-motion'

const scenes = {
  fr: [
    { label: 'Le contact', title: 'Une question arrive.', body: 'Un appel ou un message arrive sur l’un de vos canaux activés.', customer: 'Bonjour, êtes-vous ouverts samedi ?', answer: 'Nouvelle demande reçue', note: 'WhatsApp · 09:41' },
    { label: 'La réponse', title: 'ASK répond avec vos informations.', body: 'L’assistant répond à la question et propose la prochaine étape.', customer: 'Bonjour, êtes-vous ouverts samedi ?', answer: 'Oui, nous sommes ouverts samedi de 10 h à 18 h. Souhaitez-vous prendre rendez-vous ? Quelle heure vous conviendrait ?', note: 'Réponse de l’assistant · Exemple' },
    { label: 'Le relais', title: 'Votre équipe prend la suite.', body: 'Pour une demande particulière, une personne retrouve le fil et le contexte disponible.', customer: 'Ce serait pour un groupe de six personnes.', answer: 'Bien sûr. Je demande à Alex d’organiser votre venue à six et lui transmets notre échange. Vous n’aurez pas à tout répéter.', note: 'Relais humain · Exemple' },
  ],
  en: [
    { label: 'First contact', title: 'A question comes in.', body: 'A call or message reaches one of your enabled channels.', customer: 'Hi, are you open on Saturday?', answer: 'New request received', note: 'WhatsApp · 09:41' },
    { label: 'The answer', title: 'ASK responds from your content.', body: 'The assistant answers the question and offers the next step.', customer: 'Hi, are you open on Saturday?', answer: 'Yes, we’re open Saturday from 10 am to 6 pm. Shall I book you an appointment? What time works for you?', note: 'Assistant response · Example' },
    { label: 'The handoff', title: 'Your team takes over.', body: 'For a specific request, a person can pick up the conversation with available context.', customer: 'It would be for a group of six people.', answer: 'Of course. I’ll ask Alex to arrange your group booking and share our conversation, so you won’t need to repeat anything.', note: 'Human handoff · Example' },
  ],
} as const

export function RedesignFlow({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0)
  const root = useRef<HTMLElement>(null)
  const geometry = useRef({ top: 0, distance: 1, pinned: false })
  const { reduced } = useAskMotion()
  const fr = locale === 'fr'
  const scene = scenes[locale][active]

  useEffect(() => {
    const element = root.current
    if (!element) return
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
      const bounds = element.getBoundingClientRect()
      geometry.current = {
        top: bounds.top + window.scrollY,
        distance: Math.max(1, bounds.height - sticky.offsetHeight),
        pinned: getComputedStyle(sticky).position === 'sticky',
      }
      schedule()
    }
    const queueMeasure = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure) }
    const observer = new ResizeObserver(queueMeasure)
    observer.observe(element)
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

  return <section ref={root} className="ask-flow" id="how-it-works" data-step={active} aria-label={fr ? 'De la première question au relais humain' : 'From first question to human handoff'}><div className="ask-flow-sticky">
    <div className="ask-flow-intro"><h2>{fr ? <>Un accueil qui sait<br /><i>passer la main.</i></> : <>A welcome that knows<br /><i>when to hand over.</i></>}</h2><p>{fr ? 'Une conversation peut commencer avec l’IA et continuer avec votre équipe. Explorez les trois temps du parcours.' : 'A conversation can start with AI and continue with your team. Explore the three moments of the journey.'}</p></div>
    <div className="ask-flow-stage">
      <div className="ask-flow-tabs" role="tablist" aria-label={fr ? 'Étapes du parcours' : 'Journey steps'}>{scenes[locale].map((item, index) => <button key={item.label} id={`ask-flow-tab-${index}`} type="button" role="tab" aria-controls="ask-flow-panel" aria-selected={active === index} tabIndex={active === index ? 0 : -1} onClick={() => select(index)} onKeyDown={(event) => {
        const next = event.key === 'ArrowRight' ? (index + 1) % 3 : event.key === 'ArrowLeft' ? (index + 2) % 3 : event.key === 'Home' ? 0 : event.key === 'End' ? 2 : -1
        if (next < 0) return
        event.preventDefault()
        select(next)
        document.getElementById(`ask-flow-tab-${next}`)?.focus({ preventScroll: true })
      }}><span>0{index + 1}</span>{item.label}<ArrowUpRight size={18} aria-hidden="true" /></button>)}</div>
      <div className="ask-flow-copy" id="ask-flow-panel" role="tabpanel" aria-labelledby={`ask-flow-tab-${active}`} tabIndex={0}><span className="ask-flow-index">0{active + 1} / 03</span><div key={active} className="ask-flow-copy-inner"><h3>{scene.title}</h3><p>{scene.body}</p></div></div>
      <div className="ask-flow-device" aria-label={fr ? 'Exemple illustratif de conversation' : 'Illustrative conversation example'}><div className="ask-flow-device-head"><span><span className="ask-flow-live" />{fr ? 'Conversation en cours' : 'Current conversation'}</span><MessageCircle size={20} aria-hidden="true" /></div><div className="ask-flow-person"><span>NL</span><div><strong>Nora L.</strong><small>WhatsApp · {fr ? 'Exemple' : 'Example'}</small></div><span>09:41</span></div><div className="ask-flow-conversation" key={`${locale}-${active}`}><p className="ask-flow-bubble ask-flow-customer">{scene.customer}</p><p className="ask-flow-bubble ask-flow-answer"><span>{active === 2 ? <Headset size={15} /> : active === 0 ? <PhoneCall size={15} /> : <Sparkles size={15} />} ASK</span>{scene.answer}</p></div><div className="ask-flow-device-foot"><span>{scene.note}</span><ArrowUpRight size={14} aria-hidden="true" /></div></div>
    </div>
    <div className="ask-flow-progress"><span className="ask-flow-scroll-label"><ArrowDown size={15} aria-hidden="true" />{fr ? 'Faites défiler pour suivre la conversation' : 'Scroll to follow the conversation'}</span><div aria-hidden="true"><span /></div><span>0{active + 1}<span className="ask-flow-progress-total"> / 03</span></span></div>
  </div></section>
}
