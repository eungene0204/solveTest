import { notFound } from 'next/navigation';
import Breadcrumbs from '../../../components/Breadcrumbs';
import { examPath, examYearPath, examYears, examYearTitle, problemRangeLabel, areaLabel, isHistExam, SUBJECT_LABEL, SUBJECTS, isNineExam } from '../../../lib/exams';
import { isIndexable } from '../../../lib/indexing';
import { pageMeta } from '../../../lib/meta';
import { allProblems, inExam } from '../../../lib/problems';

type Params = { kind: string; year: string };

const SUBJECT_SECTIONS = [
  { key: 'korean', label: '국어' },
  { key: 'math', label: '수학' },
  { key: 'english', label: '영어' },
  { key: 'history', label: '한국사' },
  { key: 'integrated-social', label: '통합사회' },
  { key: 'integrated-science', label: '통합과학' },
  { key: 'soc', label: '사회탐구' },
  { key: 'sci', label: '과학탐구' },
  { key: 'voc', label: '직업탐구' },
  { key: 'l2', label: '제2외국어·한문' },
  { key: 'cs', label: '전문과목' },
];

// 2026년 6월 고2 학력평가 영역. 문항이 없는 과목은 '준비 중'으로 표시한다.
const JUNE_2026_GRADE2_SUBJECTS = ['korean', 'math', 'english', 'history', 'integrated-social', 'integrated-science'] as const;

// 2026년 9월 고1 학력평가 영역. 문항이 없는 과목은 '준비 중'으로 표시한다.
const SEPT_2026_GRADE1_SUBJECTS = ['korean', 'math', 'english', 'history', 'integrated-social', 'integrated-science'] as const;

// 2026년 9월 고2 학력평가 영역. 문항이 없는 과목은 '준비 중'으로 표시한다.
const SEPT_2026_GRADE2_SUBJECTS = ['korean', 'math', 'english', 'history', 'integrated-social', 'integrated-science'] as const;

const MIDDLE_GED_SUBJECT_SECTIONS = [
  { key: 'korean', label: '국어' },
  { key: 'math', label: '수학' },
  { key: 'english', label: '영어' },
  { key: 'social', label: '사회' },
  { key: 'science', label: '과학' },
  { key: 'ethics', label: '도덕' },
  { key: 'technology', label: '기술·가정' },
  { key: 'pe', label: '체육' },
  { key: 'music', label: '음악' },
  { key: 'art', label: '미술' },
  { key: 'info', label: '정보' },
];

const ELEM_GED_SUBJECT_SECTIONS = [
  { key: 'korean', label: '국어' },
  { key: 'math', label: '수학' },
  { key: 'english', label: '영어' },
  { key: 'social', label: '사회' },
  { key: 'science', label: '과학' },
  { key: 'ethics', label: '도덕' },
  { key: 'practical', label: '실과' },
  { key: 'pe', label: '체육' },
  { key: 'music', label: '음악' },
  { key: 'art', label: '미술' },
];

const HIGH_GED_SUBJECT_SECTIONS = [
  { key: 'korean', label: '국어' },
  { key: 'math', label: '수학' },
  { key: 'english', label: '영어' },
  { key: 'social', label: '사회' },
  { key: 'science', label: '과학' },
  { key: 'history', label: '한국사' },
  { key: 'ethics', label: '도덕' },
  { key: 'technology', label: '기술·가정' },
  { key: 'pe', label: '체육' },
  { key: 'music', label: '음악' },
  { key: 'art', label: '미술' },
];

// 3월 고1 학력평가는 중학교 과정이라 사회·과학으로 나눈다.
const MARCH_GRADE1_SUBJECT_SECTIONS = [
  { key: 'korean', label: '국어' },
  { key: 'math', label: '수학' },
  { key: 'english', label: '영어' },
  { key: 'history', label: '한국사' },
  { key: 'social', label: '사회' },
  { key: 'science', label: '과학' },
];

// 인사혁신처 2023년도 나책형 문제지·최종정답표에 실린 과목.
const GRADE9_2023_SUBJECTS = [
  'korean', 'english', 'history', 'cs-arch-plan', 'cs-arch-struct',
  'cs-econ-intro', 'cs-ind-chem', 'cs-election-law', 'cs-customs-law', 'cs-education',
  'cs-corrections', 'cs-intl-law', 'cs-mech-design', 'cs-mech-general', 'cs-network-sec',
  'cs-labor-law', 'cs-database', 'cs-wireless', 'cs-social-welfare', 'cs-tax-law',
  'cs-food-crops', 'cs-safety-mgmt', 'cs-algorithm', 'cs-applied-mech', 'cs-forest-mgmt',
  'cs-disaster-mgmt', 'cs-cultivation', 'cs-elec-machines', 'cs-elec-theory', 'cs-electronics',
  'cs-info-service', 'cs-infosec', 'cs-system-sec', 'cs-landscape-design', 'cs-landscape', 'cs-silviculture',
  'cs-career-psych', 'cs-computer', 'cs-civil-design', 'cs-statistics', 'cs-admin-law',
  'cs-public-admin', 'cs-criminal-law', 'cs-criminal-general', 'cs-crim-procedure', 'cs-crim-procedure-intro',
  'cs-chem-eng', 'cs-accounting-principles', 'cs-accounting',
] as const;

// 2022년도 가책형에는 데이터베이스론과 알고리즘이 없다.
const GRADE9_2022_SUBJECTS = GRADE9_2023_SUBJECTS.filter(
  (subject) => subject !== 'cs-database' && subject !== 'cs-algorithm',
);

const GRADE9_PENDING_SUBJECTS = new Map<number, readonly (typeof SUBJECTS)[number][]>([
  [2022, GRADE9_2022_SUBJECTS],
  [2023, GRADE9_2023_SUBJECTS],
]);

const JULY_2026_GRADE3_SUBJECTS = SUBJECTS.filter((subject) =>
  ['english', 'history'].includes(subject) ||
  ['korean-', 'math-', 'soc-', 'sci-'].some((prefix) => subject.startsWith(prefix)),
);

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return examYears().map(({ kind, year }) => ({ kind, year: String(year) }));
}

function load({ kind, year }: Params) {
  const examYear = examYears().find((exam) => exam.kind === kind && String(exam.year) === year);
  if (!examYear) notFound();

  const published = allProblems().filter((p) => p.data.status === 'published');
  const areas = examYear.exams.map((exam) => ({
    exam,
    publishedCount: inExam(published, exam).length,
    indexable: inExam(published, exam).some(isIndexable),
  }));
  return { examYear, title: examYearTitle(examYear), areas };
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { examYear, title, areas } = load(await params);
  return pageMeta({
    title: `${title} 기출문제`,
    description: `${title} 영역별 기출문항과 풀이를 찾아보세요.`,
    path: examYearPath(examYear),
    noindex: !areas.some(({ indexable }) => indexable),
  });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { examYear, title, areas } = load(await params);
  areas.sort((a, b) => SUBJECTS.indexOf(a.exam.subject) - SUBJECTS.indexOf(b.exam.subject));
  const showAllSuneungSubjects = (examYear.kind === 'sept' && [2025, 2026, 2027].includes(examYear.year)) ||
    (examYear.kind === 'june' && (examYear.year === 2026 || examYear.year === 2027)) ||
    (examYear.kind === 'suneung' && [2022, 2023, 2024, 2025].includes(examYear.year));
  const isJune2026Grade2 = examYear.kind === 'grade2-june' && examYear.year === 2026;
  const listedSubjects = examYear.kind === 'grade9'
    ? GRADE9_PENDING_SUBJECTS.get(examYear.year) ?? []
    : showAllSuneungSubjects
      ? SUBJECTS.filter((subject) => !subject.startsWith('cs-') && subject !== 'integrated-social' && subject !== 'integrated-science')
      : examYear.kind === 'grade3-july' && examYear.year === 2026
        ? JULY_2026_GRADE3_SUBJECTS
        : isJune2026Grade2
          ? [...JUNE_2026_GRADE2_SUBJECTS]
          : examYear.kind === 'grade1-sept' && examYear.year === 2026
            ? [...SEPT_2026_GRADE1_SUBJECTS]
            : examYear.kind === 'grade2-sept' && examYear.year === 2026
              ? [...SEPT_2026_GRADE2_SUBJECTS]
              : [];
  const pendingSubjects = listedSubjects.filter((subject) => !areas.some(({ exam }) => exam.subject === subject));
  const showHighGedSubjects = examYear.kind.startsWith('ged-high-') && examYear.year === 2026;
  const subjectSections = showHighGedSubjects ? HIGH_GED_SUBJECT_SECTIONS
    : examYear.kind.startsWith('ged-middle-') ? MIDDLE_GED_SUBJECT_SECTIONS
      : examYear.kind.startsWith('ged-elem-') ? ELEM_GED_SUBJECT_SECTIONS
      : examYear.kind === 'grade1-march' ? MARCH_GRADE1_SUBJECT_SECTIONS : SUBJECT_SECTIONS;

  return (
    <>
      <Breadcrumbs
        parents={isHistExam(examYear.kind) ? [{ label: '한국사능력검정시험', href: '/history-exam/2026/' }] : []}
        current={{ label: title, href: examYearPath(examYear) }}
        indexable={areas.some(({ indexable }) => indexable)}
      />
      <h1>{title}</h1>
      {examYear.kind === 'local9' && <p className="muted">지방직 9급 공채 필기시험의 과목별 문항 목록입니다. 과목별로 공개된 문항 수를 확인할 수 있습니다.</p>}
      {examYear.kind === 'grade9' && <p className="muted">공통과목 국어·영어·한국사와 직렬별 전문과목의 문항 목록입니다. 과목별로 공개된 문항 수를 확인할 수 있습니다.</p>}
      <div className="exam-subjects">
        {subjectSections.map(({ key, label }) => {
          const sectionAreas = areas.filter(({ exam }) => exam.subject === key || exam.subject.startsWith(`${key}-`));
          const sectionPending = pendingSubjects.filter((subject) => subject === key || subject.startsWith(`${key}-`));
          if (!showHighGedSubjects && sectionAreas.length === 0 && sectionPending.length === 0) return null;

          const headingId = `subject-${key}`;
          return (
            <section key={key} className={`exam-subject-section${key === 'cs' ? ' exam-subject-section-wide' : ''}`} aria-labelledby={headingId}>
              <h2 id={headingId}>{label}</h2>
              <ul className="exam-subject-cards">
                {sectionAreas.map(({ exam, publishedCount }) => (
                  <li key={examPath(exam)}>
                    <a className="card card-link" href={examPath(exam)}>
                      <strong>{!isNineExam(exam.kind) && (key === 'korean' || key === 'math') ? areaLabel(exam) : SUBJECT_LABEL[exam.subject]} 문항</strong>
                      <div className="small muted">
                        {publishedCount === 0 && exam.paperUrl && exam.answerKeyUrl &&
                        ((exam.kind === 'ged-high-1' && exam.subject === 'korean') ||
                          (exam.subject === 'english' && (exam.kind === 'grade3-july' || exam.kind === 'june' || exam.kind === 'sept')))
                          ? `${problemRangeLabel(exam)}번 · 공식 문제지·정답표`
                          : `${problemRangeLabel(exam)}번 · ${publishedCount}/${exam.count}문항 공개`}
                      </div>
                    </a>
                  </li>
                ))}
                {sectionPending.map((subject) => (
                  <li key={subject} className="card">
                    <div>
                      <strong>{areaLabel({ kind: examYear.kind, subject })}</strong>
                      <div className="small muted">준비 중</div>
                    </div>
                  </li>
                ))}
                {showHighGedSubjects && sectionAreas.length === 0 && (
                  <li className="card">
                    <div className="small muted">준비 중</div>
                  </li>
                )}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
