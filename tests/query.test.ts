import { describe, expect, it } from 'vitest';
import { parseQuery, search, type IndexEntry } from '../src/lib/query';

describe('parseQuery', () => {
  it.each([1, 2])('고%s 9월 학력평가를 고3 9월 모의평가와 구분한다', (grade) => {
    expect(parseQuery(`2026년 9월 고${grade} 전국연합학력평가 수학 30번`)).toEqual({
      year: 2026,
      kind: `grade${grade}-sept`,
      subject: 'math',
      number: 30,
    });
  });
  const same = { year: 2027, kind: 'suneung', number: 22 };
  it.each([
    '2027 수능 22번',
    '27수능 22번',
    "'27 수능 22",
    '27학년도 수능 22',
    '수능 2027 22',
    '22번 2027 수능',
    '２０２７ 수능 ２２번',
  ])('%s → 2027 수능 22번', (q) => {
    expect(parseQuery(q)).toEqual(same);
  });

  it('시험명과 과목명을 함께 읽는다', () => {
    expect(parseQuery('2027학년도 대학수학능력시험 수학 22번')).toEqual({ ...same, subject: 'math' });
    expect(parseQuery('2026 수능 화학Ⅰ 20번')).toEqual({ year: 2026, kind: 'suneung', subject: 'sci-chem1', number: 20 });
    expect(parseQuery('2026 수능 화법과 작문 35번')).toEqual({ year: 2026, kind: 'suneung', subject: 'korean-speech', number: 35 });
  });

  it('모의평가 표기', () => {
    expect(parseQuery('2026 6월 모의평가 15번')).toEqual({ year: 2026, kind: 'june', number: 15 });
    expect(parseQuery('26 9모 21')).toEqual({ year: 2026, kind: 'sept', number: 21 });
    expect(parseQuery('2026 9평 3번')).toEqual({ year: 2026, kind: 'sept', number: 3 });
  });

  it('일부만 있는 검색어', () => {
    expect(parseQuery('2027 수능')).toEqual({ year: 2027, kind: 'suneung' });
    expect(parseQuery('수능 14번')).toEqual({ kind: 'suneung', number: 14 });
    expect(parseQuery('정적분')).toEqual({});
  });

  it('범위를 벗어난 번호는 무시', () => {
    expect(parseQuery('2027 수능 46번')).toEqual({ year: 2027, kind: 'suneung' });
  });
});

describe('search', () => {
  const e = (year: number, number: number, concepts: string[] = []): IndexEntry => ({
    id: `${year}-suneung-math-${number}`, year, kind: 'suneung', subject: 'math', number,
    url: `/suneung/${year}/math/${number}/`, title: `${year}학년도 수능 수학 ${number}번`, concepts,
  });
  const index = [e(2027, 22, ['정적분']), e(2027, 21), e(2026, 22)];

  it('학년도+번호는 한 문항을 가리킨다', () => {
    const r = search('2027 수능 22번', index);
    expect(r.specific).toBe(true);
    expect(r.results.map((x) => x.id)).toEqual(['2027-suneung-math-22']);
  });
  it('번호만 주면 여러 학년도', () => {
    expect(search('22번', index).results).toHaveLength(2);
  });
  it('같은 학년도와 번호라도 과목으로 구분한다', () => {
    const english: IndexEntry = {
      ...e(2026, 22), subject: 'english', id: '2026-suneung-english-22',
      url: '/suneung/2026/english/22/', title: '2026학년도 수능 영어 22번',
    };
    expect(search('2026 수능 영어 22번', [...index, english]).results).toEqual([english]);
    expect(search('2026 수능 22번', [...index, english]).results).toHaveLength(2);
  });
  it('개념어 검색', () => {
    expect(search('정적분', index).results.map((x) => x.number)).toEqual([22]);
  });
});

describe('한국사능력검정시험 검색', () => {
  it.each([
    ['제81회 한능검 12번', { year: 2026, kind: 'hist81', number: 12 }],
    ['한국사능력검정시험 80회 50번', { year: 2026, kind: 'hist80', number: 50 }],
    ['한능검 81회', { year: 2026, kind: 'hist81' }],
    ['한능검 7번', { histAny: true, number: 7 }],
    ['제76회 한능검 3번', { year: 2025, kind: 'hist76', number: 3 }],
    ['제75회 한능검 3번', { year: 2025, kind: 'hist75', number: 3 }],
    ['제74회 한능검 3번', { year: 2025, kind: 'hist74', number: 3 }],
    ['제73회 한능검 3번', { year: 2025, kind: 'hist73', number: 3 }],
  ])('%s', (q, expected) => {
    expect(parseQuery(q)).toEqual(expected);
  });
  it('없는 회차는 전체 한능검으로 본다', () => {
    expect(parseQuery('한능검 99회')).toEqual({ histAny: true });
  });
  it('수능 번호 상한은 그대로 45다', () => {
    expect(parseQuery('2027 수능 50번').number).toBeUndefined();
  });
});
