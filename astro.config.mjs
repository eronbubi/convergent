// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// Produktive Domain. Wird für Canonical-URLs, Open Graph und die Sitemap verwendet.
// Kann über die Umgebungsvariable SITE_URL überschrieben werden (z. B. für Previews).
const SITE = process.env.SITE_URL ?? 'https://webron.ch';

export default defineConfig({
  site: SITE,
  // Alle Seiten werden statisch generiert. Nur die API-Routen (prerender = false)
  // laufen als Vercel Serverless Functions.
  output: 'static',
  adapter: vercel({
    // Der PageSpeed-Check dauert je nach Website 10–40 Sekunden.
    maxDuration: 60,
  }),
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    // Kleine Styles direkt ins HTML, damit kein zusätzlicher Request den ersten Paint blockiert.
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/danke') && !page.includes('/404'),
      i18n: undefined,
    }),
  ],
  // Selbst gehostete Schriften. Nur das Latin-Subset: deckt Deutsch, Französisch und Italienisch
  // inkl. ä, ö, ü, é, à, ç sowie typografische Zeichen (’ – « ») ab. Astro erzeugt automatisch
  // metrisch angepasste Fallback-Schriften, damit beim Laden nichts springt.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Instrument Serif',
      cssVariable: '--font-serif',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/instrument-serif-latin.woff2'],
            weight: '400',
            style: 'normal',
            unicodeRange: [
              'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
            ],
          },
          {
            src: ['./src/assets/fonts/instrument-serif-latin-italic.woff2'],
            weight: '400',
            style: 'italic',
            unicodeRange: [
              'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
            ],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/inter-latin.woff2'],
            weight: '100 900',
            style: 'normal',
            unicodeRange: [
              'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
            ],
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
