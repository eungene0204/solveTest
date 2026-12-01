#!/usr/bin/env node
// 모델이 읽을 이미지를 작게 만든다. 원본은 그대로 두고 .cache/view/ 에 사본을 만든다.
// 쪽 전체(1190×1684 PNG)는 장당 약 1,600토큰, 긴 변 800px 회색조 JPEG는 약 400~600토큰이다(수능 수학 크롭 700px에서 첨자까지 판독 확인).
// 사용법: node scripts/view-image.mjs <파일|디렉터리 ...> [--max 800] [--color]
//   --max   긴 변 픽셀(기본 800). 작은 글자·첨자가 뭉개질 때만 1200까지 올린다.
//   --color 색이 의미를 갖는 그래프·범례만 컬러로 둔다(기본 회색조).
// 출력: 만든 사본 경로를 한 줄씩. 원본보다 새 사본이 있으면 다시 만들지 않는다.
// 화면에 쓰는 public/ 이미지는 이 사본으로 바꾸지 않는다(대조·검수용 사본일 뿐).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';

const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 2)[1] : fallback; };
const flag = (name) => { const i = args.indexOf(name); return i >= 0 ? (args.splice(i, 1), true) : false; };
const max = Number(opt('--max', '800'));
const color = flag('--color');
if (!args.length || !Number.isFinite(max)) {
  console.error('사용법: node scripts/view-image.mjs <파일|디렉터리 ...> [--max 800] [--color]');
  process.exit(1);
}
const outDir = resolve('.cache/view');
mkdirSync(outDir, { recursive: true });
const gray = '/System/Library/ColorSync/Profiles/Generic Gray Profile.icc';
const isImage = (f) => /\.(png|jpe?g|webp|tiff?)$/i.test(f);
const inputs = args.flatMap((p) => (statSync(p).isDirectory() ? readdirSync(p).filter(isImage).map((f) => join(p, f)) : [p]));
for (const input of inputs) {
  const out = join(outDir, `${basename(input, extname(input))}${color ? '' : '-g'}-${max}.jpg`);
  if (!existsSync(out) || statSync(out).mtimeMs < statSync(input).mtimeMs) {
    const sips = ['-Z', String(max), '-s', 'format', 'jpeg', '-s', 'formatOptions', '70'];
    if (!color) sips.push('--matchTo', gray);
    execFileSync('sips', [...sips, input, '--out', out], { stdio: 'ignore' });
  }
  console.log(out);
}
