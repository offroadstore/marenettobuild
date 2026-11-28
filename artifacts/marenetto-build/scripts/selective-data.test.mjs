import test from 'node:test';
import assert from 'node:assert/strict';
import {staticFunction,finalizedMutations} from './locale-data-assets.mjs';
import {registerPageData,loadPageData} from '../src/lib/page-data.ts';
import {clerkFrontendOrigin,setWebSecurityHeaders} from './security-policy.mjs';
import {localeDataSlot,localeDataReady,loadLocaleData} from '../src/lib/locale-data.ts';
import {publicIndex,publicPage} from '../../../lib/editorial-public/index.mjs';
import {networkRuntimeMetadata} from './network-runtime-export.mjs';

test('final locale data never repeats owner amendments or replaces completed Arabic records',()=>{
  const source=`const noticeCopy={it:{text:[]}};Object.assign(noticeCopy,arabic);Object.assign(headings,arabicHeadings);
for(const [locale,decision] of Object.entries(ownerDecisions)){const copy=noticeCopy[locale];copy.text=[decision.text,...copy.text];}
for(const locale of locales){labels.push(noticeCopy[locale].title);}
export function read(locale){return noticeCopy[locale];}`;
  const removed=finalizedMutations(source,'noticeCopy').map(range=>source.slice(range.start,range.end));
  assert.equal(removed.length,2);
  assert(removed.some(code=>code==='Object.assign(noticeCopy,arabic);'));
  assert(removed.some(code=>code.includes('copy.text=[decision.text,...copy.text]')));
  assert(!removed.some(code=>code.includes('labels.push')||code.includes('headings')||code.includes('function read')));
});

test('image alternatives needed outside network routes survive the lightweight public index',()=>{
  const article={slug:'example',title:'Example',seoTitle:'Example',description:'Example',imageAlts:['First','Second','Third'],body:'Excluded manuscript'};
  const metadata=networkRuntimeMetadata({NETWORK_LOCALES:['it'],NETWORK_PAGES:[],NETWORK_PUBLIC_PAGES:[],NETWORK_IDS:[],networkCopy:()=>({articles:{bespoke:article}}),networkImageInventory:[],networkReviews:{}});
  assert.deepEqual(metadata.copy.it.articles.bespoke.imageAlts,article.imageAlts);
  assert.equal(metadata.copy.it.articles.bespoke.body,undefined);
});

test('global media consent retains a verified availability signal without downloading other transcripts',()=>{
  const video={youtubeId:'TEST_ONLY01',title:'Fixture',description:'Fixture',author:'Fixture',rights:'Fixture',thumbnail:'/media/test.webp',uploadDate:'2020-01-01',spokenLanguage:'it',transcriptLanguage:'it',transcript:'Full reviewed transcript',transcriptReviewed:true};
  const active=[{identity:'fixture',locale:'it',path:'/fixture/',content:{body:'Full body',sources:[],guide:{video}}}];
  const index=publicIndex(active);
  assert.equal(index[0].content.guide.videoAvailable,true);
  assert.equal(index[0].content.guide.video,undefined);
  assert.equal(index[0].content.body,'');
  assert.equal(publicPage(active,'/elsewhere/')[0].content.guide.videoAvailable,true);
  assert.equal(publicPage(active,'/fixture/')[0].content.guide.video.transcript,video.transcript);
});

test('unsupported review locales load the real fallback, not truncated metadata; readiness follows that fallback',async()=>{
  const original={fetch:globalThis.fetch,document:globalThis.document,window:globalThis.window},requests=[];
  const data={metadata:{it:{facts:['uno','due']},en:{facts:['one','two']}},it:{facts:['uno','due','tre']},en:{facts:['one','two','three']}};
  globalThis.document={documentElement:{dataset:{editionLocale:'en'}}};
  globalThis.window={location:{pathname:'/en/'}};
  globalThis.fetch=async url=>{requests.push(url);return{ok:true,json:async()=>structuredClone(data[url])};};
  try{
    const values=await localeDataSlot('fixture','metadata',{it:'it',en:'en'});
    assert.deepEqual(requests,['metadata','en']);
    assert.equal(values.en.facts.length,3);
    assert.equal(localeDataReady('bs'),false);
    await loadLocaleData('bs');
    assert.equal(localeDataReady('bs'),true);
    assert.deepEqual(values.it.facts,['uno','due','tre']);
    await loadLocaleData('mk');await loadLocaleData('be');
    assert.deepEqual(requests,['metadata','en','it']);
    globalThis.document.documentElement.dataset.editionLocale='bs';
    const legacy=await localeDataSlot('legacy-fixture','metadata',{it:'it',en:'en'});
    assert.deepEqual(legacy.en.facts,['one','two','three']);
    assert.deepEqual(legacy.it.facts,['uno','due','tre']);
  }finally{Object.assign(globalThis,original);}
});

test('CSP permits only the configured Clerk tenant and its existing challenge provider',()=>{
  const key='pk_test_'+Buffer.from('auth.fixture.example$').toString('base64');
  assert.equal(clerkFrontendOrigin({VITE_CLERK_PUBLISHABLE_KEY:key}),'https://auth.fixture.example');
  assert.equal(clerkFrontendOrigin({VITE_CLERK_PUBLISHABLE_KEY:'pk_test_'+Buffer.from('evil.example/; script-src *$').toString('base64')}),undefined);
  const headers=new Map();
  setWebSecurityHeaders({setHeader:(name,value)=>headers.set(name,value),removeHeader:()=>{}},{NODE_ENV:'production',MARENETTO_CSP_MODE:'enforce',VITE_CLERK_PUBLISHABLE_KEY:key});
  const policy=headers.get('Content-Security-Policy');
  for(const directive of ['script-src','connect-src','frame-src']){
    const value=policy.split('; ').find(part=>part.startsWith(directive+' '));
    assert(value.includes('https://auth.fixture.example'));
    assert(value.includes('https://challenges.cloudflare.com'));
  }
  assert(!policy.includes('*.clerk.accounts.dev'));assert(!policy.includes("'unsafe-eval'"));
});

test('localized metadata callbacks are compiled as static functions, never dropped by JSON serialization',async()=>{
  for(const code of ['(place) => `Servizi a ${place}`','placeDescription(place) { return `Servizi a ${place}`; }']){
    const compiled=staticFunction(code);
    const {default:fn}=await import('data:text/javascript,export default '+encodeURIComponent(compiled));
    assert.equal(fn('Cefalù'),'Servizi a Cefalù');
  }
  assert.throws(()=>staticFunction('(place)=>privateCopy[place]'),/callback|captur|reference/i);
  assert.throws(()=>staticFunction('()=>window.location'),/callback|captur|reference/i);
});
test('presentation bodies are current-page only, deduplicated, retryable and never loaded for withdrawn editions',async()=>{
  const original=globalThis.fetch,hash='a'.repeat(64);
  const records=['one','two','three'].map(identity=>({identity:'selective-'+identity,locale:'it',hash,path:'/selective-'+identity,presentation:{seoTitle:identity}}));
  registerPageData({records},records.map((_,index)=>({index,url:'https://fixture.invalid/'+index})));
  const active=records.map(record=>({...record,revisionHash:hash,revisionId:'published',aliases:[]}));
  let calls=[],fail=true;
  globalThis.fetch=async url=>{
    calls.push(url);
    if(url.endsWith('/2')&&fail)return{ok:false};
    return{ok:true,json:async()=>({body:'<p>Approved '+url.slice(-1)+'</p>',faq:[]})};
  };
  try{
    await Promise.all([loadPageData('/selective-one',active),loadPageData('/selective-one',active)]);
    assert.equal(calls.length,1);assert.match(records[0].presentation.body,/Approved 0/);
    assert.equal(records[1].presentation.body,undefined);
    await loadPageData('/selective-two',active.map(item=>({...item,revisionId:'withdrawn'})));
    assert.equal(calls.length,1);
    await assert.rejects(loadPageData('/selective-three',active),/non disponibile/);
    assert.equal(records[2].presentation.body,undefined);
    fail=false;await loadPageData('/selective-three',active);
    assert.match(records[2].presentation.body,/Approved 2/);
  }finally{globalThis.fetch=original;}
});
