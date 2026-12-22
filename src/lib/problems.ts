import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { problemId, problemPath, problemTitle, type Exam } from './exams';
import type { IndexEntry } from './query';
import { problemSchema, type ProblemData } from './schema';

/** 문항 하나. id는 파일명(확장자 제외)이다: content/problems/2027-suneung-math-22.yaml → 2027-suneung-math-22 */
export interface Problem {
  id: string;
  data: ProblemData;
}

/** `npm run dev` 와 `npm run build:preview` 에서 켜진다. 초안이 보이고 전체 페이지가 noindex가 된다. */
export const PREVIEW = process.env.PREVIEW === 'true';

const CONTENT_DIR = path.join(process.cwd(), 'content/problems');

/** 크롭 이미지의 주소. 새 크롭은 WebP이고 이전에 공개한 문항은 PNG다. 둘 다 없으면 빌드를 멈춘다. */
export function passageSrc(name: string): string {
  const ext = ['webp', 'png'].find((e) => existsSync(path.join(process.cwd(), 'public/passages', `${name}.${e}`)));
  if (!ext) throw new Error(`public/passages/${name}.webp 없음 (npm run crop)`);
  return `/passages/${name}.${ext}`;
}

/** 문항 하나당 YAML 파일 하나. 스키마 검사에 실패하면 빌드를 멈춘다(ADR 0002). */
function loadProblem(file: string): Problem {
  const id = file.replace(/\.yaml$/, '');
  const raw = parse(readFileSync(path.join(CONTENT_DIR, file), 'utf8'));
  const result = problemSchema.safeParse(raw);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  - ${i.path.join('.') || '(문항)'}: ${i.message}`).join('\n');
    throw new Error(`content/problems/${file} 검사 실패:\n${issues}`);
  }
  const expected = problemId(result.data.exam, result.data.number);
  if (id !== expected) throw new Error(`파일명 ${id}.yaml 이 내용(${expected})과 맞지 않습니다.`);
  const passage = result.data.problem?.passage;
  if (passage) passageSrc(passage);
  if (result.data.problem?.questionImage) passageSrc(`${id}-question`);
  return { id, data: result.data };
}

/** localeCompare를 매번 부르면 5천 문항 정렬에 약 80ms가 걸려 비교기를 재사용한다(약 3ms). */
const byId = new Intl.Collator('en', { numeric: true });

/** 파일별 파싱 결과. 수정 시각이나 크기가 바뀐 파일만 다시 읽는다. */
const parsed = new Map<string, { stamp: string; problem: Problem }>();

/** 밑줄로 시작하는 파일은 무시한다. */
function loadProblems(): Problem[] {
  const files = readdirSync(CONTENT_DIR, { recursive: true, encoding: 'utf8' }).filter(
    (f) => f.endsWith('.yaml') && !path.basename(f).startsWith('_'),
  );
  const list = files.map((file) => {
    const { mtimeMs, size } = statSync(path.join(CONTENT_DIR, file));
    const stamp = `${mtimeMs}:${size}`;
    const hit = parsed.get(file);
    if (hit?.stamp === stamp) return hit.problem;
    const problem = loadProblem(file);
    parsed.set(file, { stamp, problem });
    return problem;
  });
  return list.sort((a, b) => byId.compare(a.id, b.id));
}

let cache: Problem[] | undefined;

export function allProblems(): Problem[] {
  // 개발 서버에서는 YAML 수정이 바로 보이도록 호출마다 바뀐 파일을 확인한다. 전체를 다시 파싱하면 호출당 약 2초가 걸린다.
  if (process.env.NODE_ENV === 'development') return loadProblems();
  return (cache ??= loadProblems());
}

/** 목록·검색·관련 문항·앞뒤 이동에 나오는 문항 */
export const isListed = (p: Problem) => p.data.status === 'published' || (PREVIEW && p.data.status === 'draft');

/** 페이지가 생성되는 문항. 공개 중지된 문항은 공유된 주소를 살리기 위해 '수정 중' 페이지로 남긴다. */
export const hasPage = (p: Problem) => isListed(p) || p.data.status === 'withdrawn';

export const urlOf = (p: Problem) => problemPath(p.data.exam, p.data.number);
export const titleOf = (p: Problem) => problemTitle(p.data.exam, p.data.number);

export function inExam(list: Problem[], exam: Exam) {
  return list.filter(
    (p) => p.data.exam.year === exam.year && p.data.exam.kind === exam.kind && p.data.exam.subject === exam.subject,
  );
}

export function toIndexEntry(p: Problem): IndexEntry {
  return {
    id: p.id,
    year: p.data.exam.year,
    kind: p.data.exam.kind,
    subject: p.data.exam.subject,
    number: p.data.number,
    url: urlOf(p),
    title: titleOf(p),
    concepts: p.data.concepts.map((c) => c.label),
  };
}

/** 문제 그림: src/figures/<이름>.svg 원문 (currentColor라 다크 모드에서도 보인다). */
export function figureSvg(name: string): string {
  if (!/^[\w-]+$/.test(name)) throw new Error(`잘못된 그림 이름: ${name}`);
  try {
    return readFileSync(path.join(process.cwd(), 'src/figures', `${name}.svg`), 'utf8');
  } catch {
    throw new Error(`src/figures/${name}.svg 없음`);
  }
}
