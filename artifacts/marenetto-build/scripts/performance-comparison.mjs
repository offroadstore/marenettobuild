import { createHash } from 'node:crypto';

const scripts=/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
const stable=value=>Array.isArray(value)?value.map(stable):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,stable(value[key])])):value;
const key=value=>JSON.stringify(stable(value));
const schemas=html=>[...html.matchAll(scripts)].map(match=>JSON.parse(match[1]));
export function compareSchemas(before,after,staticHTML) {
  const old=schemas(before),current=schemas(after),expected=schemas(staticHTML);
  const oldNodes=old.flatMap(doc=>doc['@graph']??[]),newNodes=current.flatMap(doc=>doc['@graph']??[]);
  const equivalentArticleURLReferences=[];
  const corresponding=node=>newNodes.find(candidate=>node['@id']?candidate['@id']===node['@id']:candidate['@type']===node['@type']);
  const promotion=old.length>0&&current.length===1&&
    old.every(doc=>key(Object.keys(doc).sort())===key(['@context','@graph'])&&doc['@context']===current[0]['@context']&&Array.isArray(doc['@graph']))&&
    oldNodes.some(node=>node['@type']==='GeneralContractor')&&
    oldNodes.every(node=>{
      const target=corresponding(node);
      if(!target)return false;
      if(node['@type']==='GeneralContractor')return key(node)===key(target);
      return node['@type']==='Article'&&Object.keys(node).every(field=>{
        if(key(node[field])===key(target[field]))return true;
        // The existing Arabic static graph identifies the same page through
        // mainEntityOfPage and the identical #article ID, without a duplicate
        // url property. Accept only that exact redundant reference, never a
        // different URL, headline, language, date, image or other field.
        if(field==='url'&&target.url===undefined&&node.url===target.mainEntityOfPage&&target['@id']===node.url+'#article'){
          equivalentArticleURLReferences.push(node.url);return true;
        }
        return false;
      });
    })&&key(current)===key(expected)&&key(old)!==key(current);
  if(key(old)!==key(current)&&!promotion)return {before,after,promoted:[]};
  // Script position and JSON object-key order carry no structured-data meaning.
  // An additive restoration is accepted ONLY against the unchanged static
  // schema generator's complete output, retaining the original organization.
  const marker=`<!--audit-jsonld:${createHash('sha256').update(key(current)).digest('hex')}-->`;
  const replace=html=>html.replace(scripts,'').replace('</head>',marker+'</head>');
  return {before:replace(before),after:replace(after),promoted:promotion?newNodes.filter(node=>!oldNodes.some(previous=>key(previous)===key(node))).map(node=>node['@type']):[],equivalentArticleURLReferences:promotion?equivalentArticleURLReferences:[]};
}
export function normalizeGeneratedIds(html) {
  const ids=new Map();
  return html.replace(/<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>|<[a-zA-Z][^>]*>/g,tag=>{
    if(/^<(?:script|style)\b/i.test(tag))return tag;
    return tag.replace(/(\s(?:id|for|aria-labelledby|aria-describedby|aria-controls|aria-owns|aria-activedescendant|headers|href)=")([^"]*)"/g,(all,prefix,value)=>
      prefix+value.replace(/«R[0-9a-z]+(?:H[0-9]+)?»/g,id=>{
        if(!ids.has(id))ids.set(id,`«AUDIT${ids.size}»`);
        return ids.get(id);
      })+'"');
  });
}
