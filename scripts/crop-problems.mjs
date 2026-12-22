#!/usr/bin/env node
// 문항 YAML의 paperPage + paperCrop 으로 공식 문제지에서 문항 영역을 잘라
// .cache/crops/<id>.png 로 저장한다. 원문 대조에 쓰고, problem.passage가 있으면 public/passages/ 에 무손실 WebP로도 두어 화면에 표시한다.
// macOS(PDFKit) 전용.
// 사용법: npm run crop            # 이미지가 없는 문항만
//         npm run crop -- --all   # 전부 다시
//         npm run crop -- <id> …  # 지정한 문항만 다시 (다른 회차의 public/passages를 건드리지 않는다)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const ids = new Set(process.argv.slice(2).filter((a) => !a.startsWith('--')));
const all = process.argv.includes('--all') || ids.size > 0;
const outDir = `${root}.cache/crops`;
const cacheDir = `${root}.cache/papers`;
mkdirSync(outDir, { recursive: true });
mkdirSync(cacheDir, { recursive: true });

// exams.ts에서 회차별 paperUrl을 읽는다 (단순 파싱).
const examsSrc = readFileSync(`${root}src/lib/exams.ts`, 'utf8');
const paperUrl = (year, kind, subject) => {
  const block = examsSrc.split(/\n  \{\n/).find((b) => b.includes(`year: ${year},`) && b.includes(`kind: '${kind}'`) && b.includes(`subject: '${subject}'`));
  return block?.match(/paperUrl: '([^']+)'/)?.[1];
};

async function paperFile(url) {
  const file = `${cacheDir}/${url.split('/').pop().replace(/[^\w.-]/g, '_')}`;
  if (!existsSync(file)) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} → ${res.status}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return file;
}

const publicDir = `${root}public/passages`;
const published = (name) => ['webp', 'png'].some((ext) => existsSync(`${publicDir}/${name}.${ext}`));

// 화면용 이미지는 무손실 WebP로 둔다(픽셀은 같고 PNG보다 약 45% 작다). 같은 이름의 예전 PNG는 지운다.
async function publish(png, name) {
  mkdirSync(publicDir, { recursive: true });
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(`${publicDir}/${name}.webp`);
  rmSync(`${publicDir}/${name}.png`, { force: true });
  console.log(`게시 ${publicDir}/${name}.webp`);
}

const dir = `${root}content/problems`;
for (const name of readdirSync(dir).filter((f) => f.endsWith('.yaml') && !f.startsWith('_'))) {
  const id = name.replace(/\.yaml$/, '');
  if (ids.size && !ids.has(id)) continue;
  const out = `${outDir}/${id}.png`;
  const passageName = readFileSync(`${dir}/${name}`, 'utf8').match(/^  passage:\s*([\w-]+)/m)?.[1];
  const src = readFileSync(`${dir}/${name}`, 'utf8');
  const questionImage = /^  questionImage: true/m.test(src);
  if (!all && existsSync(out) && (!passageName || published(passageName)) && (!questionImage || published(`${id}-question`))) continue;
  const page = src.match(/^paperPage:\s*(\d+)/m)?.[1];
  const crop = src.match(/^paperCrop:\s*\[([^\]]+)\]/m)?.[1]?.split(',').map((s) => s.trim());
  if (!page || !crop) {
    console.log(`건너뜀 ${id}: paperPage 또는 paperCrop 없음`);
    continue;
  }
  const [, year, kind, subject] = id.match(/^(\d{4})-(\w+?)-([a-z0-9-]+)-\d+$/);
  // 회차 종류까지 붙은 사본(<년도>-<종류>-<과목>.pdf)이 있으면 우선한다. 같은 과목명을 쓰는 다른 회차의 사본과 겹치지 않게 한다.
  const kindLocal = `${cacheDir}/${year}-${kind}-${subject}.pdf`;
  const local = existsSync(kindLocal) ? kindLocal : `${cacheDir}/${year}-${subject}.pdf`;
  const url = existsSync(local) ? local : paperUrl(year, kind, subject);
  if (!url) {
    console.log(`건너뜀 ${id}: exams.ts에 paperUrl 없음`);
    continue;
  }
  // zip으로만 배포되는 과목은 압축을 풀어 .cache/papers/<년도>-<과목키>.pdf 로 두면 그것을 쓴다.
  const pdf = existsSync(local) ? local : await paperFile(url);
  // 문항 전체를 이미지로 보여주는 문항은 본문 글자까지 읽어야 하므로 더 크게 자른다.
  const scale = /^  passageOnly: true/m.test(src) || questionImage ? '4.8' : '2.4';
  const crop2 = src.match(/^paperCrop2:\s*\[([^\]]+)\]/m)?.[1]?.split(',').map((s) => s.trim());
  if (crop2) {
    // 2단에 걸친 지문: 두 영역을 잘라 위아래로 이어 붙인다.
    const part1 = `${outDir}/${id}.part1.png`;
    const part2 = `${outDir}/${id}.part2.png`;
    // 다음 쪽으로 이어지는 문항은 paperPage2에 둘째 영역의 쪽을 적는다.
    const page2 = src.match(/^paperPage2:\s*(\d+)/m)?.[1] ?? page;
    const partScale = questionImage ? scale : '2.4';
    execFileSync('swift', [`${root}scripts/crop-pdf.swift`, pdf, page, ...crop, partScale, part1], { stdio: 'inherit' });
    execFileSync('swift', [`${root}scripts/crop-pdf.swift`, pdf, page2, ...crop2, partScale, part2], { stdio: 'inherit' });
    execFileSync('swift', [`${root}scripts/stack-images.swift`, out, part1, part2], { stdio: 'inherit' });
  } else {
    execFileSync('swift', [`${root}scripts/crop-pdf.swift`, pdf, page, ...crop, scale, out], { stdio: 'inherit' });
  }
  console.log(`생성 ${out}`);
  if (questionImage) await publish(out, `${id}-question`);
  // 여러 문항이 함께 쓰는 지문: passageCrops 영역들을 잘라 이어 붙인다.
  const pc = src.match(/^passageCrops:\s*\n((?:  - \[[^\]]+\]\n?)+)/m)?.[1];
  const sharedPassage = src.match(/^  passage:\s*([\w-]+)/m)?.[1];
  if (pc && sharedPassage) {
    const parts = [...pc.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1].split(',').map((s) => s.trim()));
    const files = parts.map(([pg, ...c], i) => {
      const f = `${outDir}/${id}.pc${i}.png`;
      execFileSync('swift', [`${root}scripts/crop-pdf.swift`, pdf, pg, ...c, '2.4', f], { stdio: 'inherit' });
      return f;
    });
    let joined = files[0];
    if (files.length > 1) {
      joined = `${outDir}/${id}.passage.png`;
      execFileSync('swift', [`${root}scripts/stack-images.swift`, joined, ...files], { stdio: 'inherit' });
    }
    await publish(joined, sharedPassage);
    continue;
  }
  // 문항 본문에 표시할 지문은 배포 폴더에도 둔다 (ADR 0007).
  const passage = src.match(/^  passage:\s*([\w-]+)/m)?.[1];
  if (passage && passage === id && !questionImage) await publish(out, passage);
}
