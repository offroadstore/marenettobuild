import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import authorization from '../content/email-source-authorization.json' with { type: 'json' };

const root = path.resolve(import.meta.dirname, '..');
const sha = text => createHash('sha256').update(text).digest('hex');
const files = new Map(authorization.files.map(entry => [entry.file, entry]));
// Reconstruct only the exact recorded source for digests and immutable archives.
// This is not a new hashing algorithm or a general email normalization.
export function historicalEmailSource(file, source) {
  const entry = files.get(path.relative(root, path.resolve(root, file)));
  if (!entry) return source;
  if (sha(source) !== entry.after) throw Error(`Unapproved source delta: ${file}`);
  let original = source;
  for (const offset of [...entry.offsets].reverse()) {
    if (original.slice(offset, offset + authorization.to.length) !== authorization.to) throw Error(`Email position mismatch: ${file}`);
    original = original.slice(0, offset) + authorization.from + original.slice(offset + authorization.to.length);
  }
  if (sha(original) !== entry.before || original.replaceAll(authorization.from, authorization.to) !== source) throw Error(`Email authorization mismatch: ${file}`);
  return original;
}
export async function readHistoricalEmailSource(filename) {
  const absolute = path.resolve(root, filename);
  return historicalEmailSource(absolute, await readFile(absolute, 'utf8'));
}
export async function verifyEmailSources() {
  for (const file of files.keys()) await readHistoricalEmailSource(file);
  return { files: files.size, replacements: authorization.files.reduce((n, entry) => n + entry.offsets.length, 0) };
}
