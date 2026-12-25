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

const BRANCH_NAME = /(?<![\w.-])[\w-]+\/(?:[\w/-]*[/_-])?match-[\w-]+/gi;
const words = (slug) => slug.replace(/[-_/]+/g, ' ');

const SENTENCE_END = /\n\s*\n|\n(?=\s*(?:[-*+|]|#+|\d+\.)\s)|(?<=[.!?])\s+/;
const OWN_TEXT = /\b(examples|guides|pages|sections|workflows|settings|headings)\b(.*?)\btheir\s+(?:own\s+)?(?:page\s+)?(?:text|titles?|headings?|ids?)\b/gis;
const SERVICE_PARTS = [
  ['git', 'lab'], ['team', 'city'], ['app', 'veyor'], ['code', 'build'], ['code', 'pipeline'], ['build', 'kite'], ['bit', 'bucket'], ['app', 'circle'],
  ['jenkins'], ['travis', 'ci'], ['semaphore', 'ci'], ['drone', 'ci'], ['azure'], ['aws'], ['amazon'], ['google', 'cloud'], ['cloud', 'build'], ['digital', 'ocean'],
  ['vercel'], ['netlify'], ['heroku'], ['code', 'ship'], ['cloud', 'bees'], ['wood', 'pecker'], ['jet', 'brains'], ['xcode', 'cloud'], ['app', 'center'], ['expo', 'application', 'services'], ['eas'],
  ['code', 'fresh'], ['stripe'], ['paddle'], ['polar'], ['creem'], ['pay', 'pal'], ['brain', 'tree'], ['adyen'], ['lemon', 'squeezy'], ['fast', 'spring'], ['charge', 'bee'], ['gumroad'],
];
const SERVICE = new RegExp(`(?<![a-z])(?:${SERVICE_PARTS.map((parts) => parts.join('[\\s._-]*')).join('|')})(?![a-z]|[\\s-]+(?:signing|managed)\\b)`, 'i');
const SERVICE_NAMED_BY_A_WORD = /\b(?:Render|Railway|Buddy|Drone|Harness|Modal|Semaphore|Travis|Bamboo|Concourse|Spinnaker|Fly)\b(?!\s+(?:the|a|an|each|every|all|this|these|it)\b)/;
const PLATFORM = String.raw`\b(?:github|apple|expo|cloudflare|dodo)(?:[\s_-]*(?:actions|payments))?`;
const PRICE_SCREEN = String.raw`(?:pricing|prices?|payment)\s+(?:pages?|tables?|lists?|columns?)`;
const PLATFORM_SHOWS = new RegExp([
  String.raw`${PLATFORM}\s+(?:shows?|prints?|displays?|charges|offers|(?:has|lists|does|uses)\s+(?:one|it|them|this|that|the\s+same))\b`,
  String.raw`${PLATFORM}(?:['’]s)?\s+(?:ui|output|tables?|${PRICE_SCREEN})\b`,
  String.raw`\b(?:ui|tables?|column\s+order|${PRICE_SCREEN})\s+(?:of|on|in|from|at|by)\s+(?:the\s+)?${PLATFORM}\b(?!\s+(?:silicon|team|developer)\b)`,
].join('|'), 'i');
const MATCH = /(?<![\w-])match(?![\w-])/gi;
const ANY_MATCH = /(?<![\w-])match(?:es|ed|ing)?(?![\w-])/i;

const OWN_WORDS = new Set(`
  a about above account accounting across actual add added adding address adhoc advice after again against agreement alias all allow allowed already
  also amount an anchor and announcement answer any api app append apply appstore arch architecture archive are argument arm artifact ask assign at
  attach attempt attribute author automatic available balance base be because been before being below between bill billing block body both bottom
  branch budget build built bundle but by byte cache cadence calculation call can cancel cancelled cannot card carriage case category certificate
  change changed chapter character charge charged check checksum chip choice class clean cli close code column comes command comment commit
  compare comparison complete compute computed concurrency condition config configuration console contain content correct corrected cost could count
  cpu create created credit csv current customer daily data date day default definition delete deleted dependency deriveddata describe described
  description destination detail development device did different digest directory disk dispatch do doc document documentation dollar domain done
  download draft duration during each edit eight email empty end ending english enter entitlement entry environment error event every exact exactly
  example exist existing exit expected expire export expression extension fact fail failed failure fallback false family feature field file filename
  filter find first five fix fixed flag flow folder follow for form format formula four from frontmatter full function gb generated generic give given
  goes group guide guideline had half hand happen hardware has hash have heading headline help here hold hour hourly how hyphen id identifier if
  ignore image in include index input install installation installed integer integration intel into invalid invoice ios ipad iphone is item job json
  keep kept key keyword kind label lane language last latest least leave left legal length letter level library limit line link linked list listed
  load local locale log lowercase mac machine macos made main make manual match matrix maximum may mb mcp mean measured memory merged message
  metadata method middle minimum minute missing mode model module month monthly move moved must name named navigation need new newline next nine no
  none nor normal not note notice now nuke number object of old on once one only onto open operator option optional or order org organization original
  our output over owner package page paid paragraph parameter part partial pass password paste path pattern pay payment per period permission phase
  phone placeholder plan plist podfile policy portal position prefix prepaid present previous price pricing print printed privacy private process
  produce product production profile project prompt property provide provisioning publish pull purchase push quantity query question queue quota ram
  range rate raw read readme readonly real receipt receive record recorded redirect refer reference refund regex region related release remaining
  remove removed rename renamed renew replace repo report reported repository request required requirement reset response rest restore result
  retirement retry return revision right root round row rule run runner runtime safari same sample save saved say schedule scheduled schema scheme
  scope script sdk search second secret section see select send sent sentence separate server service set setting setup seven sha shared ship should
  show sign signature signed signing silicon simulator since single six size skip slug snippet so source space spec specific specification spelling
  ssh staged start state stated statement static status stay step still stop storage store stored string style subject subscription sudo suffix
  summary support supported swift symbol syntax system table tag take target task tax team tell template ten term test text than that the then there
  these third this three through time timeout timezone title to today token tomorrow tool top topic total translation tree trigger true truth two type
  typo uid under uninstall unit until update updated upload uploaded uppercase url usage use used user valid value variable variant vcpu version vm
  volume wait warning was we webhook week were what when where while whole whose why will windows with within without word wording work workflow
  workspace would write written wrong xcode xcodebuild xcodeproj xcresult xcworkspace xenobox yaml year yesterday yml zero
  access agent chore ci cover deployment downloaded drop effective ended exited feat free korean perf place podfile pr quickstart reader refactor regular restored screenshot shorter longer
`.trim().split(/\s+/));
const NAME_HAS_ONE = /\b(?!(?:Nothing|Nobody|Neither|Everything|Someone|Something)\b)([A-Z][\w.-]*)\s+(?:shows|prints|displays|lists|has|does|uses|offers|charges)\s+(?:one|it|them|the\s+same)\b/g;
const TOOL = String.raw`(?:flutter|react native|expo|unity|fastlane|testflight|cocoapods|capacitor|ionic|swiftui|maestro|kotlin|claude code|codex|cursor|firebase)`;
const PHRASE_END = String.raw`(?=\s*(?:$|[,;:.!?()])|\s+(?:to|in|for|and|or|on|at|with|of|from|that|when|while|because|since|so|but|is|are|was|were|does|stores|creates|renews)\b)`;
const NOT_AFTER_SCREEN = String.raw`(?<!\b(?:pages?|tables?|columns?|order|output|logs?|summary|lists?)\s+(?:of|on|in|for|to|from)\s+(?:the\s+)?)`;
const OWN_PHRASES = [
  String.raw`${NOT_AFTER_SCREEN}github\s+app\s+permissions?(?:\s+page)?`,
  String.raw`${NOT_AFTER_SCREEN}github(?:['’]s)?(?:\s+actions)?\s+(?:workflow\s+syntax|cache\s+limits?|(?:\d+[\s-]hour\s+)?limits?|labels?|secrets|token\s+permissions?)`,
  String.raw`(?:syntax|what)\s+(?:github|apple)\s+(?:documents|requires|accepts|expects)`,
  String.raw`${NOT_AFTER_SCREEN}apple\s+(?:silicon(?:\s+labels?)?|team\s+ids?|developer\s+account|(?:distribution\s+)?certificates?(?:\s+and\s+profile\s+names?)?)`,
  String.raw`app\s+store\s+connect\s+(?:api\s+)?keys?`,
  String.raw`xcode\s+cloud\s+signing(?:\s+(?:step|setting)s?)?`,
  String.raw`${TOOL}\s+(?:(?:workflow|cache|build|dispatch|signing|install)\s+)?(?:guide|section|example|setup|setting|step|version)s?`,
  String.raw`ui\s+tests?(?:\s+(?:guide|section|example)s?)?`,
  String.raw`deployment\s+targets?`,
  String.raw`to\s+(?:prepaid\s+)?(?:billing|credit|refunds?)(?:\s+after\s+use)?\s+through\s+dodo\s+payments`,
  String.raw`(?:guides|pages|sections|files|links|steps|labels)\s+(?:that\s+)?they\s+(?:link\s+to|point\s+to|name|follow|describe)`,
  String.raw`(?:(?:links|titles)\s+in\s+the\s+sidebar|sidebar\s+(?:links|titles))`,
  String.raw`each\s+other`,
  String.raw`they\s+are\s+(?:now\s+)?(?:corrected|fixed|updated)(?:\s+here)?`,
  String.raw`(?:drops?|uses?|needs?|reads?)\s+them`,
  String.raw`macos-\d+(?:-\w+)?\s+on\s+github`,
  String.raw`(?:of|on)\s+this\s+site`,
].map((phrase) => new RegExp(String.raw`(?<![\w-])(?:${phrase})${PHRASE_END}`, 'gi'));
const OWN_URL = /https?:\/\/(?:github\.com\/xenobox-dev|(?:[\w-]+\.)?xenobox\.dev)(?![\w.-])[^\s)]*|(?<![\w.])\/guides\/[\w-]+/gi;
const TECHNICAL = /^(?:#\d+|[$v]?\d[\d.,:%]*[a-z]{0,3}|(?=[a-f]*\d)[0-9a-f]{7,40}|[a-z]+(?:_[a-z\d]+)+|\/[\w/.#-]+|\.[a-z][\w-]*|[\w./-]+\.(?:mdx?|ya?ml|json|swift|sh|m?js|rb|plist|xcconfig|csv)(?:#[\w-]+)?|actions\/[\w-]+(?:@\w+)?|-{1,2}[a-z][\w-]*)$/i;
const RUN_SCREEN = /\b(?:runs?|jobs?)\s+(?:pages?|lists?|summar(?:y|ies))\b|\bworkflow\s+(?:runs?|lists?|pages?)\b|\b(?:logs?|checks?|app\s+store)\s+pages?\b|\bswift\s+package\s+index\b/i;
const TWO_NAMES = /\b(?!(?:The|This|These|Each|Every|All|Both|Set|Use)\b)[A-Z][a-z]+\s+[A-Z][a-z]+\b/;

function isOwnWord(word) {
  const base = word.toLowerCase();
  return [base, base.replace(/s$/, ''), base.replace(/es$/, ''), base.replace(/ies$/, 'y')].some((form) => OWN_WORDS.has(form));
}

function isOwnToken(token) {
  return TECHNICAL.test(token) || token.split(/[-/]/).filter(Boolean).every((part) => /^\d[\d.]*$/.test(part) || isOwnWord(part));
}

function namesOnlyOwnThings(sentence) {
  const text = sentence.replace(OWN_URL, ' ').replace(OWN_TEXT, '$1$2').replace(/\bfastlane\s+match\b/gi, ' ').replace(/\]\((?!https?:)[^)\s]*\)/g, ' ').replace(/[*`[\]"“”~]/g, '');
  const plain = OWN_PHRASES.reduce((rest, phrase) => rest.replace(phrase, ' '), text);
  const tokens = plain.replace(/['’]s?(?=\s|$)/g, '').split(/[\s,;|=+&()—–]+/).map((token) => token.replace(/[.!?:']+$/, '')).filter((token) => /[\p{L}\d]/u.test(token));
  return tokens.every(isOwnToken) && !RUN_SCREEN.test(plain) && !TWO_NAMES.test(plain);
}

function comparesProducts(text) {
  return COMPETITOR.test(text) || COMPARED.test(text)
    || text.split(SENTENCE_END).some((sentence) => OTHER_PRODUCT.test(sentence) && LIKENESS.test(sentence));
}

function namesService(text) {
  const plain = text.replace(OWN_URL, ' ');
  return [SERVICE, SERVICE_NAMED_BY_A_WORD, PLATFORM_SHOWS].some((name) => name.test(plain))
    || [...plain.matchAll(NAME_HAS_ONE)].some(([, name]) => !isOwnToken(name) && !new RegExp(`^${TOOL}$`, 'i').test(name));
}

function matchesOutside(text) {
  if (text.split(SENTENCE_END).some((sentence) => ANY_MATCH.test(sentence) && namesService(sentence))) return true;
  return [...text.matchAll(MATCH)].some((match) => {
    const before = text.slice(0, match.index).split(SENTENCE_END).at(-1);
    const after = text.slice(match.index + match[0].length).replace(/^[*_`"'”:]*\s+/, ' ').split(SENTENCE_END)[0];
    return OTHER_PRODUCT.test(text) || namesService(text) || !namesOnlyOwnThings(`${before}match${after}`);
  });
}

const RULES = [
  ['another runner company is named', (text) => COMPANY.test(text)],
  ['a retired name or address is used', (text) => RETIRED_NAME.test(text)],
  ['a free $10 is promised', (text) => FREE_TEN.test(text)],
  ['another product or company is compared', comparesProducts],
  ['a "...처럼" comparison is used', (text) => text.includes('처럼')],
  ['a "...-style" comparison is used', (text) => /[^\s-]-style(?![a-z])/i.test(text)],
  ['a "match ..." comparison is used', (text) => [text, ...(text.match(BRANCH_NAME) ?? []).map(words)].some(matchesOutside)],
];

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
