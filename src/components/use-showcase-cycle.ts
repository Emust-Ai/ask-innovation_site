'use client'

import { useEffect, useRef, useState } from 'react'
import { useAskMotion } from './redesign-motion'

export function useShowcaseCycle(count: number, duration: number) {
  const root = useRef<HTMLDivElement>(null)
  const { running } = useAskMotion()
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(0)
  const [manual, setManual] = useState(false)
  const playing = running && visible && !manual

  useEffect(() => {
    const element = root.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .15 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setActive(index => (index + 1) % count), duration)
    return () => clearInterval(timer)
  }, [count, duration, playing])

  return {
    root, active, playing, manual,
    select: (index: number) => { setActive(index); setManual(true) },
    resume: () => { setManual(false); setActive(index => (index + 1) % count) },
  }
}
