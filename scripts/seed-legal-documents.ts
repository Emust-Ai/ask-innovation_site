import env from '@next/env'

env.loadEnvConfig(process.cwd())

const { default: config } = await import('../payload.config')
const { getPayload } = await import('payload')
const { seedLegalDocuments } = await import('../src/lib/seed-legal-documents')

const payload = await getPayload({ config })
try {
  await seedLegalDocuments(payload)
  console.log('The five bilingual legal drafts are present (existing edits were not changed).')
} finally {
  await payload.db.destroy?.()
}
process.exit(0)
