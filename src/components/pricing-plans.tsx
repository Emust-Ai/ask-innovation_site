import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { plans } from '@/lib/pricing'
import { localizedPath, type Locale } from '@/lib/i18n'
import { SectionHeading } from './sections'

export function PricingPlans({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <section className="section wrap pricing-section" id="plans">
    <SectionHeading number={fr ? '01 / OFFRES' : '01 / PLANS'} eyebrow={fr ? 'Choisissez votre point de départ' : 'Choose where to begin'} title={fr ? 'Le bon plan pour chaque étape.' : 'A plan for every stage.'} />
    <div className="pricing-plans-grid">
      {plans[locale].map((plan, index) => <article className={`plan-card${plan.featured ? ' plan-card-featured' : ''}${plan.custom ? ' plan-card-custom' : ''}`} key={plan.id}>
        <div className="plan-card-head"><span>0{index + 1} / 04</span>{plan.featured && <span className="plan-badge">{fr ? 'POUR GRANDIR' : 'FOR GROWTH'}</span>}</div>
        <h3>{plan.name}</h3>
        <p className="plan-description">{plan.description}</p>
        <div className="plan-price"><strong>{plan.price}</strong>{!plan.custom && <span>{fr ? 'HT / mois' : 'excl. VAT / month'}<small>{fr ? 'par compte' : 'per account'}</small></span>}</div>
        <Link href={`${localizedPath(locale, 'contact')}?plan=${encodeURIComponent(plan.id)}`} className={`button ${plan.custom ? 'button-lime' : 'button-dark'} plan-button`} aria-label={fr ? `Commencer avec ${plan.name}` : `Get started with ${plan.name}`}>{fr ? 'Commencer' : 'Get started'}<ArrowUpRight size={18} /></Link>
        <div className="plan-divider" />
        <ul>{plan.features.map((feature) => <li key={feature}><Check size={15} strokeWidth={2.4} aria-hidden="true" /><span>{feature}</span></li>)}</ul>
      </article>)}
    </div>
    <p className="pricing-note">{fr ? 'Tarifs en euros HT par compte. La TVA applicable et le montant TTC seront communiqués avant tout engagement. Les conversations au-delà des volumes inclus sont facturées selon le plan choisi. Aucun paiement n’est réalisé sur ce site ; conditions et disponibilité à confirmer dans le devis ou le contrat.' : 'Prices are in euros, excluding VAT, per account. Applicable VAT and the total including tax will be provided before you commit. Conversations above the included allowance are billed at the selected plan’s rate. No payment is made on this website; terms and availability are confirmed in a quote or contract.'}</p>
  </section>
}
