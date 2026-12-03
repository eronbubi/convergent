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

const [display, displayItalic, body] = await Promise.all([
  font('instrument-serif-latin.woff2'),
  font('instrument-serif-latin-italic.woff2'),
  font('inter-latin.woff2'),
]);

// Farben wie in src/styles/global.css
const bg = '#151311';
const fg = '#efe9df';
const muted = '#b5ab9e';
const accent = '#e8743b';
const line = '#2e2a25';

const css = `
@font-face{font-family:D;src:url(data:font/woff2;base64,${display}) format('woff2');font-style:normal}
@font-face{font-family:D;src:url(data:font/woff2;base64,${displayItalic}) format('woff2');font-style:italic}
@font-face{font-family:B;src:url(data:font/woff2;base64,${body}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{background:${bg};color:${fg};font-family:B}
.dot{display:inline-block;width:.2em;height:.2em;border-radius:50%;background:${accent};margin-left:.06em}
`;

const og = `<!doctype html><html><head><style>${css}
.wrap{width:1200px;height:630px;padding:64px 80px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;justify-content:space-between;align-items:baseline;font-size:24px;color:${muted}}
.logo{font-family:D;font-size:48px;color:${fg};letter-spacing:-.01em}
h1{font-family:D;font-weight:400;font-size:132px;line-height:.9;letter-spacing:-.02em}
h1 em{color:${accent}}
.bottom{display:flex;justify-content:space-between;align-items:center;border-top:1px solid ${line};padding-top:28px;font-size:26px;color:${muted}}
.cta{background:${accent};color:#1a0f08;font-weight:550;padding:14px 28px;border-radius:999px;font-size:24px}
</style></head><body><div class="wrap">
<div class="top"><span class="logo">Webron<span class="dot"></span></span><span>Webdesign aus dem Thurgau</span></div>
<h1>Websites, die<br><em>gefunden</em> werden.</h1>
<div class="bottom"><div>Fixpreis ab 750 CHF · Zahlung erst nach Abnahme</div><div class="cta">Gratis Erstgespräch</div></div>
</div></body></html>`;

const icon = (size, radius) => `<!doctype html><html><head><style>${css}
body{background:transparent}
.i{width:${size}px;height:${size}px;background:${bg};border-radius:${radius}px;display:flex;align-items:center;justify-content:center;font-family:D;font-size:${size * 0.78}px;line-height:1;color:${fg};padding-top:${size * 0.06}px}
.i .dot{width:.14em;height:.14em;align-self:flex-end;margin-bottom:${size * 0.25}px}
</style></head><body><div class="i">W<span class="dot"></span></div></body></html>`;

const browser = await chromium.launch();
const shot = async (html, width, height, file, omitBackground = false) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(html);
  // Alle Schriften explizit laden, sonst wird je nach Timing die Ersatzschrift fotografiert
  await page.evaluate(() => Promise.all([...document.fonts].map((f) => f.load())));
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
