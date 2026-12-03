/**
 * Mini-Server für den statischen Build (.vercel/output/static), mit Brotli/Gzip und denselben
 * Cache-Headern wie auf Vercel. Für `npm run preview` und `npm run measure`.
 * Hinweis: Die API-Routen (Website-Check, Formular) laufen nur mit `npm run dev` oder auf Vercel.
 *
 *   node scripts/serve.mjs [port]
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { brotliCompressSync, gzipSync, constants } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.vercel/output/static');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};
const compressible = /\.(html|js|css|svg|xml|txt|webmanifest)$/;

async function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]).replace(/\.\.+/g, '');
  const candidates = [clean, path.join(clean, 'index.html'), `${clean}.html`];
  for (const c of candidates) {
    const full = path.join(root, c);
    if (!full.startsWith(root)) continue;
    try {
      if ((await stat(full)).isFile()) return full;
    } catch {}
  }
  return null;
}

export function startServer(port = 4321) {
  const server = createServer(async (req, res) => {
    const file = await resolveFile(req.url ?? '/');
    const target = file ?? path.join(root, '404.html');
    let body = await readFile(target);
    const ext = path.extname(target);
    const headers = {
      'content-type': types[ext] ?? 'application/octet-stream',
      'cache-control': target.includes(`${path.sep}_astro${path.sep}`)
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=0, must-revalidate',
      'x-content-type-options': 'nosniff',
    };
    const accept = req.headers['accept-encoding'] ?? '';
    if (compressible.test(target)) {
      if (accept.includes('br')) {
        body = brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } });
        headers['content-encoding'] = 'br';
      } else if (accept.includes('gzip')) {
        body = gzipSync(body, { level: 9 });
        headers['content-encoding'] = 'gzip';
      }
      headers.vary = 'accept-encoding';
    }
    res.writeHead(file ? 200 : 404, headers);
    res.end(body);
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] ?? 4321);
  await startServer(port);
  console.log(`Preview läuft auf http://localhost:${port}`);
}
