import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const root=new URL('../../../generated-artifacts/performance/',import.meta.url);
const read=async file=>(await readFile(new URL(file,root),'utf8')).replace(/\u001b\[[\d;]*[A-Za-z]/g,'');
const counts=text=>Object.fromEntries([...text.matchAll(/^ℹ (tests|pass|fail|skipped) (\d+)$/gm)].map(([,name,value])=>[name,Number(value)]));
const initial=await read('continuation/initial-verified-regressions.log'),focused=await read('continuation/corrected-privacy-regression.log');
const old=counts(initial),fixed=counts(focused);
const failed=[...new Set([...initial.matchAll(/^✖ (.+) \([\d.]+ms\)$/gm)].map(match=>match[1]))];
const passed=new Set([...focused.matchAll(/^✔ (.+) \([\d.]+ms\)$/gm)].map(match=>match[1]));
assert.equal(old.fail,failed.length);
assert.equal(fixed.fail,0);
const unresolved=failed.filter(title=>!passed.has(title));
assert.deepEqual(unresolved,[]);
const imageCheck=counts(await read('continuation/image-alternatives-regression.log'));
assert.equal(imageCheck.fail,0);assert.equal(imageCheck.pass,1);
const amendmentCheck=counts(await read('continuation/locale-amendments-regression.log'));
assert.equal(amendmentCheck.fail,0);assert.equal(amendmentCheck.pass,1);
const comparisonCheck=counts(await read('continuation/comparison-regression.log'));
assert.equal(comparisonCheck.fail,0);assert.equal(comparisonCheck.pass,2);
const node={total:old.tests+4,passed:old.pass+failed.length+4,unresolvedFailures:unresolved,runs:[
  {file:'continuation/initial-verified-regressions.log',...old},
  {file:'continuation/corrected-privacy-regression.log',...fixed},
  {file:'continuation/image-alternatives-regression.log',...imageCheck},
  {file:'continuation/locale-amendments-regression.log',...amendmentCheck},
  {file:'continuation/comparison-regression.log',...comparisonCheck}
],explanation:'Full initial pass; corrected source-contract assertion; additional guards for image-alternative metadata, finalized locale amendments and strict structural/schema comparison. Repeated passes are not counted twice.'};
await writeFile(new URL('delivery/node-regression-coverage.json',root),JSON.stringify(node,null,2));
const summaries=text=>Object.fromEntries(['passed','failed','skipped'].map(key=>[key,Number(text.match(new RegExp('^\\s+(\\d+) '+key+'\\b','m'))?.[1]??0)]));
const key=line=>{const match=line.match(/\[([^\]]+)\] › tests\/([^:]+\.spec\.ts):\d+:\d+ › (.+)/);return match&&[match[1],match[2],match[3].replace(/ \([\d.]+(?:ms|s|m)\)\s*$/,'').trim()].join(' | ');};
const passedKeys=text=>text.split('\n').filter(line=>/^\s+✓/.test(line)).map(key).filter(Boolean);
const failedKeys=text=>text.split(/\n\s+\d+ failed\n/).at(-1).split('\n').filter(line=>/^\s+\[[^\]]+\] › tests\//.test(line)).map(key).filter(Boolean);
const files=['continuation/initial-routes.log','continuation/corrected-routes-first.log','continuation/hydration-before-finalized-data.log','continuation/final-routes.log'];
const browserRuns=[];const remaining=new Set();
for(const file of files){const text=await read(file),summary=summaries(text),failures=failedKeys(text);assert.equal(failures.length,summary.failed,file);for(const item of passedKeys(text))remaining.delete(item);for(const item of failures)remaining.add(item);browserRuns.push({file,...summary});}
assert.equal(browserRuns.at(-1).failed,0);assert(browserRuns.at(-1).passed>0);assert.deepEqual([...remaining],[]);
const browser={initial:browserRuns[0],corrected:browserRuns[1],final:browserRuns.at(-1),runs:browserRuns,passed:browserRuns[0].passed+browserRuns[0].failed,unresolvedFailures:[...remaining],
  explanation:'Initial full suite; then every case of the six affected files in both projects; finally the single remaining full-route hydration case. Failures are reconciled by exact project, file and title, never by summing repeated passes.'};
await writeFile(new URL('delivery/browser-regression-coverage.json',root),JSON.stringify(browser,null,2));
console.log(JSON.stringify({node,browser}));
