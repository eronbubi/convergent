/**
 * Formular-Endpunkt für Kontakt und Änderungsanfragen.
 *
 * Spam-Schutz ohne Google reCAPTCHA:
 *  1. Honeypot-Feld (für Menschen unsichtbar, Bots füllen es aus)
 *  2. Zeitfalle (Formular wurde schneller als in 3 Sekunden abgeschickt → Bot)
 *  3. Inhaltsprüfung (zu viele Links, Längenlimits)
 *  4. Rate-Limit pro IP
 *
 * Versand per Resend (https://resend.com), konfiguriert über Umgebungsvariablen.
 * Funktioniert mit und ohne JavaScript: ohne JS wird nach dem Absenden auf /danke/ weitergeleitet.
 */
import type { APIRoute } from 'astro';
import { clientIp, env, isDev, json, rateLimit } from '../../lib/server';

export const prerender = false;

const MIN_FILL_MS = 3000;
const LIMITS = { name: 120, email: 200, message: 5000, short: 300 };

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim().slice(0, max) : '';

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export const POST: APIRoute = async (ctx) => {
  const { request } = ctx;
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const fail = (message: string, status = 400) =>
    wantsJson
      ? json({ ok: false, error: message }, status)
      : ctx.redirect(`/danke/?fehler=${encodeURIComponent(message)}`, 303);
  const succeed = () => (wantsJson ? json({ ok: true }) : ctx.redirect('/danke/', 303));

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail('Ungültige Anfrage.');
  }

  // 1. Honeypot: still "erfolgreich" antworten, damit Bots nichts lernen
  if (clean(form.get('fax_alt'), 200)) return succeed();

  // 2. Zeitfalle (nur wenn JS den Zeitstempel setzen konnte)
  const startedAt = Number(clean(form.get('_ts'), 20));
  if (startedAt && Date.now() - startedAt < MIN_FILL_MS) return succeed();

  let fallbackIp = 'unknown';
  try {
    fallbackIp = ctx.clientAddress;
  } catch {
    /* nicht überall verfügbar */
  }
  if (!rateLimit(`form:${clientIp(request, fallbackIp)}`, 5, 15 * 60 * 1000)) {
    return fail('Zu viele Anfragen in kurzer Zeit. Bitte versuch es später nochmals oder schreib uns direkt.', 429);
  }

  const type = clean(form.get('type'), 20) === 'aenderung' ? 'aenderung' : 'kontakt';
  const name = clean(form.get('name'), LIMITS.name);
  const email = clean(form.get('email'), LIMITS.email);
  const message = clean(form.get('message'), LIMITS.message);
  const topic = clean(form.get('topic'), LIMITS.short);
  const website = clean(form.get('website'), LIMITS.short);
  const size = clean(form.get('size'), LIMITS.short);
  const plan = clean(form.get('plan'), LIMITS.short);

  if (!name || !email || !message) return fail('Bitte fülle Name, E-Mail und Nachricht aus.');
  if (!isEmail(email)) return fail('Bitte gib eine gültige E-Mail-Adresse ein.');
  if (message.length < 10) return fail('Deine Nachricht ist etwas kurz. Magst du noch ein paar Worte ergänzen?');
  // 3. Inhaltsprüfung
  if ((message.match(/https?:\/\//gi) ?? []).length > 3) return fail('Bitte schick uns maximal drei Links.');
  if (type === 'aenderung' && !website) return fail('Bitte gib die Adresse deiner Website an.');

  const subject =
    type === 'aenderung' ? `Änderungsanfrage: ${website} (${size || 'Grösse offen'})` : `Neue Anfrage von ${name}`;

  const header = [
    `Art: ${type === 'aenderung' ? 'Änderungsanfrage' : 'Kontaktanfrage'}`,
    `Name: ${name}`,
    `E-Mail: ${email}`,
    topic && `Thema: ${topic}`,
    website && `Website: ${website}`,
    size && `Umfang: ${size}`,
    plan && `Abo: ${plan}`,
  ].filter(Boolean);
  const text = `${header.join('\n')}\n\n${message}`;

  const apiKey = env('RESEND_API_KEY');
  const to = env('CONTACT_TO_EMAIL');
  const from = env('CONTACT_FROM_EMAIL') ?? 'Webron Website <onboarding@resend.dev>';

  if (!apiKey || !to) {
    if (isDev()) {
      console.info('[contact] Kein RESEND_API_KEY gesetzt. Nachricht im Dev-Modus nur geloggt:\n' + text);
      return succeed();
    }
    console.error('[contact] RESEND_API_KEY oder CONTACT_TO_EMAIL fehlt.');
    return fail('Das Formular ist gerade nicht erreichbar. Bitte schreib uns per E-Mail oder WhatsApp.', 503);
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error('[contact] Resend-Fehler', res.status, await res.text());
      return fail('Die Nachricht konnte nicht gesendet werden. Bitte schreib uns per E-Mail oder WhatsApp.', 502);
    }
  } catch (err) {
    console.error('[contact] Versand fehlgeschlagen', err);
    return fail('Die Nachricht konnte nicht gesendet werden. Bitte schreib uns per E-Mail oder WhatsApp.', 502);
  }

  return succeed();
};

export const GET: APIRoute = () => json({ error: 'Bitte per POST aufrufen.' }, 405, { allow: 'POST' });
