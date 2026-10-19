'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, HeartPulse, House, LayoutDashboard, MessagesSquare, ShoppingBag, UsersRound } from 'lucide-react'
import { demoUrl, featuresPath, industryPath, localizedPath, type Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'

export function ExperienceHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const header = useRef<HTMLElement>(null)
  const id = useId()
  const [open, setOpen] = useState<'product' | 'sectors' | 'language' | null>(null)
  const fr = locale === 'fr'
  const nextLocale = fr ? 'en' : 'fr'
  const sectorBase = industryPath(locale)
  const otherPath = pathname === featuresPath(locale) ? featuresPath(nextLocale) : pathname === sectorBase || pathname.startsWith(`${sectorBase}/`) ? industryPath(nextLocale, pathname.slice(sectorBase.length).replace(/^\//, '')) : pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${nextLocale}`)
  const links = [
    { label: fr ? 'À propos' : 'About', href: localizedPath(locale, 'a-propos') },
    { label: fr ? 'Offres' : 'Plans', href: localizedPath(locale, 'tarifs') },
    { label: 'Journal', href: localizedPath(locale, 'blog') },
  ]
  const groups = [
    { key: 'product' as const, label: fr ? 'Produit' : 'Product', all: featuresPath(locale), items: [
      { label: fr ? 'Tous vos canaux' : 'Your channels', href: `${featuresPath(locale)}#channels`, icon: MessagesSquare },
      { label: fr ? 'IA & relais humain' : 'AI & human handoff', href: `${featuresPath(locale)}#assistance`, icon: UsersRound },
      { label: fr ? 'Tableau de bord' : 'Dashboard', href: `${featuresPath(locale)}#workspace`, icon: LayoutDashboard },
    ] },
    { key: 'sectors' as const, label: fr ? 'Métiers' : 'Sectors', all: sectorBase, items: [
      { label: fr ? 'Santé' : 'Healthcare', href: industryPath(locale, 'healthcare'), icon: HeartPulse },
      { label: 'E-commerce', href: industryPath(locale, 'ecommerce'), icon: ShoppingBag },
      { label: fr ? 'Immobilier' : 'Real estate', href: industryPath(locale, 'real-estate'), icon: House },
    ] },
  ]

  useEffect(() => {
    if (!open) return
    const dismiss = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(null) }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  return <header ref={header} className="signal-header" onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null) }} onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      const trigger = header.current?.querySelector<HTMLButtonElement>(`[data-dropdown="${open}"]`)
      setOpen(null)
      trigger?.focus()
    }
  }}>
    <Link href={`/${locale}`} onClick={() => setOpen(null)} className="signal-brand" aria-label={fr ? 'ASK Innovation — Accueil' : 'ASK Innovation — Home'}><AskMark /><span>ask<span className="signal-brand-dot">.</span><small>innovation</small></span></Link>
    <nav className="signal-desktop-nav" aria-label={fr ? 'Navigation principale' : 'Main navigation'}>
      {groups.map(group => <div className="signal-dropdown" key={group.key}>
        <button type="button" className="signal-dropdown-trigger" data-dropdown={group.key} aria-expanded={open === group.key} aria-controls={`${id}-${group.key}`} onClick={() => setOpen(open === group.key ? null : group.key)}>{group.label}<ChevronDown size={13} aria-hidden="true" /></button>
        {open === group.key && <div className="signal-dropdown-panel" id={`${id}-${group.key}`}><ul>{group.items.map(item => <li key={item.href}><Link href={item.href} onClick={() => setOpen(null)}><item.icon size={19} strokeWidth={1.6} aria-hidden="true" />{item.label}<ArrowUpRight size={13} aria-hidden="true" /></Link></li>)}</ul><Link className="signal-dropdown-all" href={group.all} onClick={() => setOpen(null)}>{fr ? 'Tout découvrir' : 'Discover all'}<ArrowUpRight size={16} aria-hidden="true" /></Link></div>}
      </div>)}
      {links.map(link => <Link key={link.href} onClick={() => setOpen(null)} aria-current={pathname === link.href ? 'page' : undefined} href={link.href}>{link.label}</Link>)}
    </nav>
    <div className="signal-header-actions"><div className="signal-dropdown signal-language-dropdown"><button type="button" className="signal-dropdown-trigger signal-language" data-dropdown="language" aria-label={fr ? 'FR — Choisir la langue' : 'EN — Choose language'} aria-expanded={open === 'language'} aria-controls={`${id}-language`} onClick={() => setOpen(open === 'language' ? null : 'language')}>{fr ? 'FR' : 'EN'}<ChevronDown size={12} aria-hidden="true" /></button>{open === 'language' && <div className="signal-dropdown-panel signal-language-panel" id={`${id}-language`}><ul>{(['fr', 'en'] as const).map(code => <li key={code}><Link href={code === locale ? pathname : otherPath} hrefLang={code} lang={code} aria-current={code === locale ? 'true' : undefined} onClick={() => setOpen(null)}>{code === 'fr' ? 'Français' : 'English'}{code === locale && <Check size={14} aria-hidden="true" />}</Link></li>)}</ul></div>}</div><a className="signal-header-demo" href={demoUrl} target="_blank" rel="noopener noreferrer">{fr ? 'Parlons-en' : 'Let’s talk'}<ArrowUpRight size={16} aria-hidden="true" /></a></div>
  </header>
}
