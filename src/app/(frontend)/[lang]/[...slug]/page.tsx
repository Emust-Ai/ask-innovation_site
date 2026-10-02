import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowUpRight, Globe2, Headphones, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { PageHero, ArticleCard, SectionHeading } from '@/components/sections'
import { ConversationVisual } from '@/components/visuals'
import { ContactForm } from '@/components/contact-form'
import { RichText } from '@/components/rich-text'
import { getCollection, getPageCopy, getPost, getPosts } from '@/lib/cms'
import { getSpecialtyPage } from '@/lib/cms'
import { SpecialtyExplorer } from '@/components/specialty-explorer'
import { specialtyPath } from '@/lib/specialties'
import { productCopy, type PageKey } from '@/lib/content'
import { demoUrl, languageAlternates, localizedPath, locales, ui, type Locale } from '@/lib/i18n'

type Props = { params: Promise<{ lang: Locale; slug: string[] }> }
const routes: Record<string, PageKey> = { 'nos-services': 'services', 'services/ask-mee': 'ask-mee', 'services/ask-24': 'ask-24', 'services/ev-24': 'ev-24', 'a-propos': 'about', tarifs: 'pricing', equipe: 'team', contact: 'contact', blog: 'blog' }
const decodedSlug = (value: string) => { try { return decodeURIComponent(value) } catch { return value } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  const route = slug.join('/')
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
  if (slug[0] === 'specialites' && slug.length === 2) {
    const page = await getSpecialtyPage(lang, decodedSlug(slug[1]))
    if (!page) notFound()
    const copy = page.content
    const fr = lang === 'fr'
    return <>
      <section className="specialty-page-hero"><div className="wrap"><Link className="specialty-back" href={localizedPath(lang, '#specialite')}>← {fr ? 'Explorer une autre spécialité' : 'Explore another specialty'}</Link><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> ASK / {fr ? 'VOTRE MÉTIER' : 'YOUR WORLD'}</span><div className="specialty-hero-grid"><div><span className="specialty-page-tag">{copy.specialtyLabel}</span><h1>{copy.headline}</h1><p>{copy.intro}</p><p className="specialty-ai-note">{fr ? 'Exemples illustratifs générés avec l’aide de l’IA. Les capacités réelles sont à confirmer lors d’un échange avec notre équipe.' : 'Illustrative examples prepared with AI assistance. Confirm actual capabilities with our team before relying on them.'}</p><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{ui[lang].demo}<ArrowUpRight size={18} /></a></div><div className="specialty-hero-art" aria-hidden="true"><div className="specialty-art-ring" /><span>✳</span><small>ASK <b>×</b> {copy.specialtyLabel.toUpperCase()}</small></div></div></div></section>
      <section className="section wrap specialty-understanding"><SectionHeading number="01 / YOUR REALITY" eyebrow={fr ? 'Nous partons de votre réalité' : 'Starting with your reality'} title={fr ? 'Des défis bien à vous. Une réponse pensée pour eux.' : 'Your challenges. A response designed around them.'} /><div className="specialty-understanding-grid"><div><span className="specialty-mini-label">01 — {fr ? 'AU QUOTIDIEN' : 'THE EVERYDAY'}</span><h3>{fr ? 'Ce que vos équipes rencontrent' : 'What your team deals with'}</h3><p>{copy.challenge}</p></div><div><span className="specialty-mini-label">02 — ASK / INNOVATION</span><h3>{fr ? 'Ce que nous pouvons apporter' : 'Where we can help'}</h3><p>{copy.approach}</p></div></div></section>
      <section className="section specialty-scenarios"><div className="wrap"><SectionHeading number="02 / IN PRACTICE" eyebrow={fr ? 'Du concret, pas du jargon' : 'Real examples, not buzzwords'} title={fr ? 'Imaginez les conversations autrement.' : 'Imagine a better way to connect.'} /><div className="specialty-scenario-grid">{copy.useCases.map((example, index) => <div className="specialty-scenario" key={`${index}-${example.title}`}><div className="specialty-scenario-top"><span>0{index + 1} / 03</span><span>↗</span></div><span className="specialty-scenario-icon">{index === 0 ? '✳' : index === 1 ? '◌' : '↗'}</span><span className="specialty-scenario-channel">{example.channel}</span><h3>{example.title}</h3><p>{example.description}</p></div>)}</div></div></section>
      <section className="specialty-outcome"><div className="wrap specialty-outcome-inner"><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> {fr ? 'ET APRÈS ?' : 'WHAT’S NEXT?'}</span><h2>{copy.outcome}</h2><p>{fr ? 'Une approche à affiner ensemble, selon vos clients, vos données et vos équipes.' : 'An approach we can shape together around your customers, knowledge and team.'}</p><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{ui[lang].demo}<ArrowUpRight size={18} /></a></div></section>
      <SpecialtyExplorer locale={lang} />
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
    return <><PageHero {...copy} index="ASK / JOURNAL" /><section className="section wrap blog-list"><div className="section-kicker"><span>{fr ? 'TOUTES LES HISTOIRES' : 'ALL STORIES'}</span><span className="kicker-rule" /></div>{posts.length ? <div className="article-grid">{posts.map((post) => <ArticleCard key={post.id} post={post} locale={lang} headingLevel="h2" />)}</div> : <div className="journal-empty"><span>✳</span><p>{t.emptyBlog}</p></div>}</section></>
  }

  if (key === 'services') return <><PageHero {...copy} index="ASK / SOLUTIONS" /><section className="section wrap services-list"><SectionHeading number="01 / OUR SOLUTIONS" eyebrow={fr ? 'Un écosystème pensé pour vous' : 'An ecosystem built around you'} title={fr ? 'Une solution pour chaque besoin.' : 'A solution for every need.'} />{(['ask-mee', 'ask-24', 'ev-24'] as const).map((product, index) => <Link className="service-row" href={localizedPath(lang, `services/${product}`)} key={product}><span className="service-index">0{index + 1}</span><div><span className="eyebrow eyebrow-small">{productCopy[lang][product].label}</span><h3>{product === 'ev-24' ? 'EV 24' : product === 'ask-24' ? 'Ask 24' : 'Ask Mee'}</h3><p>{productCopy[lang][product].detail}</p></div><span className="service-row-arrow"><ArrowUpRight size={25} /></span></Link>)}</section><SpecialtyExplorer locale={lang} /><CtaBlock locale={lang} /></>

  if (key === 'ask-mee' || key === 'ask-24' || key === 'ev-24') {
    const product = productCopy[lang][key]
    return <><PageHero {...copy} index={key.toUpperCase()} /><section className="section product-intro wrap"><div className="product-intro-copy"><span className="section-kicker"><span>01 / THE SOLUTION</span><span className="kicker-rule" /></span><span className="eyebrow eyebrow-small">{product.label}</span><h2>{product.quote}</h2><p>{product.detail}</p><a className="button button-dark" href={demoUrl} target="_blank" rel="noopener noreferrer">{t.demo}<ArrowUpRight size={18} /></a></div><div className={`product-visual product-visual-${key}`}><ConversationVisual locale={lang} mode={key === 'ask-mee' ? 'chat' : key === 'ev-24' ? 'ev' : 'voice'} /></div></section><section className="section product-features"><div className="wrap"><SectionHeading number="02 / MADE FOR YOU" eyebrow={fr ? 'Ce qui change la donne' : 'What makes the difference'} title={fr ? 'L’intelligence qui travaille avec vous.' : 'Intelligence that works with you.'} /><div className="feature-grid">{product.bullets.map((bullet, i) => <div className="feature-item" key={bullet}><span>0{i + 1} / 03</span><span className="feature-icon">{i === 0 ? <Sparkles size={27} /> : i === 1 ? <Globe2 size={27} /> : <Headphones size={27} />}</span><h3>{bullet}</h3><p>{fr ? ['Une intelligence ancrée dans vos informations pour répondre avec justesse.', 'Une expérience fluide là où vos clients ont déjà leurs habitudes.', 'Une collaboration naturelle entre l’automatisation et votre équipe.'][i] : ['Intelligence grounded in your knowledge for answers that make sense.', 'A seamless experience on the channels your customers already use.', 'A natural collaboration between automation and your team.'][i]}</p></div>)}</div></div></section><CtaBlock locale={lang} /></>
  }

  if (key === 'about') return <><PageHero {...copy} index="ASK / ABOUT" /><section className="section wrap about-grid"><div><span className="section-kicker"><span>01 / OUR POINT OF VIEW</span><span className="kicker-rule" /></span><h2>{fr ? <>Une technologie qui <em>comprend</em> avant de répondre.</> : <>Technology that <em>understands</em> before it responds.</>}</h2></div><div className="about-body"><p>{fr ? 'Chez Ask Innovation, nous pensons que le futur de la relation client ne se résume pas à automatiser davantage. Il s’agit de mieux comprendre les personnes, d’utiliser le savoir de votre entreprise et de donner à vos équipes plus de place pour ce qui compte vraiment.' : 'At Ask Innovation, we believe the future of customer experience is about more than more automation. It is about understanding people better, using what your business knows and giving your team more room for what really matters.'}</p><p>{fr ? 'Nous créons des assistants vocaux et conversationnels qui associent l’intelligence de la machine à l’attention humaine. Parce qu’une bonne conversation ne devrait jamais ressembler à un formulaire.' : 'We build voice and conversational assistants that bring machine intelligence and human care together. Because a good conversation should never feel like a form.'}</p><Link href={localizedPath(lang, 'equipe')} className="text-link">{fr ? 'Rencontrer l’équipe' : 'Meet the team'} <ArrowUpRight size={18} /></Link></div></section><section className="section about-values"><div className="wrap"><SectionHeading number="02 / OUR BELIEFS" eyebrow={fr ? 'Ce qui nous guide' : 'What guides us'} title={fr ? 'L’humain. Toujours.' : 'People. Always.'} /><div className="values-grid"><div><span>✳</span><h3>{fr ? 'Utile, d’abord.' : 'Useful, first.'}</h3><p>{fr ? 'Une IA qui résout de vrais problèmes et facilite vraiment la vie.' : 'AI that solves real problems and genuinely makes life easier.'}</p></div><div><span>↗</span><h3>{fr ? 'Fait pour évoluer.' : 'Built to evolve.'}</h3><p>{fr ? 'Des solutions qui grandissent avec vos équipes, vos besoins et vos idées.' : 'Solutions that grow alongside your team, your needs and your ideas.'}</p></div><div><span>∞</span><h3>{fr ? 'Mieux, ensemble.' : 'Better together.'}</h3><p>{fr ? 'La technologie est plus forte quand elle amplifie l’expertise humaine.' : 'Technology is stronger when it amplifies human expertise.'}</p></div></div></div></section><CtaBlock locale={lang} /></>

  if (key === 'pricing') {
    const faqs = await getCollection<{ id: string | number; question: string; answer: string }>('faqs', lang)
    const defaultFaqs = fr ? [
      ['Comment sont définis les tarifs ?', 'Nos offres sont adaptées à votre volume de conversations, aux canaux choisis et au niveau de personnalisation. Échangeons pour construire une proposition claire.'],
      ['Peut-on commencer avec un seul canal ?', 'Oui. Vous pouvez démarrer avec le canal le plus important pour vous, puis en ajouter au fil de votre croissance.'],
      ['L’IA remplace-t-elle notre équipe ?', 'Non. Elle prend en charge les demandes courantes et passe le relais à vos collaborateurs pour les situations qui nécessitent leur expertise.'],
      ['Comment se passe la mise en place ?', 'Nous commençons par comprendre vos besoins, configurons votre assistant et vous accompagnons lors du lancement et de l’optimisation.'],
    ] : [
      ['How is pricing determined?', 'Plans are shaped around your conversation volume, chosen channels and level of customization. Let’s talk and build a clear proposal together.'],
      ['Can we start with just one channel?', 'Yes. Start with the channel that matters most, then add more as your business grows.'],
      ['Will AI replace our team?', 'No. It handles routine requests and hands off to your people when their expertise is needed.'],
      ['What does onboarding look like?', 'We start by understanding your needs, configure your assistant, and support you through launch and optimization.'],
    ]
    return <><PageHero {...copy} index="ASK / PRICING" /><section className="section wrap pricing-section"><div className="pricing-card"><div><span className="eyebrow eyebrow-light">{fr ? 'UNE OFFRE PENSÉE POUR VOUS' : 'AN OFFER MADE FOR YOU'}</span><h2>{fr ? 'Commençons par une conversation.' : 'Let’s start with a conversation.'}</h2><p>{fr ? 'Pas de tarif impersonnel ou de fonctionnalités inutiles. Nous évaluons ensemble vos besoins pour vous proposer la solution la plus juste.' : 'No one-size-fits-all pricing or features you won’t use. We get to know your needs and shape the right solution together.'}</p><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{t.demo}<ArrowUpRight size={18} /></a></div><div className="pricing-card-art"><span>ASK</span><span>↗</span><span>YOU</span></div></div></section><section className="section wrap faq-section"><SectionHeading number="02 / FAQ" eyebrow={fr ? 'Quelques réponses pour commencer' : 'A few answers to get started'} title={fr ? 'Vous vous posez la question ?' : 'Wondering about something?'} /><div className="faq-list">{(faqs.length ? faqs.map((f) => [f.question, f.answer]) : defaultFaqs).map(([q, a], i) => <details key={i}><summary><span>0{i + 1}</span>{q}<span className="faq-plus">+</span></summary><p>{a}</p></details>)}</div></section><CtaBlock locale={lang} /></>
  }

  if (key === 'team') {
    const members = await getCollection<{ id: string | number; name: string; role: string; photo?: { url?: string; alt?: string; rightsConfirmed?: boolean }; linkedin?: string }>('team', lang)
    const people = members.length ? members : [
      { id: 1, name: 'Eva Marchal', role: 'Chief Operating Officer', linkedin: 'https://www.linkedin.com/in/eva-marchal2000/' },
      { id: 2, name: 'Clément Samson', role: 'Chief Technology Officer', linkedin: 'https://www.linkedin.com/in/cl%C3%A9ment-samson2001/' },
      { id: 3, name: 'Nathalie Roche', role: 'Chief Commercial Officer', linkedin: 'https://www.linkedin.com/in/nathalie-roche-412687372/' },
    ]
    return <><PageHero {...copy} index="ASK / PEOPLE" /><section className="section wrap team-section"><SectionHeading number="01 / THE TEAM" eyebrow={fr ? 'Rencontrez celles et ceux qui créent Ask' : 'Meet the people building Ask'} title={fr ? 'Des visages derrière les idées.' : 'The people behind the ideas.'} /><div className="team-grid">{people.map((person, i) => <div className="team-card" key={person.id}><div className={`team-portrait team-portrait-${i % 3}`}>{person.photo?.url && person.photo.rightsConfirmed && person.photo.alt ? <img src={person.photo.url} alt={person.photo.alt} /> : <span>{person.name.split(' ').map((n) => n[0]).join('')}</span>}<span className="team-portrait-mark" aria-hidden="true">✳</span></div><div className="team-card-bottom"><div><h3>{person.name}</h3><p>{person.role}</p></div>{person.linkedin && <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} LinkedIn`}><ArrowUpRight size={21} /></a>}</div></div>)}</div></section><CtaBlock locale={lang} /></>
  }

  if (key === 'contact') return <><PageHero {...copy} index="ASK / CONTACT" /><section className="section wrap contact-grid"><div className="contact-details"><span className="section-kicker"><span>01 / SAY HELLO</span><span className="kicker-rule" /></span><h2>{fr ? 'On en parle ?' : 'Let’s talk.'}</h2><p>{fr ? 'Chaque grand projet commence par un premier échange. Nous avons hâte d’entendre le vôtre.' : 'Every great project starts with a first conversation. We can’t wait to hear yours.'}</p><div className="contact-details-list"><a href="mailto:front@ask-innovation.com"><span><Mail size={20} /></span><div><small>EMAIL</small>front@ask-innovation.com</div><ArrowUpRight size={19} /></a><a href="tel:+33159134400"><span><Phone size={20} /></span><div><small>{fr ? 'TÉLÉPHONE' : 'PHONE'}</small>+33 1 59 13 44 00</div><ArrowUpRight size={19} /></a><div><span><MapPin size={20} /></span><div><small>{fr ? 'LOCALISATION' : 'LOCATION'}</small>Paris-Saclay, France</div></div></div></div><ContactForm locale={lang} /></section></>

  notFound()
}

function CtaBlock({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <section className="cta-block"><div className="wrap cta-block-inner"><span className="eyebrow eyebrow-light"><span className="asterisk">✳</span> {fr ? 'ET SI ON ALLAIT PLUS LOIN ?' : 'READY TO GO FURTHER?'}</span><h2>{fr ? <>Et si votre prochaine grande idée commençait <em>ici ?</em></> : <>What if your next big idea started <em>here?</em></>}</h2><a className="button button-lime" href={demoUrl} target="_blank" rel="noopener noreferrer">{ui[locale].demo}<ArrowUpRight size={19} /></a><span className="cta-mark">✳</span></div></section>
}
