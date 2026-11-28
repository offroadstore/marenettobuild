import { readFile } from 'node:fs/promises';
const directory = new URL('../../../generated-artifacts/performance/candidate-after/', import.meta.url);
const http = JSON.parse(await readFile(new URL('http.json', directory)));
const browser = JSON.parse(await readFile(new URL('browser.json', directory)));
const failures = [];
const isScript=row=>row.type==='Script'||/javascript|ecmascript/.test(row.mime??'')||/\.m?js$/.test(new URL(row.url).pathname);
if(browser.length!==4)failures.push({budget:'Quattro prime visite complete',observed:browser.length});
for (const row of http.rows) if (row.htmlBytes >= 150000) failures.push({ path: row.path, budget: 'HTML < 150000 byte raw', observed: row.htmlBytes });
for (const page of browser) {
  const js = page.network.filter(isScript).reduce((sum, resource) => sum + resource.transferredBytes, 0);
  if (js >= 400000) failures.push({ path: page.path, budget: 'Tutti gli script iniziali < 400000 byte trasferiti', observed: js });
  if (page.pageErrors.length) failures.push({ path: page.path, budget: 'Nessun errore browser', observed: page.pageErrors });
  if(!page.state.hydrated)failures.push({path:page.path,budget:'Idratazione completata',observed:false});
  if(page.state.violations.length)failures.push({path:page.path,budget:'Nessuna violazione CSP',observed:page.state.violations});
  if(page.state.canonical!=='https://www.marenettobuild.com'+page.path)failures.push({path:page.path,budget:'Canonical WWW preservato dopo idratazione',observed:page.state.canonical});
  if(!page.state.alternates)failures.push({path:page.path,budget:'Hreflang preservati dopo idratazione',observed:0});
  if(!page.state.beforeHydration||page.state.hydrationDifferences?.length)failures.push({path:page.path,budget:'Contenuti e SEO coerenti fra SSR e idratazione',observed:page.state.hydrationDifferences});
}
console.log(JSON.stringify({ pages: http.rows.length, browserPages: browser.length, failures }, null, 2));
if (http.errors.length || failures.length) process.exitCode = 1;
