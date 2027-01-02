// 건강칼럼 분류 버튼의 묶음표. 칼럼 frontmatter 의 category('수험생 · 두통')
// 앞부분을 보고 아래 묶음 가운데 하나로 넣습니다. 글이 없는 묶음은 버튼이
// 나오지 않으므로, 앞으로 쓸 분류를 미리 적어 두어도 됩니다.
//
// 새 분류로 글을 쓰면 category 앞부분을 match 에 추가하세요. 어느 묶음에도
// 맞지 않는 글은 맨 끝 '진료 이야기' 로 들어갑니다.
export const COLUMN_TOPICS: { key: string; label: string; match: string[] }[] = [
  { key: 'child-student', label: '소아 · 수험생', match: ['소아', '수험생'] },
  // '수험생 · 비염'처럼 앞이 '수험생'인 분류는 위 child-student 가 먼저 잡으므로,
  // 이 묶음에는 성인·일반 비염 글만 들어옵니다(앞에서부터 처음 맞는 묶음 하나).
  { key: 'rhinitis', label: '비염 · 호흡기', match: ['비염', '호흡기', '후비루', '축농증', '보폐고'] },
  { key: 'herbal', label: '한약 · 탕전', match: ['한약', '탕전', '진료 이야기 · 탕전'] },
  { key: 'gongjindan', label: '공진단 · 보약', match: ['공진단', '보약', '경옥고'] },
  { key: 'skin', label: '피부미용', match: ['피부', '매선'] },
  { key: 'insurance-pain', label: '건강보험 · 통증', match: ['건강보험', '통증', '추나', '교통사고'] },
  { key: 'story', label: '진료 이야기', match: [] },
];

/** category 문자열 → 묶음 key. 앞에서부터 처음 맞는 묶음 */
export function topicOf(category: string): string {
  const c = category.replace(/\s+/g, ' ').trim();
  for (const t of COLUMN_TOPICS) {
    if (t.match.some((m) => c === m || c.startsWith(m))) return t.key;
  }
  return 'story';
}
