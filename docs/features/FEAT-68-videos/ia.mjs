// Transforms deck photos with the same model, prompt and parameters as the site's transform-loteria function.
// usage: node ia.mjs <outDir> <slug> [<slug>...]   (REPLICATE_API_TOKEN from the environment)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const REPO = '/home/cvega/Documentos/Projects/Loteria/chorroybuenas';
const token = process.env.REPLICATE_API_TOKEN;
if (!token) throw new Error('REPLICATE_API_TOKEN not set');
const src = readFileSync(`${REPO}/supabase/functions/_shared/transform.ts`, 'utf8');
const model = src.match(/TRANSFORM_MODEL_PATH = '([^']+)'/)[1];
const basePrompt = src.match(/\n {2}0: `([\s\S]*?)`,\n {2}1:/)[1];
// optional extra line appended to the site prompt (used to keep the 3D characters faceless)
const prompt = process.env.EXTRA_PROMPT ? `${basePrompt}\n\n${process.env.EXTRA_PROMPT}` : basePrompt;
const [outDir, ...slugs] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const api = async (path, init = {}) => {
  const res = await fetch(`https://api.replicate.com/v1${path}`, { ...init, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(init.headers ?? {}) } });
  const body = await res.json().catch(() => ({}));
  return { status: res.status, body };
};
for (const slug of slugs) {
  // same as the site: longest side 768 px, JPEG data URI
  const jpg = execFileSync('python3', ['-I', '-c', `import sys,io;from PIL import Image;im=Image.open(sys.argv[1]).convert('RGB');im.thumbnail((768,768));b=io.BytesIO();im.save(b,'JPEG',quality=90);sys.stdout.buffer.write(b.getvalue())`, `${REPO}/public/media/baraja/fotos/${slug}.jpg`]);
  const input = { input_images: [`data:image/jpeg;base64,${jpg.toString('base64')}`], prompt, quality: 'low', aspect_ratio: '2:3', output_format: 'webp' };
  let p;
  for (let tries = 0; tries < 6; tries++) {
    const r = await api(model, { method: 'POST', body: JSON.stringify({ input }) });
    if (r.status === 429) { await sleep(((r.body.retry_after ?? 10) + 1) * 1000); continue; }
    if (r.status >= 300) { console.log(`${slug}: create failed ${r.status} ${r.body.detail ?? ''}`); break; }
    p = r.body; break;
  }
  if (!p) continue;
  while (!['succeeded', 'failed', 'canceled'].includes(p.status)) { await sleep(2500); p = (await api(`/predictions/${p.id}`)).body; }
  if (p.status !== 'succeeded') { console.log(`${slug}: ${p.status} ${p.error ?? ''}`); continue; }
  const url = Array.isArray(p.output) ? p.output[0] : p.output;
  writeFileSync(`${outDir}/${slug}.webp`, Buffer.from(await (await fetch(url)).arrayBuffer()));
  console.log(`${slug}: ok (${p.metrics?.predict_time?.toFixed?.(1) ?? '?'} s)`);
  await sleep(11000); // low-balance accounts: max 6 predictions per minute
}
