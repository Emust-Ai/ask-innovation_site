import assert from 'node:assert/strict'
import { test } from 'node:test'
import { content } from '../src/lib/content'

test('default homepage copy says what Ask does in both languages', () => {
  assert.match(content.fr.home.title, /assistant IA/i)
  assert.match(content.fr.home.title, /appels.*messages/i)
  assert.match(content.fr.home.description, /informations.*relais/i)
  assert.match(content.en.home.title, /AI assistant/i)
  assert.match(content.en.home.title, /calls.*messages/i)
  assert.match(content.en.home.description, /information.*hands off/i)
})
