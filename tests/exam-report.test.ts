import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { EXAM_OVERVIEWS } from '../src/lib/editorial';
import { EXAM_POINTS, pointsOf } from '../src/lib/exam-report';
import { EXAMS, examPath, firstNumber } from '../src/lib/exams';

describe('회차 출제표', () => {
  it.each(Object.entries(EXAM_POINTS))('%s 배점이 합계·문항 본문 표시와 맞는다', (path, points) => {
    const exam = EXAMS.find((e) => examPath(e) === path)!;
    const numbers = Array.from({ length: exam.count }, (_, i) => firstNumber(exam) + i);
    expect(numbers.reduce((sum, n) => sum + pointsOf(points, n), 0)).toBe(points.total);
    expect(EXAM_OVERVIEWS[path]).toBeDefined();
    for (const n of numbers) {
      const file = `content/problems/${exam.year}-${exam.kind}-${exam.subject}-${n}.yaml`;
      expect(existsSync(file), file).toBe(true);
      const mark = /\[\s*(\d)\s*점\s*\]/.exec(parse(readFileSync(file, 'utf8')).problem?.body ?? '');
      if (mark) expect(pointsOf(points, n), file).toBe(Number(mark[1]));
    }
  });
});
