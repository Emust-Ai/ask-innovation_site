import type { MetadataRoute } from 'next'
import { getPosts, getSpecialtySlugs } from '@/lib/cms'
import { locales } from '@/lib/i18n'

const paths = ['', 'nos-services', 'services/ask-mee', 'services/ask-24', 'services/ev-24', 'a-propos', 'tarifs', 'equipe', 'blog', 'contact']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ask-innovation.com'
  const staticPages = paths.flatMap((path) => locales.map((locale) => ({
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
  const specialties = (await getSpecialtySlugs().catch(() => [])).flatMap((slug) => locales.map((locale) => ({ url: `${base}/${locale}/specialites/${encodeURIComponent(slug)}`, changeFrequency: 'monthly' as const, priority: 0.5 })))
  return [...staticPages, ...posts.flat(), ...specialties]
}
