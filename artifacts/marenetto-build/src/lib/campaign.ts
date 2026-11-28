import {approvedCampaignParams} from './campaign-params.mjs';
export {approvedCampaignParams} from './campaign-params.mjs';

export function withCampaignParams(href: string, search = typeof window === 'undefined' || document.documentElement.dataset.hydrated !== 'true' ? '' : window.location.search) {
  const target = new URL(href, typeof window === 'undefined' ? 'https://preview.invalid' : window.location.origin);
  approvedCampaignParams(search).forEach((value, key) => target.searchParams.set(key, value));
  return `${target.pathname}${target.search}${target.hash}`;
}
