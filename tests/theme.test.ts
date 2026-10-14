import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import vm from 'node:vm'
import { themeInitScript } from '../src/lib/theme'

test('theme bootstrap restores only valid saved themes and defaults to neon dark', () => {
  for (const [saved, expected] of [['light', 'light'], ['dark', 'dark'], [null, 'dark'], ['invalid', 'dark']]) {
    const document = { documentElement: { dataset: {} as Record<string, string> } }
    vm.runInNewContext(themeInitScript, { document, localStorage: { getItem: () => saved } })
    assert.equal(document.documentElement.dataset.theme, expected)
  }
})

test('theme bootstrap works when storage is blocked', () => {
  const document = { documentElement: { dataset: {} as Record<string, string> } }
  vm.runInNewContext(themeInitScript, { document, localStorage: { getItem: () => { throw new Error('blocked') } } })
  assert.equal(document.documentElement.dataset.theme, 'dark')
})

test('theme switch is labelled in both languages with a large touch target', () => {
  const component = readFileSync('src/components/theme-toggle.tsx', 'utf8')
  const css = readFileSync('src/app/(frontend)/light-theme.css', 'utf8')
  assert.ok(component.includes('role="switch" aria-checked={dark}'))
  assert.ok(component.includes('Mode sombre'))
  assert.ok(component.includes('Dark mode'))
  assert.ok(css.includes('min-height: 48px'))
})
