/**
 * 검색엔진에 색인시킬 문항의 기준(ADR 0008). 사이트맵·noindex·자동 관련 기출이 모두 이 파일만 본다.
 * 기준에 못 미쳐도 페이지는 그대로 공개되고 사이트 안 목록·검색에도 나온다.
 */
import type { Problem } from './problems';
import type { ProblemData } from './schema';

const INDEXED_KINDS: readonly string[] = ['suneung', 'june', 'sept'];
export const MIN_STEPS = 2;
export const MIN_EXPLANATION_LENGTH = 500;

/** 힌트·첫 발상·단계·함정·다른 풀이·검산·오답 이유를 합친 자체 해설의 글자 수(마크다운·LaTeX 원문 기준). */
export function explanationLength(d: ProblemData): number {
  return [d.hint, d.firstIdea, ...(d.steps ?? []).flatMap((s) => [s.title, s.body, s.why]), ...(d.pitfalls ?? []), d.altSolution, d.checkMethod, ...Object.values(d.choiceNotes ?? {})]
    .filter(Boolean)
    .join(' ').length;
}

/** 보강 여부를 뺀 기준. 보강 대상을 고를 때도 쓴다(docs/choice-notes-progress.md). */
export function meetsBaseCriteria({ data: d }: Problem): boolean {
  return d.status === 'published'
    && !d.answerOnly
    && INDEXED_KINDS.includes(d.exam.kind)
    && (d.steps?.length ?? 0) >= MIN_STEPS
    && explanationLength(d) >= MIN_EXPLANATION_LENGTH;
}

/** 선택지 오답 이유·다른 풀이·검산 가운데 하나라도 있는 보강 문항만 색인한다. */
export function isIndexable(p: Problem): boolean {
  const { choiceNotes, altSolution, checkMethod } = p.data;
  return meetsBaseCriteria(p) && Boolean(choiceNotes || altSolution || checkMethod);
}
