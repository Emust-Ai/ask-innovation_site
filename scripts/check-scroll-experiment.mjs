import { spawn } from 'node:child_process'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const profile = await mkdtemp(join(tmpdir(), 'opencode-scroll-check-'))
const browser = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', ['--headless=new', '--disable-gpu', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--no-first-run', '--remote-debugging-port=9333', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
let socket
try {
  let target
  for (let i = 0; i < 50; i++) {
    try { target = await (await fetch('http://localhost:9333/json/new?about:blank', { method: 'PUT' })).json(); break } catch { await new Promise(r => setTimeout(r, 100)) }
  }
  if (!target) throw new Error('Headless browser did not start')
  socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise(r => socket.addEventListener('open', r, { once: true }))
  let id = 0
  const pending = new Map()
  socket.addEventListener('message', event => {
    const result = JSON.parse(event.data)
    const promise = pending.get(result.id)
    if (!promise) return
    pending.delete(result.id)
    if (result.error) promise.reject(new Error(JSON.stringify(result.error)))
    else promise.resolve(result.result)
  })
  const call = (method, params = {}) => new Promise((resolve, reject) => { const key = ++id; pending.set(key, { resolve, reject }); socket.send(JSON.stringify({ id: key, method, params })) })
  const evaluate = async expression => {
    const result = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails))
    return result.result.value
  }
  await call('Page.enable')
  for (const [width, height, reduced, locale] of [[1440, 900, false, 'fr'], [1000, 700, false, 'en'], [390, 844, false, 'fr'], [1440, 900, true, 'fr']]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 })
    await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] })
    await call('Page.navigate', { url: `http://localhost:3000/${locale}` })
    await call('Page.bringToFront')
    await new Promise(r => setTimeout(r, 600))
    for (let i = 0; i < 100; i++) {
      if (await evaluate(`location.pathname === '/${locale}' && document.readyState === 'complete' && !!document.querySelector('#fonctionnement')`)) break
      await new Promise(r => setTimeout(r, 100))
    }
    await new Promise(r => setTimeout(r, 400))
    const result = await evaluate(`(async()=>{
      const el=document.querySelector('#fonctionnement');
      document.documentElement.style.scrollBehavior='auto';
      const top=scrollY+el.getBoundingClientRect().top;
      const results=[];
      for(const p of [.1,.27,.45,.9]){
        scrollTo({top:top+p*(el.offsetHeight-innerHeight),behavior:'instant'});
        window.dispatchEvent(new Event('scroll'));
        await new Promise(r=>setTimeout(r,1000));
        const visual=el.querySelector('[data-story-visual]') || el.querySelector('[class*="visual"]');
        const panels=[...visual.children].filter(e=>e.querySelector('svg') && getComputedStyle(e).display!=='none' && Number(getComputedStyle(e).opacity)>.7);
        const core=[...visual.children].find(e=>e.querySelector('small') && !e.querySelector('svg'));
        const items=[...panels,core];
        const overlaps=[];
        for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
          const a=items[i].getBoundingClientRect(),b=items[j].getBoundingClientRect();
          if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)overlaps.push([i,j]);
        }
        results.push({p,panel:el.dataset.panel,panelCount:panels.length,chapter:el.dataset.chapter,progress:el.style.getPropertyValue('--progress'),stageTop:el.firstElementChild.getBoundingClientRect().top,visible:[...el.querySelectorAll('[data-story-chapter]')].filter(e=>getComputedStyle(e).visibility==='visible').length,overlaps});
      }
      return {width:innerWidth,height:innerHeight,enhanced:el.dataset.enhanced,reduced:matchMedia('(prefers-reduced-motion:reduce)').matches,overflow:document.documentElement.scrollWidth>innerWidth,results};
    })()`)
    console.log(JSON.stringify(result))
    if (result.overflow) throw new Error('Horizontal overflow')
    if (width > 900 && !reduced && result.results.map(r => r.chapter).join() !== '0,0,1,2') throw new Error('Scroll chapters are not in sequence')
    if (width > 900 && !reduced && (result.results.map(r => r.panel).join() !== '0,1,2,3' || result.results.some(r => r.panelCount !== 1))) throw new Error('Expected exactly one card per scroll step')
    if (result.results.some(r => r.overlaps.length)) throw new Error('Story panels overlap')
    if ((width < 900 || reduced) && result.enhanced) throw new Error('Fallback should not be pinned')
    const shot = await call('Page.captureScreenshot', { format: 'png' })
    await writeFile(join(profile, `story-${width}-${locale}-${reduced}.png`), Buffer.from(shot.data, 'base64'))
    if (width > 900 && !reduced) {
      const divider = await evaluate(`(async()=>{
        const el=document.querySelector('[data-cinematic-divider]');const top=scrollY+el.getBoundingClientRect().top;
        const states=[];
        for(const position of [.8,.5]){
          scrollTo({top:top+el.offsetHeight/2-innerHeight*position,behavior:'instant'});
          await new Promise(r=>setTimeout(r,500));
          states.push({position,progress:Number(el.style.getPropertyValue('--scene-entry')),aligned:el.hasAttribute('data-aligned')});
        }return states;
      })()`)
      console.log(JSON.stringify({divider}))
      if(divider[0].progress>=1 || divider[0].aligned || divider[1].progress<.99 || !divider[1].aligned)throw new Error('Divider should align and light up only at viewport centre')
      const push = await evaluate(`(async()=>{
        const el=document.querySelector('#fonctionnement');const top=scrollY+el.getBoundingClientRect().top;
        const states=[];
        for(const p of [.1,.27,.1]){
          scrollTo({top:top+p*(el.offsetHeight-innerHeight),behavior:'instant'});
          await new Promise(r=>setTimeout(r,240));
          const cards=[...el.querySelectorAll('div')].filter(e=>e.querySelector(':scope > span > svg') && getComputedStyle(e).display!=='none');
          states.push({p,departing:cards.filter(e=>e.hasAttribute('data-departing')).length,overlap:cards.length===2 && (()=>{const a=cards[0].getBoundingClientRect(),b=cards[1].getBoundingClientRect();return Math.min(a.right,b.right)>Math.max(a.left,b.left)})()});
          await new Promise(r=>setTimeout(r,800));
        }return states;
      })()`)
      console.log(JSON.stringify({push}))
      if (push.slice(1).some(state=>state.departing!==1 || state.overlap)) throw new Error('Push animation must separate departing and incoming cards')
      const scenes = await evaluate(`(async()=>{
        const out=[];
        for(const selector of ['.capability','.multichannel-copy','.industry-card','.voice-copy','.article-card']){
          const el=document.querySelector(selector);if(!el)continue;
          el.classList.remove('motion-reveal','is-visible');
          const top=scrollY+el.getBoundingClientRect().top;
          scrollTo({top:top-innerHeight*.72,behavior:'instant'});await new Promise(r=>setTimeout(r,400));
          const entryTransform=getComputedStyle(el).transform;
          scrollTo({top:top-innerHeight*.3,behavior:'instant'});await new Promise(r=>setTimeout(r,400));
          out.push({selector,entryTransform,settledTransform:getComputedStyle(el).transform,opacity:getComputedStyle(el).opacity});
        }return out;
      })()`)
      console.log(JSON.stringify({ scenes }))
      if (scenes.some(scene => scene.entryTransform === scene.settledTransform)) throw new Error('Landing section does not respond to scroll')
      const screens = await evaluate(`(async()=>{const el=document.querySelector('.capabilities-grid');scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*.32,behavior:'instant'});await new Promise(r=>setTimeout(r,800));return [...el.children].map(e=>({angle:getComputedStyle(e).getPropertyValue('--screen-angle').trim(),scale:getComputedStyle(e).getPropertyValue('--screen-scale').trim()}))})()`)
      if (screens.map(screen=>screen.angle).join() !== '18deg,0deg,-18deg') throw new Error('Three-monitor perspective missing')
      const monitors = await call('Page.captureScreenshot', { format: 'png' })
      await writeFile(join(profile, `monitors-${width}.png`), Buffer.from(monitors.data, 'base64'))
      await evaluate(`(async()=>{const el=document.querySelector('#fonctionnement');scrollTo({top:scrollY+el.getBoundingClientRect().top+.45*(el.offsetHeight-innerHeight),behavior:'instant'});await new Promise(r=>setTimeout(r,600))})()`)
      const middle = await call('Page.captureScreenshot', { format: 'png' })
      await writeFile(join(profile, `story-middle-${width}.png`), Buffer.from(middle.data, 'base64'))
    }
  }
  console.log(`Screenshots: ${profile}`)
  await call('Browser.close')
} finally {
  socket?.close()
  browser.kill()
}
