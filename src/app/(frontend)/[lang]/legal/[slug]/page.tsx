import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { isLocale, languageAlternates, localizedPath, type Locale } from '@/lib/i18n'
import { legalDetails as info, legalIncomplete } from '@/lib/legal'
import { slugs, type Slug } from '@/lib/legal-content'
import { getLegalPageCopy } from '@/lib/cms'
import { RichText } from '@/components/rich-text'

type Props = { params: Promise<{ lang: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  if (!isLocale(lang) || !slugs.includes(slug as Slug)) return {}
  const page = await getLegalPageCopy(lang, slug as Slug)
  return { title: page.title, description: page.introduction, robots: legalIncomplete ? { index: false, follow: true } : undefined, alternates: { canonical: `/${lang}/legal/${slug}`, languages: languageAlternates(`legal/${slug}`) } }
}

export default async function LegalPage({ params }: Props) {
  const { lang, slug } = await params
  if (!isLocale(lang) || !slugs.includes(slug as Slug)) notFound()
  const page = await getLegalPageCopy(lang, slug as Slug)
  const fr = lang === 'fr'
  const showDraftBanner = legalIncomplete && slug !== 'notice' && slug !== 'privacy'
  return <article className="legal-page"><div className="wrap">
    <Link href={localizedPath(lang)} className="legal-back">← {fr ? 'Retour à l’accueil' : 'Back to home'}</Link>
    <span className="eyebrow"><span className="asterisk">✳</span> ASK / {fr ? 'INFORMATIONS' : 'INFORMATION'}</span>
    <h1>{page.title}</h1><p className="legal-intro">{page.introduction}</p>
    {showDraftBanner && <div className="legal-draft" role="note"><strong>{fr ? 'Document de travail — à valider avant publication définitive' : 'Working draft — requires review before final publication'}</strong><p>{fr ? 'Les informations juridiques de l’entreprise, de l’hébergeur, les durées de conservation et les CGV consommateurs ne sont pas encore toutes confirmées. Faites vérifier ces pages par un professionnel du droit français avant leur mise en ligne définitive.' : 'Company and hosting details, retention periods and consumer sales terms are not yet fully confirmed. Have these pages reviewed by a qualified French legal professional before final launch.'}</p></div>}
    {'body' in page ? <div className="legal-blocks legal-rich-text"><RichText value={page.body} /></div> : <div className="legal-blocks">{page.blocks.map((block) => <section key={block.heading}><h2>{block.heading}</h2>{block.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{block.items && <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>}</section>)}</div>}
    <div className="legal-end"><span>{fr ? 'Une question sur ces informations ?' : 'Questions about this information?'}</span><a href={`mailto:${info.privacyEmail}`}>{info.privacyEmail}<ArrowUpRight size={17} /></a></div>
  </div></article>
}
