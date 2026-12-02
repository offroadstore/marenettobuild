// Roadbook SEO punti 8-11: pagine servizio dedicate (microcemento; tetti e coperture;
// impermeabilizzazioni e terrazzi; piscine in muratura)
// in italiano e inglese. Solo fatti già presenti sul sito o di conoscenza tecnica
// generale: nessun prezzo, anno, lavoro, marchio o recensione inventati.
import { SERVICE_LANDING_COPY } from './copy';

export const SERVICE_LANDING_IDS = ['service-microcement', 'service-roofs', 'service-waterproofing', 'service-pools', 'guide-renovation-costs'] as const;
export type ServiceLandingId = typeof SERVICE_LANDING_IDS[number];
export const SERVICE_LANDING_LOCALES = ['it', 'en'] as const;
export type ServiceLandingLocale = typeof SERVICE_LANDING_LOCALES[number];

export type ServiceLandingSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type ServiceLandingCopy = {
  slug: string;
  /** Titolo per i motori di ricerca, già con il marchio (50-62 caratteri). */
  title: string;
  /** Descrizione per i motori di ricerca (140-160 caratteri). */
  description: string;
  nav: string;
  kicker: string;
  h1: string;
  lead: string;
  scope: string;
  serviceType: string[];
  sections: ServiceLandingSection[];
  processHeading: string;
  process: [string, string][];
  priceHeading: string;
  price: string;
  faqHeading: string;
  faq: [string, string][];
  relatedHeading: string;
  zonesHeading: string;
  zonesText: string;
  ctaHeading: string;
  ctaText: string;
  cta: string;
  /** Pagine guida (punto 13): Article al posto di Service, data di aggiornamento e fonti citate. */
  schema?: 'Service' | 'Article';
  updated?: string;
  updatedLabel?: string;
  sourcesHeading?: string;
  sources?: { label: string; url: string; note: string }[];
};
export type ServiceLandingUi = { home: string; services: string; breadcrumbLabel: string; allZones: string };

export const SERVICE_LANDING_UI: Record<ServiceLandingLocale, ServiceLandingUi> = {
  it: { home: 'Home', services: 'Servizi', breadcrumbLabel: 'Percorso', allZones: 'Tutte le zone servite' },
  en: { home: 'Home', services: 'Services', breadcrumbLabel: 'Breadcrumb', allZones: 'All the areas we serve' },
};

/** Area di servizio (four-areas) a cui ogni pagina appartiene, per i collegamenti interni. */
export const SERVICE_LANDING_AREA: Record<ServiceLandingId, 'surfaces' | 'villas' | 'outdoors'> = {
  'service-microcement': 'surfaces', 'service-roofs': 'villas', 'service-waterproofing': 'outdoors', 'service-pools': 'outdoors',
  'guide-renovation-costs': 'villas',
};

export function isServiceLandingLocale(locale: string): locale is ServiceLandingLocale {
  return (SERVICE_LANDING_LOCALES as readonly string[]).includes(locale);
}

export function serviceLandingCopy(locale: ServiceLandingLocale, id: ServiceLandingId): ServiceLandingCopy {
  return SERVICE_LANDING_COPY[locale][id];
}

export function serviceLandingPath(locale: string, id: ServiceLandingId) {
  if (!isServiceLandingLocale(locale)) return undefined;
  return `${locale === 'it' ? '' : `/${locale}`}/${serviceLandingCopy(locale, id).slug}`;
}

export type ServiceLandingPage = {
  id: ServiceLandingId; locale: ServiceLandingLocale; path: string; title: string; description: string;
};

export const SERVICE_LANDING_PAGES: ServiceLandingPage[] = SERVICE_LANDING_LOCALES.flatMap(locale =>
  SERVICE_LANDING_IDS.map(id => {
    const c = serviceLandingCopy(locale, id);
    return { id, locale, path: serviceLandingPath(locale, id)!, title: c.title, description: c.description };
  }));

export function serviceLandingByPath(path: string) {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return SERVICE_LANDING_PAGES.find(page => page.path === clean);
}
