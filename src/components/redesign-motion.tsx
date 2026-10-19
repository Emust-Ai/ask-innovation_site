'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import type { Locale } from '@/lib/i18n'

const MotionContext = createContext({ running: false, reduced: true })
export const useAskMotion = () => useContext(MotionContext)
const clamp = (value: number) => Math.max(0, Math.min(1, value))

export function RedesignMotion({ locale, children }: { locale: Locale; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReduced(media.matches)
    const updateVisibility = () => setPageVisible(!document.hidden)
    updatePreference()
    updateVisibility()
    media.addEventListener('change', updatePreference)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      media.removeEventListener('change', updatePreference)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  const running = !paused && !reduced && pageVisible

  useEffect(() => {
    const element = root.current
    if (!element) return
    const targets = [...element.querySelectorAll<HTMLElement>('.ask-hero, .ask-statement, .ask-workspace, .ask-channels, .ask-voice, .ask-sectors, .ask-close')]
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) (entry.target as HTMLElement).dataset.inView = String(entry.isIntersecting)
    }, { rootMargin: '80px 0px', threshold: 0 })
    targets.forEach(target => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = root.current
    if (!element || !running) return
    let frame = 0
    let measureFrame = 0
    let positions: { element: HTMLElement; top: number; height: number }[] = []
    const update = () => {
      frame = 0
      const y = window.scrollY
      const height = window.innerHeight
      // Geometry is cached on resize; scroll frames only write compositor values.
      for (const item of positions) {
        if (item.top > y + height * 1.3 || item.top + item.height < y - height * .2) continue
        const entry = clamp((y + height - item.top) / (height * .85))
        const exit = clamp((y - item.top) / Math.max(item.height, 1))
        item.element.style.setProperty('--section-entry', entry.toFixed(4))
        item.element.style.setProperty('--section-exit', exit.toFixed(4))
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const measure = () => {
      measureFrame = 0
      positions = [...element.querySelectorAll<HTMLElement>('.ask-hero, .ask-statement, .ask-workspace, .ask-sectors')].map(target => {
        const bounds = target.getBoundingClientRect()
        return { element: target, top: bounds.top + window.scrollY, height: bounds.height }
      })
      schedule()
    }
    const queueMeasure = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure) }
    const resize = new ResizeObserver(queueMeasure)
    resize.observe(element)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', queueMeasure)
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(measureFrame)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', queueMeasure)
      positions.forEach(item => {
        item.element.style.removeProperty('--section-entry')
        item.element.style.removeProperty('--section-exit')
      })
    }
  }, [running])

  return <MotionContext.Provider value={{ running, reduced }}>
    <div ref={root} className="ask-home" data-locale={locale} data-motion={running ? 'running' : 'paused'}>
      {children}
      {!reduced && <button className="ask-motion-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} aria-label={locale === 'fr' ? (paused ? 'Reprendre les animations' : 'Mettre les animations en pause') : (paused ? 'Resume animations' : 'Pause animations')}>
        {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
        <span>{locale === 'fr' ? 'Animations' : 'Motion'}</span>
      </button>}
    </div>
  </MotionContext.Provider>
}
