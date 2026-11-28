import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {editorialTopology} from './test-support/editorial-topology.mjs';
import {readyVideo} from '../src/content/series-public.mjs';
const directory=new URL('../../../generated-artifacts/performance/delivery/',import.meta.url);
const matrix=JSON.parse(await readFile(new URL('csp-candidate.json',directory)));
const response=await fetch('http://localhost:80/api/editorial/active');
if(!response.ok)throw Error('Snapshot non verificato');
const snapshot=await response.json(),videoCount=snapshot.filter(entry=>entry.published!==false&&readyVideo(entry.content?.guide?.video)).length;
const topology=await editorialTopology({snapshot,publicIndexing:true});
let verification;
try{
  const pathname='/googledaf4e170f04727ce.html',headers={'x-forwarded-host':'www.marenettobuild.com','x-forwarded-proto':'https'};
  const [candidate,live]=await Promise.all([fetch(topology.origin+pathname,{headers}),fetch('https://www.marenettobuild.com'+pathname)]);
  const candidateBody=await candidate.text(),liveBody=await live.text();
  verification={path:pathname,candidateStatus:candidate.status,liveStatus:live.status,identical:candidateBody===liveBody,
    bodySHA256:createHash('sha256').update(candidateBody).digest('hex'),csp:candidate.headers.get('content-security-policy')};
  if(candidate.status!==200||live.status!==200||!verification.identical)throw Error('Prova pubblica di verifica Google non conservata');
}finally{await topology.close();}
const meta=matrix.simulatedCollections.filter(row=>row.origin==='https://www.facebook.com').length;
const rows=[
  {integration:'GA4 diretto',evidence:`Configurazione pubblica reale: ${matrix.configuration.mode}; SDK effettivo, consenso iniziale negato, statistiche selettive, navigazione e revoca provati. Raccolte intercettate, nessun evento consegnato a Google.`},
  {integration:'Tag Manager',evidence:'Origine script approvata conservata. Provata la libreria gtag della modalità diretta; nessun container GTM alternativo attivato o dichiarato provato.'},
  {integration:'Search Console',evidence:'File pubblico di verifica: HTTP 200 su candidato e sito vivo, corpo identico. Nessuna modifica di proprietà e nessuna consultazione dei rapporti privati; la verifica file non equivale a conferma della proprietà nella console.'},
  {integration:'Meta',evidence:`Pixel immagine della configurazione esistente: ${meta} richieste simulate consentite dalla CSP; assente con sole statistiche, revoca verificata. Nessuna attivazione di fbevents o consegna reale a Meta.`},
  {integration:'Bing',evidence:'Integrazione server-server: la CSP del browser non limita le chiamate Node. Nessun nuovo SDK o tag attivato; accesso e stato dei rapporti privati non provati, nessuna chiamata al conto Bing.'},
  {integration:'WhatsApp',evidence:'Collegamenti nativi esterni presenti e verificati nella matrice, senza inviare messaggi. Nessun widget incorporato o SDK aggiunto.'},
  {integration:'Moduli',evidence:'Richiamata e progetto completati nel browser con ricevute simulate prima del backend: zero email, richieste salvate o modifiche agli account.'},
  {integration:'Mappe',evidence:'Collegamento nativo esterno presente: non richiede frame/script Maps nel documento. Nessuna API Google Maps attivata o chiamata a pagamento.'},
  {integration:'Clerk',evidence:'SDK e interfaccia ospite reali sotto CSP attiva; ritorno alle pagine pubbliche verificato. Login/logout con account reale non eseguiti; autorizzazioni e revoca sessione coperte da fixture locali, senza modificare utenti.'},
  {integration:'Storage',evidence:'Immagini pubbliche effettivamente caricate e inventariate nelle quattro reti browser e nella matrice. Nessuna lettura di file privati; origini approvate conservate.'},
  {integration:'Video',evidence:`${videoCount} video pubblici completi e approvati nel campione editoriale attivo. ${videoCount===0?'Nessun player non configurato attivato; riproduzione reale non provata.':'Riproduzione reale non provata: evitare eventi ai fornitori.'} Origine youtube-nocookie.com mantenuta, subordinata al consenso media esterni.`},
];
await writeFile(new URL('integration-inventory.json',directory),JSON.stringify({at:new Date().toISOString(),verification,videoCount,rows},null,2));
console.log(JSON.stringify({verification,videoCount,integrations:rows.length},null,2));
