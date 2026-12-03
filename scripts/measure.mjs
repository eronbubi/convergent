/**
 * Misst die Startseite mit Lighthouse und schreibt die echten Werte nach src/data/metrics.json.
 * Diese Werte zeigt die Section «Diese Seite ist unser Beispiel» an.
 *
 *   npm run measure                         → misst den lokalen Build (.vercel/output/static)
 *   npm run measure -- --url https://webron.ch   → misst die Live-Seite (empfohlen nach dem Deploy)
 *   npm run measure -- --runs 5             → Anzahl Durchläufe (Median wird verwendet, Standard 3)
 *
 * Danach neu bauen und deployen, damit die Werte auf der Seite erscheinen.
 * Chrome/Chromium wird über CHROME_PATH gefunden, sonst über die üblichen Installationspfade.
 */
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { existsSync } from 'node:fs';
import { writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { startServer } from './serve.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const runs = Number(arg('runs', 3));
let url = arg('url');
let server;

if (!url) {
  if (!existsSync(path.join(root, '.vercel/output/static/index.html'))) {
    console.error('Kein Build gefunden. Bitte zuerst `npm run build` ausführen oder --url angeben.');
    process.exit(1);
  }
  server = await startServer(4399);
  url = 'http://localhost:4399/';
}

const chromePath =
  process.env.CHROME_PATH ??
  ['/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) =>
    existsSync(p),
  );

const chrome = await chromeLauncher.launch({
  chromePath,
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
});

const results = [];
try {
  for (let i = 0; i < runs; i++) {
    const result = await lighthouse(url, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    const lhr = result.lhr;
    const s = (id) => Math.round((lhr.categories[id]?.score ?? 0) * 100);
    const n = (id) => lhr.audits[id]?.numericValue ?? 0;
    const run = {
      scores: {
        performance: s('performance'),
        accessibility: s('accessibility'),
        bestPractices: s('best-practices'),
        seo: s('seo'),
      },
      metrics: {
        fcp: Math.round(n('first-contentful-paint')),
        lcp: Math.round(n('largest-contentful-paint')),
        tbt: Math.round(n('total-blocking-time')),
        cls: Number(n('cumulative-layout-shift').toFixed(3)),
        speedIndex: Math.round(n('speed-index')),
      },
      weight: {
        totalBytes: Math.round(n('total-byte-weight')),
        requests: lhr.audits['network-requests']?.details?.items?.length ?? 0,
      },
      version: lhr.lighthouseVersion,
      failed: Object.values(lhr.audits)
        .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable')
        .map((a) => `${a.id}: ${a.displayValue ?? a.score}`),
    };
    results.push(run);
    console.log(
      `Lauf ${i + 1}/${runs}: Perf ${run.scores.performance} · A11y ${run.scores.accessibility} · BP ${run.scores.bestPractices} · SEO ${run.scores.seo} · LCP ${run.metrics.lcp} ms · ${Math.round(run.weight.totalBytes / 1024)} KB`,
    );
  }
} finally {
  chrome.kill();
  server?.close();
}

// Median nach LCP, damit Ausreisser nicht zählen
results.sort((a, b) => a.metrics.lcp - b.metrics.lcp);
const median = results[Math.floor(results.length / 2)];
if (median.failed.length) console.log('Hinweise (Score < 0.9):\n  ' + median.failed.join('\n  '));

const isLocal = url.startsWith('http://localhost');
const data = {
  measured: true,
  date: new Date().toISOString(),
  url: isLocal ? 'Produktions-Build (lokal ausgeliefert, mit Brotli-Kompression)' : url,
  tool: `Lighthouse ${median.version}`,
  formFactor: 'Mobil, simuliertes 4G',
  runs,
  scores: median.scores,
  metrics: median.metrics,
  weight: median.weight,
};

const file = path.join(root, 'src/data/metrics.json');
const before = await readFile(file, 'utf8').catch(() => '');
await writeFile(file, JSON.stringify(data, null, 2) + '\n');
console.log(`\n✓ Werte gespeichert in src/data/metrics.json${before ? ' (überschrieben)' : ''}. Jetzt neu bauen und deployen.`);
