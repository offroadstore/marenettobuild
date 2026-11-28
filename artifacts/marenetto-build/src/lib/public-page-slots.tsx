import { useEffect, useState, type ComponentType } from 'react';
const loaders = {
  library: () => import('@/pages/library'),
  network: () => import('@/pages/network'),
  atelier: () => import('@/pages/atelier'),
  professionals: () => import('@/pages/professionals'),
  property: () => import('@/pages/property-management'),
  legal: () => import('@/pages/legal'),
  notices: () => import('@/pages/legal-notice'),
  arabicLibrary: () => import('@/pages/arabic-library'),
  arabicEditorial: () => import('@/pages/arabic-editorial'),
  arabicArchive: () => import('@/pages/arabic-archive'),
  areas: () => import('@/pages/four-areas'),
  series: () => import('@/components/SeriesArticle'),
  historical: () => import('@/pages/historical'),
  notFound: () => import('@/pages/not-found'),
};
type Group = keyof typeof loaders;
type Module<G extends Group> = Awaited<ReturnType<typeof loaders[G]>>;
const modules = new Map<Group, Record<string, ComponentType<any>>>();
const pending = new Map<Group, Promise<void>>();
async function load(group: Group) {
  if (modules.has(group)) return;
  let promise = pending.get(group);
  if (!promise) {
    promise = loaders[group]().then(module => { modules.set(group, module as unknown as Record<string, ComponentType<any>>); });
    pending.set(group, promise);
    promise.catch(() => pending.delete(group));
  }
  await promise;
}
export const preloadServerPages = () => Promise.all((Object.keys(loaders) as Group[]).map(load));
export async function preloadDocumentPages() {
  const groups = [...document.querySelectorAll<HTMLTemplateElement>('template[data-page-module]')].map(element => element.dataset.pageModule as Group);
  await Promise.all([...new Set(groups)].map(group => {
    if (!(group in loaders)) throw Error('Modulo pagina non riconosciuto.');
    return load(group);
  }));
}
function slot<G extends Group, K extends keyof Module<G>>(group: G, name: K): Module<G>[K] {
  function PageSlot(props: any) {
    const [, refresh] = useState(0);
    const [failed, setFailed] = useState(false);
    const Component = modules.get(group)?.[name as string];
    useEffect(() => {
      if (Component) return;
      let alive = true;
      load(group).then(() => { if (alive) refresh(n => n + 1); }).catch(() => { if (alive) setFailed(true); });
      return () => { alive = false; };
    }, [Component]);
    if (!Component && typeof window === 'undefined') throw Error(`SSR page module not preloaded: ${group}`);
    return <><template data-page-module={group} />{Component ? <Component {...props} /> : <div role={failed ? 'alert' : 'status'} aria-busy={!failed}>{failed ? <button onClick={() => window.location.reload()}>Ricarica la pagina / Reload page</button> : '…'}</div>}</>;
  }
  return PageSlot as Module<G>[K];
}
export const ArticleDetailPage = slot('library','ArticleDetailPage');
export const ArticlesPage = slot('library','ArticlesPage');
export const GuidesPage = slot('library','GuidesPage');
export const SearchPage = slot('library','SearchPage');
export const ActiveArticleListing = slot('library','ActiveArticleListing');
export const NetworkPage = slot('network','NetworkPage');
export const NetworkServicesBlock = slot('network','NetworkServicesBlock');
export const AtelierPage = slot('atelier','AtelierPage');
export const AtelierLink = slot('atelier','AtelierLink');
export const ProfessionalsPage = slot('professionals','ProfessionalsPage');
export const ProfessionalDownloadsPage = slot('professionals','ProfessionalDownloadsPage');
export const PropertyManagementPage = slot('property','PropertyManagementPage');
export const PropertyManagementLink = slot('property','PropertyManagementLink');
export const LegalContents = slot('legal','LegalContents');
export const LegalNoticePage = slot('notices','LegalNoticePage');
export const ArabicLibraryPage = slot('arabicLibrary','ArabicLibraryPage');
export const ArabicEditorialPage = slot('arabicEditorial','ArabicEditorialPage');
export const ArabicArchivePage = slot('arabicArchive','ArabicArchivePage');
export const FourAreaPillar = slot('areas','FourAreaPillar');
export const FourAreasHome = slot('areas','FourAreasHome');
export const ProjectsPage = slot('areas','ProjectsPage');
export const AreaBreadcrumb = slot('areas','AreaBreadcrumb');
export const AreaPillarLink = slot('areas','AreaPillarLink');
export const SeriesArticle = slot('series','SeriesArticle');
export const HistoricalContents = slot('historical','HistoricalContents');
export const NotFound = slot('notFound','default');
