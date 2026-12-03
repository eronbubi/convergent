/**
 * Hilfsfunktionen für die Serverless Functions (nur serverseitig importieren).
 */

/** Liest eine Umgebungsvariable zur Laufzeit (Vercel) mit Fallback auf Vite/.env im Dev-Modus. */
export function env(name: string): string | undefined {
  const fromProcess = typeof process !== 'undefined' ? process.env?.[name] : undefined;
  if (fromProcess) return fromProcess;
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return viteEnv?.[name] || undefined;
}

export const isDev = () => Boolean((import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV);

export const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

export function clientIp(request: Request, fallback = 'unknown'): string {
  return (
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    fallback
  );
}

/**
 * Einfaches Rate-Limit im Speicher der Function-Instanz. Kein perfekter Schutz
 * (mehrere Instanzen zählen getrennt), hält aber Bots und Doppelklicks zuverlässig ab.
 */
const buckets = new Map<string, number[]>();
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return false;
  }
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) buckets.clear();
  return true;
}
