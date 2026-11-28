import * as source from './source';
export * from './source';
// Static SSR imports avoid a top-level-await cycle in the production bundle.
export const loadNetworkSource = async () => source;
export const loadNetworkForPath = async (_path: string) => {};
export const networkReadyForPath = (_path: string) => true;
