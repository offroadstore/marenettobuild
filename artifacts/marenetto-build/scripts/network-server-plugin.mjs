import path from 'node:path';
export function networkServer(root) {
  return {
    name:'marenetto-network-server', enforce:'pre',
    transform(_code,id,options) {
      if (!(options?.ssr || this.environment?.name === 'ssr')) return;
      if (id.split('?')[0] === path.join(root,'src/content/network/index.ts')) return {
        code:"export * from './server';",map:null,
      };
    },
  };
}
