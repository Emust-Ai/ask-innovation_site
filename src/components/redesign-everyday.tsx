'use client'

import { useHomepageText } from './homepage-copy-provider'

import { ArrowUpRight, Check, Headset, MessageCircle, PhoneCall, Globe, Play } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'
import { useShowcaseCycle } from './use-showcase-cycle'

export function RedesignEveryday({ locale }: { locale: Locale }) {
  const t = useHomepageText(locale)
  const fr = locale === 'fr'
  const cycle = useShowcaseCycle(3, 8000)
  const examples = [
    { icon: MessageCircle, channel: 'WhatsApp', person: 'Camille', initials: 'CL', question: t('everyday_are_you_open_on_saturday'), answer: t('everyday_yes_from_10_am_to_6'), context: t('everyday_from_your_opening_hours'), human: false },
    { icon: Globe, channel: t('everyday_web_widget'), person: 'Noah', initials: 'NM', question: t('everyday_how_can_i_track_my_order'), answer: t('everyday_the_tracking_link_is_in_your'), context: t('everyday_from_your_order_tracking'), human: false },
    { icon: PhoneCall, channel: t('everyday_calls'), person: 'Lina', initials: 'LM', question: t('everyday_id_rather_speak_to_someone'), answer: t('everyday_of_course_lina_ill_connect_you'), context: t('everyday_your_team_takes_over'), human: true },
  ]
  const example = examples[cycle.active]
  const ChannelIcon = example.icon

  return <div ref={cycle.root} className="ask-everyday" data-playing={cycle.playing} data-manual={cycle.manual} data-example={cycle.active} data-human={example.human}>
    <div className="ask-everyday-stage" key={cycle.active} role="group" aria-label={fr ? `Conversation illustrative sur ${example.channel}` : `Illustrative conversation on ${example.channel}`}>
      <div className="ask-everyday-meta"><span><ChannelIcon size={17} aria-hidden="true" />{example.channel}</span><span>{t('everyday_sample_conversation')}</span></div>
      <div className="ask-everyday-customer"><span className="ask-everyday-avatar">{example.initials}</span><span>{example.person}<small>{t('everyday_your_customer')}</small></span></div>
      <blockquote className="ask-everyday-question">{example.question}</blockquote>
      <div className="ask-everyday-response">
        <div className="ask-everyday-response-head"><AskMark /><strong>{example.human ? (t('everyday_ask_your_team')) : 'ASK'}</strong>{example.human ? <Headset size={18} aria-hidden="true" /> : <Check size={18} aria-hidden="true" />}</div>
        <div className="ask-everyday-answer">{example.answer}</div>
        <div className="ask-everyday-source">{example.human ? <ArrowUpRight size={13} aria-hidden="true" /> : <Check size={13} aria-hidden="true" />}{example.context}</div>
      </div>
      <div className="ask-everyday-receipt"><span /><span /><span /><small>{example.human ? (t('everyday_the_right_handoff_without_starting_over')) : (t('everyday_one_less_question_more_time_for'))}</small></div>
    </div>
    <div className="ask-everyday-controls" aria-label={t('everyday_choose_an_example')}>{examples.map((item, index) => <button key={item.channel} type="button" aria-pressed={cycle.active === index} onClick={() => cycle.select(index)}><item.icon size={15} aria-hidden="true" />{item.channel}<span key={`${cycle.active}-${index}`} /></button>)}</div>
    <div className="ask-everyday-foot">{t('everyday_illustrative_data_and_conversations')}{cycle.manual && <button type="button" onClick={cycle.resume}><Play size={11} aria-hidden="true" />{t('everyday_resume')}</button>}</div>
  </div>
}
