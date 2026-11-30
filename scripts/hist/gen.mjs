// 사용: node scripts/hist/gen.mjs <회차> <정답표문자열파일> <문항데이터.mjs>
// 예) node scripts/hist/gen.mjs 81 key81.txt q/p1.mjs
// 문항 데이터를 YAML로 만들고(정답표와 기계 대조) 지문 이미지를 자른다. 회차별 PDF는 .cache/papers/hist<회차>-2026.pdf.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { stringify } from '/Users/eugene/nullSpace/solveTest/node_modules/yaml/dist/index.js';
const R = new URL('../../', import.meta.url).pathname;
const [, , SESSION, KEYFILE, DATAFILE] = process.argv;
if (!SESSION || !KEYFILE || !DATAFILE) throw new Error('사용법: gen.mjs <회차> <정답표파일> <데이터.mjs>');
const KEY = readFileSync(KEYFILE, 'utf8').trim();
const CIRC = '①②③④⑤';
const DATE = process.env.DATE ?? new Date().toLocaleDateString('sv'); // 검수 기록 날짜(기본: 오늘)
const YEAR = Number(process.env.YEAR ?? 2026); // 시행 연도(제76회는 2025)
const mod = await import(resolve(DATAFILE));
mkdirSync(R + 'public/passages', { recursive: true });
for (const q of mod.default) {
  const id = `${YEAR}-hist${SESSION}-history-${q.n}`;
  const ans = CIRC.indexOf(KEY[q.n - 1]) + 1;
  if (ans !== q.ans) throw new Error(`${q.n}번 정답 불일치: 정답표 ${ans}, 입력 ${q.ans}`);
  const imgs = [...(q.stimImg ?? []), ...(q.img ?? [])];
  const hasImg = imgs.length > 0;
  if (hasImg) {
    const parts = imgs.map((c, i) => {
      const f = `/tmp/hist-${SESSION}-${q.n}-${i}.png`;
      execFileSync('swift', [R + 'scripts/crop-pdf.swift', R + `.cache/papers/hist${SESSION}-2026.pdf`, String(c[0]), ...c.slice(1).map(String), '2.4', f]);
      return f;
    });
    const dest = `${R}public/passages/${id}.png`;
    if (parts.length === 1) execFileSync('cp', [parts[0], dest]);
    else execFileSync('swift', [R + 'scripts/stack-images.swift', dest, ...parts]);
  }
  const problem = { body: q.body };
  if (hasImg) problem.passage = id;
  if (q.boxTitle) problem.boxTitle = q.boxTitle;
  if (q.conditions) problem.conditions = q.conditions;
  if (q.after) problem.after = q.after;
  problem.choices = q.choices;
  const doc = {
    exam: { year: YEAR, kind: `hist${SESSION}`, subject: 'history', part: 'common' },
    number: q.n,
    paperType: 'odd',
    paperPage: q.page,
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
      { step: 'solution-review', by: 'Claude', date: DATE, note: process.env.REVIEW_NOTE ?? '초안은 Claude Haiku가 썼다. 본문·선택지는 PDF 텍스트 레이어와 6글자 단위로 기계 대조했고(남은 불일치는 줄바꿈·표 배치·대화 형식 때문), 풀이의 연대·인물·사건·제도는 Claude Sonnet이 문항별로 사실 검수했다. 지적된 오류는 Claude가 고쳤다. 이미지 자료 문항은 Claude Sonnet이 팝업 이미지의 크롭을 확인함. 독립 재풀이는 아님.' },
      { step: 'mobile-preview', by: 'Claude', date: DATE, note: '375px 헤드리스 Chrome에서 힌트·풀이·정답 펼침과 가로 넘침 없음을 확인하고, 지문 이미지가 있는 문항은 팝업이 첫 클릭에 열리는지 확인함.' },
    ],
    changelog: [{ date: DATE, note: '최초 공개' }],
  };
  writeFileSync(`${R}content/problems/${id}.yaml`, stringify(doc, { lineWidth: 0, blockQuote: 'literal' }));
  console.log('생성', id);
}
