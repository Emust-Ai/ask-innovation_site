'use client'

import { Fragment, useEffect, useState } from 'react'
import { heroScrambleFrame } from '@/lib/hero-scramble'
import styles from './product-hero.module.css'

export function HeroScrambleText({ text, animate, className, replayKey, duration = 720 }: { text: string; animate: boolean; className: string; replayKey?: number; duration?: number }) {
  const [frame, setFrame] = useState({ text, letters: heroScrambleFrame(text, 1) })

  useEffect(() => {
    if (!animate) return
    let request = 0
    let start: number | undefined
    let lastTick = -1
    const update = (now: number) => {
      start ??= now
      const progress = Math.min(1, (now - start) / duration)
      const tick = Math.floor((now - start) / 40)
      if (tick !== lastTick || progress === 1) {
        lastTick = tick
        setFrame({ text, letters: heroScrambleFrame(text, document.hidden ? 1 : progress, tick) })
      }
      if (progress < 1 && !document.hidden) request = window.requestAnimationFrame(update)
    }
    request = window.requestAnimationFrame(update)
    return () => window.cancelAnimationFrame(request)
  }, [text, animate, replayKey, duration])

  const letters = !animate ? heroScrambleFrame(text, 1) : frame.text === text ? frame.letters : heroScrambleFrame(text, 0)
  let offset = 0
  return <span className={className} data-scramble data-target-text={text} data-scrambling={letters.some(letter => letter.phase !== 'resolved')}>
    <span className={styles.screenReaderText}>{text}</span>
    <span aria-hidden="true">{text.split(' ').map((word, wordIndex) => {
      const start = offset
      offset += Array.from(word).length + 1
      return <Fragment key={wordIndex}>{wordIndex > 0 && ' '}<span className={styles.scrambleWord}>{Array.from(word).map((letter, index) => <span className={styles.scrambleLetter} key={index} data-phase={letters[start + index].phase}><span className={styles.letterWidth}>{letter}</span><span className={styles.letterGlyph}>{letters[start + index].glyph}</span></span>)}</span></Fragment>
    })}</span>
  </span>
}
