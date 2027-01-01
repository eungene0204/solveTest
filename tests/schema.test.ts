import { describe, expect, it } from 'vitest';
import { EXAMS } from '../src/lib/exams';
import { problemFields, missingBogi, problemSchema, publishBlockers } from '../src/lib/schema';

const base = {
  exam: { year: 2027, kind: 'suneung', subject: 'math', part: 'common' },
  number: 22,
  format: 'short',
  answer: { value: '13' },
  status: 'published',
  difficulty: 'standard',
  concepts: [{ label: '정적분', course2015: '수학Ⅱ', course2022: '미적분Ⅰ' }],
  hint: '힌트',
  firstIdea: '근거',
  steps: [{ title: '1단계', body: '본문', why: '이유' }],
  pitfalls: ['주의'],
  problem: { body: '문제 본문 [4점]' },
  reviews: [
    { step: 'answer-check', by: 'a', date: '2026-11-27' },
    { step: 'solution-review', by: 'b', date: '2026-11-27' },
    { step: 'mobile-preview', by: 'a', date: '2026-11-27' },
  ],
  changelog: [{ date: '2026-11-27', note: '최초 공개' }],
};

describe('공개 조건', () => {
  const grade9 = {
    ...base,
    exam: { year: 2026, kind: 'grade9', subject: 'history', part: 'common' },
    number: 1,
    paperType: 'ga',
    format: 'choice',
    answer: { value: '정답', choice: 3 },
    problem: { body: '문제', choices: ['오답1', '오답2', '정답', '오답4'] },
  };
  it('9급 가책형 4지선다를 공개할 수 있다', () => {
    expect(problemSchema.safeParse(grade9).success).toBe(true);
  });
  it('2025년 9급 나책형만 해당 회차 기준 책형으로 인정한다', () => {
    const na = { ...grade9, exam: { ...grade9.exam, year: 2025, subject: 'korean' }, paperType: 'na' };
    expect(problemSchema.safeParse(na).success).toBe(true);
    expect(problemSchema.safeParse({ ...na, paperType: 'ga' }).success).toBe(false);
    expect(problemSchema.safeParse({ ...grade9, paperType: 'na' }).success).toBe(false);
  });
  it('9급 5지선다와 잘못된 책형·정답 번호를 막는다', () => {
    expect(problemSchema.safeParse({ ...grade9, problem: { ...grade9.problem, choices: [...grade9.problem.choices, '오답5'] } }).success).toBe(false);
    expect(problemSchema.safeParse({ ...grade9, paperType: 'odd' }).success).toBe(false);
    expect(problemSchema.safeParse({ ...grade9, answer: { value: '정답', choice: 5 } }).success).toBe(false);
  });
  it('수능은 계속 선택지 5개를 요구한다', () => {
    expect(problemSchema.safeParse({ ...grade9, exam: base.exam, paperType: 'odd' }).success).toBe(false);
  });
  it('모든 단계를 마친 문항은 공개 가능', () => {
    expect(problemSchema.safeParse(base).success).toBe(true);
  });
  it('절댓값 기호에서 잘린 풀이를 막고 금액 표기는 허용한다', () => {
    const withBody = (body: string) => problemSchema.safeParse({ ...base, steps: [{ title: '1단계', body, why: '이유' }] }).success;
    for (const body of ['$', '$r+s=2rs$다. $u=', '$s>0$마다 $', '최대 고도는 $90°-', '\\vec a-\\vec b', '넓이는 $\\frac12']) expect(withBody(body), body).toBe(false);
    for (const body of ['$70 미만이다.', '$30×2, $20×1로 $80이다.', '$|a|=1$이고 값은 $5입니다.', '합계 $110, 답은 ④이다.', '할인 전 $60(⑤)이다.', '비영리($ 금지) 표시다.']) expect(withBody(body), body).toBe(true);
  });
  it('선택지 오답 이유는 오답 번호에만 쓸 수 있다', () => {
    const choice = { ...grade9, choiceNotes: { 1: '부호를 빠뜨린 값' } };
    expect(problemSchema.safeParse(choice).success).toBe(true);
    expect(problemSchema.safeParse({ ...grade9, choiceNotes: { 3: '정답' } }).success).toBe(false);
    expect(problemSchema.safeParse({ ...grade9, choiceNotes: { 5: '없는 번호' } }).success).toBe(false);
    expect(problemSchema.safeParse({ ...base, choiceNotes: { 1: '단답형' } }).success).toBe(false);
  });
  it('검수 기록이 빠지면 공개 불가', () => {
    const r = problemSchema.safeParse({ ...base, reviews: base.reviews.slice(0, 1) });
    expect(r.success).toBe(false);
  });
  it('questionImage는 공통 지문이 있어야 한다', () => {
    const problem = { ...base.problem, questionImage: true };
    expect(publishBlockers(problemSchema.parse({ ...base, problem: { ...problem, passage: '2027-suneung-math-1' }, status: 'draft' }))).not.toContainEqual(expect.stringContaining('questionImage'));
    expect(publishBlockers(problemSchema.parse({ ...base, problem, status: 'draft' }))).toContainEqual(expect.stringContaining('questionImage'));
  });
  it('고난도는 독립 재풀이가 필요', () => {
    const p = problemFields.parse({ ...base, difficulty: 'hard' });
    expect(publishBlockers(p)).toEqual(['독립 재풀이 기록 없음']);
  });
  it('선택형은 선택지 번호가 필요', () => {
    const p = problemFields.parse({ ...base, format: 'choice' });
    expect(publishBlockers(p)).toContain('선택형인데 정답 선택지 번호(answer.choice) 없음');
  });
  it('없는 팝업을 안내하는 발문은 공개 불가, 원문의 팝업 안내문은 허용', () => {
    const blockers = (body: string) => publishBlockers(problemFields.parse({ ...base, problem: { body } }));
    expect(blockers('설명으로 옳은 것은? (표는 팝업 이미지에서 확인한다.)')).toContainEqual(expect.stringContaining('팝업'));
    expect(blockers('그림(팝업 참고)')).toContainEqual(expect.stringContaining('팝업'));
    expect(blockers('팝업 안내문과 팝업 정원')).toEqual([]);
  });
  it('TODO가 남으면 공개 불가', () => {
    const p = problemFields.parse({ ...base, hint: 'TODO: 힌트' });
    expect(publishBlockers(p)).toContain('본문에 TODO가 남아 있음');
  });
  // 문제지 링크가 아직 없는 회차로 검사한다. 모든 회차에 링크가 채워지면 건너뛴다.
  const noPaper = EXAMS.find((e) => !e.paperUrl && !e.noOfficialPaper);
  it.skipIf(!noPaper)('문제지 링크가 없는 회차는 공개 불가', () => {
    const p = problemFields.parse({ ...base, exam: noPaper });
    expect(publishBlockers(p)).toContain('회차의 공식 문제지 링크(paperUrl) 없음');
  });
  it('문제 본문이 없으면 공개 불가', () => {
    const { problem: _, ...rest } = base;
    const p = problemFields.parse(rest);
    expect(publishBlockers(p)).toContain('문제 본문(problem) 없음');
  });
  it('자체 해설 전용 회차는 본문 없이 검수된 풀이와 정답 번호를 공개한다', () => {
    const { problem: _, ...rest } = base;
    const english = {
      ...rest,
      exam: { year: 2026, kind: 'grade3-july', subject: 'english', part: 'common' },
      number: 1,
      format: 'choice',
      answer: { value: '②', choice: 2 },
    };
    expect(problemSchema.safeParse(english).success).toBe(true);
    expect(problemSchema.safeParse({ ...english, problem: base.problem }).success).toBe(false);
    expect(problemSchema.safeParse({ ...english, answer: { value: '③', choice: 2 } }).success).toBe(false);
    expect(problemSchema.safeParse({ ...english, hint: undefined }).success).toBe(false);
    expect(problemSchema.safeParse({ ...english, reviews: [] }).success).toBe(false);
  });
  it('자체 해설 전용 수학 단답형은 선택지 번호 없이 공개한다', () => {
    const { problem: _, ...rest } = base;
    const math = {
      ...rest,
      exam: { year: 2026, kind: 'grade3-may', subject: 'math', part: 'common' },
    };
    expect(problemSchema.safeParse(math).success).toBe(true);
    expect(problemSchema.safeParse({ ...math, answer: { ...math.answer, choice: 1 } }).success).toBe(false);
  });
  it('정답 값과 정답 번호 선택지가 다르면 공개 불가', () => {
    const choices = ['$\\dfrac{11}{4}$', '3', '$\\dfrac{13}{4}$', '$\\dfrac{7}{2}$', '$\\dfrac{15}{4}$'];
    const ok = problemFields.parse({ ...base, format: 'choice', answer: { value: '\\frac{7}{2}', choice: 4 }, problem: { body: '문제', choices } });
    expect(publishBlockers(ok)).toEqual([]);
    const bad = problemFields.parse({ ...base, format: 'choice', answer: { value: '\\frac{7}{2}', choice: 3 }, problem: { body: '문제', choices } });
    expect(publishBlockers(bad).some((m) => m.includes('3번 선택지'))).toBe(true);
  });
  it('초안은 조건을 검사하지 않는다', () => {
    expect(problemSchema.safeParse({ ...base, status: 'draft', reviews: [] }).success).toBe(true);
  });
});

describe('<보기> 문장 누락', () => {
  const problem = { body: '옳은 것만을 <보기>에서 고른 것은?', choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'] };

  it('선택지가 가리키는 라벨의 문장이 없으면 막는다', () => {
    expect(missingBogi(problem)).toEqual(['ㄱ', 'ㄴ', 'ㄷ']);
    expect(missingBogi({ ...problem, conditions: ['ㄱ. 가', 'ㄴ. 나'] })).toEqual(['ㄷ']);
  });

  it('한 줄로 이어 쓴 문장과 문항 이미지는 통과시킨다', () => {
    expect(missingBogi({ ...problem, conditions: ['ㄱ. 가　ㄴ. 나 ㄷ. 다'] })).toEqual([]);
    expect(missingBogi({ ...problem, passage: 'x', passageOnly: true })).toEqual([]);
  });
});
