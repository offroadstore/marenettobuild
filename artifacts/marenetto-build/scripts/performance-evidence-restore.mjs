import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
const directory = path.resolve(process.argv[2] ?? '');
const destination = process.argv[3] ? path.resolve(process.argv[3]) : null;
const manifest = JSON.parse(await readFile(path.join(directory, 'manifest.json'), 'utf8'));
if (manifest.format !== 'lossless-serialized-state-deduplication-v1' || !Array.isArray(manifest.records)) throw Error('Unsupported evidence archive');
let checked = 0;
for (const item of manifest.records) {
  if (!/^records\/(?:live-before|candidate-before|candidate-pre-schema|candidate-after)\/[a-f0-9]{64}\.json$/.test(item.file)) throw Error('Unsafe record path');
  const record = JSON.parse(await readFile(path.join(directory, item.file), 'utf8'));
  if (record.blob !== null && !/^[a-f0-9]{64}$/.test(record.blob)) throw Error('Unsafe blob path');
  const blob = record.blob ? await readFile(path.join(directory, 'blobs', record.blob + '.txt'), 'utf8') : '';
  const original = Buffer.from(record.prefix + blob + record.suffix, 'utf8');
  const actual = createHash('sha256').update(original).digest('hex');
  if (actual !== record.originalSHA256 || original.length !== record.originalBytes || actual !== item.originalSHA256) throw Error('Evidence mismatch: ' + item.file);
  if (destination) {
    const output = path.join(destination, item.file);
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, original);
  }
  checked++;
}
console.log(JSON.stringify({ checked, destination, integrity: 'all original UTF-8 bytes verified' }));
