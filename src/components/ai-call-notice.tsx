import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'

export function AiCallNotice({ locale }: { locale: Locale }) {
  return <p className="ai-call-notice">{locale === 'fr'
    ? 'Vous parlerez à une IA. L’appel peut être enregistré et transcrit ; ne communiquez pas de données sensibles. '
    : 'You will speak with AI. The call may be recorded and transcribed; do not share sensitive information. '}
    <Link href={localizedPath(locale, 'legal/privacy')}>{locale === 'fr' ? 'Confidentialité' : 'Privacy'}</Link>
  </p>
}
