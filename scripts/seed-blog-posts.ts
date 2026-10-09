import env from '@next/env'

env.loadEnvConfig(process.cwd())
const { default: config } = await import('../payload.config')
const { getPayload } = await import('payload')
const { seedEditorialPosts } = await import('../src/lib/seed-blog-posts')

const payload = await getPayload({ config })
try {
  await seedEditorialPosts(payload)
  console.log('Curated bilingual blog articles are present (existing posts were not changed).')
} finally {
  await payload.db.destroy?.()
}
process.exit(0)
