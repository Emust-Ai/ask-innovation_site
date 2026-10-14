import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowUpRight, Mail, MapPin, PhoneCall } from 'lucide-react'
import { PageHero, ArticleCard, SectionHeading } from '@/components/sections'
import { ContactForm } from '@/components/contact-form'
import { RichText } from '@/components/rich-text'
import { getCollection, getPageCopy, getPost, getPosts } from '@/lib/cms'
import { getSpecialtyPage } from '@/lib/cms'
import { SpecialtyExplorer } from '@/components/specialty-explorer'
import { PricingPlans } from '@/components/pricing-plans'
import { AiCallNotice } from '@/components/ai-call-notice'
import { FeaturesPage } from '@/components/features-page'
import { IndustryDirectory, IndustryDetail } from '@/components/industry-sections'
import { specialtyPath } from '@/lib/specialties'
import { type PageKey } from '@/lib/content'
import { getIndustry } from '@/lib/industries'
import { featurePageCopy } from '@/lib/features-content'
import { specialtyExplorerEnabled } from '@/lib/features'
import { aiDemoPhone, demoUrl, featuresPath, industryPath, languageAlternates, localizedPath, locales, ui, type Locale } from '@/lib/i18n'

type Props = { params: Promise<{ lang: Locale; slug: string[] }> }
const routes: Record<string, PageKey> = { 'a-propos': 'about', tarifs: 'pricing', equipe: 'team', contact: 'contact', blog: 'blog' }
const decodedSlug = (value: string) => { try { return decodeURIComponent(value) } catch { return value } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  const route = slug.join('/')
  if (slug.length === 1 && route === (lang === 'fr' ? 'fonctionnalites' : 'features')) {
    const copy = featurePageCopy[lang]
    return { title: copy.title, description: copy.description, alternates: { canonical: featuresPath(lang), languages: Object.fromEntries(locales.map((locale) => [locale, featuresPath(locale)])) } }
  }
  if (slug[0] === (lang === 'fr' ? 'metiers' : 'sectors')) {
    if (slug.length === 1) {
      const copy = await getPageCopy(lang, 'services')
      return { title: copy.title, description: copy.description, alternates: { canonical: industryPath(lang), languages: Object.fromEntries(locales.map((locale) => [locale, industryPath(locale)])) } }
    }
    if (slug.length === 2) {
      const industry = getIndustry(decodedSlug(slug[1]))
      if (!industry) return {}
      return { title: industry[lang].name, description: industry[lang].intro, alternates: { canonical: industryPath(lang, industry.slug), languages: Object.fromEntries(locales.map((locale) => [locale, industryPath(locale, industry.slug)])) } }
    }
  }
  if (slug[0] === 'specialites' && slug.length === 2) {
    const page = await getSpecialtyPage(lang, decodedSlug(slug[1]))
    if (!page) return {}
    return { title: page.content.headline, description: page.content.intro, robots: { index: false, follow: true }, alternates: { canonical: specialtyPath(lang, slug[1]), languages: Object.fromEntries(locales.map((locale) => [locale, specialtyPath(locale, slug[1])])) } }
  }
  if (slug[0] === 'blog' && slug.length === 2) {
    const post = await getPost(lang, decodedSlug(slug[1]))
    if (!post) return {}
    const available = await Promise.all(locales.map(async (locale) => [locale, await getPost(locale, post.slug)] as const))
    const languages = Object.fromEntries(available.filter(([, translated]) => translated).map(([locale]) => [locale, localizedPath(locale, `blog/${encodeURIComponent(post.slug)}`)]))
    return { title: post.seoTitle || post.title, description: post.seoDescription || post.excerpt, alternates: { canonical: `/${lang}/blog/${encodeURIComponent(post.slug)}`, languages } }
  }
  const key = routes[route]
  if (!key) return {}
  const copy = await getPageCopy(lang, key)
  return { title: copy.title, description: copy.description, alternates: { canonical: `/${lang}/${route}`, languages: languageAlternates(route) } }
}

export default async function InnerPage({ params }: Props) {
  const { lang, slug } = await params
  const route = slug.join('/')
  if (slug.length === 1 && route === (lang === 'fr' ? 'fonctionnalites' : 'features')) return <FeaturesPage locale={lang} />
  if (route === 'nos-services' || ['services/ask-mee', 'services/ask-24', 'services/ev-24'].includes(route)) redirect(industryPath(lang))
  if (slug[0] === (lang === 'fr' ? 'metiers' : 'sectors')) {
    if (slug.length === 1) {
      const copy = await getPageCopy(lang, 'services')
      return <><PageHero {...copy} index={lang === 'fr' ? 'ASK / MÉTIERS' : 'ASK / SECTORS'} /><IndustryDirectory locale={lang} />{specialtyExplorerEnabled && <SpecialtyExplorer locale={lang} />}</>
    }
    if (slug.length === 2) {
      const industry = getIndustry(decodedSlug(slug[1]))
      if (!industry) notFound()
      return <IndustryDetail locale={lang} industry={industry} />
    }
    notFound()
  }
  if (slug[0] === 'specialites' && slug.length === 2) {
    const page = await getSpecialtyPage(lang, decodedSlug(slug[1]))
    if (!page) notFound()
    const copy = page.content
    const fr = lang === 'fr'
    return <>
      <section className="specialty-page-hero"><div className="wrap"><Link className="specialty-back" href={specialtyExplorerEnabled ? localizedPath(lang, '#specialite') : industryPath(lang)}>← {specialtyExplorerEnabled ? (fr ? 'Explorer une autre spécialité' : 'Explore another specialty') : (fr ? 'Voir tous les métiers' : 'See all sectors')}</Link><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> ASK / {fr ? 'VOTRE MÉTIER' : 'YOUR WORLD'}</span><div className="specialty-hero-grid"><div><span className="specialty-page-tag">{copy.specialtyLabel}</span><h1>{copy.headline}</h1><p>{copy.intro}</p><p className="specialty-ai-note">{fr ? 'Exemples illustratifs générés avec l’aide de l’IA. Les capacités réelles sont à confirmer lors d’un échange avec notre équipe.' : 'Illustrative examples prepared with AI assistance. Confirm actual capabilities with our team before relying on them.'}</p><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{ui[lang].demo}<ArrowUpRight size={18} /></a></div><div className="specialty-hero-art" aria-hidden="true"><div className="specialty-art-ring" /><span>✳</span><small>ASK <b>×</b> {copy.specialtyLabel.toUpperCase()}</small></div></div></div></section>
      <section className="section wrap specialty-understanding"><SectionHeading number={fr ? '01 / VOTRE QUOTIDIEN' : '01 / YOUR REALITY'} eyebrow={fr ? 'Nous partons de votre réalité' : 'Starting with your reality'} title={fr ? 'Des défis bien à vous. Une réponse pensée pour eux.' : 'Your challenges. A response designed around them.'} /><div className="specialty-understanding-grid"><div><span className="specialty-mini-label">01 — {fr ? 'AU QUOTIDIEN' : 'THE EVERYDAY'}</span><h3>{fr ? 'Ce que vos équipes rencontrent' : 'What your team deals with'}</h3><p>{copy.challenge}</p></div><div><span className="specialty-mini-label">02 — ASK / INNOVATION</span><h3>{fr ? 'Ce que nous pouvons apporter' : 'Where we can help'}</h3><p>{copy.approach}</p></div></div></section>
      <section className="section specialty-scenarios"><div className="wrap"><SectionHeading number={fr ? '02 / EN PRATIQUE' : '02 / IN PRACTICE'} eyebrow={fr ? 'Du concret, pas du jargon' : 'Real examples, not buzzwords'} title={fr ? 'Imaginez les conversations autrement.' : 'Imagine a better way to connect.'} /><div className="specialty-scenario-grid">{copy.useCases.map((example, index) => <div className="specialty-scenario" key={`${index}-${example.title}`}><div className="specialty-scenario-top"><span>0{index + 1} / 03</span><span>↗</span></div><span className="specialty-scenario-icon">{index === 0 ? '✳' : index === 1 ? '◌' : '↗'}</span><span className="specialty-scenario-channel">{example.channel}</span><h3>{example.title}</h3><p>{example.description}</p></div>)}</div></div></section>
      <section className="specialty-outcome"><div className="wrap specialty-outcome-inner"><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> {fr ? 'ET APRÈS ?' : 'WHAT’S NEXT?'}</span><h2>{copy.outcome}</h2><p>{fr ? 'Une approche à affiner ensemble, selon vos clients, vos données et vos équipes.' : 'An approach we can shape together around your customers, knowledge and team.'}</p><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{ui[lang].demo}<ArrowUpRight size={18} /></a></div></section>
      {specialtyExplorerEnabled && <SpecialtyExplorer locale={lang} />}
    </>
  }
  if (slug[0] === 'blog' && slug.length === 2) {
    const post = await getPost(lang, decodedSlug(slug[1]))
    if (!post) {
      const sourcePost = lang !== 'fr' ? await getPost('fr', decodedSlug(slug[1])) : null
      if (sourcePost) redirect(localizedPath('fr', `blog/${encodeURIComponent(sourcePost.slug)}`))
      notFound()
    }
    const cover = typeof post.cover === 'object' && post.cover !== null ? post.cover : null
    const date = post.publishedAt || post.createdAt
    return <article className="post-page"><div className="wrap"><Link href={localizedPath(lang, 'blog')} className="post-back">← {ui[lang].back}</Link><div className="post-category">{post.category || 'INSIGHTS'} <span>✳</span> {date ? new Intl.DateTimeFormat(lang, { dateStyle: 'long' }).format(new Date(date)) : ''}</div><h1>{post.title}</h1>{post.excerpt && <p className="post-intro">{post.excerpt}</p>}{cover?.url && cover.rightsConfirmed && cover.alt && <div className="post-cover"><img src={cover.url} alt={cover.alt} /></div>}<RichText value={post.body} /><div className="post-end"><span>✳</span><Link href={localizedPath(lang, 'blog')}>{ui[lang].back} <ArrowUpRight size={17} /></Link></div></div></article>
  }
  const key = routes[route]
  if (!key) notFound()
  const copy = await getPageCopy(lang, key)
  const fr = lang === 'fr'
  const t = ui[lang]

  if (key === 'blog') {
    const posts = await getPosts(lang)
    return <><PageHero {...copy} index="ASK / BLOG" /><section className="section wrap blog-list"><div className="section-kicker"><span>{fr ? 'TOUS LES ARTICLES' : 'ALL ARTICLES'}</span><span className="kicker-rule" /></div>{posts.length ? <div className="article-grid">{posts.map((post) => <ArticleCard key={post.id} post={post} locale={lang} headingLevel="h2" />)}</div> : <div className="journal-empty"><span>✳</span><p>{t.emptyBlog}</p></div>}</section></>
  }

  if (key === 'about') return <>
    <PageHero {...copy} index={fr ? 'ASK / À PROPOS' : 'ASK / ABOUT'} />
    <section className="section wrap about-grid">
      <div><span className="section-kicker"><span>{fr ? '01 / NOTRE APPROCHE' : '01 / OUR APPROACH'}</span><span className="kicker-rule" /></span><h2>{fr ? <>Partir de vos usages. <em>Pas d’une promesse.</em></> : <>Start with your workflow. <em>Not a promise.</em></>}</h2></div>
      <div className="about-body"><p>{fr ? 'Les questions qui reviennent, les informations disponibles, les moments où une personne doit intervenir : ces éléments définissent le périmètre d’un assistant utile. Automatiser n’est pas une fin en soi.' : 'Recurring questions, available information, and the moments that call for a person: these define the scope of a useful assistant. Automation is not a goal in itself.'}</p><p>{fr ? 'Notre approche consiste à préciser avec vous les contenus, les canaux et les modalités de suivi avant la mise en place. Le projet doit correspondre à votre fonctionnement, plutôt que vous imposer un scénario générique.' : 'Our approach is to agree on content, channels, and follow-up before setup. The project should fit the way you work, rather than impose a generic script.'}</p><Link href={localizedPath(lang, 'equipe')} className="text-link">{fr ? 'Rencontrer l’équipe' : 'Meet the team'} <ArrowUpRight size={18} /></Link></div>
    </section>
    <section className="section about-values"><div className="wrap"><SectionHeading number={fr ? '02 / NOS CONVICTIONS' : '02 / OUR PRINCIPLES'} eyebrow={fr ? 'Ce qui guide nos choix' : 'What guides our decisions'} title={fr ? 'Trois principes pour avancer.' : 'Three principles to work by.'} /><div className="values-grid">
      <div><span>✳</span><h3>{fr ? 'Un besoin précis.' : 'A specific need.'}</h3><p>{fr ? 'Commencer par une demande concrète, avec une réponse que votre entreprise peut vérifier.' : 'Start with a concrete request and an answer your business can verify.'}</p></div>
      <div><span>↗</span><h3>{fr ? 'Des limites claires.' : 'Clear boundaries.'}</h3><p>{fr ? 'Dire ce que l’assistant peut traiter et ce qui reste du ressort d’une personne.' : 'Be clear about what the assistant can handle and what belongs with a person.'}</p></div>
      <div><span>∞</span><h3>{fr ? 'Un suivi partagé.' : 'Shared follow-up.'}</h3><p>{fr ? 'Évaluer les échanges avec votre équipe pour identifier les contenus et les pratiques à améliorer.' : 'Review conversations with your team to identify content and practices that need improvement.'}</p></div>
    </div></div></section><CtaBlock locale={lang} />
  </>

  if (key === 'pricing') {
    const faqs = await getCollection<{ id: string | number; question: string; answer: string }>('faqs', lang)
    const defaultFaqs = fr ? [
      ['Les prix sont-ils par utilisateur ?', 'Non. Les montants affichés pour Essentials et Premium sont par compte et hors taxes, avec trois utilisateurs minimum. Le montant TTC vous sera communiqué avant tout engagement.'],
      ['Comment sont facturées les conversations supplémentaires ?', 'Au-delà du volume inclus, le plan Essai gratuit indique 0,25 € par conversation ; Essentials et Premium indiquent 0,18 € par conversation. Le détail du décompte figure dans votre proposition.'],
      ['Y a-t-il un engagement ?', 'L’Essai gratuit est sans engagement. Essentials et Premium prévoient un engagement annuel ; les modalités complètes sont précisées avant souscription.'],
      ['Puis-je payer directement sur ce site ?', 'Non. Le bouton « Commencer » ouvre une demande de contact. Un devis et les conditions applicables, dont le montant TTC pour un consommateur, vous seront remis avant tout contrat.'],
    ] : [
      ['Are prices per user?', 'No. The displayed Essentials and Premium prices are per account, excluding VAT, with a three-user minimum. You will receive the total including tax before committing.'],
      ['How are additional conversations billed?', 'Beyond the included allowance, the Free Trial lists €0.25 per conversation; Essentials and Premium list €0.18 per conversation. Your proposal explains how conversations are counted.'],
      ['Is there a commitment?', 'The Free Trial has no commitment. Essentials and Premium have an annual commitment; full terms are provided before subscription.'],
      ['Can I pay on this website?', 'No. “Get started” opens a contact request. A quote and applicable terms, including the tax-inclusive total for consumers, will be provided before any contract.'],
    ]
    return <><PageHero {...copy} index={fr ? 'ASK / TARIFS' : 'ASK / PRICING'} /><PricingPlans locale={lang} /><section className="section wrap faq-section"><SectionHeading number="02 / FAQ" eyebrow={fr ? 'Quelques réponses pour commencer' : 'A few answers to get started'} title={fr ? 'Vous vous posez la question ?' : 'Wondering about something?'} /><div className="faq-list">{(faqs.length ? faqs.map((f) => [f.question, f.answer]) : defaultFaqs).map(([q, a], i) => <details key={i}><summary><span>0{i + 1}</span>{q}<span className="faq-plus">+</span></summary><p>{a}</p></details>)}</div></section><CtaBlock locale={lang} /></>
  }

  if (key === 'team') {
    const members = await getCollection<{ id: string | number; name: string; role: string; photo?: { url?: string; alt?: string; rightsConfirmed?: boolean }; linkedin?: string }>('team', lang)
    const people = members.length ? members : [
      { id: 1, name: 'Eva Marchal', role: 'Chief Operating Officer', linkedin: 'https://www.linkedin.com/in/eva-marchal2000/' },
      { id: 2, name: 'Clément Samson', role: 'Chief Technology Officer', linkedin: 'https://www.linkedin.com/in/cl%C3%A9ment-samson2001/' },
      { id: 3, name: 'Nathalie Roche', role: 'Chief Commercial Officer', linkedin: 'https://www.linkedin.com/in/nathalie-roche-412687372/' },
    ]
    return <><PageHero {...copy} index={fr ? 'ASK / ÉQUIPE' : 'ASK / PEOPLE'} /><section className="section wrap team-section"><SectionHeading number={fr ? '01 / L’ÉQUIPE' : '01 / THE TEAM'} eyebrow={fr ? 'Rencontrez celles et ceux qui créent Ask' : 'Meet the people building Ask'} title={fr ? 'Des visages derrière les idées.' : 'The people behind the ideas.'} /><div className="team-grid">{people.map((person, i) => <div className="team-card" key={person.id}><div className={`team-portrait team-portrait-${i % 3}`}>{person.photo?.url && person.photo.rightsConfirmed && person.photo.alt ? <img src={person.photo.url} alt={person.photo.alt} /> : <span>{person.name.split(' ').map((n) => n[0]).join('')}</span>}<span className="team-portrait-mark" aria-hidden="true">✳</span></div><div className="team-card-bottom"><div><h3>{person.name}</h3><p>{person.role}</p></div>{person.linkedin && <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} LinkedIn`}><ArrowUpRight size={21} /></a>}</div></div>)}</div></section><CtaBlock locale={lang} /></>
  }

  if (key === 'contact') return <><PageHero {...copy} index="ASK / CONTACT" /><section className="section wrap contact-grid">
    <div className="contact-details">
      <span className="section-kicker"><span>{fr ? '01 / ÉCHANGEONS' : '01 / SAY HELLO'}</span><span className="kicker-rule" /></span>
      <h2>{fr ? 'Donnez-nous quelques repères.' : 'Give us a little context.'}</h2>
      <p>{fr ? 'Indiquez votre activité, les canaux souhaités et le type de demandes à traiter. Pour ce premier contact, évitez les données personnelles de vos clients et toute information sensible.' : 'Tell us about your business, preferred channels, and the requests you want to handle. For this first contact, leave out customer personal data and sensitive information.'}</p>
      <div className="contact-details-list">
        <a href="mailto:front@ask-innovation.com"><span className="contact-icon"><Mail size={21} strokeWidth={1.9} aria-hidden="true" /></span><div><small>EMAIL</small>front@ask-innovation.com</div><ArrowUpRight size={19} aria-hidden="true" /></a>
        <a href={aiDemoPhone.href}><span className="contact-icon"><PhoneCall size={21} strokeWidth={1.9} aria-hidden="true" /></span><div><small>{fr ? 'TESTER L’ASSISTANT IA' : 'TRY THE AI ASSISTANT'}</small>{aiDemoPhone.display}</div><ArrowUpRight size={19} aria-hidden="true" /></a>
        <div><span className="contact-icon"><MapPin size={21} strokeWidth={1.9} aria-hidden="true" /></span><div><small>{fr ? 'LOCALISATION' : 'LOCATION'}</small>Paris-Saclay, France</div></div>
      </div>
      <AiCallNotice locale={lang} />
    </div>
    <ContactForm locale={lang} />
  </section></>

  notFound()
}

function CtaBlock({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <section className="cta-block"><div className="wrap cta-block-inner"><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> {fr ? 'VOTRE PROCHAINE ÉTAPE' : 'YOUR NEXT STEP'}</span><h2>{fr ? <>Précisons ensemble <em>votre projet.</em></> : <>Let’s define <em>your setup.</em></>}</h2><Link className="button button-lime" href={localizedPath(locale, 'contact')}>{fr ? 'Décrire mon besoin' : 'Tell us what you need'}<ArrowUpRight size={19} /></Link><span className="cta-mark">✳</span></div></section>
}
