import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./pr-wording.mjs', import.meta.url));
const company = ['star', 'sling'].join('');
const buildService = ['Xcode', 'Cloud'].join(' ');
const likeKorean = ['전처', '럼'].join('');
const CLEAN = {
  branch: 'pr/feat-job-logs-56',
  title: 'feat(cli): show the first error line of a failed job',
  body: 'runs-on labels in customer workflows and namespace isolation keep working.',
  commit: 'fix(engine): keep the disk attached',
};

const slugOf = (text) => text.toLowerCase().replace(/[^a-z/]+/g, '-');

function stoppedInEveryPlace(t, texts) {
  for (const text of texts) {
    for (const [change, place] of [[{ title: text }, 'PR title'], [{ body: text }, 'PR body'], [{ branch: slugOf(text) }, 'branch name'], [{ commit: text }, 'commit message']]) {
      assert.deepEqual(check(t, change), { status: 1, places: [place] }, `${place}: ${text}`);
    }
  }
}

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

test('a sentence that says our own pages, code and facts agree passes', (t) => {
  for (const body of [
    'Four statements there about logs and access did not match the service, and they are corrected here.',
    'docs: match the concurrency_limit code, the Xcode 26.6 limit and heading ids',
    'docs: match the iOS dispatch example and the Flutter cache settings to their text',
    'The workflow examples in eight iOS guides now match their text and each other.',
    'The links matched no section there. The heading ids match in both.',
    'Both pages now match the runner queue guide:',
    'The command did not match a line with a carriage return.',
    'GitHub labels and the macOS 15 retirement date match the runner-images announcements.',
    'Three places did not match how billing and repo disks work.',
    'Both match a separate calculation from the raw job records.',
    'The guide covers a profile without push permission, and how match renews an invalid profile.',
    'docs: match the GitHub app permission page to what the app can do',
    'The steps match the Claude Code guide.',
    'The rows match the GitHub Actions workflow syntax.',
    'The chip names match the Apple silicon label.',
    'The addresses match the pages they link to.',
    'The steps match the UI test guide.',
    'The page no longer quotes other companies.',
    'The hash did not match the archive, and the pattern did not match the branch name.',
    'The signing steps match how fastlane match stores certificates.',
    'Set match readonly true so that fastlane match does not create certificates.',
    'docs: match the refund rules to the 2026-12-22 policy (#323)',
    'The heading ids match the links in the sidebar.',
    'The steps match the Flutter guide and the React Native guide.',
    'The permissions in the example match the GitHub app permissions.',
    'docs: match the code at https://github.com/xenobox-dev/docs',
    'The names match the workflow because the job uses them.',
    'The steps match the React Native guide while the cache keys stay the same.',
    'The build steps match the example in the quickstart, and the heading ids match the sidebar links.',
    'The rows match the table, so readers find the right section.',
    'Use fastlane match appstore to install the profile.',
    'The guides match their text.\n\n`/guides/eas-build-queue` stays a redirect.',
  ]) assert.deepEqual(check(t, { body, commit: body }), { status: 0, places: [] }, body);
});

test('a match with anything outside our own pages is stopped', (t) => {
  for (const body of [
    'Columns match\n\n- the other table', 'Columns match their pricing page', 'Make the text match their text', 'The rows match those.',
    'Match the reference look: icons and menu', 'match the leading runner', 'match what the market offers', 'match the GitHub-hosted runner price', 'match the Cursor output', 'match GitHub', 'match what GitHub charges',
    'match Acmeci docs', 'match acmeci output', 'match the acmeci runner', 'match the page on acmeci.com', 'match the table (Render)', 'match the order: GitHub run page', 'match the [table](/pricing) on Render', 'match the [table](https://acmeci.com/pricing)', 'match the table\nbecause GitLab shows one', '- match the table\n- GitLab shows one', '`match` Render output', 'match https://github.com/acme/table',
    'Another company has five columns. The rows match the order.',
  ]) assert.deepEqual(check(t, { body }), { status: 1, places: ['PR body'] }, body);
});

test('a match with a product, any GitHub screen or another site is stopped in every place', (t) => {
  stoppedInEveryPlace(t, [
    `match ${buildService} output`, `match the ${buildService} pricing page`, `docs: match ${buildService}`,
    `pr/match-${buildService.toLowerCase().replace(' ', '-')}-output`,
    'match GitHub Actions UI', "match GitHub's job summary", 'match the table on that site', 'match how they show logs',
    'match the GitHub workflow run page', 'match the GitHub workflow run header', 'match the GitHub Actions cache page',
    ...['list', 'sidebar', 'graph', 'timeline', 'syntax page'].map((screen) => `match the GitHub Actions workflow ${screen}`),
    'match the workflow run page', 'match the GitHub secrets page', 'match the page of GitHub labels',
    'match Render', 'match Render deploy logs', 'match the columns to Render', 'match the table that Render prints',
    'match Fastlane CI', "match Apple's docs", 'match the pages they show', 'match the usual runner layout', 'match the hosted runner table',
  ]);
});

test('an outside name anywhere around a match is stopped in every place', (t) => {
  stoppedInEveryPlace(t, [
    ...['GitLab', 'TeamCity', 'CodeBuild', 'AppVeyor', 'GitHub', 'AWS', 'Render', 'Vercel', 'Jenkins', buildService, 'Acmeci'].flatMap((name) => [
      `match the table because ${name} shows one`, `match the column order so ${name} users know it`, `match the order; ${name} shows logs first`,
    ]),
    ...['but GitLab has more columns', 'while GitLab charges per minute', 'like GitLab', 'as GitLab does', 'rather than GitLab', 'since GitLab has one', 'where GitLab shows one', 'though GitLab has more', 'which GitLab shows', '(GitLab has one)']
      .map((clause) => `match the log table ${clause}`),
    'match the table: GitLab prints the same columns', 'match the summary, and it follows GitLab', 'match the pricing table while GitLab charges per minute',
    'GitLab shows a table, so match the order', 'because Render shows one, match the table', 'the columns match, because GitLab shows one',
    'match the table. GitLab shows one.', 'match the table. GitHub shows one.', 'GitLab has five columns. The rows match the order.', 'matches the table that GitLab shows',
    'match the Dodo payment page', 'match the Dodo price table', 'match the Dodo pricing page', 'match the Dodo invoice',
    'match the old runner company', 'match the company we replace', 'match the runner company we used',
  ]);
});

test('a match with a payment company or partner screen is stopped in every place', (t) => {
  stoppedInEveryPlace(t, [
    ...['Dodo Payments', 'Stripe', 'Paddle', 'Cloudflare'].flatMap((name) => [
      `match the pricing page of ${name}`, `match the price table on ${name}`, `match the table in ${name}`, `match the column order from ${name}`,
      `match the ${name} portal`, `match the table. ${name} shows one.`, `matches the pricing page of ${name}`,
    ]),
    'match the price table of billing through Dodo Payments', 'match the table. See the pricing page of Dodo Payments.',
    ...['Polar', 'Creem', 'Codefresh', 'Linear'].map((name) => `match the table. ${name} shows one.`),
    'match the table. GitHub has one.', 'match the order. This is how GitHub does it.', 'match the table. The GitHub UI has one.',
    'matches the GitHub UI', 'matching GitHub output',
    'match the [pricing table](https://github.com/pricing)', 'match the [table](https://github.com/features/actions)',
    'match the workflow page', 'match the run log page', 'match the check page', 'match the app store page', 'match the App Store page', 'match the Swift Package Index',
  ]);
});

test('a match in our own billing text passes', (t) => {
  for (const body of [
    'docs: match every billing and legal page to prepaid credit through Dodo Payments',
    'docs: match the pricing page to billing after use through Dodo Payments',
    'The heading ids match the links.\n\nPayment history is in the Dodo Payments customer portal. Cloudflare delivers the site.',
    'The guides match their text. Nothing uses it now. Fastlane does it for you.',
    'The [heading ids](/reference/pricing#rates) match the links.',
  ]) assert.deepEqual(check(t, { body, commit: body }), { status: 0, places: [] }, body);
});

test('a product name made of words that the pages use is stopped', (t) => {
  for (const body of ['Rows match Runner Center.', 'match GitHub Actions', 'match the GitHub job page', 'match what customers see elsewhere']) {
    assert.deepEqual(check(t, { body }), { status: 1, places: ['PR body'] }, body);
  }
});

test('a retired name, an old address, a free $10 or a comparison with another product is stopped', (t) => {
  for (const body of [
    ['test', 'box'].join(''), ['box', 'CLI'].join(' '), ['box', 'cli'].join('-'), ['https://docs.xeno', 'ci.com/start'].join(''),
    'New organizations get $10\nfree.', '10 USD free', 'A free credit of $10.00', 'Faster than other runners', 'Unlike any other service',
    'Works like another company', 'Cheaper than GitHub', 'It beats every competitor.', '다른 회사와 같은 표',
  ]) assert.deepEqual(check(t, { body }), { status: 1, places: ['PR body'] }, body);
});

test('prices and names that only resemble the stopped ones pass', (t) => {
  const body = 'Storage above 10GB free is $0.50. A $100 credit and a $10.50 credit differ. The latest box is open. xenobox.dev is the address.';
  assert.deepEqual(check(t, { body }), { status: 0, places: [] });
});
