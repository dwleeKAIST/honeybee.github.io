import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

// ── 사이트맵 lastmod ──────────────────────────────────────────────
//
// 왜 필요한가
//   lastmod 가 없으면 검색엔진은 '이 페이지가 바뀌었다'는 신호를 못 받고
//   자체 일정대로만 다시 긁어갑니다. 고친 내용이 검색결과에 늦게 반영돼
//   손으로 색인 요청을 해야 했습니다.
//
// 어디서 가져오나
//   그 페이지를 만드는 소스 파일의 마지막 커밋 날짜입니다. 파일 수정
//   시각(mtime)은 새로 클론하면 전부 '지금'이 되어 쓸 수 없습니다.
//
// 못 가져오면
//   값을 지어내지 않고 그냥 뺍니다. 틀린 날짜는 없는 것보다 나쁩니다.
//   (git 이 없거나, 얕은 클론이라 이력이 없는 빌드 환경을 대비)
const dateCache = new Map();

function lastCommitDate(file) {
  if (dateCache.has(file)) return dateCache.get(file);
  let out = null;
  try {
    out =
      execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim() || null;
  } catch {
    out = null;
  }
  dateCache.set(file, out);
  return out;
}

/** 주소 → 그 페이지를 만드는 소스 파일 후보 */
function sourceFiles(pathname) {
  const p = pathname.replace(/^\/+|\/+$/g, '');
  const out = [];
  if (p === '') out.push('src/pages/index.astro');
  else {
    out.push(`src/pages/${p}.astro`, `src/pages/${p}/index.astro`);
    const m = p.match(/^([^/]+)\/(.+)$/);
    // 콘텐츠 컬렉션에서 나온 페이지 (건강칼럼 · 진료 항목)
    if (m) out.push(`src/content/${m[1]}/${m[2]}.md`);
  }
  return out.filter(existsSync);
}

let withDate = 0;
let without = 0;

export default defineConfig({
  site: 'https://thesiho.kr',
  integrations: [
    sitemap({
      // 미리보기·테스트 경로가 생기면 사이트맵에 들어가지 않게 막아 둡니다.
      // (404 는 Astro 가 알아서 빼고, 지금은 걸리는 주소가 없습니다)
      filter: (page) => !/\/(preview|draft|test)\//.test(page),
      serialize(item) {
        const files = sourceFiles(new URL(item.url).pathname);
        const dates = files.map(lastCommitDate).filter(Boolean).sort();
        const lastmod = dates.length ? dates[dates.length - 1] : null;
        if (lastmod) {
          withDate += 1;
          return { ...item, lastmod };
        }
        without += 1;
        return item;
      },
    }),
  ],
  hooks: {},
});

process.on('exit', () => {
  if (withDate || without) {
    console.log(
      `[sitemap] lastmod — 넣음 ${withDate}개, 날짜를 못 찾아 생략 ${without}개`,
    );
  }
});
