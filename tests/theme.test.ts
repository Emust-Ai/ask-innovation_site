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

test('redesign uses one fixed palette, independent of archived saved theme preferences', () => {
  const layout = readFileSync('src/app/(frontend)/[lang]/layout.tsx', 'utf8')
  const header = readFileSync('src/components/experience-header.tsx', 'utf8')
  assert.ok(layout.includes('data-theme="studio"'))
  assert.ok(layout.includes("import '../experience.css'"))
  assert.ok(!layout.includes('themeInitScript'))
  assert.ok(!layout.includes('light-theme.css'))
  assert.ok(!header.includes('ThemeToggle'))
})
