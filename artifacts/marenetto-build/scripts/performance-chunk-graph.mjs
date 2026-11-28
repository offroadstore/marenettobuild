import {readFile,writeFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';

const root=path.resolve(import.meta.dirname,'..'),assets=path.join(root,'dist/public/assets');
const nodes=[];
for(const name of await readdir(assets)){
  if(!name.endsWith('.js'))continue;
  const source=await readFile(path.join(assets,name),'utf8'),imports=[],dynamicImports=[];
  const tree=ts.createSourceFile(name,source,ts.ScriptTarget.Latest,false,ts.ScriptKind.JS);
  const visit=node=>{
    if((ts.isImportDeclaration(node)||ts.isExportDeclaration(node))&&node.moduleSpecifier&&ts.isStringLiteral(node.moduleSpecifier))imports.push(node.moduleSpecifier.text);
    if(ts.isCallExpression(node)&&node.expression.kind===ts.SyntaxKind.ImportKeyword&&node.arguments[0]&&ts.isStringLiteral(node.arguments[0]))dynamicImports.push(node.arguments[0].text);
    ts.forEachChild(node,visit);
  };visit(tree);
  const size=async suffix=>(await stat(path.join(assets,name+suffix)).catch(()=>({size:0}))).size;
  nodes.push({file:'/assets/'+name,rawBytes:Buffer.byteLength(source),brotliBytes:await size('.br'),gzipBytes:await size('.gz'),imports,dynamicImports});
}
const browser=JSON.parse(await readFile(path.resolve(root,'../../generated-artifacts/performance/candidate-after/browser.json'),'utf8'));
const observed=browser.map(page=>{
  const scripts=page.network.filter(row=>row.type==='Script'||/javascript|ecmascript/.test(row.mime??'')||/\.m?js$/.test(new URL(row.url).pathname));
  const files=scripts.map(row=>new URL(row.url).pathname);
  return{path:page.path,files,transferredBytes:scripts.reduce((sum,row)=>sum+row.transferredBytes,0),
    forbiddenInitialFiles:files.filter(file=>/PrivateProvider-|internal-surfaces-|clerk/i.test(file)),
    catalogScripts:files.filter(file=>/\/(?:it|en|de|fr|es|nl|pt|pl|ru|sv|no|da|ar)-/.test(file))};
});
const output={at:new Date().toISOString(),method:'AST degli import ES effettivi dei chunk produttivi; richieste osservate fino a networkidle + 35 s',nodes,observed};
await writeFile(path.resolve(root,'../../generated-artifacts/performance/delivery/client-chunks.json'),JSON.stringify(output,null,2));
if(observed.some(page=>page.forbiddenInitialFiles.length))throw Error('Dipendenze riservate nel caricamento iniziale');
console.log(JSON.stringify({chunks:nodes.length,observed},null,2));
