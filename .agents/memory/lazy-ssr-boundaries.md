---
name: Lazy SSR boundaries
description: Avoid silent startup cycles and metadata regressions when splitting the public application.
---

Await page-module preloading inside an asynchronous startup function, not at the entry module's top level. Keep the server's complete data imports separate from browser façades.

**Why:** A lazy page can import shared exports from its own entry. Top-level awaiting that page creates an asynchronous module cycle: SSR can exit with an unsettled await, while a browser can retain plausible server HTML without ever hydrating or reporting a page error.

**How to apply:** Assert actual hydration and working controls, not only visible SSR text or an empty browser-error list. Data-only top-level fetches must remain acyclic.

The verified public metadata controller must remain authoritative after lazy pages mount.

**Why:** A legacy preview-only page effect ran after the release controller and replaced a correct WWW canonical and reciprocal alternates. Initial HTML alone did not reveal the regression.

**How to apply:** Compare canonical, hreflang, robots, structured data and visible content before and after hydration, and after navigation. Do not let page-local preview effects overwrite released metadata.

Localization data can contain formatting functions, not only strings and arrays.

**Why:** JSON serialization silently omitted a locale formatter; the public HTML looked correct but browser startup failed.

**How to apply:** Preserve trusted self-contained callbacks as statically compiled JavaScript; never evaluate function strings from runtime JSON or add unsafe-eval to compensate.

Preserve component-specific language fallbacks rather than imposing one fallback on an entire legacy edition.

**Why:** Legacy review editions combine English form controls with Italian legal fallbacks. Loading only one complete fallback left apparently correct SSR content followed by a browser failure; changing all components to the same language would change historical content.

**How to apply:** Complete the data for every fallback actually consumed before hydration. Include unsupported legacy languages in the checks, not only the thirteen commercial languages.

Extracted locale records are finalized data, not raw source initializers.

**Why:** Replacing an initializer with an already amended export and then running its original amendment statements again duplicated owner-approved service and legal paragraphs only in the browser. Titles and complete SSR still looked correct.

**How to apply:** Preserve exactly one application of source amendments, including Arabic merges, while retaining unrelated derived exports. Compare full visible text after hydration, not only headings.

Dynamic public documents must retain the complete structured-data graph already generated for their static edition.

**Why:** A dynamic response retained only company data (and sometimes a minimal article), while hydration added the website, breadcrumbs, services and visible FAQs. Headings and even all visible text remained correct, hiding a client-only SEO dependency.

**How to apply:** Compare initial and hydrated JSON-LD values as well as text. Restore the unchanged static generator rather than inventing a separate schema. Historical comparisons must retain organization/article values and verify exact static output. If a static graph omits a redundant Article.url, accept only the identical mainEntityOfPage plus identical URL#article identity, explicitly inventorying that reference normalization.

Client metadata effects can run before the page's locale gate finishes loading
its full public data. A navigation-only record is not enough to construct FAQ
schema. Page-local metadata effects must also retain the shared company graph.

**Why:** Direct SSR loads had complete data, but entering the professional network
from a homepage attempted to map missing FAQs. The resulting error boundary
then hid unrelated subsequent routes, producing many cascading audit failures.

**How to apply:** Await the existing route-data readiness before generating the
graph, cancel the pending update on route or editorial-status changes, and keep
failure exclusions intact. Diagnose the first browser failure before treating
later empty pages as independent regressions; verify a real cross-family click,
not only direct loads or navigation after the data is already cached.
