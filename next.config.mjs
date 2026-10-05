import { withPayload } from '@payloadcms/next/withPayload'

export default withPayload({
  reactStrictMode: true,
  async redirects() {
    const legacyPages = ['a-propos', 'tarifs', 'equipe', 'blog', 'contact']
    const legacyProducts = ['nos-services', 'services/ask-mee', 'services/ask-24', 'services/ev-24']
    return [
      ...legacyPages.map((path) => ({ source: `/${path}`, destination: `/fr/${path}`, permanent: true })),
      ...legacyProducts.map((path) => ({ source: `/${path}`, destination: '/fr/metiers', permanent: true })),
      { source: '/contact-us', destination: '/fr/contact', permanent: true },
    ]
  },
})
