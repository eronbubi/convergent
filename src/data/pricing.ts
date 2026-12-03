/**
 * Preise und Konditionen. Werden in den Paketen, im ROI-Rechner, in der FAQ,
 * in den AGB und im JSON-LD verwendet – Änderungen also nur hier vornehmen.
 */

export type PackageId = 'basic' | 'standard' | 'pro';

export interface Package {
  id: PackageId;
  name: string;
  price: number; // CHF, "ab"-Preis
  pitch: string;
  pages: string;
  forWhom: string;
  features: string[];
  highlight?: boolean;
}

export const packages: Package[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 750,
    pitch: 'Dein professioneller Auftritt auf einer Seite.',
    pages: 'One-Pager',
    forWhom: 'Für Einzelunternehmen, Vereine und Privatpersonen, die schnell seriös online sein wollen.',
    features: [
      'One-Pager mit allen wichtigen Infos',
      'Individuelles Design, keine Vorlage',
      'Animationen inklusive',
      'Kontaktformular mit Spam-Schutz',
      'Grund-SEO (Titel, Beschreibungen, Sitemap)',
      'Optimiert für Handy, Tablet und Desktop',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 1400,
    pitch: 'Damit dich Kunden in deiner Region finden.',
    pages: '5–8 Seiten',
    forWhom: 'Für KMU und Handwerker, die lokal gefunden werden wollen.',
    features: [
      '5–8 Seiten (z. B. Leistungen, Über uns, Kontakt)',
      'Individuelles Design und Animationen',
      'Kontaktformular mit Spam-Schutz',
      'Grund-SEO plus lokales SEO',
      'Google Business Profil einrichten oder optimieren',
      'Strukturierte Daten (Schema.org) für Google',
    ],
    highlight: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 3000,
    pitch: 'Für mehr Inhalt, mehr Funktionen, mehr Wirkung.',
    pages: '10+ Seiten',
    forWhom: 'Für Firmen mit vielen Leistungen, Standorten oder Sprachen.',
    features: [
      '10+ Seiten',
      'Aufwendigere, individuelle Animationen',
      'Kontaktformular, Grund-SEO und lokales SEO',
      'Möglich: Blog, Buchungstool, Mehrsprachigkeit',
      'Strukturierte Daten (Schema.org)',
      'Persönliche Einführung in die fertige Seite',
    ],
  },
];

export const packageById = (id: PackageId) => packages.find((p) => p.id === id)!;

export type CarePlanId = 'none' | 'care' | 'careplus';

export interface CarePlan {
  id: CarePlanId;
  name: string;
  monthly: number;
  features: string[];
}

export const carePlans: CarePlan[] = [
  {
    id: 'care',
    name: 'Care',
    monthly: 29,
    features: ['Hosting', 'Updates und Sicherheit', 'Regelmässige Backups', '1 kleine Änderung pro Monat'],
  },
  {
    id: 'careplus',
    name: 'Care+',
    monthly: 59,
    features: [
      'Alles aus Care',
      '3 kleine Änderungen pro Monat',
      'SEO-Monitoring',
      'Monatlicher Mini-Report',
    ],
  },
];

export const changePrices = {
  freeChanges: 3,
  freeDays: 14,
  small: 25, // pauschal
  medium: 80, // ab
  hourly: 65, // grössere Änderungen nach Offerte
  responseDays: 3, // Werktage
  paymentDays: 10,
} as const;

/** Formatiert CHF-Beträge in Schweizer Schreibweise: 1'400 */
export const chf = (value: number, decimals = 0) =>
  new Intl.NumberFormat('de-CH', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
