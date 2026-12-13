#!/usr/bin/env node
// PreToolUse(Read) 훅: 이미지·PDF 읽기로 맥락이 불어나는 것을 막는다(low-token-verification 스킬).
// - 긴 변 1200px 초과 이미지: 차단하고 `node scripts/view-image.mjs`로 줄이라고 안내. .cache/view/ 사본은 크기와 무관하게 허용
//   (정말 큰 해상도가 필요하면 `node scripts/view-image.mjs <파일> --max 2000`으로 의도적으로 만든다).
// - PDF: pages 지정 없이 읽거나 3쪽 넘게 읽으면 차단하고 `npm run text`·크롭을 안내.
// - 세션에서 이미지 30장째부터 10장마다 진행 파일 정리 후 새 세션(/clear)을 권고(차단하지 않음).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const MAX_EDGE = 1200;
const WARN_AT = 30;
const input = JSON.parse(readFileSync(0, 'utf8') || '{}');
const file = input.tool_input?.file_path ?? '';
const out = (o) => { process.stdout.write(JSON.stringify(o)); process.exit(0); };
const deny = (reason) => out({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } });

const counter = join(tmpdir(), `claude-image-count-${(input.session_id ?? 'unknown').replace(/\W/g, '')}`);
const bump = (n) => {
  let count = 0;
  try { count = Number(readFileSync(counter, 'utf8')) || 0; } catch {}
  count += n;
  writeFileSync(counter, String(count));
  if (count >= WARN_AT && Math.floor((count - n) / 10) !== Math.floor(count / 10)) {
    const msg = `이 세션에서 이미지 ${count}장을 읽었다. 읽은 이미지는 세션 끝까지 매 턴 다시 청구된다. 진행 상황을 진행 파일에 적고 사용자에게 /clear 후 새 세션으로 이어가자고 제안하라(low-token-verification 1절).`;
    out({ systemMessage: `이미지 ${count}장 누적: 새 세션(/clear) 권장`, hookSpecificOutput: { hookEventName: 'PreToolUse', additionalContext: msg } });
  }
  process.exit(0);
};

if (/\.pdf$/i.test(file)) {
  const pages = String(input.tool_input?.pages ?? '');
  const n = pages ? pages.split(',').reduce((s, part) => { const [a, b] = part.split('-').map(Number); return s + (b ? b - a + 1 : 1); }, 0) : Infinity;
  if (n > 3) deny(`PDF를 ${pages ? `${n}쪽` : '쪽 지정 없이'} 이미지로 읽으려 했다. 본문은 \`npm run text -- "${file}" <쪽>\`으로 텍스트 레이어를 먼저 읽고, 그림·스캔본은 문항 영역만 크롭(scripts/crop-pdf.swift)한 뒤 \`node scripts/view-image.mjs\`로 줄여 읽어라. 꼭 쪽 이미지가 필요하면 pages를 3쪽 이하로 지정한다.`);
  bump(n);
}
if (!/\.(png|jpe?g|gif|webp|tiff?|bmp|heic)$/i.test(file)) process.exit(0);
if (file.includes('/.cache/view/')) bump(1);

let w = 0, h = 0;
try {
  const info = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', file], { encoding: 'utf8' });
  w = Number(info.match(/pixelWidth: (\d+)/)?.[1]); h = Number(info.match(/pixelHeight: (\d+)/)?.[1]);
} catch { process.exit(0); } // 크기를 못 읽으면 Read에 맡긴다.
if (Math.max(w, h) > MAX_EDGE) deny(`이미지가 ${w}×${h}px로 크다(긴 변 ${MAX_EDGE}px 초과). \`node scripts/view-image.mjs "${file}"\`로 줄인 사본(.cache/view/)을 읽어라. 첨자가 뭉개지면 --max 1200, 색이 의미 있으면 --color. 쪽 전체라면 문항 영역만 크롭하라.`);
bump(1);
