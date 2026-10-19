'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import Script from 'next/script'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MessageCircle, X } from 'lucide-react'
import { localizedPath, type Locale } from '@/lib/i18n'

const baseUrl = 'https://app.ask-innovation.com'
// Public website inbox identifier supplied with the embed, not an API credential.
const websiteToken = 'mU6WbuBjTPvyeZjG8T86Xh87'

type Chatwoot = {
  hasLoaded: boolean
  isOpen: boolean
  toggle: (state: 'open' | 'close') => void
  setLocale: (locale: string) => void
  setColorScheme: (scheme: 'dark') => void
}

declare global {
  interface Window {
    chatwootSettings?: Record<string, unknown>
    chatwootSDK?: { run: (settings: { websiteToken: string; baseUrl: string }) => void }
    $chatwoot?: Chatwoot
  }
}

export function ChatWidget({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  const pathname = usePathname()
  const launcher = useRef<HTMLDivElement>(null)
  const pendingOpen = useRef(false)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [opening, setOpening] = useState(false)
  const [open, setOpen] = useState(false)
  const [colors, setColors] = useState({ background: '#84ffca', foreground: '#0b2119' })
  const title = fr ? 'Discutons ensemble' : 'Talk with us'

  const ready = useCallback(() => {
    const chat = window.$chatwoot
    if (!chat?.hasLoaded) return
    const frame = document.getElementById('chatwoot_live_chat_widget')
    if (frame) frame.title = locale === 'fr' ? 'Discussion avec ASK Innovation' : 'Chat with ASK Innovation'
    chat.setLocale(locale)
    chat.setColorScheme('dark')
    setStatus('ready')
    setOpening(false)
    setOpen(chat.isOpen)
    if (pendingOpen.current) { pendingOpen.current = false; chat.toggle('open') }
  }, [locale])

  const initialize = () => {
    window.chatwootSettings = {
      position: 'right', type: 'expanded_bubble', launcherTitle: title,
      locale, useBrowserLanguage: false, darkMode: 'dark',
      // The host-rendered launcher supplies adaptive colors and accessible controls.
      hideMessageBubble: true, showUnreadMessagesDialog: false,
    }
    window.chatwootSDK?.run({ websiteToken, baseUrl })
    ready()
  }

  useEffect(() => {
    let focusFrame = 0
    const opened = () => {
      setOpen(true)
      setOpening(false)
      document.getElementById('chatwoot_live_chat_widget')?.focus()
    }
    const closed = () => {
      setOpen(false)
      // The SDK first restores its hidden native launcher; restore ours afterwards.
      focusFrame = requestAnimationFrame(() => launcher.current?.querySelector('button')?.focus({ preventScroll: true }))
    }
    const failed = () => { setStatus('error'); setOpening(false); pendingOpen.current = false }
    window.addEventListener('chatwoot:ready', ready)
    window.addEventListener('chatwoot:opened', opened)
    window.addEventListener('chatwoot:closed', closed)
    window.addEventListener('chatwoot:error', failed)
    const timeout = window.setTimeout(() => { if (!window.$chatwoot?.hasLoaded) failed() }, 20000)
    ready()
    return () => {
      window.clearTimeout(timeout)
      cancelAnimationFrame(focusFrame)
      window.removeEventListener('chatwoot:ready', ready)
      window.removeEventListener('chatwoot:opened', opened)
      window.removeEventListener('chatwoot:closed', closed)
      window.removeEventListener('chatwoot:error', failed)
    }
  }, [ready])

  useEffect(() => {
    if (open || !launcher.current) return
    let frame = 0
    let point = { x: 0, y: 0 }
    const sample = () => {
      frame = 0
      const under = document.elementsFromPoint(point.x, point.y).find(element => !element.closest('[data-ask-chat-ui], #cw-widget-holder, .woot--bubble-holder'))
      if (!under) return
      // Match the section field, rather than a small image or card beneath the button.
      let surface: Element | null = under.closest('section, footer, header') || under
      let style = getComputedStyle(surface)
      const accent = style.getPropertyValue('--ask-chat-accent').trim() || '#84ffca'
      while (surface.parentElement && (style.backgroundColor === 'rgba(0, 0, 0, 0)' || style.backgroundColor === 'transparent')) {
        surface = surface.parentElement
        style = getComputedStyle(surface)
      }
      const rgb = style.backgroundColor.match(/[\d.]+/g)?.slice(0, 3).map(Number) || [0, 0, 0]
      const light = (rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722) > 165
      const next = light ? { background: '#182735', foreground: '#edf2f8' } : { background: accent, foreground: '#0b2119' }
      setColors(previous => previous.background === next.background && previous.foreground === next.foreground ? previous : next)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(sample) }
    const measure = () => {
      const element = launcher.current
      if (!element) return
      const bounds = element.getBoundingClientRect()
      point = { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 }
      schedule()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(launcher.current)
    observer.observe(document.body)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', measure) }
  }, [pathname, locale, open])

  return <>
    <Script id="ask-chatwoot-sdk" src={`${baseUrl}/packs/js/sdk.js`} strategy="lazyOnload" onReady={initialize} onError={() => { setStatus('error'); setOpening(false) }} />
    <div ref={launcher} data-ask-chat-ui className="ask-chat-launcher" data-open={open} style={{ '--chat-background': colors.background, '--chat-foreground': colors.foreground } as CSSProperties}>
      {status === 'error'
        ? <Link className="ask-chat-button" href={localizedPath(locale, 'contact')} title={fr ? 'Le chat est indisponible. Contactez notre équipe.' : 'Chat is unavailable. Contact our team.'}><MessageCircle size={21} aria-hidden="true" /><span>{fr ? 'Nous écrire' : 'Contact us'}</span></Link>
        : <button type="button" className="ask-chat-button" aria-expanded={open} aria-controls={status === 'ready' ? 'chatwoot_live_chat_widget' : undefined} aria-busy={opening} onClick={() => {
          if (window.$chatwoot?.hasLoaded) window.$chatwoot.toggle(open ? 'close' : 'open')
          else { pendingOpen.current = true; setOpening(true) }
        }}>{open ? <X size={21} aria-hidden="true" /> : <MessageCircle size={21} aria-hidden="true" />}<span>{opening ? (fr ? 'Chargement du chat…' : 'Loading chat…') : open ? (fr ? 'Fermer le chat' : 'Close chat') : title}</span></button>}
    </div>
  </>
}
