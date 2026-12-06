// 사이트맵 lastmod 표가 빌드 결과와 맞는지 확인합니다.
// 페이지를 새로 만들고 `npm run sync:lastmod` 를 잊으면 여기서 걸립니다.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

if (!existsSync('dist')) {
  console.error('dist 가 없습니다. 먼저 npm run build 를 돌리세요.');
  process.exit(1);
}
const map = JSON.parse(readFileSync('src/data/lastmod.json', 'utf8'));

const found = new Set();
const walk = (dir, base) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    if (e.isDirectory()) walk(full, `${base}${e.name}/`);
    else if (e.name === 'index.html') found.add(base);
  }
};
walk('dist', '/');

const missing = [...found].filter(
  (u) => !map[u] && !/\/(preview|draft|test)\//.test(u),
);
const stale = Object.keys(map).filter((u) => !found.has(u));

if (missing.length) {
  console.error('lastmod 표에 없는 페이지:');
  for (const u of missing) console.error('  ', u);
}
if (stale.length) {
  console.error('더 이상 없는 페이지가 표에 남아 있습니다:');
  for (const u of stale) console.error('  ', u);
}
if (missing.length || stale.length) {
  console.error('\n→ npm run sync:lastmod 로 다시 만드세요.');
  process.exit(1);
}
const kinds = new Set(Object.values(map).map((d) => d.slice(0, 10)));
console.log(
  `✓ lastmod 표 ${Object.keys(map).length}개 주소, 날짜 ${kinds.size}종 — 빌드와 일치`,
);
