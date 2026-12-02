import { Router, type IRouter, type Request, type Response, type NextFunction } from 'express';
import { randomUUID } from 'node:crypto';
import { CreateEditorialBody, SaveEditorialBody, ActEditorialBody, ListEditorialResponse, GetEditorialResponse, GetActiveEditorialResponse, type EditorialActive } from '@workspace/api-zod';
import { requireInternalAccess, requirePermission } from '../middlewares/internalAccess';
import { EditorialError, revision, transition, validateContent, publicContent, reviewedRevision, event } from '../lib/editorial-content';
import { ensureEditorial, editorialLocales, allRows, publicRows, detail, getRow, normalizedPath, reservedPath, isCatalogPath, sourceFor, summary, withEditorialLock, type Row } from '../lib/editorial-store';
import { assertNetworkActivation, publicEditionPath, editorialStateKey } from '../lib/editorial-store';
import { publicIndex, publicPage } from '../../../../lib/editorial-public/index.mjs';
import { publicRevision } from '../../../../lib/editorial-public/revision.mjs';

const router: IRouter = Router();
const handler = (fn: (req: Request, res: Response) => Promise<void>) => async (req: Request, res: Response, _next: NextFunction): Promise<void> => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  try { await ensureEditorial(); await fn(req, res); }
  catch (error) {
    if (error instanceof EditorialError) { res.status(error.status).json({ error: error.message }); return; }
    if ((error as {code?: string}).code === '23505') { res.status(409).json({ error: 'Questo percorso o questa edizione esiste già.' }); return; }
    req.log.error({ name: error instanceof Error ? error.name : 'Error' }, 'Editorial operation failed');
    res.status(503).json({ error: 'Archivio editoriale non disponibile. Verificare database e migrazione editoriale; nessun salvataggio simulato.' });
  }
};
async function activeSnapshot() {
  const rows = await publicRows();
  const active = rows.flatMap<EditorialActive>(row => {
    const rev = row.data.revisions.find(rev => rev.id === row.data.activeRevisionId);
    const path = publicEditionPath(row);
    const activation = rev && [...row.data.events].reverse().find(event => event.action === 'activate' && event.revisionId === rev.id && event.hash === rev.hash);
    return rev ? [{ aliases: row.data.aliases ?? [], identity: row.identity, locale: row.locale, path, kind: row.kind, revisionId: rev.id, content: publicContent(rev.content),
      revisionCreatedAt: rev.createdAt, revisionHash: rev.hash, sourceHash: rev.sourceHash,
      indexingAuthorized: true, // publicRows verified exact approval/activation; not an account-verification claim.
      ...(activation ? { activatedAt: activation.at } : {}),
    }] : row.data.withdrawn ? [{ aliases: row.data.aliases ?? [], identity: row.identity, locale: row.locale, path, kind: row.kind, revisionId: 'withdrawn', content: { title: 'Contenuto ritirato', summary: '', body: '', sources: [], category: '', tags: [], image: '', imageAlt: '', seoTitle: '', seoDescription: '', contentLanguage: row.locale } }] : [];
  });
  return GetActiveEditorialResponse.parse(active);
}
// Roadbook SEO punto 12 (velocità): il sito pubblico chiede questo snapshot a ogni visita.
// Lo snapshot verificato si riusa solo se l'impronta dello stato editoriale è identica
// (qualsiasi attivazione, ritiro o salvataggio la cambia subito) e per al massimo 60 secondi:
// poi la verifica completa del registro si ripete comunque, anche se l'impronta non cambia.
// Gli errori non si memorizzano mai: senza verifica riuscita non c'è copia.
const PUBLIC_SNAPSHOT_MAX_AGE_MS = 60_000;
type PublicSnapshot = { key: string; at: number; active: Awaited<ReturnType<typeof activeSnapshot>>; revision: string; index: ReturnType<typeof publicIndex> };
let publicSnapshot: PublicSnapshot | undefined;
async function verifiedPublicSnapshot(): Promise<PublicSnapshot> {
  const key = await editorialStateKey();
  const now = Date.now();
  if (publicSnapshot && publicSnapshot.key === key && now - publicSnapshot.at < PUBLIC_SNAPSHOT_MAX_AGE_MS) return publicSnapshot;
  const active = await activeSnapshot();
  const fresh = { key, at: now, active, revision: publicRevision(active), index: publicIndex(active) };
  publicSnapshot = fresh;
  return fresh;
}
router.get('/editorial/active', handler(async (_req, res) => {
  res.json(await activeSnapshot());
}));
router.get('/editorial/public', handler(async (req, res) => {
  const path = req.query.path;
  const expected = req.query.revision;
  if ((path !== undefined && (typeof path !== 'string' || !path.startsWith('/') || path.length > 2048)) ||
      (expected !== undefined && (typeof expected !== 'string' || !/^[a-f0-9]{64}$/.test(expected)))) {
    res.status(400).json({ error: 'Invalid public snapshot request.' }); return;
  }
  const { active, revision, index } = await verifiedPublicSnapshot();
  if (expected && expected !== revision) {
    res.status(409).json({ error: 'Publication state changed.' }); return;
  }
  res.json({ revision, active: typeof path === 'string' ? publicPage(active, path) : index });
}));
router.use('/internal/editorial', requireInternalAccess, requirePermission('cms:read'));
router.get('/internal/editorial', handler(async (_req, res) => {
  const rows = await allRows();
  res.json(ListEditorialResponse.parse(rows.map(row => summary(row, rows))));
}));
router.get('/internal/editorial/:editionId', handler(async (req, res) => {
  const rows = await allRows();
  res.json(GetEditorialResponse.parse(detail(getRow(rows, req.params.editionId), rows)));
}));
router.post('/internal/editorial', requirePermission('cms:write'), handler(async (req, res) => {
  const parsed = CreateEditorialBody.safeParse(req.body);
  if (!parsed.success) throw new EditorialError(400, 'Campi articolo non validi o troppo lunghi.');
  const input = parsed.data;
  const path = normalizedPath(input.path);
  if (!editorialLocales.includes(input.locale) || reservedPath(path) || (input.locale !== 'it' && !path.startsWith(`/${input.locale}/`)) || (input.locale === 'it' && editorialLocales.some(locale => locale !== 'it' && path.startsWith(`/${locale}/`)))) throw new EditorialError(400, 'Lingua o percorso non valido; usare il prefisso della lingua, senza percorsi riservati.');
  const content = validateContent(input.content, editorialLocales);
  const result = await withEditorialLock(async client => {
    const rows = await allRows(client);
    const source = rows.find(row => row.identity === input.identity && row.locale === 'it');
    if (input.locale !== 'it' && !source) throw new EditorialError(400, 'Creare prima l’edizione sorgente italiana.');
    // Existing historical families and static routes may only be edited through
    // their existing identity; a new article cannot take over a core route.
    if (isCatalogPath(path) || rows.some(row => row.path === path || row.data.aliases?.some(alias => normalizedPath(alias) === path) || (row.identity === input.identity && row.locale === input.locale))) throw new EditorialError(409, 'Percorso o edizione già presente. Aprire l’edizione esistente senza sostituirne l’identità.');
    if (source && source.kind !== input.kind) throw new EditorialError(400, 'Il tipo deve corrispondere alla sorgente.');
    const rev = revision(content, source?.data.revisions.at(-1)?.hash ?? '', req.internalMember!.email);
    if (input.locale === 'it') rev.sourceHash = rev.hash;
    const row: Row = { id: randomUUID(), identity: input.identity, locale: input.locale, path, kind: input.kind, version: 1, data: { state: 'draft', historical: false, correction: false, activeRevisionId: null, revisions: [rev], events: [], originals: [] } };
    event(row.data, 'create', rev, req.internalMember!.email);
    await client.query('INSERT INTO editorial_editions(id,identity,locale,path,kind,version,data) VALUES($1,$2,$3,$4,$5,$6,$7)', [row.id,row.identity,row.locale,row.path,row.kind,row.version,row.data]);
    return detail(row, [...rows,row]);
  });
  res.status(201).json(GetEditorialResponse.parse(result));
}));
router.put('/internal/editorial/:editionId', requirePermission('cms:write'), handler(async (req, res) => {
  const parsed = SaveEditorialBody.safeParse(req.body);
  if (!parsed.success) throw new EditorialError(400, 'Campi della revisione non validi o troppo lunghi.');
  const content = validateContent(parsed.data.content, editorialLocales);
  const result = await withEditorialLock(async client => {
    const rows = await allRows(client); const row = getRow(rows, req.params.editionId);
    if (row.version !== parsed.data.version) throw new EditorialError(409, 'Un’altra persona ha salvato questa edizione. Ricaricare e confrontare prima di salvare.');
    const rev = revision(reviewedRevision(row.data.revisions.at(-1)!.content,content), sourceFor(row,rows)?.hash ?? '', req.internalMember!.email);
    if (row.locale === 'it') rev.sourceHash = rev.hash;
    row.data.revisions.push(rev); row.data.state = 'draft';
    event(row.data, 'save', rev, req.internalMember!.email);
    row.version++;
    await client.query('UPDATE editorial_editions SET data=$1,version=$2 WHERE id=$3', [row.data,row.version,row.id]);
    return detail(row,rows);
  });
  res.json(GetEditorialResponse.parse(result));
}));
router.post('/internal/editorial/:editionId/action', requirePermission('cms:write'), handler(async (req, res) => {
  const parsed = ActEditorialBody.safeParse(req.body);
  if (!parsed.success) throw new EditorialError(400, 'Azione non valida.');
  if (['approve','activate','withdraw'].includes(parsed.data.action) && req.internalMember!.role !== 'owner') throw new EditorialError(403, 'Solo il titolare può approvare, attivare o ritirare.');
  if (parsed.data.action === 'activate' && !(
    process.env.MARENETTO_PRIVACY_APPROVED === 'true' &&
    process.env.MARENETTO_PROVIDERS_APPROVED === 'true' &&
    process.env.MARENETTO_TESTING_APPROVED === 'true'
  )) throw new EditorialError(503, 'Attivazione bloccata: mancano i via libera privacy, fornitori o verifiche. La bozza e l’approvazione restano conservate.');
  const result = await withEditorialLock(async client => {
    const rows = await allRows(client); const row = getRow(rows, req.params.editionId);
    if (parsed.data.action === 'activate' && /^\/(?:[a-z]{2}\/)?translation-ok$/.test(row.path)) throw new EditorialError(409, 'Questo percorso storico è un test ritirato, non una pagina pubblicabile.');
    if (row.version !== parsed.data.version) throw new EditorialError(409, 'L’edizione è cambiata. Ricaricare prima di procedere.');
    const rev = row.data.revisions.find(rev => rev.id === parsed.data.revisionId);
    if (parsed.data.action === 'activate' && rev) assertNetworkActivation(row, rev.content);
    const sourceHash = row.locale === 'it' ? (parsed.data.action === 'restore' ? rev?.hash ?? '' : row.data.revisions.at(-1)!.hash) : sourceFor(row, rows)?.hash ?? '';
    transition(row.data, parsed.data.action, parsed.data.revisionId, sourceHash, row.locale, req.internalMember!.email, req.internalMember!.role === 'owner');
    row.version++;
    await client.query('UPDATE editorial_editions SET data=$1,version=$2 WHERE id=$3', [row.data,row.version,row.id]);
    return detail(row,rows);
  });
  res.json(GetEditorialResponse.parse(result));
}));
export default router;
