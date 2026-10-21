'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const revealSelector = [
  '.section-heading', '.solution-card', '.capability', '.difference-copy',
  '.difference-visual', '.voice-visual', '.voice-copy', '.process-steps > div',
  '.article-card', '.service-row', '.feature-item', '.plan-card', '.values-grid > div',
  '.team-card', '.pricing-card', '.faq-list details', '.contact-details',
  '.contact-form', '.specialty-intro', '.specialty-input-panel',
  '.multichannel-copy', '.inbox-demo',
  '.industry-card', '.industry-story-copy', '.industry-story-art', '.industry-question-card',
  '.specialty-understanding-grid > div', '.specialty-scenario',
  '.legal-blocks section',
].join(', ')

// Decorative homepage beats wait until the section is in the reading zone.
// The ordinary reveal above still makes the content visible earlier.
const homeMotionSelector = [
  '.difference-copy', '.difference-visual', '.capability', '.inbox-demo',
  '.industry-card', '.voice-visual', '.voice-copy', '.article-card',
].join(', ')

export function ScrollMotion() {
  const pathname = usePathname()

  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main || !('IntersectionObserver' in window)) return
    // The experience has its own reveal observers. Avoid rescanning it on every
    // matrix headline update and dashboard stage change.
    if (main.querySelector('[data-signal-experience], .ask-home')) return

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
    const revealEndHandlers = new Map<HTMLElement, (event: AnimationEvent) => void>()
    const home = main.querySelector('[data-home-motion]')
    const homeTargets = home ? [...home.querySelectorAll<HTMLElement>(homeMotionSelector)] : []
    const homeObserver = homeTargets.length ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('home-motion-active')
        homeObserver?.unobserve(entry.target)
      }
    }, { threshold: 0, rootMargin: '-12% 0px -55% 0px' }) : null
    for (const element of homeTargets) homeObserver?.observe(element)
    let revealFrame = 0
    const revealInViewport = () => {
      if (revealFrame) return
      revealFrame = window.requestAnimationFrame(() => {
        revealFrame = 0
        // Read all positions before changing any classes. Mixing a read after
        // each write forced repeated layouts in the original scroll handler.
        const visible = [...tracked].filter((element) => {
          if (!element.classList.contains('motion-reveal') || element.classList.contains('is-visible')) return false
          const bounds = element.getBoundingClientRect()
          return bounds.top < window.innerHeight - 32 && bounds.bottom > 0
        })
        for (const element of visible) {
          element.classList.add('is-visible')
          observer.unobserve(element)
        }
      })
    }
    const prepare = () => {
      // A streamed route can arrive after the layout effect. Keep the new home
      // excluded here as well as at setup, so its controls never inherit reveals.
      const candidates = [...main.querySelectorAll<HTMLElement>(revealSelector)].filter((element) => !tracked.has(element) && !element.closest('.ask-home, [data-motion-ready="false"]'))
      const measured = candidates.map((element) => ({
        element,
        top: element.getBoundingClientRect().top,
        focused: element.contains(document.activeElement),
        delay: element.parentElement ? Math.min(Array.from(element.parentElement.children).indexOf(element), 3) * 75 : 0,
      }))
      for (const { element, top, focused, delay } of measured) {
        tracked.add(element)
        // Never hide content already in view, including content reached via a
        // direct anchor or a browser back/forward restoration.
        if (top < window.innerHeight - 20 || focused) continue
        element.style.setProperty('--motion-delay', `${delay}ms`)
        element.classList.add('motion-reveal')
        const onAnimationEnd = (event: AnimationEvent) => {
          // Child animations have their own timing and bubble to this element.
          if (event.target !== element) return
          element.classList.remove('motion-reveal', 'is-visible')
          element.style.removeProperty('--motion-delay')
          element.removeEventListener('animationend', onAnimationEnd)
          revealEndHandlers.delete(element)
        }
        element.addEventListener('animationend', onAnimationEnd)
        revealEndHandlers.set(element, onAnimationEnd)
        observer.observe(element)
      }
    }

    prepare()
    const changes = new MutationObserver(prepare)
    changes.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-motion-ready'] })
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
      homeObserver?.disconnect()
      window.removeEventListener('scroll', revealInViewport)
      window.removeEventListener('resize', revealInViewport)
      document.removeEventListener('visibilitychange', revealInViewport)
      main.removeEventListener('focusin', revealFocused)
      if (revealFrame) window.cancelAnimationFrame(revealFrame)
      for (const [element, handler] of revealEndHandlers) element.removeEventListener('animationend', handler)
      for (const element of tracked) {
        element.classList.remove('motion-reveal', 'is-visible')
        element.style.removeProperty('--motion-delay')
      }
      for (const element of homeTargets) element.classList.remove('home-motion-active')
    }
  }, [pathname])

  return null
}
