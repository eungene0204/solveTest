import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { CONCEPT_NOTES, EXAM_OVERVIEWS } from '../src/lib/editorial';
import { isIndexable, MIN_EXPLANATION_LENGTH } from '../src/lib/indexing';
import type { Problem } from '../src/lib/problems';
import { RELATED_LIMIT, relatedProblems } from '../src/lib/related';

const make = (id: string, over: Record<string, unknown> = {}) => ({
  id,
  data: {
    status: 'published',
    exam: { year: 2027, kind: 'suneung', subject: 'math' },
    steps: Array(2).fill({ title: '', body: '가'.repeat(MIN_EXPLANATION_LENGTH), why: '' }),
    checkMethod: '검산',
    concepts: [{ label: '지수법칙' }],
    related: [],
    ...over,
  },
}) as unknown as Problem;

describe('색인 기준', () => {
  it('해설이 충분한 수능·모의평가 문항만 색인한다', () => {
    expect(isIndexable(make('a'))).toBe(true);
    expect(isIndexable(make('b', { exam: { year: 2026, kind: 'grade9', subject: 'korean' } }))).toBe(false);
    expect(isIndexable(make('c', { steps: [{ title: '', body: '짧다', why: '' }] }))).toBe(false);
    expect(isIndexable(make('d', { status: 'draft' }))).toBe(false);
  });

  it('보강 항목이 없는 문항은 해설이 길어도 색인하지 않는다', () => {
    expect(isIndexable(make('a', { checkMethod: undefined }))).toBe(false);
  });

  it('다른 풀이·검산·선택지 오답 이유도 해설 길이에 넣는다', () => {
    const steps = Array(2).fill({ title: '', body: '짧다', why: '' });
    const checkMethod = undefined;
    const text = '가'.repeat(MIN_EXPLANATION_LENGTH);
    for (const over of [{ altSolution: text }, { checkMethod: text }, { choiceNotes: { 1: text } }]) {
      expect(isIndexable(make('a', { steps, checkMethod, ...over }))).toBe(true);
    }
  });

  it('관련 기출은 자기 자신을 빼고 색인 대상에서 제한된 수만 채운다', () => {
    const list = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => make(id));
    list.push(make('short', { steps: [] }));
    const picked = relatedProblems(list[0], list).map((p) => p.id);
    expect(picked).toHaveLength(RELATED_LIMIT);
    expect(picked).not.toContain('a');
    expect(picked).not.toContain('short');
  });

  it('2027 수능 수학 공통의 총평과 개념 설명이 문항 기록과 맞는다', () => {
    const problems = Array.from({ length: 22 }, (_, i) => ({ data: parse(readFileSync(`content/problems/2027-suneung-math-${i + 1}.yaml`, 'utf8')) as Problem['data'] }));
    expect(problems).toHaveLength(22);
    expect(EXAM_OVERVIEWS['/suneung/2027/math/']).toBeDefined();
    const hard = problems.filter((p) => p.data.difficulty === 'hard').map((p) => p.data.number).sort((a, b) => a - b);
    expect(hard).toEqual([15, 21, 22]);
    for (const p of problems) for (const { label } of p.data.concepts) expect(CONCEPT_NOTES[label], label).toBeDefined();
  });
});
