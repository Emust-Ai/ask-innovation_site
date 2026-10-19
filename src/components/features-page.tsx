import Link from 'next/link'
import { ArrowRight, ArrowUpRight, AudioLines, BookOpenText, Camera, Headset, LayoutDashboard, MessageCircle, MessageSquareText, Monitor, PhoneCall, Send, SlidersHorizontal, UsersRound } from 'lucide-react'
import { PageHero, SectionHeading } from './sections'
import { AskDashboard } from './ask-dashboard'
import { AiCallNotice } from './ai-call-notice'
import { featureGroups, featurePageCopy } from '@/lib/features-content'
import { aiDemoPhone, demoUrl, localizedPath, type Locale } from '@/lib/i18n'

const icons = {
  voice: PhoneCall,
  sms: MessageSquareText,
  widget: Monitor,
  whatsapp: MessageCircle,
  instagram: Camera,
  telegram: Send,
  knowledge: BookOpenText,
  handoff: UsersRound,
  transcripts: AudioLines,
  inbox: Headset,
  dashboard: LayoutDashboard,
  setup: SlidersHorizontal,
}

export function FeaturesPage({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  const copy = featurePageCopy[locale]
  return <>
    <PageHero {...copy} index={fr ? 'ASK / FONCTIONNALITÉS' : 'ASK / FEATURES'} />
    <nav className="features-jump" aria-label={fr ? 'Parcourir les fonctionnalités' : 'Browse features'}><div className="wrap">
      <a href="#apercu">{fr ? 'Voir l’aperçu' : 'See the preview'} <ArrowRight size={15} aria-hidden="true" /></a>
      {featureGroups.map((group) => <a href={`#${group.id}`} key={group.id}>{group[locale].label.replace(/^\d+ \/ /, '')} <ArrowRight size={15} aria-hidden="true" /></a>)}
    </div></nav>

    <section className="section features-preview wrap" id="apercu">
      <SectionHeading number={fr ? 'APERÇU / SIMULATION' : 'PREVIEW / SIMULATION'} eyebrow={fr ? 'Essayez les conversations' : 'Explore the conversations'} title={fr ? 'Un exemple, plusieurs canaux.' : 'One example across channels.'} description={fr ? 'Choisissez un canal ou une conversation pour voir le parcours. Il s’agit d’une simulation locale, pas d’une interface produit en direct.' : 'Choose a channel or conversation to explore the workflow. This is a local simulation, not a live product interface.'} />
      <div className="ask-workspace ask-product-workspace"><AskDashboard locale={locale} /></div>
    </section>

    {featureGroups.map((group, index) => <section className={`section features-group${index % 2 ? ' features-group-tinted' : ''}`} id={group.id} key={group.id}><div className="wrap">
      <SectionHeading number={group[locale].label} eyebrow={fr ? 'Ce que vous pouvez activer' : 'What you can enable'} title={group[locale].title} description={group[locale].description} />
      <div className="features-card-grid">{group.features.map((feature, featureIndex) => {
        const Icon = icons[feature.id as keyof typeof icons]
        return <article className={`features-card features-card-${feature.id}`} key={feature.id}>
          <div className="features-card-top"><span>{String(featureIndex + 1).padStart(2, '0')} / {String(group.features.length).padStart(2, '0')}</span><span className="features-card-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span></div>
          <h3>{feature[locale].title}</h3><p>{feature[locale].description}</p>
        </article>
      })}</div>
    </div></section>)}

    <section className="features-next"><div className="wrap">
      <span className="eyebrow eyebrow-light"><span className="asterisk" aria-hidden="true">✳</span> {fr ? 'À VOUS DE CHOISIR' : 'YOUR NEXT STEP'}</span>
      <h2>{fr ? 'Choisissez vos canaux, puis votre offre.' : 'Choose your channels, then your plan.'}</h2>
      <p>{fr ? 'Nos offres précisent ce qui est inclus pour les conversations chat. Contactez notre équipe pour confirmer les fonctionnalités vocales et leur tarif avant de souscrire.' : 'Our plans outline what’s included for chat conversations. Contact our team to confirm voice features and pricing before subscribing.'}</p>
      <div className="features-next-actions"><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{fr ? 'Réserver une démo' : 'Book a demo'} <ArrowUpRight size={18} aria-hidden="true" /></a><Link className="features-next-link" href={localizedPath(locale, 'tarifs')}>{fr ? 'Comparer les offres' : 'Compare plans'} <ArrowRight size={17} aria-hidden="true" /></Link></div>
      <a className="features-phone" href={aiDemoPhone.href}><PhoneCall size={17} aria-hidden="true" />{fr ? 'Tester l’assistant vocal' : 'Try the voice assistant'} · {aiDemoPhone.display}</a>
      <AiCallNotice locale={locale} />
    </div></section>
  </>
}
