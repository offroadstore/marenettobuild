import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { HOME_SEO_COPY, type HomeServiceLink } from '@/content/home-seo-copy';
import { areaPath, isAreaLocale } from '@/content/four-areas';
import { SERVED_PLACES, placePath, zonesPath } from '@/content/phase3';
import { getEdition } from '@/localization/edition-inventory';
import { withCampaignParams } from '@/lib/campaign';
import '@/styles/four-areas.css';

function serviceHref(locale: string, link: HomeServiceLink) {
  if (link.kind === 'area') return isAreaLocale(locale) ? areaPath(locale, link.area) : undefined;
  return getEdition(locale, link.id)?.path;
}

/** Roadbook SEO punti 6 e 7: testo della home con servizi, zone, metodo e collegamenti interni. */
export function HomeSeoSections({ locale }: { locale: string }) {
  const c = HOME_SEO_COPY[locale];
  if (!c) return null;
  const process = getEdition(locale, 'process')?.path;
  const request = getEdition(locale, 'request')?.path;
  return <div className="fa" lang={locale} data-testid="section-home-seo">
    <section className="fa-section" aria-labelledby="home-intro-h">
      <div className="fa-wrap fa-narrow">
        <h2 id="home-intro-h" className="fa-h2">{c.introHeading}</h2>
        {c.intro.map(p => <p key={p} className="fa-lede">{p}</p>)}
      </div>
    </section>
    <section className="fa-section fa-section--tint" aria-labelledby="home-services-h">
      <div className="fa-wrap">
        <h2 id="home-services-h" className="fa-h2">{c.servicesHeading}</h2>
        <ul className="fa-offer">
          {c.services.map((s, i) => { const href = serviceHref(locale, s.link); return <li key={s.title}>
            <span className="fa-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{s.title}</h3><p>{s.text}</p>
              {href && <Link href={withCampaignParams(href)} className="fa-link" data-testid="link-home-service">{c.readMore}<ArrowRight size={14} aria-hidden="true" /></Link>}
            </div>
          </li>; })}
        </ul>
      </div>
    </section>
    <section className="fa-section" aria-labelledby="home-zones-h">
      <div className="fa-wrap">
        <h2 id="home-zones-h" className="fa-h2">{c.zonesHeading}</h2>
        <p className="fa-lede">{c.zonesText}</p>
        <ul className="home-seo-zones">
          {SERVED_PLACES.map(p => <li key={p.slug}><Link href={withCampaignParams(placePath(locale, p.slug))} data-testid={`link-home-zone-${p.slug}`}>{p.name}</Link></li>)}
        </ul>
        <Link href={withCampaignParams(zonesPath(locale))} className="fa-link">{c.zonesCta}<ArrowRight size={14} aria-hidden="true" /></Link>
      </div>
    </section>
    <section className="fa-section fa-section--tint" aria-labelledby="home-method-h">
      <div className="fa-wrap">
        <h2 id="home-method-h" className="fa-h2">{c.methodHeading}</h2>
        <ol className="fa-steps">{c.method.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        {process && <Link href={withCampaignParams(process)} className="fa-link">{c.methodCta}<ArrowRight size={14} aria-hidden="true" /></Link>}
      </div>
    </section>
    <section className="fa-section" aria-labelledby="home-why-h">
      <div className="fa-wrap fa-narrow">
        <h2 id="home-why-h" className="fa-h2">{c.whyHeading}</h2>
        <ul className="home-seo-why">{c.why.map(w => <li key={w}>{w}</li>)}</ul>
        <p>{c.contactLine}</p>
        {request && <Link href={withCampaignParams(request)} className="mbh-btn mbh-btn--board" data-testid="home-seo-request">{c.requestCta}<ArrowRight size={15} aria-hidden="true" /></Link>}
      </div>
    </section>
  </div>;
}
