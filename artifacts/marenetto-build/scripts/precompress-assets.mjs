import { readFile, writeFile, readdir } from 'node:fs/promises';
import { brotliCompress, gzip, constants } from 'node:zlib';
import { promisify } from 'node:util';
const br = promisify(brotliCompress), gz = promisify(gzip);
export async function precompressAssets(directory) {
  const files = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const file = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir);
      if (entry.isDirectory()) await walk(file);
      else if (/\.(?:js|css|json|svg|xml)$/.test(entry.name)) files.push(file);
    }
  }
  await walk(directory);
  await Promise.all(Array.from({ length: 2 }, async () => {
    while (files.length) {
      const file = files.shift(), bytes = await readFile(file);
      const [brotli, zipped] = await Promise.all([
        br(bytes, { params: { [constants.BROTLI_PARAM_QUALITY]: 11, [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_TEXT } }),
        gz(bytes, { level: 9 }),
      ]);
      await writeFile(new URL(file.href + '.br'), brotli);
      await writeFile(new URL(file.href + '.gz'), zipped);
    }
  }));
}
