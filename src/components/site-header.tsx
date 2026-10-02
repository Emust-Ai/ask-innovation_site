'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { demoUrl, languages, locales, localizedPath, ui, type Locale } from '@/lib/i18n'

export function Brand({ locale, light = false }: { locale: Locale; light?: boolean }) {
  return <Link href={`/${locale}`} className={`brand ${light ? 'brand-light' : ''}`}>
    <span className="brand-symbol" aria-hidden="true"><span /><span /><span /></span>
    <span className="brand-name">ask<span className="brand-dot">.</span><small>innovation</small></span>
  </Link>
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = ui[locale]
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [solutions, setSolutions] = useState(false)
  const nav = [
    { label: t.nav.about, href: localizedPath(locale, 'a-propos') },
    { label: t.nav.pricing, href: localizedPath(locale, 'tarifs') },
    { label: t.nav.blog, href: localizedPath(locale, 'blog') },
  ]
  const switchTo = (next: Locale) => pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${next}`) || `/${next}`

  return <header className="site-header">
    <div className="header-inner wrap">
      <Brand locale={locale} />
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-dropdown">
          <Link href={localizedPath(locale, 'nos-services')} className="nav-link">{t.nav.services} <ChevronDown size={13} strokeWidth={2} /></Link>
          <div className="dropdown-panel">
            <Link href={localizedPath(locale, 'services/ask-mee')}><span>01</span><strong>Ask Mee</strong><ArrowUpRight size={15} /></Link>
            <Link href={localizedPath(locale, 'services/ask-24')}><span>02</span><strong>Ask 24</strong><ArrowUpRight size={15} /></Link>
            <Link href={localizedPath(locale, 'services/ev-24')}><span>03</span><strong>EV 24</strong><ArrowUpRight size={15} /></Link>
          </div>
        </div>
        {nav.map((item) => <Link className="nav-link" href={item.href} key={item.href}>{item.label}</Link>)}
      </nav>
      <div className="header-actions">
        <div className="language-control" aria-label={t.language}>
          <button className="lang-current" type="button" aria-label={`${t.language}: ${languages[locale].label}`}>{languages[locale].short} <ChevronDown size={12} /></button>
          <div className="language-list">{locales.map((code) => <Link key={code} href={switchTo(code)} hrefLang={code} aria-current={code === locale ? 'page' : undefined}>{languages[code].label}</Link>)}</div>
        </div>
        <a className="button button-dark header-demo" href={demoUrl} target="_blank" rel="noopener noreferrer">{t.demo} <ArrowUpRight size={16} /></a>
        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label={t.menu} aria-expanded={open}>{open ? <X size={26} /> : <Menu size={26} />}</button>
      </div>
    </div>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">
      <button onClick={() => setSolutions(!solutions)}>{t.nav.services}<ChevronDown size={18} /></button>
      {solutions && <div className="mobile-subnav"><Link onClick={() => setOpen(false)} href={localizedPath(locale, 'nos-services')}>{t.nav.services}</Link><Link onClick={() => setOpen(false)} href={localizedPath(locale, 'services/ask-mee')}>Ask Mee</Link><Link onClick={() => setOpen(false)} href={localizedPath(locale, 'services/ask-24')}>Ask 24</Link><Link onClick={() => setOpen(false)} href={localizedPath(locale, 'services/ev-24')}>EV 24</Link></div>}
      {[...nav, { label: t.nav.team, href: localizedPath(locale, 'equipe') }, { label: t.nav.contact, href: localizedPath(locale, 'contact') }].map((item) => <Link onClick={() => setOpen(false)} href={item.href} key={item.href}>{item.label}<ArrowUpRight size={18} /></Link>)}
      <div className="mobile-languages">{locales.map((code) => <Link onClick={() => setOpen(false)} href={switchTo(code)} key={code}>{languages[code].label}</Link>)}</div>
    </nav>}
  </header>
}
