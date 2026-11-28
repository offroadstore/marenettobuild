import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { setWebSecurityHeaders } from './security-policy.mjs';
import { withFontPreload } from './font-preloads.mjs';
import { canonicalRedirect, publicHost, indexingEnabled, PUBLIC_ROBOTS, PUBLIC_ORIGIN, publicEditions, publicDocument, releaseSitemap } from './public-release.mjs';
import { resolveRoute, redirectQuery } from './seo-document.mjs';
import { readActiveEditorial, editorialDocument, editorialUnavailableHTML, withEditorialSnapshot, key } from './editorial-http.mjs';
import { blockedPublicLocale, render, companyStructuredData } from '../dist/server/entry-server.mjs';
import { llmsDocument } from './llms-document.mjs';
import { siteIconResources } from './site-icons.mjs';
import { releaseReadiness } from './release-readiness.mjs';
import { seriesRedirect } from '../src/content/series-redirects.mjs';
import compression from 'compression';
import { staticEncoding } from './static-encoding.mjs';
import { headCompression, compressibleMime } from '../../../lib/http-transport/index.mjs';
import {approvedCampaignParams} from '../src/lib/campaign-params.mjs';

const root = path.resolve(import.meta.dirname, '../dist/public');
const manifest = JSON.parse(await readFile(path.join(root, 'route-manifest.json'), 'utf8'));
const editions = Object.keys(manifest.pages).map(path => ({ path }));
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2' };
// Production indexing requires both the explicit Configuration and canonical host.
const compress = headCompression(compression({ threshold: 0, filter:(req,res)=>compressibleMime(req,res)&&compression.filter(req,res), brotli: { zlib: { params: { 1: 4 } } } }));
export const server = createServer((req, res) => compress(req, res, () => handleRequest(req, res)));
async function handleRequest(req, res) {
  setWebSecurityHeaders(res);
  if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
     if (pathname.replace(/\/+$/, '') === '/contatos') {
       const target = publicHost(req) === 'marenettobuild.com' ? PUBLIC_ORIGIN + '/pt/contatti/' : '/pt/contatti/';
       res.writeHead(301, { Location: target + url.search, 'Cache-Control': 'no-cache' });
       return res.end();
     }
    const migrated=seriesRedirect(pathname);
    if(migrated) {
      // Only this explicit migration uses 301; unrelated historical redirects
      // keep their existing status. Browsers inherit the original fragment.
      const target=publicHost(req)==='marenettobuild.com'?PUBLIC_ORIGIN+migrated:migrated;
      res.writeHead(301,{Location:target+url.search,'Cache-Control':'no-cache'});
      return res.end();
    }
    // Defence in depth: generated maps and technical asset notes are not public.
    if (/(?:\.map|\/README(?:\.md)?)$/i.test(pathname)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(req.method === 'HEAD' ? undefined : 'Not found');
    }
    const destination = canonicalRedirect(req, manifest);
    if (destination) {
      const hostRedirect = publicHost(req) === 'marenettobuild.com' ||
        String(req.headers['x-forwarded-proto'] ?? 'https').split(',')[0].trim() === 'http';
      res.writeHead(hostRedirect ? 301 : 308, { Location: destination, 'Cache-Control': 'no-cache' });
      return res.end();
    }
    const released = indexingEnabled(req);
     if (pathname === '/__release-readiness') {
       const active = await readActiveEditorial('/');
       const result = releaseReadiness(manifest, active);
       const homepage = result.ready ? await render('/', 'it', active) : undefined;
       result.ready = result.ready && Boolean(homepage?.body?.includes('<h1'));
       res.writeHead(result.ready ? 200 : 503, { 'Content-Type':'application/json', 'Cache-Control':'no-store' });
       return res.end(req.method === 'HEAD' ? undefined : JSON.stringify(result));
     }
    // Permanent ownership proof: exact static response, outside page/locale routing.
    if (pathname === '/googledaf4e170f04727ce.html') {
      const content = await readFile(path.join(root, 'googledaf4e170f04727ce.html'), 'utf8');
      if (released) res.removeHeader('X-Robots-Tag');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
      return res.end(req.method === 'HEAD' ? undefined : content.trimEnd());
    }
    let releaseEntries;
    // Final status and verified editorial state govern indexing, including
    // errors and withdrawn articles. Preview documents stay noindex.
    const writeHead = res.writeHead.bind(res);
    res.writeHead = function (status, ...args) {
      const suppliedHeaders = args.find(value => value && typeof value === 'object');
      const contentType = suppliedHeaders?.['Content-Type'] ?? res.getHeader('Content-Type');
      const publicResource = /^\/(?:media|brand)\//.test(pathname) ||
        (siteIconResources.has(pathname) || ['/robots.txt', '/sitemap.xml', '/llms.txt'].includes(pathname));
      if (released && status === 200 && (publicResource ||
        (String(contentType ?? '').startsWith('text/html') && releaseEntries?.some(e => e.path === pathname)))) {
         if (publicResource) res.removeHeader('X-Robots-Tag');
         else res.setHeader('X-Robots-Tag', 'index, follow');
      }
      return writeHead(status, ...args);
    };
    const end = res.end.bind(res);
    res.end = function (content, ...args) {
      if (released && res.statusCode === 200 && String(res.getHeader('Content-Type') ?? '').startsWith('text/html')) {
        const edition = releaseEntries?.find(e => e.path === pathname);
        if (edition && content !== undefined) {
          content = publicDocument(content, edition, releaseEntries, companyStructuredData(PUBLIC_ORIGIN));
        } else if (content !== undefined) {
          // The marker enables host-scoped client routing, not indexing of this
          // private/duplicate document. Its noindex headers and meta stay intact.
          content = String(content).replace('<html ', '<html data-public-indexing="true" ');
        }
      }
      return end(content, ...args);
    };
    const icon = siteIconResources.get(pathname);
    if (icon) {
      const bytes = await readFile(path.join(root, pathname.slice(1)));
      res.writeHead(200, { 'Content-Type': icon.type, 'Content-Length': bytes.length, 'Cache-Control': icon.cache });
      return res.end(req.method === 'HEAD' ? undefined : bytes);
    }
    if (pathname === '/robots.txt') {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' });
      return res.end(req.method === 'HEAD' ? undefined : released ? PUBLIC_ROBOTS : 'User-agent: *\nDisallow: /\n');
    }
    if (pathname === '/sitemap.xml' && released) {
      const active = await readActiveEditorial();
      res.writeHead(200, { 'Content-Type': 'application/xml', 'Cache-Control': 'no-cache' });
      return res.end(req.method === 'HEAD' ? undefined : releaseSitemap(publicEditions(manifest, active)));
    }
    if (pathname === '/llms.txt') {
      const active = await readActiveEditorial();
      const text = llmsDocument(companyStructuredData(PUBLIC_ORIGIN), publicEditions(manifest, active), PUBLIC_ORIGIN);
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' });
      return res.end(req.method === 'HEAD' ? undefined : text);
    }
    const blockedLocale = blockedPublicLocale(pathname);
    if (blockedLocale) {
      const content = await readFile(path.join(root, manifest.errors[blockedLocale] ?? '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
      return res.end(req.method === 'HEAD' ? undefined : content);
    }
    let verifiedActive;
    const asset = pathname === '/owner-demo' || /^\/(?:assets|media|brand|fonts|documents|internal|sign-in|sign-up|api)(?:\/|$)/.test(pathname) || /\.[a-z0-9]+$/i.test(pathname);
    if (!asset) {
      const active = await readActiveEditorial(pathname);
      verifiedActive = active;
      releaseEntries = publicEditions(manifest, active);
      const live = active.find(e => [e.path,...(e.aliases ?? [])].some(path => key(path) === key(pathname)));
      const existing = Object.values(manifest.editions ?? {}).find(e => key(e.path) === key(pathname));
      const dynamicLibrary = existing && ['articles','guides','search'].includes(existing.id) && active.some(e => e.kind === 'article' && e.locale === existing.locale);
      const campaignPage=approvedCampaignParams(url.search).size>0&&existing&&!manifest.heldPages?.[key(pathname)]&&!manifest.heldFeeds?.[key(pathname)];
      if ((active.length && (live || (existing && (!manifest.heldPages?.[key(pathname)] || dynamicLibrary))))||campaignPage) {
        const locale = live?.locale ?? existing.locale;
        const rendered = await render(pathname, locale, active,url.search);
        const template = await readFile(path.join(root,'private-shell.html'),'utf8');
        const status = live?.revisionId === 'withdrawn' ? 404 : 200;
        const edition = live ?? { ...existing, content: { seoTitle: existing.title, seoDescription: existing.description } };
        res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        return res.end(req.method === 'HEAD' ? undefined : editorialDocument(template, rendered, edition, active, status));
      }
    }
    const holding = manifest.heldPages?.[pathname.replace(/\/+$/, '')];
    if (holding) {
      const content = await readFile(path.join(root, holding));
      res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8', 'Retry-After': '86400' });
      return res.end(req.method === 'HEAD' ? undefined : withEditorialSnapshot(content.toString('utf8'), verifiedActive));
    }
    if (manifest.heldFeeds?.[pathname.replace(/\/+$/, '')]) {
      res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8', 'Retry-After': '86400' });
      return res.end(req.method === 'HEAD' ? undefined : 'Feed temporaneamente in attesa di conferma dei contenuti.');
    }
    const feed = manifest.feeds?.[pathname.replace(/\/+$/, '')];
    if (feed) {
      const bytes = await readFile(path.join(root, feed));
      res.writeHead(200, { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'no-cache' });
      return res.end(req.method === 'HEAD' ? undefined : bytes);
    }
    const route = resolveRoute(pathname, editions, manifest.redirects);
    if (route.status === 308) {
      res.writeHead(308, { Location: `${route.target}${redirectQuery(url.search, route.target)}`, 'Cache-Control': 'no-cache' });
      return res.end();
    }
    let file;
    let status = route.status;
    if (route.edition) file = manifest.pages[route.edition.path];
    else if (/^\/(internal|sign-in|sign-up)(\/|$)/.test(pathname) || pathname === '/owner-demo') { file = 'private-shell.html'; status = 200; }
    else if (/^\/(?:assets|media|brand|fonts|documents)\//.test(pathname) || ['/favicon.svg', '/robots.txt', '/sitemap.xml', '/llms.txt'].includes(pathname)) {
      file = pathname.slice(1);
      status = 200;
    } else file = status === 410 ? '410.html' : manifest.errors[pathname.split('/')[1]] ?? '404.html';
    const filename = path.resolve(root, file);
    if (!filename.startsWith(`${root}/`)) { res.writeHead(404); return res.end(); }
    let content;
    try { if (!(await stat(filename)).isFile()) throw new Error('Not a file'); content = await readFile(filename); }
    catch { status = 404; file = '404.html'; content = await readFile(path.join(root, file)); }
    if (status === 200 && file.startsWith('assets/') && /\.(?:js|css|json|svg|xml)$/.test(file)) {
      content = await staticEncoding(req, res, filename) ?? content;
      if (!res.hasHeader('Content-Encoding')) res.setHeader('Content-Length',content.length);
    }
    res.writeHead(status, {
      'Content-Type': mime[path.extname(file)] ?? 'application/octet-stream',
      'Cache-Control': file.startsWith('assets/') ? 'public, max-age=31536000, immutable' : file.startsWith('media/') ? 'public, max-age=86400' : 'no-cache',
    });
    if (verifiedActive && file.endsWith('.html')) content = withEditorialSnapshot(content.toString('utf8'), verifiedActive);
    if (file === 'private-shell.html') content = withFontPreload(content.toString('utf8'), 'it', pathname);
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch (error) {
    if (error.code === 'EDITORIAL_UNAVAILABLE') {
      res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '30' });
      return res.end(req.method === 'HEAD' ? undefined : editorialUnavailableHTML);
    }
    const malformed = error instanceof URIError;
    // Do not log query strings, headers or personal fields from requests.
    console.error('Preview HTTP request failed', { name: error.name, code: error.code ?? null });
    res.writeHead(malformed ? 400 : 500);
    res.end(malformed ? 'Bad request' : 'Internal server error');
  }
}
if (!process.env.PORT || !Number.isInteger(Number(process.env.PORT))) throw new Error('A valid PORT is required.');
server.listen(Number(process.env.PORT), '0.0.0.0', () => console.log(`HTTP handler listening on ${process.env.PORT}; canonical indexing ${process.env.MARENETTO_PUBLIC_INDEXING === 'true' ? 'enabled on WWW only' : 'disabled'}`));
