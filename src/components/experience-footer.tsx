import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { featuresPath, industryPath, localizedPath, type Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'

export function ExperienceFooter({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <footer className="signal-footer"><div className="signal-footer-top"><Link href={`/${locale}`} className="signal-footer-brand" aria-label={fr ? 'ASK Innovation — Accueil' : 'ASK Innovation — Home'}><AskMark /><span>ask<span>.</span><small>innovation</small></span></Link><p>{fr ? 'L’IA, avec une dimension humaine.' : 'Artificial intelligence. Human connection.'}</p><a href="mailto:front@ask-innovation.com">front@ask-innovation.com<ArrowUpRight size={17} aria-hidden="true" /></a></div><div className="signal-footer-links"><nav aria-label={fr ? 'Navigation de pied de page' : 'Footer navigation'}><Link href={featuresPath(locale)}>{fr ? 'Produit' : 'Product'}</Link><Link href={industryPath(locale)}>{fr ? 'Métiers' : 'Sectors'}</Link><Link href={localizedPath(locale, 'tarifs')}>{fr ? 'Offres' : 'Plans'}</Link><Link href={localizedPath(locale, 'blog')}>Journal</Link><Link href={localizedPath(locale, 'contact')}>Contact</Link></nav><a href="https://www.linkedin.com/company/ask-innovation/" target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={14} aria-hidden="true" /></a></div><div className="signal-footer-bottom"><span>© {new Date().getFullYear()} ASK Innovation</span><span>Paris-Saclay, France</span><nav aria-label={fr ? 'Informations légales' : 'Legal information'}>{[
    { slug: 'notice', label: fr ? 'Mentions légales' : 'Legal' },
    { slug: 'privacy', label: fr ? 'Confidentialité' : 'Privacy' },
    { slug: 'terms', label: fr ? 'Conditions' : 'Terms' },
    { slug: 'cookies', label: 'Cookies' },
    { slug: 'refunds', label: fr ? 'Remboursements' : 'Refunds' },
  ].map(item => <Link key={item.slug} href={localizedPath(locale, `legal/${item.slug}`)}>{item.label}</Link>)}</nav></div></footer>
}
