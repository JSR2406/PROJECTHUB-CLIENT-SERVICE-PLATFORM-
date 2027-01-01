import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolveMode, readDemo, scopeProjects, projectAccessible, scopeMessages, demoSenderAllowed } from '../src/services/data-policy.ts';

const projects = [{ id: 'project-a', clientId: 'client-001' }, { id: 'project-b', clientId: 'client-002' }];
const invoices = [{ id: 'invoice-a', clientId: 'client-001', status: 'paid' }, { id: 'invoice-b', clientId: 'client-002', status: 'paid' }];
const messages = [{ projectId: 'project-a', content: 'sample a' }, { projectId: 'project-b', content: 'sample b' }];

test('demo is explicit; unset, misleading and false flags fail closed', () => {
  for (const value of [undefined, false, true, 'false', 'live', '']) assert.equal(resolveMode(value), 'unavailable');
  assert.equal(resolveMode('true'), 'demo');
});

test('unavailable data never calls fixture producer or impersonates a successful read', () => {
  let calls = 0;
  const result = readDemo('unavailable', () => { calls++; return projects; });
  assert.equal(calls, 0);
  assert.equal(result.provenance, 'unavailable');
  assert.equal(result.data, null);
});

test('failed demo read stays unavailable rather than substituting another source', () => {
  const result = readDemo('demo', () => { throw new Error('synthetic failure'); });
  assert.equal(result.provenance, 'unavailable');
  assert.equal(result.data, null);
});

test('demo provenance and copy isolation are explicit', () => {
  const result = readDemo('demo', () => projects);
  assert.equal(result.provenance, 'demo');
  result.data[0].id = 'mutated';
  assert.equal(projects[0].id, 'project-a');
});

test('client does not see another fictional tenant project or invoice', () => {
  assert.deepEqual(scopeProjects(projects, 'client').map(p => p.id), ['project-a']);
  assert.deepEqual(scopeProjects(invoices, 'client').map(i => i.id), ['invoice-a']);
  assert.equal(projectAccessible(projects, 'project-b', 'client'), false);
  assert.equal(projectAccessible(projects, 'project-b', 'admin'), true);
  assert.equal(projectAccessible(projects, 'project-b', 'unknown'), false);
});

test('message scopes and sender identity reject cross-client/sender mismatches', () => {
  assert.deepEqual(scopeMessages(messages, projects, 'project-a', 'client'), [messages[0]]);
  assert.deepEqual(scopeMessages(messages, projects, 'project-b', 'client'), []);
  assert.deepEqual(scopeMessages(messages, projects, 'project-b', 'admin'), [messages[1]]);
  assert.equal(demoSenderAllowed('client', 'admin-001', 'admin'), false);
  assert.equal(demoSenderAllowed('client', 'client-002', 'client'), false);
  assert.equal(demoSenderAllowed('client', 'client-001', 'client'), true);
});

const source = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
test('no live data adapters, session credential spoof, or deferred writes remain', async () => {
  const [db, messaging, auth, register, worker] = await Promise.all([
    source('src/services/database.ts'), source('src/services/messaging.ts'),
    source('src/app/login/page.tsx'), source('src/app/register/page.tsx'), source('public/sw.js')
  ]);
  assert.doesNotMatch(db, /supabase\.from|supabase\.storage|\.channel\(/);
  assert.doesNotMatch(messaging, /localStorage|supabase\.from|supabase\.storage/);
  assert.doesNotMatch(auth + register, /ph_user|admin123|type="password"/);
  assert.doesNotMatch(worker, /addEventListener\('sync'|fetch\('/);
  assert.match(db, /updateInvoice\([^\n]+return false/);
});

test('SQL schemas revoke known open access and public attachments (source only)', async () => {
  const fresh = await source('public/schema.sql');
  const migration = await source('database/deny-live-access.sql');
  for (const sql of [fresh, migration]) {
    assert.match(sql, /revoke all privileges on table public\.clients, public\.projects, public\.invoices/);
    assert.match(sql, /from public, anon, authenticated/);
    assert.match(sql, /set public = false where id = 'attachments'/);
    assert.match(sql, /as restrictive for all to anon, authenticated/);
    assert.doesNotMatch(sql, /create policy "Open access"/);
  }
  assert.doesNotMatch(fresh, /INSERT INTO public\.clients|INSERT INTO public\.invoices/i);
});
