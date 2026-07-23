// Static mirror of hoantiensp.com -> public/site/. Runs INSIDE clonebox container.
import { chromium, request as pwRequest } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const ORIGIN = 'https://hoantiensp.com';
const OUT = 'public/site';
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// 1. Get raw server HTML via a real browser page (bypasses Cloudflare)
const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'] });
const ctx = await browser.newContext({ userAgent: UA, locale: 'vi-VN' });
const page = await ctx.newPage();
const resp = await page.goto(ORIGIN + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
console.log('HTML HTTP', resp.status());
let html = await resp.text(); // RAW server HTML (pre-JS), keeps Tailwind classes + data-lucide + Alpine directives
await browser.close();

// 2. Enumerate asset URLs to download (absolute + root-relative), asset dirs only
const assetPrefixes = ['/css/', '/js/', '/vendor/', '/uploads/', '/manifest.json'];
const found = new Set();
const re = new RegExp('(?:https?:)?//hoantiensp\\.com(/[^"\'` )>]+)|(?:href|src)="(/[^"\'`> ]+)"', 'g');
let m;
while ((m = re.exec(html))) {
  const path = m[1] || m[2];
  if (!path) continue;
  if (assetPrefixes.some((p) => path.startsWith(p))) found.add(path.split('#')[0]);
}
// Always include the known critical assets even if regex missed them
[
  '/vendor/nprogress/nprogress.min.css', '/css/app-custom.css', '/css/bubbles.css', '/css/darkmode.css',
  '/vendor/notyf/notyf.min.css', '/vendor/tailwindcss/tailwind.min.js', '/vendor/alpinejs/collapse.min.js',
  '/vendor/alpinejs/alpine.min.js', '/vendor/axios/axios.min.js', '/vendor/lucide/lucide.min.js',
  '/vendor/nprogress/nprogress.min.js', '/vendor/notyf/notyf.min.js', '/js/app-custom.js', '/js/home.js',
  '/js/search-spotlight-client.js', '/manifest.json',
  '/uploads/images/logo.png', '/uploads/images/logo dark.png', '/uploads/images/hdsd hoantiensp.png',
  '/uploads/flags/vi.png', '/uploads/flags/en.png',
  '/uploads/settings/1781508805_favicon_file.ico', '/uploads/settings/1780506255_og_image_file.png',
].forEach((p) => found.add(p));

console.log('Assets to download:', found.size);

// 3. Download each preserving path under public/site/
const req = await pwRequest.newContext({ extraHTTPHeaders: { 'User-Agent': UA } });
async function dl(path) {
  const url = ORIGIN + path.split('?')[0];
  const clean = decodeURIComponent(path.split('?')[0]);
  const dest = OUT + clean;
  try {
    const r = await req.get(url, { timeout: 90000 });
    if (!r.ok()) return console.log('FAIL', r.status(), path);
    const buf = await r.body();
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, buf);
    console.log('OK', (buf.length / 1024).toFixed(0) + 'KB', clean);
  } catch (e) {
    console.log('ERR', path, e.message);
  }
}
const list = [...found];
for (let i = 0; i < list.length; i += 5) await Promise.all(list.slice(i, i + 5).map(dl));
await req.dispose();

// 4. Rewrite HTML: asset dirs -> /site/... ; leave page nav links pointing to real origin.
// Handle both absolute-domain and root-relative forms.
for (const p of ['css', 'js', 'vendor', 'uploads']) {
  html = html.split(`${ORIGIN}/${p}/`).join(`/site/${p}/`);
  html = html.split(`//hoantiensp.com/${p}/`).join(`/site/${p}/`);
  html = html.replace(new RegExp(`(href|src)="/${p}/`, 'g'), `$1="/site/${p}/`);
}
html = html.split(`${ORIGIN}/manifest.json`).join('/site/manifest.json');
html = html.replace(/(href|src)="\/manifest\.json/g, '$1="/site/manifest.json');

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/index.html`, html);
console.log('Wrote', `${OUT}/index.html`, html.length, 'bytes');
console.log('MIRROR_DONE');
