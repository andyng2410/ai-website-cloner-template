// Static mirror of fastscene.app (Next.js App Router). Keeps ORIGINAL paths so
// /_next/ chunk loading + hydration work. Served by a plain static server (NOT Next).
import { chromium, request as pwRequest } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const ORIGIN = 'https://www.fastscene.app';
const OUT = 'mirror/fastscene';
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// 1. Raw HTML via real browser (bypass any protection)
const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'] });
const ctx = await browser.newContext({ userAgent: UA, locale: 'vi-VN' });
const page = await ctx.newPage();
const resp = await page.goto(ORIGIN + '/', { waitUntil: 'networkidle', timeout: 60000 });
console.log('HTML HTTP', resp.status());
const html = await resp.text();

// 2. Collect same-origin asset paths from HTML (handles \-escaped dups in RSC payload)
const paths = new Set();
const addP = (p) => { if (p) paths.add(p.replace(/\\+$/,'').replace(/\\u002F/gi,'/').split('#')[0]); };
// /_next/... assets
for (const m of html.matchAll(/\/_next\/[a-zA-Z0-9._~\/-]+\.(?:css|js|woff2|png|jpg|jpeg|webp|svg)/g)) addP(m[0]);
// root-level static files (images, videos, og, favicon, analytics)
for (const m of html.matchAll(/(?:https:\/\/www\.fastscene\.app)?\/[a-zA-Z0-9._~-]+\.(?:png|jpg|jpeg|webp|svg|ico|mp4|woff2|js)/g)) {
  let p = m[0].replace(ORIGIN, '');
  if (p.startsWith('/')) addP(p);
}
// ensure key assets present
['/fastscene-logo-v2.png','/fastscene-preview-vi.png','/fastscene-dashboard-vi.png','/presenter.png','/og.jpg','/fastscene-demo-vi.mp4','/fastscene-demo-vi-poster.jpg'].forEach(addP);

console.log('assets:', paths.size);

// 3. Download preserving path
const req = await pwRequest.newContext({ extraHTTPHeaders: { 'User-Agent': UA } });
async function dl(p) {
  try {
    const r = await req.get(ORIGIN + p, { timeout: 90000 });
    if (!r.ok()) return console.log('FAIL', r.status(), p);
    const buf = await r.body();
    const dest = OUT + p;
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, buf);
    if (buf.length > 20000) console.log('OK', (buf.length/1024).toFixed(0)+'KB', p);
  } catch (e) { console.log('ERR', p, e.message); }
}
const list = [...paths];
for (let i = 0; i < list.length; i += 6) await Promise.all(list.slice(i, i+6).map(dl));

// external tutorial video (separate CDN) — download too for offline fidelity
await (async () => {
  const u = 'https://media.fastscene.app/web/vi/tutorial/fastscene-guide-vi-v1.mp4';
  try { const r = await req.get(u, { timeout: 180000 }); if (r.ok()) { const b = await r.body(); mkdirSync(OUT+'/media', {recursive:true}); writeFileSync(OUT+'/media/fastscene-guide-vi-v1.mp4', b); console.log('OK guide video', (b.length/1024/1024).toFixed(1)+'MB'); } } catch(e){ console.log('guide vid skip', e.message); }
})();
await req.dispose();
await browser.close();

// 4. Write index.html — keep absolute /_next & / paths (served at root by static server).
// Rewrite the external tutorial video to the local copy.
let out = html.split('https://media.fastscene.app/web/vi/tutorial/fastscene-guide-vi-v1.mp4').join('/media/fastscene-guide-vi-v1.mp4');
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/index.html`, out);
console.log('Wrote', `${OUT}/index.html`, out.length, 'bytes');
console.log('MIRROR_DONE');
