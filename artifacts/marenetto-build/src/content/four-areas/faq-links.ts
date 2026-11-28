import type { EditorialActive } from '@workspace/api-client-react';
import { commercialEntries } from '@/content/commercial-release.mjs';
import type { AreaFaq } from './types';

/** Only the currently published, authorized guide can be linked. No static fallback. */
export function areaFaqLink(locale: string, reference: AreaFaq[2], active: EditorialActive[]) {
  if (!reference) return undefined;
  const available = commercialEntries(active).filter(entry => entry.id === 'permessi-ristrutturare-sicilia');
  const guide = available.find(entry => entry.locale === locale) ?? available.find(entry => entry.locale === 'it');
  if (!guide) return undefined;
  // The release registry, not user-authored URL/HTML, owns the destination.
  if (!guide.path.startsWith('/') || guide.path.startsWith('//')) return undefined;
  return { href: guide.path, label: guide.locale === locale ? reference.label : reference.italianLabel, lang: guide.locale };
}
