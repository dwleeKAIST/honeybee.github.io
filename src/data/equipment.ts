// 원내 장비표. /skin-care/ 와 /pain/ 에 표로 나갑니다(src/components/EquipmentTable.astro).
//
// ⚠ 사이트에 이미 적혀 있던 사실만 옮겼습니다. 제조사·국가·인허가 등급은
//   코드 어디에도 근거가 없어 비워 두었습니다 — TODO: 원장님 확인 필요.
//   장비 뒷면 명판이나 식약처 의료기기 전자민원(emed.mfds.go.kr)의 품목허가
//   내용을 보고 채우세요. 한 줄이라도 채우면 그 열이 표에 나타나고, 빈 칸은
//   '—' 로 나갑니다. 확인하지 않은 값은 절대 적지 마세요(의료법 제56조).
// ⚠ 효과를 약속하는 말('개선', '효과', '즉시' 등)은 use 에 쓰지 않습니다.
//   '~에 사용합니다' 수준으로.

export interface Equipment {
  /** 화면에 나가는 장비 이름. 사이트에 적혀 있던 이름 그대로 */
  name: string;
  /** 방식(레이저 종류, 초음파 등). 사이트에 적혀 있던 표현 그대로 */
  kind: string;
  /** 제조사 — TODO: 원장님 확인 필요 */
  maker?: string;
  /** 제조국 — TODO: 원장님 확인 필요 */
  country?: string;
  /** 식약처 허가·분류(예: 2등급 의료기기) — TODO: 원장님 확인 필요 */
  approval?: string;
  /** 원내 활용 목적 */
  use: string;
  /** 관련 안내 링크(같은 페이지 안의 #id 도 됩니다) */
  href?: string;
}

// 출처: src/pages/skin-care.astro 의 시술 카드(pigmentItems, liftingItems,
// #skin-disease). K-온다는 운영 여부 확인 전이라 넣지 않았습니다.
// 트윙클 실은 장비가 아니라 시술 재료라 넣지 않았습니다.
// 어븀야그는 LADD 스킨부스터에도 쓰이지만(skin-care.astro #ladd), LADD 문구는
// 원장님 확인 전까지 늘리지 않기로 해 여기에는 적지 않았습니다.
export const skinEquipment: Equipment[] = [
  {
    name: '슈링크 유니버스',
    kind: '고강도 집속초음파 (HIFU)',
    use: '피부 속 목표 깊이에 열에너지를 전달하는 리프팅 시술에 사용합니다',
    href: '#lifting',
  },
  {
    name: '헬리오스4',
    kind: '엔디야그 레이저',
    use: '흑자처럼 경계가 뚜렷한 색소 부위 관리에 사용합니다',
    href: '#pigment',
  },
  {
    name: '피코 레이저',
    kind: 'Pico laser',
    use: '피코토닝(제네시스와 듀얼 토닝)과 문신 제거에 사용합니다',
    href: '#pigment',
  },
  {
    name: '제네시스',
    kind: '레이저',
    use: '피코토닝과 함께 듀얼 토닝으로 피부톤 관리에 사용합니다',
    href: '#pigment',
  },
  {
    name: 'CO2 레이저',
    kind: 'CO2 레이저',
    use: '점 · 쥐젖 제거에 사용합니다',
    href: '#pigment',
  },
  {
    name: '어븀야그 레이저',
    kind: 'Er:YAG 레이저',
    use: '점 · 쥐젖 제거에 사용합니다',
    href: '#pigment',
  },
  {
    name: '아토빛',
    kind: '엑시머 레이저',
    use: '아토피 · 발진 등 피부질환 진료에 사용합니다(미용 목적 아님)',
    href: '#skin-disease',
  },
];

// 출처: src/pages/pain.astro (초음파 기기 2대 · 윈백 고주파 2대 · 체외충격파).
// 체외충격파는 기종명이 확인되지 않아 종류 이름으로만 적었습니다.
export const painEquipment: Equipment[] = [
  {
    name: '근골격계 초음파 (2대)',
    kind: '초음파 영상',
    use: '어깨 · 무릎 · 손목 · 족저근막 등을 보며 진찰하고, 초음파약침을 할 때 바늘 위치를 확인하는 데 사용합니다',
    href: '/treatments/yakchim/',
  },
  {
    name: '윈백(Winback) 고주파 (2대)',
    kind: '고주파 치료기',
    use: '근육의 긴장과 만성 통증 부위에 열을 전달하는 데 사용합니다',
  },
  {
    name: '체외충격파 치료기',
    kind: '체외충격파',
    use: '힘줄 · 인대처럼 깊은 조직의 오래된 통증 부위에 사용합니다',
  },
];
