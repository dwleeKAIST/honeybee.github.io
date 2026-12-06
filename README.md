# 시호한의원 홈페이지

Astro 정적 사이트. 자세한 작업 가이드는 CLAUDE.md 참고.

## 배포

Cloudflare Workers 정적 자산 방식입니다 (Pages 아님). `wrangler.jsonc` 의
Worker 이름은 `thesiho` 이고, Astro 가 만든 `dist/` 를 그대로 서빙합니다.

- 빌드 명령 `npm run build`, 출력 디렉터리 `dist`, 프로덕션 브랜치 `main`
- main 에 push 하면 2~3분 뒤 thesiho.kr 에 반영됩니다
- 배포 후 확인: `/sitemap-index.xml`, `/robots.txt`, `/llms.txt`

## 탕전 실적 띠 (홈 하단)

"원내 탕전실 · 최근 조제일 7일 · N건" 이라는 흐르는 띠입니다. 숫자는 매일
아침 7시(KST) 에 시호 포탈에서 받아옵니다.

```
포탈 API ──> .github/workflows/sync-decoctions.yml (07:00 KST)
             └─ scripts/sync-decoctions.mjs
                └─ src/data/decoctions.json 갱신 → main 커밋 → 자동 배포
```

| 파일 | 역할 |
| --- | --- |
| `src/components/DecoctionTicker.astro` | 띠. 데이터가 비면 아무것도 렌더하지 않습니다 |
| `src/data/decoctions.json` | 집계 결과. **사람이 직접 고치지 마세요** |
| `src/data/decoction-labels.json` | 포탈의 분류를 공개 이름으로 바꾸는 표 |
| `scripts/sync-decoctions.mjs` | 받아서 집계 |

### 알아둘 점

- **환자 정보는 표시하지 않습니다.** 날짜 · 한약 종류 · 건수만 집계합니다.
  포탈 쪽에서도 환자 이름과 약재 구성은 애초에 내보내지 않습니다
- **이름표에 등록된 분류만 나갑니다.** 등록되지 않은 값은 버립니다.
  예상 못 한 데이터가 그대로 홈페이지에 실리지 않게 하는 장치입니다
- **조제가 없던 날은 갱신하지 않습니다.** 0건으로 덮어써 띠가 사라지지 않도록,
  이전 기록을 그대로 둡니다
- **'조제일 7일' 은 달력 7일이 아닙니다.** 조제 기록이 있는 최근 7일치라
  달력으로는 열흘 넘게 걸칠 수 있습니다. 머리글 옆에 실제 날짜 범위를 적습니다

### 표시할 종류를 추가하려면

`src/data/decoction-labels.json` 의 `rules` 에 한 줄 넣습니다. 규칙은 세 가지
형태이고 위에서부터 먼저 맞는 것을 씁니다.

```json
{ "match": "비염", "label": "비염 한약" }              // 들어 있으면
{ "prefix": "TA", "label": "교통사고 한약" }           // 로 시작하면
{ "pattern": "^[0-9]+-[0-9]+$", "label": "기본 보약" } // 정규식
```

포탈의 드롭다운 목록(`siho_portal` 의 `client/src/tabs/Decoction/decoctionKinds.js`)
과 맞춰야 합니다. 한쪽에만 추가하면 띠에 나타나지 않습니다.

## 원내 사진 올리기

`public/images/` 에 아래 이름으로 올리면 해당 위치에 자동으로 표시됩니다.
파일이 없으면 그 자리가 렌더되지 않으므로, 한 장만 올려도 됩니다.
확장자는 `jpg` · `jpeg` · `png` · `webp` 무엇이든 됩니다.

| 파일 이름 | 사진 | 표시되는 곳 |
| --- | --- | --- |
| `room-entrance` | 층 복도에서 본 입구 (간판 · 진료시간 안내판) | 오시는 길 맨 위 |
| `room-reception` | 접수 데스크와 대기 공간 | 오시는 길 |
| `room-hallway` | 원내 복도 | 오시는 길 |
| `room-consult-desk` | 진료실 (책상 · 서가) | 오시는 길 |
| `room-acupuncture` | 침 치료실 (커튼으로 나뉜 침대) | 통증 · 교통사고 · 오시는 길 |
| `room-chuna` | 추나 치료실 (추나 베드) | 체형교정 · 오시는 길 |
| `room-washstand` | 세면대 | 오시는 길 |
| `room-sign` | 시호한의원 간판 | 시호는 무슨 뜻인가요 |
| `room-inbody` | 검사·상담 공간 (인바디 · 신장계) | 소아 진료 |
| `care-chuna` | 추나요법 시술 장면 | 체형교정 · 통증 |
| `care-highfreq` | 윈백 고주파 온열치료 장면 | 소화 · 월경통 · 통증 |
| `care-megayakchim` | 메가약침 주입 장치 | 소화 |
| `care-ultrasound-gyn` | 복부 초음파로 자궁을 확인하는 장면 (올라와 있음) | 월경통 |
| `product-gongjindan-package` | 공진단 선물 포장 상자 (올라와 있음) | 공진단 |
| `product-gongjindan-open` | 상자를 열어 금박 환 열 개가 보이는 사진 (올라와 있음) | 공진단 |
| `product-gongjindan-sahyang` | 사향 품질보증서 · CITES 인증 사향 · 공진단 한 환 (올라와 있음) | 공진단 |
| `product-diet-capsule` | 시호 로고 다이어트 캡슐과 면 파우치 (올라와 있음) | 한방 다이어트 |
| `product-bopyego` | 보폐고 제품 | 보폐고 |

`room-*` 은 공간, `care-*` 는 실제 치료 모습, `product-*` 는 제품입니다.

**아직 어디에도 쓰지 않는 파일** — `gift-wrap-bojagi` (보자기로 포장한
공진단 선물 그림). 보관만 해 둔 것이라 `src/lib/img.ts` 에 자리를 만들지
않았고 어느 페이지에도 나오지 않습니다. 쓸 자리가 정해지면 img.ts 에
이름을 넣고 Photos 로 배치하면 됩니다. 보자기 포장이 추석 행사
(9/1~10/18) 한정 혜택이라면, 상시 페이지에 넣을 때 문구에 주의하세요.

⚠ 예전 **붉은 공진단 케이스**(`product-gongjindan-red`)와 **검정 경옥고
케이스**(`product-gyeongokgo-black`)는 더 이상 쓰지 않는 포장입니다
(원장 확인, 2026-09). 다시 올리지 마세요. 지금 쓰는 포장은
`product-gongjindan-package` 입니다.

⚠ **배경에 찍힌 남의 개인정보도 지우고 올려주세요.** `care-ultrasound-gyn`
원본에는 기기 옆에 수리기사 명함(이름 · 휴대전화 · 개인 이메일)이 찍혀
있어 지운 뒤 올렸습니다(2026-09). 화면에서는 작아 안 보여도 파일을
내려받아 확대하면 읽힙니다. 명함 · 처방전 · 접수 명단 · 모니터의 환자
정보가 배경에 없는지 확인해 주세요.

⚠ 환자가 등장하는 사진은 **본인 동의를 받은 것만** 올려주세요. 얼굴이나
신체 특징으로 알아볼 수 있으면 개인정보입니다. 지금 자리를 잡아 둔
`care-*` 사진의 모델은 원장의 동생이며 본인 동의를 받았습니다
(원장 확인, 2026-09).

오시는 길의 「원내는 어떻게 되어 있나요?」에서 `room-entrance` 를 뺀
나머지 여섯 장이 격자로 함께 보이고, 추나·침 치료실은 해당 진료
페이지에도 한 장씩 들어갑니다.

이미 올라와 있는 사진: `doctors-together` `consult-room`
`doctor-kim-eunmi` `doctor-park-jonggyu` `profile-*` `schedule`
`ultrasound-*` `menstrual-pain-*`

⚠ 환자가 찍힌 사진, 환자 이름·처방전·연락처가 보이는 사진은 올리지
마세요. 의료법 제19조(비밀 누설 금지)와 개인정보보호법 제23조(민감정보)에
걸립니다.

### 원내 탕전실 사진 (선택)

띠 안에 원내 탕전실 사진을 넣을 수 있습니다. `public/images/` 에 아래
이름으로 올리면 그 사진만 표시되고, 없으면 사진 영역 자체가 나오지
않습니다. 네 장 중 한 장만 올려도 됩니다.

| 파일 이름 | 내용 |
| --- | --- |
| `decoction-room` | 조제탕전실 유리창 (약재 진열) |
| `decoction-sign` | 조제탕전실 명패 |
| `decoction-weighing` | 약재 계량·조제 |
| `decoction-brewing` | 탕전 과정 |
| `decoction-packed` | 조제를 마친 한약 |

확장자는 `jpg` · `jpeg` · `png` · `webp` 무엇이든 됩니다.

⚠ 환자 이름·처방전·연락처가 찍힌 사진은 올리지 마세요. 의료법
제19조(비밀 누설 금지)와 개인정보보호법 제23조(민감정보)에 걸립니다.

### 처음 켤 때

Actions 시크릿 두 개가 필요합니다. 없으면 워크플로가 아무 일도 하지 않습니다.

```
SIHO_EXPORT_URL     https://<포탈 주소>/api/public/decoction-stats?days=60
SIHO_EXPORT_SECRET  포탈의 PUBLIC_STATS_SECRET 과 같은 값
```

`Settings → Actions → General → Workflow permissions` 을 **Read and write** 로
두어야 합니다. 워크플로가 `decoctions.json` 을 main 에 커밋하기 때문입니다.

바로 확인하려면 `Actions → 탕전 실적 갱신 → Run workflow`.

## 검색 등록과 색인 (SEO)

### 대표 주소

대표 주소는 `https://thesiho.kr` 입니다 (https · www 없음). 모든 페이지의
canonical, Open Graph, 사이트맵, 구조화 데이터가 이 주소를 씁니다.

**⚠ 아직 안 된 것 — www 주소가 리다이렉트되지 않습니다.**
`https://www.thesiho.kr/` 과 `https://thesiho.kr/` 이 **둘 다 200 으로 같은
내용**을 주고 있습니다. 검색엔진에는 같은 사이트가 두 벌로 보입니다.

이것은 **코드로 고칠 수 없습니다.** `_redirects` 파일은 경로만 보고
호스트명은 못 봅니다(Cloudflare 문서상 domain-level redirect 미지원).
Cloudflare 대시보드에서 설정해야 합니다.

1. DNS → `www` 에 **프록시 켠(주황 구름)** A 레코드 `192.0.2.0` 추가
   (실제로 연결되지 않는 자리표시 주소입니다. 리다이렉트 규칙이 걸리려면
   프록시된 DNS 레코드가 있어야 합니다)
2. Rules → Overview → Create rule → **Redirect Rule**
   - When incoming requests match: **Wildcard pattern**
     Request URL `https://www.thesiho.kr/*`
   - Then: Target URL `https://thesiho.kr/${1}`
   - Status code **301**, Preserve query string 켜기
   - 처음에는 302 로 두고 확인한 뒤 301 로 바꾸는 편이 안전합니다
     (브라우저가 301 을 캐시합니다)
3. SSL/TLS → Edge Certificates → **Always Use HTTPS** 켜기 (http → https)

확인:

```
curl -I https://www.thesiho.kr/autonomic/
# 301 과 location: https://thesiho.kr/autonomic/ 가 나와야 합니다
```

### 사이트맵

`https://thesiho.kr/sitemap-index.xml` (robots.txt 에 적혀 있습니다).
`sitemap.xml` 은 없습니다 — 서치콘솔·서치어드바이저에는 index 주소를
넣으세요.

`lastmod` 는 그 페이지를 만드는 소스 파일의 **마지막 커밋 날짜**이며,
`src/data/lastmod.json` 표에서 읽습니다.

**페이지를 고치면 커밋 전에 표를 다시 만드세요.**

```
npm run build && npm run sync:lastmod
```

`npm run check:lastmod` 가 표에 빠진 페이지를 잡아 줍니다.

⚠ **빌드할 때 git 에서 바로 읽으면 안 됩니다.** 그렇게 했다가 한 번
틀렸습니다 — Cloudflare 가 저장소를 얕은 클론(`--depth 1`)으로 받아
가서 `git log -1 -- <파일>` 이 모든 파일에 대해 '맨 위 커밋 날짜'를
돌려줬고, 42개 페이지가 전부 같은 날 바뀐 것처럼 나갔습니다. git 이
실패한 게 아니라 그럴듯한 틀린 값을 준 경우라 예외 처리로는 걸러지지
않았습니다. 그래서 전체 이력이 있는 곳에서 미리 만들어 커밋합니다.

`sync:lastmod` 는 얕은 클론이면 전체 이력을 받아 보고, 그래도 안 되면
멈춥니다. 날짜가 한 종류로 뭉쳐도 멈춥니다.

### 검색엔진 소유확인 코드

`src/layouts/Base.astro` 가 빌드할 때 환경변수에서 읽습니다.
**값이 없으면 태그 자체를 내보내지 않습니다.**

| 환경변수 | 쓰임 | 지금 상태 |
| --- | --- | --- |
| `NAVER_SITE_VERIFICATION` | 네이버 서치어드바이저 | 코드에 기본값이 들어 있어 안 넣어도 됩니다 |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console | **아직 없음.** 넣어야 구글 소유확인이 됩니다 |

넣는 곳: Cloudflare 대시보드 → Compute → `thesiho` → Settings →
Variables and Secrets → **Variable** 로 추가 → 재배포.

로컬에서 확인하려면:

```
GOOGLE_SITE_VERIFICATION=받은코드 npm run build
grep google-site-verification dist/index.html
```

### 이미지

`public/images/` 의 사진은 **긴 변 1600px WebP** 로 올립니다. 화면에서
가장 크게 쓰이는 자리가 1500px 남짓이라 그 이상은 전송 낭비입니다.

```
convert 원본.jpg -resize '1600x1600>' -quality 80 -define webp:method=6 \
  -strip public/images/이름.webp
```

`width`/`height` 는 손으로 적지 마세요. `imgSize()`(`src/lib/img.ts`)가
파일 헤더에서 실제 크기를 읽습니다. 손으로 적으면 사진을 다시 뽑았을 때
값이 어긋나고, 그만큼 화면이 밀립니다(CLS).

`og-image.jpg` 는 WebP 로 바꾸지 마세요 — 일부 SNS 미리보기가 WebP 를
못 읽습니다.
