/**
 * Zentrale Firmendaten. Alles, was hier mit TODO markiert ist, vor dem Livegang ausfüllen
 * (siehe CHECKLISTE.md). Diese Werte werden in Header, Footer, Kontakt, Impressum und im
 * strukturierten Daten-Markup (JSON-LD) verwendet.
 */
export const site = {
  name: 'Webron',
  legalName: 'Webron, Eron Girgin', // TODO: exakte Firmenbezeichnung (z. B. Einzelfirma laut Handelsregister)
  founder: 'Eron Girgin',
  tagline: 'Websites, die gefunden werden.',
  description:
    'Webron baut schnelle, SEO-optimierte Websites für KMU, Handwerker und Privatpersonen im Thurgau und in der ganzen Schweiz. Fixpreise ab 750 CHF, Zahlung erst nach Abnahme.',
  // TODO: echte Kontaktdaten eintragen
  email: 'hallo@webron.ch',
  phone: '+41 00 000 00 00', // Anzeigeformat
  phoneHref: '+41000000000', // für tel:-Links, ohne Leerzeichen
  whatsapp: '41763465255', // 076 346 52 55 – internationale Nummer ohne + und ohne Leerzeichen
  address: {
    street: 'Musterstrasse 1', // TODO
    zip: '8500', // TODO
    city: 'Frauenfeld', // TODO
    region: 'Thurgau',
    regionCode: 'TG',
    country: 'CH',
  },
  // Grobe Koordinaten des Kantons Thurgau (für LocalBusiness). Bei Bedarf genauer setzen.
  geo: { lat: 47.5536, lng: 8.8987 },
  areaServed: ['Thurgau', 'Ostschweiz', 'Schweiz'],
  social: {
    // TODO: Profile ergänzen oder leer lassen. Leere Einträge werden nicht ausgegeben.
    linkedin: '',
    instagram: '',
    googleBusiness: '',
  },
  locale: 'de_CH',
  lang: 'de-CH',
  ogImage: '/og/webron-og.png',
} as const;

export const whatsappLink = (text = 'Hallo Eron, ich interessiere mich für eine Website.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const mainNav = [
  { href: '/#nutzen', label: 'Nutzen' },
  { href: '/#leistungen', label: 'Leistungen' },
  { href: '/#pakete', label: 'Pakete' },
  { href: '/#rechner', label: 'Rechner' },
  { href: '/#website-check', label: 'Website-Check' },
  { href: '/#faq', label: 'FAQ' },
] as const;
