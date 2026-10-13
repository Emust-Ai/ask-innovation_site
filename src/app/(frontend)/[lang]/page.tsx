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
      <div className={styles.statementDescription}>{fr ? 'Confiez les demandes courantes à nos assistants IA, à partir de vos informations. Votre équipe garde la main sur les échanges qui demandent son attention.' : 'Let our AI assistants handle common enquiries using your information. Your team stays in control of conversations that need their attention.'}</div>
      <div className={styles.statementFoot}><span>{fr ? 'VOIX · MESSAGES · RELAIS HUMAIN' : 'VOICE · MESSAGES · HUMAN HANDOFF'}</span><span aria-hidden="true">↙</span></div>
    </div>

    <section className="section section-capabilities wrap"><SectionHeading number={fr ? '02 / FONCTIONNALITÉS' : '02 / CAPABILITIES'} eyebrow={fr ? 'Ce que vous pouvez activer' : 'What you can enable'} title={fr ? 'Voix, messages et relais humain.' : 'Voice, messaging and human handoff.'} /><div className="capabilities-grid"><div className="capability"><span className="capability-icon"><MessageCircleMore size={26} strokeWidth={1.6} /></span><span>01</span><h3>{fr ? 'Messagerie selon vos canaux' : 'Messaging on your channels'}</h3><p>{fr ? 'WhatsApp, Instagram, Telegram et widget web, selon les canaux activés pour votre organisation.' : 'WhatsApp, Instagram, Telegram and a web widget, depending on the channels enabled for your organization.'}</p></div><div className="capability"><span className="capability-icon"><Headphones size={26} strokeWidth={1.6} /></span><span>02</span><h3>{fr ? 'Assistance vocale' : 'Voice assistance'}</h3><p>{fr ? 'Un assistant IA peut répondre aux appels et conserver enregistrement et transcription selon la configuration retenue.' : 'An AI assistant can answer calls and retain a recording and transcript depending on your setup.'}</p></div><div className="capability"><span className="capability-icon"><PlugZap size={26} strokeWidth={1.6} /></span><span>03</span><h3>{fr ? 'Réponses guidées par vos contenus' : 'Answers using your content'}</h3><p>{fr ? 'Fournissez vos informations métier et laissez vos équipes reprendre les cas qui demandent une personne.' : 'Provide your business information and let your team take over requests that need a person.'}</p></div></div></section>

    <MultichannelSection locale={lang} />

    <IndustryPreview locale={lang} />

    {specialtyExplorerEnabled && <SpecialtyExplorer locale={lang} />}

    <section className="section section-voice"><div className="wrap voice-grid"><VoiceVisual locale={lang} /><div className="voice-copy"><span className="section-kicker"><span>{fr ? '05 / L’ASSISTANCE VOCALE' : '05 / VOICE ASSISTANCE'}</span><span className="kicker-rule" /></span><span className="eyebrow eyebrow-small">{fr ? 'Quand un client vous appelle' : 'When a customer calls'}</span><h2>{fr ? <>Un assistant vocal pour accueillir <em>les demandes courantes.</em></> : <>A voice assistant for <em>common enquiries.</em></>}</h2><p>{fr ? 'Selon votre configuration, l’assistant répond à un appel entrant, s’appuie sur vos informations et transmet les situations qui nécessitent votre équipe. Les appels peuvent être enregistrés et transcrits pour assurer le suivi.' : 'Depending on your setup, the assistant answers an incoming call, uses your information and passes requests that need your team along. Calls can be recorded and transcribed to support follow-up.'}</p><div className="voice-list"><span><Check size={17} /> {fr ? 'Enregistrement et transcription selon la configuration' : 'Recording and transcription depending on setup'}</span><span><Check size={17} /> {fr ? 'Suivi des échanges dans un espace de travail' : 'Conversation history in one workspace'}</span><span><Check size={17} /> {fr ? 'Relais vers votre équipe si nécessaire' : 'Handoff to your team when needed'}</span></div><Link href={localizedPath(lang, 'tarifs')} className="text-link">{fr ? 'Voir les offres' : 'See plans'} <ArrowUpRight size={18} /></Link></div></div></section>

    <section className="section section-journal"><div className="wrap"><div className="journal-heading"><SectionHeading number={fr ? '06 / LE BLOG' : '06 / BLOG'} eyebrow={fr ? 'À lire sur le blog' : 'From the blog'} title={fr ? 'Pour aller plus loin.' : 'Explore more ideas.'} /><Link href={localizedPath(lang, 'blog')} className="text-link">{t.allArticles}<ArrowUpRight size={18} /></Link></div>{posts.length ? <div className="article-grid">{posts.map((post) => <ArticleCard key={post.id} post={post} locale={lang} />)}</div> : <div className="journal-empty"><span>✳</span><p>{t.emptyBlog}</p><Link href={localizedPath(lang, 'blog')}>{t.nav.blog} <ArrowRight size={17} /></Link></div>}</div></section>
  </div>
}
