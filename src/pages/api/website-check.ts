/**
 * Gratis Website-Check: fragt die Google PageSpeed Insights API ab und gibt
 * eine schlanke Zusammenfassung zurück. Der API-Key bleibt auf dem Server
 * (Umgebungsvariable PAGESPEED_API_KEY). Es werden keine Daten gespeichert.
 */
import type { APIRoute } from 'astro';
import { clientIp, env, json, rateLimit } from '../../lib/server';

export const prerender = false;

const CATEGORIES = ['performance', 'seo', 'accessibility', 'best-practices'] as const;
const cache = new Map<string, { at: number; data: unknown }>();
const CACHE_MS = 10 * 60 * 1000;

function normalizeUrl(input: unknown): URL | null {
  if (typeof input !== 'string') return null;
  let raw = input.trim();
  if (!raw || raw.length > 300) return null;
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
  try {
    const url = new URL(raw);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase();
    // Nur öffentliche Domains: keine IPs, kein localhost, keine internen Namen
    if (!host.includes('.') || host.endsWith('.local') || host.endsWith('.internal')) return null;
    if (/^[\d.]+$/.test(host) || host.includes(':') || host === 'localhost') return null;
    url.hash = '';
    url.username = '';
    url.password = '';
    return url;
  } catch {
    return null;
  }
}

interface LhAudit {
  id: string;
  title: string;
  score: number | null;
  scoreDisplayMode?: string;
  numericValue?: number;
  displayValue?: string;
  details?: { type?: string; overallSavingsMs?: number };
}
interface PsiResponse {
  id?: string;
  error?: { message?: string };
  lighthouseResult?: {
    finalDisplayedUrl?: string;
    fetchTime?: string;
    lighthouseVersion?: string;
    runtimeError?: { code?: string; message?: string };
    categories: Record<string, { score: number | null; auditRefs: { id: string; weight: number }[] }>;
    audits: Record<string, LhAudit>;
  };
}

export const POST: APIRoute = async (ctx) => {
  const { request } = ctx;
  let body: { url?: unknown; strategy?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Ungültige Anfrage.' }, 400);
  }

  const url = normalizeUrl(body.url);
  if (!url) return json({ error: 'Bitte gib eine gültige Web-Adresse ein, z. B. meinefirma.ch' }, 400);
  const strategy = body.strategy === 'desktop' ? 'desktop' : 'mobile';

  let fallbackIp = 'unknown';
  try {
    fallbackIp = ctx.clientAddress;
  } catch {
    /* nicht überall verfügbar */
  }
  const ip = clientIp(request, fallbackIp);
  if (!rateLimit(`check:${ip}`, 6, 10 * 60 * 1000)) {
    return json({ error: 'Zu viele Prüfungen in kurzer Zeit. Bitte versuch es in ein paar Minuten nochmals.' }, 429);
  }

  const cacheKey = `${strategy}:${url.toString()}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.at < CACHE_MS) return json(cached.data);

  const api = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  api.searchParams.set('url', url.toString());
  api.searchParams.set('strategy', strategy);
  api.searchParams.set('locale', 'de');
  for (const c of CATEGORIES) api.searchParams.append('category', c);
  const key = env('PAGESPEED_API_KEY');
  if (key) api.searchParams.set('key', key);

  let psi: PsiResponse;
  try {
    const res = await fetch(api, { signal: AbortSignal.timeout(55_000) });
    psi = (await res.json()) as PsiResponse;
    if (!res.ok || psi.error) {
      const msg = psi.error?.message ?? '';
      if (res.status === 429 || /quota/i.test(msg)) {
        return json(
          {
            error: 'Unser Check ist gerade ausgelastet. Du kannst deine Seite aber direkt bei Google prüfen:',
            fallback: `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url.toString())}&form_factor=${strategy}`,
          },
          503,
        );
      }
      return json(
        {
          error:
            'Diese Seite konnte nicht geprüft werden. Ist die Adresse richtig und die Website öffentlich erreichbar?',
        },
        422,
      );
    }
  } catch (err) {
    const timeout = err instanceof Error && err.name === 'TimeoutError';
    return json(
      {
        error: timeout
          ? 'Die Prüfung hat zu lange gedauert. Die Website reagiert vielleicht sehr langsam. Versuch es nochmals.'
          : 'Der Check ist gerade nicht erreichbar. Bitte versuch es später nochmals.',
      },
      504,
    );
  }

  const lh = psi.lighthouseResult;
  if (!lh || lh.runtimeError?.code) {
    return json({ error: 'Google konnte die Seite nicht laden. Ist sie öffentlich erreichbar?' }, 422);
  }

  const score = (id: string) => {
    const s = lh.categories[id]?.score;
    return typeof s === 'number' ? Math.round(s * 100) : null;
  };
  const audit = (id: string) => lh.audits[id];
  const num = (id: string) => audit(id)?.numericValue ?? null;

  // Die wichtigsten Verbesserungen: grösste Zeitersparnis + nicht bestandene SEO-Prüfungen
  const opportunities = Object.values(lh.audits)
    .filter((a) => (a.details?.overallSavingsMs ?? 0) > 150 && (a.score ?? 1) < 0.9)
    .sort((a, b) => (b.details?.overallSavingsMs ?? 0) - (a.details?.overallSavingsMs ?? 0))
    .slice(0, 3)
    .map((a) => ({ title: a.title, savingsMs: Math.round(a.details?.overallSavingsMs ?? 0) }));

  const seoIssues = (lh.categories.seo?.auditRefs ?? [])
    .filter((ref) => ref.weight > 0)
    .map((ref) => audit(ref.id))
    .filter((a): a is LhAudit => Boolean(a) && a.score === 0)
    .slice(0, 3)
    .map((a) => ({ title: a.title }));

  const data = {
    url: lh.finalDisplayedUrl ?? url.toString(),
    strategy,
    fetchedAt: lh.fetchTime ?? new Date().toISOString(),
    lighthouseVersion: lh.lighthouseVersion,
    scores: {
      performance: score('performance'),
      seo: score('seo'),
      accessibility: score('accessibility'),
      bestPractices: score('best-practices'),
    },
    metrics: {
      lcp: num('largest-contentful-paint'),
      fcp: num('first-contentful-paint'),
      tbt: num('total-blocking-time'),
      cls: num('cumulative-layout-shift'),
      speedIndex: num('speed-index'),
      totalBytes: num('total-byte-weight'),
    },
    opportunities,
    seoIssues,
  };

  cache.set(cacheKey, { at: Date.now(), data });
  if (cache.size > 200) cache.clear();
  return json(data);
};

export const GET: APIRoute = () => json({ error: 'Bitte per POST aufrufen.' }, 405, { allow: 'POST' });
