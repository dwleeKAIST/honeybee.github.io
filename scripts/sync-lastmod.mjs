// 사이트맵 lastmod 표를 만듭니다 — src/data/lastmod.json
//
// 왜 파일로 만드나
//   빌드할 때 git 에서 바로 읽었더니, Cloudflare 가 얕은 클론(--depth 1)
//   으로 받아 와서 모든 파일이 '맨 위 커밋 날짜' 하나로 나왔습니다.
//   42개 페이지가 전부 같은 날 바뀐 것처럼 나갔습니다. git 이 실패한 게
//   아니라 그럴듯한 틀린 값을 준 경우라 더 위험했습니다.
//   그래서 전체 이력이 있는 곳(여기)에서 미리 만들어 커밋합니다.
//
// 언제 돌리나
//   페이지를 고치고 커밋하기 전에 `npm run sync:lastmod`.
//   `npm run check:lastmod` 가 빠진 페이지를 잡아 줍니다.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const git = (args) => {
  try {
    return execFileSync('git', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
};

// 얕은 클론이면 전체 이력을 받아 봅니다. 잘린 이력에서는 그 경계
// 커밋 날짜로 뭉쳐 틀린 값이 나옵니다.
if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
  console.log('얕은 클론입니다. 전체 이력을 받습니다…');
  git(['fetch', '--unshallow']);
  if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
    console.error(
      '전체 이력을 받지 못했습니다. 잘린 이력으로 만들면 날짜가 틀립니다.',
    );
    process.exit(1);
  }
}

/** 아직 커밋되지 않은 파일 — 지금 커밋될 것이므로 오늘 날짜로 봅니다 */
const dirty = new Set(
  git(['status', '--porcelain'])
    .split('\n')
    .map((l) => l.slice(3).trim())
    .filter(Boolean),
);
const today = new Date().toISOString().replace(/\.\d+Z$/, '+00:00');

/** 주소 → 그 페이지를 만드는 소스 파일들 */
function sourceFiles(pathname) {
  const p = pathname.replace(/^\/+|\/+$/g, '');
  const out =
    p === ''
      ? ['src/pages/index.astro']
      : [`src/pages/${p}.astro`, `src/pages/${p}/index.astro`];
  const m = p.match(/^([^/]+)\/(.+)$/);
  if (m) out.push(`src/content/${m[1]}/${m[2]}.md`);
  // 목록 페이지(/faq/ · /columns/ · /treatments/)는 모음 안의 글이 바뀌어도
  // 내용이 바뀝니다. 그 폴더의 글을 모두 소스로 봅니다
  const dir = `src/content/${p}`;
  if (p && !p.includes('/') && existsSync(dir)) {
    for (const f of readdirSync(dir)) if (f.endsWith('.md')) out.push(`${dir}/${f}`);
  }
  return out.filter(existsSync);
}

/** dist 가 있으면 거기서, 없으면 src/pages 에서 주소 목록을 얻습니다 */
function urls() {
  const found = new Set();
  const walk = (dir, base) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, e.name);
      if (e.isDirectory()) walk(full, `${base}${e.name}/`);
      else if (e.name === 'index.html') found.add(base);
      else if (e.name.endsWith('.html') && e.name !== '404.html')
        found.add(`${base}${e.name.replace(/\.html$/, '')}/`);
    }
  };
  if (existsSync('dist') && statSync('dist').isDirectory()) walk('dist', '/');
  found.delete('/404.html');
  return [...found].filter((u) => !/\/(preview|draft|test)\//.test(u)).sort();
}

const list = urls();
if (!list.length) {
  console.error('dist 가 없습니다. 먼저 npm run build 를 돌리세요.');
  process.exit(1);
}

const map = {};
let skipped = 0;
for (const u of list) {
  const files = sourceFiles(u);
  if (!files.length) {
    skipped += 1;
    continue;
  }
  const dates = files
    .map((f) => (dirty.has(f) ? today : git(['log', '-1', '--format=%cI', '--', f])))
    .filter(Boolean)
    .sort();
  if (dates.length) map[u] = dates[dates.length - 1];
  else skipped += 1;
}

// 날짜가 한 종류로 뭉치면 이력이 잘린 것입니다. 그대로 내보내면
// 모든 페이지가 같은 날 바뀐 것처럼 나가 없는 것보다 나쁩니다.
const kindsCheck = new Set(Object.values(map).map((d) => d.slice(0, 10)));
if (Object.keys(map).length > 3 && kindsCheck.size === 1) {
  console.error(
    `날짜가 ${[...kindsCheck][0]} 하나로 뭉쳤습니다. 이력이 잘린 것으로 보여 쓰지 않습니다.`,
  );
  process.exit(1);
}

writeFileSync(
  'src/data/lastmod.json',
  JSON.stringify(map, null, 2) + '\n',
  'utf8',
);
const kinds = new Set(Object.values(map).map((d) => d.slice(0, 10)));
console.log(
  `src/data/lastmod.json — ${Object.keys(map).length}개 주소, 날짜 ${kinds.size}종` +
    (skipped ? `, 소스를 못 찾아 생략 ${skipped}개` : ''),
);
