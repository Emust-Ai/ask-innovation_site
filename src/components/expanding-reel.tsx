'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { shouldPlayFilm } from '@/lib/motion-preferences'

export function ExpandingReel({ locale }: { locale: Locale }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const manualPause = useRef(false)
  const manualPlay = useRef(false)
  const syncRef = useRef<() => void>(() => {})
  useEffect(() => {
    const video = videoRef.current
    const root = video?.closest<HTMLElement>('[data-signal-experience]')
    if (!video || !root) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const sync = () => {
      const globallyPaused = root.dataset.paused === 'true'
      setBlocked(globallyPaused)
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
      const canPlay = shouldPlayFilm({ visible, pageHidden: document.hidden, globallyPaused, overlayOpen: !!document.querySelector('dialog[open]'), userPaused: manualPause.current, reducedMotion: preference.matches, saveData: !!saveData, userRequested: manualPlay.current })
      if (canPlay) void video.play().catch(() => setPlaying(false))
      else video.pause()
    }
    syncRef.current = sync
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .15; sync() }, { threshold: [0, .15] })
    observer.observe(video)
    root.addEventListener('connectionpause', sync)
    document.addEventListener('visibilitychange', sync)
    document.addEventListener('experienceoverlay', sync)
    preference.addEventListener('change', sync)
    return () => { syncRef.current = () => {}; video.pause(); observer.disconnect(); root.removeEventListener('connectionpause', sync); document.removeEventListener('visibilitychange', sync); document.removeEventListener('experienceoverlay', sync); preference.removeEventListener('change', sync) }
  }, [])
  const toggle = () => {
    const video = videoRef.current
    if (!video || blocked) return
    manualPause.current = !video.paused
    manualPlay.current = video.paused
    syncRef.current()
  }
  return <section className="connection-reel" data-expanding-reel data-drawing-section="reel" aria-label={locale === 'fr' ? 'Film visuel ASK' : 'ASK visual film'}><div className="connection-reel-sticky"><div className="connection-film"><video ref={videoRef} muted loop playsInline preload="none" poster="/experience/connection-poster.jpg" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label={locale === 'fr' ? 'Film abstrait original : des rubans de lumière se rejoignent' : 'Original abstract film: ribbons of light coming together'}><source src="/experience/connection-film.webm" type="video/webm" /></video><div className="connection-film-shade" /><div className="connection-film-top"><span>ASK / IN MOTION</span><span>{locale === 'fr' ? 'ÉTUDE VISUELLE ORIGINALE' : 'ORIGINAL VISUAL STUDY'}</span></div><div className="connection-film-title">{locale === 'fr' ? <>La beauté<br />du lien.</> : <>The beauty<br />of connection.</>}</div><button className="connection-film-control" type="button" onClick={toggle} disabled={blocked} title={blocked ? (locale === 'fr' ? 'Reprenez les animations pour lire le film' : 'Resume motion to play the film') : undefined} aria-label={locale === 'fr' ? (playing ? 'Mettre le film en pause' : 'Lire le film') : (playing ? 'Pause film' : 'Play film')}>{playing ? <Pause size={22} aria-hidden="true" /> : <Play size={22} aria-hidden="true" />}</button></div><span className="connection-reel-caption">{locale === 'fr' ? 'CONTINUEZ À DÉFILER. CHANGEZ DE PERSPECTIVE.' : 'KEEP SCROLLING. SEE THE BIGGER PICTURE.'}</span></div></section>
}
