// Public projections only. The caller must first verify the active ledger.
import {readyVideo} from './video.mjs';
export const pathKey = path => { try { return decodeURIComponent(path).replace(/\/+$/, '') || '/'; } catch { return path; } };
export const matchesPath = (entry, path) => [entry.path, ...(entry.aliases ?? [])].some(p => pathKey(p) === pathKey(path));
export function publicIndex(active) {
  return active.map(entry => ({
    ...entry,
    content: {
      ...entry.content, body: '', sources: [],
      ...(entry.content.guide ? { guide: {
        episode: entry.content.guide.episode,
        technicalReview: '', editorialReview: '', languageReview: '',
        sourcesCurrent: entry.content.guide.sourcesCurrent,
        searchConsoleVerified: entry.content.guide.searchConsoleVerified, faq: [],
        videoAvailable:readyVideo(entry.content.guide.video),
      } } : {}),
    },
  }));
}
export function publicPage(active, path) {
  return publicIndex(active).map(entry => matchesPath(entry, path) ? active.find(item => item.identity === entry.identity && item.locale === entry.locale) : entry);
}
