'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { demoUrl, type Locale } from '@/lib/i18n'
import { HeroStory } from './hero-story'
import { HeroDashboard } from './hero-dashboard'

const headlines = {
  fr: ['Un client vous écrit.', 'L’IA vous répond.', 'Votre équipe prend le relais.', 'Tous vos canaux réunis.', 'Tout sur un tableau de bord.'],
  en: ['A customer writes.', 'AI answers first.', 'Your team takes over.', 'Your channels, together.', 'All on one dashboard.'],
}
const glyphs = '01ASK<>/+#*'

export function ExperienceHero({ locale, customTitle, customDescription }: { locale: Locale; customTitle?: string; customDescription?: string }) {
  const fr = locale === 'fr'
  const section = useRef<HTMLElement>(null)
  const [display, setDisplay] = useState(headlines[locale][0])
  const [stage, setStage] = useState(0)
  const elapsedRef = useRef(0)
  useEffect(() => {
    const element = section.current
    const root = element?.closest<HTMLElement>('[data-signal-experience]')
    if (!element || !root) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setInterval> | undefined
    let visible = false
    const tick = () => {
      const elapsed = elapsedRef.current += 50
      const cycle = Math.floor(elapsed / 5600)
      const time = elapsed % 5600
      const current = headlines[locale][cycle % headlines[locale].length]
      const next = headlines[locale][(cycle + 1) % headlines[locale].length]
      setStage(previous => previous === cycle % headlines[locale].length ? previous : cycle % headlines[locale].length)
      if (time < 4200) setDisplay(current)
      else if (time < 4700) {
        const remaining = Math.ceil(current.length * (1 - (time - 4200) / 500))
        setDisplay([...current].slice(0, remaining).map((char, i) => i < remaining - 3 || char === ' ' ? char : glyphs[(cycle + i + Math.floor(time / 50)) % glyphs.length]).join(''))
      } else {
        const progress = Math.min(1, (time - 4700) / 700)
        const revealed = Math.floor(next.length * progress)
        setDisplay([...next].map((char, i) => i < revealed || char === ' ' ? char : glyphs[(i + Math.floor(time / 50)) % glyphs.length]).join(''))
      }
    }
    const sync = () => {
      const allowed = visible && !document.hidden && !reduced.matches && root.dataset.paused !== 'true' && !document.querySelector('dialog[open]')
      element.dataset.heroRunning = String(allowed)
      if (allowed && !timer) timer = setInterval(tick, 50)
      if (!allowed && timer) { clearInterval(timer); timer = undefined }
    }
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync() })
    observer.observe(element)
    root.addEventListener('connectionpause', sync)
    document.addEventListener('visibilitychange', sync)
    document.addEventListener('experienceoverlay', sync)
    reduced.addEventListener('change', sync)
    return () => { if (timer) clearInterval(timer); observer.disconnect(); root.removeEventListener('connectionpause', sync); document.removeEventListener('visibilitychange', sync); document.removeEventListener('experienceoverlay', sync); reduced.removeEventListener('change', sync) }
  }, [locale, customTitle])

  const chooseStage = useCallback((index: number) => {
    elapsedRef.current = index * 5600
    setStage(index)
    setDisplay(headlines[locale][index])
  }, [locale])

  return <section ref={section} id="signal-hero" className="signal-hero signal-content dashboard-hero" data-hero-stage={stage} data-signal-chapter="0" data-drawing-section="hero" aria-labelledby="signal-title">
    <HeroDashboard locale={locale} />
    <div className="signal-hero-kicker"><span className="signal-dot" />{fr ? 'L’IA POUR VOS APPELS & MESSAGES' : 'AI FOR CUSTOMER CALLS & MESSAGES'}</div>
    <div className="signal-hero-main hero-story-layout"><div className="hero-story-copy">
      <h1 id="signal-title" className={customTitle ? 'signal-custom-title' : ''}>{customTitle ?? <>{fr ? 'Vos appels. Vos messages.' : 'Your calls. Your messages.'}<br /><span className="matrix-headline" aria-hidden="true">{display}<i /></span><span className="sr-only">{fr ? 'Des assistants IA répondent aux questions courantes. Votre équipe peut prendre le relais.' : 'AI assistants answer common questions. Your team can take over.'}</span></>}</h1>
      <div className="signal-hero-detail"><p>{customDescription ?? (fr ? 'ASK accueille vos appels et messages avec des assistants IA, réunit les échanges dans un même espace et donne à votre équipe la main quand il faut une personne.' : 'ASK welcomes calls and messages with AI assistants, brings conversations into one workspace, and lets your team take over when a person is needed.')}</p><div className="signal-hero-actions"><a href={demoUrl} className="signal-pill" target="_blank" rel="noopener noreferrer">{fr ? 'Découvrir ASK' : 'Meet ASK'}<ArrowUpRight size={18} aria-hidden="true" /></a><a className="signal-hero-explore" href="#signal-messages">{fr ? 'Essayer l’aperçu' : 'Try the preview'}<ArrowDown size={15} aria-hidden="true" /></a></div><span className="signal-hero-assurance">{fr ? 'VOIX · MESSAGES · RELAIS HUMAIN' : 'VOICE · MESSAGING · HUMAN HANDOFF'}</span></div>
    </div><HeroStory locale={locale} stage={stage} onSelect={chooseStage} /></div>
    <div className="signal-hero-bottom"><a href="#signal-intro">{fr ? 'DÉFILER POUR EXPLORER' : 'SCROLL TO EXPLORE'}<ArrowDown size={17} aria-hidden="true" /></a><span>{fr ? 'L’IA. AVEC UNE DIMENSION HUMAINE.' : 'ARTIFICIAL INTELLIGENCE. HUMAN CONNECTION.'}</span></div>
  </section>
}
