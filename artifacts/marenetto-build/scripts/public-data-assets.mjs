import path from 'node:path';
import { readFile } from 'node:fs/promises';

// These are global route/approval metadata, not executable code or manuscripts.
// Keep their original bytes and semantics; SSR always imports the sources.
const files = new Set([
  'src/content/historical/index.json',
  'src/content/historical-editorial/manifest.json',
  'src/content/commercial-release-index.json',
  'src/content/series-release-index.json',
  'src/localization/phase2/inventory.json',
  'src/localization/edition-approvals.json',
  'src/localization/public-pages.json',
]);
export function publicDataAssets(root) {
  const prefix = '\0marenetto-public-data:';
  let build=false;
  return {
    name: 'marenetto-public-data-assets', enforce: 'pre',
    configResolved(config) { build=config.command==='build'; },
    async resolveId(source, importer, options) {
      if (options?.ssr || source.includes('?') || !importer || importer.startsWith(prefix)) return;
      const resolved = await this.resolve(source, importer, { skipSelf: true });
      if (resolved && files.has(path.relative(root, resolved.id))) return prefix + resolved.id + '.mjs';
    },
    async load(id) {
      if (!id.startsWith(prefix)) return;
      const filename = id.slice(prefix.length, -4);
      if(build && filename===path.join(root,'src/content/commercial-release-index.json')) {
        const data=JSON.parse(await readFile(filename,'utf8')),details=[];
        for(const [index,record] of data.records.entries()) {
          if(!record.presentation?.body)continue;
          const reference=this.emitFile({type:'asset',name:`presentation-${index}.json`,source:JSON.stringify(record.presentation)});
          details.push(`{index:${index},url:import.meta.ROLLUP_FILE_URL_${reference}}`);
          delete record.presentation.body;
          delete record.presentation.faq;
        }
        const reference=this.emitFile({type:'asset',name:'commercial-metadata.json',source:JSON.stringify(data)});
        return `import {registerPageData} from ${JSON.stringify(path.join(root,'src/lib/page-data.ts'))};
const response=await fetch(import.meta.ROLLUP_FILE_URL_${reference});
if(!response.ok)throw Error('Indice pubblico non disponibile');
const data=await response.json();
registerPageData(data,[${details.join(',')}]);
export default data;`;
      }
      return `import url from ${JSON.stringify(filename + '?url')};
const response = await fetch(url);
if (!response.ok) throw Error('Metadati pubblici non disponibili: '+response.status);
const data = await response.json();
export default data;`;
    },
  };
}
