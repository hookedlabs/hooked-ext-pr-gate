import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import gate, { PR_GATE_INSTRUCTIONS } from '../server/index.js';

const require = createRequire(import.meta.url);
const manifest = JSON.parse(fs.readFileSync(new URL('../extension.json', import.meta.url), 'utf8'));

test('the tool is offered only while the prGate setting is on', () => {
  assert.equal(manifest.toolsWhen, 'prGate');
  assert.deepEqual(JSON.parse(fs.readFileSync(new URL('../settings.json', import.meta.url), 'utf8')), { prGate: { type: 'bool', default: true } });
});

test('the instructions follow the setting', () => {
  assert.equal(gate.instructions({ prGate: true }), PR_GATE_INSTRUCTIONS);
  assert.equal(gate.instructions({ prGate: false }), null);
  assert.match(PR_GATE_INSTRUCTIONS, /^Never open a pull request \(`gh pr create`\) before the user approved it/);
});

test('request_pr_approval asks hooked and gives back its answer', async () => {
  const calls = [];
  const httpRequest = async (method, path, body) => { calls.push({ method, path, body }); return { ok: true, data: { text: 'Open the PR' } }; };
  const [tool] = require('../tools.cjs')({ httpRequest }).tools;
  assert.equal(tool.name, 'request_pr_approval');
  assert.deepEqual(tool.inputSchema.required, ['repo', 'head', 'title', 'body']);
  const r = await tool.run({ repo: 'o/r', head: 'b', title: 't', body: 'd', workdir: '/w' });
  assert.deepEqual(r, { ok: true, data: 'Open the PR' });
  assert.deepEqual(calls[0], { method: 'POST', path: '/api/pr-approval', body: { op: 'request', input: { repo: 'o/r', head: 'b', title: 't', body: 'd', workdir: '/w' }, launchKey: process.env.HOOKED_LAUNCH_KEY || '' } });
});
