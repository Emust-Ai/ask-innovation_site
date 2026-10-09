import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { BlogPost } from '@/lib/cms'
import { localizedPath, ui, type Locale } from '@/lib/i18n'

export function SectionHeading({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><span className="section-kicker"><span>{number}</span><span className="kicker-rule" /></span><div className="section-heading-main"><div><span className="eyebrow eyebrow-small">{eyebrow}</span><h2>{title}</h2></div>{description && <p>{description}</p>}</div></div>
}

export function PageHero({ eyebrow, title, description, index }: { eyebrow: string; title: string; description: string; index?: string }) {
  return <section className="page-hero"><div className="wrap"><div className="eyebrow"><span className="asterisk">✳</span> {eyebrow}</div><h1>{title}</h1><div className="page-hero-bottom"><p>{description}</p><span>{index || 'ASK / INNOVATION'} <span className="hero-line" /> ↗</span></div></div></section>
}

export function ArticleCard({ post, locale, headingLevel = 'h3' }: { post: BlogPost; locale: Locale; headingLevel?: 'h2' | 'h3' }) {
  const cover = typeof post.cover === 'object' && post.cover !== null ? post.cover : null
  const date = post.publishedAt || post.createdAt
  const Heading = headingLevel
  return <Link href={localizedPath(locale, `blog/${encodeURIComponent(post.slug)}`)} className="article-card"><div className="article-image">{cover?.url && cover.rightsConfirmed && cover.alt ? <img src={cover.url} alt={cover.alt} /> : <div className="article-art" aria-hidden="true"><span>✳</span><span>ASK / BLOG</span></div>}<span className="article-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span></div><div className="article-meta"><span>{post.category || (locale === 'fr' ? 'IDÉES' : 'INSIGHTS')}</span><span>{date ? new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(date)) : ''}</span></div><Heading>{post.title}</Heading><p>{post.excerpt}</p><span className="article-read">{ui[locale].read} <ArrowUpRight size={16} /></span></Link>
}
