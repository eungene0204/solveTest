import { examYears, type ExamKind } from './exams';

type PlannedExam = { slug: string; title: string; kind?: ExamKind; year?: number };

// 레전드스터디의 시험 목록과 국가공무원 채용시스템·교육청의 시험 공고를 참고했다.
const plannedExamGroups: { title: string; exams: PlannedExam[] }[] = [
  {
    title: '수능',
    exams: [
      { slug: '2022-suneung', kind: 'suneung', year: 2022, title: '2022학년도 수능' },
    ],
  },
  {
    title: '평가원 모의평가',
    exams: [
      { slug: '2027-sept', kind: 'sept', year: 2027, title: '2027학년도 9월 모의평가' },
      { slug: '2027-june', kind: 'june', year: 2027, title: '2027학년도 6월 모의평가' },
      { slug: '2026-sept', kind: 'sept', year: 2026, title: '2026학년도 9월 모의평가' },
      { slug: '2026-june', kind: 'june', year: 2026, title: '2026학년도 6월 모의평가' },
      { slug: '2025-sept', kind: 'sept', year: 2025, title: '2025학년도 9월 모의평가' },
      { slug: '2025-june', kind: 'june', year: 2025, title: '2025학년도 6월 모의평가' },
    ],
  },
  {
    title: '고1·고2·고3 모의고사',
    exams: [
      { slug: '2026-09-grade2', kind: 'grade2-sept', year: 2026, title: '2026년 9월 고2 전국연합학력평가' },
      { slug: '2026-09-grade1', kind: 'grade1-sept', year: 2026, title: '2026년 9월 고1 전국연합학력평가' },
      { slug: '2026-07-grade3', kind: 'grade3-july', year: 2026, title: '2026년 7월 고3 전국연합학력평가' },
      { slug: '2026-06-grade2', kind: 'grade2-june', year: 2026, title: '2026년 6월 고2 전국연합학력평가' },
      { slug: '2026-06-grade1', title: '2026년 6월 고1 전국연합학력평가' },
      { slug: '2026-05-grade3', title: '2026년 5월 고3 전국연합학력평가' },
      { slug: '2026-03-grade3', title: '2026년 3월 고3 전국연합학력평가' },
      { slug: '2026-03-grade2', title: '2026년 3월 고2 전국연합학력평가' },
      { slug: '2026-03-grade1', title: '2026년 3월 고1 전국연합학력평가' },
      { slug: '2025-10-grade2', title: '2025년 10월 고2 전국연합학력평가' },
      { slug: '2025-10-grade1', title: '2025년 10월 고1 전국연합학력평가' },
      { slug: '2025-09-grade2', title: '2025년 9월 고2 전국연합학력평가' },
      { slug: '2025-09-grade1', title: '2025년 9월 고1 전국연합학력평가' },
      { slug: '2025-07-grade3', title: '2025년 7월 고3 전국연합학력평가' },
      { slug: '2025-06-grade2', title: '2025년 6월 고2 전국연합학력평가' },
      { slug: '2025-06-grade1', title: '2025년 6월 고1 전국연합학력평가' },
    ],
  },
  {
    title: '대학별 논술',
    exams: [
      { slug: '2027-hanyang-mock-essay', kind: 'hanyang-mock', year: 2027, title: '2027학년도 한양대 모의논술' },
      { slug: '2027-sookmyung-mock-essay', title: '2027학년도 숙명여대 모의논술' },
      { slug: '2027-dongguk-mock-essay', title: '2027학년도 동국대 모의논술' },
      { slug: '2027-soongsil-mock-essay', title: '2027학년도 숭실대 모의논술' },
      { slug: '2027-skku-mock-essay', title: '2027학년도 성균관대 모의논술' },
      { slug: '2027-sogang-mock-essay', title: '2027학년도 서강대 모의논술' },
      { slug: '2027-kyunghee-mock-essay', title: '2027학년도 경희대 모의논술' },
      { slug: '2026-hanyang-essay', title: '2026학년도 한양대 수시 논술' },
      { slug: '2026-hufs-essay', title: '2026학년도 한국외대 수시 논술' },
      { slug: '2026-kau-essay', title: '2026학년도 한국항공대 수시 논술' },
    ],
  },
  {
    title: '국가직 9급',
    exams: [
      { slug: '2025-grade9', kind: 'grade9', year: 2025, title: '2025년도 국가직 9급 공채' },
      { slug: '2024-grade9', kind: 'grade9', year: 2024, title: '2024년도 국가직 9급 공채' },
      { slug: '2023-grade9', kind: 'grade9', year: 2023, title: '2023년도 국가직 9급 공채' },
      { slug: '2022-grade9', kind: 'grade9', year: 2022, title: '2022년도 국가직 9급 공채' },
    ],
  },
  {
    title: '그 밖의 시험',
    exams: [
      { slug: 'military-academy', title: '사관학교 1차 시험' },
      { slug: 'police-university', title: '경찰대학 1차 시험' },
      { slug: 'national-achievement', title: '국가수준 학업성취도 평가' },
      { slug: '2026-ged-middle-1', title: '2026년도 제1회 중졸 검정고시' },
      { slug: '2026-ged-high-1', title: '2026년도 제1회 고졸 검정고시' },
    ],
  },
];

export function titleOnlyExamGroups() {
  const years = examYears();
  return plannedExamGroups
    .map(({ title, exams }) => ({
      title,
      exams: exams.filter((exam) => !years.some(({ kind, year }) => kind === exam.kind && year === exam.year)),
    }))
    .filter(({ exams }) => exams.length > 0);
}
