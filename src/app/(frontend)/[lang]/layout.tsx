import type { Metadata } from 'next'
import Link from 'next/link'
import localFont from 'next/font/local'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ScrollMotion } from '@/components/scroll-motion'
import { ScrollProgress } from '@/components/scroll-progress'
import { themeInitScript } from '@/lib/theme'
import { isLocale, languages, type Locale } from '@/lib/i18n'
import '../styles.css'
import '../future-theme.css'
import '../light-theme.css'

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
  return <html lang={languages[locale].htmlLang} dir={languages[locale].direction} className={`${bodyFont.variable} ${displayFont.variable}`} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head><body className="future-theme"><Link href="#main-content" className="skip-link">{locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}</Link><ScrollProgress /><SiteHeader locale={locale} /><main id="main-content" tabIndex={-1}>{children}</main><SiteFooter locale={locale} /><ScrollMotion /></body></html>
}
