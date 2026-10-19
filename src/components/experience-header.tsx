'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Minus, Plus, X } from 'lucide-react'
import { demoUrl, featuresPath, industryPath, localizedPath, type Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'

export function ExperienceHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDialogElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const fr = locale === 'fr'
  const nextLocale = fr ? 'en' : 'fr'
  const sectorBase = industryPath(locale)
  const otherPath = pathname === featuresPath(locale) ? featuresPath(nextLocale) : pathname === sectorBase || pathname.startsWith(`${sectorBase}/`) ? industryPath(nextLocale, pathname.slice(sectorBase.length).replace(/^\//, '')) : pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${nextLocale}`)
  const links = [
    { label: fr ? 'L’expérience' : 'The experience', href: `/${locale}` },
    { label: fr ? 'Le produit' : 'The product', href: featuresPath(locale) },
    { label: fr ? 'Vos métiers' : 'Your world', href: industryPath(locale) },
    { label: fr ? 'À propos' : 'About ASK', href: localizedPath(locale, 'a-propos') },
    { label: fr ? 'Les offres' : 'Plans', href: localizedPath(locale, 'tarifs') },
    { label: fr ? 'Le journal' : 'Journal', href: localizedPath(locale, 'blog') },
  ]

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const dialog = menuRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) { dialog.close(); toggleRef.current?.focus() }
    document.dispatchEvent(new Event('experienceoverlay'))
    const previous = document.body.style.overflow
    if (open) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [open])

  return <>
    <header className="signal-header"><Link href={`/${locale}`} className="signal-brand"><AskMark /><span>ask<span className="signal-brand-dot">.</span><small>innovation</small></span></Link><nav className="signal-desktop-nav" aria-label={fr ? 'Navigation principale' : 'Main navigation'}><Link aria-current={pathname === featuresPath(locale) ? 'page' : undefined} href={featuresPath(locale)}>{fr ? 'Le produit' : 'The product'}</Link><Link aria-current={pathname === sectorBase || pathname.startsWith(`${sectorBase}/`) ? 'page' : undefined} href={sectorBase}>{fr ? 'Vos métiers' : 'Your world'}</Link><Link aria-current={pathname === localizedPath(locale, 'a-propos') ? 'page' : undefined} href={localizedPath(locale, 'a-propos')}>{fr ? 'À propos' : 'About ASK'}</Link></nav><div className="signal-header-actions"><Link className="signal-language" href={otherPath} hrefLang={nextLocale} aria-label={fr ? 'Switch to English' : 'Passer en français'}>{fr ? 'EN' : 'FR'}</Link><a className="signal-header-demo" href={demoUrl} target="_blank" rel="noopener noreferrer">{fr ? 'Parlons-en' : 'Let’s talk'}<ArrowUpRight size={16} aria-hidden="true" /></a><button ref={toggleRef} className="signal-menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="signal-menu"><span>Menu</span>{open ? <Minus size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}</button></div></header>
    <dialog ref={menuRef} id="signal-menu" className="signal-menu" onCancel={() => setOpen(false)} onClose={() => setOpen(false)} aria-label={fr ? 'Menu principal' : 'Main menu'}><div className="signal-menu-top"><span>ASK / {fr ? 'EXPLOREZ' : 'EXPLORE'}</span><button type="button" onClick={() => setOpen(false)} aria-label={fr ? 'Fermer le menu' : 'Close menu'}><X size={24} /></button></div><nav>{links.map((link, index) => <Link href={link.href} key={link.href} onClick={() => setOpen(false)}><small>0{index + 1}</small><span>{link.label}</span><ArrowUpRight size={36} aria-hidden="true" /></Link>)}</nav><div className="signal-menu-bottom"><a href="mailto:front@ask-innovation.com">front@ask-innovation.com<ArrowUpRight size={16} aria-hidden="true" /></a><Link href={otherPath} onClick={() => setOpen(false)}>{fr ? 'English' : 'Français'}</Link></div></dialog>
  </>
}
