import { withPayload } from '@payloadcms/next/withPayload'

export default withPayload({
  reactStrictMode: true,
  devIndicators: false,
  allowedDevOrigins: ['127.0.0.1'],
  experimental: { inlineCss: true },
  distDir: process.env.ASK_PRODUCTION_PREVIEW === '1' ? '.next-production' : '.next',
  async redirects() {
    const legacyPages = ['a-propos', 'tarifs', 'equipe', 'blog', 'contact']
    const legacyProducts = ['nos-services', 'services/ask-mee', 'services/ask-24', 'services/ev-24']
    const migratedArticles = [
      ['intelligence-collective-ia-comment-transformer-votre-savoir-faire-en-avantage-concurrentiel', 'faire-vivre-la-connaissance-metier'],
      ['le-support-client-reinvente-par-lia-conversationnelle-gains-concrets-et-roi', 'ia-et-support-client-par-ou-commencer'],
      ['microsoft-for-startups-ask-innovation-2', 'ask-innovation-microsoft-for-startups'],
      ['ask-innovation-rejoint-la-nouvelle-promotion-de-lincubateur-sqy-cub', 'ask-innovation-sqy-cub'],
    ]
    return [
      ...legacyPages.map((path) => ({ source: `/${path}`, destination: `/en/${path}`, permanent: true })),
      ...legacyProducts.map((path) => ({ source: `/${path}`, destination: '/en/sectors', permanent: true })),
      ...migratedArticles.flatMap(([oldSlug, newSlug]) => [
        { source: `/${oldSlug}`, destination: `/en/blog/${newSlug}`, permanent: true },
        { source: `/en/${oldSlug}`, destination: `/en/blog/${newSlug}`, permanent: true },
      ]),
      { source: '/features', destination: '/en/features', permanent: true },
      { source: '/fonctionnalites', destination: '/fr/fonctionnalites', permanent: true },
      { source: '/contact-us', destination: '/en/contact', permanent: true },
    ]
  },
})
