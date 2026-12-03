# Checkliste vor dem Livegang

Alles, was noch ausgefüllt oder entschieden werden muss. Platzhalter sind im Code mit `TODO` bzw. `[eckigen Klammern]` markiert.

## Kontaktdaten · `src/data/site.ts`
- [x] E-Mail-Adresse (`email`)
- [x] Telefonnummer (`phone` und `phoneHref`, gleich wie WhatsApp)
- [x] WhatsApp-Nummer (`whatsapp`: 076 346 52 55)
- [x] Adresse (Seestrasse 129, 8266 Steckborn) und Koordinaten
- [x] Bezeichnung (`legalName`: Eron Girgin (Webron), kein Handelsregistereintrag)
- [ ] Social-Profile und Google-Business-Link (`social`), leere Einträge werden nicht ausgegeben

## Rechtliches
- [x] **Impressum**: keine UID, Abschnitt «Rechtsform» angepasst
- [x] **Datenschutz**: Vercel (Hosting) und Resend (Mail) eingetragen, Abschnitt Statistik entfernt
- [ ] **Datenschutz**: Datum bei Änderungen anpassen und rechtlich prüfen lassen
- [x] **AGB**: Abos monatlich kündbar auf Ende des Folgemonats, nicht bezogene Änderungen verfallen am
      Monatsende, Gerichtsstand Steckborn TG (Standardwerte, bei Bedarf ändern)
- [ ] **AGB**: rechtlich prüfen lassen

## Referenzen · `src/components/sections/References.astro`
- [x] Eigene Projekte eingetragen: Convergent und Claudemotion (Screenshots in `src/assets/references/`)
- [ ] Kundenprojekte ergänzen, sobald live (keine erfundenen Ergebnisse oder Bewertungen)

## Domain und Deploy
- [ ] Domain registrieren (auf eigenen Namen) und in Vercel verbinden
- [ ] `SITE_URL` auf Vercel setzen (und in `astro.config.mjs` prüfen, Standard `https://webron.ch`)
- [ ] Nach dem ersten Deploy: `npm run measure -- --url https://DEINE-DOMAIN` ausführen, committen, neu deployen
- [ ] Google Search Console einrichten und `https://DEINE-DOMAIN/sitemap-index.xml` einreichen

## API-Keys und Dienste (Vercel → Settings → Environment Variables)
- [ ] `PAGESPEED_API_KEY` (Google Cloud, PageSpeed Insights API aktivieren, Key auf diese API beschränken)
- [ ] `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (Absender-Domain bei Resend verifizieren)
- [ ] Testanfrage über das Kontaktformular und über `/aenderung-anfragen/` schicken
- [ ] Website-Check mit einer echten Adresse testen

## Optional
- [ ] Statistik (Plausible oder Umami) einbinden und in der Datenschutzerklärung erwähnen
- [ ] Google Business Profil für Webron anlegen und in `site.social.googleBusiness` verlinken
- [ ] Echtes Foto für den Kontaktbereich (ersetzt die Initialen «EG» in `Contact.astro`, mit `ResponsiveImage`)
- [ ] OG-Bild anpassen: `scripts/generate-assets.mjs` bearbeiten und ausführen
