import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const COMPANY_PARTS = [
  ['black', 'smith'], ['star', 'sling'], ['build', 'jet'], ['warp', 'build'], ['ubi', 'cloud'], ['cir', 'rus'],
  ['ns', 'cloud'], ['namespace', 'labs'], ['namespace', 'so'], ['actu', 'ated'], ['ten', 'ki'], ['ship', 'fox'],
  ['code', 'magic'], ['bit', 'rise'], ['circle', 'ci'], ['mac', 'stadium'], ['runs', 'on', 'com'],
];
const COMPANY = new RegExp([
  ...COMPANY_PARTS.map((parts) => parts.join('[ ._-]?')),
  ['(?<![a-z])dep', 'ot(?![a-z_])'].join(''),
].join('|'), 'i');

const RETIRED_NAME = new RegExp([
  ['test', 'box'].join(''),
  ['(?<![a-z])test', 'box(?![a-z])'].join('[ _-]'),
  ['테스트', ' ?', '박스'].join(''),
  ['(?<![a-z])box', '[ _-]?', 'cli(?![a-z])'].join(''),
  ['xeno', 'ci\\.com'].join(''),
].join('|'), 'i');
const TEN_DOLLARS = String.raw`(?:\$\s?10(?:\.00)?(?![\d,]|\.\d)|(?<![\d.,$])10\s?(?:dollars?|USD)\b)`;
const FREE_TEN = new RegExp(String.raw`${TEN_DOLLARS}[^.!?]{0,80}\b(?:free|credits?)\b|\b(?:free|credits?)\b[^.!?]{0,80}${TEN_DOLLARS}`, 'i');
const COMPETITOR = /\b(?:competitors?|competing|rivals?)\b|(?<![가-힣])타사|경쟁사/i;
const OTHER_PRODUCT = /\b(?:other|another)\s+(?:[\w-]+\s+)?(?:products?|vendors?|compan(?:y|ies)|providers?|services?)\b|다른\s?(?:회사|제품|업체)/i;
const LIKENESS = /\b(?:like|unlike|than|similar|same|beats?|versus|vs|as\s+\w+\s+as)\b|같은|같이|보다|만큼|스타일|방식/i;
const COMPARED = /\b(?:faster|slower|cheaper|better|quicker|easier|simpler|more\s+\w+|less\s+\w+)\s+than\s+(?:the\s+)?(?:any|other|others|every|most|all|GitHub)\b|\b(?:unlike|alternatives?\s+to|compared\s+(?:to|with))\s+(?:the\s+)?(?:any|other|others|GitHub)\b/i;

const SENTENCE_END = /\n\s*\n|\n(?=\s*(?:[-*+|]|#+|\d+\.)\s)|(?<=[.!?])\s+/;
const OUTSIDE = /(?<!\beach\s)\bothers?\b|\b(?:another|theirs?|similar|leading|leaders?|popular|biggest|best|fastest|cheapest|industry|market|vendors?|providers?|alternatives?|look(?!\s+(?:at|for|up)\b)|feel|design|branding)\b/i;
const OUTSIDE_PRONOUN = /^(?:it|its|them|those|that|these|this)\b(?!\s+(?:page|guide|section|example|table))/i;
const OWN_TEXT = /\b(examples|guides|pages|sections|workflows|settings|headings)\b(.*?)\btheir\s+(?:own\s+)?(?:page\s+)?(?:text|titles?|headings?|ids?)\b/gis;
const OUTSIDE_COMPANY = /\b(?:aws|amazon|google|microsoft|azure|cloudflare|cursor|claude|anthropic|codex|openai|gemini|tuist|mixpanel)\b(?!(?:\s+code)?\s+(?:guide|page|section|setup|example)s?\b)/i;
const PLATFORM_PRODUCT = /\b(?:github|apple|expo)\b(?:['’]s)?(?:[- ]hosted\b(?!-)|\s+(?:charges|offers)\b|\s*(?:[,;:.!?]|$)|(?:\s+[\w-]+){0,2}?\s+(?:runners?|tables?|output|pric\w+|rates?|speeds?|site|console|dashboard|plans?|logs?|layout)\b(?!-))/i;
const OTHER_SITE = /\b(?!(?:xenobox\.dev|github\.com|apple\.com)\b)[\w-]+\.(?:com|io|dev|ai|net|org)\b/i;
const PRODUCT_NOUN = /^(?:runners?|tables?|output|pric(?:e|es|ing)|rates?|speeds?|site|console|dashboard|services?|products?|labels?|logs?)$/i;

function pageWords() {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const pages = readdirSync(root, { recursive: true }).filter((file) => file.endsWith('.mdx') && !file.includes('node_modules'));
  return new Set(pages.flatMap((file) => readFileSync(join(root, file), 'utf8').normalize('NFKC').toLowerCase().match(/[a-z]+/g) ?? []));
}

let known;
function namesUnknownProduct(before, target) {
  known ??= pageWords();
  const names = target.match(/[a-z]+/gi) ?? [];
  const isTool = /\b(?:how|fastlane)\s+$/i.test(before);
  return names.some((name, at) => !known.has(name.toLowerCase())
    && ((at === 0 && !isTool) || /[A-Z][a-z]/.test(name) || PRODUCT_NOUN.test(names[at + 1] ?? '')));
}

function comparesProducts(text) {
  return COMPETITOR.test(text) || COMPARED.test(text)
    || text.split(SENTENCE_END).some((sentence) => OTHER_PRODUCT.test(sentence) && LIKENESS.test(sentence));
}

function matchesOutside(text) {
  return [...text.matchAll(/(?<![\w-])match\s+(?=\S)/gi)].some((match) => {
    const before = text.slice(0, match.index).split(SENTENCE_END).at(-1);
    const target = text.slice(match.index + match[0].length).split(SENTENCE_END)[0];
    const sentence = (before + match[0] + target).replace(OWN_TEXT, '$1$2');
    return OTHER_PRODUCT.test(text) || OUTSIDE.test(sentence) || OUTSIDE_PRONOUN.test(target)
      || OUTSIDE_COMPANY.test(target) || PLATFORM_PRODUCT.test(target) || OTHER_SITE.test(target) || namesUnknownProduct(before, target);
  });
}

const RULES = [
  ['another runner company is named', (text) => COMPANY.test(text)],
  ['a retired name or address is used', (text) => RETIRED_NAME.test(text)],
  ['a free $10 is promised', (text) => FREE_TEN.test(text)],
  ['another product or company is compared', comparesProducts],
  ['a "...처럼" comparison is used', (text) => text.includes('처럼')],
  ['a "...-style" comparison is used', (text) => /[^\s-]-style(?![a-z])/i.test(text)],
  ['a "match ..." comparison is used', matchesOutside],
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
