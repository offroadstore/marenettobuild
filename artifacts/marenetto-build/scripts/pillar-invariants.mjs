import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { FOUR_AREA_PAGES } from '../dist/server/entry-server.mjs';
import { plain } from './global-seo-audit.mjs';

const root = new URL('../../../',import.meta.url);
const output = new URL('generated-artifacts/pillar-seo/',root);
const read = async path => JSON.parse(await readFile(new URL(path,root),'utf8'));
const sha = value => createHash('sha256').update(value).digest('hex');
const protectedFiles = [
  'artifacts/marenetto-build/src/content/commercial-release-index.json',
  'artifacts/marenetto-build/src/content/four-areas/copy/ar.ts',
  'artifacts/marenetto-build/src/localization/edition-inventory.ts',
  'artifacts/marenetto-build/src/localization/public-pages.json',
  'artifacts/marenetto-build/src/localization/index-exclusions.mjs',
  'artifacts/marenetto-build/src/content/four-areas/mapping.ts',
];
await mkdir(output,{recursive:true});
if(process.argv[2]==='baseline') {
  const hashes=Object.fromEntries(await Promise.all(protectedFiles.map(async path=>[path,sha(await readFile(new URL(path,root)))])));
  await writeFile(new URL('protected.json',output),JSON.stringify({revision:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),hashes},null,2));
  console.log('Protected baseline recorded');
} else {
  const protectedState=await read('generated-artifacts/pillar-seo/protected.json');
  for(const [path,hash] of Object.entries(protectedState.hashes)) assert.equal(sha(await readFile(new URL(path,root))),hash,path);
  const before=await read('generated-artifacts/global-seo/before/inventory.json');
  const after=await read('generated-artifacts/global-seo/after/inventory.json');
  const baselineManifest=await read('generated-artifacts/pillar-seo/baseline-manifest.json');
  const manifest=await read('artifacts/marenetto-build/dist/public/route-manifest.json');
  for(const key of ['redirects','excludedRoutes']) assert.deepEqual(manifest[key],baselineManifest[key],key);
  assert.deepEqual(Object.keys(manifest.pages).sort(),Object.keys(baselineManifest.pages).sort(),'all routes');
  assert.deepEqual(after.rows.map(r=>r.path),before.rows.map(r=>r.path),'sitemap URLs');
  assert.equal(await readFile(new URL('generated-artifacts/global-seo/after/sitemap.xml',root),'utf8'),
    await readFile(new URL('generated-artifacts/global-seo/before/sitemap.xml',root),'utf8'),'exact sitemap including alternates');
  const changedPillars=new Set(FOUR_AREA_PAGES.filter(p=>p.locale!=='ar').map(p=>p.path));
  const matrix=[];
  for(const row of after.rows) {
    const previous=before.rows.find(r=>r.path===row.path);
    for(const key of ['status','canonical','alternates','metaRobots','headerRobots','h1','title','description'])
      assert.deepEqual(row[key],previous[key],row.path+' '+key);
    assert.equal(row.metaRobots,'index, follow',row.path);
    assert.equal(row.h1,1,row.path);
    assert.deepEqual(row.jsonldIssues,[],row.path);
    assert.deepEqual(row.hreflangIssues,[],row.path);
    assert.equal(row.titleOutOfRange,false,row.path); assert.equal(row.descriptionOutOfRange,false,row.path);
    const loadHtml = async label => readFile(new URL(`generated-artifacts/global-seo/${label}/html/${sha(row.path)}.html`,root),'utf8');
    const html=await loadHtml('after'), oldHtml=await loadHtml('before');
    const parseGraph = html => [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .flatMap(m=>{const j=JSON.parse(m[1]);return j['@graph']??[j];});
    const graph=parseGraph(html), oldGraph=parseGraph(oldHtml);
    const company=graph.filter(n=>n['@type']==='GeneralContractor');
    assert.equal(company.length,1,row.path);
    assert.deepEqual(company[0].sameAs,['https://maps.google.com/?cid=1030827322664352806','https://g.page/r/CSb8LAj9O04OEBM'],row.path);
    assert.equal(company[0].hasMap,company[0].sameAs[0],row.path);
    assert.deepEqual(company[0].geo,{'@type':'GeoCoordinates',latitude:38.0305415,longitude:13.9988257},row.path);
    assert.ok(!('openingHours' in company[0])&&!('openingHoursSpecification' in company[0]),row.path);
    const stripAdditions = nodes => nodes.map(node => {
      if(node['@type']!=='GeneralContractor') return node;
      const {sameAs,hasMap,geo,...original}=node; return original;
    });
    assert.deepEqual(stripAdditions(company),oldGraph.filter(n=>n['@type']==='GeneralContractor'),row.path+' existing company identity and fields');
    if(!changedPillars.has(row.path)) {
      const body=s=>plain(s.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0]??'');
      assert.equal(body(html),body(oldHtml),row.path+' unrelated visible text');
      assert.deepEqual(stripAdditions(graph),oldGraph,row.path+' unrelated schema');
    }
    const pillar=FOUR_AREA_PAGES.find(p=>p.path===row.path);
    if(pillar) {
      const faq=graph.filter(n=>n['@type']==='FAQPage');
      assert.equal(faq.length,1,row.path);
      assert.equal(faq[0].mainEntity.length,pillar.locale==='ar'?3:4,row.path);
      matrix.push({path:row.path,locale:row.locale,area:pillar.area,faq:faq[0].mainEntity.length,title:row.titleCharacters,description:row.descriptionCharacters,h1:row.h1,company:'ok',schema:'ok',invariants:'identical'});
    }
  }
  const report={baselineRevision:protectedState.revision,pages:after.pages,summary:after.summary,protectedFiles:Object.keys(protectedState.hashes),matrix};
  await writeFile(new URL('invariants.json',output),JSON.stringify(report,null,2));
  console.log(JSON.stringify({pages:report.pages,summary:report.summary,pillars:matrix.length,invariants:'identical'},null,2));
}
