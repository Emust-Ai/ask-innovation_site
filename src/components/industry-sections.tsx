import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, HeartHandshake, MessageCircleMore, PhoneCall } from 'lucide-react'
import { industryPath, demoUrl, type Locale } from '@/lib/i18n'
import { featuredIndustries, industries, type Industry } from '@/lib/industries'
import { sectorFields } from '@/lib/content-page-fields'
import { pageTextReader, type PageText } from '@/lib/page-text'
import { editedIndustries } from '@/lib/content-page-copy'
import { PageHero, SectionHeading } from './sections'
import { IndustryImage } from './industry-image'
import { PageMotionBoundary } from './page-motion-boundary'

export function IndustryCard({ industry, locale, index, heading = 'h3', text }: { industry: Industry; locale: Locale; index: number; heading?: 'h2' | 'h3'; text?: PageText }) {
  const copy = industry[locale]
  const t = pageTextReader(sectorFields, locale, text)
  const Heading = heading
  return <Link href={industryPath(locale, industry.slug)} className="industry-card">
    <div className="industry-card-top"><span>{String(index + 1).padStart(2, '0')} / {industries.length}</span><ArrowUpRight size={22} aria-hidden="true" /></div>
    <div className="industry-card-art"><IndustryImage industry={industry} locale={locale} compact /></div>
    <Heading>{copy.name}</Heading><p>{copy.teaser}</p>
    <span className="industry-card-link">{t('directory_button')} <ArrowRight size={16} aria-hidden="true" /></span>
  </Link>
}

export function IndustryPreview({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <section className="section section-solutions wrap" id="metiers">
    <SectionHeading number={fr ? '04 / EXEMPLES DE MÉTIERS' : '04 / SECTOR EXAMPLES'} eyebrow={fr ? 'Des situations familières' : 'Familiar situations'} title={fr ? 'Reconnaissez-vous ces demandes ?' : 'Do these requests sound familiar?'} description={fr ? 'Découvrez trois métiers et les questions de leurs clients. Ces exemples illustrent des usages à définir pour votre activité.' : 'Explore three sectors and the questions their customers ask. These examples illustrate uses to define for your business.'} />
    <div className="industry-preview-grid">{featuredIndustries.map((slug) => {
      const industry = industries.find((item) => item.slug === slug)!
      return <IndustryCard key={slug} industry={industry} locale={locale} index={industries.indexOf(industry)} />
    })}</div>
    <Link href={industryPath(locale)} className="industry-all-link">{fr ? `Explorer les ${industries.length} métiers` : `Explore all ${industries.length} sectors`} <ArrowUpRight size={19} /></Link>
  </section>
}

export function IndustryDirectory({ locale, text }: { locale: Locale; text?: PageText }) {
  const t = pageTextReader(sectorFields, locale, text)
  return <PageMotionBoundary><section className="section wrap industry-directory" id="industrie-list">
    <SectionHeading number={t('directory_number')} eyebrow={t('directory_eyebrow', { count: industries.length })} title={t('directory_title')} description={t('directory_description')} />
    <div className="industry-directory-grid">{editedIndustries(locale, text).map((industry, index) => <IndustryCard key={industry.slug} industry={industry} locale={locale} index={index} heading="h2" text={text} />)}</div>
  </section></PageMotionBoundary>
}

export function IndustryDetail({ locale, industry, text }: { locale: Locale; industry: Industry; text?: PageText }) {
  const t = pageTextReader(sectorFields, locale, text)
  const copy = industry[locale]
  return <PageMotionBoundary>
    <PageHero eyebrow={t('detail_eyebrow')} title={copy.name} description={copy.intro} index={t('detail_index')} />
    <section className="section wrap industry-story">
      <SectionHeading number={t('story_number')} eyebrow={t('story_eyebrow')} title={t('story_title', { sector: copy.name.toLowerCase() })} />
      <div className="industry-story-grid"><div className="industry-story-copy"><span>✳ / {copy.name.toUpperCase()}</span><h3>{t('story_body_title')}</h3><p>{copy.dayToDay}</p></div><figure className="industry-story-art"><IndustryImage industry={industry} locale={locale} /><figcaption>{t('image_caption')}</figcaption></figure></div>
    </section>
    <section className="section industry-questions"><div className="wrap">
      <SectionHeading number={t('questions_number')} eyebrow={t('questions_eyebrow')} title={t('questions_title')} />
      <div className="industry-question-grid">{copy.questions.map((question, index) => <div className="industry-question-card" key={index}><span>0{index + 1} / 03</span><div className="industry-question-icon">{index === 0 ? <PhoneCall size={25} /> : index === 1 ? <MessageCircleMore size={25} /> : <HeartHandshake size={25} />}</div><h3>“{question}”</h3><p>{t(`question_${index}_description`)}</p></div>)}</div>
      {industry.regulated && <p className="industry-caution"><Check size={16} />{t('regulated_note')}</p>}
    </div></section>
    <section className="industry-next"><div className="wrap industry-next-inner"><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> {t('closing_eyebrow')}</span><h2>{t('closing_title')}</h2><div><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{t('closing_button')} <ArrowUpRight size={18} /></a><Link className="industry-back-link" href={industryPath(locale)}>{t('closing_back')} <ArrowRight size={17} /></Link></div></div></section>
  </PageMotionBoundary>
}
