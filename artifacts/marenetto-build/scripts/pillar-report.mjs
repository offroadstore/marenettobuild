import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const root=new URL('../../../',import.meta.url);
const output=new URL('generated-artifacts/pillar-seo/',root);
const report=await readFile(new URL('docs/pillar-schema-faq.md',root),'utf8');
const invariants=JSON.parse(await readFile(new URL('invariants.json',output),'utf8'));
const browser=JSON.parse(await readFile(new URL('browser.json',output),'utf8'));
assert.equal(browser.complete,true,'Do not deliver an incomplete browser pass as verified');
assert.equal(browser.desktop.routes,invariants.pages);
for(const viewport of [browser.desktop,browser.mobile]) {
  assert.equal(viewport.issues,0);
  assert.equal(viewport.pillarsOk,52);
  assert.equal(viewport.guideReferencesOk,36);
}
const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Render the small, trusted report without executable Markdown or remote assets.
const inline=s=>escape(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const lines=report.split('\n');
const sections=[];
let table=false, paragraph=[];
const flush=()=>{if(paragraph.length){sections.push('<p>'+inline(paragraph.join(' '))+'</p>');paragraph=[];}};
for(const line of lines) {
  if(line.startsWith('|')) {
    flush();
    if(!table){sections.push('<div class="scroll"><table>');table=true;}
    if(/^\|[ -]+\|/.test(line))continue;
    sections.push('<tr>'+line.slice(1,-1).split('|').map(cell=>'<td>'+inline(cell.trim())+'</td>').join('')+'</tr>');
    continue;
  }
  if(table){sections.push('</table></div>');table=false;}
  const heading=line.match(/^(#{1,3}) (.+)$/);
  if(heading){flush();const level=heading[1].length;sections.push(`<h${level}>${escape(heading[2])}</h${level}>`);}
  else if(!line.trim())flush();
  else if(/^[-\d]/.test(line)&&(/^- /.test(line)||/^\d\. /.test(line))){flush();paragraph.push(line);}
  else paragraph.push(line);
}
flush();if(table)sections.push('</table></div>');
const columns=['locale','area','path','faq','title','description','h1','company','schema','invariants'];
const matrix=[...invariants.matrix].sort((a,b)=>a.locale.localeCompare(b.locale)||a.area.localeCompare(b.area));
await writeFile(new URL('matrice-pillar.csv',output),'\uFEFF'+[columns.join(','),...matrix.map(row=>columns.map(k=>'"'+String(row[k]).replaceAll('"','""')+'"').join(','))].join('\r\n'));
const header=['Lingua','Area','Percorso','FAQ','Title Unicode','Description Unicode','H1','Azienda','Schema','URL/SEO'];
const tableHtml='<div class="scroll"><table><thead><tr>'+header.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+
  matrix.map(row=>'<tr>'+columns.map(k=>'<td>'+escape(row[k])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const screenshots=[
  ['screenshots/desktop-it-ville_e_casali_sicilia.png','FAQ italiane del pillar ville, desktop'],
  ['screenshots/mobile-it-ville_e_casali_sicilia.png','FAQ italiane, mobile 390×844'],
  ['screenshots/mobile-ar-ar_buy_renovate_rent_cefalu.png','FAQ arabe preesistenti e RTL, mobile 390×844'],
];
const figures=await Promise.all(screenshots.map(async ([file,label])=>{
  const image=await readFile(new URL(file,output));
  return `<figure><img style="max-width:100%;max-height:700px" alt="${escape(label)}" src="data:image/png;base64,${image.toString('base64')}"><figcaption>${escape(label)} — candidato isolato, non dominio pubblico.</figcaption></figure>`;
}));
const html=`<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Marenetto Build — rapporto schema e FAQ</title>
<style>body{font:16px/1.6 system-ui,sans-serif;color:#193338;max-width:1100px;margin:40px auto;padding:0 24px}h1,h2,h3{line-height:1.2}h2{margin-top:2.4em}code{overflow-wrap:anywhere;background:#edf3f3;padding:2px 4px}table{border-collapse:collapse;width:100%;font-size:13px}td,th{text-align:left;padding:10px;border:1px solid #ccd7d7;vertical-align:top}th{background:#edf3f3}.scroll{overflow-x:auto}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f6f6;padding:20px}@media print{body{max-width:none;margin:0}table{font-size:9px}h2{break-after:avoid}}</style>
<main>${sections.join('\n')}<h2>Matrice completa pagina / lingua</h2><p>Quattro FAQ per ciascuna delle 48 edizioni richieste; arabo separato con tre FAQ preesistenti. Ogni riga ha un solo FAQPage.</p>${tableHtml}
<h2>Esempi delle verifiche visive</h2>${figures.join('\n')}
<h2>Prova browser — risultati registrati</h2><p>Risultato della sessione locale, non del dominio pubblico. I dettagli seguenti mantengono espliciti eventuali limiti e risorse simulate.</p><pre>${escape(JSON.stringify(browser,null,2))}</pre>
<h2>Riferimento della baseline</h2><p>Revisione: <code>${escape(invariants.baselineRevision)}</code>. Pagine HTTP: ${invariants.pages}. Nessuna pubblicazione eseguita.</p></main></html>`;
await writeFile(new URL('rapporto-schema-faq.html',output),html);
console.log('Rapporto HTML autonomo e matrice CSV prodotti in generated-artifacts/pillar-seo/');
