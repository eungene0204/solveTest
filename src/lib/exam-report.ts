/** 총평·등급컷·출제표를 싣는 회차의 배점. 공식 문제지의 배점 표시를 옮겼다. */

type ExamPoints = { base: number; except: Record<number, number[]>; total: number };

const mathElective: ExamPoints = { base: 3, except: { 2: [23], 4: [28, 29, 30] }, total: 26 };

/** 회차 목록 주소 → 배점. `base`에 없는 배점만 `except`에 번호로 적는다. */
export const EXAM_POINTS: Record<string, ExamPoints> = {
  '/suneung/2027/korean/': { base: 2, except: { 3: [3, 8, 12, 17, 21, 23, 30, 34] }, total: 76 },
  '/suneung/2027/korean-speech/': { base: 2, except: { 3: [40, 45] }, total: 24 },
  '/suneung/2027/korean-lang/': { base: 2, except: { 3: [36, 45] }, total: 24 },
  '/suneung/2027/english/': { base: 2, except: { 3: [12, 14, 15, 21, 30, 33, 34, 37, 39, 42] }, total: 100 },
  '/suneung/2027/math/': { base: 3, except: { 2: [1, 2], 4: [9, 10, 11, 12, 13, 14, 15, 20, 21, 22] }, total: 74 },
  '/suneung/2027/math-prob/': mathElective,
  '/suneung/2027/math-calc/': mathElective,
  '/suneung/2027/math-geom/': mathElective,
};

export function pointsOf({ base, except }: ExamPoints, number: number) {
  const found = Object.entries(except).find(([, numbers]) => numbers.includes(number));
  return found ? Number(found[0]) : base;
}
