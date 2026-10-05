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
    <div className="industry-card-top"><span>{String(index + 1).padStart(2, '0')} / 19</span><ArrowUpRight size={22} aria-hidden="true" /></div>
    <div className="industry-card-art"><IndustryImage industry={industry} locale={locale} compact /></div>
    <Heading>{copy.name}</Heading><p>{copy.teaser}</p>
    <span className="industry-card-link">{locale === 'fr' ? 'Découvrir ce métier' : 'Explore this sector'} <ArrowRight size={16} aria-hidden="true" /></span>
  </Link>
}

export function IndustryPreview({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <section className="section section-solutions wrap" id="metiers">
    <SectionHeading number="01 / SECTORS" eyebrow={fr ? 'Une IA à l’écoute de votre quotidien' : 'AI shaped around your day-to-day'} title={fr ? 'Votre métier, vos conversations.' : 'Your sector. Your conversations.'} description={fr ? 'Des exemples concrets pour imaginer comment la voix, la messagerie et vos équipes peuvent travailler ensemble dans votre secteur.' : 'Explore how voice, messaging and your people could work together in the world you know best.'} />
    <div className="industry-preview-grid">{featuredIndustries.map((slug) => {
      const industry = industries.find((item) => item.slug === slug)!
      return <IndustryCard key={slug} industry={industry} locale={locale} index={industries.indexOf(industry)} />
    })}</div>
    <Link href={industryPath(locale)} className="industry-all-link">{fr ? 'Explorer les 19 métiers' : 'Explore all 19 sectors'} <ArrowUpRight size={19} /></Link>
  </section>
}

export function IndustryDirectory({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <section className="section wrap industry-directory" id="industrie-list">
    <SectionHeading number="01 / EXPLORE" eyebrow={fr ? '19 façons de mieux se comprendre' : '19 ways to connect better'} title={fr ? 'Trouvez votre univers.' : 'Find your world.'} description={fr ? 'Chaque métier a ses propres questions. Découvrez des pistes adaptées, puis parlons de votre réalité.' : 'Every sector has different questions. Explore relevant ideas, then tell us about your reality.'} />
    <div className="industry-directory-grid">{industries.map((industry, index) => <IndustryCard key={industry.slug} industry={industry} locale={locale} index={index} heading="h2" />)}</div>
  </section>
}

export function IndustryDetail({ locale, industry }: { locale: Locale; industry: Industry }) {
  const fr = locale === 'fr'
  const copy = industry[locale]
  return <>
    <PageHero eyebrow={`${fr ? 'Métiers' : 'Sectors'} / Ask Innovation`} title={copy.name} description={copy.intro} index="ASK / YOUR WORLD" />
    <section className="section wrap industry-story">
      <SectionHeading number="01 / YOUR REALITY" eyebrow={fr ? 'Nous partons de vos questions' : 'It starts with your questions'} title={fr ? 'Une expérience qui tient compte de votre quotidien.' : 'A better experience starts with your day-to-day.'} />
      <div className="industry-story-grid"><div className="industry-story-copy"><span>✳ / {copy.name.toUpperCase()}</span><h3>{fr ? 'Ce que vos équipes rencontrent' : 'What your team encounters'}</h3><p>{copy.dayToDay}</p></div><figure className="industry-story-art"><IndustryImage industry={industry} locale={locale} /><figcaption>{fr ? 'Illustration conceptuelle générée par IA' : 'AI-generated concept illustration'}</figcaption></figure></div>
    </section>
    <section className="section industry-questions"><div className="wrap">
      <SectionHeading number="02 / IN PRACTICE" eyebrow={fr ? 'Des situations familières' : 'The familiar questions'} title={fr ? 'Et si chaque question trouvait son chemin ?' : 'What if every question found its way?' } />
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
