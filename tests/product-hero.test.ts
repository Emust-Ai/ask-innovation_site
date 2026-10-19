import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { heroScrambleFrame } from '../src/lib/hero-scramble'

const source = readFileSync('src/components/product-hero.tsx', 'utf8')
const css = readFileSync('src/components/product-hero.module.css', 'utf8')

test('archived product preview keeps its synchronized scenes but is no longer the homepage', () => {
  const page = readFileSync('src/app/(frontend)/[lang]/page.tsx', 'utf8')
  assert.ok(page.includes('<ExperienceHome locale={lang}'))
  assert.ok(!page.includes('<ProductHero'))
  assert.ok(!page.includes('<HeroEcosystem'))
  assert.ok(source.includes('const scene = scenes[locale][active]'))
  assert.ok(source.includes('data-active-scene={active}'))
  assert.ok(source.includes('}, 4000)'))
  assert.ok(source.includes('AI assistants for customer'))
  assert.ok(source.includes('calls and messages.'))
  assert.ok(source.includes('Des assistants IA'))
  assert.ok(source.includes('Des assistants IA pour'))
  assert.ok(source.includes('vos appels et messages.'))
  assert.ok(!source.includes('styles.eyebrow'))
  assert.ok(!source.includes('styles.visualLabel'))
  assert.ok(source.includes('active === 0'))
  assert.ok(source.includes('active === 1'))
  assert.ok(source.includes('styles.followup'))
  assert.ok(source.indexOf('<figure') < source.indexOf('<h1 '), 'product visual must precede the centered headline')
  assert.ok(source.includes('data-hero-focus'))
})

test('first frame demonstrates an AI answer while the headline keeps the same wording', () => {
  const firstFrame = source.slice(source.indexOf('active === 0 ? <div'), source.indexOf(': active === 1 ? <div'))
  for (const detail of ['styles.customerQuestion', 'styles.aiAnswer', 'Source: your opening hours', '9 AM.']) assert.ok(firstFrame.includes(detail), detail)
  assert.ok(source.includes('data-hero-voice'))
  assert.ok(source.includes('styles.waveform'))
  assert.ok(source.includes('Try the voice assistant'))
  const headline = source.slice(source.indexOf('<h1 '), source.indexOf('</h1>'))
  assert.ok(headline.includes('HeroScrambleText'), 'the Matrix effect must be visible on the large headline')
  assert.ok(headline.includes('replayKey={active}'), 'replay decoding on each scene change without changing the core message')
  assert.ok(!headline.includes('scene.title'), 'the core explanation must remain consistent across scenes')
  assert.ok(css.includes('top: calc(-1 * var(--workspace-lift))'))
  assert.ok(source.includes('Answers to common questions, using your business information. Your team can take over.'))
})

test('product slideshow has no stage controls and respects motion preferences', () => {
  for (const safeguard of ['prefers-reduced-motion: reduce', 'IntersectionObserver', 'document.hidden', 'window.clearInterval(timer)', 'onFocusCapture', "event.key === 'Escape'", 'setPaused(true)']) assert.ok(source.includes(safeguard), safeguard)
  assert.match(source, /paused \|\| reducedMotion \|\| !visible/)
  assert.ok(!source.includes('styles.controls'))
  assert.ok(!source.includes('<button'))
  assert.ok(source.includes('ResizeObserver'))
  assert.ok(css.includes('100svh - var(--hero-header-height'))
  assert.ok(css.includes('html[data-theme=light]'))
  assert.ok(css.includes('@media (max-width: 440px)'))
  assert.ok(css.includes(':focus-visible'))
})

test('scramble reveals a bounded decoding frontier and resolves exact bilingual text', () => {
  for (const text of ['guided by your information.', 'réunies au même endroit.']) {
    const initial = heroScrambleFrame(text, 0)
    assert.ok(initial.filter(letter => letter.phase === 'scrambled').length <= 5)
    assert.ok(initial.some(letter => letter.phase === 'hidden'))
    const middle = heroScrambleFrame(text, .5, 3)
    assert.equal(middle[0].glyph, text[0])
    assert.equal(middle[0].phase, 'resolved')
    assert.equal(heroScrambleFrame(text, 1).map(letter => letter.glyph).join(''), text)
    assert.ok(heroScrambleFrame(text, 1).every(letter => letter.phase === 'resolved'))
  }
  const renderer = readFileSync('src/components/hero-scramble-text.tsx', 'utf8')
  assert.ok(renderer.includes('window.cancelAnimationFrame'))
  assert.ok(renderer.includes('aria-hidden="true"'))
  assert.ok(renderer.includes('styles.screenReaderText'))
  assert.ok(renderer.includes('[text, animate, replayKey, duration]'))
  assert.ok(css.includes('.letterWidth'))
})

test('product previews remain bilingual, illustrative and qualified', () => {
  for (const disclosure of ['Illustrative ASK Innovation preview', 'Aperçu illustratif ASK Innovation', "'Exemple' : 'Example'", 'enabled messaging channels', 'canaux de messagerie activés', 'available context', 'contexte disponible', '<AiCallNotice']) assert.ok(source.includes(disclosure), disclosure)
  assert.doesNotMatch(source, /ILLUSTRATIVE PREVIEW ·|ASK INNOVATION \/ WORKSPACE|AI for your customer front desk/)
  assert.doesNotMatch(source, /chatwoot|guaranteed|live dashboard/i)
  assert.ok(!source.includes('aria-live'), 'automatic changes must not repeatedly interrupt screen readers')
  assert.ok(source.includes('customTitle ??'), 'preserve an existing CMS headline')
  assert.ok(source.includes('customDescription ??'), 'preserve an existing CMS description')
})
