// Generate an original, local motion study. No third-party film or 3D assets.
import { spawn } from 'node:child_process'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const profile = await mkdtemp(join(process.env.LOCALAPPDATA, 'Temp', 'opencode', 'ask-film-'))
const browser = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', ['--headless=new', '--no-first-run', '--autoplay-policy=no-user-gesture-required', '--remote-debugging-port=9336', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
let socket
try {
  let target
  for (let i = 0; i < 60; i++) { try { target = await (await fetch('http://localhost:9336/json/new?about:blank', { method: 'PUT' })).json(); break } catch { await wait(100) } }
  socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }))
  let id = 0
  const tasks = new Map()
  socket.addEventListener('message', event => { const result = JSON.parse(event.data); const task = tasks.get(result.id); if (!task) return; tasks.delete(result.id); if (result.error) task.reject(result.error); else task.resolve(result.result) })
  const call = (method, params = {}) => new Promise((resolve, reject) => { const key = ++id; tasks.set(key, { resolve, reject }); socket.send(JSON.stringify({ id: key, method, params })) })
  await call('Emulation.setFocusEmulationEnabled', { enabled: true })
  const result = await call('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `new Promise(async resolve=>{
    const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;document.body.append(canvas);
    const ctx=canvas.getContext('2d');
    function draw(time){
      const t=time*Math.PI*2;
      let g=ctx.createLinearGradient(0,0,1280,720);g.addColorStop(0,'#171342');g.addColorStop(.45,'#3e3974');g.addColorStop(1,'#133649');ctx.fillStyle=g;ctx.fillRect(0,0,1280,720);
      for(let i=0;i<5;i++){let x=640+Math.sin(t+i*1.7)*500,y=360+Math.cos(t+i)*300;let glow=ctx.createRadialGradient(x,y,0,x,y,480);glow.addColorStop(0,['#e28cab50','#8abafc45','#ccb8fb50','#65c8d130','#f9bebb45'][i]);glow.addColorStop(1,'transparent');ctx.fillStyle=glow;ctx.fillRect(0,0,1280,720);}
      const strips=[];
      for(let band=0;band<8;band++){const points=[];for(let j=0;j<=150;j++){let u=j/150*Math.PI*2;let x=Math.cos(u+Math.sin(t)*.6+band*.13)*(350+band*11),y=Math.sin(u*2+Math.cos(t)*.4+band*.12)*180,z=Math.sin(u+t+band*.32)*270;let a=-.3+Math.sin(t)*.45;let xx=x*Math.cos(a)-y*Math.sin(a),yy=x*Math.sin(a)+y*Math.cos(a);let scale=750/(950-z);points.push({x:640+xx*scale,y:360+yy*scale,z,w:(18+Math.sin(u+t+band)*9)*scale});}for(let j=0;j<150;j++)strips.push({a:points[j],b:points[j+1],band,j,z:(points[j].z+points[j+1].z)/2});}
      // Shared contour vertices avoid the scalloped, disconnected line caps of
      // a segment-stroked ribbon. The film renders smooth continuous surfaces.
      for(let band=0;band<8;band++){const list=strips.filter(s=>s.band===band);for(let j=0;j<list.length;j++){const s=list[j],prev=list[Math.max(0,j-1)].a,next=list[Math.min(list.length-1,j+1)].b;const dx=next.x-prev.x,dy=next.y-prev.y,l=Math.hypot(dx,dy)||1;const nx=-dy/l,ny=dx/l;s.a.lx=s.a.x+nx*s.a.w/2;s.a.ly=s.a.y+ny*s.a.w/2;s.a.rx=s.a.x-nx*s.a.w/2;s.a.ry=s.a.y-ny*s.a.w/2;}const s=list.at(-1);s.b.lx=s.b.x+(s.a.lx-s.a.x);s.b.ly=s.b.y+(s.a.ly-s.a.y);s.b.rx=s.b.x+(s.a.rx-s.a.x);s.b.ry=s.b.y+(s.a.ry-s.a.y);}
      strips.sort((a,b)=>a.z-b.z);
      for(const s of strips){let hue=[195,216,255,275,304,326,350,22][s.band]+Math.sin(s.j/150*Math.PI*2+t)*12;let brightness=58+(s.z+270)/540*26;ctx.beginPath();ctx.moveTo(s.a.lx,s.a.ly);ctx.lineTo(s.b.lx,s.b.ly);ctx.lineTo(s.b.rx,s.b.ry);ctx.lineTo(s.a.rx,s.a.ry);ctx.closePath();let material=ctx.createLinearGradient(s.a.lx,s.a.ly,s.a.rx,s.a.ry);material.addColorStop(0,'hsl('+hue+',65%,88%)');material.addColorStop(.25,'hsl('+hue+',70%,'+brightness+'%)');material.addColorStop(1,'hsl('+hue+',55%,'+(brightness-13)+'%)');ctx.fillStyle=material;ctx.fill();ctx.strokeStyle='hsla('+hue+',80%,94%,.65)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(s.a.lx,s.a.ly);ctx.lineTo(s.b.lx,s.b.ly);ctx.stroke();}
      ctx.globalCompositeOperation='screen';for(let i=0;i<22;i++){let a=Math.sin(t)*.4+i*2.39,x=640+Math.cos(a)*650,y=360+Math.sin(a*1.1+i)*350,r=3+i%4;ctx.fillStyle='#e2defb';ctx.globalAlpha=.3+(i%3)*.15;ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x,y-r*2);ctx.lineTo(x+r*2,y+r);ctx.closePath();ctx.fill();}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      let vignette=ctx.createRadialGradient(640,360,150,640,360,800);vignette.addColorStop(0,'transparent');vignette.addColorStop(1,'#10142b70');ctx.fillStyle=vignette;ctx.fillRect(0,0,1280,720);
    }
    draw(.18);const poster=canvas.toDataURL('image/jpeg',.94).split(',')[1];draw(0);
    const stream=canvas.captureStream(30),chunks=[];const mime=MediaRecorder.isTypeSupported('video/webm;codecs=vp9')?'video/webm;codecs=vp9':'video/webm';const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4000000});
    recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    recorder.onstop=async()=>{const blob=new Blob(chunks,{type:mime});const reader=new FileReader();reader.onload=()=>resolve({poster,video:reader.result.split(',')[1],bytes:blob.size});reader.readAsDataURL(blob);stream.getTracks().forEach(track=>track.stop());};
    recorder.start();const start=performance.now();function frame(now){let p=(now-start)/12000;draw(p);if(p<1)requestAnimationFrame(frame);else recorder.stop();}requestAnimationFrame(frame);
  })` })
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails))
  const art = result.result.value
  await writeFile('public/experience/connection-film.webm', Buffer.from(art.video, 'base64'))
  await sharp(Buffer.from(art.poster, 'base64')).jpeg({ quality: 88 }).toFile('public/experience/connection-poster.jpg')
  console.log(JSON.stringify({ videoBytes: art.bytes, video: 'public/experience/connection-film.webm', poster: 'public/experience/connection-poster.jpg' }))
} finally { socket?.close(); browser.kill() }
