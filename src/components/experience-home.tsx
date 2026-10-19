import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, LayoutGrid, Phone } from 'lucide-react'
import type { BlogPost } from '@/lib/cms'
import { aiDemoPhone, demoUrl, featuresPath, industryPath, localizedPath, type Locale } from '@/lib/i18n'
import { AiCallNotice } from './ai-call-notice'
import { ConnectionMotion } from './connection-motion'
import { ExpandingReel } from './expanding-reel'
import { ToolConnections } from './tool-connections'
import { ConversationPreview } from './conversation-preview'
import { ExperienceChapters } from './experience-chapters'
import { ExperienceSectionMotion } from './experience-section-motion'
import { DancingLines } from './dancing-lines'
import { ExperienceHero } from './experience-hero'
import { HandoffSequence } from './handoff-sequence'

type Props = { locale: Locale; customTitle?: string; customDescription?: string; posts: BlogPost[] }

const clients = [
  { name: 'Éoliberty', file: 'eoliberty.png', width: 361, height: 114 },
  { name: 'Borneco', file: 'borneco.png', width: 500, height: 121 },
  { name: 'WattzHub', file: 'wattzhub.png', width: 2824, height: 851 },
  { name: 'Continuous Net', file: 'continuousnet.svg', width: 1000, height: 200 },
]

export function ExperienceHome({ locale, customTitle, customDescription, posts }: Props) {
  const fr = locale === 'fr'
  return <div className="signal-experience" data-signal-experience data-locale={locale}>
    <ConnectionMotion locale={locale} />
    <ExperienceChapters locale={locale} />
    <ExperienceSectionMotion />
    <DancingLines />

    <ExperienceHero locale={locale} customTitle={customTitle} customDescription={customDescription} />

    <section id="signal-intro" className="signal-manifesto signal-content" data-signal-chapter="1" data-drawing-section="intro" aria-labelledby="signal-manifesto-title">
      <div className="signal-section-label"><span>01 / {fr ? 'LE LIEN' : 'THE CONNECTION'}</span><span aria-hidden="true">↓</span></div>
      <h2 id="signal-manifesto-title">{fr ? <>Tout commence<br />par <em>un échange.</em></> : <>It all starts<br />with <em>a conversation.</em></>}</h2>
      <div className="signal-manifesto-foot"><span className="signal-cross" aria-hidden="true">✳</span><p>{fr ? 'Derrière chaque appel, chaque message, il y a une personne. ASK associe assistants IA et relais humain pour donner à vos échanges une place centrale.' : 'Behind every call and every message is a person. ASK brings AI assistance and human support together, keeping conversations at the center.'}</p><Link href={featuresPath(locale)} className="signal-text-link">{fr ? 'Ce que fait ASK' : 'What ASK does'}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </section>

    <ExpandingReel locale={locale} />

    <section id="signal-voice" className="signal-chapter signal-voice signal-content" data-signal-chapter="2" data-drawing-section="voice" aria-labelledby="signal-voice-title">
      <div className="signal-section-label"><span>02 / {fr ? 'LA VOIX' : 'VOICE'}</span><span>{fr ? 'UN APPEL. UN PREMIER CONTACT.' : 'ONE CALL. A FIRST CONNECTION.'}</span></div>
      <div className="signal-chapter-grid">
        <div className="signal-voice-art" aria-hidden="true"><div className="signal-orbit" /><div className="signal-wave">{[9, 18, 36, 58, 28, 73, 100, 47, 82, 126, 74, 106, 58, 88, 40, 64, 23, 40, 15, 8].map((height, index) => <i key={index} style={{ '--bar-height': `${height}px`, '--bar-delay': `${index * -.14}s` } as React.CSSProperties} />)}</div><span className="signal-art-label"><Phone size={13} />{fr ? 'ASSISTANT VOCAL IA' : 'AI VOICE ASSISTANT'}</span><span className="signal-art-coordinate">[ SIGNAL / 01 ]</span></div>
        <div className="signal-chapter-copy"><span className="signal-overline">{fr ? 'CHAQUE VOIX COMPTE.' : 'EVERY VOICE MATTERS.'}</span><h2 id="signal-voice-title">{fr ? <>À l’écoute.<br /><em>Dès l’appel.</em></> : <>A voice.<br /><em>Not a barrier.</em></>}</h2><p>{fr ? 'Un assistant vocal IA accueille les appels et répond aux questions prévues, à partir de vos informations métier. Le périmètre et les modalités de relais se définissent avec vous.' : 'An AI voice assistant welcomes calls and answers supported questions using your business information. You define its scope and agree on how your team can take over.'}</p><a className="signal-pill signal-pill-outline" href={aiDemoPhone.href}>{fr ? 'Écouter l’assistant' : 'Hear the assistant'}<Phone size={17} aria-hidden="true" /></a><div className="signal-call-notice"><AiCallNotice locale={locale} /></div></div>
      </div>
    </section>

    <section id="signal-messages" className="signal-chapter signal-messages signal-content" data-signal-chapter="3" data-drawing-section="messages" aria-labelledby="signal-messages-title">
      <div className="signal-section-label"><span>03 / {fr ? 'LES MESSAGES' : 'MESSAGING'}</span><span>{fr ? 'MOINS D’ÉPARPILLEMENT. PLUS DE CONTEXTE.' : 'LESS SCATTER. MORE CONTEXT.'}</span></div>
      <div className="signal-chapter-grid">
        <div className="signal-chapter-copy"><span className="signal-overline">{fr ? 'LE FIL NE SE PERD PAS.' : 'KEEP THE CONVERSATION GOING.'}</span><h2 id="signal-messages-title">{fr ? <>Plus de liens.<br /><em>Moins d’onglets.</em></> : <>More connection.<br /><em>Fewer tabs.</em></>}</h2><p>{fr ? 'Réunissez les messages de vos canaux activés dans un même espace. L’assistant IA répond aux questions courantes. Votre équipe retrouve les échanges et le contexte disponible.' : 'Bring messages from your enabled channels into one workspace. The AI assistant answers common questions. Your team can pick up conversations with the available context.'}</p><div className="signal-channel-list"><span>WhatsApp</span><span>Instagram</span><span>Telegram</span><span>{fr ? 'Widget web' : 'Web widget'}</span></div><small className="signal-qualification">{fr ? 'Canaux disponibles selon votre configuration.' : 'Channel availability depends on your setup.'}</small><Link className="signal-text-link" href={featuresPath(locale)}>{fr ? 'Explorer la messagerie' : 'Explore messaging'}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        <ConversationPreview locale={locale} />
      </div>
    </section>

    <HandoffSequence locale={locale} />

    <ToolConnections locale={locale} />

    <section id="signal-world" className="signal-context signal-content" data-signal-chapter="5" data-drawing-section="world" aria-labelledby="signal-context-title">
      <div className="signal-section-label"><span>06 / {fr ? 'VOTRE MONDE' : 'YOUR WORLD'}</span><Link className="signal-text-link" href={industryPath(locale)}>{fr ? 'Tous les métiers' : 'Explore sectors'}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      <div className="signal-context-heading"><h2 id="signal-context-title">{fr ? <>Votre activité.<br /><em>Votre façon de faire.</em></> : <>Your business.<br /><em>Your way.</em></>}</h2><p>{fr ? 'Les bonnes réponses commencent par votre réalité : vos services, vos horaires, les questions de vos clients.' : 'The right answers start with your reality: your services, your hours, the questions your customers ask.'}</p></div>
      <div className="signal-sector-grid">{[
        { slug: 'healthcare', label: fr ? 'Santé & soins' : 'Healthcare', detail: fr ? 'Informer. Orienter. Accueillir.' : 'Inform. Guide. Welcome.' },
        { slug: 'ecommerce', label: fr ? 'Commerce & services' : 'Retail & services', detail: fr ? 'Des questions. Des réponses utiles.' : 'Real questions. Useful answers.' },
      ].map((sector, index) => <Link className="signal-sector" key={sector.slug} href={industryPath(locale, sector.slug)}><span className="signal-sector-symbol" aria-hidden="true">{index === 0 ? '✳' : '↗'}</span><div className="signal-sector-top"><span>0{index + 1}</span><ArrowUpRight size={22} aria-hidden="true" /></div><div className="signal-sector-bottom"><span>{sector.detail}</span><h3>{sector.label}</h3></div></Link>)}<Link className="signal-sector signal-sector-all" href={industryPath(locale)}><span className="signal-sector-all-icon"><LayoutGrid size={28} aria-hidden="true" /></span><div><small>{fr ? 'ET VOTRE ACTIVITÉ ?' : 'WHAT ABOUT YOUR BUSINESS?'}</small><h3>{fr ? 'Voir toutes les activités' : 'See all activities'}</h3><p>{fr ? 'Découvrez les usages adaptés à votre métier.' : 'Explore the use cases that fit your business.'}</p></div><ArrowUpRight size={28} aria-hidden="true" /></Link></div>
      <div className="signal-clients"><span>{fr ? 'ILS NOUS FONT CONFIANCE' : 'IN GOOD COMPANY'}</span><div>{clients.map(client => <Image key={client.file} src={`/trust-logos/${client.file}`} alt={client.name} width={client.width} height={client.height} sizes="(max-width: 700px) 40vw, 190px" />)}</div></div>
    </section>

    {posts.length > 0 && <section className="signal-journal signal-content" aria-labelledby="signal-journal-title"><div className="signal-section-label"><h2 id="signal-journal-title">{fr ? 'À lire. À penser.' : 'Ideas worth a conversation.'}</h2><Link className="signal-text-link" href={localizedPath(locale, 'blog')}>{fr ? 'Le journal' : 'The journal'}<ArrowUpRight size={18} aria-hidden="true" /></Link></div><div className="signal-journal-list">{posts.map((post, index) => <Link key={post.id} href={localizedPath(locale, `blog/${encodeURIComponent(post.slug)}`)}><span>0{index + 1}</span><div><small>{post.category || (fr ? 'IDÉES' : 'INSIGHTS')}</small><h3>{post.title}</h3></div><ArrowUpRight size={28} aria-hidden="true" /></Link>)}</div></section>}

    <section id="signal-contact" className="signal-finale signal-content" data-signal-chapter="6" data-drawing-section="contact" aria-labelledby="signal-contact-title"><div className="signal-section-label"><span>07 / {fr ? 'ET MAINTENANT ?' : 'WHAT’S NEXT?'}</span><span>ASK INNOVATION</span></div><span className="signal-finale-kicker">{fr ? 'LES BONNES RELATIONS COMMENCENT ICI.' : 'GOOD CONNECTIONS START HERE.'}</span><h2 id="signal-contact-title">{fr ? <>Et si on<br /><em>se parlait ?</em></> : <>Let’s make<br /><em>contact.</em></>}</h2><p className="signal-finale-push">{fr ? 'Votre relation client mérite un nouveau chapitre. Avançons ensemble vers un accueil plus fluide, plus humain, prêt pour demain.' : 'Your customer relationships deserve a new chapter. Move forward with ASK toward a smoother, more human welcome, ready for tomorrow.'}</p><a className="signal-finale-cta" href={demoUrl} target="_blank" rel="noopener noreferrer"><span>{fr ? 'Réserver une démo' : 'Book a demo'}</span><span className="signal-finale-arrow"><ArrowUpRight size={45} strokeWidth={1.3} aria-hidden="true" /></span></a><Link href={localizedPath(locale, 'contact')} className="signal-finale-alternative">{fr ? 'Ou écrivez-nous' : 'Or send us a message'}<ArrowUpRight size={14} aria-hidden="true" /></Link></section>
  </div>
}
