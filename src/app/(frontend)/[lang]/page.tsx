import type { Metadata } from 'next'
import { RedesignHome } from '@/components/redesign-home'
import { getHomepageCopy, getPageCopy, getPosts } from '@/lib/cms'
import { languageAlternates, type Locale } from '@/lib/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }): Promise<Metadata> {
  const { lang } = await params
  const copy = await getPageCopy(lang, 'home')
  return { title: copy.title, description: copy.description, alternates: { canonical: `/${lang}`, languages: languageAlternates() } }
}

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params
  const [copy, posts] = await Promise.all([getHomepageCopy(lang), getPosts(lang, 3)])
  return <RedesignHome locale={lang} posts={posts} copy={copy} />
}
