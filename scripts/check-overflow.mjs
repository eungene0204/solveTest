#!/usr/bin/env node
// 빌드 산출물(out/)의 페이지를 375px에서 열어 가로 넘침·JS 오류·실패 리소스를 수치로 검사한다.
// 스크린샷은 실패한 페이지만 .cache/overflow/ 에 남긴다. 통과한 페이지는 이미지를 보지 않아도 된다.
// 사용법: node scripts/check-overflow.mjs [대상 ...] [--width 375]
//   대상: URL 경로(/suneung/2026/math/1/), 문항 ID(2026-suneung-math-1),
//         --changed (git에서 바뀐 content/problems/*.yaml 문항 전체)
// Playwright: 기본 import('playwright'), 없으면 PLAYWRIGHT_MODULE=/절대경로/playwright/index.mjs. 브라우저는 설치된 Chrome(PLAYWRIGHT_CHANNEL로 변경).
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const wi = args.indexOf('--width');
const width = wi >= 0 ? Number(args.splice(wi, 2)[1]) : 375;
const root = resolve('out');
const shots = resolve('.cache/overflow');
mkdirSync(shots, { recursive: true });

const ids = new Set();
const paths = new Set();
for (const a of args) {
  if (a === '--changed') {
    const out = execFileSync('git', ['status', '--porcelain', '--', 'content/problems'], { encoding: 'utf8' });
    for (const line of out.split('\n')) { const m = line.match(/content\/problems\/([^/]+)\.yaml$/); if (m) ids.add(m[1]); }
  } else if (a.startsWith('/')) paths.add(a.endsWith('/') ? a : `${a}/`);
  else ids.add(a);
}
if (ids.size) {
  // 문항 ID → 페이지 경로: 산출물 HTML의 data-problem-id로 찾는다(시험 종류별 경로 규칙을 몰라도 됨).
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : e.name === 'index.html' ? [join(dir, e.name)] : []));
  const left = new Set(ids);
  for (const file of walk(root)) {
    const m = readFileSync(file, 'utf8').match(/data-problem-id="([^"]+)"/);
    if (m && left.has(m[1])) { paths.add(`/${relative(root, file).replace(/index\.html$/, '')}`); left.delete(m[1]); }
  }
  if (left.size) console.log(`out/에 페이지 없음(초안이면 build:preview 필요) ${left.size}건: ${[...left].slice(0, 20).join(', ')}`);
}
if (!paths.size) { console.error('검사할 페이지가 없다. 사용법은 파일 머리 주석 참고.'); process.exit(1); }

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href : 'playwright');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain' };
// 단일 스레드 python 서버는 청크 요청을 끊는다(docs/gotchas.md). readFileSync Node 서버를 쓴다.
const server = createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const target = resolve(root, `.${pathname.endsWith('/') ? `${pathname}index.html` : pathname}`);
    if (!target.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    const body = readFileSync(target);
    res.writeHead(200, { 'Content-Type': types[extname(target)] ?? 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end('Not found'); }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL ?? 'chrome' });
const failures = [];
try {
  const page = await browser.newPage({ viewport: { width, height: 812 }, isMobile: true });
  for (const path of [...paths].sort()) {
    const problems = [];
    const onError = (e) => problems.push(`JS: ${e.message}`);
    const onResponse = (r) => { if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) problems.push(`${r.status()} ${r.url().replace(origin, '')}`); };
    page.on('pageerror', onError);
    page.on('response', onResponse);
    try {
      const res = await page.goto(origin + path, { waitUntil: 'load' });
      if (res.status() !== 200) problems.push(`HTTP ${res.status()}`);
      await page.evaluate(() => document.fonts.ready);
      // 풀이·힌트를 펼친 상태까지 검사한다.
      await page.evaluate(() => { for (const d of document.querySelectorAll('details')) d.open = true; });
      const overflow = await page.evaluate(() => {
        const out = [];
        const doc = document.documentElement;
        if (doc.scrollWidth > doc.clientWidth + 1) out.push(`문서 ${doc.scrollWidth}>${doc.clientWidth}`);
        for (const el of document.querySelectorAll('body *')) {
          const s = getComputedStyle(el);
          if (!['auto', 'scroll'].includes(s.overflowX) && el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && !el.closest('.katex-display, .katex-mathml, svg, .sr-only')) {
            const r = el.getBoundingClientRect();
            if (r.right > doc.clientWidth + 1) out.push(`${el.tagName.toLowerCase()}.${el.className} ${Math.round(r.right)}px "${el.textContent.trim().slice(0, 40)}"`);
          }
        }
        // 수식은 가로 스크롤 상자라 넘침이 숨겨진다. 375px에서 스크롤이 생기면 aligned로 나눌 대상이다.
        for (const el of document.querySelectorAll('.katex-display')) if (!el.closest('.sr-only') && el.scrollWidth > el.clientWidth + 1) out.push(`수식 스크롤 ${el.scrollWidth}>${el.clientWidth} "${el.textContent.slice(0, 40)}"`);
        return out.slice(0, 10);
      });
      problems.push(...overflow);
    } catch (e) { problems.push(`오류: ${e.message.split('\n')[0]}`); }
    page.off('pageerror', onError);
    page.off('response', onResponse);
    if (problems.length) {
      const shot = join(shots, `${path.replace(/\W+/g, '_')}-${width}.png`);
      await page.screenshot({ path: shot, fullPage: true }).catch(() => {});
      failures.push({ path, problems, shot });
    }
  }
} finally {
  await browser.close();
  server.close();
}
console.log(`${width}px 검사 ${paths.size}쪽, 실패 ${failures.length}쪽`);
for (const f of failures) console.log(`- ${f.path}\n  ${f.problems.join('\n  ')}\n  캡처: ${f.shot} (볼 때는 scripts/view-image.mjs로 줄여서)`);
process.exit(failures.length ? 1 : 0);
