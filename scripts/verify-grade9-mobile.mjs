import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import YAML from 'yaml';

// 빌드를 마친 뒤 실행한다. 검수 기록이나 공개 상태를 변경하지 않는다.
// PLAYWRIGHT_MODULE=/절대경로/playwright/index.mjs node scripts/verify-grade9-mobile.mjs preview
const mode = process.argv[2] ?? 'preview';
assert(['preview', 'public'].includes(mode), '모드는 preview 또는 public');
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href : 'playwright');
const root = resolve('out');
const destination = resolve(`.cache/grade9-mobile-${mode}`);
mkdirSync(destination, { recursive: true });
const problems = readdirSync('content/problems').filter((file) => /^2026-grade9-.*\.yaml$/.test(file)).map((file) => ({
  id: file.slice(0, -5), ...YAML.parse(readFileSync(`content/problems/${file}`, 'utf8')),
}));
const specialists = problems.filter((p) => p.exam.subject.startsWith('cs-'));
assert.equal(specialists.length, 960, '전문과목 960문항이 모두 있어야 검사 시작');
assert.equal(new Set(specialists.map((p) => p.exam.subject)).size, 48);
for (const subject of new Set(specialists.map((p) => p.exam.subject))) {
  assert.deepEqual(specialists.filter((p) => p.exam.subject === subject).map((p) => p.number).sort((a, b) => a - b), Array.from({ length: 20 }, (_, i) => i + 1));
}
const selected = problems.filter((p) => mode === 'preview' || p.status === 'published');
if (mode === 'public') assert(selected.length >= 60, '기존 공통과목 60문항을 포함해 실제 공개 문항을 검사');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const server = createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const target = resolve(root, `.${pathname.endsWith('/') ? pathname + 'index.html' : pathname}`);
    if (!target.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    const body = readFileSync(target);
    res.writeHead(200, { 'Content-Type': types[extname(target)] ?? 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end('Not found'); }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}`;
assert.equal((await fetch(origin + '/')).status, 200, '서버 준비 및 홈 응답 확인');
const browser = await chromium.launch({ channel: 'chrome' });
const report = { mode, startedAt: new Date().toISOString(), pages: [], failures: [], captures: [], navigation: [] };
try {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, isMobile: true });
  for (const p of selected.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }))) {
    const jsErrors = [];
    const resources = [];
    const onError = (error) => jsErrors.push(error.message);
    const onRequest = (request) => resources.push(`${request.url()}: ${request.failure()?.errorText}`);
    const onResponse = (response) => { if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) resources.push(`${response.status()} ${response.url()}`); };
    page.on('pageerror', onError);
    page.on('requestfailed', onRequest);
    page.on('response', onResponse);
    const url = `${origin}/grade9/2026/${p.exam.subject}/${p.number}/`;
    try {
      assert.equal((await page.goto(url, { waitUntil: 'load' })).status(), 200);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('article').getAttribute('data-problem-id'), p.id);
      assert.equal(await page.locator('.choices > li').count(), 4);
      assert.match(await page.locator('.problem-source').innerText(), /인사혁신처.*가책형/);
      if (p.problem.passage) {
        await page.waitForLoadState('networkidle');
        await page.getByRole('button', { name: '지문 보기', exact: true }).click();
        const dialog = page.locator('.passage-dialog');
        assert.equal(await dialog.isVisible(), true);
        await dialog.locator('img').evaluate((img) => img.decode());
        assert.equal(await dialog.locator('img').evaluate((img) => img.naturalWidth > 0), true);
        await dialog.getByRole('button', { name: '닫기', exact: true }).click();
        assert.equal(await dialog.isVisible(), false);
      }
      assert.equal(await page.locator('details[data-track="hint_open"]').count(), 1);
      const hint = page.locator('details[data-track="hint_open"]');
      const solution = page.locator('#solution');
      assert.equal(await hint.getAttribute('open'), null);
      assert.equal(await solution.getAttribute('open'), null);
      await hint.locator('summary').click();
      assert.equal(await hint.locator('.body').isVisible(), true);
      await solution.locator('summary').click();
      assert.equal(await solution.locator('.first-idea').isVisible(), true);
      assert.equal(await solution.locator('.step').count(), p.steps.length);
      assert.equal(await solution.locator('.why').count(), p.steps.length);
      const circle = ['①', '②', '③', '④'][p.answer.choice - 1];
      assert.match(await solution.locator('.answer').innerText(), new RegExp(`가책형 ${circle}`));
      const steps = solution.locator('.step-nav a');
      if (await steps.count()) {
        await steps.last().click();
        assert.equal(await solution.locator('.step').last().isVisible(), true);
      }
      const overflow = await page.evaluate(() => {
        const targets = [document.documentElement, ...document.querySelectorAll('.katex-display, .problem-figure, .problem-conditions, .choices, .problem-text, .step, .first-idea')];
        return targets.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => ({ tag: el.tagName, className: el.className, width: el.clientWidth, scrollWidth: el.scrollWidth, text: el.textContent?.slice(0, 100) }));
      });
      assert.deepEqual(overflow, [], JSON.stringify(overflow));
      assert.deepEqual(jsErrors, []);
      assert.deepEqual(resources, []);
      if (process.env.CAPTURE_ALL === '1' || p.number === 1 || p.problem.figure || p.problem.boxFigure) {
        const capture = `${destination}/${p.id}.png`;
        await page.screenshot({ path: capture, fullPage: true });
        report.captures.push(capture);
      }
      await solution.locator('summary').click();
      await hint.locator('summary').click();
      assert.equal(await solution.getAttribute('open'), null);
      assert.equal(await hint.getAttribute('open'), null);
      report.pages.push(p.id);
    } catch (error) {
      report.failures.push({ id: p.id, url, error: error.message, jsErrors, resources });
      await page.screenshot({ path: `${destination}/${p.id}-failed.png`, fullPage: true }).catch(() => {});
      console.error(p.id, error.message);
    } finally {
      page.off('pageerror', onError);
      page.off('requestfailed', onRequest);
      page.off('response', onResponse);
    }
    if ((report.pages.length + report.failures.length) % 50 === 0) console.log(`검사 ${report.pages.length + report.failures.length}/${selected.length}, 실패 ${report.failures.length}`);
  }
  for (const width of [375, 601, 768, 1280]) {
    await page.setViewportSize({ width, height: 812 });
    await page.goto(origin + '/', { waitUntil: 'load' });
    assert.equal(await page.locator('.exam-columns > section').count(), 3);
    assert.equal(await page.locator('section[aria-label="수능"] a[href*="hist81"]').count(), 0);
    const home = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      columns: getComputedStyle(document.querySelector('.exam-columns')).gridTemplateColumns.split(' ').length,
      heights: [...document.querySelectorAll('.exam-columns .card-link')].map((el) => el.getBoundingClientRect().height),
    }));
    assert.equal(home.overflow, false);
    assert.equal(home.columns, width > 600 ? 3 : 1);
    assert(home.heights.every((height) => height === 60));
    await page.goto(origin + '/grade9/2026/', { waitUntil: 'load' });
    assert.equal(await page.locator('#subject-cs + ul a').count(), 48);
    assert.equal(await page.locator('.exam-subject-cards a').count(), 51);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    report.navigation.push({ width, home, specialistCards: 48 });
  }
} finally {
  await browser.close();
  await new Promise((done) => server.close(done));
  report.finishedAt = new Date().toISOString();
  writeFileSync(`${destination}/report.json`, JSON.stringify(report, null, 2));
}
console.log(`375px ${mode}: 통과 ${report.pages.length}, 실패 ${report.failures.length}, 캡처 ${report.captures.length}`);
if (report.failures.length) process.exitCode = 1;
