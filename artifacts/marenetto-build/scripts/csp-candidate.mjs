import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {chromium,expect} from '@playwright/test';
import {editorialTopology} from './test-support/editorial-topology.mjs';
import {httpsLab} from './test-support/https-lab.mjs';
import {publicEditions} from './public-release.mjs';
import {clerkFrontendOrigin} from './security-policy.mjs';

const directory=new URL('../../../generated-artifacts/performance/delivery/',import.meta.url);
const guestOnly=process.argv.includes('--guest-only');
await mkdir(directory,{recursive:true});
const snapshot=await(await fetch('http://localhost:80/api/editorial/active')).json();
const configuration=await(await fetch('https://www.marenettobuild.com/api/monitoring/public')).json();
const manifest=JSON.parse(await readFile(new URL('../dist/public/route-manifest.json',import.meta.url)));
const topology=await editorialTopology({snapshot,publicIndexing:true,cspMode:'enforce',monitoringConfig:configuration,publicMediaOrigin:'http://localhost:80',authProxyOrigin:'http://localhost:80'});
const lab=await httpsLab(topology.origin);
const report={at:new Date().toISOString(),configuration:{statistics:configuration.enabled,mode:configuration.mode},steps:[],violations:[],pageErrors:[],resources:[],simulatedCollections:[],forms:[],unverified:[]};
let browser,page;
const step=(name)=>{report.steps.push(name);console.log(name);};
try{
  browser=await chromium.launch({executablePath:'/repl/tools/bin/chromium',headless:true,args:['--no-sandbox'],proxy:lab.proxy});
  const context=await browser.newContext({ignoreHTTPSErrors:true,viewport:{width:1280,height:900},locale:'it-IT'});
  await context.addInitScript(()=>{
    window.__cspViolations=[];
    document.addEventListener('securitypolicyviolation',e=>window.__cspViolations.push({directive:e.effectiveDirective,disposition:e.disposition,blocked:e.blockedURI.startsWith('http')?new URL(e.blockedURI).origin:e.blockedURI}));
  });
  const gif=Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7','base64');
  await context.route('**/*',async route=>{
    const request=route.request(),url=new URL(request.url());
    const collection=/google-analytics\.com$/.test(url.hostname) ||
      url.hostname==='www.facebook.com'&&url.pathname.startsWith('/tr') ||
      /(?:^|\.)google(?:adservices)?\.com$/.test(url.hostname)&&/collect|conversion|pagead|ccm/.test(url.pathname) ||
      url.hostname==='www.googletagmanager.com'&&url.pathname!=='/gtag/js';
    if(collection){
      report.simulatedCollections.push({origin:url.origin,path:url.pathname,type:request.resourceType()});
      await route.fulfill({status:200,contentType:request.resourceType()==='image'?'image/gif':'text/plain',headers:{'Access-Control-Allow-Origin':'*'},body:request.resourceType()==='image'?gif:''});return;
    }
    if(url.origin===lab.origin&&url.pathname==='/api/call-requests/config'){
      await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({isSynthetic:true,privacyVersion:'call-2026-11-25-professional'})});return;
    }
    if(url.origin===lab.origin&&request.method()==='POST'&&['/api/project-requests','/api/call-requests'].includes(url.pathname)){
      const data=request.postDataJSON();report.forms.push({path:url.pathname,synthetic:true,fields:Object.keys(data)});
      const receipt=url.pathname.endsWith('call-requests')?
        {code:'CSP-NON-INVIATO',createdAt:new Date().toISOString(),isSynthetic:true,ownerDelivery:'simulated',customerDelivery:'simulated'}:
        {status:'sent',isSynthetic:true};
      await route.fulfill({status:201,contentType:'application/json',body:JSON.stringify(receipt)});return;
    }
    // A dev Clerk guest needs its anonymous browser credential. This creates
    // no user/account/session and never targets the production auth proxy.
    if(url.origin===clerkFrontendOrigin()&&url.hostname.endsWith('.clerk.accounts.dev')&&
      url.pathname==='/v1/dev_browser'&&request.method()==='POST'){
      report.anonymousDevelopmentBrowserBootstrap=true;
      await route.continue();return;
    }
    // No account or application write can reach any service.
    if(!['GET','HEAD','OPTIONS'].includes(request.method())){
      await route.fulfill({status:204,body:''});return;
    }
    await route.continue();
  });
  page=await context.newPage();
  page.on('pageerror',error=>report.pageErrors.push(error.message));
  page.on('response',response=>{
    const url=new URL(response.url());
    if(url.origin!==lab.origin||url.pathname.startsWith('/api/__clerk/'))
      report.resources.push({origin:url.origin,path:url.pathname,status:response.status(),type:response.request().resourceType()});
  });
  const collect=async()=>{
    report.violations.push(...await page.evaluate(()=>window.__cspViolations??[]));
    await page.evaluate(()=>{window.__cspViolations=[];});
  };
  if(!guestOnly){
  const response=await page.goto(lab.origin,{waitUntil:'networkidle'});
  assert(response.headers()['content-security-policy']);
  await expect(page.locator('html')).toHaveAttribute('data-hydrated','true');
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),lab.origin+'/');
  assert((await page.locator('link[hreflang]').count())>=14);
  assert.equal(await page.locator('script[src*="googletagmanager"]').count(),0);
  assert.equal(report.simulatedCollections.length,0);
  await page.getByTestId('analytics-reject').click();
  step('Home reale idratata: CSP attiva, canonical/hreflang conservati, nessuna raccolta prima del consenso');
  const preferences=async()=>{
    await expect(page.locator('html')).toHaveAttribute('data-hydrated','true');
    await page.getByTestId('cookie-preferences-link').first().click();
    const customize=page.getByTestId('analytics-customize');
    // Opening is a React state transition. A full revocation reload resets
    // the dialog to its summary; do not inspect it before that commit.
    await expect.poll(async()=>await customize.isVisible()||await page.getByTestId('consent-statistics').isVisible(),{timeout:10000}).toBeTruthy();
    if(await customize.isVisible())await customize.click();
    await expect(page.getByTestId('consent-statistics')).toBeVisible({timeout:4000});
  };
  const revoke=async()=>{
    await preferences();
    const reload=await page.getByTestId('consent-statistics').isChecked()&&configuration.mode==='direct';
    const navigation=reload?page.waitForNavigation({waitUntil:'networkidle'}):undefined;
    await page.getByTestId('consent-statistics').uncheck();
    await page.getByTestId('consent-marketing').uncheck();
    await page.getByTestId('cookie-save').click();
    if(navigation)await navigation;
    await expect(page.locator('html')).toHaveAttribute('data-hydrated','true');
  };
  await preferences();
  await page.getByTestId('consent-statistics').check();
  await page.getByTestId('consent-marketing').uncheck();
  await page.getByTestId('cookie-save').click();
  if(configuration.enabled&&configuration.mode==='direct'){
    await expect(page.locator('script[src*="googletagmanager.com/gtag/js"]')).toHaveCount(1,{timeout:20000});
    await expect.poll(()=>report.resources.some(r=>r.origin==='https://www.googletagmanager.com'&&r.path==='/gtag/js'&&r.status===200),{timeout:20000}).toBeTruthy();
    await expect.poll(()=>report.simulatedCollections.some(row=>row.origin.includes('google-analytics.com')),{timeout:20000}).toBeTruthy();
  }else report.unverified.push('GA4 non attivo nella configurazione pubblica letta: non attivato dal test');
  assert(!report.simulatedCollections.some(row=>row.origin==='https://www.facebook.com'));
  await page.locator('a[href^="/esterni-di-lusso"]:visible').first().click();
  await expect(page).toHaveURL(/\/esterni-di-lusso\/?$/);
  await expect(page.locator('html')).toHaveAttribute('data-hydrated','true');
  await expect.poll(()=>page.locator('link[rel=canonical]').getAttribute('href')).toBe(lab.origin+'/esterni-di-lusso');
  await collect();step('Solo statistiche: SDK GA reale caricato, raccolte simulate, navigazione senza Meta');
  await revoke();
  await page.waitForLoadState('networkidle');
  await expect(page.locator('script[src*="googletagmanager.com/gtag/js"]')).toHaveCount(0);
  step('Revoca statistiche: runtime rimosso dopo ricaricamento');
  await preferences();
  await page.getByTestId('consent-statistics').uncheck();
  await page.getByTestId('consent-marketing').check();
  await page.getByTestId('cookie-save').click();
  await expect.poll(()=>report.simulatedCollections.some(row=>row.origin==='https://www.facebook.com')).toBeTruthy();
  assert.equal(await page.locator('script[src*="googletagmanager.com/gtag/js"]').count(),0);
  await collect();step('Solo marketing: pixel Meta immagine consentito, consegna simulata senza tracker reale');
  await revoke();
  await page.goto(lab.origin+'/ar/',{waitUntil:'networkidle'});
  await expect(page.locator('html')).toHaveAttribute('dir','rtl');
  await expect(page.locator('html')).toHaveAttribute('data-hydrated','true');
  assert((await page.locator('link[hreflang]').count())>=14);
  await collect();step('Revoca marketing e pagina araba: contenuti reali, RTL e metadati conservati');
  await page.goto(lab.origin,{waitUntil:'networkidle'});
  await expect(page.locator('html')).toHaveAttribute('data-hydrated','true');
  const whatsapp=await page.locator('a[href*="wa.me"],a[href*="whatsapp.com"]').evaluateAll(nodes=>nodes.map(n=>n.href));
  assert(whatsapp.length);report.whatsapp={count:whatsapp.length,external:true,messagesSent:0};
  const maps=await page.locator('a[href*="google.com/maps"]').evaluateAll(nodes=>nodes.map(n=>n.href));
  report.maps={count:maps.length,mode:'link esterno, nessun iframe o nuova integrazione'};
  await page.getByTestId('link-footer-call-privacy').click();
  await page.getByTestId('button-footer-call-open').click();
  await expect(page.getByTestId('dialog-call-request')).toBeVisible();
  const call=page.getByTestId('form-call-request');
  for(const [field,value] of Object.entries({firstName:'Verifica',lastName:'Sintetica',email:'csp@example.invalid',mobile:'+390000000000',country:'Italia',location:'Cefalù',message:'Verifica controllata, nessun invio reale.'})){
    const input=page.getByTestId('input-call-'+field);if(await input.count())await input.fill(value);
  }
  await page.getByTestId('select-call-project').selectOption('renovation');
  for(const select of await call.locator('select').all()){
    if(!(await select.inputValue())){
      const value=await select.locator('option').evaluateAll(options=>options.find(option=>option.value)?.value);
      if(value)await select.selectOption(value);
    }
  }
  await page.getByTestId('check-call-privacy').check();
  await page.getByTestId('button-call-submit').click();
  await expect.poll(()=>report.forms.some(row=>row.path==='/api/call-requests')).toBeTruthy();
  await page.getByTestId('button-call-close').click();
  await collect();step('Modulo richiamata completato con consegne simulate, zero email');
  // Existing form, with all writes intercepted before the local gateway.
  const edition=publicEditions(manifest,snapshot).find(entry=>entry.id==='request'&&entry.locale==='it');
  assert(edition,'Edizione richiesta italiana');
  await page.goto(lab.origin+edition.path,{waitUntil:'networkidle'});
  await expect(page.locator('html')).toHaveAttribute('data-hydrated','true');
  for(const select of await page.locator('form select[required]').all())await select.selectOption({index:1});
  await page.getByTestId('input-name').fill('Verifica sintetica');
  await page.getByTestId('input-email').fill('csp@example.invalid');
  await page.getByTestId('input-location').fill('Cefalù — prova isolata');
  await page.getByTestId('input-message').fill('Verifica controllata della CSP. Nessun messaggio reale deve essere inviato.');
  await page.locator('form input[type=checkbox][required]').check();
  await page.getByTestId('button-review').click();await page.getByTestId('button-submit').click();
  await expect(page.getByTestId('status-success')).toContainText('Email inviata');
  await collect();step('Modulo progetto completato con conferma email simulata, nessuna richiesta o email reale');
  }
  await page.goto(lab.origin+'/sign-in',{waitUntil:'networkidle'});
  await expect(page.locator('.cl-signIn-root')).toBeVisible({timeout:30000});
  await collect();step('Form Clerk ospite reale caricato sotto CSP: nessun account modificato');
  report.unverified.push('Login e logout con account reale non eseguiti: vietate modifiche ad account; autorizzazioni e revoca sessione coperte dalle fixture locali');
  await page.goto(lab.origin,{waitUntil:'networkidle'});
  await expect(page.locator('html')).toHaveAttribute('data-hydrated','true');
  await expect(page.locator('h1')).not.toContainText('temporaneamente');
  await collect();
  assert.equal(report.violations.length,0,JSON.stringify(report.violations));
  assert.equal(report.pageErrors.length,0,JSON.stringify(report.pageErrors));
  report.result='passed';
}catch(error){
  if(page&&!page.isClosed())report.violations.push(...await page.evaluate(()=>window.__cspViolations??[]).catch(()=>[]));
  report.result='failed';report.failure=error.stack;process.exitCode=1;
}
finally{
  await browser?.close();await lab.close();await topology.close();
  await writeFile(new URL(guestOnly?'csp-guest.json':'csp-candidate.json',directory),JSON.stringify(report,null,2));
  console.log(JSON.stringify({result:report.result,steps:report.steps,violations:report.violations,errors:report.pageErrors,failure:report.failure},null,2));
}
