import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { aboutFields, pricingFields } from '@/lib/content-page-fields'
import { pageTextReader, type PageText } from '@/lib/page-text'
import { localizedPath, type Locale } from '@/lib/i18n'
import { PageHero, SectionHeading } from './sections'
import { PricingPlans } from './pricing-plans'
import { PageMotionBoundary } from './page-motion-boundary'

type Props = { locale: Locale; text: PageText }
type TextReader = ReturnType<typeof pageTextReader>
const heroCopy = (t: TextReader) => ({ eyebrow: t('hero_eyebrow'), title: t('hero_title'), description: t('hero_description'), index: t('hero_index') })

function PageClosing({ locale, t }: { locale: Locale; t: TextReader }) {
  return <section className="cta-block"><div className="wrap cta-block-inner"><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> {t('closing_eyebrow')}</span><h2>{t('closing_title')}<em>{t('closing_emphasis')}</em></h2><Link className="button button-lime" href={localizedPath(locale, 'contact')}>{t('closing_button')}<ArrowUpRight size={19} /></Link><span className="cta-mark">✳</span></div></section>
}

export function AboutPage({ locale, text }: Props) {
  const t = pageTextReader(aboutFields, locale, text)
  return <PageMotionBoundary>
    <PageHero {...heroCopy(t)} />
    <section className="section wrap about-grid">
      <div><span className="section-kicker"><span>{t('approach_number')}</span><span className="kicker-rule" /></span><h2>{t('approach_title')}<em>{t('approach_emphasis')}</em></h2></div>
      <div className="about-body"><p>{t('approach_body_1')}</p><p>{t('approach_body_2')}</p></div>
    </section>
    <section className="section about-values"><div className="wrap"><SectionHeading number={t('principles_number')} eyebrow={t('principles_eyebrow')} title={t('principles_title')} /><div className="values-grid">
      {['✳', '↗', '∞'].map((icon, index) => <div key={index}><span>{icon}</span><h3>{t(`principle_${index + 1}_title`)}</h3><p>{t(`principle_${index + 1}_body`)}</p></div>)}
    </div></div></section><PageClosing locale={locale} t={t} />
  </PageMotionBoundary>
}

export function PricingPage({ locale, text, faqs }: Props & { faqs: { question: string; answer: string }[] }) {
  const t = pageTextReader(pricingFields, locale, text)
  const questions = faqs.length ? faqs : [0, 1, 2, 3].map(index => ({ question: t(`faq_${index}_question`), answer: t(`faq_${index}_answer`) }))
  return <PageMotionBoundary><PageHero {...heroCopy(t)} /><PricingPlans locale={locale} text={text} /><section className="section wrap faq-section"><SectionHeading number={t('faq_number')} eyebrow={t('faq_eyebrow')} title={t('faq_title')} /><div className="faq-list">{questions.map(({ question, answer }, index) => <details key={index}><summary><span>0{index + 1}</span>{question}<span className="faq-plus">+</span></summary><p>{answer}</p></details>)}</div></section><PageClosing locale={locale} t={t} /></PageMotionBoundary>
}
