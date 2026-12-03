/**
 * Erzeugt Open-Graph-Bild, Apple-Touch-Icon, PWA-Icon und favicon.ico mit dem lokal
 * installierten Chromium (Playwright). Nur nötig, wenn sich Logo oder Claim ändern:
 *   node scripts/generate-assets.mjs
 * Die erzeugten Dateien liegen in public/ und werden mit committet.
 */
import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Playwright wird per require geladen, damit auch eine global installierte Version gefunden wird
const { chromium } = createRequire(import.meta.url)('playwright');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (p) => path.join(root, 'public', p);
const font = async (file) => (await readFile(path.join(root, 'src/assets/fonts', file))).toString('base64');

const [display, body] = await Promise.all([font('bricolage-latin.woff2'), font('inter-latin.woff2')]);
const logo = (size) => `
<svg width="${size}" height="${size}" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#d4ff3a"/><path d="M7.5 10.5 11 22h.2l3-8.4h.2l3 8.4h.2l3.5-11.5" fill="none" stroke="#0b0d02" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24.6" cy="10.6" r="1.9" fill="#0b0d02"/></svg>`;

const css = `
@font-face{font-family:D;src:url(data:font/woff2;base64,${display}) format('woff2');font-weight:200 800}
@font-face{font-family:B;src:url(data:font/woff2;base64,${body}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{background:#07080a;color:#f3f4f1;font-family:B}
`;

const og = `<!doctype html><html><head><style>${css}
.wrap{width:1200px;height:630px;position:relative;overflow:hidden;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
.glow{position:absolute;width:900px;height:900px;border-radius:50%;top:-520px;left:-200px;background:radial-gradient(closest-side,rgba(212,255,58,.28),transparent)}
.glow2{position:absolute;width:700px;height:700px;border-radius:50%;bottom:-420px;right:-200px;background:radial-gradient(closest-side,rgba(64,224,208,.14),transparent)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse 80% 70% at 40% 30%,#000 30%,transparent 75%)}
.top{position:relative;display:flex;align-items:center;gap:16px;font-family:D;font-weight:700;font-size:40px;letter-spacing:-.02em}
h1{position:relative;font-family:D;font-weight:700;font-size:104px;line-height:.95;letter-spacing:-.045em;max-width:900px}
h1 span{background:linear-gradient(100deg,#f3f4f1 0%,#d4ff3a 55%,#e4ff7d 90%);-webkit-background-clip:text;color:transparent}
.bottom{position:relative;display:flex;justify-content:space-between;align-items:flex-end;font-size:28px;color:#a5a8ad}
.pill{background:#d4ff3a;color:#0b0d02;font-weight:650;padding:14px 26px;border-radius:999px;font-size:26px}
</style></head><body><div class="wrap"><div class="glow"></div><div class="glow2"></div><div class="grid"></div>
<div class="top">${logo(56)}Webron</div>
<h1>Websites, die <span>gefunden</span> werden.</h1>
<div class="bottom"><div>Webdesign aus dem Thurgau · ab 750 CHF</div><div class="pill">Gratis Erstgespräch</div></div>
</div></body></html>`;

const icon = (size, radius) => `<!doctype html><html><head><style>${css}
body{background:transparent}
.i{width:${size}px;height:${size}px;background:#d4ff3a;border-radius:${radius}px;display:flex;align-items:center;justify-content:center}
</style></head><body><div class="i"><svg width="${size * 0.82}" height="${size * 0.82}" viewBox="4 4 24 24"><path d="M7.5 10.5 11 22h.2l3-8.4h.2l3 8.4h.2l3.5-11.5" fill="none" stroke="#0b0d02" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24.6" cy="10.6" r="1.9" fill="#0b0d02"/></svg></div></body></html>`;

const browser = await chromium.launch();
const shot = async (html, width, height, file, omitBackground = false) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ type: 'png', omitBackground, clip: { x: 0, y: 0, width, height } });
  if (file) await writeFile(file, buf);
  await page.close();
  return buf;
};

await mkdir(pub('og'), { recursive: true });
await shot(og, 1200, 630, pub('og/webron-og.png'));
await shot(icon(180, 0), 180, 180, pub('apple-touch-icon.png'));
await shot(icon(512, 112), 512, 512, pub('icon-512.png'), true);
const png32 = await shot(icon(32, 7), 32, 32, null, true);
await browser.close();

// favicon.ico: ICO-Container mit eingebettetem PNG (von allen Browsern unterstützt)
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0);
entry.writeUInt8(32, 1);
entry.writeUInt8(0, 2);
entry.writeUInt8(0, 3);
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(png32.length, 8);
entry.writeUInt32LE(22, 12);
await writeFile(pub('favicon.ico'), Buffer.concat([header, entry, png32]));

console.log('✓ OG-Bild, Icons und favicon.ico erzeugt');
