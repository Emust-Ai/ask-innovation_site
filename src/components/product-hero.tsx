'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BookOpenText, ChevronDown, Inbox, MessageSquareText, MoreHorizontal, PhoneCall, Search, Settings2, Sparkles, UsersRound } from 'lucide-react'
import { aiDemoPhone, demoUrl, type Locale } from '@/lib/i18n'
import { AiCallNotice } from './ai-call-notice'
import { AskMark } from './ask-mark'
import { HeroScrambleText } from './hero-scramble-text'
import styles from './product-hero.module.css'

const scenes = {
  fr: [
    { title: 'L’IA répond aux messages', description: 'Exemple de réponse à une question courante, à partir de vos informations, sur vos canaux de messagerie activés.' },
    { title: 'L’IA répond aux appels', description: 'Exemple d’échange avec un assistant vocal IA, guidé par vos informations métier.' },
    { title: 'Votre équipe peut reprendre', description: 'Une personne peut reprendre avec le contexte disponible.' },
  ],
  en: [
    { title: 'AI answers messages', description: 'An example answer to a common question, using your information, on enabled messaging channels.' },
    { title: 'AI answers calls', description: 'An example conversation with an AI voice assistant, guided by your business information.' },
    { title: 'Your team can take over', description: 'A person can take over with the available context.' },
  ],
} as const

export function ProductHero({ locale, demoLabel, customTitle, customDescription }: { locale: Locale; demoLabel: string; customTitle?: string; customDescription?: string }) {
  const fr = locale === 'fr'
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(true)
  const [visible, setVisible] = useState(false)
  const root = useRef<HTMLElement>(null)
  const scene = scenes[locale][active]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .1 })
    if (root.current) observer.observe(root.current)
    const header = document.querySelector('header')
    const measureHeader = () => root.current?.style.setProperty('--hero-header-height', `${header?.getBoundingClientRect().height ?? 85}px`)
    const resize = new ResizeObserver(measureHeader)
    if (header) resize.observe(header)
    measureHeader()
    return () => { media.removeEventListener('change', update); observer.disconnect(); resize.disconnect() }
  }, [])

  useEffect(() => {
    if (paused || reducedMotion || !visible) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(index => (index + 1) % scenes[locale].length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion, visible, locale, active])

  return <section className={styles.hero} ref={root} data-product-hero data-active-scene={active} tabIndex={0} aria-label={fr ? 'Découvrez ASK Innovation. Cliquez ou appuyez sur Échap pour arrêter l’animation.' : 'Discover ASK Innovation. Click or press Escape to stop the animation.'} onClick={() => setPaused(true)} onFocusCapture={() => setPaused(true)} onKeyDown={event => { if (event.key === 'Escape') setPaused(true) }}>
    <div className={styles.story}>
      <figure className={styles.figure}>
        <div className={styles.visual}>
          <div className={styles.aura} aria-hidden="true" />
          <div className={styles.backdrop} aria-hidden="true" data-hero-backdrop>
            <div className={styles.topbar}><div className={styles.brand}><AskMark />ASK <span>Innovation</span></div><span>{fr ? 'Espace de travail' : 'Workspace'} / Conversations</span><span className={styles.user}>AM</span></div>
            <div className={styles.dashboardGrid}>
              <div className={styles.sidebar}><span className={styles.selected}><Inbox size={16} />Conversations</span><span><BookOpenText size={16} />{fr ? 'Informations' : 'Information'}</span><span><UsersRound size={16} />{fr ? 'Équipe' : 'Team'}</span><span><Settings2 size={16} />{fr ? 'Configuration' : 'Setup'}</span></div>
              <div className={styles.inbox}><div className={styles.listHead}>{fr ? 'Boîte de réception' : 'Inbox'}<Search size={15} /></div><div className={styles.listFilter}>{fr ? 'Toutes les demandes' : 'All inquiries'}<ChevronDown size={12} /></div>{['Camille L.', 'Alex M.', 'Jordan R.', 'Sam D.'].map((name, index) => <div key={name} className={index === 0 ? styles.activeThread : styles.thread}><span className={styles.avatar}>{name.slice(0, 1)}</span><div><strong>{name}</strong><p>{index === 0 ? (fr ? 'Quels sont vos horaires ?' : 'What are your opening hours?') : (fr ? 'Une question sur vos services…' : 'A question about your services…')}</p></div><small>09:4{index}</small></div>)}</div>
              <div className={styles.backgroundConversation}><div className={styles.listHead}>Camille L.<MoreHorizontal size={18} /></div><div className={styles.backgroundBubble}>{fr ? 'Bonjour, quels sont vos horaires ?' : 'Hi, what are your opening hours?'}</div><div className={styles.backgroundReply}><Sparkles size={14} />{fr ? 'Assistant IA · ASK Innovation' : 'AI assistant · ASK Innovation'}</div><div className={styles.backgroundComposer}>{fr ? 'Votre message…' : 'Your message…'}</div></div>
            </div>
          </div>
          <div className={styles.focusCard} key={active} role="img" aria-label={`${fr ? 'Aperçu illustratif ASK Innovation' : 'Illustrative ASK Innovation preview'}: ${scene.description}`} data-hero-focus>
            <div className={styles.cardHead}>
              <span className={styles.cardIcon} aria-hidden="true">{active === 0 ? <MessageSquareText size={20} /> : active === 1 ? <PhoneCall size={20} /> : <UsersRound size={20} />}</span>
              <span className={styles.sceneCaption}>{scene.title}</span>
              <span className={styles.exampleLabel}>{fr ? 'Exemple' : 'Example'}</span>
            </div>
            {active === 0 ? <div className={styles.messageExample} data-hero-message>
              <div className={styles.customerQuestion}><span className={styles.person} aria-hidden="true">CL</span><div><span className={styles.speaker}>Camille · {fr ? 'Widget web' : 'Web widget'}</span><p>{fr ? 'À quelle heure ouvrez-vous demain ?' : 'What time do you open tomorrow?'}</p></div></div>
              <div className={styles.aiAnswer}><Sparkles size={17} aria-hidden="true" /><div><span className={styles.speaker}>{fr ? 'Assistant IA' : 'AI assistant'}</span><p>{fr ? <>Nous ouvrons demain à <em>9 h.</em></> : <>We open tomorrow at <em>9 AM.</em></>}</p></div></div>
              <div className={styles.source}><BookOpenText size={13} aria-hidden="true" />{fr ? 'Source : vos horaires' : 'Source: your opening hours'}</div>
            </div> : active === 1 ? <div className={styles.voiceExample} data-hero-voice>
              <div className={styles.waveform} aria-hidden="true">{[8, 14, 24, 18, 34, 45, 28, 40, 52, 36, 24, 43, 30, 18, 28, 14, 8].map((height, index) => <span key={index} style={{ height }} />)}</div>
              <div className={styles.voiceLine}><span className={styles.speaker}>{fr ? 'Client' : 'Customer'}</span><p>{fr ? 'À quelle heure ouvrez-vous ?' : 'What time do you open?'}</p></div>
              <div className={styles.voiceLine}><span className={styles.speaker}>{fr ? 'Assistant IA' : 'AI assistant'}</span><p>{fr ? <>Nous ouvrons à <em>9 h.</em></> : <>We open at <em>9 AM.</em></>}</p></div>
            </div> : <div className={styles.followup}>
              <div className={styles.request}><p>{fr ? 'Puis-je en parler à votre équipe ?' : 'Can I discuss this with your team?'}</p></div>
              <div className={styles.handoff}><div className={styles.people} aria-hidden="true"><span>AM</span><span>JD</span></div><div><strong>{fr ? 'Historique disponible' : 'Available conversation history'}</strong><span>{fr ? 'Votre équipe peut reprendre l’échange' : 'Your team can pick up the conversation'}</span></div><ArrowUpRight size={19} aria-hidden="true" /></div>
            </div>}
          </div>
        </div>
      </figure>

      <div className={styles.headline}>
        <h1 data-hero-headline>{customTitle ?? <><span>{fr ? 'Des assistants IA pour' : 'AI assistants for customer'}</span>{' '}<HeroScrambleText text={fr ? 'vos appels et messages.' : 'calls and messages.'} animate={!reducedMotion && !paused && visible} replayKey={active} duration={900} className={styles.headlineAccent} /></>}</h1>
        <p className={styles.description} data-hero-description>{customDescription ?? (fr ? 'L’IA répond aux questions courantes à partir de vos informations. Votre équipe peut prendre le relais.' : 'Answers to common questions, using your business information. Your team can take over.')}</p>
      </div>
    </div>
    <div className={styles.actions}><a className="button button-dark" href={demoUrl} target="_blank" rel="noopener noreferrer">{demoLabel}<ArrowUpRight size={17} aria-hidden="true" /></a><a className={styles.call} href={aiDemoPhone.href}><PhoneCall size={16} aria-hidden="true" />{fr ? 'Tester l’assistant vocal' : 'Try the voice assistant'}<ArrowUpRight size={17} aria-hidden="true" /></a></div>
    <div className={styles.notice}><AiCallNotice locale={locale} /></div>
  </section>
}
