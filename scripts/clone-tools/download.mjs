// Download style.css + all assets. Runs INSIDE the clonebox container.
import { chromium, request as pwRequest } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const RES = 'docs/research/escbase.xyz';
mkdirSync('public/images', { recursive: true });
mkdirSync('public/videos', { recursive: true });
mkdirSync('public/seo', { recursive: true });

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// --- 1. Fetch style.css via a real browser page (bypasses Cloudflare on www) ---
const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'] });
const ctx = await browser.newContext({ userAgent: UA });
const page = await ctx.newPage();
const cssUrl = 'https://www.escbase.xyz/css/style.css?v=20260716-footer-language';
const resp = await page.goto(cssUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
console.log('style.css HTTP', resp.status());
const css = await resp.text();
writeFileSync(`${RES}/style.css`, css);
console.log('style.css bytes:', css.length);
await browser.close();

// --- 2. Download binary assets from static.escbase.xyz via request context ---
const req = await pwRequest.newContext({ extraHTTPHeaders: { 'User-Agent': UA } });

const assets = [
  // [url, destPath]
  ['https://static.escbase.xyz/assets/logo-escbase.ico', 'public/seo/logo-escbase.ico'],
  ['https://static.escbase.xyz/assets/og-image.jpg?v=5', 'public/seo/og-image.jpg'],
  ['https://static.escbase.xyz/assets/template12-preview.png', 'public/images/template12-preview.png'],
  ['https://static.escbase.xyz/assets/template3-preview-editor-new-v2.png', 'public/images/template3-preview-editor-new-v2.png'],
  ['https://static.escbase.xyz/assets/template3-elevenlabs-api-highlight-v2.png', 'public/images/template3-elevenlabs-api-highlight-v2.png'],
  ['https://static.escbase.xyz/assets/template3-social-upload-highlight-v2.png', 'public/images/template3-social-upload-highlight-v2.png'],
  // videos
  ['https://static.escbase.xyz/assets/demo.mp4', 'public/videos/demo.mp4'],
  ['https://static.escbase.xyz/assets/demo2.mp4', 'public/videos/demo2.mp4'],
  ['https://static.escbase.xyz/assets/demo3-v2.mp4', 'public/videos/demo3-v2.mp4'],
  ['https://static.escbase.xyz/assets/template3-guide-v2.mp4', 'public/videos/template3-guide-v2.mp4'],
  ['https://static.escbase.xyz/assets/template3-v5-guide.mp4?v=1', 'public/videos/template3-v5-guide.mp4'],
  // posters / thumbnails
  ['https://static.escbase.xyz/assets/thumbnail.jpg', 'public/images/thumbnail.jpg'],
  ['https://static.escbase.xyz/assets/thumbnail2.jpg', 'public/images/thumbnail2.jpg'],
  ['https://static.escbase.xyz/assets/thumbnail3-v2.jpg', 'public/images/thumbnail3-v2.jpg'],
  ['https://static.escbase.xyz/assets/template3-guide-thumbnail-v2.png', 'public/images/template3-guide-thumbnail-v2.png'],
];

async function dl([url, dest]) {
  try {
    const r = await req.get(url, { timeout: 120000 });
    if (!r.ok()) return console.log('FAIL', r.status(), url);
    const buf = await r.body();
    writeFileSync(dest, buf);
    console.log('OK', (buf.length / 1024).toFixed(0) + 'KB', dest);
  } catch (e) {
    console.log('ERR', url, e.message);
  }
}

// batches of 4
for (let i = 0; i < assets.length; i += 4) {
  await Promise.all(assets.slice(i, i + 4).map(dl));
}
await req.dispose();
console.log('DOWNLOAD_DONE');
