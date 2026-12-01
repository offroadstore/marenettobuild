import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { withCampaignParams } from '@/lib/campaign';
import { usePageMeta } from '@/lib/meta';
import {
  SERVICE_LANDING_AREA, SERVICE_LANDING_UI, serviceLandingCopy, serviceLandingPath,
  type ServiceLandingId, type ServiceLandingLocale, type ServiceLandingPage as LandingPage,
} from '@/content/service-landings';
import { areaCopy, areaPath, isAreaLocale, type AreaId } from '@/content/four-areas';
import { NETWORK_PUBLIC_PAGES } from '@/content/network';
import { SERVED_PLACES, placePath, zonesPath } from '@/content/phase3';
import { equivalentEditions, getEdition } from '@/localization/edition-inventory';
import '@/styles/four-areas.css';

type RelatedLink = { href: string; label: string };

const GUIDES: Record<ServiceLandingId, string[]> = {
  'service-microcement': ['ristrutturare-senza-demolire-la-guida-completa-al-microcemento-microverlay-isoplam'],
  'service-roofs': ['ricerca-infiltrazioni-d-acqua-e-umidita-come-intervenire-senza-demolizioni', 'cappotto-termico-vs-intonaco-termico-cefalu'],
};
const AREAS: Record<ServiceLandingId, AreaId> = SERVICE_LANDING_AREA;
const OTHER: Record<ServiceLandingId, ServiceLandingId> = { 'service-microcement': 'service-roofs', 'service-roofs': 'service-microcement' };

/** Collegamenti interni: area di servizio, guide pubblicate, rete, altra pagina servizio. */
export function serviceLandingRelated(locale: ServiceLandingLocale, id: ServiceLandingId): RelatedLink[] {
  const links: RelatedLink[] = [];
  const area = AREAS[id];
  if (isAreaLocale(locale)) links.push({ href: areaPath(locale, area), label: areaCopy(locale).areas[area].h1 });
  for (const guide of GUIDES[id]) {
    const edition = equivalentEditions(guide).find(e => e.locale === locale);
    if (edition) links.push({ href: edition.path, label: edition.visibleTitle ?? edition.title.split(' | ')[0] });
  }
  if (id === 'service-roofs') {
    const network = NETWORK_PUBLIC_PAGES.find(page => page.locale === locale && page.id === 'roofs');
    if (network) links.push({ href: network.path, label: network.title.split(' | ')[0] });
  }
  const other = OTHER[id];
  links.push({ href: serviceLandingPath(locale, other)!, label: serviceLandingCopy(locale, other).h1 });
  return links;
}

export function ServiceLandingView({ page }: { page: LandingPage }) {
  const { locale, id } = page;
  const c = serviceLandingCopy(locale, id);
  const ui = SERVICE_LANDING_UI[locale];
  const services = getEdition(locale, 'services')?.path;
  const request = getEdition(locale, 'request')?.path;
  const related = serviceLandingRelated(locale, id);
  usePageMeta({ title: page.title, description: page.description, path: page.path });
  return <main className="fa" lang={locale} data-testid={`page-${id}`}>
    <section className="fa-hero">
      <div className="fa-wrap fa-narrow">
        <nav aria-label={ui.breadcrumbLabel} className="fa-crumbs">
          <Link href={withCampaignParams(locale === 'it' ? '/' : `/${locale}/`)}>{ui.home}</Link><span aria-hidden="true">/</span>
          {services && <><Link href={withCampaignParams(services)}>{ui.services}</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page">{c.nav}</span>
        </nav>
        <p className="fa-kicker">{c.kicker}</p>
        <h1 className="fa-h1" data-testid="text-service-landing-title">{c.h1}</h1>
        <p className="fa-lede">{c.lead}</p>
        <p className="fa-scope">{c.scope}</p>
      </div>
    </section>

    {c.sections.map((section, i) => <section key={section.heading} className={`fa-section${i % 2 ? ' fa-section--tint' : ''}`}>
      <div className="fa-wrap fa-narrow">
        <h2 className="fa-h2">{section.heading}</h2>
        {section.paragraphs.map(p => <p key={p} className="fa-lede">{p}</p>)}
        {section.bullets && <ul className="home-seo-why">{section.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
      </div>
    </section>)}

    <section className="fa-section" aria-labelledby="sl-process">
      <div className="fa-wrap">
        <h2 id="sl-process" className="fa-h2">{c.processHeading}</h2>
        <ol className="fa-steps">{c.process.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <div className="fa-price"><h3>{c.priceHeading}</h3><p>{c.price}</p></div>
      </div>
    </section>

    <section className="fa-section fa-section--tint" aria-labelledby="sl-faq">
      <div className="fa-wrap fa-faq">
        <h2 id="sl-faq" className="fa-h2">{c.faqHeading}</h2>
        <dl>{c.faq.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
      </div>
    </section>

    <section className="fa-section" aria-labelledby="sl-zones">
      <div className="fa-wrap">
        <h2 id="sl-zones" className="fa-h2">{c.zonesHeading}</h2>
        <p className="fa-lede">{c.zonesText}</p>
        <ul className="home-seo-zones">
          {SERVED_PLACES.map(p => <li key={p.slug}><Link href={withCampaignParams(placePath(locale, p.slug))}>{p.name}</Link></li>)}
        </ul>
        <Link href={withCampaignParams(zonesPath(locale))} className="fa-link">{ui.allZones}<ArrowRight size={14} aria-hidden="true" /></Link>
      </div>
    </section>

    <section className="fa-section fa-section--tint" aria-labelledby="sl-related">
      <div className="fa-wrap fa-narrow">
        <h2 id="sl-related" className="fa-h2">{c.relatedHeading}</h2>
        <ul className="fa-place-links">
          {related.map(link => <li key={link.href}><Link href={withCampaignParams(link.href)} className="fa-link" data-testid="link-service-landing-related">{link.label}<ArrowRight size={14} aria-hidden="true" /></Link></li>)}
        </ul>
      </div>
    </section>

    <section className="fa-cta" aria-labelledby="sl-cta">
      <div className="fa-wrap fa-cta__inner">
        <div><h2 id="sl-cta" className="fa-h2">{c.ctaHeading}</h2><p>{c.ctaText}</p></div>
        {request && <Link href={withCampaignParams(request)} className="mbh-btn mbh-btn--board" data-testid="service-landing-request">{c.cta}<ArrowRight size={15} aria-hidden="true" /></Link>}
      </div>
    </section>
  </main>;
}

export default ServiceLandingView;
