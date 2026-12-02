// Roadbook SEO punto 12 (velocità): versioni WebP ridimensionate delle foto usate nelle schede
// delle quattro aree. Sono le stesse foto, solo ridotte e compresse (nessuna modifica del contenuto).
// Il src dell'<img> resta il file originale, così provenienza e descrizioni non cambiano.
const OPTIMIZED = new Set([
  '/media/articles/impresa-edile-a-cefalu.jpg',
  '/media/articles/piscine-e-laghetti-zen.jpg',
  '/media/articles/pavimenti-stampati-in-resina.jpg',
  '/media/articles/comprare-e-ristrutturare-casa-a-cefalu-guida-tecnica-ai-5-controlli-essenziali.jpg',
]);

/** srcset WebP 480/960 px per un'immagine originale, se esiste la versione ottimizzata. */
export function optimizedWebpSrcSet(src: string) {
  if (!OPTIMIZED.has(src)) return undefined;
  const base = src.replace('/media/articles/', '/media/articles/optimized/').replace(/\.jpe?g$/, '');
  return `${base}-480.webp 480w, ${base}-960.webp 960w`;
}
