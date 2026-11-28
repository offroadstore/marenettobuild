import { renderDocument } from './seo-document.mjs';
import { SITE_ICON_HEAD } from './site-icons.mjs';
import { seriesStructuredData } from '../src/content/series-public.mjs';
import { SEO_ORIGIN } from './seo-document.mjs';
import { commercialEntries } from '../src/content/commercial-release.mjs';
import { matchesPath } from '../../../lib/editorial-public/index.mjs';
import { publicRevision } from '../../../lib/editorial-public/revision.mjs';
// Only server-side configuration. Browser requests still use the shared /api
// route. Production must name this revision's API service (or internal proxy),
// never a public domain which could still serve the previous deployment.
export function editorialOrigin(env = process.env) {
  const value = env.EDITORIAL_API_ORIGIN ?? (env.NODE_ENV !== 'production' ? 'http://localhost:80' : '');
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
    throw new Error('Invalid server editorial origin');
  }
  return url.origin;
}
let lastDiagnostic = -Infinity;
function unavailable(reason, status) {
  // At most one bounded diagnostic per 30 seconds, regardless of traffic or
  // changing failures. Never include URLs, payloads, headers or raw exceptions.
  if (Date.now() - lastDiagnostic >= 30_000) {
    lastDiagnostic = Date.now();
    console.error('Editorial upstream unavailable', { reason, ...(status ? { status } : {}) });
  }
  const error = new Error('Stato editoriale non verificabile.');
  error.code = 'EDITORIAL_UNAVAILABLE';
  error.reason = reason;
  return error;
}
const verifiedRevisions=new WeakMap();
export async function readActiveEditorial(pagePath) {
  let origin;
  try { origin = editorialOrigin(); }
  catch { throw unavailable('configuration'); }
  let response;
  try {
    const query=typeof pagePath==='string'?'?'+new URLSearchParams({path:pagePath}):'';
    response = await fetch(`${origin}/api/editorial/public${query}`, { signal: AbortSignal.timeout(5000), cache: 'no-store', redirect: 'manual' });
    if (!response.ok) {
      await response.body?.cancel();
      throw unavailable('http_status', response.status);
    }
    let envelope;
    try { envelope = await response.json(); }
    catch (error) {
      if (error.name === 'SyntaxError') throw unavailable('invalid_json');
      throw error;
    }
    const active=envelope?.active;
    if (!/^[a-f0-9]{64}$/.test(envelope?.revision??'') || !Array.isArray(active) || !active.every(e => e && typeof e.path === 'string' && typeof e.locale === 'string'
      && typeof e.revisionId === 'string' && typeof e.kind === 'string' && e.content && typeof e.content === 'object'
      && (!e.aliases || (Array.isArray(e.aliases) && e.aliases.every(alias => typeof alias === 'string'))))) {
      throw unavailable('invalid_snapshot');
    }
    verifiedRevisions.set(active,envelope.revision);
    return active;
  } catch (error) {
    if (error.code === 'EDITORIAL_UNAVAILABLE') throw error;
    throw unavailable(error.name === 'TimeoutError' || error.name === 'AbortError' ? 'timeout' : 'connection');
  }
}
export const editorialUnavailableHTML = `<!doctype html><html lang="it" dir="ltr"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Contenuti temporaneamente non disponibili</title>${SITE_ICON_HEAD}</head><body><main><h1>Contenuti temporaneamente non disponibili</h1><p>Non possiamo verificare quali revisioni sono attive. Riprova tra poco: nessuna copia precedente viene ripubblicata.</p></main></body></html>`;
export function withEditorialSnapshot(html, active) {
  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
  const path = canonical ? new URL(canonical, 'https://www.marenettobuild.com').pathname : '/';
  const snapshot = { revision: verifiedRevisions.get(active)??publicRevision(active), path, detail: active.filter(entry => matchesPath(entry, path)) };
  return html.replace('</head>', `<script type="application/json" id="editorial-active">${JSON.stringify(snapshot).replaceAll('<','\\u003c')}</script></head>`);
}
export function editorialDocument(template, rendered, edition, active, status = 200) {
  const released = commercialEntries(active).find(entry=>key(entry.path)===key(edition?.path??''));
  const selected = released ?? (edition && { ...edition, title: edition.content.seoTitle || edition.content.title, description: edition.content.seoDescription || edition.content.summary, ...rendered.metadata,
    activeSeoTitle: Boolean(edition.revisionId && edition.content.seoTitle?.trim()),
    activeSeoDescription: Boolean(edition.revisionId && edition.content.seoDescription?.trim()), state: 'reviewed' });
  const canonical = edition && new URL(edition.path, 'https://www.marenettobuild.com').href;
  const structuredData = status === 200 && edition?.content?.guide && !released ? seriesStructuredData(edition, SEO_ORIGIN) : status === 200 && rendered.structuredData ? rendered.structuredData : status === 200 && edition?.kind === 'article' ? [{
    '@type':'Article', '@id':`${canonical}#article`, url:canonical, mainEntityOfPage:canonical,
    headline:edition.content.title, inLanguage:edition.content.contentLanguage || edition.locale,
    ...(edition.content.image ? { image:new URL(edition.content.image, canonical).href } : {}),
  }] : [];
  // Remain noindex. Editorial approval is deliberately not release approval;
  // dynamic editions are not automatically added to hreflang or sitemap.
  let document=renderDocument(template, { edition: status === 200 ? selected : undefined, body: rendered.body, status, structuredData });
  if(released) document=document.replace(/(<meta\b[^>]*(?:property="og:image"|name="twitter:image")[^>]*content=")[^"]*"/g,`$1https://www.marenettobuild.com${released.visibleImage}"`);
  return withEditorialSnapshot(document, active);
}
export const key = path => { try { return decodeURIComponent(path).replace(/\/+$/, '') || '/'; } catch { return path; } };
