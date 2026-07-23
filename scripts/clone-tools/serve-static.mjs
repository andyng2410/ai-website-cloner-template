// Tiny zero-dependency static file server. Serves ROOT dir on PORT.
// Usage: ROOT=mirror/fastscene PORT=3000 node scripts/clone-tools/serve-static.mjs
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';

const ROOT = process.env.ROOT || 'mirror/fastscene';
const PORT = Number(process.env.PORT || 3000);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4',
  '.txt': 'text/plain; charset=utf-8', '.map': 'application/json',
};

createServer(async (reqst, res) => {
  try {
    let urlPath = decodeURIComponent((reqst.url || '/').split('?')[0]);
    if (urlPath.endsWith('/')) urlPath += 'index.html';
    const filePath = join(ROOT, normalize(urlPath).replace(/^(\.\.[/\\])+/, ''));
    let st;
    try { st = await stat(filePath); } catch { res.writeHead(404); return res.end('Not found'); }
    if (st.isDirectory()) { res.writeHead(404); return res.end('Not found'); }
    const type = TYPES[extname(filePath).toLowerCase()] || 'application/octet-stream';
    // basic range support for video
    const range = reqst.headers.range;
    const data = await readFile(filePath);
    if (range && type === 'video/mp4') {
      const m = /bytes=(\d+)-(\d*)/.exec(range);
      const start = Number(m[1]); const end = m[2] ? Number(m[2]) : data.length - 1;
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${data.length}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
      return res.end(data.subarray(start, end + 1));
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': data.length, 'Cache-Control': 'no-cache' });
    res.end(data);
  } catch (e) { res.writeHead(500); res.end('err: ' + e.message); }
}).listen(PORT, '0.0.0.0', () => console.log(`static server: ROOT=${ROOT} on :${PORT}`));
