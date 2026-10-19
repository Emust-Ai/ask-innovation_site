import assert from 'node:assert/strict'
import test from 'node:test'
import { shouldPlayFilm } from '../src/lib/motion-preferences'

const visibleFilm = { visible: true, pageHidden: false, globallyPaused: false, overlayOpen: false, userPaused: false, reducedMotion: false, saveData: false, userRequested: false }

test('film autoplay stops outside the reading view, behind dialogs, and in background tabs', () => {
  assert.equal(shouldPlayFilm(visibleFilm), true)
  assert.equal(shouldPlayFilm({ ...visibleFilm, visible: false }), false)
  assert.equal(shouldPlayFilm({ ...visibleFilm, pageHidden: true }), false)
  assert.equal(shouldPlayFilm({ ...visibleFilm, overlayOpen: true }), false)
})

test('reduced motion and data saving require an explicit request to play the film', () => {
  for (const preference of [{ reducedMotion: true }, { saveData: true }]) {
    assert.equal(shouldPlayFilm({ ...visibleFilm, ...preference }), false)
    assert.equal(shouldPlayFilm({ ...visibleFilm, ...preference, userRequested: true }), true)
  }
})

test('a manual play request cannot override global pause or a paused film', () => {
  const requested = { ...visibleFilm, userRequested: true }
  assert.equal(shouldPlayFilm({ ...requested, globallyPaused: true }), false)
  assert.equal(shouldPlayFilm({ ...requested, userPaused: true }), false)
  assert.equal(shouldPlayFilm({ ...requested, visible: false }), false)
  assert.equal(shouldPlayFilm({ ...requested, overlayOpen: true }), false)
})
