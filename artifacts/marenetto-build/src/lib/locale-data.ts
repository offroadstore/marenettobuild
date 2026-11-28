type Binding = {path:string[];value:(...args:any[])=>unknown};
type Slot = { values: Record<string, unknown>; urls: Record<string,string>; loaded: Set<string>; pending: Map<string,Promise<void>>; functions:Binding[] };
const slots: Slot[] = [];
function resolvedLocales(slot:Slot,locale:string):string[] {
  if(slot.urls[locale])return [locale];
  // Legacy review editions use English form copy and Italian legal fallbacks.
  // Both must be complete; their metadata is deliberately not renderable copy.
  const fallbacks=['it','en'].filter(key=>slot.urls[key]);
  if(fallbacks.length)return fallbacks;
  const first=Object.keys(slot.urls)[0];
  if(!first)throw Error('Dati della lingua senza fallback disponibile.');
  return [first];
}
function restoreFunctions(slot:Slot,locale?:string) {
  for(const binding of slot.functions) {
    if(locale&&binding.path[0]!==locale) continue;
    let parent:any=slot.values;
    for(const key of binding.path.slice(0,-1)) parent=parent?.[key];
    if(!parent||typeof parent!=='object') throw Error('Struttura dei dati della lingua non valida.');
    parent[binding.path.at(-1)!]=binding.value;
  }
}
async function read(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw Error(`Dati della lingua non disponibili (${response.status}).`);
  return response.json();
}
async function loadOne(slot: Slot,locale: string) {
  if (slot.loaded.has(locale)) return;
  let promise = slot.pending.get(locale);
  if (!promise) {
    promise = read(slot.urls[locale]).then(value => { slot.values[locale]=value; restoreFunctions(slot,locale); slot.loaded.add(locale); });
    slot.pending.set(locale,promise);
    promise.catch(()=>slot.pending.delete(locale));
  }
  await promise;
}
const load=(slot:Slot,locale:string)=>Promise.all(resolvedLocales(slot,locale).map(key=>loadOne(slot,key)));
export async function localeDataSlot(_id: string, metadataURL: string, urls: Record<string,string>,functions:Binding[]=[]): Promise<any> {
  const slot: Slot = {values:await read(metadataURL),urls,loaded:new Set(),pending:new Map(),functions};
  restoreFunctions(slot);
  slots.push(slot);
  const locale = document.documentElement.dataset.editionLocale ?? window.location.pathname.match(/^\/(?:__localization-review\/)?([a-z]{2})(?:-site)?(?:\/|$)/)?.[1] ?? 'it';
  await load(slot,locale);
  return slot.values;
}
export const localeDataReady = (locale: string) => slots.every(slot=>resolvedLocales(slot,locale).every(key=>slot.loaded.has(key)));
export const loadLocaleData = (locale: string) => Promise.all(slots.map(slot=>load(slot,locale)));
