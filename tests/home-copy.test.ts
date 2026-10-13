import assert from 'node:assert/strict'
import { test } from 'node:test'
import { content } from '../src/lib/content'

test('default homepage copy says what Ask does in both languages', () => {
  assert.match(content.fr.home.title, /appels.*messages/i)
  assert.match(content.fr.home.title, /assistant conversationnel.*équipes gardent la main/i)
  assert.match(content.fr.home.description, /utilise l’IA.*informations.*questions courantes.*équipe reprend/i)
  assert.match(content.en.home.title, /calls.*messages/i)
  assert.match(content.en.home.title, /conversational assistant.*team stays in control/i)
  assert.match(content.en.home.description, /uses AI.*information.*common questions.*team takes over/i)
})
