import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('scroll story has three bilingual chapters and an explicit illustrative AI workflow', () => {
  const source = readFileSync('src/components/scroll-story.tsx', 'utf8')
  assert.ok(source.includes('chapters.map('))
  assert.ok(source.includes('data-story-chapter={index}'))
  for (const text of ['Votre équipe garde la main.', 'Your team stays in control.', 'L’assistant IA', 'The AI assistant', 'PARCOURS ILLUSTRATIF', 'ILLUSTRATIVE WORKFLOW']) assert.ok(source.includes(text))
  assert.ok(!source.includes('data-enhanced='), 'server content must stay readable before JS')
})

test('cinematic homepage keeps native scrolling and gates pinning behind motion and viewport preferences', () => {
  const story = readFileSync('src/components/scroll-story.tsx', 'utf8')
  const css = readFileSync('src/components/scroll-story.module.css', 'utf8')
  const motion = readFileSync('src/components/home-cinematic-motion.tsx', 'utf8')
  assert.ok(story.includes('prefers-reduced-motion: no-preference'))
  assert.ok(css.includes('(min-height: 650px)'))
  assert.ok(css.includes('.story[data-enhanced]'))
  assert.ok(motion.includes('cancelAnimationFrame'))
  assert.ok(!/preventDefault|addEventListener\('wheel'|addEventListener\('touchmove'/.test(story + motion))
})

test('landing motion keeps text opaque and reserves clear touch targets', () => {
  const css = readFileSync('src/app/(frontend)/[lang]/home-motion.module.css', 'utf8')
  assert.ok(css.includes('opacity: 1 !important'))
  assert.ok(css.includes('animation-name: readableRise'))
  assert.ok(css.includes('min-height: 48px'))
  assert.ok(css.includes('margin-top: 140px'))
})
