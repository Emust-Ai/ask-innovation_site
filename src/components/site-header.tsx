'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { demoUrl, featuresPath, industryPath, languages, locales, localizedPath, ui, type Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'
import { ThemeToggle } from './theme-toggle'

export function Brand({ locale, light = false }: { locale: Locale; light?: boolean }) {
  return <Link href={`/${locale}`} className={`brand ${light ? 'brand-light' : ''}`}>
    <AskMark className="brand-symbol" />
    <span className="brand-name">ask<span className="brand-dot">.</span><small>innovation</small></span>
  </Link>
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = ui[locale]
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [solutions, setSolutions] = useState(false)
  const nav = [
    { label: t.nav.features, href: featuresPath(locale) },
    { label: t.nav.about, href: localizedPath(locale, 'a-propos') },
    { label: t.nav.pricing, href: localizedPath(locale, 'tarifs') },
    { label: t.nav.blog, href: localizedPath(locale, 'blog') },
  ]
  const switchTo = (next: Locale) => {
    if (pathname === featuresPath(locale)) return featuresPath(next)
    const currentBase = `/${locale}/${locale === 'fr' ? 'metiers' : 'sectors'}`
    if (pathname === currentBase || pathname.startsWith(`${currentBase}/`)) return industryPath(next, pathname.slice(currentBase.length).replace(/^\//, ''))
    return pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${next}`) || `/${next}`
  }

  return <header className="site-header">
    <div className="header-inner wrap">
      <Brand locale={locale} />
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-dropdown">
          <Link href={industryPath(locale)} className="nav-link">{t.nav.services} <ChevronDown size={13} strokeWidth={2} /></Link>
          <div className="dropdown-panel">
            {(['healthcare','ecommerce','real-estate','travel-hospitality'] as const).map((slug, index) => <Link key={slug} href={industryPath(locale, slug)}><span>0{index + 1}</span><strong>{({ healthcare: locale === 'fr' ? 'Santé' : 'Healthcare', ecommerce: 'E-commerce', 'real-estate': locale === 'fr' ? 'Immobilier' : 'Real Estate', 'travel-hospitality': locale === 'fr' ? 'Tourisme' : 'Hospitality' })[slug]}</strong><ArrowUpRight size={15} /></Link>)}
            <Link href={industryPath(locale)}><span>↗</span><strong>{locale === 'fr' ? 'Tous les métiers' : 'All sectors'}</strong><ArrowUpRight size={15} /></Link>
          </div>
        </div>
        {nav.map((item) => <Link className="nav-link" href={item.href} key={item.href}>{item.label}</Link>)}
      </nav>
      <div className="header-actions">
        <ThemeToggle locale={locale} />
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
      {solutions && <div className="mobile-subnav"><Link onClick={() => setOpen(false)} href={industryPath(locale)}>{locale === 'fr' ? 'Tous les métiers' : 'All sectors'}</Link><Link onClick={() => setOpen(false)} href={industryPath(locale, 'healthcare')}>{locale === 'fr' ? 'Santé' : 'Healthcare'}</Link><Link onClick={() => setOpen(false)} href={industryPath(locale, 'ecommerce')}>E-commerce</Link><Link onClick={() => setOpen(false)} href={industryPath(locale, 'real-estate')}>{locale === 'fr' ? 'Immobilier' : 'Real Estate'}</Link></div>}
      {[...nav, { label: t.nav.team, href: localizedPath(locale, 'equipe') }, { label: t.nav.contact, href: localizedPath(locale, 'contact') }].map((item) => <Link onClick={() => setOpen(false)} href={item.href} key={item.href}>{item.label}<ArrowUpRight size={18} /></Link>)}
      <div className="mobile-languages">{locales.map((code) => <Link onClick={() => setOpen(false)} href={switchTo(code)} key={code}>{languages[code].label}</Link>)}</div>
    </nav>}
  </header>
}
