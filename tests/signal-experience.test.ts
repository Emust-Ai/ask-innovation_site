import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import test from 'node:test'
import { connectionArcAtY, connectionFollow, connectionPath, reelExpansion } from '../src/lib/connection-path'
import { askIntegrations } from '../src/lib/ask-integrations'

const home = readFileSync('src/components/experience-home.tsx', 'utf8')
const hero = readFileSync('src/components/experience-hero.tsx', 'utf8')
const handoff = readFileSync('src/components/handoff-sequence.tsx', 'utf8')
const motion = readFileSync('src/components/connection-motion.tsx', 'utf8')
const css = readFileSync('src/app/(frontend)/experience.css', 'utf8')

test('one uninterrupted opening curve ends inside the film', () => {
  const sections = ['hero', 'intro', 'reel', 'voice', 'messages', 'team', 'tools', 'world', 'contact'].map((kind, index) => ({ kind, top: index * 900, height: 900 }))
  const path = connectionPath(sections)
  assert.ok(path.startsWith('M '))
  assert.equal((path.match(/M /g) || []).length, 1)
  assert.doesNotMatch(path, /[LS]/, 'only flowing cubic curves')
  assert.equal((path.match(/ C /g) || []).length, 4)
  const endY = Number(path.trim().split(/\s+/).at(-1))
  assert.ok(endY < sections[3].top, 'the line stops before the voice section')
  assert.doesNotMatch(path, /NaN|undefined|Infinity/)
})

test('the film grows smoothly from a skewed small frame to full width', () => {
  assert.deepEqual(reelExpansion(0), { width: 58, height: 48, rotation: -7, radius: 28 })
  assert.deepEqual(reelExpansion(1), { width: 100, height: 98, rotation: -0, radius: 0 })
  assert.deepEqual(reelExpansion(NaN), reelExpansion(0))
  for (let t = 0; t <= 1; t += .01) {
    assert.ok(reelExpansion(t + .01).width >= reelExpansion(t).width)
    assert.ok(reelExpansion(t + .01).radius <= reelExpansion(t).radius)
  }
  assert.ok(existsSync('public/experience/connection-film.webm'))
  assert.ok(existsSync('public/experience/connection-poster.jpg'))
})

test('the returning ribbon begins at messages and does not reconnect across the film', () => {
  const sections = ['hero', 'intro', 'reel', 'voice', 'messages', 'team', 'tools', 'world', 'contact'].map((kind, index) => ({ kind, top: index * 900, height: 900 }))
  const path = connectionPath(sections, 'return')
  assert.equal((path.match(/M /g) || []).length, 1)
  assert.ok(path.startsWith(`M -100 ${sections[4].top + 40}`), 'enters from the left edge')
  const endpoints = [...path.matchAll(/C\s+([^C]+)/g)].map(match => match[1].trim().split(/\s+/).map(Number).at(-2))
  assert.deepEqual(endpoints, [1180, 260, 1180, 650], 'broad alternating curves finish below the tools')
  const endY = Number(path.trim().split(/\s+/).at(-1))
  assert.ok(endY < sections[7].top, 'the ribbon ends before the activities section')
  assert.doesNotMatch(path, /NaN|undefined|Infinity/)
  assert.equal(connectionPath(sections.slice(0, 4), 'return'), '')
})

test('fast scroll positions map continuously to the visible part of the ribbon', () => {
  const points = [{ y: 3000, length: 0 }, { y: 3500, length: 600 }, { y: 4000, length: 1200 }]
  assert.equal(connectionArcAtY(points, 2900), 0)
  assert.equal(connectionArcAtY(points, 3250), 300)
  assert.equal(connectionArcAtY(points, 3900), 1080)
  assert.equal(connectionArcAtY(points, 9000), 1200)
  assert.equal(connectionArcAtY([], 9000), 0)
})

test('interior returning curves remain inside the screen on uneven section heights', () => {
  let top = 3000
  const sections = ['messages', 'team', 'tools', 'world', 'contact'].map((kind, i) => {
    const height = [500, 1450, 680, 1200, 800][i]
    const section = { kind, top, height }
    top += height
    return section
  })
  const curves = [...connectionPath(sections, 'return').matchAll(/C\s+([^C]+)/g)].map(match => match[1].trim().split(/\s+/).map(Number))
  for (const curve of curves.slice(1, -1)) {
    for (const x of [curve[0], curve[2], curve[4]]) assert.ok(x >= 39.999 && x <= 1400.001, 'visible control hull')
  }
})

test('the curve advances down the page with continuous tangent and curvature', () => {
  for (const height of [480, 900, 1450]) {
    const sections = ['hero', 'intro', 'reel', 'voice', 'messages', 'team', 'tools', 'world', 'contact'].map((kind, index) => ({ kind, top: index * (height + 60), height }))
    const commands = [...connectionPath(sections).matchAll(/([MC])\s+([^MC]+)/g)].map(match => match[2].trim().split(/\s+/).map(Number))
    let start = commands[0]
    let previousSlope: number | undefined
    let previousCurvature: number | undefined
    for (const values of commands.slice(1)) {
      const [x1, y1, x2, y2, x3, y3] = values
      const h = y3 - start[1]
      assert.ok(start[1] < y1 && y1 < y2 && y2 < y3, 'never doubles back vertically')
      const slope = 3 * (x1 - start[0]) / h
      const curvature = 6 * (start[0] - 2 * x1 + x2) / (h * h)
      if (previousSlope !== undefined) assert.ok(Math.abs(slope - previousSlope) < 1e-8, 'continuous tangent')
      if (previousCurvature !== undefined) assert.ok(Math.abs(curvature - previousCurvature) < 1e-8, 'continuous curvature')
      previousSlope = 3 * (x3 - x2) / h
      previousCurvature = 6 * (x1 - 2 * x2 + x3) / (h * h)
      start = [x3, y3]
    }
  }
})
test('late mobile animation timestamps cannot reverse or overshoot the scroll drawing', () => {
  assert.equal(connectionFollow(0, 100, -.3), 0)
  assert.equal(connectionFollow(50, 100, -1), 50)
  assert.equal(connectionFollow(50, 100, NaN), 50)
  assert.ok(connectionFollow(0, 100, .02) > 0)
  assert.ok(connectionFollow(0, 100, .02) < 100)
  assert.ok(connectionFollow(100, 0, .02) < 100)
  assert.ok(connectionFollow(100, 0, .02) > 0)
})

test('the homepage keeps CMS overrides and replaces the rejected graphics with a line and a real video', () => {
  const page = readFileSync('src/app/(frontend)/[lang]/page.tsx', 'utf8')
  assert.ok(page.includes('<ExperienceHome'))
  assert.ok(home.includes('<ConnectionMotion'))
  assert.ok(home.includes('<ExpandingReel'))
  assert.ok(home.includes('<ToolConnections'))
  assert.ok(!home.includes('SignalField'))
  assert.ok(page.includes('getPageCopy'))
  assert.ok(page.includes('getPosts'))
  assert.ok(hero.includes('customTitle ??'))
  assert.ok(hero.includes('customDescription ??'))
})

test('scroll drawing sleeps at rest, can pause, and respects reduced motion without scroll hijacking', () => {
  for (const safeguard of ['prefers-reduced-motion: reduce', 'document.hidden', 'ResizeObserver', 'cancelAnimationFrame', 'aria-pressed={paused}', "event.key === 'Escape'", 'Math.abs(target - drawn) > .2']) assert.ok(motion.includes(safeguard), safeguard)
  assert.doesNotMatch(motion, /preventDefault|addEventListener\('wheel'|addEventListener\('touchmove'/)
  assert.ok(css.includes('scroll-behavior: auto'))
  assert.ok(css.includes('[data-paused=true] .signal-wave i'))
  const video = readFileSync('src/components/expanding-reel.tsx', 'utf8')
  for (const safeguard of ['preload="none"', 'poster=', 'muted loop playsInline', 'IntersectionObserver', 'prefers-reduced-motion: reduce', 'document.hidden']) assert.ok(video.includes(safeguard), safeguard)
})

test('the bilingual experience still discloses AI, human involvement, channel scope and illustrative content', () => {
  const experience = home + hero + handoff + readFileSync('src/components/conversation-preview.tsx', 'utf8')
  for (const phrase of ['AI FOR CUSTOMER CALLS & MESSAGES', 'L’IA POUR VOS APPELS & MESSAGES', 'enabled channels', 'canaux activés', 'available history', 'historique disponible', 'EXAMPLE CONVERSATION', 'EXEMPLE DE CONVERSATION', 'AI ASSISTANT', 'ASSISTANT IA', '<AiCallNotice', 'Channel availability depends on your setup.']) assert.ok(experience.includes(phrase), phrase)
  assert.doesNotMatch(home, /chatwoot|guaranteed|live AI|certified|24\/7/i)
})

test('the full tools directory is local, searchable, qualified, and keeps infrastructure private', () => {
  const tools = readFileSync('src/components/tool-connections.tsx', 'utf8')
  const directory = readFileSync('src/components/integration-directory.tsx', 'utf8')
  const catalog = JSON.parse(readFileSync('public/integrations/catalog.json', 'utf8')) as { name: string; slug: string }[]
  assert.ok(catalog.length > 2000)
  assert.equal(new Set(catalog.map(tool => tool.slug)).size, catalog.length)
  assert.ok(tools.includes('Connections and supported actions depend on setup.'))
  assert.ok(directory.includes("fetch('/integrations/catalog.json'"))
  assert.ok(directory.includes('type="search"'))
  assert.ok(directory.includes('filtered.slice(0, limit)'))
  assert.ok(directory.includes('dialog.showModal()'))
  assert.doesNotMatch(tools + directory + JSON.stringify(catalog), /n8n|https:\/\/n8n/i)
  for (const tool of askIntegrations) assert.ok(existsSync(`public/integrations/${tool.slug}.svg`), tool.name)
})

test('the new shell retains native menu focus handling and all legal links', () => {
  const header = readFileSync('src/components/experience-header.tsx', 'utf8')
  const footer = readFileSync('src/components/experience-footer.tsx', 'utf8')
  for (const behavior of ['<dialog', 'dialog.showModal()', 'toggleRef.current?.focus()', 'onCancel', 'aria-expanded={open}', 'aria-controls="signal-menu"']) assert.ok(header.includes(behavior), behavior)
  for (const legal of ['notice', 'privacy', 'terms', 'cookies', 'refunds']) assert.ok(footer.includes(`slug: '${legal}'`), legal)
})
