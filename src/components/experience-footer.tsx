import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { featuresPath, industryPath, localizedPath, type Locale } from '@/lib/i18n'

export function ExperienceFooter({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <footer className="signal-footer"><div className="signal-footer-top"><span>{fr ? 'L’IA. AVEC UNE DIMENSION HUMAINE.' : 'ARTIFICIAL INTELLIGENCE. HUMAN CONNECTION.'}</span><a href="mailto:front@ask-innovation.com">front@ask-innovation.com<ArrowUpRight size={17} aria-hidden="true" /></a></div><div className="signal-footer-word" aria-hidden="true">ask<span>↗</span></div><div className="signal-footer-links"><nav aria-label={fr ? 'Navigation de pied de page' : 'Footer navigation'}><Link href={featuresPath(locale)}>{fr ? 'Le produit' : 'Product'}</Link><Link href={industryPath(locale)}>{fr ? 'Vos métiers' : 'Sectors'}</Link><Link href={localizedPath(locale, 'tarifs')}>{fr ? 'Les offres' : 'Plans'}</Link><Link href={localizedPath(locale, 'equipe')}>{fr ? 'L’équipe' : 'Team'}</Link><Link href={localizedPath(locale, 'blog')}>Journal</Link><Link href={localizedPath(locale, 'contact')}>Contact</Link></nav><a href="https://www.linkedin.com/company/ask-innovation/" target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={14} aria-hidden="true" /></a></div><div className="signal-footer-bottom"><span>© {new Date().getFullYear()} ASK Innovation</span><span>Paris-Saclay, France</span><nav aria-label={fr ? 'Informations légales' : 'Legal information'}>{[
    { slug: 'notice', label: fr ? 'Mentions légales' : 'Legal' },
    { slug: 'privacy', label: fr ? 'Confidentialité' : 'Privacy' },
    { slug: 'terms', label: fr ? 'Conditions' : 'Terms' },
    { slug: 'cookies', label: 'Cookies' },
    { slug: 'refunds', label: fr ? 'Remboursements' : 'Refunds' },
  ].map(item => <Link key={item.slug} href={localizedPath(locale, `legal/${item.slug}`)}>{item.label}</Link>)}</nav></div></footer>
}
