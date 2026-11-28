import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { FOUR_AREA_PAGES, areaCopy, editions, render, editionStructuredData, companyStructuredData } from '../dist/server/entry-server.mjs';
import { plain, attributes, inspect } from './global-seo-audit.mjs';
import { PUBLIC_ORIGIN } from './public-release.mjs';
import { mergeActiveMetadata } from '../src/localization/public-seo.mjs';
import { pillarCandidate } from './test-support/pillar-candidate.mjs';
import { editorialTopology } from './test-support/editorial-topology.mjs';

const active = await pillarCandidate();
const required = FOUR_AREA_PAGES.filter(p => p.locale !== 'ar');
const result = await build({stdin:{contents:"export {areaFaqLink} from './src/content/four-areas/faq-links';",
  resolveDir:new URL('../',import.meta.url).pathname},bundle:true,write:false,platform:'node',format:'esm'});
const { areaFaqLink } = await import('data:text/javascript;base64,'+Buffer.from(result.outputFiles[0].text).toString('base64'));
const expectedSameAs = ['https://maps.google.com/?cid=1030827322664352806','https://g.page/r/CSb8LAj9O04OEBM'];
const main = html => html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0] ?? '';
export function assertCompany(graph, path) {
  const companies = graph.filter(n => n['@type'] === 'GeneralContractor');
  assert.equal(companies.length,1,path);
  const company = companies[0];
  assert.equal(company['@id'],PUBLIC_ORIGIN+'/#organization',path);
  assert.deepEqual(company.sameAs,expectedSameAs,path);
  assert.equal(company.hasMap,expectedSameAs[0],path);
  assert.deepEqual(company.geo,{'@type':'GeoCoordinates',latitude:38.0305415,longitude:13.9988257},path);
  assert.deepEqual(company.openingHoursSpecification,[{
    '@type':'OpeningHoursSpecification',
    dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
    opens:'08:00',closes:'20:00',
  }],path);
}
test('shared company graph has exact Google references, numeric coordinates and owner-confirmed hours', () => {
  assertCompany([companyStructuredData(PUBLIC_ORIGIN)],'shared');
  for (const edition of editions) assertCompany(editionStructuredData(edition,PUBLIC_ORIGIN),edition.path);
});

test('48 editions render four visible questions and one matching FAQPage in SSR and client data', async () => {
  assert.equal(required.length,48);
  for (const page of required) {
    const copy = areaCopy(page.locale).areas[page.area];
    assert.equal(copy.faq.length,4,page.path);
    assert.equal(new Set(copy.faq.map(([q])=>q)).size,copy.faq.length,page.path);
    const rendered = await render(page.path,page.locale,active);
    const body = main(rendered.body);
    const row = inspect(`<title>${page.title}</title><meta name="description" content="${page.description}">${body}`,page);
    assert.equal(row.h1,1,page.path);
    assert.equal(row.titleOutOfRange,false,page.path);
    assert.equal(row.descriptionOutOfRange,false,page.path);
    const visible = [...body.matchAll(/<dt>([\s\S]*?)<\/dt><dd><p data-faq-answer="">([\s\S]*?)<\/p>/g)]
      .map(m=>[plain(m[1]),plain(m[2])]);
    assert.deepEqual(visible,copy.faq.map(([q,a])=>[q,a]),page.path);
    const client = editionStructuredData(editions.find(e=>e.path===page.path),PUBLIC_ORIGIN);
    for (const graph of [rendered.structuredData,client]) {
      assertCompany(graph,page.path);
      const faq = graph.filter(n=>n['@type']==='FAQPage');
      assert.equal(faq.length,1,page.path);
      assert.deepEqual(faq[0].mainEntity.map(q=>[q.name,q.acceptedAnswer.text]),visible,page.path);
    }
    const references = [...body.matchAll(/<a\b[^>]*data-faq-guide=""[^>]*>([\s\S]*?)<\/a>/g)].map(m=>({...attributes(m[0]),text:plain(m[1])}));
    if(page.area==='surfaces') assert.deepEqual(references,[]);
    else {
      assert.equal(references.length,1,page.path);
      const guide = active.find(e=>e.identity==='permessi-ristrutturare-sicilia'&&e.locale===page.locale);
      assert.equal(references[0].href,guide.path,page.path);
      assert.equal(references[0].hreflang ?? references[0].hrefLang,page.locale,page.path);
      const faq = copy.faq.find(([, ,reference])=>reference);
      assert.equal(references[0].text,faq[2].label,page.path);
      assert.match(faq[1],/CILA/); assert.match(faq[1],/SCIA/); assert.match(faq[1],/permesso di costruire/);
    }
  }
});

test('guide links prefer a real local edition, label Italian fallback, and never link withdrawals or stale translations', async () => {
  const identity='permessi-ristrutturare-sicilia';
  const reference=areaCopy('en').areas.villas.faq.find(([, ,r])=>r)[2];
  const local=active.find(e=>e.identity===identity&&e.locale==='en');
  const italian=active.find(e=>e.identity===identity&&e.locale==='it');
  assert.equal(areaFaqLink('en',reference,active).href,local.path);
  const withdrawn=active.map(e=>e===local?{...e,revisionId:'withdrawn'}:e);
  assert.deepEqual(areaFaqLink('en',reference,withdrawn),{href:italian.path,label:reference.italianLabel,lang:'it'});
  const stale=active.map(e=>e===local?{...e,sourceHash:'0'.repeat(64)}:e);
  assert.equal(areaFaqLink('en',reference,stale).lang,'it');
  const unavailable=active.filter(e=>e.identity!==identity);
  assert.equal(areaFaqLink('en',reference,unavailable),undefined);
  const page=required.find(p=>p.locale==='en'&&p.area==='villas');
  const fallback=main((await render(page.path,'en',withdrawn)).body);
  assert.ok(plain(fallback).includes(reference.italianLabel));
  assert.ok(!main((await render(page.path,'en',unavailable)).body).includes('data-faq-guide'));
});

test('the requested guide alias is absent; all thirteen actual guide editions resolve', async () => {
  const topology=await editorialTopology({snapshot:active,publicIndexing:true});
  const headers={'x-forwarded-host':'www.marenettobuild.com','x-forwarded-proto':'https'};
  try {
    assert.equal((await fetch(topology.origin+'/cila-scia-permesso-costruire',{headers,redirect:'manual'})).status,404);
    const guides=active.filter(e=>e.identity==='permessi-ristrutturare-sicilia');
    assert.equal(guides.length,13);
    for(const guide of guides) {
      const response=await fetch(topology.origin+guide.path,{headers,redirect:'manual'});
      assert.equal(response.status,200,guide.path);
      const html=await response.text();
      assert.match(html,/name="robots" content="index, follow"/,guide.path);
      assert.ok(html.includes(`rel="canonical" href="${PUBLIC_ORIGIN+guide.path}"`),guide.path);
    }
  } finally { await topology.close(); }
});

test('an active pillar revision does not inherit the static pillar FAQs', async () => {
  const page=required[0];
  const revision={identity:page.id,locale:page.locale,path:page.path,kind:'page',revisionId:'isolated-new-composition',
    content:{title:'Revisione distinta',summary:'Composizione editoriale di prova',body:'<p>Testo della revisione distinta.</p>',
      category:'',tags:[],sources:[],image:'',imageAlt:'',seoTitle:'Revisione distinta',seoDescription:'Composizione editoriale di prova',contentLanguage:page.locale}};
  const edition=mergeActiveMetadata([editions.find(e=>e.path===page.path)],[revision])[0];
  assert.equal(editionStructuredData(edition,PUBLIC_ORIGIN).filter(n=>n['@type']==='FAQPage').length,0);
  const actual=await render(page.path,page.locale,[...active,revision]);
  assert.equal(actual.structuredData.filter(n=>n['@type']==='FAQPage').length,0);
  assert.ok(!actual.body.includes('data-faq-answer'));
});
