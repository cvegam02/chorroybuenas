// Renders a seekable HTML animation (window.render(t), window.DUR, window.ready) frame by frame
// with headless Chrome (CDP) and pipes JPEG frames into ffmpeg.
// usage: node render.mjs <url> <out-base> <ffmpeg> <chrome> <posterSecond>
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const [url, out, ffmpeg, chrome, posterAt] = process.argv.slice(2);
const FPS = 24, PORT = 9333;
const chr = spawn(chrome, ['--headless=new', `--remote-debugging-port=${PORT}`, '--hide-scrollbars', '--no-first-run',
  '--no-default-browser-check', `--user-data-dir=${out}-profile`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json(); } catch { /* chrome not up yet */ }
}
if (!target) throw new Error('Chrome did not start');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { const { r, j } = pending.get(d.id); pending.delete(d.id); d.error ? j(new Error(JSON.stringify(d.error))) : r(d.result); } };
const send = (method, params = {}) => new Promise((r, j) => { const i = ++id; pending.set(i, { r, j }); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expression) => { const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (res.exceptionDetails) throw new Error(JSON.stringify(res.exceptionDetails)); return res.result.value; };
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1080, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });
for (let i = 0; i < 100; i++) { await sleep(150); try { if (await evalJs('!!window.ready')) break; } catch { /* page loading */ } }
await evalJs('window.ready.then(()=>true)');
const dur = await evalJs('window.DUR');
const shot = async (t) => { await evalJs(`render(${t}); new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))`); return Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 94 })).data, 'base64'); };
writeFileSync(`${out}-poster.jpg`, await shot(Number(posterAt)));
const ff = spawn(ffmpeg, ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${out}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
const frames = Math.round(dur * FPS);
for (let f = 0; f < frames; f++) { const buf = await shot(f / FPS); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); }
ff.stdin.end();
await new Promise((r) => ff.on('close', r));
ws.close(); chr.kill();
console.log(`frames: ${frames}`);
