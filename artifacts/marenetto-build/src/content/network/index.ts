import type { NetworkCopy, NetworkId } from './types';
import type { NetworkPageRecord, NetworkImage } from './source';
export { NETWORK_IDS } from './types';
export type { NetworkCopy, NetworkId } from './types';
export type { NetworkPageRecord, NetworkImage } from './source';

// Verification and its complete manuscripts remain on the server. This client
// index is derived by the normal build, never an authoring/approval command.
type Source = typeof import('./source');
type Metadata = {
  pages: NetworkPageRecord[]; publicPages: NetworkPageRecord[];
  copy: Record<string, NetworkCopy>; images: NetworkImage[];
  reviews: Source['networkReviews']; related: Record<NetworkId, NetworkId[]>;
};
let source: Source | undefined;
const metadata: Metadata = await (async () => {
  const response = await fetch(new URL('../../../../../generated-artifacts/editorial/network-runtime.json', import.meta.url));
  if (!response.ok) throw Error('Indice pubblico della rete non disponibile.');
  return response.json();
})();
export const NETWORK_COPY = metadata.copy;
export const NETWORK_LOCALES = Object.keys(NETWORK_COPY);
export const NETWORK_PAGES = metadata.pages;
export const NETWORK_PUBLIC_PAGES = metadata.publicPages;
export let networkReviews = metadata.reviews;
export let networkImageInventory = metadata.images;
export const networkCopy = (locale: string): NetworkCopy => {
  const copy = source?.networkCopy(locale) ?? NETWORK_COPY[locale];
  if (!copy) throw Error(`Missing network locale: ${locale}`);
  return copy;
};
export const networkPageByPath = (path: string) => NETWORK_PAGES.find(page => page.path === path.replace(/\/+$/, ''));
export const networkPath = (locale: string, id: NetworkId = 'network') => {
  const page = NETWORK_PAGES.find(page => page.locale === locale && page.id === id);
  if (!page) throw Error(`Missing network path: ${locale}:${id}`);
  return page.path;
};
export const networkPreviewPath = (locale: string, id: NetworkId = 'network') => `/__network-review/${locale}/${id}`;
export const networkPreviewPage = (path: string) => {
  const match = path.match(/^\/__network-review\/([a-z]{2})\/([a-z]+)\/?$/);
  return match ? NETWORK_PAGES.find(page => page.locale === match[1] && page.id === match[2]) : undefined;
};
export const networkPublic = (page: NetworkPageRecord) => source ? source.networkPublic(page) : NETWORK_PUBLIC_PAGES.some(publicPage => publicPage.path === page.path);
export const networkImages = (id: NetworkId) => source ? source.networkImages(id) : networkImageInventory.filter(image => image.id === id).sort((a, b) => a.n - b.n);
export const networkRelated = (id: NetworkId) => source ? source.networkRelated(id) : metadata!.related[id];
export const networkRevisionPayload = (page: NetworkPageRecord) => {
  if (!source) throw Error('Le prove complete della revisione richiedono il caricamento dell’area editoriale.');
  return source.networkRevisionPayload(page);
};
let fullLoading: Promise<void> | undefined;
export function loadNetworkSource() {
  return fullLoading ??= import('./source').then(module => { source = module; Object.assign(NETWORK_COPY, module.NETWORK_COPY); networkReviews = module.networkReviews; networkImageInventory = module.networkImageInventory; });
}
const loaded = new Set<string>();
const loading = new Map<string, Promise<void>>();
const loaders = import.meta.glob<{ default: NetworkCopy }>(['./it.ts','./en.ts','./de.ts','./nl.ts','./fr.ts','./es.ts','./pt.ts','./pl.ts','./ru.ts','./sv.ts','./no.ts','./da.ts','./ar.ts']);
export async function loadNetworkForPath(path: string) {
  if (source) return;
  const preview = networkPreviewPage(path), page = preview ?? networkPageByPath(path);
  if (!page || (!preview && !networkPublic(page)) || loaded.has(page.locale)) return;
  let promise = loading.get(page.locale);
  if (!promise) {
    promise = loaders[`./${page.locale}.ts`]().then(module => { NETWORK_COPY[page.locale] = module.default; loaded.add(page.locale); });
    loading.set(page.locale, promise);
    promise.catch(() => loading.delete(page.locale));
  }
  await promise;
}
export const networkReadyForPath = (path: string) => {
  const preview = networkPreviewPage(path), page = preview ?? networkPageByPath(path);
  return !!source || !page || (!preview && !networkPublic(page)) || loaded.has(page.locale);
};
