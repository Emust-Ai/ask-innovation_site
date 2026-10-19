'use client'

import { useEffect, useRef, useState } from 'react'

type Orbit = { key: string; x: number; y: number; width: number; height: number; circle: boolean; active: boolean }

// Rounded contours wrap the actual graphics, leaving the copy outside the dance.
function contour(width: number, height: number, inset: number, circle: boolean) {
  const x = inset, y = inset, w = width - inset * 2, h = height - inset * 2
  const rx = circle ? w / 2 : Math.min(70, w * .2)
  const ry = circle ? h / 2 : Math.min(70, h * .2)
  const k = .55228475
  return `M ${x + rx} ${y} H ${x + w - rx} C ${x + w - rx + rx * k} ${y} ${x + w} ${y + ry - ry * k} ${x + w} ${y + ry} V ${y + h - ry} C ${x + w} ${y + h - ry + ry * k} ${x + w - rx + rx * k} ${y + h} ${x + w - rx} ${y + h} H ${x + rx} C ${x + rx - rx * k} ${y + h} ${x} ${y + h - ry + ry * k} ${x} ${y + h - ry} V ${y + ry} C ${x} ${y + ry - ry * k} ${x + rx - rx * k} ${y} ${x + rx} ${y} Z`
}

export function DancingLines() {
  const ribbonRef = useRef<HTMLDivElement>(null)
  const [geometry, setGeometry] = useState({ width: 1, height: 0, orbits: [] as Orbit[] })
  useEffect(() => {
    const root = ribbonRef.current?.closest<HTMLElement>('[data-signal-experience]')
    if (!root) return
    const targets = ['.signal-voice-art'].flatMap(selector => {
      const element = root.querySelector<HTMLElement>(selector)
      return element ? [{ key: selector, element, circle: selector === '.signal-voice-art', active: false }] : []
    })
    let frame = 0
    let disposed = false
    const measure = () => {
      frame = 0
      if (disposed) return
      const orbits = targets.map(target => {
        // Layout offsets ignore the entrance and hover transforms, so the
        // artwork doesn't chase the interface while it animates.
        let x = 0, y = 0, node: HTMLElement | null = target.element
        while (node && node !== root) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent as HTMLElement | null }
        let width = target.element.offsetWidth, height = target.element.offsetHeight
        if (target.circle) {
          const diameter = target.element.querySelector<HTMLElement>('.signal-orbit')?.offsetWidth ?? Math.min(width, height)
          x += (width - diameter) / 2; y += (height - diameter) / 2
          width = diameter; height = diameter
        }
        const padding = window.innerWidth <= 700 ? 16 : 24
        return { key: target.key, x: x - padding, y: y - padding, width: width + padding * 2, height: height + padding * 2, circle: target.circle, active: target.active }
      })
      setGeometry({ width: root.offsetWidth, height: root.offsetHeight, orbits })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
    const resize = new ResizeObserver(schedule)
    resize.observe(root)
    for (const target of targets) resize.observe(target.element)
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const target = targets.find(item => item.element === entry.target)
        if (target) target.active = entry.isIntersecting
      }
      schedule()
    })
    for (const target of targets) visibility.observe(target.element)
    measure()
    void document.fonts.ready.then(() => { if (!disposed) schedule() })
    return () => { disposed = true; cancelAnimationFrame(frame); resize.disconnect(); visibility.disconnect() }
  }, [])

  return <div ref={ribbonRef} className="dancing-lines" aria-hidden="true" style={{ height: geometry.height }}>
    {geometry.height > 0 && <svg viewBox={`0 0 ${geometry.width} ${geometry.height}`} preserveAspectRatio="none">
      {geometry.orbits.map(orbit => <svg key={orbit.key} x={orbit.x} y={orbit.y} width={orbit.width} height={orbit.height} viewBox={`0 0 ${orbit.width} ${orbit.height}`} className="dancing-orbit" data-active={orbit.active}>
        <path className="dancing-line-a" pathLength="100" d={contour(orbit.width, orbit.height, 3, orbit.circle)} />
        <path className="dancing-line-b" pathLength="100" d={contour(orbit.width, orbit.height, 13, orbit.circle)} />
      </svg>)}
    </svg>}
  </div>
}
