// 크롭 결과를 6열 모아보기로 만든다: node scripts/ged/sheet.mjs <id 접두어>
import { readdirSync } from 'node:fs';
import sharp from 'sharp';

const prefix = process.argv[2];
const files = readdirSync('public/passages').filter((f) => f.startsWith(`${prefix}-`))
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const W = 320, H = 320, COLS = 5, PER = 15;
for (let s = 0; s * PER < files.length; s++) {
  const part = files.slice(s * PER, (s + 1) * PER);
  const layers = await Promise.all(part.map(async (f, i) => ({
    input: await sharp(`public/passages/${f}`).resize(W - 6, H - 6, { fit: 'inside' }).toBuffer(),
    left: (i % COLS) * W + 3, top: Math.floor(i / COLS) * H + 3,
  })));
  const out = `.cache/view/sheet-${prefix}-${s + 1}.jpg`;
  await sharp({ create: { width: W * COLS, height: H * Math.ceil(part.length / COLS), channels: 3, background: '#e33' } })
    .composite(layers).jpeg().toFile(out);
  console.log(out);
}
