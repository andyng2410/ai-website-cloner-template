// Download every woff2 referenced by the CSS chunk (incl. Vietnamese subsets
// that weren't <link preload>ed in the HTML). Runs INSIDE clonebox.
import { request as pwRequest } from 'playwright';
import { readFileSync, existsSync, writeFileSync } from 'node:fs';

const ORIGIN = 'https://www.fastscene.app';
const CSS = 'mirror/fastscene/_next/static/chunks/08r-w09d9ona7.css';
const MEDIA = 'mirror/fastscene/_next/static/media';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const css = readFileSync(CSS, 'utf8');
const names = [...new Set([...css.matchAll(/\.\.\/media\/([^)"'` ]+\.woff2)/g)].map((m) => m[1]))];
console.log('woff2 referenced in CSS:', names.length);

const req = await pwRequest.newContext({ extraHTTPHeaders: { 'User-Agent': UA } });
let got = 0, skip = 0;
for (const name of names) {
  const dest = `${MEDIA}/${name}`;
  if (existsSync(dest)) { skip++; continue; }
  const url = `${ORIGIN}/_next/static/media/${name}`;
  const r = await req.get(url, { timeout: 60000 });
  if (!r.ok()) { console.log('FAIL', r.status(), name); continue; }
  writeFileSync(dest, await r.body());
  console.log('OK', name);
  got++;
}
await req.dispose();
console.log(`done. downloaded ${got}, already had ${skip}`);
