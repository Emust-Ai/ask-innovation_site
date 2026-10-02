import Link from 'next/link'
import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Brand } from './site-header'
import { demoUrl, localizedPath, ui, type Locale } from '@/lib/i18n'

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = ui[locale]
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-top"><span className="eyebrow eyebrow-light"><span className="status-dot" /> {t.contactUs}</span><h2>{t.footer}</h2><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{t.demo}<ArrowUpRight size={19} /></a></div>
      <div className="footer-grid">
        <div className="footer-brand"><Brand locale={locale} light /><p>{t.footerSub}</p><a href="mailto:front@ask-innovation.com">front@ask-innovation.com <MoveUpRight size={14} /></a></div>
        <div><span className="footer-column-title">{t.solutions}</span><Link href={localizedPath(locale, 'services/ask-mee')}>Ask Mee</Link><Link href={localizedPath(locale, 'services/ask-24')}>Ask 24</Link><Link href={localizedPath(locale, 'services/ev-24')}>EV 24</Link><Link href={localizedPath(locale, 'nos-services')}>{t.nav.services}</Link></div>
        <div><span className="footer-column-title">{t.company}</span><Link href={localizedPath(locale, 'a-propos')}>{t.nav.about}</Link><Link href={localizedPath(locale, 'equipe')}>{t.nav.team}</Link><Link href={localizedPath(locale, 'tarifs')}>{t.nav.pricing}</Link><Link href={localizedPath(locale, 'blog')}>{t.nav.blog}</Link><Link href={localizedPath(locale, 'contact')}>{t.nav.contact}</Link></div>
        <div><span className="footer-column-title">{t.legal}</span><a href="https://www.linkedin.com/company/ask-innovation/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href="https://app.ask-innovation.com/hc/ask-innovation-Docs/articles/1779387898-ask-innovation-privacy-policy" target="_blank" rel="noopener noreferrer">{t.privacy} <ArrowUpRight size={13} /></a><a href="https://app.ask-innovation.com/hc/ask-innovation-Docs/articles/1779387566-ask-innovation-terms-of-service-to_s" target="_blank" rel="noopener noreferrer">{t.terms} <ArrowUpRight size={13} /></a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Ask Innovation. {t.rights}</span><span>Paris-Saclay, France <span className="footer-spark">✳</span> Made for better conversations.</span></div>
    </div>
  </footer>
}
