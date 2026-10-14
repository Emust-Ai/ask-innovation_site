'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import type { Locale } from '@/lib/i18n'

export function ThemeToggle({ locale }: { locale: Locale }) {
  const [dark, setDark] = useState(true)
  useEffect(() => {
    const sync = () => setDark(document.documentElement.dataset.theme !== 'light')
    sync()
    const onStorage = (event: StorageEvent) => {
      if (event.key !== 'ask-theme') return
      document.documentElement.dataset.theme = event.newValue === 'light' ? 'light' : 'dark'
      sync()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const label = locale === 'fr' ? 'Mode sombre' : 'Dark mode'
  const hint = locale === 'fr' ? (dark ? 'Passer au mode clair' : 'Passer au mode sombre') : (dark ? 'Switch to light mode' : 'Switch to dark mode')
  return <button type="button" className="theme-toggle" role="switch" aria-checked={dark} aria-label={label} title={hint} onClick={() => {
    const next = !dark
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
    setDark(next)
    try { localStorage.setItem('ask-theme', next ? 'dark' : 'light') } catch { /* Theme still works when storage is unavailable. */ }
  }}><Sun className="theme-sun" size={18} aria-hidden="true" /><span className="theme-toggle-track" aria-hidden="true"><span /></span><Moon className="theme-moon" size={17} aria-hidden="true" /></button>
}
