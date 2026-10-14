import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, ArrowUpRight, Check, Headphones, MessageCircleMore, PhoneCall, PlugZap } from 'lucide-react'
import { VoiceVisual } from '@/components/visuals'
import { HeroEcosystem } from '@/components/hero-ecosystem'
import { getPageCopy, getPosts } from '@/lib/cms'
import { aiDemoPhone, demoUrl, industryPath, languageAlternates, localizedPath, ui, type Locale } from '@/lib/i18n'
import { ArticleCard, SectionHeading } from '@/components/sections'
import { SpecialtyExplorer } from '@/components/specialty-explorer'
import { MultichannelSection } from '@/components/multichannel-section'
import { IndustryPreview } from '@/components/industry-sections'
import { TrustStrip } from '@/components/trust-strip'
import { ScrollStory } from '@/components/scroll-story'
import { HomeCinematicMotion } from '@/components/home-cinematic-motion'
import { specialtyExplorerEnabled } from '@/lib/features'
import { AiCallNotice } from '@/components/ai-call-notice'
import styles from './home-motion.module.css'

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }): Promise<Metadata> {
  const { lang } = await params
  const copy = await getPageCopy(lang, 'home')
  return { title: copy.title, description: copy.description, alternates: { canonical: `/${lang}`, languages: languageAlternates() } }
}

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params
  const t = ui[lang]
  const copy = await getPageCopy(lang, 'home')
  const posts = await getPosts(lang, 3)
  const fr = lang === 'fr'
  return <div className={styles.home} data-home-motion>
    <HomeCinematicMotion />
    <section className="hero"><div className="wrap hero-grid">
      <div className="hero-copy"><div className="eyebrow hero-eyebrow"><span className="asterisk" aria-hidden="true">✳</span> {copy.eyebrow}</div><h1>{copy.title}</h1><p className="hero-description">{copy.description}</p><div className="hero-actions"><a className="button button-dark" href={demoUrl} target="_blank" rel="noopener noreferrer">{t.demo}<ArrowUpRight size={18} /></a><a className="text-link hero-call-action" href={aiDemoPhone.href}><PhoneCall size={17} aria-hidden="true" />{fr ? 'Tester l’assistant IA' : 'Try the AI assistant'}</a></div><div className="hero-call-note"><span>{aiDemoPhone.display}</span><AiCallNotice locale={lang} /></div></div>
      <HeroEcosystem locale={lang} />
    </div></section>

    <ScrollStory locale={lang} />

    <TrustStrip locale={lang} />

    <div className={styles.splitStatement} data-cinematic-divider>
      <span className={styles.statementLabel}>ASK / {fr ? 'L’IA. AVEC VOTRE ÉQUIPE.' : 'AI. WITH YOUR TEAM.'}</span>
      <p><span>{fr ? 'À l’IA, le quotidien.' : 'AI handles the routine.'}</span><span>{fr ? 'À vous, l’essentiel.' : 'You focus on what matters.'}</span></p>
      <div className={styles.statementDescription}>{fr ? 'Horaires, services, modalités d’accueil : commencez par les questions aux réponses bien établies. Réservez les situations particulières à l’expertise de votre équipe.' : 'Hours, services, access details: start with questions that have well-established answers. Leave individual situations to your team’s expertise.'}</div>
      <div className={styles.statementFoot}><span>{fr ? 'VOIX · MESSAGES · RELAIS HUMAIN' : 'VOICE · MESSAGES · HUMAN HANDOFF'}</span><span aria-hidden="true">↙</span></div>
    </div>

    <section className="section section-capabilities wrap"><SectionHeading number={fr ? '02 / FONCTIONNALITÉS' : '02 / CAPABILITIES'} eyebrow={fr ? 'Les briques de votre accueil client' : 'Build your customer front desk'} title={fr ? 'Choisissez ce qui sert votre activité.' : 'Choose what fits your business.'} /><div className="capabilities-grid"><div className="capability"><span className="capability-icon"><MessageCircleMore size={26} strokeWidth={1.6} /></span><span>01</span><h3>{fr ? 'Ouvrir la messagerie' : 'Open a messaging channel'}</h3><p>{fr ? 'WhatsApp, Instagram, Telegram ou widget web : sélectionnez les points de contact à activer pour vos clients.' : 'WhatsApp, Instagram, Telegram, or a web widget: choose the points of contact to enable for your customers.'}</p></div><div className="capability"><span className="capability-icon"><Headphones size={26} strokeWidth={1.6} /></span><span>02</span><h3>{fr ? 'Accueillir les appels' : 'Welcome incoming calls'}</h3><p>{fr ? 'Définissez les questions que l’assistant vocal peut traiter et les situations à orienter vers une personne.' : 'Define the questions the voice assistant can handle and the situations to route to a person.'}</p></div><div className="capability"><span className="capability-icon"><PlugZap size={26} strokeWidth={1.6} /></span><span>03</span><h3>{fr ? 'Préparer les réponses' : 'Prepare your reference content'}</h3><p>{fr ? 'Rassemblez les informations utiles sur vos services et votre fonctionnement pour guider les réponses de l’assistant.' : 'Bring together useful information about your services and processes to guide the assistant’s answers.'}</p></div></div></section>

    <MultichannelSection locale={lang} />

    <IndustryPreview locale={lang} />

    {specialtyExplorerEnabled && <SpecialtyExplorer locale={lang} />}

    <section className="section section-voice"><div className="wrap voice-grid"><VoiceVisual locale={lang} /><div className="voice-copy"><span className="section-kicker"><span>{fr ? '05 / L’ASSISTANCE VOCALE' : '05 / VOICE ASSISTANCE'}</span><span className="kicker-rule" /></span><span className="eyebrow eyebrow-small">{fr ? 'Préparer l’accueil téléphonique' : 'Plan your phone experience'}</span><h2>{fr ? <>Au téléphone, <em>un accueil bien défini.</em></> : <>On the phone, <em>set clear expectations.</em></>}</h2><p>{fr ? 'Un assistant vocal peut accueillir les appels entrants. Avant la mise en service, précisez son périmètre, les modalités de relais et l’information donnée aux appelants. L’enregistrement et la transcription dépendent du déploiement retenu.' : 'A voice assistant can welcome incoming calls. Before launch, define its scope, the handoff process, and what callers are told. Recording and transcription depend on the chosen deployment.'}</p><div className="voice-list"><span><Check size={17} /> {fr ? 'Un périmètre de réponses défini' : 'An agreed scope for answers'}</span><span><Check size={17} /> {fr ? 'Des appelants informés de la présence de l’IA' : 'Callers informed that they are speaking with AI'}</span><span><Check size={17} /> {fr ? 'Des modalités de relais à préciser avec vous' : 'A handoff process to agree on with you'}</span></div><Link href={localizedPath(lang, 'contact')} className="text-link">{fr ? 'Discuter de votre accueil vocal' : 'Discuss your voice setup'} <ArrowUpRight size={18} /></Link></div></div></section>

    <section className="section section-journal"><div className="wrap"><div className="journal-heading"><SectionHeading number={fr ? '06 / LE BLOG' : '06 / BLOG'} eyebrow={fr ? 'À lire sur le blog' : 'From the blog'} title={fr ? 'Pour aller plus loin.' : 'Explore more ideas.'} /><Link href={localizedPath(lang, 'blog')} className="text-link">{t.allArticles}<ArrowUpRight size={18} /></Link></div>{posts.length ? <div className="article-grid">{posts.map((post) => <ArticleCard key={post.id} post={post} locale={lang} />)}</div> : <div className="journal-empty"><span>✳</span><p>{t.emptyBlog}</p><Link href={localizedPath(lang, 'blog')}>{t.nav.blog} <ArrowRight size={17} /></Link></div>}</div></section>
  </div>
}
