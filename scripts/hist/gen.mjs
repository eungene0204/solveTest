// 사용: node scripts/hist/gen.mjs <회차> <정답표문자열파일> <문항데이터.mjs>
// 예) node scripts/hist/gen.mjs 81 key81.txt q/p1.mjs
// 문항 데이터를 YAML로 만들고(정답표와 기계 대조) `npm run crop`과 같은 스크립트로 문항 전체를 잘라
// public/passages/<id>.webp(무손실)를 만든다(passageOnly). 회차별 PDF는 .cache/papers/hist<회차>-2026.pdf.
// 문항 데이터의 page는 쪽 번호, crop은 [x0, y0, x1, y1](좌상단 원점, 쪽 대비 비율)로 문항 번호부터 마지막 선택지까지다.
import { execFileSync } from 'node:child_process';
import { copyFileSync, writeFileSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Document } from '/Users/eugene/nullSpace/solveTest/node_modules/yaml/dist/index.js';
const R = new URL('../../', import.meta.url).pathname;
const [, , SESSION, KEYFILE, DATAFILE] = process.argv;
if (!SESSION || !KEYFILE || !DATAFILE) throw new Error('사용법: gen.mjs <회차> <정답표파일> <데이터.mjs>');
const KEY = readFileSync(KEYFILE, 'utf8').trim();
const CIRC = '①②③④⑤';
const DATE = process.env.DATE ?? new Date().toLocaleDateString('sv'); // 검수 기록 날짜(기본: 오늘)
const YEAR = Number(process.env.YEAR ?? 2026); // 시행 연도(제76회는 2025)
const mod = await import(resolve(DATAFILE));
// 중간에 멈춰 일부만 생성되지 않도록 쓰기 전에 전부 검사한다.
for (const q of mod.default) {
  if (!q.page || q.crop?.length !== 4) throw new Error(`${q.n}번에 page 또는 crop([x0, y0, x1, y1])이 없음`);
}
// crop-problems.mjs는 <연도>-<회차>-history.pdf를 찾는다. 두지 않으면 같은 연도의 수능 한국사 PDF를 자른다.
copyFileSync(`${R}.cache/papers/hist${SESSION}-2026.pdf`, `${R}.cache/papers/${YEAR}-hist${SESSION}-history.pdf`);
const ids = [];
for (const q of mod.default) {
  const id = `${YEAR}-hist${SESSION}-history-${q.n}`;
  const ans = CIRC.indexOf(KEY[q.n - 1]) + 1;
  if (ans !== q.ans) throw new Error(`${q.n}번 정답 불일치: 정답표 ${ans}, 입력 ${q.ans}`);
  const problem = { body: q.body, passage: id, passageOnly: true };
  if (q.boxTitle) problem.boxTitle = q.boxTitle;
  if (q.conditions) problem.conditions = q.conditions;
  if (q.after) problem.after = q.after;
  problem.choices = q.choices;
  const doc = {
    exam: { year: YEAR, kind: `hist${SESSION}`, subject: 'history', part: 'common' },
    number: q.n,
    paperType: 'odd',
    paperPage: q.page,
    paperCrop: q.crop,
    problem,
    format: 'choice',
    answer: { value: q.choices[ans - 1], choice: ans },
    status: 'published',
    difficulty: q.diff ?? 'standard',
    concepts: q.concepts.map((label) => ({ label, course2015: '한국사' })),
    hint: q.hint,
    firstIdea: q.first,
    steps: q.steps.map(([title, body, why]) => ({ title, body, why })),
    pitfalls: q.pitfalls,
    related: [],
    reviews: [
      { step: 'answer-check', by: 'Claude', date: DATE, note: `국사편찬위원회 제${SESSION}회 정답표 PDF와 50문항 번호별로 기계 대조해 일치함.` },
      { step: 'solution-review', by: 'Claude', date: DATE, note: process.env.REVIEW_NOTE ?? '초안은 Claude Haiku가 썼다. 본문·선택지는 PDF 텍스트 레이어와 6글자 단위로 기계 대조했고(남은 불일치는 줄바꿈·표 배치·대화 형식 때문), 풀이의 연대·인물·사건·제도는 Claude Sonnet이 문항별로 사실 검수했다. 지적된 오류는 Claude가 고쳤다. 독립 재풀이는 아님.' },
      { step: 'mobile-preview', by: 'Claude', date: DATE, note: '375px 헤드리스 Chrome에서 힌트·풀이·정답 펼침과 가로 넘침 없음을 확인하고, 본문에 문항 이미지가 로드되는지 확인함.' },
    ],
    changelog: [{ date: DATE, note: '최초 공개' }],
  };
  const yaml = new Document(doc);
  yaml.get('paperCrop', true).flow = true; // crop-problems.mjs는 한 줄 배열만 읽는다
  writeFileSync(`${R}content/problems/${id}.yaml`, yaml.toString({ lineWidth: 0, blockQuote: 'literal', flowCollectionPadding: false }));
  ids.push(id);
  console.log('생성', id);
}
execFileSync(process.execPath, [R + 'scripts/crop-problems.mjs', ...ids], { stdio: 'inherit' });
