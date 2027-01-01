// 완료 기준 검사 묶음: npm test, npm run check, 미리보기·배포 빌드 각각 뒤에 375px 검사.
// 사용법: node scripts/hist/verify-site.mjs <회차> [연도=2026] [--quick]
//   --quick: 테스트·타입 검사·빌드를 건너뛰고 현재 out/ 만 검사한다.
// 375px 검사: 1~50번 가로 넘침, YAML의 지문 이미지가 본문에 표시되고 로드되는지, 페이지 오류(favicon 404 제외).
import { execSync } from 'node:child_process';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';
import { parse } from 'yaml';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const quick = process.argv.includes('--quick');
const [session, year = '2026'] = args;
if (!session) { console.error('사용법: verify-site.mjs <회차> [연도] [--quick]'); process.exit(1); }
const ROOT = process.cwd();
const OUT = join(ROOT, 'out');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };

const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = join(OUT, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  else if (!existsSync(f) && existsSync(f + '.html')) f += '.html';
  if (!f.startsWith(OUT) || !existsSync(f)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const require = createRequire('/Users/eugene/nullstock-cf/pw/node_modules/');
const { chromium } = require('playwright-core');

async function check375(label) {
  const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  const p = await b.newPage({ viewport: { width: 375, height: 800 } });
  const problems = [];
  let images = 0;
  p.on('pageerror', (e) => problems.push(`페이지 오류 ${p.url()}: ${e}`));
  p.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) problems.push(`${r.status()} ${r.url()}`); });
  for (let n = 1; n <= 50; n++) {
    await p.goto(`${base}/hist${session}/${year}/history/${n}/`, { waitUntil: 'networkidle' });
    for (const s of await p.$$('summary')) await s.click().catch(() => {});
    const o = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
    if (o.sw > o.iw) problems.push(`${n}번 가로 넘침 ${o.sw}>${o.iw}`);
    const pr = parse(readFileSync(join(ROOT, `content/problems/${year}-hist${session}-history-${n}.yaml`), 'utf8')).problem;
    const want = pr?.passage ? (pr.questionImage ? 2 : 1) : 0;
    const widths = await p.$$eval('img.problem-passage', (els) => Promise.all(els.map(async (el) => {
      el.scrollIntoView();
      await el.decode().catch(() => {});
      return el.getBoundingClientRect().width > 0 ? el.naturalWidth : 0;
    })));
    images += widths.length;
    if (widths.length !== want) problems.push(`${n}번 지문 이미지 ${widths.length}개(기대 ${want}개)`);
    if (widths.some((w) => w <= 0)) problems.push(`${n}번 지문 이미지 표시 실패(너비 ${widths.join(',')})`);
  }
  await b.close();
  console.log(`[${label}] 50문항 검사, 지문 이미지 ${images}개, 문제 ${problems.length}건`);
  for (const x of problems) console.log('  -', x);
  return problems.length;
}

const sh = (cmd) => execSync(cmd, { cwd: ROOT, stdio: 'pipe', timeout: 600000 }).toString();
let fail = 0;
try {
  if (!quick) {
    for (const [name, cmd] of [['npm test', 'npm test'], ['npm run check', 'npm run check']]) {
      try { sh(cmd); console.log(`[${name}] 통과`); } catch (e) { fail++; console.log(`[${name}] 실패\n${String(e.stdout).slice(-600)}`); }
    }
    for (const [name, cmd] of [['미리보기 빌드', 'npm run build:preview'], ['배포 빌드', 'npm run build']]) {
      try { sh(cmd); console.log(`[${name}] 통과`); } catch (e) { fail++; console.log(`[${name}] 실패\n${String(e.stdout).slice(-600)}`); continue; }
      fail += await check375(`${name} 375px`);
    }
  } else fail += await check375('현재 out/ 375px');
} finally { server.close(); }
console.log(fail ? `\n실패 ${fail}건` : '\n모두 통과');
process.exit(fail ? 1 : 0);
