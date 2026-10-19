import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const cli = fileURLToPath(new URL('../node_modules/next/dist/bin/next', import.meta.url))
const env = { ...process.env, ASK_PRODUCTION_PREVIEW: '1' }

function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [cli, ...args], { cwd: root, env, stdio: 'inherit', windowsHide: true })
    child.once('error', reject)
    child.once('exit', code => code === 0 ? resolve() : reject(new Error(`Next.js exited with code ${code}`)))
  })
}

try {
  await run(['build', '--webpack'])
  console.log('Production preview: http://127.0.0.1:3001/fr')
  await run(['start', '--hostname', '127.0.0.1', '--port', '3001'])
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
