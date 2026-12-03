# Webron – Website

Website von **Webron**, Webdesign-Studio aus dem Thurgau (Gründer: Eron Girgin).
Gebaut mit **Astro 7** (statisch generiert), **TypeScript** und **Tailwind CSS 4**. Deploybar auf **Vercel**.

> Die Seite ist selbst der Beweis: Lighthouse **100 / 100 / 100 / 100** (Performance, Barrierefreiheit,
> Best Practices, SEO) auf Mobil und Desktop, CLS 0, rund **125 KB** Gesamtgewicht der Startseite.
> Gemessen mit `npm run measure`, die Werte stehen in `src/data/metrics.json`.

---

## Schnellstart

Voraussetzung: **Node.js 22.12 oder neuer**.

```bash
npm install
cp .env.example .env      # Werte eintragen (siehe unten)
npm run dev               # http://localhost:4321
```

| Befehl | Was passiert |
| --- | --- |
| `npm run dev` | Entwicklungsserver inkl. API-Routen (Formular, Website-Check) |
| `npm run build` | Typprüfung + Produktions-Build nach `.vercel/output/` |
| `npm run build:fast` | Build ohne Typprüfung |
| `npm run preview` | Statischen Build lokal ausliefern (mit Brotli, ohne API-Routen) |
| `npm run measure` | Lighthouse-Messung, schreibt echte Werte nach `src/data/metrics.json` |
| `node scripts/generate-assets.mjs` | OG-Bild, Favicons und Touch-Icons neu erzeugen |

Im Dev-Modus werden Formularnachrichten ohne `RESEND_API_KEY` nur in der Konsole ausgegeben.

---

## Umgebungsvariablen

| Variable | Pflicht | Zweck |
| --- | --- | --- |
| `SITE_URL` | empfohlen | Produktive Domain, z. B. `https://webron.ch` (Canonical, Sitemap, Open Graph) |
| `PAGESPEED_API_KEY` | ja, für den Website-Check | Google PageSpeed Insights API-Key. Ohne Key greift Googles geteiltes Kontingent, das meist ausgeschöpft ist |
| `RESEND_API_KEY` | ja, für Formulare | API-Key von [Resend](https://resend.com) für den Mailversand |
| `CONTACT_TO_EMAIL` | ja, für Formulare | Empfängeradresse der Anfragen |
| `CONTACT_FROM_EMAIL` | empfohlen | Absender, z. B. `Webron Website <formular@webron.ch>` (Domain bei Resend verifizieren) |

**PageSpeed-API-Key erstellen:** [Google Cloud Console](https://console.cloud.google.com/) → Projekt anlegen →
«PageSpeed Insights API» aktivieren → Anmeldedaten → API-Schlüssel erstellen. Den Key unter
«API-Einschränkungen» auf die PageSpeed Insights API beschränken. Der Key bleibt auf dem Server und erscheint nie im Browser.

---

## Deploy auf Vercel

1. Repository auf GitHub pushen.
2. Auf [vercel.com](https://vercel.com) → **Add New → Project** → Repository importieren.
   Framework «Astro» wird erkannt, Build-Einstellungen stehen in `vercel.json`.
3. Unter **Settings → Environment Variables** die Variablen von oben eintragen (Production und Preview).
4. **Deploy** klicken.
5. Unter **Settings → Domains** die eigene Domain verbinden und die DNS-Einträge beim Domain-Anbieter setzen.
6. Nach dem ersten Deploy die echten Werte der Live-Seite messen und erneut deployen:
   ```bash
   npm run measure -- --url https://webron.ch
   git commit -am "Lighthouse-Werte aktualisiert" && git push
   ```

Alternativ per CLI: `npm i -g vercel && vercel` (Preview) bzw. `vercel --prod`.

Statische Seiten werden vom CDN ausgeliefert. Nur `/api/contact` und `/api/website-check` laufen als
Serverless Functions (max. 60 s Laufzeit für den Website-Check).

---

## Projektstruktur

```
src/
  data/            Inhalte und Konfiguration: Firmendaten, Preise, FAQ, Landingpages, Messwerte
  components/
    motion/        Wiederverwendbare Animations-Bausteine (siehe README dort)
    sections/      Die Sections der Startseite (Hero, Beweis, Nutzen, Rechner, …)
    ui/            Button, Icon, Logo, Bilder, Section-Überschrift
    layout/        Header, Footer
    forms/         Formular-Verbesserung (fetch, Zeitfalle)
    seo/           Meta-Tags, Open Graph, Twitter Cards, JSON-LD
  layouts/         BaseLayout (alle Seiten), PageLayout (Unterseiten mit Breadcrumbs)
  lib/             ROI-Rechnung, Schema.org-Builder, Server-Hilfen
  pages/           Seiten und API-Routen
scripts/           Lighthouse-Messung, Preview-Server, Asset-Generator
public/            Favicons, OG-Bild, Manifest
```

**Preise, Konditionen und FAQ ändern:** nur in `src/data/pricing.ts` und `src/data/faq.ts`. Pakete, Rechner,
AGB, FAQ und JSON-LD übernehmen die Werte automatisch.

**Referenzen hinzufügen:** Screenshot nach `src/assets/references/` legen und in
`src/components/sections/References.astro` eintragen (Anleitung im Kopf der Datei). Bilder werden automatisch als
AVIF/WebP in mehreren Grössen mit Lazy Loading ausgeliefert.

---

## Was technisch drin ist

**Performance**
- Statisches HTML, kritisches CSS inline, unter 10 KB JavaScript (komprimiert), ohne Framework
- Schriften selbst gehostet (Latin-Subset, variable WOFF2), vorgeladen, `font-display: swap`
  und von Astro berechnete Fallback-Metriken → kein Layout Shift beim Schriftwechsel
- Animationen nur über `transform`, `opacity`, `filter`, `clip-path`; Ergebnisbereiche haben reservierten Platz
- Lange Cache-Zeiten für gehashte Assets (`vercel.json`)

**SEO**
- Genau eine H1 pro Seite, logische H2/H3, `lang="de-CH"`, sprechende URLs, Breadcrumbs
- Title, Meta-Description, Canonical, Open Graph und Twitter Cards pro Seite
- JSON-LD: Organization, LocalBusiness/ProfessionalService, WebSite, Service (mit Offers), FAQPage, BreadcrumbList
- `sitemap-index.xml` (automatisch), `robots.txt` (dynamisch mit Domain)
- Landingpages für die Fokus-Keywords: `/webdesign-thurgau/`, `/website-fuer-handwerker/`, `/seo-fuer-kmu/`

**Barrierefreiheit**
- Tastaturbedienbar, sichtbarer Fokus, Skip-Link, ausreichende Kontraste
- `prefers-reduced-motion` wird überall respektiert; ohne JavaScript ist jeder Inhalt sichtbar
- Keine Bewegung, die länger als 5 Sekunden automatisch läuft (WCAG 2.2.2)

**Datenschutz und Spam-Schutz**
- Keine Cookies, keine Tracker, keine Google Fonts
- ROI-Rechner und Live-Messung laufen nur im Browser
- Formulare: Honeypot, Zeitfalle, Inhaltsprüfung und Rate-Limit statt Google reCAPTCHA;
  funktionieren auch ohne JavaScript

---

## Animationen in Kundenprojekten wiederverwenden

Alle Effekte liegen in `src/components/motion/` und sind dokumentiert in
[`src/components/motion/README.md`](src/components/motion/README.md):
`Reveal`, `SplitWords`, `CountUp`, `SpotlightCard`, `AuroraBackground`, `ScrollProgress` und `data-magnetic`.

---

## Vor dem Livegang

Siehe **[CHECKLISTE.md](CHECKLISTE.md)**.
