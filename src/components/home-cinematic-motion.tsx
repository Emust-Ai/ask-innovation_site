'use client'

import { useEffect } from 'react'

// Native scrolling is untouched. Scenes get one batched read/write
// per animation frame; there is no perpetual RAF loop or React scroll state.
export function HomeCinematicMotion() {
  useEffect(() => {
    const home = document.querySelector<HTMLElement>('[data-home-motion]')
    if (!home) return
    const preference = window.matchMedia('(min-width: 901px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)')
    const targets = [...home.querySelectorAll<HTMLElement>('.hero, [data-cinematic-divider], .trust-strip, .trust-strip-heading, .section-heading, .capability, .multichannel-section, .multichannel-copy, .industry-card, .section-voice, .voice-copy, .article-card')]
    let frame = 0
    const update = () => {
      frame = 0
      if (!preference.matches) return
      const height = window.innerHeight
      const measured = targets.map(element => {
        const rect = element.getBoundingClientRect()
        // offset geometry is unaffected by the transforms driven below, which
        // avoids feedback/jitter when a card itself is moving into place.
        let top = 0
        let parent: HTMLElement | null = element
        while (parent) { top += parent.offsetTop; parent = parent.offsetParent as HTMLElement | null }
        const position = top - window.scrollY
        const divider = element.hasAttribute('data-cinematic-divider')
        const centre = position + element.offsetHeight / 2
        const entry = divider
          ? Math.max(0, Math.min(1, (height * .95 - centre) / (height * .45)))
          : Math.max(0, Math.min(1, (height * .88 - position) / (height * .5)))
        return { element, entry, divider, exit: Math.max(0, Math.min(1, -rect.top / height)) }
      })
      for (const { element, entry, exit, divider } of measured) {
        element.style.setProperty('--scene-entry', entry.toFixed(4))
        element.style.setProperty('--scene-exit', exit.toFixed(4))
        if (divider && entry >= .995 && !element.hasAttribute('data-aligned')) element.dataset.aligned = 'true'
      }
    }
    const schedule = () => { if (!frame && preference.matches) frame = window.requestAnimationFrame(update) }
    const configure = () => {
      home.removeAttribute('data-cinematic-ready')
      if (!preference.matches) return
      home.dataset.cinematicReady = 'true'
      update()
    }
    configure()
    preference.addEventListener('change', configure)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      preference.removeEventListener('change', configure)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      home.removeAttribute('data-cinematic-ready')
      targets.forEach(element => { element.style.removeProperty('--scene-entry'); element.style.removeProperty('--scene-exit'); element.removeAttribute('data-aligned') })
    }
  }, [])
  return null
}
