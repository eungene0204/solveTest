import { notFound } from 'next/navigation';
import { examPath, examYearPath, examYears, examYearTitle, firstNumber, lastNumber, AREA_LABEL } from '../../../lib/exams';
import { pageMeta } from '../../../lib/meta';
import { allProblems, inExam } from '../../../lib/problems';

type Params = { kind: string; year: string };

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
    title,
    description: `${title} 영역별 기출문항과 풀이를 찾아보세요.`,
    path: examYearPath(examYear),
    noindex: areas.every(({ publishedCount }) => publishedCount === 0),
  });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { title, areas } = load(await params);
  return (
    <>
      <nav className="crumbs" aria-label="위치">
        <a href="/">시험 목록</a>
      </nav>
      <h1>{title}</h1>
      <ul className="stack" style={{ listStyle: 'none', padding: 0 }}>
        {areas.map(({ exam, publishedCount }) => (
          <li key={examPath(exam)}>
            <a className="card card-link" href={examPath(exam)}>
              <strong>{AREA_LABEL[exam.subject]} 문항</strong>
              <div className="small muted">{firstNumber(exam)}~{lastNumber(exam)}번 · 풀이 공개 {publishedCount}/{exam.count}문항</div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
