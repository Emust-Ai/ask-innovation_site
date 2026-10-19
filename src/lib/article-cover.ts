import type { BlogPost } from './cms'

export function articleCover(post: BlogPost) {
  const cover = typeof post.cover === 'object' && post.cover !== null ? post.cover : null
  if (cover?.url && cover.rightsConfirmed && cover.alt) return { src: cover.url, alt: cover.alt }
  const art = post.slug.includes('sqy') ? 'sqy' : post.slug.includes('microsoft') ? 'microsoft' : post.slug.includes('icnc') ? 'icnc' : post.slug.includes('vocal') || post.slug.includes('voice') ? 'voice' : post.slug.includes('connaissance') || post.slug.includes('knowledge') ? 'knowledge' : 'conversations'
  return { src: `/journal/${art}.svg`, alt: '' }
}
