import Link from 'next/link'
import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Brand } from './site-header'
import { demoUrl, featuresPath, industryPath, localizedPath, ui, type Locale } from '@/lib/i18n'

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = ui[locale]
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-top"><span className="eyebrow eyebrow-light"><span className="status-dot" /> {t.contactUs}</span><h2>{t.footer}</h2><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{t.demo}<ArrowUpRight size={19} /></a></div>
      <div className="footer-grid">
        <div className="footer-brand"><Brand locale={locale} light /><p>{t.footerSub}</p><a href="mailto:front@ask-innovation.com">front@ask-innovation.com <MoveUpRight size={14} /></a></div>
        <div><span className="footer-column-title">{t.solutions}</span><Link href={industryPath(locale, 'healthcare')}>{locale === 'fr' ? 'Santé' : 'Healthcare'}</Link><Link href={industryPath(locale, 'ecommerce')}>E-commerce</Link><Link href={industryPath(locale, 'real-estate')}>{locale === 'fr' ? 'Immobilier' : 'Real Estate'}</Link><Link href={industryPath(locale)}>{locale === 'fr' ? 'Tous les métiers' : 'All sectors'}</Link></div>
        <div><span className="footer-column-title">{t.company}</span><Link href={featuresPath(locale)}>{t.nav.features}</Link><Link href={localizedPath(locale, 'a-propos')}>{t.nav.about}</Link><Link href={localizedPath(locale, 'equipe')}>{t.nav.team}</Link><Link href={localizedPath(locale, 'tarifs')}>{t.nav.pricing}</Link><Link href={localizedPath(locale, 'blog')}>{t.nav.blog}</Link><Link href={localizedPath(locale, 'contact')}>{t.nav.contact}</Link></div>
        <div><span className="footer-column-title">{t.legal}</span><Link href={localizedPath(locale, 'legal/notice')}>{t.notice}</Link><Link href={localizedPath(locale, 'legal/privacy')}>{t.privacy}</Link><Link href={localizedPath(locale, 'legal/terms')}>{t.terms}</Link><Link href={localizedPath(locale, 'legal/cookies')}>{t.cookies}</Link><Link href={localizedPath(locale, 'legal/refunds')}>{t.refunds}</Link><a href="https://www.linkedin.com/company/ask-innovation/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Ask Innovation. {t.rights}</span><span>Paris-Saclay, France <span className="footer-spark">✳</span> Made for better conversations.</span></div>
    </div>
  </footer>
}
