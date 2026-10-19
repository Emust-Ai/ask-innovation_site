'use client'

import { useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import type { Locale } from '@/lib/i18n'

const chapters = [
  { id: 'signal-hero', fr: 'L’expérience', en: 'The experience' },
  { id: 'signal-intro', fr: 'Le lien', en: 'Connection' },
  { id: 'signal-voice', fr: 'La voix', en: 'Voice' },
  { id: 'signal-messages', fr: 'Les messages', en: 'Messaging' },
  { id: 'signal-team', fr: 'L’humain', en: 'Your team' },
  { id: 'signal-tools', fr: 'Vos outils', en: 'Your tools' },
  { id: 'signal-world', fr: 'Votre monde', en: 'Your world' },
  { id: 'signal-contact', fr: 'Parlons-en', en: 'Let’s talk' },
] as const

export function ExperienceChapters({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const root = document.querySelector('[data-signal-experience]')
    const navigate = (event: Event) => {
      const click = event as MouseEvent
      if (click.defaultPrevented || click.button !== 0 || click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return
      const anchor = (click.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      const target = anchor && document.getElementById(anchor.hash.slice(1))
      if (!anchor || !target) return
      click.preventDefault()
      // Native smooth scrolling is used only for an intentional chapter jump.
      // Wheel, touch, browser restoration, and ordinary scrolling stay native.
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      target.tabIndex = -1
      target.focus({ preventScroll: true })
      if (window.location.hash !== anchor.hash) window.history.pushState(window.history.state, '', anchor.hash)
    }
    root?.addEventListener('click', navigate)
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const index = chapters.findIndex(chapter => chapter.id === entry.target.id)
        if (index >= 0) setActive(index)
      }
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 })
    for (const chapter of chapters) {
      const section = document.getElementById(chapter.id)
      if (section) observer.observe(section)
    }
    return () => { observer.disconnect(); root?.removeEventListener('click', navigate) }
  }, [])

  const next = chapters[Math.min(active + 1, chapters.length - 1)]
  return <nav className="experience-chapters" aria-label={locale === 'fr' ? 'Chapitres de l’expérience' : 'Experience chapters'} data-active={active}>
    <div className="experience-chapter-dots">{chapters.map((chapter, index) => <a key={chapter.id} href={`#${chapter.id}`} aria-label={chapter[locale]} aria-current={active === index ? 'location' : undefined}><span className="chapter-label">{chapter[locale]}</span><span className="chapter-dot" /></a>)}</div>
    <a className="experience-chapter-next" href={`#${next.id}`}><span className="chapter-count">0{active + 1}<span> / 08</span></span><span>{next[locale]}</span><ArrowDown size={14} aria-hidden="true" /></a>
  </nav>
}
