// Navigation, eligibility, visible dates and image alternatives used by cards
// and Atelier are exported. Those public image labels are not article bodies.
// No body, review manuscript, approval evidence or private revision is copied.
export function networkRuntimeMetadata(network) {
  const copy = Object.fromEntries(network.NETWORK_LOCALES.map(locale => {
    const { articles, ...shared } = network.networkCopy(locale);
    return [locale, { ...shared, articles: Object.fromEntries(Object.entries(articles).map(([id, article]) => [id, {
      slug: article.slug, title: article.title, seoTitle: article.seoTitle, description: article.description,imageAlts:article.imageAlts,
    }])) }];
  }));
  return {
    pages: network.NETWORK_PAGES, publicPages: network.NETWORK_PUBLIC_PAGES, copy,
    images: network.networkImageInventory.map(({ prompt, reviewEvidence, ...image }) => ({ ...image, prompt: '' })),
    reviews: Object.fromEntries(Object.entries(network.networkReviews).map(([id, { createdAt, modifiedAt, publishedAt }]) => [id, { createdAt, modifiedAt, publishedAt }])),
    related: Object.fromEntries(network.NETWORK_IDS.map(id => [id, network.networkRelated(id)])),
  };
}
