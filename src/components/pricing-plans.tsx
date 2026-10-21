import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { editedPlans } from '@/lib/content-page-copy'
import { pricingFields } from '@/lib/content-page-fields'
import { pageTextReader, type PageText } from '@/lib/page-text'
import { localizedPath, type Locale } from '@/lib/i18n'
import { SectionHeading } from './sections'

export function PricingPlans({ locale, text }: { locale: Locale; text?: PageText }) {
  const t = pageTextReader(pricingFields, locale, text)
  return <section className="section wrap pricing-section" id="plans">
    <SectionHeading number={t('plans_number')} eyebrow={t('plans_eyebrow')} title={t('plans_title')} />
    <div className="pricing-plans-grid">
      {editedPlans(locale, text).map((plan, index) => <article className={`plan-card${plan.featured ? ' plan-card-featured' : ''}${plan.custom ? ' plan-card-custom' : ''}`} key={plan.id}>
        <div className="plan-card-head"><span>0{index + 1} / 04</span>{plan.featured && <span className="plan-badge">{t('plans_badge')}</span>}</div>
        <h3>{plan.name}</h3>
        <p className="plan-description">{plan.description}</p>
        <div className="plan-price"><strong>{plan.price}</strong>{!plan.custom && <span>{t('plans_period')}<small>{t('plans_account')}</small></span>}</div>
        <Link href={`${localizedPath(locale, 'contact')}?plan=${encodeURIComponent(plan.id)}`} className={`button ${plan.custom ? 'button-lime' : 'button-dark'} plan-button`} aria-label={t('plans_button_accessible', { plan: plan.name })}>{t('plans_button')}<ArrowUpRight size={18} /></Link>
        <div className="plan-divider" />
        <ul>{plan.features.map((feature, index) => <li key={index}><Check size={15} strokeWidth={2.4} aria-hidden="true" /><span>{feature}</span></li>)}</ul>
      </article>)}
    </div>
    <p className="pricing-note">{t('plans_note')}</p>
  </section>
}
