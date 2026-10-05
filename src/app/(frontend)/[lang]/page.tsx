import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Headphones, MessageCircleMore, PlugZap } from 'lucide-react'
import { ConversationVisual, MiniDashboard, VoiceVisual } from '@/components/visuals'
import { getPageCopy, getPosts } from '@/lib/cms'
import { demoUrl, industryPath, languageAlternates, localizedPath, ui, type Locale } from '@/lib/i18n'
import { ArticleCard, SectionHeading } from '@/components/sections'
import { SpecialtyExplorer } from '@/components/specialty-explorer'
import { MultichannelSection } from '@/components/multichannel-section'
import { IndustryPreview } from '@/components/industry-sections'
import { specialtyExplorerEnabled } from '@/lib/features'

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
  return <>
    <section className="hero"><div className="wrap hero-grid">
      <div className="hero-copy"><div className="eyebrow"><span className="asterisk">✳</span> {copy.eyebrow}</div><h1>{copy.title}</h1><p className="hero-description">{copy.description}</p><div className="hero-actions"><a className="button button-dark" href={demoUrl} target="_blank" rel="noopener noreferrer">{t.demo}<ArrowUpRight size={18} /></a><Link className="text-link" href={industryPath(lang)}>{t.explore}<ArrowRight size={18} /></Link></div><div className="hero-footnote"><span className="hero-line" /> <span>01 / 04</span><span>{fr ? 'FAIT POUR LES HUMAINS. PROPULSÉ PAR L’IA.' : 'MADE FOR PEOPLE. POWERED BY AI.'}</span></div></div>
      <ConversationVisual locale={lang} />
    </div><div className="hero-bottom wrap"><span>{fr ? 'FAITES DÉFILER POUR DÉCOUVRIR' : 'SCROLL TO EXPLORE'}</span><ArrowDown size={16} /></div></section>

    <section className="intro-band"><div className="wrap intro-band-inner"><p>{fr ? 'La conversation est votre plus grande opportunité.' : 'Conversation is your greatest opportunity.'}</p><span>{fr ? 'NOUS VOUS AIDONS À EN FAIRE PLUS.' : 'LET’S MAKE MORE OF IT.'} <ArrowUpRight size={17} /></span></div></section>

    <div className="motion-ticker" aria-hidden="true"><div className="motion-ticker-track">{[0, 1].map((copy) => <div className="motion-ticker-group" key={copy}>{(fr ? ['LA VOIX', 'LES MESSAGES', 'L’HUMAIN', 'VOTRE EXPERTISE'] : ['VOICE', 'MESSAGING', 'PEOPLE', 'YOUR EXPERTISE']).map((item) => <span key={item}><i>✳</i>{item}</span>)}</div>)}</div></div>

    <IndustryPreview locale={lang} />

    {specialtyExplorerEnabled && <SpecialtyExplorer locale={lang} />}

    <section className="section section-difference"><div className="wrap difference-grid"><div className="difference-copy"><span className="section-kicker"><span>02 / THE WHY</span><span className="kicker-rule" /></span><span className="eyebrow eyebrow-small">{fr ? 'Une autre idée de l’intelligence' : 'A different kind of intelligence'}</span><h2>{fr ? <>L’IA la plus utile est celle qui <em>vous ressemble.</em></> : <>The most useful AI is the one that <em>sounds like you.</em></>}</h2><p>{fr ? 'Pas de réponses génériques. Nos assistants s’appuient sur vos connaissances, vos processus et votre façon de parler. Résultat : des échanges qui font vraiment la différence.' : 'No generic answers. Our assistants are grounded in your knowledge, your processes and your voice. The result: interactions that actually make a difference.'}</p><Link href={localizedPath(lang, 'a-propos')} className="text-link">{fr ? 'Notre approche' : 'Our approach'} <ArrowUpRight size={18} /></Link><div className="difference-mark">✳</div></div><div className="difference-visual"><div className="difference-visual-title"><span>ASK / WORKSPACE</span><span>✳</span></div><MiniDashboard locale={lang} /><div className="difference-visual-foot"><span><Check size={17} /> {fr ? 'Une expérience unifiée' : 'One connected experience'}</span><span>↗</span></div></div></div></section>

    <section className="section section-capabilities wrap"><SectionHeading number="03 / THE HOW" eyebrow={fr ? 'Pensé pour être simple' : 'Designed to feel simple'} title={fr ? 'La bonne technologie, au service du bon moment.' : 'The right technology, for the moments that matter.'} /><div className="capabilities-grid"><div className="capability"><span className="capability-icon"><MessageCircleMore size={26} strokeWidth={1.6} /></span><span>01</span><h3>{fr ? 'Partout où ils vous parlent' : 'Wherever they reach you'}</h3><p>{fr ? 'WhatsApp, Instagram, Telegram et votre site web. Une expérience cohérente sur tous vos canaux.' : 'WhatsApp, Instagram, Telegram and your website. One consistent experience across channels.'}</p></div><div className="capability"><span className="capability-icon"><Headphones size={26} strokeWidth={1.6} /></span><span>02</span><h3>{fr ? 'Une voix qui écoute vraiment' : 'A voice that truly listens'}</h3><p>{fr ? 'Une assistance vocale IA avec conversations enregistrées et transcrites pour garder le fil de chaque échange.' : 'AI voice assistance with recorded and transcribed conversations, so nothing gets lost.'}</p></div><div className="capability"><span className="capability-icon"><PlugZap size={26} strokeWidth={1.6} /></span><span>03</span><h3>{fr ? 'Votre expertise, intégrée' : 'Built around your expertise'}</h3><p>{fr ? 'Connectez votre savoir métier à l’IA et passez le relais à votre équipe quand l’humain compte le plus.' : 'Connect your business knowledge to AI, and bring in your team when the human touch matters most.'}</p></div></div></section>

    <MultichannelSection locale={lang} />

    <section className="section section-voice"><div className="wrap voice-grid"><VoiceVisual locale={lang} /><div className="voice-copy"><span className="section-kicker"><span>04 / THE EXPERIENCE</span><span className="kicker-rule" /></span><span className="eyebrow eyebrow-small">{fr ? 'La voix rencontre l’intelligence' : 'Voice meets intelligence'}</span><h2>{fr ? <>Une vraie conversation. <em>À chaque appel.</em></> : <>A real conversation. <em>Every time.</em></>}</h2><p>{fr ? 'Une voix qui accueille, comprend et accompagne. Chaque appel peut être enregistré, transcrit et retrouvé dans un même espace de travail, pour assurer la continuité du service.' : 'A voice that welcomes, understands and helps. Every call can be recorded, transcribed and found in one workspace, keeping service connected.'}</p><div className="voice-list"><span><Check size={17} /> {fr ? 'Appels enregistrés et transcrits' : 'Recorded and transcribed calls'}</span><span><Check size={17} /> {fr ? 'Historique unifié avec vos messages' : 'One history across calls and messages'}</span><span><Check size={17} /> {fr ? 'L’humain prend le relais au bon moment' : 'Human handoff when it matters'}</span></div><Link href={industryPath(lang)} className="text-link">{fr ? 'Explorer les métiers' : 'Explore sectors'} <ArrowUpRight size={18} /></Link></div></div></section>

    <section className="section section-process wrap"><SectionHeading number="05 / THE WAY FORWARD" eyebrow={fr ? 'Simple à démarrer, conçu pour durer' : 'Easy to start, built to last'} title={fr ? 'De votre expertise à votre prochain avantage.' : 'From your expertise to your next advantage.'} /><div className="process-steps"><div><span className="step-number">01</span><h3>{fr ? 'On vous écoute.' : 'We listen.'}</h3><p>{fr ? 'Nous explorons vos besoins, vos équipes et les conversations qui comptent.' : 'We explore your needs, your team and the conversations that matter.'}</p></div><div><span className="step-number">02</span><h3>{fr ? 'On construit ensemble.' : 'We build together.'}</h3><p>{fr ? 'Nous configurons une intelligence adaptée à votre métier et à votre marque.' : 'We shape intelligence around your business and your brand.'}</p></div><div><span className="step-number">03</span><h3>{fr ? 'On avance, toujours.' : 'We keep moving.'}</h3><p>{fr ? 'Nous déployons, suivons et améliorons chaque interaction au fil du temps.' : 'We launch, learn and improve every interaction over time.'}</p></div></div></section>

    <section className="section section-journal"><div className="wrap"><div className="journal-heading"><SectionHeading number="06 / THE IDEAS" eyebrow={fr ? 'Depuis notre journal' : 'From our journal'} title={fr ? 'Curieux de voir plus loin ?' : 'Curious about what’s next?'} /><Link href={localizedPath(lang, 'blog')} className="text-link">{t.allArticles}<ArrowUpRight size={18} /></Link></div>{posts.length ? <div className="article-grid">{posts.map((post) => <ArticleCard key={post.id} post={post} locale={lang} />)}</div> : <div className="journal-empty"><span>✳</span><p>{t.emptyBlog}</p><Link href={localizedPath(lang, 'blog')}>{t.nav.blog} <ArrowRight size={17} /></Link></div>}</div></section>
  </>
}
