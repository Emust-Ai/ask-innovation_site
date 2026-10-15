import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const profile = await mkdtemp(join(process.env.LOCALAPPDATA, 'Temp', 'opencode', 'ask-product-hero-'))
const browser = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', ['--headless=new', '--disable-gpu', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--no-first-run', '--remote-debugging-port=9334', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
let socket
try {
  let target
  for (let i = 0; i < 50; i++) {
    try { target = await (await fetch('http://localhost:9334/json/new?about:blank', { method: 'PUT' })).json(); break } catch { await wait(100) }
  }
  assert.ok(target, 'Browser started')
  socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }))
  let id = 0
  const pending = new Map()
  socket.addEventListener('message', event => {
    const result = JSON.parse(event.data)
    const task = pending.get(result.id)
    if (!task) return
    pending.delete(result.id)
    if (result.error) task.reject(new Error(JSON.stringify(result.error)))
    else task.resolve(result.result)
  })
  const call = (method, params = {}) => new Promise((resolve, reject) => { const key = ++id; pending.set(key, { resolve, reject }); socket.send(JSON.stringify({ id: key, method, params })) })
  const evaluate = async expression => {
    const result = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails))
    return result.result.value
  }
  await call('Page.enable')
  // Keep the headless target foregrounded; desktop/browser activity must not
  // accidentally exercise the site's intentional hidden-tab autoplay pause.
  await call('Emulation.setFocusEmulationEnabled', { enabled: true })
  for (const [width, height, locale, theme, reduced] of [[1440, 900, 'fr', 'dark', false], [1366, 768, 'en', 'light', false], [1440, 650, 'fr', 'light', false], [390, 844, 'fr', 'light', false], [390, 844, 'en', 'dark', false], [375, 667, 'fr', 'light', false], [320, 844, 'fr', 'light', true], [1000, 900, 'en', 'dark', false], [1440, 900, 'fr', 'light', true]]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 })
    await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] })
    await call('Page.navigate', { url: `http://localhost:3000/${locale}` })
    await call('Page.bringToFront')
    let ready = false
    for (let i = 0; i < 100; i++) {
      ready = await evaluate(`location.pathname === '/${locale}' && document.readyState === 'complete' && !!document.querySelector('[data-product-hero]')`)
      if (ready) break
      await wait(100)
    }
    assert.ok(ready, 'Hero loaded')
    await wait(1000)
    await evaluate(`document.documentElement.dataset.theme='${theme}';localStorage.setItem('ask-theme','${theme}');document.documentElement.style.scrollBehavior='auto';scrollTo(0,0)`)
    await wait(100)
    await evaluate(`document.getAnimations().filter(animation=>animation.constructor.name==='CSSTransition').forEach(animation=>animation.finish())`)
    const initial = await evaluate(`(()=>{const hero=document.querySelector('[data-product-hero]');const heading=hero.querySelector('[data-hero-headline]');const text=heading.cloneNode(true);text.querySelectorAll('[aria-hidden="true"]').forEach(node=>node.remove());return {headline:text.textContent,headingHeight:heading.offsetHeight,description:hero.querySelector('[data-hero-description]').textContent,active:hero.dataset.activeScene,answer:!!hero.querySelector('[data-hero-message]'),backdropTop:hero.querySelector('[data-hero-backdrop]').getBoundingClientRect().top,figureTop:hero.querySelector('figure').getBoundingClientRect().top,noisy:['ILLUSTRATIVE PREVIEW ·','ASK INNOVATION / WORKSPACE','AI for your customer front desk'].some(label=>hero.innerText.includes(label))}})()`)
    assert.equal(initial.active, '0', 'The first scene is the AI message answer')
    assert.equal(initial.answer, true)
    assert.equal(initial.noisy, false)
    assert.ok(initial.backdropTop <= initial.figureTop - 10, 'Workspace backdrop is lifted above the foreground')
    const firstShot = await call('Page.captureScreenshot', { format: 'png' })
    await writeFile(join(profile, `hero-${width}-${height}-${locale}-${theme}-first.png`), Buffer.from(firstShot.data, 'base64'))
    if (reduced) {
      const start = await evaluate(`document.querySelector('[data-product-hero]').dataset.activeScene`)
      await wait(4200)
      assert.equal(await evaluate(`document.querySelector('[data-product-hero]').dataset.activeScene`), start, 'Reduced motion disables rotation')
    }
    const sizes = []
    for (let stage = 0; stage < 3; stage++) {
      if (stage > 0 && !reduced) {
        const previous = await evaluate(`document.querySelector('[data-product-hero]').dataset.activeScene`)
        let changed = false
        for (let attempt = 0; attempt < 50; attempt++) {
          await wait(100)
          changed = await evaluate(`document.querySelector('[data-product-hero]').dataset.activeScene !== '${previous}'`)
          if (changed) break
        }
        assert.ok(changed, `Automatic rotation advances: ${JSON.stringify(await evaluate(`({active:document.querySelector('[data-product-hero]').dataset.activeScene,hidden:document.hidden,focus:document.activeElement?.outerHTML.slice(0,250),bounds:document.querySelector('[data-product-hero]').getBoundingClientRect().toJSON(),reduced:matchMedia('(prefers-reduced-motion: reduce)').matches})`))}`)
        await wait(100)
        assert.equal(await evaluate(`document.querySelector('[data-hero-headline] [data-scramble]').dataset.scrambling`), 'true', 'Large headline decodes with each scene')
        assert.equal(await evaluate(`document.querySelector('[data-hero-headline]').offsetHeight`), initial.headingHeight, 'Decoding must not change headline wrapping')
        if (stage === 1 && width > 1000) {
          const matrixShot = await call('Page.captureScreenshot', { format: 'png' })
          await writeFile(join(profile, `hero-${width}-${height}-${locale}-${theme}-matrix.png`), Buffer.from(matrixShot.data, 'base64'))
        }
        await wait(800)
      }
      for (let attempt = 0; attempt < 15; attempt++) {
        if (await evaluate(`document.querySelector('[data-scramble]').dataset.scrambling === 'false'`)) break
        await wait(100)
      }
      const state = await evaluate(`(()=>{const hero=document.querySelector('[data-product-hero]');const figure=hero.querySelector('figure');const card=hero.querySelector('[data-hero-focus]');const text=hero.querySelector('[data-hero-headline]').cloneNode(true);text.querySelectorAll('[aria-hidden="true"]').forEach(node=>node.remove());return {active:Number(hero.dataset.activeScene),height:figure.offsetHeight,bottom:hero.getBoundingClientRect().bottom,overflow:document.documentElement.scrollWidth>innerWidth,clipped:card.scrollHeight>card.clientHeight+2,controls:hero.querySelectorAll('button').length,scrambling:hero.querySelector('[data-scramble]').dataset.scrambling,headline:text.textContent,description:hero.querySelector('[data-hero-description]').textContent,voice:!!hero.querySelector('[data-hero-voice]')}})()`)
      assert.equal(state.controls, 0)
      assert.equal(state.overflow, false)
      assert.equal(state.clipped, false, 'Focused card content must fit')
      assert.ok(state.bottom <= height + 2, `Hero must fit first viewport: ${state.bottom} > ${height}`)
      assert.equal(state.scrambling, 'false', 'Headline resolves fully')
      assert.equal(state.headline, initial.headline, 'The decoded headline and accessible wording must stay consistent')
      assert.equal(state.description, initial.description, 'Human involvement must not depend on waiting for a slide')
      if (stage === 1 && !reduced) assert.equal(state.voice, true, 'Second scene demonstrates voice')
      sizes.push(state.height)
      const sceneShot = await call('Page.captureScreenshot', { format: 'png' })
      await writeFile(join(profile, `hero-${width}-${height}-${locale}-${theme}-scene-${state.active}.png`), Buffer.from(sceneShot.data, 'base64'))
    }
    assert.ok(Math.max(...sizes) - Math.min(...sizes) <= 2, `Stable dashboard height: ${sizes}`)
    await evaluate(`document.querySelector('[data-product-hero]').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))`)
    const stopped = await evaluate(`document.querySelector('[data-product-hero]').dataset.activeScene`)
    await wait(4200)
    assert.equal(await evaluate(`document.querySelector('[data-product-hero]').dataset.activeScene`), stopped, 'Escape stops rotation without visible controls')
    await evaluate(`scrollTo({top:0,behavior:'instant'})`)
    const shot = await call('Page.captureScreenshot', { format: 'png' })
    const path = join(profile, `hero-${width}-${locale}-${theme}-${reduced}.png`)
    await writeFile(path, Buffer.from(shot.data, 'base64'))
    console.log(JSON.stringify({ width, locale, theme, reduced, heights: sizes, screenshot: path }))
  }
} finally {
  socket?.close()
  browser.kill()
}
