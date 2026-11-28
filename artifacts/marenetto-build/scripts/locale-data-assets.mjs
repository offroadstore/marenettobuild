import path from 'node:path';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import ts from 'typescript';
import { createHash } from 'node:crypto';
const sha = text => createHash('sha256').update(text).digest('hex');
export const localeDataSources = [
  ['src/content/legal-notices.ts','noticeCopy'],
  ['src/content/atelier/index.ts','atelierCopy'],
  ['src/content/property-management/index.ts','propertyCopy'],
  ['src/content/phase3/index.ts','PHASE3_COPY'],
  ['src/content/phase3/briefs.ts','briefs'],
  ['src/content/phase3/travel-copy.ts','TRAVEL_COPY'],
  ['src/content/call-request-copy.ts','callCopy'],
  ['src/content/owner-decisions.ts','ownerDecisions'],
  ['src/content/service-offers.ts','serviceCopy'],
  ['src/content/professionals/index.ts','professionalCopy'],
];
export function staticFunction(code) {
  if (/^[\w$]+\s*\(/.test(code) && !code.startsWith('function')) code='function '+code;
  const tree=ts.createSourceFile('function.js',`const fn=(${code});`,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
  if (tree.parseDiagnostics.length) throw Error('Unsupported content callback syntax');
  const names=new Set(['fn','undefined','String','Number','Boolean','Math','Intl','Object','Array']);
  const declarations=node=>{
    if ((ts.isParameter(node)||ts.isVariableDeclaration(node)||ts.isFunctionDeclaration(node)||ts.isFunctionExpression(node))&&node.name) {
      if (!ts.isIdentifier(node.name)) throw Error('Unsupported content callback binding');
      names.add(node.name.text);
    }
    ts.forEachChild(node,declarations);
  };
  declarations(tree);
  const references=node=>{
    if (ts.isIdentifier(node)) {
      const parent=node.parent;
      const property=(ts.isPropertyAccessExpression(parent)&&parent.name===node)||(ts.isPropertyAssignment(parent)&&parent.name===node);
      if (!property&&!names.has(node.text)) throw Error(`Content callback requires its original module closure: ${node.text}`);
    }
    if (node.kind===ts.SyntaxKind.ThisKeyword) throw Error('Content callback requires this');
    ts.forEachChild(node,references);
  };
  references(tree);
  return code;
}
// The exported JSON is the completed record, including owner amendments.
// Do not rerun the original initializer's mutating follow-up statements on it.
// Keep unrelated assignments, derived exports and read-only loops intact.
export function finalizedMutations(source,field) {
  const tree=typeof source==='string'?ts.createSourceFile('record.ts',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS):source;
  const root=node=>{while(node&&(ts.isPropertyAccessExpression(node)||ts.isElementAccessExpression(node)))node=node.expression;return node&&ts.isIdentifier(node)?node.text:'';};
  const assign=(node,names)=>ts.isCallExpression(node)&&ts.isPropertyAccessExpression(node.expression)&&node.expression.expression.getText(tree)==='Object'&&node.expression.name.text==='assign'&&names.has(root(node.arguments[0]));
  return tree.statements.filter(statement=>{
    if(ts.isExpressionStatement(statement))return assign(statement.expression,new Set([field]));
    if(!ts.isForOfStatement(statement))return false;
    const names=new Set([field]);
    const aliases=node=>{
      if(ts.isVariableDeclaration(node)&&ts.isIdentifier(node.name)&&node.initializer&&ts.isElementAccessExpression(node.initializer)&&ts.isIdentifier(node.initializer.expression)&&names.has(node.initializer.expression.text))names.add(node.name.text);
      ts.forEachChild(node,aliases);
    };
    aliases(statement.statement);
    let mutates=false;
    const visit=node=>{
      if(ts.isBinaryExpression(node)&&node.operatorToken.kind>=ts.SyntaxKind.FirstAssignment&&node.operatorToken.kind<=ts.SyntaxKind.LastAssignment&&names.has(root(node.left)))mutates=true;
      if(assign(node,names))mutates=true;
      ts.forEachChild(node,visit);
    };
    visit(statement.statement);
    return mutates;
  }).map(node=>({start:node.getStart(tree),end:node.end}));
}
function callbacks(value,parts=[],result=[]) {
  if (typeof value==='function') result.push({path:parts,code:staticFunction(value.toString())});
  else if(value&&typeof value==='object') for(const [key,item] of Object.entries(value)) callbacks(item,[...parts,key],result);
  return result;
}
async function atomic(file,content) {
  const temp=`${file}.${process.pid}.tmp`;
  await writeFile(temp,content);
  const {rename}=await import('node:fs/promises');
  await rename(temp,file);
}
function metadata(value) {
  // Descriptions in the global inventory use the first two paragraphs.
  // Full current-language records are loaded before rendering any page.
  if (Array.isArray(value)) return value.slice(0,2).map(metadata);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key,metadata(item)]));
  return value;
}
export async function exportLocaleData(vite, root, directory) {
  await mkdir(directory,{recursive:true});
  const manifest = {};
  for (const [file,field] of localeDataSources) {
    const module = await vite.ssrLoadModule('/'+file), record = module[field];
    const id = field.toLowerCase(), locales = {};
    const functions=callbacks(record);
    for (const [locale,value] of Object.entries(record)) {
      if (!/^[a-z]{2}$/.test(locale)) throw Error('Unexpected locale data key');
      const body=JSON.stringify(value),filename = `${id}-${locale}-${sha(body)}.json`;
      await atomic(path.join(directory,filename),body);
      locales[locale] = filename;
    }
    const body=JSON.stringify(metadata(record)),meta = `${id}-metadata-${sha(body)}.json`;
    await atomic(path.join(directory,meta),body);
    manifest[file] = {field,id,meta,locales,functions,sourceSHA256:sha(await readFile(path.join(root,file),'utf8'))};
  }
  await atomic(path.join(directory,'manifest.json'),JSON.stringify(manifest));
}
export function localeDataAssets(root) {
  return {
    name:'marenetto-locale-data-assets', enforce:'pre',
    async transform(code,id,options) {
      if (options?.ssr || !localeDataSources.some(([file]) => id === path.join(root,file))) return;
      const directory = path.resolve(root,'../../generated-artifacts/editorial/locale-data');
      const manifest = JSON.parse(await readFile(path.join(directory,'manifest.json'),'utf8'));
      const entry = manifest[path.relative(root,id)];
      if (sha(code) !== entry.sourceSHA256) throw Error('Locale source changed: run the normal editorial export before serving this build.');
      const tree = ts.createSourceFile(id,code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS);
      let target;
      const visit = node => {
        if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === entry.field) target = node.initializer;
        ts.forEachChild(node,visit);
      };
      visit(tree);
      if (!target) throw Error('Locale data initializer not found: '+entry.field);
      const url = filename => `new URL(${JSON.stringify(path.relative(path.dirname(id),path.join(directory,filename)))}, import.meta.url).href`;
      const args = [JSON.stringify(entry.id),url(entry.meta),`{${Object.entries(entry.locales).map(([locale,file])=>`${JSON.stringify(locale)}:${url(file)}`).join(',')}}`];
      args.push(`[${entry.functions.map(fn=>`{path:${JSON.stringify(fn.path)},value:(${fn.code})}`).join(',')}]`);
      const edits=[{start:target.getStart(tree),end:target.end,value:`(await __publicLocaleSlot(${args.join(',')}))`},...finalizedMutations(tree,entry.field).map(range=>({...range,value:'/* Amendments already included in finalized locale data. */'}))];
      let transformed=code;
      for(const edit of edits.sort((a,b)=>b.start-a.start))transformed=transformed.slice(0,edit.start)+edit.value+transformed.slice(edit.end);
      return {
        code:`import { localeDataSlot as __publicLocaleSlot } from ${JSON.stringify(path.join(root,'src/lib/locale-data.ts'))};\n`+transformed,
        map:null,
      };
    },
  };
}
