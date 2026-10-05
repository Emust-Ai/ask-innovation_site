'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const revealSelector = [
  '.section-heading', '.solution-card', '.capability', '.difference-copy',
  '.difference-visual', '.voice-visual', '.voice-copy', '.process-steps > div',
  '.article-card', '.service-row', '.feature-item', '.plan-card', '.values-grid > div',
  '.team-card', '.pricing-card', '.faq-list details', '.contact-details',
  '.contact-form', '.specialty-intro', '.specialty-input-panel',
  '.multichannel-copy', '.channel-map',
  '.industry-card', '.industry-story-copy', '.industry-story-art', '.industry-question-card',
  '.specialty-understanding-grid > div', '.specialty-scenario',
  '.legal-blocks section',
].join(', ')

export function ScrollMotion() {
  const pathname = usePathname()

  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main || !('IntersectionObserver' in window)) return

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const element = entry.target as HTMLElement
        element.classList.add('is-visible')
        observer.unobserve(element)
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' })

    const tracked = new Set<HTMLElement>()
    const revealInViewport = () => {
      for (const element of tracked) {
        if (!element.classList.contains('motion-reveal') || element.classList.contains('is-visible')) continue
        const bounds = element.getBoundingClientRect()
        if (bounds.top < window.innerHeight - 32 && bounds.bottom > 0) {
          element.classList.add('is-visible')
          observer.unobserve(element)
        }
      }
    }
    const prepare = () => {
      for (const element of main.querySelectorAll<HTMLElement>(revealSelector)) {
        if (tracked.has(element)) continue
        tracked.add(element)
        const bounds = element.getBoundingClientRect()
        // Never hide content already in view, including content reached via a
        // direct anchor or a browser back/forward restoration.
        if (bounds.top < window.innerHeight - 20 || element.contains(document.activeElement)) continue
        const siblings = element.parentElement ? Array.from(element.parentElement.children) : []
        element.style.setProperty('--motion-delay', `${Math.min(siblings.indexOf(element), 3) * 75}ms`)
        element.classList.add('motion-reveal')
        element.addEventListener('animationend', () => {
          element.classList.remove('motion-reveal', 'is-visible')
          element.style.removeProperty('--motion-delay')
        }, { once: true })
        observer.observe(element)
      }
    }

    prepare()
    const changes = new MutationObserver(prepare)
    changes.observe(main, { childList: true, subtree: true })
    // IntersectionObserver can be delayed in a background tab. A passive
    // scroll/resize check prevents sections from staying hidden in that case.
    window.addEventListener('scroll', revealInViewport, { passive: true })
    window.addEventListener('resize', revealInViewport)
    document.addEventListener('visibilitychange', revealInViewport)
    const revealFocused = (event: FocusEvent) => {
      const element = event.target as HTMLElement
      const pending = element.closest<HTMLElement>('.motion-reveal')
      if (pending) { pending.classList.add('is-visible'); observer.unobserve(pending) }
    }
    main.addEventListener('focusin', revealFocused)

    return () => {
      changes.disconnect()
      observer.disconnect()
      window.removeEventListener('scroll', revealInViewport)
      window.removeEventListener('resize', revealInViewport)
      document.removeEventListener('visibilitychange', revealInViewport)
      main.removeEventListener('focusin', revealFocused)
      for (const element of tracked) {
        element.classList.remove('motion-reveal', 'is-visible')
        element.style.removeProperty('--motion-delay')
      }
    }
  }, [pathname])

  return null
}
