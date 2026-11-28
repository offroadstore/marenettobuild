import { createHash } from 'node:crypto';
// Bind every public field, not just a stored hash. Never use this transport
// revision as an editorial approval digest or write it to the ledger.
export function publicRevision(active) {
  const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object' ?
    Object.fromEntries(Object.keys(value).sort().map(k => [k, canonical(value[k])])) : value;
  const entries = [...active].sort((a, b) => `${a.identity}:${a.locale}`.localeCompare(`${b.identity}:${b.locale}`));
  return createHash('sha256').update(JSON.stringify(canonical(entries))).digest('hex');
}
