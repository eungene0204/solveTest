/**
 * 시험 회차 등록부.
 * 회차마다 공식 원문 링크와 이용 조건 확인 기록을 함께 둔다(기획안 "원문 이용과 시험별 확장").
 * 이 파일은 파일 시스템(node:fs)에 의존하지 않으므로 클라이언트 스크립트와 테스트에서도 import할 수 있다.
 */

/** 한국사능력검정시험 회차(심화). 회차를 추가할 때는 여기와 EXAM_KINDS에 같은 회차를 더한다. */
export const HIST_SESSIONS = [81, 80, 79, 78, 77, 76, 75, 74, 73] as const;
/** 회차별 시행 연도(제73~76회는 2025년도, 제77회부터 2026년도) */
export const HIST_SESSION_YEAR: Record<(typeof HIST_SESSIONS)[number], number> = { 81: 2026, 80: 2026, 79: 2026, 78: 2026, 77: 2026, 76: 2025, 75: 2025, 74: 2025, 73: 2025 };
export const EXAM_KINDS = ['suneung', 'june', 'sept', 'grade1-sept', 'grade2-sept', 'grade2-june', 'grade3-july', 'hanyang-mock', 'sookmyung-mock', 'dongguk-mock', 'sogang-mock', 'skku-mock', 'ged-middle-1', 'ged-high-1', 'grade9', 'hist81', 'hist80', 'hist79', 'hist78', 'hist77', 'hist76', 'hist75', 'hist74', 'hist73'] as const;
export type ExamKind = (typeof EXAM_KINDS)[number];

/** 주소의 {과목} 조각이자 문항 id의 일부. 수학 공통은 기존 주소(math)를 쓰고, 선택과목(23~30번)은 math-prob·math-calc·math-geom이다. */
export const SUBJECTS = ['math', 'math-prob', 'math-calc', 'math-geom', 'english', 'korean', 'korean-speech', 'korean-lang', 'history', 'soc-ethics', 'soc-thought', 'soc-kgeo', 'soc-wgeo', 'soc-east', 'soc-whist', 'soc-econ', 'soc-law', 'soc-culture', 'sci-phys1', 'sci-chem1', 'sci-bio1', 'sci-earth1', 'sci-phys2', 'sci-chem2', 'sci-bio2', 'sci-earth2', 'voc-life', 'voc-agri', 'voc-ind', 'voc-biz', 'voc-sea', 'voc-human', 'l2-de', 'l2-fr', 'l2-es', 'l2-zh', 'l2-ja', 'l2-ru', 'l2-ar', 'l2-vi', 'l2-han', 'cs-arch-plan', 'cs-arch-struct', 'cs-econ-intro', 'cs-ind-chem', 'cs-election-law', 'cs-customs-law', 'cs-education', 'cs-corrections', 'cs-intl-law', 'cs-mech-design', 'cs-mech-general', 'cs-network-sec', 'cs-labor-law', 'cs-database', 'cs-wireless', 'cs-social-welfare', 'cs-tax-law', 'cs-food-crops', 'cs-safety-mgmt', 'cs-algorithm', 'cs-applied-mech', 'cs-forest-mgmt', 'cs-disaster-mgmt', 'cs-cultivation', 'cs-elec-machines', 'cs-elec-theory', 'cs-electronics', 'cs-infosec', 'cs-system-sec', 'cs-landscape-design', 'cs-landscape', 'cs-silviculture', 'cs-career-psych', 'cs-computer', 'cs-civil-design', 'cs-statistics', 'cs-admin-law', 'cs-public-admin', 'cs-criminal-law', 'cs-criminal-general', 'cs-crim-procedure', 'cs-crim-procedure-intro', 'cs-criminology', 'cs-chemistry', 'cs-chem-eng', 'cs-env-eng', 'cs-accounting-principles', 'cs-accounting'] as const;
export type Subject = (typeof SUBJECTS)[number];

export const PARTS = ['common', 'elective'] as const;
export type Part = (typeof PARTS)[number];

export const KIND_LABEL: Record<ExamKind, string> = {
  'grade1-sept': '9월 고1 전국연합학력평가',
  'grade2-sept': '9월 고2 전국연합학력평가',
  'grade2-june': '6월 고2 전국연합학력평가',
  'grade3-july': '7월 고3 전국연합학력평가',
  'hanyang-mock': '한양대 모의논술',
  'sookmyung-mock': '숙명여대 모의논술',
  'skku-mock': '성균관대 모의논술',
  'sogang-mock': '서강대 모의논술',
  'dongguk-mock': '동국대 모의논술',
  'ged-high-1': '제1회 고졸 검정고시',
  'ged-middle-1': '제1회 중졸 검정고시',
  grade9: '국가직 9급 공채 필기시험',
  hist81: '제81회 한국사능력검정시험 심화',
  hist80: '제80회 한국사능력검정시험 심화',
  hist79: '제79회 한국사능력검정시험 심화',
  hist78: '제78회 한국사능력검정시험 심화',
  hist77: '제77회 한국사능력검정시험 심화',
  hist76: '제76회 한국사능력검정시험 심화',
  hist75: '제75회 한국사능력검정시험 심화',
  hist74: '제74회 한국사능력검정시험 심화',
  hist73: '제73회 한국사능력검정시험 심화',
  suneung: '수능',
  june: '6월 모의평가',
  sept: '9월 모의평가',
};

export const SUBJECT_LABEL: Record<Subject, string> = {
  math: '수학',
  'math-prob': '수학(확률과 통계)',
  'math-calc': '수학(미적분)',
  'math-geom': '수학(기하)',
  english: '영어',
  korean: '국어',
  'korean-speech': '국어(화법과 작문)',
  'korean-lang': '국어(언어와 매체)',
  'history': '한국사',
  'soc-ethics': '생활과 윤리',
  'soc-thought': '윤리와 사상',
  'soc-kgeo': '한국지리',
  'soc-wgeo': '세계지리',
  'soc-east': '동아시아사',
  'soc-whist': '세계사',
  'soc-econ': '경제',
  'soc-law': '정치와 법',
  'soc-culture': '사회·문화',
  'sci-phys1': '물리학Ⅰ',
  'sci-chem1': '화학Ⅰ',
  'sci-bio1': '생명과학Ⅰ',
  'sci-earth1': '지구과학Ⅰ',
  'sci-phys2': '물리학Ⅱ',
  'sci-chem2': '화학Ⅱ',
  'sci-bio2': '생명과학Ⅱ',
  'sci-earth2': '지구과학Ⅱ',
  'voc-life': '성공적인 직업생활',
  'voc-agri': '농업 기초 기술',
  'voc-ind': '공업 일반',
  'voc-biz': '상업 경제',
  'voc-sea': '수산·해운 산업 기초',
  'voc-human': '인간 발달',
  'l2-de': '독일어Ⅰ',
  'l2-fr': '프랑스어Ⅰ',
  'l2-es': '스페인어Ⅰ',
  'l2-zh': '중국어Ⅰ',
  'l2-ja': '일본어Ⅰ',
  'l2-ru': '러시아어Ⅰ',
  'l2-ar': '아랍어Ⅰ',
  'l2-vi': '베트남어Ⅰ',
  'l2-han': '한문Ⅰ',
  'cs-arch-plan': '건축계획',
  'cs-arch-struct': '건축구조',
  'cs-econ-intro': '경제학개론',
  'cs-ind-chem': '공업화학',
  'cs-election-law': '공직선거법',
  'cs-customs-law': '관세법개론',
  'cs-education': '교육학개론',
  'cs-corrections': '교정학개론',
  'cs-intl-law': '국제법개론',
  'cs-mech-design': '기계설계',
  'cs-mech-general': '기계일반',
  'cs-network-sec': '네트워크 보안',
  'cs-labor-law': '노동법개론',
  'cs-database': '데이터베이스론',
  'cs-wireless': '무선공학개론',
  'cs-social-welfare': '사회복지학개론',
  'cs-tax-law': '세법개론',
  'cs-food-crops': '식용작물',
  'cs-safety-mgmt': '안전관리론',
  'cs-algorithm': '알고리즘',
  'cs-applied-mech': '응용역학개론',
  'cs-forest-mgmt': '임업경영',
  'cs-disaster-mgmt': '재난관리론',
  'cs-cultivation': '재배학개론',
  'cs-elec-machines': '전기기기',
  'cs-elec-theory': '전기이론',
  'cs-electronics': '전자공학개론',
  'cs-infosec': '정보보호론',
  'cs-system-sec': '정보시스템 보안',
  'cs-landscape-design': '조경계획 및 설계',
  'cs-landscape': '조경학',
  'cs-silviculture': '조림',
  'cs-career-psych': '직업상담·심리학개론',
  'cs-computer': '컴퓨터일반',
  'cs-civil-design': '토목설계',
  'cs-statistics': '통계학개론',
  'cs-admin-law': '행정법총론',
  'cs-public-admin': '행정학개론',
  'cs-criminal-law': '형법',
  'cs-criminal-general': '형법총론',
  'cs-crim-procedure': '형사소송법',
  'cs-crim-procedure-intro': '형사소송법개론',
  'cs-criminology': '형사정책개론',
  'cs-chemistry': '화학',
  'cs-chem-eng': '화학공학일반',
  'cs-env-eng': '환경공학개론',
  'cs-accounting-principles': '회계원리',
  'cs-accounting': '회계학',
};
export const PART_LABEL: Record<Part, string> = { common: '공통', elective: '선택' };
/** 목록·경로 표시에 쓰는 영역 이름 */
export const AREA_LABEL: Record<Subject, string> = {
  math: '수학 공통',
  'math-prob': '수학 확률과 통계',
  'math-calc': '수학 미적분',
  'math-geom': '수학 기하',
  english: '영어',
  korean: '국어 공통',
  'korean-speech': '국어 화법과 작문',
  'korean-lang': '국어 언어와 매체',
  'history': '한국사',
  'soc-ethics': '사회탐구 생활과 윤리',
  'soc-thought': '사회탐구 윤리와 사상',
  'soc-kgeo': '사회탐구 한국지리',
  'soc-wgeo': '사회탐구 세계지리',
  'soc-east': '사회탐구 동아시아사',
  'soc-whist': '사회탐구 세계사',
  'soc-econ': '사회탐구 경제',
  'soc-law': '사회탐구 정치와 법',
  'soc-culture': '사회탐구 사회·문화',
  'sci-phys1': '과학탐구 물리학Ⅰ',
  'sci-chem1': '과학탐구 화학Ⅰ',
  'sci-bio1': '과학탐구 생명과학Ⅰ',
  'sci-earth1': '과학탐구 지구과학Ⅰ',
  'sci-phys2': '과학탐구 물리학Ⅱ',
  'sci-chem2': '과학탐구 화학Ⅱ',
  'sci-bio2': '과학탐구 생명과학Ⅱ',
  'sci-earth2': '과학탐구 지구과학Ⅱ',
  'voc-life': '직업탐구 성공적인 직업생활',
  'voc-agri': '직업탐구 농업 기초 기술',
  'voc-ind': '직업탐구 공업 일반',
  'voc-biz': '직업탐구 상업 경제',
  'voc-sea': '직업탐구 수산·해운 산업 기초',
  'voc-human': '직업탐구 인간 발달',
  'l2-de': '제2외국어 독일어Ⅰ',
  'l2-fr': '제2외국어 프랑스어Ⅰ',
  'l2-es': '제2외국어 스페인어Ⅰ',
  'l2-zh': '제2외국어 중국어Ⅰ',
  'l2-ja': '제2외국어 일본어Ⅰ',
  'l2-ru': '제2외국어 러시아어Ⅰ',
  'l2-ar': '제2외국어 아랍어Ⅰ',
  'l2-vi': '제2외국어 베트남어Ⅰ',
  'l2-han': '제2외국어 한문Ⅰ',
  'cs-arch-plan': '국가직 9급 전문과목 건축계획',
  'cs-arch-struct': '국가직 9급 전문과목 건축구조',
  'cs-econ-intro': '국가직 9급 전문과목 경제학개론',
  'cs-ind-chem': '국가직 9급 전문과목 공업화학',
  'cs-election-law': '국가직 9급 전문과목 공직선거법',
  'cs-customs-law': '국가직 9급 전문과목 관세법개론',
  'cs-education': '국가직 9급 전문과목 교육학개론',
  'cs-corrections': '국가직 9급 전문과목 교정학개론',
  'cs-intl-law': '국가직 9급 전문과목 국제법개론',
  'cs-mech-design': '국가직 9급 전문과목 기계설계',
  'cs-mech-general': '국가직 9급 전문과목 기계일반',
  'cs-network-sec': '국가직 9급 전문과목 네트워크 보안',
  'cs-labor-law': '국가직 9급 전문과목 노동법개론',
  'cs-database': '국가직 9급 전문과목 데이터베이스론',
  'cs-wireless': '국가직 9급 전문과목 무선공학개론',
  'cs-social-welfare': '국가직 9급 전문과목 사회복지학개론',
  'cs-tax-law': '국가직 9급 전문과목 세법개론',
  'cs-food-crops': '국가직 9급 전문과목 식용작물',
  'cs-safety-mgmt': '국가직 9급 전문과목 안전관리론',
  'cs-algorithm': '국가직 9급 전문과목 알고리즘',
  'cs-applied-mech': '국가직 9급 전문과목 응용역학개론',
  'cs-forest-mgmt': '국가직 9급 전문과목 임업경영',
  'cs-disaster-mgmt': '국가직 9급 전문과목 재난관리론',
  'cs-cultivation': '국가직 9급 전문과목 재배학개론',
  'cs-elec-machines': '국가직 9급 전문과목 전기기기',
  'cs-elec-theory': '국가직 9급 전문과목 전기이론',
  'cs-electronics': '국가직 9급 전문과목 전자공학개론',
  'cs-infosec': '국가직 9급 전문과목 정보보호론',
  'cs-system-sec': '국가직 9급 전문과목 정보시스템 보안',
  'cs-landscape-design': '국가직 9급 전문과목 조경계획 및 설계',
  'cs-landscape': '국가직 9급 전문과목 조경학',
  'cs-silviculture': '국가직 9급 전문과목 조림',
  'cs-career-psych': '국가직 9급 전문과목 직업상담·심리학개론',
  'cs-computer': '국가직 9급 전문과목 컴퓨터일반',
  'cs-civil-design': '국가직 9급 전문과목 토목설계',
  'cs-statistics': '국가직 9급 전문과목 통계학개론',
  'cs-admin-law': '국가직 9급 전문과목 행정법총론',
  'cs-public-admin': '국가직 9급 전문과목 행정학개론',
  'cs-criminal-law': '국가직 9급 전문과목 형법',
  'cs-criminal-general': '국가직 9급 전문과목 형법총론',
  'cs-crim-procedure': '국가직 9급 전문과목 형사소송법',
  'cs-crim-procedure-intro': '국가직 9급 전문과목 형사소송법개론',
  'cs-criminology': '국가직 9급 전문과목 형사정책개론',
  'cs-chemistry': '국가직 9급 전문과목 화학',
  'cs-chem-eng': '국가직 9급 전문과목 화학공학일반',
  'cs-env-eng': '국가직 9급 전문과목 환경공학개론',
  'cs-accounting-principles': '국가직 9급 전문과목 회계원리',
  'cs-accounting': '국가직 9급 전문과목 회계학',
};
/** 9급 공통 국어에는 수능의 '국어 공통'이 어색하므로 과목 이름을 그대로 쓴다. 수능·한능검 표기는 AREA_LABEL을 따른다. */
export const isSchoolSeptExam = (kind: ExamKind) => kind === 'grade1-sept' || kind === 'grade2-sept' || kind === 'grade2-june' || kind === 'grade3-july';

export const areaLabel = (e: { kind: ExamKind; subject: Subject }) => e.kind === 'sogang-mock' ? (e.subject === 'math' ? '자연계열' : '인문계열') : e.kind === 'skku-mock' ? '수리형' : e.kind === 'sookmyung-mock' ? (e.subject === 'math' ? '자연계열(일반)' : '인문계열') : (isGedExam(e.kind) || e.kind === 'grade9' || e.kind === 'hanyang-mock' || e.kind === 'dongguk-mock' || isSchoolSeptExam(e.kind) ? SUBJECT_LABEL[e.subject] : AREA_LABEL[e.subject]);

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
  curriculum: '2015' | '2022' | 'civil-service' | 'history-exam';
  /** 국가직 9급 기준 책형. 생략하면 가책형 */
  grade9PaperType?: 'ga' | 'na';
  /** 공식 문제지 PDF. 비어 있으면 해당 회차 문항은 공개할 수 없다. */
  paperUrl?: string;
  /** 상세 화면에 해당 쪽을 표시할 때 사용하는 공식 PDF 주소 */
  inlinePaperUrl?: string;
  /** 공식 문제지 주소를 구하지 못해 문제지 링크 없이 공개하는 회차(사용자 결정 2026-12-01). 공개 조건에서 paperUrl을 면제한다. */
  noOfficialPaper?: true;
  /** 공식 정답표 위치 */
  answerKeyUrl?: string;
  /** 공식 문제지를 별도로 열어 보는 자체 해설 전용 회차 */
  solutionOnly?: true;
  rights: RightsRecord;
}

const UNCHECKED: RightsRecord = {
  usage: 'link-only',
  commercialTerms: null,
  thirdPartyMaterial: null,
  checkedAt: null,
};

// EBSi 2026학년도 수능 풀서비스에 게시된 평가원 문제지와 영역별 정답표.
const EBSI_2026 = 'https://wdown.ebsi.co.kr/W61001/01exam/20251113/go3/';
const EBSI_2026_SOURCES = {
  korean: ['kor_main_mun_GU2P1Q35.zip', 'kor_main_ans_ZBB99192_1.png'],
  math: ['math_main_mun_9347P655.zip', 'math_main_ans_G7U8OQ9X.png'],
  english: ['eng_mun_E196D27P_1.zip', 'eng_main_ans_P6H7FA8F.png'],
  history: ['his_main_mun_1LB95JR3.zip', 'his_main_ans_665A3ZL5.png'],
  social: ['sat_mun_V22J4CZ7.zip', 'sat_main_ans_6ILNP157_1.png'],
  science: ['gat_mun_355W9GIP.zip', 'gat_main_ans_K7ZR57HI.png'],
  vocational: ['job_mun_RFV814QM.zip', 'job_main_ans_J424A428.png'],
  language: ['2nd_mun_K889AG8P.zip', '2nd_main_ans_434A3Q5A_1.png'],
} as const;

function areas2026(
  subjects: readonly Subject[],
  part: Part,
  count: number,
  source: keyof typeof EBSI_2026_SOURCES,
  first?: number,
): Exam[] {
  const [paper, key] = EBSI_2026_SOURCES[source];
  return subjects.map((subject) => ({
    year: 2026,
    kind: 'suneung',
    subject,
    part,
    count,
    first,
    curriculum: '2015',
    paperUrl: EBSI_2026 + paper,
    answerKeyUrl: EBSI_2026 + key,
    rights: {
      ...UNCHECKED,
      thirdPartyMaterial: source === 'korean' || source === 'english' ? true : null,
    },
  }));
}

export const EXAMS: Exam[] = [
  {
    year: 2026,
    kind: 'ged-middle-1',
    subject: 'korean',
    part: 'common',
    count: 25,
    curriculum: '2015',
    paperUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=159e8c71fdcf8eb782acf14a82f88c03',
    answerKeyUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=f9413a10b2183f668a9065e69a6e5717',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2026,
    kind: 'ged-middle-1',
    subject: 'math',
    part: 'common',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=b81a27dcc96a8a18519f100141929537',
    answerKeyUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=f9413a10b2183f668a9065e69a6e5717',
    rights: { ...UNCHECKED },
  },
  {
    year: 2026,
    kind: 'ged-middle-1',
    subject: 'english',
    part: 'common',
    count: 25,
    curriculum: '2015',
    paperUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=0b322ce978338375ba945c4f64d33846',
    answerKeyUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=f9413a10b2183f668a9065e69a6e5717',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2026,
    kind: 'ged-high-1',
    subject: 'korean',
    part: 'common',
    count: 25,
    curriculum: '2015',
    paperUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=5dfc45890f66fe12df0fdee5e26eaf13',
    answerKeyUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=7b08866222e8c9a87e676d0a0cf7c231',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2026,
    kind: 'ged-high-1',
    subject: 'math',
    part: 'common',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=9755695bc33d9dcf8314ea24900cce8b',
    answerKeyUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=7b08866222e8c9a87e676d0a0cf7c231',
    rights: { ...UNCHECKED },
  },
  {
    year: 2026,
    kind: 'ged-high-1',
    subject: 'english',
    part: 'common',
    count: 25,
    curriculum: '2015',
    paperUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=d7a2395e5223dadf5dd609f35dc572c9',
    answerKeyUrl: 'https://www.kice.re.kr/boardCnts/fileDown.do?fileSeq=7b08866222e8c9a87e676d0a0cf7c231',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2027,
    kind: 'june',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=7004ebc34b2cae2f21bfa9a7e1f5860d',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=1e7c4b353937b93b9646b8d9ea796b80',
    rights: UNCHECKED,
  },
  {
    year: 2027,
    kind: 'june',
    subject: 'math-prob',
    part: 'elective',
    count: 8,
    first: 23,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=7004ebc34b2cae2f21bfa9a7e1f5860d',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=1e7c4b353937b93b9646b8d9ea796b80',
    rights: UNCHECKED,
  },
  {
    year: 2027,
    kind: 'june',
    subject: 'korean',
    part: 'common',
    count: 34,
    curriculum: '2015',
    paperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260604/go3/kor_main_mun_95L2VLUY.pdf',
    answerKeyUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260604/go3/kor_main_ans_1A2J81O5.png',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2027,
    kind: 'june',
    subject: 'korean-speech',
    part: 'elective',
    count: 11,
    first: 35,
    curriculum: '2015',
    paperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260604/go3/kor_main_mun_95L2VLUY.pdf',
    answerKeyUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260604/go3/kor_main_ans_1A2J81O5.png',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2027,
    kind: 'june',
    subject: 'english',
    part: 'common',
    count: 45,
    curriculum: '2015',
    paperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260604/go3/eng_mun_Z9BAMG39.zip',
    answerKeyUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260604/go3/eng_main_ans_HU53D7OC_1.png',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2026,
    kind: 'june',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=f7c9912a9d6f1a4f1abaa0e03a9de362',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=57cae81789edc45110da855b6461ccca',
    rights: UNCHECKED,
  },
  {
    year: 2026,
    kind: 'june',
    subject: 'english',
    part: 'common',
    count: 45,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=65645dee34a0b2d23456135f130b0e02',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4df26298e5f9e0805b9682d2e9f69bbd',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2027,
    kind: 'sept',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=380e084955fddafc34860091b653685f',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4261f4b4b9f510e5468295e6e4db0ec6',
    rights: UNCHECKED,
  },
  {
    year: 2027,
    kind: 'sept',
    subject: 'english',
    part: 'common',
    count: 45,
    curriculum: '2015',
    paperUrl: 'https://cdn.kice.re.kr/09mo-27suneung/09mo-27suneung_3.pdf',
    answerKeyUrl: 'https://cdn.kice.re.kr/09mo-27suneung/09mo-27suneung_3a.pdf',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    // 공식 문제지 주소를 구하지 못해 문제지 링크 없이 공개한다(사용자 결정 2026-12-01). 정답표는 EBSi 정답·해설 PDF.
    year: 2026,
    kind: 'sept',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    noOfficialPaper: true,
    answerKeyUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20250903/go3/math_main_hsj_1194A154_1.pdf',
    rights: UNCHECKED,
  },
  {
    year: 2026,
    kind: 'sept',
    subject: 'korean',
    part: 'common',
    count: 34,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=6bee01cadb4cce8332c9a903d1e88181',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=700c1c0aec4d321efe8a90e75965c61a',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2026,
    kind: 'sept',
    subject: 'english',
    part: 'common',
    count: 45,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=6cd1db25e370c6613afcb21e086eead5',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=189c7830d3836b5ceda311f7b62f7af7',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'sept',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    paperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20240904/go3/mathA_1_mun_122RDH64_1.pdf',
    answerKeyUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20240904/go3/math_main_hsj_724Y538P.pdf',
    rights: UNCHECKED,
  },
  {
    year: 2025,
    kind: 'sept',
    subject: 'korean',
    part: 'common',
    count: 34,
    curriculum: '2015',
    paperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20240904/go3/korB_1_mun_4II3M1ST_1.pdf',
    answerKeyUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20240904/go3/live_main_answer_1_kor_5X85M576.pdf',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'sept',
    subject: 'english',
    part: 'common',
    count: 45,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=b35961824de3be60ec0ca07c944ff58e',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=f67f72182c83b25568116030e57fcd15',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2027,
    kind: 'sogang-mock',
    subject: 'math',
    part: 'common',
    count: 4,
    curriculum: '2015',
    paperUrl: 'https://jinhak.gwe.go.kr/board.do?act=read&bbsid=041200&bbsidx=21213',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2027,
    kind: 'sogang-mock',
    subject: 'korean',
    part: 'common',
    count: 1,
    curriculum: '2015',
    paperUrl: 'https://jinhak.gwe.go.kr/board.do?act=read&bbsid=041200&bbsidx=21213',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2027,
    kind: 'skku-mock',
    subject: 'math',
    part: 'common',
    count: 10,
    curriculum: '2015',
    paperUrl: 'https://admission.skku.edu/upload/board/202608141442104CALUU.pdf',
    answerKeyUrl: 'https://admission.skku.edu/upload/board/2026072709590766PNTB.pdf',
    rights: UNCHECKED,
  },
  {
    year: 2027,
    kind: 'sookmyung-mock',
    subject: 'korean',
    part: 'common',
    count: 4,
    curriculum: '2015',
    paperUrl: 'https://admission.sookmyung.ac.kr/upload/BBS0006/20260807093518001.zip',
    answerKeyUrl: 'https://admission.sookmyung.ac.kr/upload/BBS0006/20260807093518002.zip',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2027,
    kind: 'sookmyung-mock',
    subject: 'math',
    part: 'common',
    count: 6,
    curriculum: '2015',
    paperUrl: 'https://admission.sookmyung.ac.kr/upload/BBS0006/20260807093518001.zip',
    answerKeyUrl: 'https://admission.sookmyung.ac.kr/upload/BBS0006/20260807093518002.zip',
    rights: { ...UNCHECKED, thirdPartyMaterial: false },
  },
  {
    // 한양대가 2026년 8월에 배포한 모의논술. 자연계열 문제 1·2의 물음 6개(1~6번)와 상경계열 문제 2의 물음 3개(7~9번)만 싣는다.
    year: 2027,
    kind: 'hanyang-mock',
    subject: 'math',
    part: 'common',
    count: 9,
    curriculum: '2015',
    noOfficialPaper: true,
    rights: UNCHECKED,
  },
  {
    // 동국대가 2026년 9월에 배포한 온라인 모의논술. 자연계열 문제 1~3의 물음 7개만 싣는다(문제1 → 1번, 문제2 (1)~(3) → 2~4번, 문제3 (1)~(3) → 5~7번).
    year: 2027,
    kind: 'dongguk-mock',
    subject: 'math',
    part: 'common',
    count: 7,
    curriculum: '2015',
    noOfficialPaper: true,
    rights: UNCHECKED,
  },
  {
    year: 2026,
    kind: 'grade2-june',
    subject: 'math',
    part: 'common',
    count: 30,
    curriculum: '2022',
    noOfficialPaper: true,
    rights: UNCHECKED,
  },
  {
    year: 2026,
    kind: 'grade3-july',
    subject: 'math',
    part: 'common',
    count: 22,
    curriculum: '2015',
    noOfficialPaper: true,
    rights: UNCHECKED,
  },
  {
    year: 2026,
    kind: 'grade3-july',
    subject: 'english',
    part: 'common',
    count: 45,
    curriculum: '2015',
    paperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260708/go3/eng_mun_K1WJ5947.pdf',
    answerKeyUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260708/go3/eng_hsj_1T4E89N4.pdf',
    solutionOnly: true,
    rights: { ...UNCHECKED, thirdPartyMaterial: true, checkedAt: '2026-12-03' },
  },
  {
    year: 2026,
    kind: 'grade1-sept',
    subject: 'math',
    part: 'common',
    count: 30,
    curriculum: '2022',
    paperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260902/go1/math_mun_7L76TL61.pdf',
    answerKeyUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260902/mobile/h1_m_math_ans_GA64B4EQ.png',
    rights: UNCHECKED,
  },
  {
    year: 2026,
    kind: 'grade2-sept',
    subject: 'math',
    part: 'common',
    count: 30,
    curriculum: '2022',
    paperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260902/go2/math_mun_895U99J8.pdf',
    answerKeyUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20260902/mobile/h2_m_math_ans_7AR91IGE.png',
    rights: UNCHECKED,
  },
  // 국사편찬위원회 한국사능력검정시험 시험자료실의 회차별 심화 문제지·정답표
  ...HIST_SESSIONS.map((n): Exam => ({
    year: HIST_SESSION_YEAR[n],
    kind: `hist${n}` as ExamKind,
    subject: 'history',
    part: 'common',
    count: 50,
    curriculum: 'history-exam',
    paperUrl: 'https://www.historyexam.go.kr/pst/list.do?bbs=dat',
    answerKeyUrl: 'https://www.historyexam.go.kr/pst/list.do?bbs=dat',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  })),
  {
    year: 2022,
    kind: 'grade9',
    subject: 'korean',
    part: 'common',
    count: 20,
    curriculum: 'civil-service',
    grade9PaperType: 'ga',
    paperUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4107',
    answerKeyUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4112',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2023,
    kind: 'grade9',
    subject: 'korean',
    part: 'common',
    count: 20,
    curriculum: 'civil-service',
    grade9PaperType: 'na',
    paperUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4284',
    answerKeyUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4285',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2023,
    kind: 'grade9',
    subject: 'english',
    part: 'common',
    count: 20,
    curriculum: 'civil-service',
    grade9PaperType: 'na',
    paperUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4284',
    answerKeyUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4285',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2023,
    kind: 'grade9',
    subject: 'history',
    part: 'common',
    count: 20,
    curriculum: 'civil-service',
    grade9PaperType: 'na',
    paperUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4284',
    answerKeyUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4285',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2023,
    kind: 'grade9',
    subject: 'cs-arch-plan',
    part: 'elective',
    count: 20,
    curriculum: 'civil-service',
    grade9PaperType: 'na',
    paperUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4284',
    answerKeyUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4285',
    rights: { ...UNCHECKED },
  },
  {
    year: 2023,
    kind: 'grade9',
    subject: 'cs-arch-struct',
    part: 'elective',
    count: 20,
    curriculum: 'civil-service',
    grade9PaperType: 'na',
    paperUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4284',
    answerKeyUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4285',
    rights: { ...UNCHECKED },
  },
  {
    year: 2023,
    kind: 'grade9',
    subject: 'cs-econ-intro',
    part: 'elective',
    count: 20,
    curriculum: 'civil-service',
    grade9PaperType: 'na',
    paperUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4284',
    answerKeyUrl: 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4285',
    rights: { ...UNCHECKED },
  },
  ...([2026, 2025, 2024] as const).flatMap((year) => {
    const common = ['korean', 'english', 'history'] as const;
    const specialist = ['cs-arch-plan', 'cs-arch-struct', 'cs-econ-intro', 'cs-ind-chem', 'cs-election-law', 'cs-customs-law', 'cs-education', 'cs-corrections', 'cs-intl-law', 'cs-mech-design', 'cs-mech-general', 'cs-network-sec', 'cs-labor-law', 'cs-database', 'cs-wireless', 'cs-social-welfare', 'cs-tax-law', 'cs-food-crops', 'cs-safety-mgmt', 'cs-algorithm', 'cs-applied-mech', 'cs-forest-mgmt', 'cs-disaster-mgmt', 'cs-cultivation', 'cs-elec-machines', 'cs-elec-theory', 'cs-electronics', 'cs-infosec', 'cs-system-sec', 'cs-landscape-design', 'cs-landscape', 'cs-silviculture', 'cs-career-psych', 'cs-computer', 'cs-civil-design', 'cs-statistics', 'cs-admin-law', 'cs-public-admin', 'cs-criminal-law', 'cs-criminal-general', 'cs-crim-procedure', 'cs-crim-procedure-intro', 'cs-criminology', 'cs-chemistry', 'cs-chem-eng', 'cs-env-eng', 'cs-accounting-principles', 'cs-accounting'] as const;
    // 2024년도 최종정답표에는 화학과 환경공학개론이 없다.
    const subjects = [...common, ...specialist].filter(
      (subject) => year !== 2024 || (subject !== 'cs-chemistry' && subject !== 'cs-env-eng'),
    );
    return subjects.map((subject): Exam => ({
      year,
      kind: 'grade9',
      subject,
      part: subject.startsWith('cs-') ? 'elective' : 'common',
      count: 20,
      curriculum: 'civil-service',
      grade9PaperType: year === 2025 ? 'na' : 'ga',
      paperUrl: year === 2024
        ? 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4461'
        : year === 2026
        ? 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=5986'
        : subject === 'cs-arch-plan' || subject === 'cs-arch-struct' || subject === 'cs-econ-intro'
        ? 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4689'
        : subject === 'korean' ? 'https://gosi24.com/wp-content/uploads/2026/09/2025-%EA%B5%AD%EA%B0%80%EA%B3%B5%EB%AC%B4%EC%9B%909%EA%B8%89-%ED%95%84%EA%B8%B0-%EA%B5%AD%EC%96%B4-%EB%82%98%EC%B1%85%ED%98%95-%EB%AC%B8%EC%A0%9C%EC%A7%80.pdf' : undefined,
      answerKeyUrl: year === 2024
        ? 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4464'
        : year === 2026
        ? 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=5993'
        : subject === 'cs-arch-plan' || subject === 'cs-arch-struct' || subject === 'cs-econ-intro'
        ? 'https://gongmuwon.gosi.kr/oprut/EvmArPrblmCransGdDtl.do?bbsId=BBSMSTR_000000000138&pstId=4704'
        : subject === 'korean' ? 'https://gosi24.com/wp-content/uploads/2026/09/2025-%EA%B5%AD%EA%B0%80%EA%B3%B5%EB%AC%B4%EC%9B%909%EA%B8%89-%ED%95%84%EA%B8%B0-%EC%B5%9C%EC%A2%85%EC%A0%95%EB%8B%B5.pdf' : undefined,
      rights: year === 2024 && subject === 'korean' ? { ...UNCHECKED, thirdPartyMaterial: true } : { ...UNCHECKED },
    }));
  }),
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
    year: 2027,
    kind: 'suneung',
    subject: 'math-prob',
    part: 'elective',
    count: 8,
    first: 23,
    curriculum: '2015',
    // 선택과목 23~30번. 문제지 9~20쪽(확률과 통계 9~12, 미적분 13~16, 기하 17~20), 정답표는 공통과 같은 파일.
    paperUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_2.pdf',
    answerKeyUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_2a.pdf',
    rights: { ...UNCHECKED },
  },
  {
    year: 2027,
    kind: 'suneung',
    subject: 'math-calc',
    part: 'elective',
    count: 8,
    first: 23,
    curriculum: '2015',
    // 선택과목 23~30번. 문제지 9~20쪽(확률과 통계 9~12, 미적분 13~16, 기하 17~20), 정답표는 공통과 같은 파일.
    paperUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_2.pdf',
    answerKeyUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_2a.pdf',
    rights: { ...UNCHECKED },
  },
  {
    year: 2027,
    kind: 'suneung',
    subject: 'math-geom',
    part: 'elective',
    count: 8,
    first: 23,
    curriculum: '2015',
    // 선택과목 23~30번. 문제지 9~20쪽(확률과 통계 9~12, 미적분 13~16, 기하 17~20), 정답표는 공통과 같은 파일.
    paperUrl: 'https://cdn2.kice.re.kr/27dae-suneung/27DaeSuneung_2.pdf',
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
  ...areas2026(['math-prob', 'math-calc', 'math-geom'], 'elective', 8, 'math', 23),
  ...areas2026(['korean'], 'common', 34, 'korean'),
  ...areas2026(['korean-speech', 'korean-lang'], 'elective', 11, 'korean', 35),
  ...areas2026(['english'], 'common', 45, 'english'),
  ...areas2026(['history'], 'common', 20, 'history'),
  ...areas2026([
    'soc-ethics', 'soc-thought', 'soc-kgeo', 'soc-wgeo', 'soc-east', 'soc-whist', 'soc-econ', 'soc-law', 'soc-culture',
  ], 'elective', 20, 'social'),
  ...areas2026([
    'sci-phys1', 'sci-chem1', 'sci-bio1', 'sci-earth1', 'sci-phys2', 'sci-chem2', 'sci-bio2', 'sci-earth2',
  ], 'elective', 20, 'science'),
  ...areas2026([
    'voc-life', 'voc-agri', 'voc-ind', 'voc-biz', 'voc-sea', 'voc-human',
  ], 'elective', 20, 'vocational'),
  ...areas2026([
    'l2-de', 'l2-fr', 'l2-es', 'l2-zh', 'l2-ja', 'l2-ru', 'l2-ar', 'l2-vi', 'l2-han',
  ], 'elective', 30, 'language'),
  {
    year: 2025,
    kind: 'suneung',
    subject: 'korean',
    part: 'common',
    count: 34,
    curriculum: '2015',
    // 평가원 홀수형 문제지의 국어 공통은 1~12쪽이다.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=f69d814736f441f73178e9fadbdbd309',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=2dbf59c5b70f143d01ca2545229d96ff',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'korean-speech',
    part: 'elective',
    count: 11,
    first: 35,
    curriculum: '2015',
    // 평가원 홀수형 문제지의 화법과 작문은 13~16쪽이다.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=f69d814736f441f73178e9fadbdbd309',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=2dbf59c5b70f143d01ca2545229d96ff',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'korean-lang',
    part: 'elective',
    count: 11,
    first: 35,
    curriculum: '2015',
    // 평가원 홀수형 문제지의 언어와 매체는 17~20쪽이다.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=f69d814736f441f73178e9fadbdbd309',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=2dbf59c5b70f143d01ca2545229d96ff',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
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
    year: 2025,
    kind: 'suneung',
    subject: 'math-prob',
    part: 'elective',
    count: 8,
    first: 23,
    curriculum: '2015',
    // 평가원 홀수형 문제지의 확률과 통계는 9~12쪽이다.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=20b8f2daf89db9ff668b257f6b51ea75',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=e6db150eafd49585cea94f1770b59326',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'math-calc',
    part: 'elective',
    count: 8,
    first: 23,
    curriculum: '2015',
    // 평가원 홀수형 문제지의 미적분은 13~16쪽이다.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=20b8f2daf89db9ff668b257f6b51ea75',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=e6db150eafd49585cea94f1770b59326',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'math-geom',
    part: 'elective',
    count: 8,
    first: 23,
    curriculum: '2015',
    // 평가원 홀수형 문제지의 기하는 17~20쪽이다.
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=20b8f2daf89db9ff668b257f6b51ea75',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=e6db150eafd49585cea94f1770b59326',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'english',
    part: 'common',
    count: 45,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=1050e33a51398273bdb891bd1d4cc2e4',
    inlinePaperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20241114/go3/eng_1_mun_ZAJ67FV9_1.pdf',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=8a38c5eb0033817b668427c0fcfdd593',
    solutionOnly: true,
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'history',
    part: 'common',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=99b4fed2bc7d41f749537668ce66d665',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=bc7a27189eb2af1034388dcf325b3e95',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'soc-ethics',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a3b68fda9c52b64519e135def6a6137c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4fc1e60773515d855fe8c8463150e5c2',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'soc-thought',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a3b68fda9c52b64519e135def6a6137c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4fc1e60773515d855fe8c8463150e5c2',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'soc-kgeo',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a3b68fda9c52b64519e135def6a6137c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4fc1e60773515d855fe8c8463150e5c2',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'soc-wgeo',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a3b68fda9c52b64519e135def6a6137c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4fc1e60773515d855fe8c8463150e5c2',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'soc-east',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a3b68fda9c52b64519e135def6a6137c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4fc1e60773515d855fe8c8463150e5c2',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'soc-whist',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a3b68fda9c52b64519e135def6a6137c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4fc1e60773515d855fe8c8463150e5c2',
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'soc-econ',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a3b68fda9c52b64519e135def6a6137c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4fc1e60773515d855fe8c8463150e5c2',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'soc-law',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a3b68fda9c52b64519e135def6a6137c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4fc1e60773515d855fe8c8463150e5c2',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'soc-culture',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a3b68fda9c52b64519e135def6a6137c',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=4fc1e60773515d855fe8c8463150e5c2',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'sci-phys1',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=015fa8c285be911a34bb4236da7077fc',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a4ee0a9180d0f3f11bde971fdee27047',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'sci-chem1',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=015fa8c285be911a34bb4236da7077fc',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a4ee0a9180d0f3f11bde971fdee27047',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'sci-bio1',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=015fa8c285be911a34bb4236da7077fc',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a4ee0a9180d0f3f11bde971fdee27047',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'sci-earth1',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=015fa8c285be911a34bb4236da7077fc',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a4ee0a9180d0f3f11bde971fdee27047',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'sci-phys2',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=015fa8c285be911a34bb4236da7077fc',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a4ee0a9180d0f3f11bde971fdee27047',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'sci-chem2',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=015fa8c285be911a34bb4236da7077fc',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a4ee0a9180d0f3f11bde971fdee27047',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'sci-bio2',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=015fa8c285be911a34bb4236da7077fc',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a4ee0a9180d0f3f11bde971fdee27047',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'sci-earth2',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=015fa8c285be911a34bb4236da7077fc',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=a4ee0a9180d0f3f11bde971fdee27047',
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'voc-life',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=3c087966e91f08276b7f7e2ec51000e1',
    inlinePaperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20241114/go3/J_sjl_mun_G628995C.pdf',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=e2ec125906cd1b21fbaf2ade965f6b28',
    solutionOnly: true,
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'voc-agri',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=3c087966e91f08276b7f7e2ec51000e1',
    inlinePaperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20241114/go3/J_nupgi_mun_5XA4C5Q8.pdf',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=e2ec125906cd1b21fbaf2ade965f6b28',
    solutionOnly: true,
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'voc-ind',
    part: 'elective',
    count: 20,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=3c087966e91f08276b7f7e2ec51000e1',
    inlinePaperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20241114/go3/J_gup_mun_8DSA592A.pdf',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=e2ec125906cd1b21fbaf2ade965f6b28',
    solutionOnly: true,
    rights: { ...UNCHECKED },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'l2-de',
    part: 'elective',
    count: 30,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=36087ca59c454adae20f119ca37d5494',
    inlinePaperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20241114/go3/2nd_gr_mun_D7T1HN7C.pdf',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=44e46b404620f6f78a07443c8bb2f462',
    solutionOnly: true,
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
  },
  {
    year: 2025,
    kind: 'suneung',
    subject: 'l2-fr',
    part: 'elective',
    count: 30,
    curriculum: '2015',
    paperUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=36087ca59c454adae20f119ca37d5494',
    inlinePaperUrl: 'https://wdown.ebsi.co.kr/W61001/01exam/20241114/go3/2nd_fr_mun_37C18W3D.pdf',
    answerKeyUrl: 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=44e46b404620f6f78a07443c8bb2f462',
    solutionOnly: true,
    rights: { ...UNCHECKED, thirdPartyMaterial: true },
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
export const isGedExam = (kind: ExamKind) => kind === 'ged-middle-1' || kind === 'ged-high-1';

/** 학년도가 아니라 연도로 부르는 시험(공무원, 한국사능력검정시험) */
export const isHistExam = (kind: ExamKind) => kind.startsWith('hist');
export const isCalendarYearExam = (kind: ExamKind) => kind === 'grade9' || isGedExam(kind) || isSchoolSeptExam(kind) || isHistExam(kind);
export const yearLabel = (e: ExamYearKey) => `${e.year}${isSchoolSeptExam(e.kind) ? '년' : isCalendarYearExam(e.kind) ? '년도' : '학년도'}`;
export const examYearTitle = (e: ExamYearKey) => `${yearLabel(e)} ${KIND_LABEL[e.kind]}`;
export const examTitle = (e: ExamKey) => `${examYearTitle(e)} ${SUBJECT_LABEL[e.subject]}`;
export const problemNumberLabel = ({ kind, subject }: ExamKey, n: number) =>
  kind === 'sookmyung-mock' ? `${Math.ceil(n / 2)}-${(n - 1) % 2 + 1}` :
  kind === 'sogang-mock' && subject === 'math' ? `1-${n}` : kind === 'skku-mock' ? (n <= 3 ? `1-${n}` : n <= 7 ? `2-${n - 3}` : `3-${n - 7}`) : String(n);

export function problemRangeLabel(exam: Exam): string {
  const first = firstNumber(exam);
  const last = lastNumber(exam);
  const firstLabel = problemNumberLabel(exam, first);
  return first === last ? firstLabel : `${firstLabel}~${problemNumberLabel(exam, last)}`;
}

export const problemTitle = (e: ExamKey, n: number) =>
  `${examYearTitle(e)} ${e.kind === 'sookmyung-mock' || e.kind === 'skku-mock' || e.kind === 'sogang-mock' ? areaLabel(e) : SUBJECT_LABEL[e.subject]} ${problemNumberLabel(e, n)}번`;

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

/**
 * 한국사·탐구·제2외국어 영역. 문제지는 평가원 수능 게시판의 과목별 zip 안에 있다.
 * 문항을 작성한 영역(ACTIVE_AREAS)만 EXAMS에 등록한다. 문제지 PDF는 `.cache/papers/2027-<과목키>.pdf`에 두면 `npm run crop`이 그대로 쓴다.
 */
const BOARD = 'https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=';
const AREA_SOURCES: Record<string, { count: number; paper: string; key: string }> = {
  'soc-thought': { count: 20, paper: '3124d166cad3817b213a7e2a89b65653', key: '2602da08d5c9b87a8eee86e1b38e29ea' },
  'soc-kgeo': { count: 20, paper: '3124d166cad3817b213a7e2a89b65653', key: '2602da08d5c9b87a8eee86e1b38e29ea' },
  'soc-wgeo': { count: 20, paper: '3124d166cad3817b213a7e2a89b65653', key: '2602da08d5c9b87a8eee86e1b38e29ea' },
  'soc-east': { count: 20, paper: '3124d166cad3817b213a7e2a89b65653', key: '2602da08d5c9b87a8eee86e1b38e29ea' },
  'soc-whist': { count: 20, paper: '3124d166cad3817b213a7e2a89b65653', key: '2602da08d5c9b87a8eee86e1b38e29ea' },
  'soc-econ': { count: 20, paper: '3124d166cad3817b213a7e2a89b65653', key: '2602da08d5c9b87a8eee86e1b38e29ea' },
  'soc-law': { count: 20, paper: '3124d166cad3817b213a7e2a89b65653', key: '2602da08d5c9b87a8eee86e1b38e29ea' },
  'sci-phys1': { count: 20, paper: '0401b477c129883d35071f8671f8638c', key: 'ad273bfc3f5b55247f82334908a3418c' },
  'sci-chem1': { count: 20, paper: '0401b477c129883d35071f8671f8638c', key: 'ad273bfc3f5b55247f82334908a3418c' },
  'sci-earth1': { count: 20, paper: '0401b477c129883d35071f8671f8638c', key: 'ad273bfc3f5b55247f82334908a3418c' },
  'sci-phys2': { count: 20, paper: '0401b477c129883d35071f8671f8638c', key: 'ad273bfc3f5b55247f82334908a3418c' },
  'sci-chem2': { count: 20, paper: '0401b477c129883d35071f8671f8638c', key: 'ad273bfc3f5b55247f82334908a3418c' },
  'sci-bio2': { count: 20, paper: '0401b477c129883d35071f8671f8638c', key: 'ad273bfc3f5b55247f82334908a3418c' },
  'sci-earth2': { count: 20, paper: '0401b477c129883d35071f8671f8638c', key: 'ad273bfc3f5b55247f82334908a3418c' },
  'voc-life': { count: 20, paper: '1bced136a5b125a9703ac3a591e3c9ca', key: '97eaae1c34a8afb9082671b689cd2e48' },
  'voc-agri': { count: 20, paper: '1bced136a5b125a9703ac3a591e3c9ca', key: '97eaae1c34a8afb9082671b689cd2e48' },
  'voc-ind': { count: 20, paper: '1bced136a5b125a9703ac3a591e3c9ca', key: '97eaae1c34a8afb9082671b689cd2e48' },
  'voc-biz': { count: 20, paper: '1bced136a5b125a9703ac3a591e3c9ca', key: '97eaae1c34a8afb9082671b689cd2e48' },
  'voc-sea': { count: 20, paper: '1bced136a5b125a9703ac3a591e3c9ca', key: '97eaae1c34a8afb9082671b689cd2e48' },
  'voc-human': { count: 20, paper: '1bced136a5b125a9703ac3a591e3c9ca', key: '97eaae1c34a8afb9082671b689cd2e48' },
  'l2-ja': { count: 30, paper: 'f193f3d3aa539e2f2670b011a7fe0d24', key: '2e76a12c91e4ecea45464f5ae4f99afc' },
  'l2-zh': { count: 30, paper: 'f193f3d3aa539e2f2670b011a7fe0d24', key: '2e76a12c91e4ecea45464f5ae4f99afc' },
  'l2-han': { count: 30, paper: 'f193f3d3aa539e2f2670b011a7fe0d24', key: '2e76a12c91e4ecea45464f5ae4f99afc' },
  'l2-de': { count: 30, paper: 'f193f3d3aa539e2f2670b011a7fe0d24', key: '2e76a12c91e4ecea45464f5ae4f99afc' },
  'l2-fr': { count: 30, paper: 'f193f3d3aa539e2f2670b011a7fe0d24', key: '2e76a12c91e4ecea45464f5ae4f99afc' },
  'l2-es': { count: 30, paper: 'f193f3d3aa539e2f2670b011a7fe0d24', key: '2e76a12c91e4ecea45464f5ae4f99afc' },
  'l2-ru': { count: 30, paper: 'f193f3d3aa539e2f2670b011a7fe0d24', key: '2e76a12c91e4ecea45464f5ae4f99afc' },
  'l2-vi': { count: 30, paper: 'f193f3d3aa539e2f2670b011a7fe0d24', key: '2e76a12c91e4ecea45464f5ae4f99afc' },
  'l2-ar': { count: 30, paper: 'f193f3d3aa539e2f2670b011a7fe0d24', key: '2e76a12c91e4ecea45464f5ae4f99afc' },
  'sci-bio1': { count: 20, paper: '0401b477c129883d35071f8671f8638c', key: 'ad273bfc3f5b55247f82334908a3418c' },
  history: { count: 20, paper: 'cca2b1a435cf9d58b7406a2df23b7b3e', key: '3c64c17b329b8051a6eb78703385ec70' },
  'soc-culture': { count: 20, paper: '3124d166cad3817b213a7e2a89b65653', key: '2602da08d5c9b87a8eee86e1b38e29ea' },
  'soc-ethics': { count: 20, paper: '3124d166cad3817b213a7e2a89b65653', key: '2602da08d5c9b87a8eee86e1b38e29ea' },
};
export const ACTIVE_AREAS: string[] = ['history', 'soc-ethics', 'soc-culture', 'soc-thought', 'soc-kgeo', 'soc-wgeo', 'soc-east', 'soc-whist', 'soc-econ', 'soc-law', 'sci-phys1', 'sci-chem1', 'sci-bio1', 'sci-earth1', 'sci-phys2', 'sci-chem2', 'sci-bio2', 'sci-earth2', 'voc-life', 'voc-agri', 'voc-ind', 'voc-biz', 'voc-sea', 'voc-human', 'l2-ja', 'l2-zh', 'l2-han', 'l2-de', 'l2-fr', 'l2-es', 'l2-ru', 'l2-vi', 'l2-ar'];
for (const k of ACTIVE_AREAS) {
  const src = AREA_SOURCES[k];
  EXAMS.push({
    year: 2027,
    kind: 'suneung',
    subject: k as Subject,
    part: k === 'history' ? 'common' : 'elective',
    count: src.count,
    curriculum: '2015',
    paperUrl: BOARD + src.paper,
    answerKeyUrl: BOARD + src.key,
    rights: { ...UNCHECKED },
  });
}
