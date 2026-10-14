'use client'

import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, Check, FileText, MessageCircleMore, PhoneCall, UserRound } from 'lucide-react'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'
import styles from './scroll-story.module.css'

export function ScrollStory({ locale }: { locale: Locale }) {
  const root = useRef<HTMLElement>(null)
  const fr = locale === 'fr'
  const chapters = fr ? [
    ['Un premier contact.', 'Par téléphone ou par message.', 'Un client cherche un horaire, un renseignement ou le bon interlocuteur. La demande arrive sur l’un de vos canaux activés.'],
    ['Une réponse guidée.', 'Vos contenus comme référence.', 'L’assistant IA s’appuie sur les informations que vous fournissez pour orienter la demande : services, modalités d’accueil ou réponses pratiques.'],
    ['À votre équipe.', 'Quand la demande mérite un autre regard.', 'Une situation particulière ou une question hors périmètre ? Une personne peut reprendre avec le contexte disponible de l’échange.'],
  ] : [
    ['The first contact.', 'By phone or message.', 'A customer needs your hours, a service detail, or the right contact. Their request arrives on one of your enabled channels.'],
    ['A guided answer.', 'Your content as the reference.', 'The AI assistant draws on the information you provide to guide the request: services, access details, or practical answers.'],
    ['Over to your team.', 'When a request needs a closer look.', 'An unusual situation or a question outside the agreed scope? A person can take over with the available conversation context.'],
  ]

  useEffect(() => {
    const element = root.current
    if (!element) return
    const preference = window.matchMedia('(min-width: 901px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let departureTimer: ReturnType<typeof setTimeout> | undefined
    const panels = [...element.querySelectorAll<HTMLElement>(`.${styles.panel}`)]
    const animations = new Set<Animation>()
    const clearTransition = () => {
      if (departureTimer) clearTimeout(departureTimer)
      animations.forEach(animation => animation.cancel())
      animations.clear()
      panels.forEach(card => card.removeAttribute('data-departing'))
    }
    const pushPanel = (previous: number, next: number) => {
      clearTransition()
      const outgoing = panels[previous]
      const incoming = panels[next]
      if (!outgoing || !incoming) return
      const direction = next > previous ? 1 : -1
      outgoing.dataset.departing = 'true'
      const travel = window.innerWidth * 1.1 * direction
      const timing = { duration: 620, easing: 'cubic-bezier(.22, .75, .25, 1)', fill: 'both' as const }
      const animate = (target: HTMLElement, keyframes: Keyframe[], options = timing) => {
        const animation = target.animate(keyframes, options)
        animations.add(animation)
      }
      // Both cards move the same distance with the same easing: their edges
      // never cross, even when the visitor reverses or skips a scroll step.
      animate(outgoing, [{ transform: 'translate(-50%, 0)' }, { transform: `translate(calc(-50% - ${travel}px), 0)` }])
      animate(incoming, [{ transform: `translate(calc(-50% + ${travel}px), 0)` }, { transform: 'translate(-50%, 0)' }])
      const impact = element.querySelector<HTMLElement>(`.${styles.impact}`)
      if (impact) {
        const animation = impact.animate([
          { opacity: 0, transform: 'translate(-50%, -50%) scale(.55)', offset: 0 },
          { opacity: 0, transform: 'translate(-50%, -50%) scale(.55)', offset: .6 },
          { opacity: .65, transform: 'translate(-50%, -50%) scale(.85)', offset: .72 },
          { opacity: 0, transform: 'translate(-50%, -50%) scale(1.45)', offset: 1 },
        ], { duration: 860, easing: 'ease-out', fill: 'both' })
        animations.add(animation)
      }
      departureTimer = setTimeout(clearTransition, 900)
    }
    const update = () => {
      frame = 0
      if (!preference.matches) return
      const rect = element.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)))
      element.style.setProperty('--progress', progress.toFixed(4))
      const panel = progress < .18 ? '0' : progress < .38 ? '1' : progress < .65 ? '2' : '3'
      if (element.dataset.panel !== panel) {
        const previous = Number(element.dataset.panel)
        element.dataset.panel = panel
        pushPanel(previous, Number(panel))
      }
      const chapter = progress < .38 ? '0' : progress < .65 ? '1' : '2'
      if (element.dataset.chapter !== chapter) element.dataset.chapter = chapter
    }
    const schedule = () => { if (!frame && preference.matches) frame = window.requestAnimationFrame(update) }
    const configure = () => {
      clearTransition()
      element.removeAttribute('data-enhanced')
      if (!preference.matches) return
      element.dataset.enhanced = 'true'
      update()
    }
    configure()
    preference.addEventListener('change', configure)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      clearTransition()
      if (frame) window.cancelAnimationFrame(frame)
      preference.removeEventListener('change', configure)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      element.removeAttribute('data-enhanced')
    }
  }, [])

  return <section ref={root} className={styles.story} id="fonctionnement" aria-labelledby="scroll-story-title" data-chapter="0" data-panel="0">
    <div className={styles.stage}>
      <div className={styles.topline}><span>01 / {fr ? 'DE L’ÉCHANGE AU RELAIS' : 'FROM CONVERSATION TO HANDOFF'}</span><span className={styles.scrollHint}>{fr ? 'Défiler pour explorer' : 'Scroll to explore'} <ArrowDown size={14} /></span></div>
      <h2 id="scroll-story-title" className={styles.accessibleTitle}>{fr ? 'L’IA répond aux demandes courantes. Votre équipe prend la suite.' : 'AI handles common questions. Your team takes it from there.'}</h2>
      <div className={styles.layout}>
        <div className={styles.editorial}>
          {chapters.map(([title, subtitle, description], index) => <div key={title} className={styles.chapter} data-story-chapter={index}>
            <span className={styles.chapterNumber}>0{index + 1} <span>/ 03</span></span>
            <h3>{title}</h3><h4>{subtitle}</h4><p>{description}</p>
          </div>)}
          <Link className={styles.link} href={localizedPath(locale, 'tarifs')}>{fr ? 'Découvrir les offres' : 'Explore plans'} <ArrowUpRight size={17} /></Link>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.halo} />
          <div className={styles.impact} />
          <div className={styles.axis}><span>ASK / WORKSPACE</span><span>01 — 04</span></div>
          <div className={`${styles.panel} ${styles.callPanel}`}><span className={styles.panelLabel}><PhoneCall size={15} /> {fr ? 'APPEL ENTRANT' : 'INCOMING CALL'}</span><strong>{fr ? 'Une question ?' : 'A question?'}</strong><div className={styles.wave}>{Array.from({ length: 19 }, (_, i) => <i key={i} style={{ height: `${12 + ((i * 13) % 35)}px` }} />)}</div><small>{fr ? 'Votre accueil, par la voix.' : 'Your welcome, through voice.'}</small></div>
          <div className={`${styles.panel} ${styles.messagePanel}`}><span className={styles.panelLabel}><MessageCircleMore size={15} /> {fr ? 'NOUVEAU MESSAGE' : 'NEW MESSAGE'}</span><p>{fr ? 'Bonjour, quels sont vos horaires ?' : 'Hi, what are your opening hours?'}</p><span className={styles.messageAnswer}>{fr ? 'Une réponse à partir de vos informations.' : 'An answer using your information.'}</span></div>
          <div className={`${styles.panel} ${styles.contextPanel}`}><span className={styles.panelLabel}><FileText size={15} /> {fr ? 'VOS CONTENUS' : 'YOUR CONTENT'}</span><strong>{fr ? 'Le contexte compte.' : 'Context matters.'}</strong><div className={styles.contextRows}><span><Check size={13} /> {fr ? 'Informations métier' : 'Business information'}</span><span><Check size={13} /> {fr ? 'Questions courantes' : 'Common questions'}</span><span><Check size={13} /> {fr ? 'Consignes de votre équipe' : 'Team guidance'}</span></div></div>
          <div className={styles.core}><div className={styles.coreFace}><span>ask<span>.</span></span><small>{fr ? 'ASSISTANT IA' : 'AI ASSISTANT'}</small></div></div>
          <div className={`${styles.panel} ${styles.humanPanel}`}><span className={styles.panelLabel}><UserRound size={15} /> {fr ? 'RELAIS HUMAIN' : 'HUMAN HANDOFF'}</span><strong>{fr ? 'À vous de jouer.' : 'Over to you.'}</strong><p>{fr ? 'La conversation continue avec votre équipe.' : 'The conversation continues with your team.'}</p><span className={styles.humanStatus}><span /> {fr ? 'Le contexte reste avec l’échange' : 'The context stays with the conversation'}</span></div>
          <div className={styles.bottomline}><span>{fr ? 'PARCOURS ILLUSTRATIF · SELON CONFIGURATION' : 'ILLUSTRATIVE WORKFLOW · DEPENDING ON SETUP'}</span><span>↗</span></div>
        </div>
      </div>
      <div className={styles.timeline} aria-hidden="true">{chapters.map(([title], i) => <span key={title} data-story-nav={i}><b>0{i + 1}</b> {title}</span>)}<div className={styles.track}><i /></div></div>
    </div>
  </section>
}
