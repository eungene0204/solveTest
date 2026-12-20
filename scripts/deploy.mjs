#!/usr/bin/env node
// 운영 배포는 이 스크립트로만 한다: 현재 브랜치를 푸시하고, 푸시한 커밋의 내용만 Vercel에 올린다.
// vercel CLI는 GitHub를 거치지 않고 로컬 파일을 올리므로, 푸시를 빼먹으면 운영과 저장소가 어긋난다.
// 커밋 내용을 임시 디렉터리에 풀어 올려 .cache 와 커밋하지 않은 파일이 섞이지 않게 한다.
// 사용법: npm run deploy              # 푸시 → 운영 배포
//         npm run deploy -- --dry-run # 푸시 가능 여부와 내보내기만 확인
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dryRun = process.argv.includes('--dry-run');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();

const branch = git('branch', '--show-current');
if (!branch) throw new Error('브랜치가 아닌 상태에서는 배포하지 않는다.');
const head = git('rev-parse', 'HEAD');
if (git('status', '--porcelain')) console.warn('주의: 커밋하지 않은 변경은 배포에 포함되지 않는다.');

execFileSync('git', ['push', ...(dryRun ? ['--dry-run'] : []), 'origin', `${head}:refs/heads/${branch}`], { cwd: root, stdio: 'inherit' });
if (!dryRun && !git('ls-remote', 'origin', `refs/heads/${branch}`).startsWith(head)) {
  throw new Error(`origin/${branch}가 ${head.slice(0, 7)}가 아니다. 배포를 중단한다.`);
}

const dir = mkdtempSync(join(tmpdir(), 'solvetest-deploy-'));
try {
  // 내보낸 크기가 1GiB를 넘어 메모리 버퍼로 받을 수 없다. 파일로 쓰고 풀자마자 지운다.
  const archive = join(dir, '.source.tar');
  execFileSync('git', ['archive', '-o', archive, head], { cwd: root, stdio: 'inherit' });
  execFileSync('tar', ['-x', '-f', archive, '-C', dir], { stdio: 'inherit' });
  rmSync(archive);
  mkdirSync(join(dir, '.vercel'));
  cpSync(join(root, '.vercel/project.json'), join(dir, '.vercel/project.json'));
  if (dryRun) console.log(`확인만 함: ${branch} ${head.slice(0, 7)} 내보내기 성공, 배포하지 않음`);
  else execFileSync('vercel', ['deploy', '--prod', '--yes', '--archive=tgz'], { cwd: dir, stdio: 'inherit' });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
