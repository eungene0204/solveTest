// 사용: node scripts/hist/verify.mjs <회차> <PDF텍스트.txt>  (swift scripts/hist/pdftext.swift <pdf> > txt)
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from '/Users/eugene/nullSpace/solveTest/node_modules/yaml/dist/index.js';
const [, , SESSION, TXT] = process.argv;
// 자료 라벨((가)~(마), ㄱ~ㅁ)은 PDF 텍스트에서 위치가 달라지므로 양쪽에서 걷어낸다.
const LABEL = /(?<![가-힣ㄱ-ㅎ])[가나다라마ㄱㄴㄷㄹㅁ](?![가-힣ㄱ-ㅎ])/g;
const norm = (s) => s.normalize('NFKC').replace(LABEL, '').replace(/[\s·ㆍ‘’“”'"\[\]\(\)（）,.…~\-/—:<>]/g, '').replace(/[①-⑤]/g, '');
const pdf = norm(readFileSync(TXT, 'utf8'));
let bad = 0, total = 0;
for (const f of readdirSync('content/problems').filter((x) => x.includes(`hist${SESSION}-`))) {
  const d = parse(readFileSync('content/problems/' + f, 'utf8'));
  const pr = d.problem;
  const checks = [];
  for (const c of pr.choices) checks.push(['선택지', c.replace(/\s*\(사진 [①-⑤]\)|\s*\(그림 [①-⑤]\)/, '')]);
  // 조건 본문은 문장 단위로
  for (const c of pr.conditions ?? []) for (const line of c.split(/\n+/)) if (line.length > 8) checks.push(['본문', line.replace(/^[-○◈■]\s*/, '')]);
  checks.push(['질문', pr.body.replace(/\[\d점\]/, '').replace(/\(밑줄\)/g, '')]);
  for (const [k, t] of checks) {
    total++;
    const n = norm(t.replace(/\(밑줄\)/g, ''));
    const miss = [];
    for (let i = 0; i + 6 <= n.length; i += 3) { const g = n.slice(i, i + 6); if (!pdf.includes(g)) miss.push(g); }
    if (miss.length >= Number(process.env.MINMISS ?? 1)) { bad++; console.log(`${d.number}번 ${k} (${miss.length}/${Math.ceil(n.length / 3)}): ${miss.slice(0, 4).join('|')}`); }
  }
}
console.log('검사', total, '불일치', bad);
