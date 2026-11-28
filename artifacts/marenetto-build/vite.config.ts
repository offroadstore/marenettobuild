import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import ts from 'typescript';
import { defineConfig } from 'vite';

import { seoPreviewPlugin } from './scripts/seo-vite-plugin.mjs';
import { validatePublicHosts } from './scripts/public-host-policy.mjs';
import publicHosts from './src/config/public-hosts.json';
import { mkdir, writeFile } from 'node:fs/promises';
import { publicDataAssets } from './scripts/public-data-assets.mjs';
import { localeDataAssets } from './scripts/locale-data-assets.mjs';
import { networkServer } from './scripts/network-server-plugin.mjs';

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    'PORT environment variable is required but was not provided.',
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH;

function localizationDraftPlugin() {
  return {
    name: 'marenetto-localization-drafts',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      if (!id.endsWith('/src/App.tsx')) return null;

      const source = ts.createSourceFile(id, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const transformer: ts.TransformerFactory<ts.SourceFile> = context => root => {
        const visit = (node: ts.Node): ts.Node => {
          if (ts.isConditionalExpression(node)) {
            const condition = node.condition.getText(source).replace(/\s+/g, '');
            const italianOnTrue = condition === 'it' || condition === "lang==='it'";
            if (italianOnTrue) {
              const branchText = (branch: ts.Node) => {
                const texts: string[] = [];
                const collect = (child: ts.Node) => {
                  if (ts.isStringLiteral(child) || ts.isNoSubstitutionTemplateLiteral(child)) texts.push(child.text);
                  if (ts.isJsxText(child)) texts.push(child.text);
                  ts.forEachChild(child, collect);
                };
                collect(branch);
                return texts.map(text => text.trim()).filter(Boolean);
              };
              const allText = [...branchText(node.whenTrue), ...branchText(node.whenFalse)];
              const codeOnly = allText.length > 0 && allText.every(text =>
                /^[a-z]{2}(?:[-_][a-zA-Z]{2,3})?$/.test(text) || /^[A-Z]{2}$/.test(text),
              );
              if (allText.length > 0 && !codeOnly) {
                return ts.factory.createCallExpression(
                  ts.factory.createIdentifier('__localizeChoice'),
                  undefined,
                  [ts.factory.createIdentifier('lang'), ts.visitNode(node.whenTrue, visit) as ts.Expression, ts.visitNode(node.whenFalse, visit) as ts.Expression],
                );
              }
            }
          }
          return ts.visitEachChild(node, visit, context);
        };
        return ts.visitNode(root, visit) as ts.SourceFile;
      };
      const result = ts.transform(source, [transformer]);
      const transformed = ts.createPrinter().printFile(result.transformed[0]);
      result.dispose();
      return {
        code: `import { localizeChoice as __localizeChoice } from './localization/runtime';\n${transformed}`,
        map: null,
      };
    },
  };
}

export default defineConfig(async ({ command, mode }) => {
  validatePublicHosts(publicHosts);
  return {
  base: basePath,
  // Concurrent route validation and the managed preview must not overwrite
  // each other's optimized React runtime (development vs SSR production).
  cacheDir: path.resolve(import.meta.dirname, `node_modules/.vite/${port}`),
  plugins: [
    networkServer(import.meta.dirname),
    publicDataAssets(import.meta.dirname),
    localeDataAssets(import.meta.dirname),
    {
      name: 'public-chunk-evidence',
      async generateBundle(options, bundle) {
        const directory = path.resolve(import.meta.dirname, '../../generated-artifacts/performance');
        await mkdir(directory, { recursive: true });
        await writeFile(path.join(directory, options.entryFileNames === 'entry-server.mjs' ? 'server-chunks.json' : 'client-chunks.json'), JSON.stringify(Object.values(bundle).filter(item => item.type === 'chunk').map(chunk => ({
          file: chunk.fileName, entry: chunk.isEntry, imports: chunk.imports, dynamicImports: chunk.dynamicImports,
          modules: Object.entries(chunk.modules).map(([file, value]) => ({ file: path.relative(import.meta.dirname, file), bytes: value.renderedLength })).sort((a, b) => b.bytes - a.bytes),
        })), null, 2));
      },
    },
    seoPreviewPlugin(),
    localizationDraftPlugin(),
    react(),
    tailwindcss({ optimize: false }),
    ...(command === 'serve' && mode !== 'production' && process.env.NODE_ENV !== 'production' &&
    process.env.REPL_ID !== undefined
      ? [
          await import('@replit/vite-plugin-runtime-error-modal').then((m) =>
            m.default(),
          ),
          await import('@replit/vite-plugin-cartographer').then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, '..'),
            }),
          ),
          await import('@replit/vite-plugin-dev-banner').then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(
        import.meta.dirname,
        '..',
        '..',
        'attached_assets',
      ),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    // JSON is fetched as data under connect-src 'self'; never turn a small
    // record into a data: fetch that would require weakening the CSP.
    assetsInlineLimit: (filename) => filename.endsWith('.json') ? false : undefined,
    target: 'esnext',
    cssCodeSplit: false,
    // Never publish client source code or debugging maps.
    sourcemap: false,
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Keep the authentication dependency intact and auditable, rather than
        // replacing its internal environment handling or provider strings.
        onlyExplicitManualChunks: true,
        manualChunks(id: string) {
          if (id.includes('/node_modules/@clerk/')) return 'clerk-vendor';
          // Let Rollup keep private-only dependencies out of shared chunks.
          if (/\/node_modules\/(?:\.pnpm\/[^/]+\/node_modules\/)?(?:react|react-dom|scheduler)\//.test(id)) return 'react-vendor';
        },
      },
    },
  },
  server: {
    proxy: {
      '/api/editorial/active': { target: process.env.EDITORIAL_API_ORIGIN ?? 'http://localhost:80', changeOrigin: true },
      '/api/editorial/public': { target: process.env.EDITORIAL_API_ORIGIN ?? 'http://localhost:80', changeOrigin: true },
    },
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  };
});
