import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, HeartHandshake, MessageCircleMore, PhoneCall } from 'lucide-react'
import { industryPath, demoUrl, type Locale } from '@/lib/i18n'
import { featuredIndustries, industries, type Industry } from '@/lib/industries'
import { PageHero, SectionHeading } from './sections'
import { IndustryImage } from './industry-image'

export function IndustryCard({ industry, locale, index, heading = 'h3' }: { industry: Industry; locale: Locale; index: number; heading?: 'h2' | 'h3' }) {
  const copy = industry[locale]
  const Heading = heading
  return <Link href={industryPath(locale, industry.slug)} className="industry-card">
    <div className="industry-card-top"><span>{String(index + 1).padStart(2, '0')} / {industries.length}</span><ArrowUpRight size={22} aria-hidden="true" /></div>
    <div className="industry-card-art"><IndustryImage industry={industry} locale={locale} compact /></div>
    <Heading>{copy.name}</Heading><p>{copy.teaser}</p>
    <span className="industry-card-link">{locale === 'fr' ? 'Découvrir ce métier' : 'Explore this sector'} <ArrowRight size={16} aria-hidden="true" /></span>
  </Link>
}

export function IndustryPreview({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <section className="section section-solutions wrap" id="metiers">
    <SectionHeading number={fr ? '04 / EXEMPLES DE MÉTIERS' : '04 / SECTOR EXAMPLES'} eyebrow={fr ? 'Des exemples par secteur' : 'Examples by sector'} title={fr ? 'À quoi cela ressemble dans votre métier ?' : 'How could this work in your sector?'} description={fr ? 'Trois exemples de demandes courantes. Les réponses réelles dépendent de vos informations et des canaux activés.' : 'Three examples of common enquiries. Actual answers depend on your information and enabled channels.'} />
    <div className="industry-preview-grid">{featuredIndustries.map((slug) => {
      const industry = industries.find((item) => item.slug === slug)!
      return <IndustryCard key={slug} industry={industry} locale={locale} index={industries.indexOf(industry)} />
    })}</div>
    <Link href={industryPath(locale)} className="industry-all-link">{fr ? `Explorer les ${industries.length} métiers` : `Explore all ${industries.length} sectors`} <ArrowUpRight size={19} /></Link>
  </section>
}

export function IndustryDirectory({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <section className="section wrap industry-directory" id="industrie-list">
    <SectionHeading number={fr ? '01 / LES MÉTIERS' : '01 / SECTORS'} eyebrow={fr ? `${industries.length} secteurs à parcourir` : `Browse ${industries.length} sectors`} title={fr ? 'Trouvez votre secteur.' : 'Find your sector.'} description={fr ? 'Chaque page propose des exemples de questions et de relais humain. Le fonctionnement réel se définit avec votre équipe.' : 'Each page shows sample questions and human handoff. The actual setup is defined with your team.'} />
    <div className="industry-directory-grid">{industries.map((industry, index) => <IndustryCard key={industry.slug} industry={industry} locale={locale} index={index} heading="h2" />)}</div>
  </section>
}

export function IndustryDetail({ locale, industry }: { locale: Locale; industry: Industry }) {
  const fr = locale === 'fr'
  const copy = industry[locale]
  return <>
    <PageHero eyebrow={`${fr ? 'Métiers' : 'Sectors'} / Ask Innovation`} title={copy.name} description={copy.intro} index={fr ? 'ASK / VOTRE MÉTIER' : 'ASK / YOUR SECTOR'} />
    <section className="section wrap industry-story">
      <SectionHeading number={fr ? '01 / VOTRE QUOTIDIEN' : '01 / YOUR DAY-TO-DAY'} eyebrow={fr ? 'Nous partons de vos questions' : 'It starts with your questions'} title={fr ? 'Une expérience qui tient compte de votre quotidien.' : 'A better experience starts with your day-to-day.'} />
      <div className="industry-story-grid"><div className="industry-story-copy"><span>✳ / {copy.name.toUpperCase()}</span><h3>{fr ? 'Ce que vos équipes rencontrent' : 'What your team encounters'}</h3><p>{copy.dayToDay}</p></div><figure className="industry-story-art"><IndustryImage industry={industry} locale={locale} /><figcaption>{fr ? 'Illustration conceptuelle générée par IA' : 'AI-generated concept illustration'}</figcaption></figure></div>
    </section>
    <section className="section industry-questions"><div className="wrap">
      <SectionHeading number={fr ? '02 / EN PRATIQUE' : '02 / IN PRACTICE'} eyebrow={fr ? 'Des situations familières' : 'The familiar questions'} title={fr ? 'Et si chaque question trouvait son chemin ?' : 'What if every question found its way?' } />
      <div className="industry-question-grid">{copy.questions.map((question, index) => <div className="industry-question-card" key={question}><span>0{index + 1} / 03</span><div className="industry-question-icon">{index === 0 ? <PhoneCall size={25} /> : index === 1 ? <MessageCircleMore size={25} /> : <HeartHandshake size={25} />}</div><h3>“{question}”</h3><p>{fr ? [
        'Un assistant vocal peut orienter vers les informations que vous avez validées. Un appel peut être enregistré et transcrit selon votre configuration.',
        'Par message, l’IA peut s’appuyer sur vos contenus pour proposer une première réponse, sur les canaux que vous avez activés.',
        'Lorsque la demande nécessite une personne, votre équipe peut reprendre la conversation avec son contexte.',
      ][index] : [
        'A voice assistant can point to information you have approved. Calls may be recorded and transcribed according to your configuration.',
        'Over messaging, AI can draw on your content for an initial response on the channels you enable.',
        'When a request needs a person, your team can take over with the conversation context.',
      ][index]}</p></div>)}</div>
      {industry.regulated && <p className="industry-caution"><Check size={16} />{fr ? 'Exemples d’orientation générale uniquement : aucune décision médicale, financière ou administrative automatisée n’est proposée ici. Le traitement des données sensibles et les obligations sectorielles doivent être évalués pour chaque déploiement.' : 'General guidance examples only: no automated medical, financial or administrative decisions are offered here. Sensitive data and sector-specific duties must be assessed for each deployment.'}</p>}
    </div></section>
    <section className="industry-next"><div className="wrap industry-next-inner"><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> {fr ? 'ET POUR VOTRE ÉQUIPE ?' : 'WHAT ABOUT YOUR TEAM?'}</span><h2>{fr ? 'Parlons de ce qui compte dans votre métier.' : 'Let’s talk about what matters in your sector.'}</h2><div><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{fr ? 'Réserver une démo' : 'Book a demo'} <ArrowUpRight size={18} /></a><Link className="industry-back-link" href={industryPath(locale)}>{fr ? 'Voir tous les métiers' : 'See all sectors'} <ArrowRight size={17} /></Link></div></div></section>
  </>
}
