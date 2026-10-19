'use client'

import { useEffect, useRef } from 'react'

export function ExperienceSectionMotion() {
  const marker = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const root = marker.current?.closest<HTMLElement>('[data-signal-experience]')
    if (!root) return
    const sections = [...root.querySelectorAll<HTMLElement>('.signal-voice, .signal-messages, .signal-human, .tool-connections, .signal-context, .signal-journal, .signal-finale')]
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const section = entry.target as HTMLElement
        section.dataset.motionVisible = String(entry.isIntersecting)
        if (entry.isIntersecting) section.dataset.revealed = 'true'
      }
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' })
    // Read the layout first, then set the animation attributes in one pass.
    const revealed = sections.map(section => section.getBoundingClientRect().top < window.innerHeight * .88)
    for (const [index, section] of sections.entries()) {
      // Restored scroll positions should never hide content already visited.
      section.dataset.revealed = String(revealed[index])
      section.dataset.sectionMotion = 'true'
      observer.observe(section)
    }
    return () => {
      observer.disconnect()
      for (const section of sections) {
        delete section.dataset.sectionMotion
        delete section.dataset.motionVisible
        delete section.dataset.revealed
      }
    }
  }, [])
  return <span ref={marker} hidden aria-hidden="true" />
}
