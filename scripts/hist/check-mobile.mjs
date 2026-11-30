import { createRequire } from 'node:module';
const require = createRequire('/Users/eugene/nullstock-cf/pw/node_modules/');
const { chromium } = require('playwright-core');
// 사용: node scripts/hist/check-mobile.mjs <회차> [번호...]  (out/을 4399 포트로 서빙 중이어야 함; 번호 생략 시 1~50, 이미지 팝업도 확인)
const session = process.argv[2];
const nums = process.argv.length > 3 ? process.argv.slice(3).map(Number) : Array.from({ length: 50 }, (_, i) => i + 1);
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const p = await b.newPage({ viewport: { width: 375, height: 800 } });
const errs = [];
p.on('pageerror', (e) => errs.push(String(e)));
p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
for (const n of nums) {
  await p.goto(`http://localhost:4399/hist${session}/${process.env.YEAR ?? 2026}/history/${n}/`, { waitUntil: 'networkidle' });
  for (const s of await p.$$('summary')) await s.click().catch(() => {});
  const o = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  console.log(n, o.sw > o.iw ? '넘침' : 'ok', o.sw, o.iw);
  const pop = await p.$('.passage-control button');
  if (pop) {
    await pop.click().catch(() => {});
    await p.waitForTimeout(600);
    const w = await p.evaluate(() => document.querySelector('dialog img')?.naturalWidth ?? -1);
    console.log(n, '팝업 이미지 너비', w);
  }
}
console.log('errors', errs.length, errs.slice(0, 3));
await b.close();
