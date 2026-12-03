/**
 * Schema.org JSON-LD Bausteine (Organization, LocalBusiness, WebSite, Service, FAQPage, Breadcrumbs).
 */
import { site } from '../data/site';
import { packages, carePlans } from '../data/pricing';
import type { FaqItem } from '../data/faq';

export const abs = (path: string, base: URL | string) => new URL(path, base).toString();

const stripHtml = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const sameAs = () => Object.values(site.social).filter(Boolean);

export function organizationGraph(base: URL | string) {
  const orgId = abs('/#organization', base);
  const businessId = abs('/#localbusiness', base);
  return [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: site.name,
      legalName: site.legalName,
      url: abs('/', base),
      logo: abs('/favicon.svg', base),
      email: site.email,
      founder: { '@type': 'Person', name: site.founder },
      sameAs: sameAs(),
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': businessId,
      name: site.name,
      description: site.description,
      url: abs('/', base),
      image: abs(site.ogImage, base),
      logo: abs('/favicon.svg', base),
      email: site.email,
      telephone: site.phoneHref,
      priceRange: 'CHF 750 – 3000+',
      currenciesAccepted: 'CHF',
      paymentAccepted: 'Rechnung',
      founder: { '@type': 'Person', name: site.founder },
      parentOrganization: { '@id': orgId },
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        postalCode: site.address.zip,
        addressLocality: site.address.city,
        addressRegion: site.address.regionCode,
        addressCountry: site.address.country,
      },
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      areaServed: site.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
      knowsLanguage: ['de-CH', 'de'],
      sameAs: sameAs(),
    },
    {
      '@type': 'WebSite',
      '@id': abs('/#website', base),
      url: abs('/', base),
      name: site.name,
      inLanguage: site.lang,
      publisher: { '@id': orgId },
    },
  ];
}

export function servicesGraph(base: URL | string) {
  const provider = { '@id': abs('/#localbusiness', base) };
  const areaServed = site.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name }));
  return [
    {
      '@type': 'Service',
      '@id': abs('/#service-webdesign', base),
      name: 'Webdesign und Website erstellen lassen',
      serviceType: 'Webdesign',
      description:
        'Individuelle, schnelle Websites für KMU, Handwerker und Privatpersonen. Mit Animationen, Kontaktformular und Grund-SEO.',
      provider,
      areaServed,
      offers: packages.map((p) => ({
        '@type': 'Offer',
        name: `Paket ${p.name} (${p.pages})`,
        description: p.pitch,
        priceCurrency: 'CHF',
        price: p.price,
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: p.price,
          priceCurrency: 'CHF',
          valueAddedTaxIncluded: false,
        },
        url: abs('/#pakete', base),
      })),
    },
    {
      '@type': 'Service',
      '@id': abs('/#service-seo', base),
      name: 'Lokales SEO für KMU',
      serviceType: 'Suchmaschinenoptimierung',
      description:
        'Lokale Suchmaschinenoptimierung mit Google Business Profil, strukturierten Daten (Schema.org) und technischem SEO.',
      provider,
      areaServed,
      url: abs('/seo-fuer-kmu/', base),
    },
    {
      '@type': 'Service',
      '@id': abs('/#service-care', base),
      name: 'Hosting und Wartung',
      serviceType: 'Website-Wartung',
      description: 'Hosting, Updates, Backups und kleine Änderungen im Monatsabo.',
      provider,
      areaServed,
      offers: carePlans.map((c) => ({
        '@type': 'Offer',
        name: `Abo ${c.name}`,
        description: c.features.join(', '),
        priceCurrency: 'CHF',
        price: c.monthly,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: c.monthly,
          priceCurrency: 'CHF',
          unitText: 'Monat',
          valueAddedTaxIncluded: false,
        },
      })),
    },
  ];
}

export function faqGraph(items: FaqItem[], base: URL | string) {
  return {
    '@type': 'FAQPage',
    '@id': abs('/#faq', base),
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(item.answer) },
    })),
  };
}

export function breadcrumbGraph(items: { name: string; path: string }[], base: URL | string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path, base),
    })),
  };
}

export const graph = (...nodes: unknown[]) => ({
  '@context': 'https://schema.org',
  '@graph': nodes.flat(),
});
