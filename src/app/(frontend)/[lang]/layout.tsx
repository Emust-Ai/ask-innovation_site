import type { Metadata } from 'next'
import Link from 'next/link'
import localFont from 'next/font/local'
import { notFound } from 'next/navigation'
import { ExperienceHeader } from '@/components/experience-header'
import { ExperienceFooter } from '@/components/experience-footer'
import { ScrollMotion } from '@/components/scroll-motion'
import { ChatWidget } from '@/components/chat-widget'
import { isLocale, languages, type Locale } from '@/lib/i18n'
import '../styles.css'
import '../experience.css'
import '../redesign.css'
import '../redesign-motion.css'
import '../dashboard.css'
import '../redesign-night.css'
import '../redesign-showcases.css'
import '../integrations.css'
import '../chat-widget.css'
import '../responsive.css'

const bodyFont = localFont({
  src: '../../../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
  variable: '--ask-font-body',
  weight: '100 1000',
  display: 'swap',
})
const displayFont = localFont({
  src: '../../../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
  variable: '--ask-font-display',
  weight: '300 700',
  display: 'swap',
})

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }
export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return { title: { default: 'Ask Innovation — Conversations that move things forward', template: '%s | Ask Innovation' }, description: lang === 'fr' ? 'Des assistants IA pour des conversations clients plus humaines, par la voix et sur tous vos canaux.' : 'AI assistants for better customer conversations across voice and every channel.', metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ask-innovation.com') }
}
export default async function FrontendLayout({ children, params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const locale = lang as Locale
  // Browser extensions inject data-extension-* attributes into this root before hydration.
  // Accept root attribute differences; descendant hydration checks remain enabled.
  return <html suppressHydrationWarning lang={languages[locale].htmlLang} dir={languages[locale].direction} data-theme="dark" className={`${bodyFont.variable} ${displayFont.variable}`}><body className="ask-redesign"><Link href="#main-content" className="skip-link">{locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}</Link><ExperienceHeader locale={locale} /><main id="main-content" tabIndex={-1}>{children}</main><ExperienceFooter locale={locale} /><ScrollMotion /><ChatWidget locale={locale} /></body></html>
}
