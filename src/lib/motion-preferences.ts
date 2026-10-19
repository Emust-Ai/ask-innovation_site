type FilmState = {
  visible: boolean
  pageHidden: boolean
  globallyPaused: boolean
  overlayOpen: boolean
  userPaused: boolean
  reducedMotion: boolean
  saveData: boolean
  userRequested: boolean
}

export function shouldPlayFilm(state: FilmState) {
  if (!state.visible || state.pageHidden || state.globallyPaused || state.overlayOpen || state.userPaused) return false
  return state.userRequested || !(state.reducedMotion || state.saveData)
}
