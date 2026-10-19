'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { connectionArcAtY, connectionFollow, connectionPath, reelExpansion } from '@/lib/connection-path'
import type { Locale } from '@/lib/i18n'

export function ConnectionMotion({ locale }: { locale: Locale }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const returningRef = useRef<SVGPathElement>(null)
  const textClearanceRef = useRef<SVGGElement>(null)
  const tipRef = useRef<SVGCircleElement>(null)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)
  useEffect(() => { pausedRef.current = paused; const root = svgRef.current?.closest<HTMLElement>('[data-signal-experience]'); if (root) { root.dataset.paused = String(paused); root.dispatchEvent(new Event('connectionpause')) } }, [paused])

  useEffect(() => {
    const svg = svgRef.current
    const path = pathRef.current
    const returningPath = returningRef.current
    const root = svg?.closest<HTMLElement>('[data-signal-experience]')
    if (!svg || !path || !returningPath || !root) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let length = 1
    let drawn = 0
    let target = 0
    let returnLength = 1, returnDrawn = 0, returnTarget = 0
    let returnFloor = 0, returnCeiling = 1
    let returningTop = Infinity
    let returningBottom = 0
    let returnPoints: { y: number; frontier: number; length: number }[] = []
    let previous = 0
    let points: { x: number; y: number; frontier: number; length: number }[] = []
    let measureFrame = 0
    let geometry = ''
    let rootTop = 0
    let lastReelProgress = -1
    let disposed = false
    const reel = root.querySelector<HTMLElement>('[data-expanding-reel]')
    let reelTop = 0
    let reelHeight = 1
    let reelProgress = 0
    let targetReel = 0
    const measure = () => {
      measureFrame = 0
      if (disposed) return
      const sections = [...root.querySelectorAll<HTMLElement>('[data-drawing-section]')].map(section => ({ top: section.offsetTop, height: section.offsetHeight, kind: section.dataset.drawingSection ?? '' }))
      const height = root.offsetHeight
      returningTop = sections.find(section => section.kind === 'messages')?.top ?? Infinity
      rootTop = root.getBoundingClientRect().top + window.scrollY
      if (reel) { reelTop = reel.getBoundingClientRect().top + window.scrollY; reelHeight = Math.max(1, reel.offsetHeight - window.innerHeight) }
      const nextGeometry = `${height}:${sections.map(section => `${section.kind}:${section.top}:${section.height}`).join('|')}`
      if (geometry !== nextGeometry) {
        geometry = nextGeometry
        svg.setAttribute('viewBox', `0 0 1440 ${height}`)
        svg.style.height = `${height}px`
        path.setAttribute('d', connectionPath(sections))
        length = path.getTotalLength()
        path.style.strokeDasharray = String(length)
        // Sample once per layout. Frames interpolate the cached points instead
        // of asking the browser to traverse a long SVG path on every scroll.
        const samples = Math.max(200, Math.min(420, Math.ceil(length / 35)))
        let frontier = 0
        points = Array.from({ length: samples + 1 }, (_, index) => {
          const arc = index / samples * length
          const point = path.getPointAtLength(arc)
          frontier = Math.max(frontier, point.y)
          return { x: point.x, y: point.y, frontier, length: arc }
        })
        returningPath.setAttribute('d', connectionPath(sections, 'return'))
        returnLength = Math.max(1, returningPath.getTotalLength())
        returningPath.style.strokeDasharray = String(returnLength)
        returningPath.style.strokeDashoffset = String(returnLength - Math.min(returnDrawn, returnLength))
        const returnSamples = Math.max(200, Math.min(420, Math.ceil(returnLength / 30)))
        returnPoints = Array.from({ length: returnSamples + 1 }, (_, index) => {
          const arc = index / returnSamples * returnLength
          const point = returningPath.getPointAtLength(arc)
          return { y: point.y, frontier: point.y, length: arc }
        })
        returningBottom = returnPoints.at(-1)?.y ?? 0
        const scale = 1440 / root.offsetWidth
        const clearances = [...root.querySelectorAll<HTMLElement>('.signal-messages .signal-chapter-copy, .handoff-sequence[data-sticky=true], .handoff-heading, .handoff-card, .signal-handoff, .tools-heading > div:first-child, .signal-context-heading, .signal-journal-list, .signal-finale > h2, .signal-section-label')].map(element => {
          let x = 0, y = 0, node: HTMLElement | null = element
          while (node && node !== root) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent as HTMLElement | null }
          const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
          rect.setAttribute('x', String((x - 30) * scale)); rect.setAttribute('y', String(y - 30))
          rect.setAttribute('width', String((element.offsetWidth + 60) * scale)); rect.setAttribute('height', String(element.offsetHeight + 60))
          rect.setAttribute('rx', '24'); rect.setAttribute('fill', 'black')
          return rect
        })
        textClearanceRef.current?.replaceChildren(...clearances)
      }
      lastReelProgress = -1
      root.dataset.motion = preference.matches ? 'reduced' : 'full'
      if (!preference.matches) tipRef.current?.setAttribute('r', '10')
      update()
      if (preference.matches) {
        path.style.strokeDashoffset = '0'
        returningPath.style.strokeDashoffset = '0'
        tipRef.current?.setAttribute('r', '0')
        root.style.setProperty('--reel-width', '92vw')
        root.style.setProperty('--reel-height', '68svh')
        root.style.setProperty('--reel-rotation', '0deg')
        root.style.setProperty('--reel-radius', '20px')
      }
    }
    const scheduleMeasure = () => { if (!measureFrame) measureFrame = window.requestAnimationFrame(measure) }
    const update = () => {
      if (preference.matches) return
      const frontier = window.scrollY + window.innerHeight * .78 - rootTop
      root.dataset.returningVisible = String(window.scrollY + window.innerHeight - rootTop > returningTop && window.scrollY - rootTop < returningBottom)
      target = connectionArcAtY(points, frontier)
      const viewportTop = window.scrollY - rootTop
      // Lead the viewport so the final tools curve is drawn before the next
      // section arrives, while still easing the visible part of the stroke.
      returnTarget = connectionArcAtY(returnPoints, viewportTop + window.innerHeight * 1.08)
      returnFloor = connectionArcAtY(returnPoints, viewportTop + window.innerHeight * .7)
      returnCeiling = connectionArcAtY(returnPoints, viewportTop + window.innerHeight * 1.15)
      targetReel = Math.max(0, Math.min(1, (window.scrollY - reelTop) / reelHeight))
      wake()
    }
    const render = (now: number) => {
      frame = 0
      if (document.hidden || pausedRef.current || preference.matches || document.querySelector('dialog[open]')) return
      const dt = (now - previous) / 1000
      previous = now
      drawn = Math.max(0, Math.min(length, connectionFollow(drawn, target, dt)))
      reelProgress = Math.max(0, Math.min(1, connectionFollow(reelProgress, targetReel, dt)))
      path.style.strokeDashoffset = String(length - drawn)
      const rate = 16 + Math.min(20, Math.abs(returnTarget - returnDrawn) / 150)
      const catchup = connectionFollow(returnDrawn, returnTarget, dt * rate / 8)
      // Keep the drawing in the lower viewport during fast scroll gestures.
      returnDrawn = Math.max(returnFloor, Math.min(returnCeiling, catchup))
      returningPath.style.strokeDashoffset = String(returnLength - returnDrawn)
      const sample = drawn / length * (points.length - 1)
      const from = points[Math.floor(sample)]
      const to = points[Math.min(points.length - 1, Math.floor(sample) + 1)]
      const mix = sample - Math.floor(sample)
      if (from && to) {
        tipRef.current?.setAttribute('cx', String(from.x + (to.x - from.x) * mix))
        tipRef.current?.setAttribute('cy', String(from.y + (to.y - from.y) * mix))
      }
      if (Math.abs(lastReelProgress - reelProgress) > .0001) {
        const expansion = reelExpansion(reelProgress)
        const mobile = window.innerWidth <= 700
        root.style.setProperty('--reel-width', `${mobile ? 68 + reelProgress * 32 : expansion.width}vw`)
        root.style.setProperty('--reel-height', `${mobile ? 40 + reelProgress * 53 : expansion.height}svh`)
        root.style.setProperty('--reel-rotation', `${expansion.rotation}deg`)
        root.style.setProperty('--reel-radius', `${expansion.radius}px`)
        lastReelProgress = reelProgress
      }
      root.dataset.lineProgress = (drawn / length).toFixed(4)
      root.dataset.reelProgress = reelProgress.toFixed(4)
      // No endless rendering loop: only run while catching up with scrolling.
      if (Math.abs(target - drawn) > .2 || Math.abs(returnTarget - returnDrawn) > .2 || Math.abs(targetReel - reelProgress) > .0002) frame = window.requestAnimationFrame(render)
    }
    const wake = () => { if (!frame && !pausedRef.current && !document.hidden && !preference.matches && !document.querySelector('dialog[open]')) { previous = performance.now(); frame = window.requestAnimationFrame(render) } }
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape' && !event.defaultPrevented && !document.querySelector('dialog[open]')) setPaused(true) }
    const visibility = () => { root.dataset.pageHidden = String(document.hidden); if (document.hidden) { cancelAnimationFrame(frame); frame = 0 } else update() }
    const resize = new ResizeObserver(scheduleMeasure)
    resize.observe(root)
    const voice = root.querySelector('[data-drawing-section="voice"]')
    const voiceObserver = new IntersectionObserver(entries => { root.dataset.voiceVisible = String(entries[0]?.isIntersecting) })
    if (voice) voiceObserver.observe(voice)
    measure()
    void document.fonts.ready.then(() => { if (!disposed) scheduleMeasure() })
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', scheduleMeasure)
    window.addEventListener('keydown', escape)
    root.addEventListener('connectionpause', update)
    document.addEventListener('experienceoverlay', update)
    document.addEventListener('visibilitychange', visibility)
    preference.addEventListener('change', scheduleMeasure)
    return () => { disposed = true; cancelAnimationFrame(frame); cancelAnimationFrame(measureFrame); resize.disconnect(); voiceObserver.disconnect(); window.removeEventListener('scroll', update); window.removeEventListener('resize', scheduleMeasure); window.removeEventListener('keydown', escape); root.removeEventListener('connectionpause', update); document.removeEventListener('experienceoverlay', update); document.removeEventListener('visibilitychange', visibility); preference.removeEventListener('change', scheduleMeasure) }
  }, [])

  return <>
    <svg ref={svgRef} className="connection-string" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1440 8000"><defs><linearGradient id="connection-ink" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#455cff" /><stop offset=".5" stopColor="#6771fc" /><stop offset="1" stopColor="#dc67ab" /></linearGradient><linearGradient id="returning-ink" x1="0" x2="1" y1="0" y2="1"><stop className="returning-color-a" stopColor="#5365ed" /><stop className="returning-color-b" offset="1" stopColor="#a191e0" /></linearGradient><filter id="return-text-softener" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12" /></filter><mask id="return-text-clearance" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="100%"><rect width="1440" height="100%" fill="white" /><g ref={textClearanceRef} filter="url(#return-text-softener)" /></mask></defs><path ref={pathRef} d="M 1320 -100 C 1320 120 1210 320 1210 540" /><path ref={returningRef} className="returning-string" mask="url(#return-text-clearance)" d="" /><circle ref={tipRef} r="10" cx="1260" cy="230" /></svg>
    <button className="signal-motion-control" type="button" aria-pressed={paused} aria-label={locale === 'fr' ? (paused ? 'Reprendre les animations' : 'Mettre les animations en pause') : (paused ? 'Resume animation' : 'Pause animation')} onClick={() => setPaused(value => !value)}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}<span>{locale === 'fr' ? (paused ? 'Reprendre' : 'Pause') : (paused ? 'Resume' : 'Pause motion')}</span></button>
  </>
}
