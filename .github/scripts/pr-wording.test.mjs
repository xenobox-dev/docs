import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./pr-wording.mjs', import.meta.url));
const company = ['star', 'sling'].join('');
const likeKorean = ['전처', '럼'].join('');
const CLEAN = {
  branch: 'pr/feat-job-logs-56',
  title: 'feat(cli): show the first error line of a failed job',
  body: 'runs-on labels in customer workflows and namespace isolation keep working.',
  commit: 'fix(engine): keep the disk attached\n\nWorker: feat-job-logs-56',
};

function check(t, { merged = 'chore: start', file = 'ok', ...change } = {}) {
  const pull = { ...CLEAN, ...change };
  const repo = mkdtempSync(join(tmpdir(), 'pr-wording-'));
  t.after(() => rmSync(repo, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args], { cwd: repo, encoding: 'utf8' });
  git('init', '-q', '-b', 'dev');
  git('commit', '-q', '--allow-empty', '-m', merged);
  git('checkout', '-q', '-b', 'change');
  writeFileSync(join(repo, 'labels.js'), file);
  git('add', '-A');
  git('commit', '-q', '-m', pull.commit);
  const pullFile = join(repo, 'pull.json');
  writeFileSync(pullFile, JSON.stringify({ head: { ref: pull.branch }, title: pull.title, body: pull.body }));
  const { status, stdout } = spawnSync('node', [script, pullFile, 'change', '--not', 'dev'], { cwd: repo, encoding: 'utf8' });
  const places = stdout.split('\n').filter((line) => line.startsWith('::error::'))
    .map((line) => line.replace('::error::pr-wording: ', '').replace(/commit [0-9a-f]{9}/, 'commit').split(':')[0]);
  return { status, places };
}

test('a change that says only what it does passes', (t) => {
  assert.deepEqual(check(t), { status: 0, places: [] });
});

test('merged history and label code may hold the names', (t) => {
  const merged = `feat: import ${company} labels\n\nWorker: feat-${company}-56`;
  assert.deepEqual(check(t, { merged, file: `const OLD_LABEL = /^${company}-/;` }), { status: 0, places: [] });
});

test('a branch name with a company name or a comparison is stopped', (t) => {
  assert.deepEqual(check(t, { branch: `pr/feat-${company}-cli` }), { status: 1, places: ['branch name'] });
  assert.deepEqual(check(t, { branch: 'pr/match-their-table' }), { status: 1, places: ['branch name'] });
});

test('a new commit message with a company name or a comparison is stopped', (t) => {
  assert.deepEqual(check(t, { commit: `feat: read ${company.toUpperCase()} output` }), { status: 1, places: ['commit message'] });
  assert.deepEqual(check(t, { commit: 'feat: print a table\n\nmatch the other table' }), { status: 1, places: ['commit message'] });
});

test('a Worker line with a company name is stopped', (t) => {
  assert.deepEqual(check(t, { commit: `feat: print a table\n\nWorker: feat-${company}-56` }), { status: 1, places: ['commit Worker line'] });
});

test('a PR title or body with a company name or a comparison is stopped', (t) => {
  assert.deepEqual(check(t, { title: `feat: ${company} labels` }), { status: 1, places: ['PR title'] });
  for (const body of [`Replaces ${company}.`, `${likeKorean} 보인다`, 'A compact-style table.', 'Columns match the other table.']) {
    assert.deepEqual(check(t, { body }), { status: 1, places: ['PR body'] }, body);
  }
});
