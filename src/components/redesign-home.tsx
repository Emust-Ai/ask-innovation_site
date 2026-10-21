import { getHomepageText, type HomepageCopy } from '@/lib/homepage-copy'
import { HomepageCopyProvider } from './homepage-copy-provider'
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

type Props = { locale: Locale; posts: BlogPost[]; copy: HomepageCopy }

export function RedesignHome({ locale, posts, copy }: Props) {
  const t = getHomepageText(locale, copy)
  return <HomepageCopyProvider locale={locale} copy={copy}><RedesignMotion locale={locale}>
    <section className="ask-hero" aria-labelledby="ask-hero-title"><div className="ask-hero-inner"><div className="ask-hero-copy"><h1 id="ask-hero-title">{t('hero_full_headline') || (<>{t('hero_your_customer')}<br />{t('hero_contact_center')}<br /><em>{t('hero_with_ai_built_in')}</em></>)}</h1><p>{t('hero_bring_calls_and_messages_into_one')}</p><div className="ask-hero-actions"><Link href={featuresPath(locale)} className="ask-button ask-button-lime">{t('hero_explore_the_product')}<ArrowUpRight size={19} aria-hidden="true" /></Link><a href={demoUrl} target="_blank" rel="noopener noreferrer" className="ask-button ask-button-line">{t('hero_book_a_demo')}<ArrowUpRight size={19} aria-hidden="true" /></a></div></div><RedesignHeroScene locale={locale} /></div><div className="ask-hero-bottom"><span>ASK INNOVATION <b>·</b> {t('hero_voice_messages')}</span><a href="#overview">{t('hero_discover')}<ArrowDown size={16} aria-hidden="true" /></a></div></section>

    <div className="ask-overview" id="overview">

    <section className="ask-statement"><div className="ask-statement-copy"><p>{<>{t('overview_fewer_unanswered_questions')}<br /><em>{t('overview_more_room_for_real_conversations')}</em></>}</p><span>{t('overview_ai_handles_the_everyday_your_team')}</span></div><RedesignEveryday locale={locale} /></section></div>

    <RedesignFlow locale={locale} />

    <section className="ask-channels"><div className="ask-channels-head"><h2>{<>{t('channels_one_welcome')}<br />{t('channels_wherever')}<em>{t('channels_they_reach_you')}</em></>}</h2><p>{t('channels_calls_sms_whatsapp_instagram_telegram_and')}</p></div><RedesignChannelScene locale={locale} /><small>{t('channels_channel_availability_depends_on_your_setup')}</small></section>

    <section className="ask-workspace" id="workspace"><div className="ask-workspace-heading"><div><h2>{<>{t('workspace_the_full_picture')}<br /><em>{t('workspace_every_detail_within_reach')}</em></>}</h2></div><div><p>{t('workspace_find_conversations_from_your_enabled_channels')}</p><Link href={featuresPath(locale)} className="ask-link">{t('workspace_all_features')}<ArrowUpRight size={18} /></Link></div></div><AskDashboard locale={locale} /><p className="ask-dashboard-caption">{t('workspace_your_ask_interface_sample_data_try')}</p></section>

    <IntegrationCatalog locale={locale} />

    <section className="ask-voice"><div className="ask-voice-visual"><div className="ask-voice-rings" /><div className="ask-voice-wave" aria-hidden="true">{[18, 31, 48, 23, 64, 42, 83, 54, 95, 67, 43, 79, 56, 91, 36, 62, 82, 44, 69, 30, 53, 24, 40, 18].map((height, index) => <i key={index} style={{ height: `${height}%`, animationDelay: `${index * -0.12}s` }} />)}</div><div className="ask-voice-core"><PhoneCall size={38} strokeWidth={1.4} aria-hidden="true" /></div><span>{t('voice_hello_how_can_i_help')}</span></div><div className="ask-voice-copy"><h2>{<>{t('voice_a_voice_that_welcomes')}<br /><em>{t('voice_a_team_that_stays_close')}</em></>}</h2><p>{t('voice_define_the_questions_the_voice_assistant')}</p><a href={aiDemoPhone.href} className="ask-link">{t('voice_try_the_voice_assistant')}<ArrowUpRight size={18} /></a><div className="ask-voice-notice"><AiCallNotice locale={locale} copy={copy} /></div></div></section>

    <section className="ask-sectors"><div className="ask-section-head"><h2>{<>{t('sectors_for_your_work')}<br /><em>{t('sectors_on_your_terms')}</em></>}</h2><Link href={industryPath(locale)} className="ask-link">{t('sectors_explore_every_sector')}<ArrowUpRight size={18} /></Link></div><div className="ask-sector-grid">{[
      { slug: 'healthcare', src: '/industries/healthcare.jpg', title: t('sectors_healthcare'), detail: t('sectors_inform_and_guide_with_people_for') },
      { slug: 'ecommerce', src: '/industries/ecommerce.jpg', title: t('sectors_ecommerce'), detail: t('sectors_be_there_before_and_after_a') },
      { slug: 'real-estate', src: '/industries/real-estate.jpg', title: t('sectors_real_estate'), detail: t('sectors_guide_the_first_questions_about_your') },
    ].map((sector) => <Link key={sector.slug} href={industryPath(locale, sector.slug)} className="ask-sector"><div className="ask-sector-image"><Image src={sector.src} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" /></div><div><h3>{sector.title}</h3><ArrowUpRight size={22} /></div><p>{sector.detail}</p></Link>)}</div></section>

    {posts.length > 0 && <section className="ask-journal"><div className="ask-section-head"><h2>{t('journal_ideas_to_explore')}</h2><Link href={localizedPath(locale, 'blog')} className="ask-link">{t('journal_all_articles')}<ArrowUpRight size={18} /></Link></div><div className="ask-journal-grid">{posts.map(post => <ArticleCard key={post.id} post={post} locale={locale} />)}</div></section>}

    <section className="ask-close"><RedesignBrandSculpture /><div className="ask-close-copy"><h2>{<>{t('closing_what_comes_next_starts')}<br />{t('closing_with')}<em>{t('closing_a_conversation')}</em></>}</h2><p>{t('closing_show_us_how_your_customers_reach')}</p><div className="ask-close-actions"><a href={demoUrl} target="_blank" rel="noopener noreferrer" className="ask-button ask-button-lime">{t('closing_lets_talk_about_your_project')}<ArrowUpRight size={19} /></a><Link href={localizedPath(locale, 'contact')} className="ask-link">{t('closing_write_to_us')}<ArrowUpRight size={19} /></Link></div></div></section>
  </RedesignMotion></HomepageCopyProvider>
}
