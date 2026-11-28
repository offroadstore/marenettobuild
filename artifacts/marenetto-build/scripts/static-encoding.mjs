import { readFile } from 'node:fs/promises';
import Negotiator from 'negotiator';
import { encodingRequest } from '../../../lib/http-transport/index.mjs';
export async function staticEncoding(req, res, filename) {
  const encoding = new Negotiator(encodingRequest(req)).encoding(['br','gzip','identity']);
  if (!encoding || encoding === 'identity') return undefined;
  let bytes;
  try { bytes = await readFile(filename + (encoding === 'br' ? '.br' : '.gz')); }
  catch (error) { if (error.code === 'ENOENT') return undefined; throw error; }
  res.setHeader('Content-Encoding', encoding);
  const vary = String(res.getHeader('Vary') ?? '').split(',').map(value => value.trim()).filter(Boolean);
  if (!vary.some(value => value.toLowerCase() === 'accept-encoding')) vary.push('Accept-Encoding');
  res.setHeader('Vary', vary.join(', '));
  res.setHeader('Content-Length', bytes.length);
  return bytes;
}
