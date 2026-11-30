// 사실 검수용 입력 파일을 만든다. 검수 에이전트는 이 파일 하나만 Read로 읽는다.
// 사용법: node scripts/hist/review-input.mjs <출력파일> <데이터.mjs>...
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const [, , out, ...files] = process.argv;
if (!out || !files.length) { console.error('사용법: review-input.mjs <출력파일> <데이터.mjs>...'); process.exit(1); }
const C = '①②③④⑤';
const qs = [];
for (const f of files) qs.push(...(await import(resolve(f))).default);
qs.sort((a, b) => a.n - b.n);
const text = qs.map((q) => [
  `## ${q.n}번 (정답 ${C[q.ans - 1]})`,
  `질문: ${q.body}`,
  q.conditions ? `자료: ${q.conditions.join(' / ').replace(/\n+/g, ' ')}` : '',
  q.after ? `덧붙임: ${q.after}` : '',
  `선택지: ${q.choices.map((c, i) => `${C[i]} ${c}`).join(' ')}`,
  q.img ? `이미지 자료 ${q.img.length}개(내용은 보이지 않음)` : '',
  `힌트: ${q.hint}`, `첫 발상: ${q.first}`,
  ...q.steps.map(([t, b, w], i) => `풀이${i + 1} ${t}: ${b} (왜: ${w})`),
  `함정: ${q.pitfalls.join(' | ')}`,
].filter(Boolean).join('\n')).join('\n\n');
writeFileSync(out, text);
const gaps = qs.map((q) => q.n).filter((n, i, a) => i > 0 && n !== a[i - 1] + 1);
console.log(`${qs.length}문항 ${text.length}자${gaps.length ? ' (번호 불연속: ' + gaps.join(',') + ')' : ''}`);
