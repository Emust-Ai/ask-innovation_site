import type { MetadataRoute } from 'next'
import { getPosts } from '@/lib/cms'
import { featuresPath, industryPath, locales } from '@/lib/i18n'
import { industries } from '@/lib/industries'
import { legalIncomplete } from '@/lib/legal'

const paths = ['', 'a-propos', 'tarifs', 'equipe', 'blog', 'contact']
const legalPaths = ['legal/notice', 'legal/privacy', 'legal/terms', 'legal/cookies', 'legal/refunds']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ask-innovation.com'
  const staticPages = [...paths, ...(legalIncomplete ? [] : legalPaths)].flatMap((path) => locales.map((locale) => ({
    url: `${base}/${locale}${path ? `/${path}` : ''}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : path === 'blog' ? 0.7 : 0.8,
    alternates: { languages: Object.fromEntries(locales.map((language) => [language, `${base}/${language}${path ? `/${path}` : ''}`])) },
  })))
  const posts = await Promise.all(locales.map(async (locale) => (await getPosts(locale)).map((post) => ({
    url: `${base}/${locale}/blog/${encodeURIComponent(post.slug)}`,
    lastModified: post.publishedAt || post.createdAt,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))))
  const sectorPages = ['', ...industries.map((industry) => industry.slug)].flatMap((slug) => locales.map((locale) => ({
    url: `${base}${industryPath(locale, slug)}`,
    changeFrequency: 'monthly' as const,
    priority: slug ? 0.7 : 0.85,
    alternates: { languages: Object.fromEntries(locales.map((language) => [language, `${base}${industryPath(language, slug)}`])) },
  })))
  const featurePages = locales.map((locale) => ({
    url: `${base}${featuresPath(locale)}`,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
    alternates: { languages: Object.fromEntries(locales.map((language) => [language, `${base}${featuresPath(language)}`])) },
  }))
  // Generated pages remain public for visitors but are not indexed before an
  // editor reviews them for factual accuracy and copyright.
  return [...staticPages, ...featurePages, ...sectorPages, ...posts.flat()]
}
