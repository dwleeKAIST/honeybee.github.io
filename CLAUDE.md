# 시호한의원 홈페이지 (thesiho.kr)

Astro 기반 정적 사이트. Cloudflare Workers(정적 자산)에 연결되어 main 브랜치에 push하면 자동 배포됩니다.

## 자주 하는 작업

- **진료 항목 추가/수정**: `src/content/treatments/*.md` — frontmatter는 `title`, `summary`(1–2문장, 메타 설명에 사용), `order`, `faqs`(선택). `faqs`에 `q`/`a` 쌍을 넣으면 페이지 하단에 아코디언으로 표시되고 FAQPage 구조화 데이터가 자동 생성됨
- **건강칼럼 글 추가**: `src/content/columns/*.md` — frontmatter는 `title`(글 제목, H1과 `<title>`에 함께 쓰임), `summary`(목록과 메타 설명, 80자 이내), `date`(`YYYY-MM-DD`), `author`, `category`, `related`(관련 페이지 링크 배열), `seoTitle`(선택). **제목이 27자를 넘으면 `seoTitle`에 짧은 제목을 적으세요** — 뒤에 `| 시호한의원`(8자)이 붙어 35자를 넘으면 구글이 자릅니다. `seoTitle`은 `<title>`에만 쓰이고 화면의 H1은 `title` 그대로입니다. 파일 이름이 주소가 되고 목록·sitemap에 자동 반영됨. BlogPosting 구조화 데이터도 자동 생성됨. **`date`는 실제로 올리는 날을 적으세요** — 미래 날짜를 적으면 구조화 데이터의 `datePublished`가 아직 오지 않은 날이 됩니다. 같은 날 여러 편을 올려 목록 순서를 정하고 싶으면 시각까지 적으세요(`'2026-09-23T15:40:00+09:00'`, 따옴표 필요). 날짜 표시는 빌드 서버와 무관하게 한국 시간으로 나갑니다(`src/lib/date.ts`). **⚠ 치료 전후 사진과 환자 후기(치료경험담)는 올리지 마세요 — 의료법 제56조 제2항 금지**
- **FAQ 추가**: `src/content/faq/*.md` — frontmatter는 `question`(환자가 실제 검색할 법한 질문형 문장), `category`, `order`. FAQPage 구조화 데이터는 자동 생성됨
- **보험한약 목록 수정**: `src/data/insurance-herbs.ts`
- **주소/전화/링크/진료시간 수정**: `src/data/clinic.ts` (전 페이지 + JSON-LD에 반영됨). 진료시간을 고치면 `src/content/faq/opening-hours.md` 도 함께 고치세요 — 마크다운에서는 변수를 못 씁니다
- **새 페이지**: `src/pages/*.astro`, 레이아웃은 `src/layouts/Base.astro` 사용
- **폰트 변경**: `src/layouts/Base.astro` 의 `--sans`(본문)와 `--head`(제목) 두 변수. 지금은 둘 다 Pretendard(SIL OFL 1.1, 무료)이며 jsDelivr 에서 버전을 고정한 가변 폰트 한 벌(`pretendard@v1.3.9/…/pretendardvariable-dynamic-subset.min.css`)로 받습니다. dynamic-subset 은 화면에 나온 글자 묶음만 내려받으니 굵기별 파일을 따로 붙이지 마세요
- **색**: `src/layouts/Base.astro` 의 `:root` 에 모여 있습니다(아이보리 `--paper`, 짙은 갈색 글자 `--ink`, 주 버튼 `--primary`, 어두운 띠 `--cocoa`·`--cocoa-2`, 어두운 띠 위 라벨 `--honey`, 꼬리말 `--foot`). 페이지에 색을 직접 적지 말고 이 변수를 쓰세요
- **주 메뉴**: `src/layouts/Base.astro` 의 `nav` 배열(묶음 여섯 개). PC 에서는 마우스를 올리면 펼쳐지고, 모바일에서는 '메뉴' 버튼으로 엽니다
- **탕전 실적 띠에 한약 종류 추가**: `src/data/decoction-labels.json` — 포탈의 분류를 공개 이름으로 바꾸는 표. 등록된 것만 표시되고 나머지는 버립니다. 자세한 내용은 README 참고
- **휴진일·공휴일 (실시간 진료 상태)**: `src/data/clinic.ts` 의 `closedDates`(휴진하는 날)와 `publicHolidays`(공휴일). 매년 12월에 다음 해 공휴일을 추가하세요. 표시는 `src/components/OpenStatus.astro`
- **원내 장비표**: `src/data/equipment.ts` → `/skin-care/#equipment`, `/pain/#equipment`. 제조사·제조국·인허가는 확인된 값만 적으세요. 한 줄이라도 채우면 그 열이 표에 나타납니다
- **자가 체크 문항**: `src/data/self-checks.ts` (`/gongjindan/`, `/rhinitis/` 하단). 결과는 진단이 아니라 '상담 때 확인할 내용'입니다. 점수·판정·처방 권유는 넣지 마세요
- **건강칼럼 분류 버튼**: `src/lib/column-topics.ts` 의 묶음표. 새 분류로 글을 쓰면 `category` 앞부분을 `match` 에 추가하세요. 글이 없는 묶음은 버튼이 나오지 않습니다
- **진료 페이지 아래 「함께 읽으면 좋은 글」**: 칼럼 frontmatter 의 `related` 에 그 페이지 주소를 적으면 자동으로 붙습니다(최신 3편). 진료 페이지는 `<Base treatmentPage>` 로 표시하며, 이때 「시호한의원의 진료 기준」(`src/components/CareStandard.astro`)과 공통 의료 안내(`clinic.medicalNotice`)도 함께 붙습니다
- **홈 '처음 오시는 분' FAQ 네 개**: `src/pages/index.astro` 의 `HOME_FAQ` 배열(FAQ 파일 이름). 답은 `src/content/faq/*.md` 를 고치세요
- **홈 탕전 사진 자리**: `public/images/home-dispensary-1.webp`, `home-dispensary-2.webp` 를 넣으면 조제 현황 옆에 뜨고, 없으면 자리 자체가 사라집니다. 환자가 보이지 않는 원내 사진만 쓰세요
- **`src/data/decoctions.json` 은 사람이 고치지 마세요** — 매일 아침 워크플로가 씁니다

## 콘텐츠 작성 규칙 (GEO)

- **반복되는 문장은 `src/data/clinic.ts` 에 있습니다** — 주소(`address.body` / `address.short`), 초진 안내(`firstVisitNote`), 야간진료(`nightNote`), 복용 중인 약 안내(`currentTreatmentNote`), 대표원장 경력 연수(`leadDoctorYears`). 페이지에 직접 적지 말고 가져다 쓰세요
- **글과 `{식}` 을 다른 줄에 두면 사이 공백이 사라집니다** — `한방병원에서` / 줄바꿈 / `{clinic.leadDoctorYears}` 는 `한방병원에서9년 이상` 으로 나갑니다. 화면은 멀쩡해 보이고 검색엔진만 붙여 읽습니다. 줄 끝에 `{' '}` 를 붙이거나 한 줄에 쓰세요. `npm run check:text` 가 잡습니다
- 제목(H2)은 질문형으로: "추나요법이란 무엇인가요?" — AI 검색 엔진이 인용하기 좋은 형태
- 한 문단에 하나의 주제, 구체적 정보(전화번호, 조건, 위치)를 본문에 직접 포함
- **의료광고법 주의**: 치료 효과 보장("완치", "특효"), 환자 후기, 비교 광고 표현 금지. "~에 사용합니다", "~을 목표로 합니다" 수준으로 작성
- 새 페이지를 만들면 `public/llms.txt`에도 링크 추가

## 배포 (Cloudflare Workers 정적 자산)

- `wrangler.jsonc`의 Worker 이름은 `thesiho`. Astro가 만든 `dist/`를 그대로 서빙하며 서버 코드는 없음
- 빌드 명령 `npm run build`, 출력 디렉터리 `dist`, 프로덕션 브랜치 `main`
- Node 22.12 이상 필요 (Astro 7). 빌드 환경의 버전은 `.nvmrc`로 고정되어 있음
- main에 push하면 약 2~3분 뒤 프로덕션(thesiho.kr) 배포
- 미리보기 주소는 Pages 방식(`<브랜치>.<프로젝트>.pages.dev`)이 아닙니다. Workers는
  Cloudflare 대시보드의 Compute → thesiho → Deployments에서 확인해야 하며,
  `workers.dev` 서브도메인이 꺼져 있으면 미리보기 주소 자체가 없습니다

## 화면 보여 드리기

- **고치고 나면 그 화면을 캡처해서 보여 드립니다.** 글로 설명하는 것보다 원장님이 직접 보시는 편이 빠릅니다. 손댄 페이지를 **모바일(430px)과 PC(1280px)** 로 찍고, 바뀐 자리가 보이도록 그 위치까지 스크롤해서 찍으세요
- 캡처는 `npm run build` 뒤 `dist/` 를 로컬 서버로 띄워서 찍습니다. **브라우저는 바깥 네트워크에 못 나갑니다**. 배포본을 찍고 싶으면 `curl` 로 받아 로컬 빌드와 같은지 확인한 뒤 로컬을 찍고, 같다는 사실을 함께 말씀드리세요
- `python3 -m http.server` 로 띄우세요. `npx serve -s` 는 SPA 모드라 하위 주소를 홈으로 돌려보내 엉뚱한 화면을 찍습니다 (실제로 겪었습니다)
- Playwright 브라우저는 `/opt/pw-browsers/chromium-1194/chrome-linux/chrome` 에 있습니다. `playwright` 패키지는 프로젝트에 없으니 스크래치패드에 `--no-save` 로 설치해 쓰세요
- ⚠ 워크트리 안에 `node_modules` 를 심볼릭 링크로 걸지 마세요. `git worktree remove --force` 가 링크를 따라가 원본을 지웁니다 (실제로 지워 `npm ci` 로 복구했습니다)

## 명령어

- `npm run dev` — 로컬 개발 서버
- `npm run build` — 빌드 검증 (커밋 전 실행 권장)
- `npm run check:decoctions` — 탕전 띠가 세 가지 데이터 상태(비어 있음 / 하루치 / 여러 날)에서 모두 빌드되는지 확인. 티커나 `decoctions.json` 구조를 건드렸으면 실행하세요
- `npm run check:text` — 본문을 고쳤으면 `npm run build` 뒤에 실행하세요. 줄바꿈 때문에 공백이 사라져 단어가 붙는 자리(`한방병원에서9년`), 공백 없는 `<br>`, 35자 넘는 title, 80자 넘는 description, 겹치는 title·H1 을 잡습니다
