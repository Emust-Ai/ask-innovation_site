import { withPayload } from '@payloadcms/next/withPayload'

export default withPayload({
  reactStrictMode: true,
  async redirects() {
    const legacyPages = ['nos-services', 'services/ask-mee', 'services/ask-24', 'services/ev-24', 'a-propos', 'tarifs', 'equipe', 'blog', 'contact']
    return [
      ...legacyPages.map((path) => ({ source: `/${path}`, destination: `/fr/${path}`, permanent: true })),
      { source: '/contact-us', destination: '/fr/contact', permanent: true },
    ]
  },
})
