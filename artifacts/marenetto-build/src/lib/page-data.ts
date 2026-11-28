import type { EditorialActive } from '@workspace/api-client-react';

type Presentation = {body?:string;faq?:unknown[];[key:string]:unknown};
type RecordData = {identity:string;locale:string;hash:string;path:string;cmsPath?:string;presentation?:Presentation};
const details: {record:RecordData;url:string;loaded:boolean;pending?:Promise<void>}[]=[];
const key=(path:string)=>{try{return decodeURIComponent(path).replace(/\/+$/,'')||'/';}catch{return path;}};

// The approval index remains global; its few historical presentation bodies
// are fetched only for the verified current edition, never for sibling cards.
export function registerPageData(data:{records:RecordData[]},items:{index:number;url:string}[]) {
  for(const item of items)details.push({record:data.records[item.index],url:item.url,loaded:false});
}
export async function loadPageData(path:string,active:EditorialActive[]|undefined) {
  if(!active)return;
  const current=active.find(entry=>entry.revisionId!=='withdrawn'&&
    [entry.path,...(entry.aliases??[])].some(value=>key(value)===key(path)));
  if(!current)return;
  await Promise.all(details.filter(item=>item.record.identity===current.identity&&item.record.locale===current.locale&&
    item.record.hash===current.revisionHash).map(item=>{
    if(item.loaded)return;
    if(!item.pending)item.pending=(async()=>{
      const response=await fetch(item.url,{signal:AbortSignal.timeout(8000)});
      if(!response.ok)throw Error('Dettaglio pubblico non disponibile');
      const value=await response.json() as Presentation;
      if(typeof value.body!=='string'||(value.faq!==undefined&&!Array.isArray(value.faq)))throw Error('Dettaglio pubblico non valido');
      Object.assign(item.record.presentation??=( {}),value);
      item.loaded=true;
    })().finally(()=>{item.pending=undefined;});
    return item.pending;
  }));
}
