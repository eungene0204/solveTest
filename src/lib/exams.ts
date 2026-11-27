/**
 * 시험 회차 등록부.
 * 회차마다 공식 원문 링크와 이용 조건 확인 기록을 함께 둔다(기획안 "원문 이용과 시험별 확장").
 * 이 파일은 파일 시스템(node:fs)에 의존하지 않으므로 클라이언트 스크립트와 테스트에서도 import할 수 있다.
 */

export const EXAM_KINDS = ['suneung', 'june', 'sept'] as const;
export type ExamKind = (typeof EXAM_KINDS)[number];

/** 주소의 {과목} 조각이자 문항 id의 일부. 수학 공통은 기존 주소(math)를 쓴다. */
export const SUBJECTS = ['math', 'english', 'korean', 'korean-speech', 'korean-lang'] as const;
export type Subject = (typeof SUBJECTS)[number];

export const PARTS = ['common', 'elective'] as const;
export type Part = (typeof PARTS)[number];

export const KIND_LABEL: Record<ExamKind, string> = {
  suneung: '수능',
  june: '6월 모의평가',
  sept: '9월 모의평가',
};

export const SUBJECT_LABEL: Record<Subject, string> = {
  math: '수학',
  english: '영어',
  korean: '국어',
  'korean-speech': '국어(화법과 작문)',
  'korean-lang': '국어(언어와 매체)',
};
export const PART_LABEL: Record<Part, string> = { common: '공통', elective: '선택' };
/** 목록·경로 표시에 쓰는 영역 이름 */
export const AREA_LABEL: Record<Subject, string> = {
  math: '수학 공통',
  english: '영어',
  korean: '국어 공통',
  'korean-speech': '국어 화법과 작문',
  'korean-lang': '국어 언어와 매체',
};

/** 평가원 수능 공식 공개 페이지 (문제·정답·저작권 안내). 2026-11-27 확인 시 접속 불가 — 현행 주소 확인 필요 */
export const KICE_SUNEUNG_INDEX = 'https://cdn2.kice.re.kr/dev-27dae-suneung/index.html';

export interface RightsRecord {
  /** 현재 사용 형태. 최초 공개안은 공식 원문 링크 + 자체 해설만 사용한다. */
  usage: 'link-only' | 'quoted-with-permission';
  /** 상업적(광고) 이용 조건 확인 결과. 확인 전이면 null. */
  commercialTerms: string | null;
  /** 제3자 지문·이미지 포함 여부. 확인 전이면 null. */
  thirdPartyMaterial: boolean | null;
  /** 마지막 확인 일자 (YYYY-MM-DD). */
  checkedAt: string | null;
}

export interface Exam {
  year: number;
  kind: ExamKind;
  subject: Subject;
  part: Part;
  /** 영역의 문항 수 */
  count: number;
  /** 첫 문항 번호. 생략하면 1 */
  first?: number;
  /** 문항이 출제된 교육과정 (2028학년도부터 2022 개정 교육과정) */
  curriculum: '2015' | '2022';
  /** 공식 문제지 PDF. 비어 있으면 해당 회차 문항은 공개할 수 없다. */
  paperUrl?: string;
  /** 공식 정답표 위치 */
  answerKeyUrl?: string;
  rights: RightsRecord;
}

const UNCHECKED: RightsRecord = {
  usage: 'link-only',
  commercialTerms: null,
  thirdPartyMaterial: null,
  checkedAt: null,
};

export const EXAMS: Exam[] = [
  {
    year: 2027,
    kind: 'suneung',
    subject: 'english',
    part: 'common',
    count: 45,
    curriculum: '2015',
    // 듣기(1~17번)는 평가원이 대본을 공개하지 않아 풀이 없이 문제와 공식 정답만 싣는다(answerOnly).
    paperUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_3.pdf',
    answerKeyUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_3a.pdf',
    rights: { ...UNCHECKED },
  },
  {
    year: 2027,
    kind: 'suneung',
    subject: 'korean',
    part: 'common',
    count: 34,
    curriculum: '2015',
    // 공통 1~34번. 선택(화법과 작문·언어와 매체 35~45번)은 별도 영역으로 추가 예정.
    paperUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_1.pdf',
    answerKeyUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_1a.pdf',
    rights: { ...UNCHECKED },
  },
  {
    year: 2027,
    kind: 'suneung',
    subject: 'korean-speech',
    part: 'elective',
    count: 11,
    first: 35,
    curriculum: '2015',
    // 선택과목 35~45번. 정답표는 과목별로 따로 있다.
    paperUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_1.pdf',
    answerKeyUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_1a.pdf',
    rights: { ...UNCHECKED },
  },
  {
    year: 2027,
    kind: 'suneung',
    subject: 'korean-lang',
    part: 'elective',
    count: 11,
    first: 35,
    curriculum: '2015',
    // 선택과목 35~45번. 정답표는 과목별로 따로 있다.
    paperUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_1.pdf',
    answerKeyUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_1a.pdf',
    rights: { ...UNCHECKED },
  },
  {
    year: 2027,
    kind: 'suneung',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    paperUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_2.pdf',
    // 가채점 정답(2026-11-19 공개). 이의신청 심사 후 2026-12-01 확정 발표 → 확정본과 다시 대조한다.
    answerKeyUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_2a.pdf',
    rights: { ...UNCHECKED },
  },
  {
    year: 2026,
    kind: 'suneung',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    // 평가원 수능 기출문제 게시판(2025-11-17 등록)의 첨부파일. 문제지 PDF는 선택과목·짝수형까지 40쪽이며 공통 홀수형은 1~8쪽.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=f9055b3484e9176cea7c74b9819a7d2c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=970fb683af8df94b36d29efe00741532',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    // 평가원 수능 기출문제 게시판의 첨부파일(홀수형 문제지, 20쪽). 짝수형은 별도 파일.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=20b8f2daf89db9ff668b257f6b51ea75',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=e6db150eafd49585cea94f1770b59326',
    rights: { ...UNCHECKED },
  },
  {
    year: 2024,
    kind: 'suneung',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    // 평가원 수능 기출문제 게시판의 첨부파일. 문제지 PDF는 선택과목·짝수형까지 40쪽이며 공통 홀수형은 앞쪽.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=23bed50b6f952ec50a0e40f376fdb358',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=bf6151b8e027981a7e251b8243ed9e39',
    rights: { ...UNCHECKED },
  },
  {
    year: 2023,
    kind: 'suneung',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    // 평가원 수능 기출문제 게시판의 첨부파일. 문제지 PDF는 선택과목·짝수형까지 40쪽이며 공통 홀수형은 앞쪽.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4dee411efbfef1ab1b44fde9dc8f9378',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=7ed981af9e08428db993999c50a8ce3c',
    rights: { ...UNCHECKED },
  },
];

export const firstNumber = (e: { first?: number }) => e.first ?? 1;
export const lastNumber = (e: { first?: number; count: number }) => firstNumber(e) + e.count - 1;

type ExamYearKey = { year: number; kind: ExamKind };
type ExamKey = ExamYearKey & { subject: Subject };

interface ExamYear extends ExamYearKey {
  exams: Exam[];
}

export function findExam(key: ExamKey): Exam | undefined {
  return EXAMS.find((e) => e.year === key.year && e.kind === key.kind && e.subject === key.subject);
}

export const problemId = (e: ExamKey, n: number) => `${e.year}-${e.kind}-${e.subject}-${n}`;
export const examYearPath = (e: ExamYearKey) => `/${e.kind}/${e.year}/`;
export const examPath = (e: ExamKey) => `${examYearPath(e)}${e.subject}/`;
export const problemPath = (e: ExamKey, n: number) => `${examPath(e)}${n}/`;
export const examYearTitle = (e: ExamYearKey) => `${e.year}학년도 ${KIND_LABEL[e.kind]}`;
export const examTitle = (e: ExamKey) => `${examYearTitle(e)} ${SUBJECT_LABEL[e.subject]}`;
export const problemTitle = (e: ExamKey, n: number) => `${examTitle(e)} ${n}번`;

export function examYears(): ExamYear[] {
  const groups = new Map<string, ExamYear>();
  for (const exam of EXAMS) {
    const path = examYearPath(exam);
    const group = groups.get(path);
    if (group) {
      group.exams.push(exam);
    } else {
      groups.set(path, { year: exam.year, kind: exam.kind, exams: [exam] });
    }
  }
  return [...groups.values()].sort((a, b) => b.year - a.year);
}
