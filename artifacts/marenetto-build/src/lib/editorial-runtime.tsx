import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { EditorialActive, EditorialPublicSnapshot } from '@workspace/api-client-react';
import { getPublicEditorial } from '@workspace/api-client-react';
import { useLocation } from 'wouter';
import { loadPageData } from './page-data';

type EditorialStatus = 'loading' | 'verified' | 'unavailable';
const EditorialContext = createContext<{ active: EditorialActive[]; status: EditorialStatus }>({ active: [], status: 'loading' });
export function verifiedSnapshot(data: EditorialPublicSnapshot): EditorialPublicSnapshot {
  if (!data || !/^[a-f0-9]{64}$/.test(data.revision) || !Array.isArray(data.active) || !data.active.every(entry =>
    entry && typeof entry.identity === 'string' && typeof entry.path === 'string' &&
    typeof entry.locale === 'string' && typeof entry.revisionId === 'string' &&
    ['article', 'page'].includes(entry.kind) && entry.content && typeof entry.content === 'object' &&
    ['title', 'summary', 'body', 'contentLanguage'].every(key => typeof entry.content[key as keyof typeof entry.content] === 'string') &&
    Array.isArray(entry.content.sources) && Array.isArray(entry.content.tags) &&
    (!entry.aliases || (Array.isArray(entry.aliases) && entry.aliases.every(alias => typeof alias === 'string'))))) {
    throw new Error('Risposta editoriale non valida.');
  }
  return data;
}
function readSnapshot(): unknown {
  if (typeof document === 'undefined') return undefined;
  try { return JSON.parse(document.getElementById('editorial-active')?.textContent ?? 'null'); }
  catch { return undefined; }
}
export async function bootstrapEditorial(): Promise<{ active?: EditorialActive[]; hydrate: boolean }> {
  const supplied = readSnapshot() as { revision?: string; path?: string; detail?: EditorialActive[] } | undefined;
  if (!supplied?.revision || !Array.isArray(supplied.detail)) return { hydrate: false };
  try {
    const index = verifiedSnapshot(await getPublicEditorial({ revision: supplied.revision }, { signal: AbortSignal.timeout(8000), cache: 'no-store' }));
    if (index.revision !== supplied.revision) throw new Error('La revisione editoriale è cambiata.');
    const details = new Map(supplied.detail.map(entry => [`${entry.identity}:${entry.locale}`, entry]));
    return { active: index.active.map(entry => details.get(`${entry.identity}:${entry.locale}`) ?? entry), hydrate: true };
  } catch {
    // A changed revision or failed verification must not hydrate an obsolete
    // permission to publish. A new coherent read may recover, never the old DOM.
    try { return { active: verifiedSnapshot(await getPublicEditorial({ path: window.location.pathname }, { signal: AbortSignal.timeout(8000), cache: 'no-store' })).active, hydrate: false }; }
    catch { return { hydrate: false }; }
  }
}
export function EditorialRuntime({ initial, children }: { initial?: EditorialActive[]; children: ReactNode }) {
  const [pathname] = useLocation();
  const [snapshot, setSnapshot] = useState<{ active: EditorialActive[]; status: EditorialStatus; path: string }>(() => {
    const supplied = initial ?? readSnapshot();
    return Array.isArray(supplied) ? { active: supplied, status: 'verified', path: pathname } : { active: [], status: 'loading', path: pathname };
  });
  useEffect(() => {
    let alive = true;
    let request = 0;
    const refresh = () => { const current = ++request; void getPublicEditorial({ path: pathname }, { signal: AbortSignal.timeout(8000), cache: 'no-store' }).then(async data => {
      verifiedSnapshot(data);
      await loadPageData(pathname,data.active);
      if (alive && current === request) setSnapshot({ active: data.active, status: 'verified', path: pathname });
    }).catch(() => {
      // A failed read is not an empty, verified catalog. In particular a cold
      // private shell must not expose static articles through client navigation.
      if (alive && current === request) setSnapshot({ active: [], status: 'unavailable', path: pathname });
    }); };
    if (snapshot.path !== pathname || snapshot.status !== 'verified') refresh();
    window.addEventListener('focus', refresh);
    const timer = window.setInterval(refresh, 30000);
    return () => { alive = false; clearInterval(timer); window.removeEventListener('focus', refresh); };
  }, [pathname]);
  const value = snapshot.path === pathname ? snapshot : { active: [], status: 'loading' as const };
  return <EditorialContext.Provider value={value}>{children}</EditorialContext.Provider>;
}
export const useActiveEditorial = () => useContext(EditorialContext).active;
export const useEditorialStatus = () => useContext(EditorialContext).status;
export const editorialPathKey = (path: string) => { try { return decodeURIComponent(path).replace(/\/+$/, '') || '/'; } catch { return path; } };
