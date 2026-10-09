import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { InboxDemo } from '../src/components/inbox-demo'

test('inbox preview exposes six selectable channels and a clearly simulated composer', () => {
  for (const locale of ['fr', 'en'] as const) {
    const html = renderToStaticMarkup(createElement(InboxDemo, { locale }))
    assert.equal((html.match(/class="inbox-demo-channel/g) || []).length, 6)
    assert.equal((html.match(/<button[^>]*class="inbox-demo-thread(?:\s|")/g) || []).length, 6)
    assert.equal((html.match(/aria-pressed="true"/g) || []).length, 2)
    assert.match(html, /<strong>Alex<\/strong>/)
    assert.match(html, /<strong>Sam<\/strong>/)
    assert.match(html, /<strong>Nora<\/strong>/)
    assert.match(html, /maxLength="120"/)
    assert.match(html, locale === 'fr' ? /aucune IA n’est appelée/ : /no AI is called/)
  }
})
