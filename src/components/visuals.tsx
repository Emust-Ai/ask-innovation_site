import { AudioLines, Check, CheckCheck, Mic2, MoreHorizontal, PhoneCall, Send, Sparkles, Zap } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'

export function ConversationVisual({ mode = 'home', locale }: { mode?: 'home' | 'voice' | 'chat' | 'ev'; locale: Locale }) {
  const fr = locale === 'fr'
  return <div className={`conversation-visual visual-${mode}`} role="img" aria-label={fr ? 'Illustration : conversation assistée par IA et appel vocal' : 'Illustration: AI-assisted conversation and voice call'}>
    <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
    <div className="visual-floating-tag"><span className="mini-spark">✳</span> ASK / {fr ? 'ASSISTANCE IA' : 'AI ASSISTANCE'} <span className="live-indicator" /></div>
    <div className="visual-main-card">
      <div className="mock-topbar"><div className="mock-brand"><AskMark className="mock-brand-icon" /> ask.<span>innovation</span></div><MoreHorizontal size={20} /></div>
      <div className="mock-inbox-label"><span className="tiny-green-dot" /> {mode === 'ev' ? 'ASK / EV' : mode === 'chat' ? 'ASK / CHAT' : fr ? 'ASK / APPELS' : 'ASK / CALLS'} <span className="mock-line" /> 001 / 024</div>
      <div className="mock-conversation"><div className="message received">{mode === 'ev' ? (fr ? 'Bonjour, ma borne ne démarre pas la recharge.' : 'Hi, my charger won’t start charging.') : mode === 'chat' ? (fr ? 'Bonjour ! Est-ce que vous pouvez m’aider ?' : 'Hi! Could you help me?') : (fr ? 'Bonjour, j’aurais besoin d’un renseignement.' : 'Hi, I have a quick question.')}<span>09:41</span></div><div className="message sent"><span className="message-ai">✳ ASK AI</span>{mode === 'ev' ? (fr ? 'Bien sûr. Regardons ensemble ce qui se passe avec votre borne.' : 'Of course. Let’s take a look at your charger together.') : mode === 'chat' ? (fr ? 'Bien sûr. Dites-moi ce dont vous avez besoin.' : 'Of course. Tell me what you need.') : (fr ? 'Bien sûr. Je suis là pour vous aider. ✨' : 'Of course. I’m here to help. ✨')}<span>09:41 <CheckCheck size={13} /></span></div></div>
      <div className="mock-input"><span>{fr ? 'Votre message...' : 'Your message...'}</span><span><Sparkles size={16} /><Send size={15} /></span></div>
    </div>
    <div className="voice-card"><div className="voice-card-top"><span className="voice-icon"><Mic2 size={18} /></span><span>{fr ? 'ASSISTANT VOCAL' : 'VOICE ASSISTANT'}</span><span className="voice-recording"><i /> {fr ? 'EN DIRECT' : 'LIVE'}</span></div><div className="waveform" aria-hidden="true">{[13,21,10,30,18,38,24,15,32,46,23,13,38,27,16,34,21,44,30,17,37,24,11,28,16,36,22,13,27,19].map((height, i) => <span key={i} style={{ height }} />)}</div><div className="voice-card-bottom"><span><AudioLines size={14} /> {fr ? 'Conversation en cours' : 'Conversation in progress'}</span><span>00:42</span></div></div>
    <div className="visual-sticker"><Zap size={17} fill="currentColor" /> {fr ? 'HUMAIN + IA' : 'HUMAN + AI'}</div>
    <div className="visual-cross visual-cross-one">+</div><div className="visual-cross visual-cross-two">+</div>
  </div>
}

export function MiniDashboard({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <div className="mini-dashboard" role="img" aria-label={fr ? 'Illustration : boîte de réception avec demandes clients et assistance IA' : 'Illustration: customer inbox with AI assistance'}><div className="dashboard-top"><span>✳ &nbsp; ASK / {fr ? 'MESSAGES' : 'INBOX'}</span><span>•••</span></div><div className="dashboard-row"><div className="avatar avatar-purple">C</div><div><strong>Camille Laurent</strong><small>{fr ? 'Comment puis-je modifier ma réservation ?' : 'How can I change my booking?'}</small></div><span className="dashboard-time">{fr ? 'À l’instant' : 'Just now'}</span></div><div className="dashboard-row"><div className="avatar avatar-yellow">M</div><div><strong>Marc Dupont</strong><small>{fr ? 'J’ai besoin d’aide avec ma commande' : 'I need help with my order'}</small></div><span className="dashboard-time">2 min</span></div><div className="dashboard-row"><div className="avatar avatar-green">S</div><div><strong>Sophie Martin</strong><small>{fr ? 'Merci pour votre aide !' : 'Thanks for your help!'}</small></div><span className="dashboard-time">5 min</span></div><div className="dashboard-activity"><span><span className="tiny-green-dot" /> {fr ? 'L’IA s’occupe des premières réponses' : 'AI handles the first response'}</span><Check size={16} /></div></div>
}

export function VoiceVisual({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'
  return <div className="voice-visual" role="img" aria-label={fr ? 'Illustration : un assistant vocal répond à un appel entrant' : 'Illustration: a voice assistant responds to an incoming call'}><div className="voice-rings ring-a" /><div className="voice-rings ring-b" /><div className="voice-rings ring-c" /><div className="voice-core"><PhoneCall size={40} strokeWidth={1.5} /></div><div className="voice-bubble bubble-a"><span className="tiny-green-dot" /> {fr ? 'Appel entrant' : 'Incoming call'}</div><div className="voice-bubble bubble-b">✳ &nbsp; {fr ? 'Compris. Je peux vous aider.' : 'Got it. I can help.'}</div><div className="voice-caption">{fr ? 'ÉCOUTER' : 'LISTEN'} <span>→</span> {fr ? 'COMPRENDRE' : 'UNDERSTAND'} <span>→</span> {fr ? 'AIDER' : 'HELP'}</div></div>
}
