'use client'

import { useHomepageText } from './homepage-copy-provider'

import Image from 'next/image'
import { CheckCheck, Globe, MessageSquareText, PhoneCall, Play, ArrowDownLeft, Send, Mic } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'
import { useShowcaseCycle } from './use-showcase-cycle'

const channels = [
  { id: 'whatsapp', label: 'WhatsApp', color: '#25d366', logo: '/channel-logos/whatsapp.svg', icon: MessageSquareText, person: 'Camille L.', initials: 'CL' },
  { id: 'instagram', label: 'Instagram', color: '#e16bad', logo: '/channel-logos/instagram.svg', icon: MessageSquareText, person: 'Noah M.', initials: 'NM' },
  { id: 'telegram', label: 'Telegram', color: '#48baf2', logo: '/channel-logos/telegram.svg', icon: Send, person: 'Alex B.', initials: 'AB' },
  { id: 'calls', label: 'Appels', color: '#bda2ff', logo: null, icon: PhoneCall, person: 'Lina M.', initials: 'LM' },
  { id: 'sms', label: 'SMS', color: '#b9de73', logo: null, icon: MessageSquareText, person: 'Lou D.', initials: 'LD' },
  { id: 'web', label: 'Widget web', color: '#7cceff', logo: null, icon: Globe, person: 'Jules P.', initials: 'JP' },
]

export function RedesignChannelScene({ locale }: { locale: Locale }) {
  const t = useHomepageText(locale)
  const fr = locale === 'fr'
  const cycle = useShowcaseCycle(channels.length, 7500)
  const active = channels[cycle.active]
  const label = (id: string, name: string) => fr ? name : id === 'calls' ? 'Calls' : id === 'web' ? 'Web widget' : name
  const questions = [t('channelScene_hi_are_you_open_on_saturday'), t('channelScene_does_this_come_in_blue'), t('channelScene_where_can_i_find_your_pricing'), t('channelScene_hi_i_could_use_some_advice'), t('channelScene_can_i_move_my_appointment'), t('channelScene_how_can_i_book_an_appointment')]
  const replies = [t('channelScene_yes_from_10_am_to_6'), t('channelScene_yes_it_comes_in_blue_which'), t('channelScene_our_plans_are_on_the_pricing'), t('channelScene_of_course_lina_tell_me_what'), t('channelScene_of_course_what_day_and_time'), t('channelScene_we_can_arrange_that_here_which')]

  return <div ref={cycle.root} className="ask-channel-scene" data-playing={cycle.playing} data-manual={cycle.manual} data-channel={active.id} style={{ '--channel-accent': active.color } as CSSProperties}>
    <svg className="ask-channel-connections" viewBox="0 0 1100 430" preserveAspectRatio="none" aria-hidden="true">
      {['M110 60 C270 60 270 130 405 130', 'M110 215 C250 215 270 215 405 215', 'M110 370 C270 370 270 300 405 300', 'M990 60 C830 60 830 130 695 130', 'M990 215 C850 215 830 215 695 215', 'M990 370 C830 370 830 300 695 300'].map((path, index) => <g key={path} data-active={cycle.active === index}><path d={path} /><path className="ask-channel-pulse" d={path} pathLength="100" /></g>)}
    </svg>
    <div className="ask-channel-points" aria-label={t('channelScene_explore_channels')}>{channels.map((channel, index) => <button className={`ask-channel-point ask-channel-point-${channel.id}`} type="button" key={channel.id} aria-pressed={cycle.active === index} onClick={() => cycle.select(index)} style={{ '--point-color': channel.color } as CSSProperties}><span className="ask-channel-icon">{channel.logo ? <Image src={channel.logo} alt="" width={40} height={40} /> : <channel.icon size={36} strokeWidth={1.7} aria-hidden="true" />}</span><span className="ask-channel-name">{label(channel.id, channel.label)}</span><span className="ask-channel-notification" aria-hidden="true" /></button>)}</div>
    <div className="ask-channel-inbox" aria-label={t('channelScene_shared_inbox_preview')}>
      <div className="ask-channel-inbox-head"><AskMark /><strong>{t('channelScene_one_workspace')}</strong><span>{t('channelScene_your_team')}</span></div>
      <div className="ask-channel-inbox-body">
        <div className="ask-channel-inbox-title"><span>{t('channelScene_conversations')}</span><span className="ask-channel-online" />ASK</div>
        <div className="ask-channel-inbox-thread" key={active.id}>
          <div className="ask-channel-contact"><span>{active.initials}</span><div><strong>{active.person}</strong><small>{label(active.id, active.label)}</small></div><ArrowDownLeft size={16} aria-hidden="true" /></div>
          <div className="ask-channel-preview" data-call={active.id === 'calls'}>
            {active.id === 'calls' ? <><div className="ask-channel-call"><PhoneCall size={20} aria-hidden="true" /><span>{t('channelScene_incoming_call')}</span><div className="ask-channel-wave" aria-hidden="true">{[12, 25, 17, 36, 26, 42, 21, 33, 15, 27, 12].map((height, index) => <i key={index} style={{ height, animationDelay: `${index * -.12}s` }} />)}</div></div><div className="ask-channel-transcript"><Mic size={12} aria-hidden="true" />{questions[cycle.active]}</div></> : <div className="ask-channel-bubble">{questions[cycle.active]}<CheckCheck size={13} aria-hidden="true" /></div>}
            <div className="ask-channel-inbox-reply"><AskMark /><span>{replies[cycle.active]}</span></div>
          </div>
        </div>
        <div className="ask-channel-shared"><span>AL</span><span>SM</span><div>{t('channelScene_the_context_stays_with_the_conversation')}</div></div>
      </div>
      <div className="ask-channel-inbox-foot">{t('channelScene_illustrative_preview')}{cycle.manual && <button type="button" onClick={cycle.resume}><Play size={11} aria-hidden="true" />{t('channelScene_resume')}</button>}</div>
    </div>
    <div className="ask-channel-scene-caption"><CheckCheck size={14} aria-hidden="true" />{t('channelScene_your_channels_one_continuous_conversation')}</div>
  </div>
}
