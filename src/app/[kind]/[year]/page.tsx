import { notFound } from 'next/navigation';
import Breadcrumbs from '../../../components/Breadcrumbs';
import { examPath, examYearPath, examYears, examYearTitle, firstNumber, lastNumber, problemNumberLabel, areaLabel, isHistExam, SUBJECT_LABEL, SUBJECTS } from '../../../lib/exams';
import { pageMeta } from '../../../lib/meta';
import { allProblems, inExam } from '../../../lib/problems';

type Params = { kind: string; year: string };

const SUBJECT_SECTIONS = [
  { key: 'korean', label: '국어' },
  { key: 'math', label: '수학' },
  { key: 'english', label: '영어' },
  { key: 'history', label: '한국사' },
  { key: 'soc', label: '사회탐구' },
  { key: 'sci', label: '과학탐구' },
  { key: 'voc', label: '직업탐구' },
  { key: 'l2', label: '제2외국어·한문' },
  { key: 'cs', label: '전문과목' },
];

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
  }));
  return { examYear, title: examYearTitle(examYear), areas };
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { examYear, title, areas } = load(await params);
  return pageMeta({
    title: `${title} 기출문제`,
    description: `${title} 영역별 기출문항과 풀이를 찾아보세요.`,
    path: examYearPath(examYear),
    noindex: areas.every(({ publishedCount }) => publishedCount === 0),
  });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { examYear, title, areas } = load(await params);
  areas.sort((a, b) => SUBJECTS.indexOf(a.exam.subject) - SUBJECTS.indexOf(b.exam.subject));
  const pendingSubjects = examYear.kind === 'sept' && examYear.year === 2025
    ? SUBJECTS.filter((subject) => !subject.startsWith('cs-') && !areas.some(({ exam }) => exam.subject === subject))
    : [];

  return (
    <>
      <Breadcrumbs
        parents={isHistExam(examYear.kind) ? [{ label: '한국사능력검정시험', href: '/history-exam/2026/' }] : []}
        current={{ label: title, href: examYearPath(examYear) }}
        indexable={areas.some(({ publishedCount }) => publishedCount > 0)}
      />
      <h1>{title}</h1>
      {examYear.kind === 'grade9' && <p className="muted">공통과목 국어·영어·한국사와 직렬별 전문과목의 문항 목록입니다. 과목별로 공개된 문항 수를 확인할 수 있습니다.</p>}
      <div className="exam-subjects">
        {SUBJECT_SECTIONS.map(({ key, label }) => {
          const sectionAreas = areas.filter(({ exam }) => exam.subject === key || exam.subject.startsWith(`${key}-`));
          const sectionPending = pendingSubjects.filter((subject) => subject === key || subject.startsWith(`${key}-`));
          if (sectionAreas.length === 0 && sectionPending.length === 0) return null;

          const headingId = `subject-${key}`;
          return (
            <section key={key} className={`exam-subject-section${key === 'cs' ? ' exam-subject-section-wide' : ''}`} aria-labelledby={headingId}>
              <h2 id={headingId}>{label}</h2>
              <ul className="exam-subject-cards">
                {sectionAreas.map(({ exam, publishedCount }) => (
                  <li key={examPath(exam)}>
                    <a className="card card-link" href={examPath(exam)}>
                      <strong>{exam.kind !== 'grade9' && (key === 'korean' || key === 'math') ? areaLabel(exam) : SUBJECT_LABEL[exam.subject]} 문항</strong>
                      <div className="small muted">{problemNumberLabel(exam.kind, firstNumber(exam))}~{problemNumberLabel(exam.kind, lastNumber(exam))}번 · {publishedCount}/{exam.count}문항 공개</div>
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
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
