// Test-only router: the standalone HTML handler is not the artifact gateway.
// Use explicit synthetic images for immutable media routes: these regressions
// test hydration, not the availability of a separately running API/App Storage.
// Never proxy lead, authentication or private-file operations from this suite.
import { createServer, request } from 'node:http';
import { publicRevision } from '../../../lib/editorial-public/revision.mjs';

const port = Number(process.env.PORT ?? 4188);
const staticPort = port + 1;
process.env.PORT = String(staticPort);
// Archival regressions exercise the immutable pre-CMS baseline, not whichever
// revisions happen to be activated in the shared development database today.
// Series activation/withdrawal is tested separately against explicit snapshots.
process.env.EDITORIAL_API_ORIGIN = `http://127.0.0.1:${port}`;
await import('../scripts/serve-seo.mjs');

createServer((req, res) => {
  let pathname;
  try { pathname = new URL(req.url, 'http://localhost').pathname; }
  catch { res.writeHead(400); res.end(); return; }
  if (['GET', 'HEAD'].includes(req.method) && pathname === '/api/editorial/active') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : '[]');
    return;
  }
  if (['GET', 'HEAD'].includes(req.method) && pathname === '/api/editorial/public') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : JSON.stringify({ revision: publicRevision([]), active: [] }));
    return;
  }
  // This standalone test gateway has no /api artifact routing. Keep Places
  // credential-free in route regressions instead of hitting the static server
  // (404) or forwarding to a possibly configured, billable Google integration.
  if (['GET', 'HEAD'].includes(req.method) && pathname === '/api/google-reviews') {
    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Cache-Control': 'private, no-store, max-age=0',
      'CDN-Cache-Control': 'no-store',
    });
    res.end(req.method === 'HEAD' ? undefined : '{"data":null}');
    return;
  }
  const publicImage = ['GET', 'HEAD'].includes(req.method)
    && (/^\/api\/historical-media\/[a-f0-9]{64}\.(?:png|jpe?g|webp|gif)$/.test(pathname)
      || /^\/api\/network-media\/[a-z]+-[0-2]-[a-f0-9]{16}-(?:480|800|1024|1280)\.webp$/.test(pathname));
  if (publicImage) {
    const image = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#e9e6df"/><text x="40" y="300" fill="#555" font-size="22">Synthetic public-media test fixture</text></svg>';
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml', 'Cache-Control': 'no-store',
      'X-Test-Fixture': 'synthetic-public-image',
    });
    res.end(req.method === 'HEAD' ? undefined : image);
    return;
  }
  const targetPort = staticPort;
  const headers = { ...req.headers, host: `127.0.0.1:${targetPort}` };
  delete headers.authorization;
  delete headers.cookie;
  const upstream = request({
    hostname: '127.0.0.1', port: targetPort,
    method: req.method, path: req.url, headers,
  }, response => {
    res.writeHead(response.statusCode ?? 502, response.headers);
    response.pipe(res);
  });
  upstream.on('error', () => {
    if (!res.headersSent) res.writeHead(502);
    res.end('Test preview upstream unavailable');
  });
  req.pipe(upstream);
}).listen(port, '127.0.0.1', () => {
  console.log(`Test-only preview gateway listening on ${port}`);
});
