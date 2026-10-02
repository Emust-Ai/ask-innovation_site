import { existsSync } from 'node:fs'
import path from 'node:path'
import env from '@next/env'

env.loadEnvConfig(process.cwd())
const databaseUrl = process.env.DATABASE_URL || 'file:./ask-innovation.db'
const localFile = databaseUrl.startsWith('file:') ? databaseUrl.slice(5) : null
if (localFile && existsSync(path.resolve(process.cwd(), localFile)) && !process.argv.includes('--force')) {
  console.log('Database already exists. No changes made. Pass --force only after backing it up if you intentionally changed the schema.')
  process.exit(0)
}

process.env.PAYLOAD_DB_PUSH = 'true'
const { default: config } = await import('../payload.config')
const { getPayload } = await import('payload')
const payload = await getPayload({ config })
await payload.db.destroy?.()
console.log('Database schema is ready. You can start the website with npm run dev.')
process.exit(0)
