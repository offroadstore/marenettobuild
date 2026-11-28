import { createRoot, hydrateRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';
import { loadLocaleCatalog, setTranslationReviewMode } from './localization/runtime';
import { loadHistorical } from './content/historical';
import { bootstrapEditorial } from './lib/editorial-runtime';
import { loadNetworkForPath } from './content/network';
import { preloadDocumentPages } from './lib/public-page-slots';
import { loadPageData } from './lib/page-data';

// Route chunks share exports with the entry. Await them inside a function,
// not at module top level, so Rollup's shared-entry imports cannot deadlock.
async function start() {
const root = document.getElementById('root')!;
setTranslationReviewMode(window.location.pathname.startsWith('/__localization-review/'));
const locale = document.documentElement.dataset.editionLocale ?? window.location.pathname.match(/^\/(?:__localization-review\/)?([a-z]{2})(?:-site)?(?:\/|$)/)?.[1] ?? 'it';
// The first client render must use the exact same catalog as the server.
const [, , editorial] = await Promise.all([loadLocaleCatalog(locale), loadHistorical(locale), bootstrapEditorial(), loadNetworkForPath(window.location.pathname), preloadDocumentPages()]);
await loadPageData(window.location.pathname,editorial.active);
const options = {
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  onCaughtError: (error: unknown, errorInfo: { componentStack?: string | null }) => {
    console.error(error, errorInfo.componentStack);
  },
};
const app = <ErrorBoundary><App editorialActive={editorial.active} /></ErrorBoundary>;
if (root.hasChildNodes() && editorial.hydrate) hydrateRoot(root, app, options);
else createRoot(root, options).render(app);
}
void start().catch(error => {
  console.error('Avvio della pagina non riuscito',error);
  document.querySelectorAll('link[rel="canonical"],link[rel="alternate"][hreflang],script[type="application/ld+json"]').forEach(node=>node.remove());
  const robots=document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if(robots) robots.content='noindex, nofollow';
  const message=document.createElement('main');
  message.setAttribute('role','alert');
  message.textContent='Contenuti temporaneamente non disponibili. Ricarica la pagina per riprovare.';
  document.getElementById('root')?.replaceChildren(message);
});
