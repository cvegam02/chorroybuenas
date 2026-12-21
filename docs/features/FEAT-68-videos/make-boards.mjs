// Generates 3 lotería boards with the site's own PDF code (generatePDF) in headless Chrome, using the demo deck.
// usage: node make-boards.mjs <chrome> <out.pdf>
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const [chrome, out] = process.argv.slice(2);
const PORT = 9334;
const chr = spawn(chrome, ['--headless=new', `--remote-debugging-port=${PORT}`, '--no-first-run', '--no-default-browser-check',
  `--user-data-dir=${out}-profile`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json(); } catch { /* not up */ }
}
if (!target) throw new Error('Chrome did not start');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { const { r, j } = pending.get(d.id); pending.delete(d.id); d.error ? j(new Error(JSON.stringify(d.error))) : r(d.result); } };
const send = (method, params = {}) => new Promise((r, j) => { const i = ++id; pending.set(i, { r, j }); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expression) => { const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (res.exceptionDetails) throw new Error(JSON.stringify(res.exceptionDetails)); return res.result.value; };
await send('Page.enable');
await send('Page.navigate', { url: 'http://localhost:5173/' });
await sleep(4000);
const b64 = await evalJs(`(async () => {
  const { generatePDF } = await import('/src/services/PDFService.ts');
  const deck = [['holandesita','La Holandesita'],['vaquero','El Vaquero'],['abuelos','Los Abuelos'],['payasita','La Payasita'],
    ['chata','La Chata'],['hermanitos','Los Hermanitos'],['adelita','La Adelita'],['consentida','La Consentida'],
    ['jefita','La Jefita'],['cumpleanera','La Cumpleañera'],['parrillero','El Parrillero'],['tia','La Tía'],
    ['bebe','La Bebé'],['tio','El Tío'],['comadres','Las Comadres'],['gamer','El Gamer'],['novia','La Novia'],
    ['graduado','El Graduado'],['cocinera','La Cocinera'],['futbolista','El Futbolista'],['musico','El Músico'],
    ['dormilon','El Dormilón'],['maestra','La Maestra'],['michi','El Michi']]
    .map(([slug, title], i) => ({ id: 'demo-' + (i + 1), title, image: location.origin + '/media/baraja/fotos/' + slug + '.jpg' }));
  const pick = (idx) => idx.map((n) => deck[n]);
  const boards = [
    { id: 'b1', gridSize: 16, cards: pick([1,0,2,14,9,4,10,8,20,15,5,3,6,13,7,23]) },
    { id: 'b2', gridSize: 16, cards: pick([12,4,16,22,0,19,6,17,11,2,21,14,23,8,10,18]) },
    { id: 'b3', gridSize: 16, cards: pick([7,13,3,18,15,11,1,21,9,22,17,5,20,12,16,19]) },
  ];
  const blob = await generatePDF(boards, { allCards: deck, includeDeck: false, title: 'Demo' });
  const buf = new Uint8Array(await blob.arrayBuffer());
  let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return btoa(s);
})()`);
writeFileSync(out, Buffer.from(b64, 'base64'));
console.log('wrote', out, Buffer.from(b64, 'base64').length);
ws.close(); chr.kill();
