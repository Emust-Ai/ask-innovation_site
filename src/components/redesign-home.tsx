import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, PhoneCall } from 'lucide-react'
import type { BlogPost } from '@/lib/cms'
import { aiDemoPhone, demoUrl, featuresPath, industryPath, localizedPath, type Locale } from '@/lib/i18n'
import { AskDashboard } from './ask-dashboard'
import { ArticleCard } from './sections'
import { RedesignFlow } from './redesign-flow'
import { RedesignMotion } from './redesign-motion'
import { RedesignHeroScene } from './redesign-hero-scene'
import { AiCallNotice } from './ai-call-notice'
import { RedesignEveryday } from './redesign-everyday'
import { RedesignChannelScene } from './redesign-channel-scene'
import { RedesignBrandSculpture } from './redesign-brand-sculpture'
import { IntegrationCatalog } from './integration-catalog'

type Props = { locale: Locale; posts: BlogPost[]; customTitle?: string; customDescription?: string }
const clients = [
  { name: 'Éoliberty', file: 'eoliberty.png', width: 361, height: 114 },
  { name: 'Borneco', file: 'borneco.png', width: 500, height: 121 },
  { name: 'WattzHub', file: 'wattzhub.png', width: 2824, height: 851 },
  { name: 'Continuous Net', file: 'continuousnet.svg', width: 1000, height: 200 },
]

export function RedesignHome({ locale, posts, customTitle, customDescription }: Props) {
  const fr = locale === 'fr'
  return <RedesignMotion locale={locale}>
    <section className="ask-hero" aria-labelledby="ask-hero-title"><div className="ask-hero-inner"><div className="ask-hero-copy"><h1 id="ask-hero-title">{customTitle || (fr ? <>Vos clients parlent.<br /><em>ASK fait avancer</em><br />la conversation.</> : <>Your customers talk.<br /><em>ASK moves</em><br />the conversation forward.</>)}</h1><p>{customDescription || (fr ? 'Un assistant IA pour les appels et les messages courants. Il répond à partir de vos informations, puis votre équipe prend le relais quand il le faut.' : 'An AI assistant for everyday calls and messages. It responds using your information, then your team takes over when needed.')}</p><div className="ask-hero-actions"><Link href={featuresPath(locale)} className="ask-button ask-button-lime">{fr ? 'Explorer le produit' : 'Explore the product'}<ArrowUpRight size={19} aria-hidden="true" /></Link><a href={demoUrl} target="_blank" rel="noopener noreferrer" className="ask-button ask-button-line">{fr ? 'Réserver une démo' : 'Book a demo'}<ArrowUpRight size={19} aria-hidden="true" /></a></div></div><RedesignHeroScene locale={locale} /></div><div className="ask-hero-bottom"><span>ASK INNOVATION <b>·</b> {fr ? 'VOIX + MESSAGES' : 'VOICE + MESSAGES'}</span><a href="#ask-proof">{fr ? 'Découvrir' : 'Discover'}<ArrowDown size={16} aria-hidden="true" /></a></div></section>

    <div className="ask-overview"><div className="ask-proof" id="ask-proof" aria-label={fr ? 'Ils nous font confiance' : 'Trusted by'}><span>{fr ? 'Ils nous font confiance' : 'In good company'}</span><div>{clients.map(client => <Image key={client.file} src={`/trust-logos/${client.file}`} alt={client.name} width={client.width} height={client.height} sizes="(max-width: 700px) 40vw, 160px" />)}</div></div>

    <section className="ask-statement"><div className="ask-statement-copy"><p>{fr ? <>Moins de questions sans réponse.<br /><em>Plus de place pour les vraies conversations.</em></> : <>Fewer unanswered questions.<br /><em>More room for real conversations.</em></>}</p><span>{fr ? 'L’IA prend en charge le quotidien. Votre équipe reste au centre.' : 'AI handles the everyday. Your team stays at the center.'}</span></div><RedesignEveryday locale={locale} /></section></div>

    <RedesignFlow locale={locale} />

    <section className="ask-channels"><div className="ask-channels-head"><h2>{fr ? <>Un accueil,<br />partout où <em>ils vous parlent.</em></> : <>One welcome,<br />wherever <em>they reach you.</em></>}</h2><p>{fr ? 'Appels, SMS, WhatsApp, Instagram, Telegram et widget web : choisissez les canaux adaptés à votre activité.' : 'Calls, SMS, WhatsApp, Instagram, Telegram and web widget: choose the channels that fit your business.'}</p></div><RedesignChannelScene locale={locale} /><small>{fr ? 'Canaux disponibles selon votre configuration.' : 'Channel availability depends on your setup.'}</small></section>

    <section className="ask-workspace" id="workspace"><div className="ask-workspace-heading"><div><h2>{fr ? <>Une vue d’ensemble.<br /><em>Le détail à portée de main.</em></> : <>The full picture.<br /><em>Every detail within reach.</em></>}</h2></div><div><p>{fr ? 'Retrouvez les échanges de vos canaux activés dans un même espace. Choisissez une conversation dans cet aperçu et voyez comment l’IA et votre équipe peuvent se passer le relais.' : 'Find conversations from your enabled channels in one workspace. Select a conversation in this preview and see how AI and your team can hand it over.'}</p><Link href={featuresPath(locale)} className="ask-link">{fr ? 'Toutes les fonctionnalités' : 'All features'}<ArrowUpRight size={18} /></Link></div></div><AskDashboard locale={locale} /><p className="ask-dashboard-caption">{fr ? 'Votre interface ASK · Données fictives · Essayez une conversation' : 'Your ASK interface · Sample data · Try a conversation'}</p></section>

    <IntegrationCatalog locale={locale} />

    <section className="ask-voice"><div className="ask-voice-visual"><div className="ask-voice-rings" /><div className="ask-voice-wave" aria-hidden="true">{[18, 31, 48, 23, 64, 42, 83, 54, 95, 67, 43, 79, 56, 91, 36, 62, 82, 44, 69, 30, 53, 24, 40, 18].map((height, index) => <i key={index} style={{ height: `${height}%`, animationDelay: `${index * -0.12}s` }} />)}</div><div className="ask-voice-core"><PhoneCall size={38} strokeWidth={1.4} aria-hidden="true" /></div><span>{fr ? 'Bonjour, comment puis-je vous aider ?' : 'Hello, how can I help?'}</span></div><div className="ask-voice-copy"><h2>{fr ? <>Une voix qui accueille.<br /><em>Une équipe qui reste proche.</em></> : <>A voice that welcomes.<br /><em>A team that stays close.</em></>}</h2><p>{fr ? 'Définissez les questions que l’assistant vocal peut traiter, les informations qu’il utilise et les situations à transmettre à une personne.' : 'Define the questions the voice assistant can handle, the information it uses, and the situations that need a person.'}</p><a href={aiDemoPhone.href} className="ask-link">{fr ? 'Tester l’assistant vocal' : 'Try the voice assistant'}<ArrowUpRight size={18} /></a><div className="ask-voice-notice"><AiCallNotice locale={locale} /></div></div></section>

    <section className="ask-sectors"><div className="ask-section-head"><h2>{fr ? <>Pour votre métier.<br /><em>À votre manière.</em></> : <>For your work.<br /><em>On your terms.</em></>}</h2><Link href={industryPath(locale)} className="ask-link">{fr ? 'Explorer tous les métiers' : 'Explore every sector'}<ArrowUpRight size={18} /></Link></div><div className="ask-sector-grid">{[
      { slug: 'healthcare', src: '/industries/healthcare.jpg', fr: 'Santé', en: 'Healthcare', detailFr: 'Informer et orienter, avec l’humain pour les situations sensibles.', detailEn: 'Inform and guide, with people for sensitive situations.' },
      { slug: 'ecommerce', src: '/industries/ecommerce.jpg', fr: 'E-commerce', en: 'E-commerce', detailFr: 'Rester présent avant et après l’achat.', detailEn: 'Be there before and after a purchase.' },
      { slug: 'real-estate', src: '/industries/real-estate.jpg', fr: 'Immobilier', en: 'Real estate', detailFr: 'Accompagner les premières questions sur vos biens.', detailEn: 'Guide the first questions about your properties.' },
    ].map((sector) => <Link key={sector.slug} href={industryPath(locale, sector.slug)} className="ask-sector"><div className="ask-sector-image"><Image src={sector.src} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" /></div><div><h3>{sector[locale]}</h3><ArrowUpRight size={22} /></div><p>{fr ? sector.detailFr : sector.detailEn}</p></Link>)}</div></section>

    {posts.length > 0 && <section className="ask-journal"><div className="ask-section-head"><h2>{fr ? 'À lire, à explorer.' : 'Ideas to explore.'}</h2><Link href={localizedPath(locale, 'blog')} className="ask-link">{fr ? 'Tous les articles' : 'All articles'}<ArrowUpRight size={18} /></Link></div><div className="ask-journal-grid">{posts.map(post => <ArticleCard key={post.id} post={post} locale={locale} />)}</div></section>}

    <section className="ask-close"><RedesignBrandSculpture /><div className="ask-close-copy"><h2>{fr ? <>La suite commence<br />par <em>une conversation.</em></> : <>What comes next starts<br />with <em>a conversation.</em></>}</h2><p>{fr ? 'Montrez-nous comment vos clients vous parlent. Imaginons ensemble la suite.' : 'Show us how your customers reach you. Let’s explore what comes next.'}</p><div className="ask-close-actions"><a href={demoUrl} target="_blank" rel="noopener noreferrer" className="ask-button ask-button-lime">{fr ? 'Parlons de votre projet' : 'Let’s talk about your project'}<ArrowUpRight size={19} /></a><Link href={localizedPath(locale, 'contact')} className="ask-link">{fr ? 'Nous écrire' : 'Write to us'}<ArrowUpRight size={19} /></Link></div></div></section>
  </RedesignMotion>
}
