import {test} from 'node:test';
import assert from 'node:assert/strict';
import {editorialTopology} from './test-support/editorial-topology.mjs';
test('request navigation keeps only approved campaign fields in the initial HTML, before JavaScript',async()=>{
  const topology=await editorialTopology({publicIndexing:true});
  try{
    const response=await fetch(topology.origin+'/tecniche-avanzate-gestione-deformazioni-strutture-edili/?utm_source=archive&utm_campaign=originals&email=private%40example.invalid',{headers:{'x-forwarded-host':'www.marenettobuild.com','x-forwarded-proto':'https'}});
    assert.equal(response.status,200);
    const html=await response.text(),anchor=html.match(/<a\b[^>]*data-testid="nav-request"[^>]*>/)?.[0];
    assert(anchor);
    assert.match(anchor,/href="\/richiesta\?utm_source=archive&amp;utm_campaign=originals"/);
    assert(!anchor.includes('email='));
    assert.match(html,/<link[^>]*rel="canonical"[^>]*href="https:\/\/www.marenettobuild.com\/tecniche-avanzate-gestione-deformazioni-strutture-edili\/"/);
  }finally{await topology.close();}
});
