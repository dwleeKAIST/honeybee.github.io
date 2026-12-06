import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, existsSync } from 'node:fs';

// ── 사이트맵 lastmod ──────────────────────────────────────────────
//
// 왜 필요한가
//   lastmod 가 없으면 검색엔진은 '이 페이지가 바뀌었다'는 신호를 못 받고
//   자체 일정대로만 다시 긁어갑니다. 고친 내용이 늦게 반영됩니다.
//
// 왜 git 에서 바로 읽지 않나
//   처음에는 빌드할 때 `git log -1 -- <파일>` 로 읽었습니다. 그런데
//   Cloudflare 가 저장소를 얕은 클론(--depth 1)으로 받아 가서, 모든
//   파일이 '맨 위 커밋 날짜' 하나로 나왔습니다. 42개 페이지가 전부
//   어제 바뀐 것처럼 나갔습니다 — 없는 것보다 나쁩니다.
//   git 이 실패한 게 아니라 그럴듯한 틀린 값을 준 경우라, 실패만
//   막아서는 걸러지지 않았습니다.
//
//   그래서 전체 이력이 있는 곳에서 미리 만들어 커밋합니다.
//     npm run sync:lastmod   표를 다시 만듭니다 (커밋 전에 돌리세요)
//     npm run check:lastmod  빠진 페이지가 있는지 확인합니다
const LASTMOD_FILE = 'src/data/lastmod.json';
const lastmod = existsSync(LASTMOD_FILE)
  ? JSON.parse(readFileSync(LASTMOD_FILE, 'utf8'))
  : {};

let withDate = 0;
let without = 0;

export default defineConfig({
  site: 'https://thesiho.kr',
  integrations: [
    sitemap({
      // 미리보기·테스트 경로가 생기면 사이트맵에 들어가지 않게 막아 둡니다
      filter: (page) => !/\/(preview|draft|test)\//.test(page),
      serialize(item) {
        const d = lastmod[new URL(item.url).pathname];
        if (d) {
          withDate += 1;
          return { ...item, lastmod: d };
        }
        // 날짜를 모르면 지어내지 않고 뺍니다. 틀린 날짜보다 낫습니다.
        without += 1;
        return item;
      },
    }),
  ],
});

process.on('exit', () => {
  if (withDate || without) {
    const kinds = new Set(Object.values(lastmod).map((d) => d.slice(0, 10)));
    console.log(
      `[sitemap] lastmod — 넣음 ${withDate}개(날짜 ${kinds.size}종), 생략 ${without}개`,
    );
    if (without) {
      console.log('[sitemap] 생략된 주소가 있습니다 → npm run sync:lastmod');
    }
  }
});
