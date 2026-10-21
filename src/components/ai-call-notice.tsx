import { getHomepageText, type HomepageCopy } from '@/lib/homepage-copy'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'

export function AiCallNotice({ locale, copy }: { locale: Locale; copy?: HomepageCopy }) {
  const t = getHomepageText(locale, copy)
  return <p className="ai-call-notice">{t('voiceNotice_you_will_speak_with_ai_the')}
    <Link href={localizedPath(locale, 'legal/privacy')}>{t('voiceNotice_privacy')}</Link>
  </p>
}
