// public/images/ 에 파일이 있으면 경로를, 없으면 null을 돌려줍니다.
// 사진을 나중에 올려도 되도록, 파일이 없으면 그 자리를 비워 둡니다.
// 빌드는 프로젝트 루트에서 실행되므로 cwd 기준으로 확인합니다.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// 확장자를 신경 쓰지 않아도 되도록, 이름이 같으면 아래 순서로 찾습니다.
const EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.JPG', '.JPEG', '.PNG'];

/**
 * 파일명을 확장자 없이 넘기면 알아서 찾습니다.
 *   img('doctors-together')  →  '/images/doctors-together.png' (있는 것)
 * 확장자를 붙여 넘기면 그 파일만 찾습니다.
 */
export function img(name: string): string | null {
  const dir = join(process.cwd(), 'public/images');
  const candidates = /\.[a-zA-Z0-9]+$/.test(name)
    ? [name]
    : EXTS.map((e) => name + e);
  for (const file of candidates) {
    if (existsSync(join(dir, file))) return `/images/${file}`;
  }
  return null;
}

/**
 * 사이트에서 쓰는 사진 이름. 확장자는 적지 않습니다.
 * public/images/ 에 아래 이름으로 올리면 해당 위치에 자동으로 표시됩니다.
 * (jpg · jpeg · png · webp 무엇이든 됩니다)
 */
export const photos = {
  /**
   * 피부클리닉 히어로 이미지 컷 — /skin-care/
   *
   * 출처: 원장님이 직접 생성하신 이미지입니다 (원장 확인, 2026-11).
   * 실존 인물이 아니므로 초상권·스톡 라이선스 문제가 없습니다.
   *
   * ⚠ 환자 사진이 아닙니다. 환자나 치료 결과로 보이게 쓰지 마세요
   *   (의료법 제56조 제2항 — 치료 전후 사진·치료경험담 금지).
   *   화면에도 '이미지 컷입니다. 환자 사진이나 치료 전후 사진이
   *   아닙니다' 라고 표시해 두었으니 그 문구를 빼지 마세요.
   */
  beautyHero: 'beauty-hero',
  beautyHero640: 'beauty-hero-640',
  /** 의료진 2인 사진 — 홈 히어로, 의료진 소개 */
  together: 'doctors-together',
  /** 접수 데스크와 대기 공간 — 오시는 길 */
  roomReceptionDesk: 'room-reception',
  /** 진료실 상담 — 의료진 소개 */
  consult: 'consult-room',
  /** 김은미 대표원장 — 인물 사진 */
  kimEunmi: 'doctor-kim-eunmi',
  /** 박종규 진료원장 — 인물 사진 */
  parkJonggyu: 'doctor-park-jonggyu',
  /** 김은미 대표원장 — 이력 카드 이미지 */
  cardKimEunmi: 'profile-kim-eunmi',
  /** 박종규 진료원장 — 이력 카드 이미지 */
  cardParkJonggyu: 'profile-park-jonggyu',
  /** 진료시간표 이미지 — 의료진 소개 */
  schedule: 'schedule',
  /** 월경통 발생 기전 인포그래픽 — 수험생 클리닉 월경통 항목 */
  menstrualMechanism: 'menstrual-pain-mechanism',
  /** 월경통 첩약 건강보험 인포그래픽 — 자주 묻는 질문 */
  menstrualInsurance: 'menstrual-pain-insurance',
  /** 보폐고 제품 사진 — 보폐고 안내. 실제 원내 제품 사진만 올립니다 */
  bopyego: 'product-bopyego',
  /*
   * 붉은 공진단 케이스(product-gongjindan-red)와 검정 경옥고 케이스
   * (product-gyeongokgo-black)는 더 이상 쓰지 않아 내렸습니다
   * (원장 확인, 2026-09). 다시 올리지 마세요.
   */
  /**
   * 공진단 선물 포장 — 공진단 안내.
   * 원장이 미리캔버스에서 직접 만든 이미지입니다(원장 확인, 2026-09).
   * ⚠ 상자에 인쇄된 중국어 문구('건강은 인생 최고의 선물' 등)를 alt 나
   *    본문으로 옮겨 적지 마세요. 사진 속 글자와 달리 사이트가 직접
   *    하는 주장이 됩니다(의료법 제56조).
   */
  productGongjindanPackage: 'product-gongjindan-package',
  /**
   * 공진단 상자를 열어 금박 환 열 개가 담긴 모습 — 공진단 안내.
   * ⚠ 상자 뚜껑 안쪽의 한문 문구(百病不生 등)를 alt 나 본문으로 옮겨
   *    적지 마세요. 사진 속 글자와 달리 사이트가 직접 하는 주장이
   *    됩니다(의료법 제56조).
   */
  productGongjindanOpen: 'product-gongjindan-open',
  /**
   * 사향 품질보증서와 CITES 인증 사향, 공진단 한 환 — 공진단 안내.
   * ⚠ 사진 안의 안내 카드에 '효과가 탁월', '극대화하는 효과' 같은
   *    문구가 읽힙니다. 원장이 확인한 뒤 그대로 쓰기로 했습니다
   *    (2026-09). 다만 그 문구를 alt 나 본문으로 옮겨 적지 마세요.
   *    사진 속 글자와 달리 사이트가 직접 하는 주장이 됩니다
   *    (의료법 제56조).
   */
  productGongjindanSahyang: 'product-gongjindan-sahyang',
  /** 시호 로고가 인쇄된 다이어트 캡슐 — 한방 다이어트 */
  productDietCapsule: 'product-diet-capsule',

  /* ── 원내 시설 사진 ────────────────────────────────────────
     ⚠ 환자가 찍힌 사진, 이름·처방전·연락처가 보이는 사진은 올리지
        마세요. 의료법 제19조(비밀 누설 금지), 개인정보보호법 제23조.
     올린 것만 표시되고 없는 것은 그 자리가 렌더되지 않습니다. */
  /** 추나 치료실 — 체형교정 · 추나요법 */
  roomChuna: 'room-chuna',
  /** 침 치료실 (커튼으로 나뉜 침대) — 통증 · 교통사고 */
  roomAcupuncture: 'room-acupuncture',
  /** 대기 공간 (긴 벤치가 있는 안쪽) — 홈 원내 둘러보기 */
  roomHallway: 'room-hallway',
  /** 건물 층 복도에서 본 입구 — 홈 원내 둘러보기 */
  roomCorridor: 'room-corridor',
  /** 세면대 — 오시는 길 */
  roomWashstand: 'room-washstand',
  /** 진료실 전경 (책상·서가·상담용 스툴) — 오시는 길, 홈 원내 둘러보기 */
  roomConsultDesk: 'room-consult-desk',
  /** 「1 진료실」 입구에서 본 책상과 서가 — 홈 원내 둘러보기 */
  roomConsultEntry: 'room-consult-entry',
  /** 층 복도에서 본 입구 — 간판과 진료시간 안내판. 오시는 길 */
  roomEntrance: 'room-entrance',
  /** 시호한의원 간판 — 시호는 무슨 뜻인가요 */
  roomSign: 'room-sign',
  /** 인바디와 신장계가 있는 검사·상담 공간 — 소아 진료 */
  roomInbody: 'room-inbody',

  /* ── 진료 장면 사진 ────────────────────────────────────────
     공간 사진(room-*)과 달리 실제 치료 모습입니다.
     ⚠ 환자가 등장하는 사진은 본인 동의를 받은 것만 올려주세요.
        얼굴이나 신체 특징으로 알아볼 수 있으면 개인정보입니다.
     지금 올라와 있는 care-* 사진의 모델은 원장의 동생이며 본인 동의를
     받았습니다(원장 확인, 2026-09). 새 사진을 올릴 때도 같은 확인이
     필요합니다. */
  /** 추나요법 시술 장면 — 체형교정 · 통증 */
  careChuna: 'care-chuna',
  /** 윈백 고주파 온열치료 장면 — 소화 · 월경통 · 통증 */
  careHighfreq: 'care-highfreq',
  /** 메가약침 주입 장치 — 소화 */
  careMegayakchim: 'care-megayakchim',
  /** 복부에 침을 놓는 장면. 얼굴도, 알아볼 만한 신체 특징도 없습니다 */
  careAcupuncture: 'care-acupuncture',
  /*
   * 아래 세 장은 환자분이 뒤에서 알아볼 수 있게 찍혔습니다.
   * 본인 공개 동의를 받았습니다(원장 확인, 2026-10).
   * 새 사진을 올릴 때도 같은 확인이 필요합니다.
   */
  /** 등에 부항을 붙인 모습 — 통증 */
  careCupping: 'care-cupping',
  /** 저주파와 적외선 온열치료 장면 — 소화 · 통증 */
  careTens: 'care-tens',
  /** 한의사가 환자의 등에 침을 놓는 장면 — 통증 · 초음파 진료 */
  careAcupunctureBack: 'care-acupuncture-back',
  /** 원내 혈액검사 장비와 측정항목 안내 — 자율신경 · 갱년기 */
  careBloodtest: 'care-bloodtest',
  /** 복부 초음파로 자궁을 확인하는 장면 — 월경통 */
  /**
   * ⚠ 원본 사진에는 기기 옆에 수리기사 명함(이름·휴대전화·개인 이메일)이
   *    찍혀 있었습니다. 올린 파일에서는 지웠습니다(2026-09).
   *    원본으로 덮어쓰지 마세요. 개인정보보호법 제15조·제17조.
   */
  careUltrasoundGyn: 'care-ultrasound-gyn',
  /**
   * 원내 탕전실 사진 — 홈 하단 조제 현황 띠.
   * 네 장 모두 올려도 되고 한 장만 올려도 됩니다. 있는 것만 표시됩니다.
   * ⚠ 환자 이름·처방전·연락처가 찍힌 사진은 올리지 마세요.
   *   의료법 제19조(비밀 누설 금지), 개인정보보호법 제23조(민감정보).
   */
  decoctionRoom: 'decoction-room',
  /** 조제탕전실 명패 */
  decoctionSign: 'decoction-sign',
  /** 조제탕전실 명패와 안을 볼 수 있는 창 */
  decoctionWindow: 'decoction-window',
  decoctionWeighing: 'decoction-weighing',
  decoctionBrewing: 'decoction-brewing',
  decoctionPacked: 'decoction-packed',
} as const;

/**
 * 이미지의 실제 가로·세로를 읽습니다 (빌드할 때 파일 헤더만 읽습니다).
 *
 * 왜 필요한가
 *   <img> 에 width/height 가 없으면 브라우저가 사진을 다 받을 때까지
 *   높이를 모릅니다. 그동안 아래 글이 위로 올라와 있다가 사진이 뜨면서
 *   툭 밀립니다(CLS). 읽던 줄을 놓치고, 검색 순위에도 반영됩니다.
 *
 * 외부 라이브러리를 쓰지 않고 헤더만 직접 읽습니다. 읽지 못하면
 * null 을 돌려주고, 쓰는 쪽에서 속성을 빼면 됩니다.
 */
export function imgSize(
  name: string,
): { width: number; height: number } | null {
  const rel = /^\//.test(name) ? name : (img(name) ?? '');
  if (!rel) return null;
  const file = join(process.cwd(), 'public', rel.replace(/^\//, ''));
  if (!existsSync(file)) return null;
  let b: Buffer;
  try {
    b = readFileSync(file);
  } catch {
    return null;
  }

  // PNG — IHDR 가 항상 맨 앞에 옵니다
  if (b.length > 24 && b.toString('ascii', 1, 4) === 'PNG') {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }

  // WebP — RIFF 컨테이너. VP8 / VP8L / VP8X 세 가지가 있습니다
  if (b.length > 30 && b.toString('ascii', 0, 4) === 'RIFF' &&
      b.toString('ascii', 8, 12) === 'WEBP') {
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8 ') {
      return {
        width: b.readUInt16LE(26) & 0x3fff,
        height: b.readUInt16LE(28) & 0x3fff,
      };
    }
    if (kind === 'VP8L') {
      const n = b.readUInt32LE(21);
      return { width: (n & 0x3fff) + 1, height: ((n >> 14) & 0x3fff) + 1 };
    }
    if (kind === 'VP8X') {
      const r24 = (o: number) => b[o] | (b[o + 1] << 8) | (b[o + 2] << 16);
      return { width: r24(24) + 1, height: r24(27) + 1 };
    }
    return null;
  }

  // JPEG — SOF0~SOF15 표지를 찾아 갑니다 (SOF4·SOF8·SOF12 는 크기가 아님)
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) {
        i += 1;
        continue;
      }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}
