'use client'

import { memo, type CSSProperties } from 'react'
import { Check, Globe, Instagram, MessageCircle, MessageSquare, Phone, Send, Smartphone, Sparkles, Users } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { HeroDashboard } from './hero-dashboard'

export const HeroStory = memo(function HeroStory({ locale, stage, onSelect }: { locale: Locale; stage: number; onSelect: (stage: number) => void }) {
  const fr = locale === 'fr'
  const labels = fr ? ['Le client', 'L’IA', 'Votre équipe', 'Les canaux', 'Tout sur un tableau de bord'] : ['Customer', 'AI', 'Your team', 'Channels', 'All on one dashboard']
  const titles = fr ? ['Un message arrive.', 'Une réponse utile.', 'Une personne prend le relais.', 'Vos canaux. Un même espace.', 'Tout sur un tableau de bord.'] : ['A message arrives.', 'A useful answer.', 'A person takes over.', 'Your channels. One workspace.', 'All on one dashboard.']
  const channels = [
    { name: fr ? 'Widget web' : 'Web widget', Icon: Globe, x: -116, y: -100, color: '#5365ed' },
    { name: 'Telegram', Icon: Send, x: 112, y: -102, color: '#2499d5' },
    { name: 'Instagram', Icon: Instagram, x: -137, y: 14, color: '#b456aa' },
    { name: 'WhatsApp', Icon: MessageCircle, x: 133, y: 18, color: '#299866' },
    { name: 'SMS', Icon: Smartphone, x: -76, y: 112, color: '#6b66b1' },
    { name: fr ? 'Appels' : 'Calls', Icon: Phone, x: 76, y: 112, color: '#537f91' },
  ]
  return <figure className="hero-story" data-stage={stage}>
    <figcaption><span>ASK / {fr ? 'EN ACTION' : 'IN ACTION'}</span><span>0{stage + 1} / 0{labels.length}</span></figcaption>
    {stage === 4 ? <HeroDashboard locale={locale} foreground /> : <div className="hero-story-canvas" key={stage} role="img" aria-label={`${titles[stage]} ${stage >= 3 ? channels.map(channel => channel.name).join(', ') : fr ? 'Exemple illustratif de conversation.' : 'Illustrative conversation example.'}`}>
      {stage < 3 ? <div className="story-window">
        <div className="story-window-bar"><span><i /><i /><i /></span><small>{fr ? 'Conversations' : 'Conversations'}</small><MessageSquare size={14} /></div>
        <div className="story-contact"><span className="story-avatar">C</span><div><strong>Camille</strong><small>{fr ? 'Widget web · Exemple' : 'Web widget · Example'}</small></div><span className="story-connected" /></div>
        <div className="story-bubbles">
          <div className={`story-bubble story-customer ${stage > 0 ? 'story-context' : ''}`}><small>{fr ? 'CLIENT' : 'CUSTOMER'}</small><p>{stage === 2 ? (fr ? 'Puis-je parler à votre équipe ?' : 'Can I speak to your team?') : (fr ? 'Bonjour, quels sont vos horaires ?' : 'Hello, what are your opening hours?')}</p><span>09:41 <Check size={12} /></span></div>
          {stage === 0 && <div className="story-delivered"><Check size={14} />{fr ? 'Message reçu dans ASK' : 'Message received in ASK'}</div>}
          {stage === 1 && <div className="story-bubble story-ai"><small><Sparkles size={13} />{fr ? 'ASSISTANT IA' : 'AI ASSISTANT'}</small><p>{fr ? 'Bonjour ! Nous ouvrons demain à 9 h.' : 'Hello! We open tomorrow at 9 AM.'}</p><span><Check size={12} />{fr ? 'À partir de vos horaires' : 'Using your opening hours'}</span></div>}
          {stage === 2 && <><div className="story-transfer"><Users size={13} />{fr ? 'Historique disponible pour l’équipe' : 'History available to your team'}</div><div className="story-bubble story-agent"><small><span className="story-agent-avatar">AL</span>{fr ? 'ALEX · VOTRE ÉQUIPE' : 'ALEX · YOUR TEAM'}</small><p>{fr ? 'Bonjour, je prends le relais. Comment puis-je vous aider ?' : 'Hello, I’m taking over. How can I help?'}</p><span><Check size={12} />{fr ? 'Relais humain' : 'Human handoff'}</span></div></>}
        </div>
        <div className="story-composer"><span>{fr ? 'Écrire un message…' : 'Write a message…'}</span><span><Send size={14} /></span></div>
      </div> : <div className="story-channel-scene">
        <div className="story-inbox"><span className="story-inbox-mark">ask.</span><strong>{fr ? 'Un même espace' : 'One workspace'}</strong><div className="story-inbox-rows">{channels.map(({ name, Icon, color }) => <div key={name}><Icon size={14} style={{ color }} /><span>{name}</span><Check size={12} /></div>)}</div></div>
        {channels.map(({ name, Icon, x, y, color }, index) => <div key={name} className="story-channel" style={{ '--channel-x': `${x}px`, '--channel-y': `${y}px`, '--channel-color': color, '--channel-delay': `${index * .07}s` } as CSSProperties}><Icon size={24} /><span>{name}</span></div>)}
      </div>}
    </div>}
    <div className="hero-story-title">{titles[stage]}</div>
    <div className="hero-story-controls" role="group" aria-label={fr ? 'Choisir une étape de l’aperçu' : 'Choose a preview step'}>{labels.map((label, index) => <button key={label} type="button" onClick={() => onSelect(index)} aria-pressed={stage === index}><span>0{index + 1}</span>{label}</button>)}</div>
    <p className="hero-story-note">{fr ? 'Illustration · Canaux et relais selon configuration.' : 'Illustration · Channels and handoff depend on setup.'}</p>
  </figure>
})
