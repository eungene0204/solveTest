import { notFound } from 'next/navigation';
import { AREA_LABEL, EXAMS, examPath, examYearPath, examYearTitle, firstNumber, lastNumber } from '../../../../../lib/exams';
import { pageMeta } from '../../../../../lib/meta';
import { allProblems, inExam, isListed, urlOf } from '../../../../../lib/problems';

export type ExamParams = { kind: string; year: string; subject: string };

export function examStaticParams(): ExamParams[] {
  return EXAMS.map((exam) => ({ kind: exam.kind, year: String(exam.year), subject: exam.subject }));
}

function load(params: ExamParams) {
  const exam = EXAMS.find((e) => e.kind === params.kind && String(e.year) === params.year && e.subject === params.subject);
  if (!exam) notFound();
  const listed = inExam(allProblems().filter(isListed), exam);
  const publishedCount = listed.filter((p) => p.data.status === 'published').length;
  return { exam, listed, publishedCount };
}

export function examMetadata(params: ExamParams) {
  const { exam, publishedCount } = load(params);
  return pageMeta({
    title: `${examYearTitle(exam)} ${AREA_LABEL[exam.subject]} 풀이`,
    description: `${examYearTitle(exam)} ${AREA_LABEL[exam.subject]} ${firstNumber(exam)}~${lastNumber(exam)}번 힌트와 단계별 풀이`,
    path: examPath(exam),
    noindex: publishedCount === 0,
  });
}

export default function ExamView({ params }: { params: ExamParams }) {
  const { exam, listed, publishedCount } = load(params);
  const byNumber = new Map(listed.map((p) => [p.data.number, p]));
  return (
    <>
      <nav className="crumbs" aria-label="위치">
        <a href="/">시험 목록</a> › <a href={examYearPath(exam)}>{examYearTitle(exam)}</a>
      </nav>
      <h1>{examYearTitle(exam)} {AREA_LABEL[exam.subject]}</h1>
      <p className="muted small">
        풀이 공개 {publishedCount}/{exam.count}문항
        {exam.paperUrl && (
          <>
            {' · '}
            <a href={exam.paperUrl} target="_blank" rel="noopener">
              공식 문제지 ↗
            </a>
          </>
        )}
        {exam.answerKeyUrl && (
          <>
            {' · '}
            <a href={exam.answerKeyUrl} target="_blank" rel="noopener">
              공식 정답표 ↗
            </a>
          </>
        )}
      </p>
      <ul className="grid">
        {Array.from({ length: exam.count }, (_, i) => firstNumber(exam) + i).map((n) => {
          const p = byNumber.get(n);
          const isDraft = p?.data.status === 'draft';
          return (
            <li key={n}>
              {p ? (
                <a
                  href={urlOf(p)}
                  className={isDraft ? 'draft' : p.data.answerOnly ? 'listening' : undefined}
                  title={p.data.concepts.map((c) => c.label).join(', ')}
                >
                  {n}
                  {p.data.answerOnly && <span className="number-status">듣기</span>}
                  {isDraft && <span className="number-status">초안</span>}
                </a>
              ) : (
                <span>{n}<span className="number-status">준비 중</span></span>
              )}
            </li>
          );
        })}
      </ul>
      {listed.some((p) => p.data.answerOnly) && (
        <p className="small muted">듣기 문항은 대본이 공개되지 않아 문제와 정답만 제공합니다.</p>
      )}
    </>
  );
}
