import type { CSSProperties } from 'react'
import { Camera, Globe2, MessageCircle, MessageSquareText, PhoneCall, Send } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { AskMark } from './ask-mark'
import styles from './hero-ecosystem.module.css'

const channels = [
  { name: { fr: 'Appels', en: 'Calls' }, Icon: PhoneCall, tone: styles.calls },
  { name: { fr: 'WhatsApp', en: 'WhatsApp' }, Icon: MessageCircle, tone: styles.whatsapp },
  { name: { fr: 'Instagram', en: 'Instagram' }, Icon: Camera, tone: styles.instagram },
  { name: { fr: 'Telegram', en: 'Telegram' }, Icon: Send, tone: styles.telegram },
  { name: { fr: 'SMS', en: 'SMS' }, Icon: MessageSquareText, tone: styles.sms },
  { name: { fr: 'Widget web', en: 'Web widget' }, Icon: Globe2, tone: styles.web },
] as const

// Illustrative domains, not a catalogue of verified integrations or outcomes.
const domains = [
  { code: 'CRM', fr: 'Support et prospects', en: 'Support and leads' },
  { code: 'HCM / HRMS', fr: 'Questions RH', en: 'HR policy questions' },
  { code: 'E-COMMERCE', fr: 'Produits et retours', en: 'Products and returns' },
  { code: 'BI', fr: 'Questions sur les données', en: 'Data questions' },
  { code: 'WMS / SCM', fr: 'Vérifier un stock', en: 'Stock lookups' },
  { code: 'EAM', fr: 'Suivi de maintenance', en: 'Maintenance requests' },
  { code: 'MRP', fr: 'Calculs matière : hors chat', en: 'Material calculations: not chat', unsuitable: true },
  { code: 'TMS', fr: 'Optimisation des trajets : hors chat', en: 'Route optimization: not chat', unsuitable: true },
] as const

export function HeroEcosystem({ locale }: { locale: Locale }) {
  const fr = locale === 'fr'

  return <div className={styles.scene} data-hero-ecosystem role="img" aria-label={fr
    ? 'Des canaux de communication entourent des domaines d’usage illustratifs : CRM, HCM ou HRMS, e-commerce, BI, WMS ou SCM, EAM, MRP et TMS, avant de converger vers ASK. MRP et TMS sont hors périmètre du chatbot. Aucun résultat ni intégration n’est revendiqué.'
    : 'Communication channels surround illustrative use areas: CRM, HCM or HRMS, e-commerce, BI, WMS or SCM, EAM, MRP and TMS, before converging on ASK. MRP and TMS are outside the chatbot scope. No results or integrations are claimed.'}>
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.ringOuter} />
      <div className={styles.ringInner} />
      <span className={`${styles.corner} ${styles.cornerTop}`}>✳ &nbsp; ASK / {fr ? 'VOS CANAUX' : 'YOUR CHANNELS'}</span>

      <div className={styles.burstGlow} />
      <div className={styles.burstRays} />

      {channels.map(({ name, Icon, tone }, index) => <div
        className={styles.satellite}
        key={name.en}
        style={{ '--phase': `${-90 + index * 60}deg` } as CSSProperties}
      ><span className={`${styles.channel} ${tone}`}><Icon size={19} strokeWidth={1.9} /><span>{name[locale]}</span></span><span className={styles.comet} /></div>)}

      <div className={styles.core}>
        <span className={styles.coreFallback}><strong>ask<span>.</span></strong><small>INNOVATION</small></span>
        <span className={styles.domainsFace}>{domains.map((domain, index) => <span key={domain.code} className={`${styles.domain}${'unsuitable' in domain ? ` ${styles.domainUnsuitable}` : ''}`} style={{ '--step': index } as CSSProperties}><small>{'unsuitable' in domain ? (fr ? 'HORS CHATBOT' : 'NOT FOR CHAT') : (fr ? 'DOMAINE À ÉTUDIER' : 'AREA TO EXPLORE')}</small><strong>{domain.code}</strong><span>{domain[locale]}</span></span>)}</span>
        <span className={styles.brandFace}><AskMark className={styles.brandMark} /><strong>ask<span>.</span></strong><small>INNOVATION</small></span>
      </div>
      <div className={styles.sparkOne}>✳</div>
      <div className={styles.sparkTwo}>✳</div>
      <div className={styles.sparkThree}>✳</div>
    </div>
    <p className={styles.domainNote}>{fr ? 'Domaines illustratifs, sans intégration ni résultat garanti. MRP / TMS : hors chatbot.' : 'Illustrative areas, not promised integrations or results. MRP / TMS: not for chat.'}</p>
  </div>
}
