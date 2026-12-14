import { describe, expect, it } from 'vitest';
import { EXAMS, SUBJECT_LABEL } from '../src/lib/exams';
import { parseQuery, search, type IndexEntry } from '../src/lib/query';

const rounds = EXAMS.filter((exam) => exam.kind === 'grade9');
const specialist = rounds.filter((exam) => exam.year === 2026 && exam.subject.startsWith('cs-'));

describe('국가직 9급 전문과목', () => {
  it('공통 3과목과 전문 48과목을 별개 회차로 등록한다', () => {
    for (const year of [2025, 2026]) {
      const subjects = rounds.filter((exam) => exam.year === year);
      expect(subjects.filter(({ part }) => part === 'common')).toHaveLength(3);
      expect(subjects.filter(({ part }) => part === 'elective')).toHaveLength(48);
      expect(new Set(subjects.map(({ subject }) => subject)).size).toBe(51);
    }
    expect(specialist).toHaveLength(48);
    expect(new Set(specialist.map((exam) => exam.subject)).size).toBe(48);
    for (const exam of specialist) {
      expect(exam).toMatchObject({ year: 2026, part: 'elective', count: 20, curriculum: 'civil-service' });
      expect(exam.paperUrl).toContain('pstId=5986');
      expect(exam.answerKeyUrl).toContain('pstId=5993');
    }
  });

  it.each(specialist)('$subject 한글 과목명과 시험·번호로 검색한다', (exam) => {
    const query = `2026 국가직 9급 ${SUBJECT_LABEL[exam.subject]} 20번`;
    expect(parseQuery(query)).toEqual({ year: 2026, kind: 'grade9', subject: exam.subject, number: 20 });
    const entries: IndexEntry[] = specialist.map(({ subject }) => ({
      id: `2026-grade9-${subject}-20`, year: 2026, kind: 'grade9', subject, number: 20,
      url: `/grade9/2026/${subject}/20/`, title: SUBJECT_LABEL[subject], concepts: [],
    }));
    expect(search(query, entries).results.map(({ subject }) => subject)).toEqual([exam.subject]);
  });
});
