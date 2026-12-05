// 한의원 기본 정보 — 이 파일만 수정하면 전 페이지와 구조화 데이터에 반영됩니다.

// 진료 마감 시각. hours 표와 본문 안내 문장 양쪽에 들어가 어긋나기
// 쉬워, 여기서 한 번만 적습니다.
const WEEKDAY_CLOSE = '20:00'; // 월·화·목·금
const WED_CLOSE = '21:00'; // 수요일 야간진료

// 카카오톡 채널. 지금 쓰는 유일한 상담 채널입니다(네이버 톡톡은 없고,
// naverBooking 은 예약 링크입니다). 핸들을 두 번 적어 어긋나지 않도록
// 채팅 주소는 여기서 만들어 씁니다.
const KAKAO_CHANNEL = 'http://pf.kakao.com/_LxdhFG';

export const clinic = {
  name: '시호한의원',
  nameEn: 'SIHO Korean Medicine Clinic',
  // 홈의 <title>. 검색결과에 그대로 노출되므로 감성 문구가 아니라
  // 실제로 검색되는 말로 씁니다. 뒤에 '| 시호한의원'이 자동으로 붙어
  // 최종 30자가 됩니다(구글이 자르지 않는 길이).
  homeTitle: '동탄 한의원 | 통증·내과질환·한약 진료',
  // 구조화 데이터(JSON-LD)와 llms.txt용. 길어도 무방하며 정보가 많은 편이 유리합니다.
  description:
    '경기 화성시 동탄구 목동(동탄2신도시)에 위치한 시호한의원입니다. 한방내과 전문의와 진료원장 2인이 진료합니다. 추나, 도침, 약침, 매선 치료와 자율신경실조·번아웃·이명·불면·소화불량 진료, 수험생·피부미용·다이어트·체형교정 클리닉을 운영합니다.',
  // 홈의 meta description. 검색결과에서 homeTitle 바로 아래 표시됩니다.
  // 네이버가 80자 이내를 권고합니다. 진료 영역이 늘면 여기도 함께 고치세요.
  metaDescription:
    '경기 화성시 동탄구 목동 시호한의원. 통증·자율신경·비염·소화·월경통·소아 진료. 한방내과 전문의 포함 2인 진료, 원내 탕전실.',
  phone: '031-376-1505',
  phoneIntl: '+82-31-376-1505',
  // 화성시가 2026년 2월 1일 일반구를 신설해 동탄구가 생겼습니다.
  // 법정동은 목동이며, 지역 검색에서 '동탄구'와 '목동'이 모두 쓰입니다.
  address: {
    full: '경기 화성시 동탄구 동탄신리천로 407 리더스타워 2층 204~206호',
    street: '동탄구 동탄신리천로 407, 리더스타워 2층 204~206호',
    city: '화성시',
    region: '경기도',
    /** 법정동. 본문에서 '동탄구 목동'처럼 풀어 쓸 때 사용합니다. */
    district: '동탄구',
    dong: '목동',
    // 본문·FAQ 에 쓰는 두 형태. 20곳 넘게 복사돼 있었고 실제로
    // '경기 화성시'와 '경기도 화성시'로 갈려 있었습니다. 호수(204~206호)는
    // 본문에서는 빼고 오시는 길에서만 안내합니다.
    /** 본문에 풀어 쓸 때. 도로명까지 넣습니다 */
    body: '경기 화성시 동탄구 목동, 동탄신리천로 407 리더스타워 2층',
    /** 첫 화면 요약 줄처럼 짧게 쓸 때. 도로명은 생략합니다 */
    short: '경기 화성시 동탄구 목동, 리더스타워 2층',
    postalCode: '',
    country: 'KR',
  },
  links: {
    kakaoMap: 'https://place.map.kakao.com/1899651443',
    naverMap: 'https://naver.me/Fyn3KnhN',
    tMap: 'https://tmap.life/fc669a1f',
    googleMap: 'https://maps.app.goo.gl/kSMzv5j38YLKJhce7',
    kakaoChannel: KAKAO_CHANNEL,
    /** 채널 채팅 화면을 바로 엽니다. 공진단 비대면 진료 문의 버튼이 씁니다 */
    kakaoChat: `${KAKAO_CHANNEL}/chat`,
    naverBooking: 'http://naver.me/GgBsC8Nk',
    blog: 'https://blog.naver.com/hani_mei',
  },
  // 진료시간 — 출처: 네이버 플레이스(시호한의원) 등록 정보
  // schema는 schema.org openingHours 형식. 점심시간은 두 구간으로 분리해 표기합니다.
  // ⚠ src/content/faq/opening-hours.md 에 같은 시간이 글로 적혀 있습니다.
  //    마크다운에서는 변수를 못 쓰므로 여기를 고치면 그 파일도 함께 고치세요.
  hours: [
    {
      days: '월·화·목',
      open: '09:30',
      close: WEEKDAY_CLOSE,
      lunch: '12:30–14:00',
      schema: ['Mo,Tu,Th 09:30-12:30', `Mo,Tu,Th 14:00-${WEEKDAY_CLOSE}`],
    },
    {
      days: '수',
      open: '09:30',
      close: WED_CLOSE,
      lunch: '12:30–14:00',
      note: '야간진료',
      schema: ['We 09:30-12:30', `We 14:00-${WED_CLOSE}`],
    },
    {
      days: '금',
      open: '09:30',
      close: WEEKDAY_CLOSE,
      lunch: '12:30–14:20',
      schema: ['Fr 09:30-12:30', `Fr 14:20-${WEEKDAY_CLOSE}`],
    },
    {
      days: '토',
      open: '09:30',
      close: '14:00',
      note: '점심시간 없이 진료',
      schema: ['Sa 09:30-14:00'],
    },
  ] as {
    days: string;
    open: string;
    close: string;
    lunch?: string;
    note?: string;
    schema: string[];
  }[],
  // 휴진일 — 접수 마감은 진료 종료 30분 전입니다.
  closedDays: '일요일 정기휴무 · 공휴일 휴진',
  lastReception: '접수 마감은 진료 종료 30분 전입니다.',
  // 각 페이지 '상담과 예약' 절의 초진 안내. 17곳에 같은 문장이 들어가
  // 있었고 실제로 한 번 표현이 갈렸습니다(홈은 '총 1시간 가량', 소아는
  // '처음 상담은'). 한 곳에서 관리해 다시 갈리지 않게 합니다.
  //
  // 2026-12 원장 지시로 문구 변경. 이전에는 '1시간 이상'만 적혀 있어
  // 초진 문턱이 높아 보였습니다. 걸리는 시간을 경우별로 나눠 적습니다.
  firstVisitNote:
    '단순 통증 초진은 30~40분 내외로 진료하며, 한약·심층 상담이 필요한 경우 1시간가량 소요될 수 있어 예약 후 내원을 권장드립니다.',
  /** 월·화·목·금 진료 마감 시각. 문장을 직접 이어 쓸 때 씁니다 */
  weekdayClose: WEEKDAY_CLOSE,
  /** 수요일 야간진료 마감 시각. 문장을 직접 이어 쓸 때 씁니다 */
  wednesdayClose: WED_CLOSE,
  // 15곳에 같은 문장이 복사돼 있었습니다. '…운영하여 퇴근 후에도
  // 내원하실 수 있습니다' 처럼 뒤를 이어 쓰는 페이지는 문장을 그대로
  // 쓰되 시각만 wednesdayClose 로 넣으세요.
  nightNote: `수요일은 ${WED_CLOSE}까지 야간진료를 운영합니다.`,
  // 복용 중인 약이 있는 분께 드리는 안내. 6곳에 복사돼 있었습니다.
  currentTreatmentNote:
    '기존 치료를 임의로 중단하지 마시고, 담당 선생님과 상의하시는 것이 좋습니다.',
  // 김은미 대표원장 임상 경력 연수. 본문 5곳에 '9년 이상'이 적혀
  // 있었습니다. 해가 바뀌면 낡는 값이라(2026년 기준) 여기만 고치세요.
  leadDoctorYears: '9년 이상',
};
