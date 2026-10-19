import type { Metadata } from 'next'
import { ExperienceHome } from '@/components/experience-home'
import { getPageCopy, getPosts } from '@/lib/cms'
import { content } from '@/lib/content'
import { languageAlternates, type Locale } from '@/lib/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }): Promise<Metadata> {
  const { lang } = await params
  const copy = await getPageCopy(lang, 'home')
  return { title: copy.title, description: copy.description, alternates: { canonical: `/${lang}`, languages: languageAlternates() } }
}

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params
  const [copy, posts] = await Promise.all([getPageCopy(lang, 'home'), getPosts(lang, 3)])
  return <ExperienceHome locale={lang} posts={posts} customTitle={copy.title === content[lang].home.title ? undefined : copy.title} customDescription={copy.description === content[lang].home.description ? undefined : copy.description} />
}
