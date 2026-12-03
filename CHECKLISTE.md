# Checkliste vor dem Livegang

Alles, was noch ausgefüllt oder entschieden werden muss. Platzhalter sind im Code mit `TODO` bzw. `[eckigen Klammern]` markiert.

## Kontaktdaten · `src/data/site.ts`
- [ ] E-Mail-Adresse (`email`)
- [ ] Telefonnummer (`phone` und `phoneHref`)
- [ ] WhatsApp-Nummer (`whatsapp`, Format `41791234567`)
- [ ] Adresse (`street`, `zip`, `city`) und ggf. genauere Koordinaten (`geo`)
- [ ] Exakte Firmenbezeichnung (`legalName`)
- [ ] Social-Profile und Google-Business-Link (`social`), leere Einträge werden nicht ausgegeben

## Rechtliches
- [ ] **Impressum** (`src/pages/impressum.astro`): Handelsregister/UID ergänzen oder Abschnitt entfernen
- [ ] **Datenschutz** (`src/pages/datenschutz.astro`): Hosting, Mailversand und Statistik an die tatsächlich
      genutzten Dienste anpassen, Datum aktualisieren, rechtlich prüfen lassen
- [ ] **AGB** (`src/pages/agb.astro`): Abo-Laufzeit und Kündigungsfrist, Verfall nicht genutzter Änderungen,
      Gerichtsstand ergänzen, rechtlich prüfen lassen

## Referenzen · `src/components/sections/References.astro`
- [ ] Sobald Projekte live sind: Screenshots + echte Angaben eintragen (keine erfundenen Ergebnisse oder Bewertungen)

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
