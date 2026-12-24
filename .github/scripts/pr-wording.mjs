import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const COMPANY_PARTS = [
  ['black', 'smith'], ['star', 'sling'], ['build', 'jet'], ['warp', 'build'], ['ubi', 'cloud'], ['cir', 'rus'],
  ['ns', 'cloud'], ['namespace', 'labs'], ['namespace', 'so'], ['actu', 'ated'], ['ten', 'ki'], ['ship', 'fox'],
  ['code', 'magic'], ['bit', 'rise'], ['circle', 'ci'], ['mac', 'stadium'], ['runs', 'on', 'com'],
];
const COMPANY = new RegExp([
  ...COMPANY_PARTS.map((parts) => parts.join('[ ._-]?')),
  ['(?<![a-z])dep', 'ot(?![a-z_])'].join(''),
].join('|'), 'i');

const RULES = [
  ['another runner company is named', (text) => COMPANY.test(text)],
  ['a "...처럼" comparison is used', (text) => text.includes('처럼')],
  ['a "...-style" comparison is used', (text) => /[^\s-]-style(?![a-z])/i.test(text)],
  ['a "match ..." comparison is used', (text) => /(?<![\w-])match\s+\S/i.test(text)],
];

const words = (slug) => slug.replace(/[-_/]+/g, ' ');

export function problems({ branch, title, body, commits = [] }) {
  const places = [
    ['branch name', [branch, words(branch)]],
    ['PR title', [title]],
    ['PR body', [body ?? '']],
    ...commits.flatMap(({ sha, message }) => {
      const lines = message.split('\n');
      const isWorker = (line) => /^\s*Worker:/i.test(line);
      const workers = lines.filter(isWorker).join('\n');
      return [
        [`commit ${sha.slice(0, 9)} message`, [lines.filter((line) => !isWorker(line)).join('\n')]],
        [`commit ${sha.slice(0, 9)} Worker line`, [workers, words(workers)]],
      ];
    }),
  ];
  return places.flatMap(([place, texts]) => RULES
    .filter(([, found]) => texts.some((text) => found(text.normalize('NFKC'))))
    .map(([reason]) => `${place}: ${reason}`));
}

function commitsOf(revisions) {
  if (!revisions.length) return [];
  const log = execFileSync('git', ['log', '-z', '--format=%H%n%B', ...revisions], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return log.split('\0').filter(Boolean).map((entry) => ({ sha: entry.slice(0, 40), message: entry.slice(41) }));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [pullFile, ...revisions] = process.argv.slice(2);
  const pull = JSON.parse(readFileSync(pullFile, 'utf8'));
  const commits = commitsOf(revisions);
  const found = problems({ branch: pull.head.ref, title: pull.title, body: pull.body, commits });
  for (const line of found) console.log(`::error::pr-wording: ${line}; say only what this change does`);
  console.log(`pr-wording: branch, title, body and ${commits.length} new commits checked, ${found.length} problems`);
  process.exitCode = found.length ? 1 : 0;
}
