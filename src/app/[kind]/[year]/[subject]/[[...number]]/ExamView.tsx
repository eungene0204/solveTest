import { notFound } from 'next/navigation';
import Breadcrumbs from '../../../../../components/Breadcrumbs';
import ExamAnalysis from '../../../../../components/ExamAnalysis';
import ExamReport from '../../../../../components/ExamReport';
import { isIndexable } from '../../../../../lib/indexing';
import { areaLabel, EXAMS, examPath, examYearPath, examYearTitle, firstNumber, isSchoolSeptExam, lastNumber, problemNumberLabel, problemRangeLabel } from '../../../../../lib/exams';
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
  const { exam, listed, publishedCount } = load(params);
  return pageMeta({
    title: `${examYearTitle(exam)} ${areaLabel(exam)} 기출문제와 해설`,
    description: `${examYearTitle(exam)} ${areaLabel(exam)} ${problemRangeLabel(exam)}번 문항 목록입니다. 공개된 문항의 해설과 정답을 확인할 수 있습니다.`,
    path: examPath(exam),
    noindex: !listed.some(isIndexable),
  });
}

export default function ExamView({ params }: { params: ExamParams }) {
  const { exam, listed, publishedCount } = load(params);
  const byNumber = new Map(listed.map((p) => [p.data.number, p]));
  return (
    <>
      <Breadcrumbs
        parents={[{ label: examYearTitle(exam), href: examYearPath(exam) }]}
        current={{ label: areaLabel(exam), href: examPath(exam) }}
        indexable={listed.some(isIndexable)}
      />
      <h1>{examYearTitle(exam)} {areaLabel(exam)}</h1>
      <p className="muted small">
        {publishedCount}/{exam.count}문항 공개
        {exam.paperUrl && (
          <>
            {' · '}
            <a href={exam.paperUrl} target="_blank" rel="noopener">
              {exam.kind === 'sogang-mock' ? '공식 문제지·예시답안 자료집' : '공식 문제지'} ↗
            </a>
          </>
        )}
        {exam.answerKeyUrl && (
          <>
            {' · '}
            <a href={exam.answerKeyUrl} target="_blank" rel="noopener">
              {exam.kind === 'sookmyung-mock' ? '공식 문항카드·예시 답안' : exam.kind === 'skku-mock' ? '공식 해설지' : '공식 정답표'} ↗
            </a>
          </>
        )}
      </p>
      {exam.kind === 'hanyang-mock' && (
        <p className="muted small">출처: 한양대학교 2027학년도 수시 모의논술 문제지·예시답안. 1~6번은 자연계열, 7~9번은 상경계열의 수학 물음이다.</p>
      )}
      {exam.kind === 'dongguk-mock' && (
        <p className="muted small">출처: 동국대학교 2026년도(2027학년도 대비) 온라인 모의논술 자연계열 문제지·문항카드. 1번은 문제 1, 2~4번은 문제 2의 (1)~(3), 5~7번은 문제 3의 (1)~(3)이다.</p>
      )}
      {isSchoolSeptExam(exam.kind) && (
        <p className="muted small">
          {`출처: ${(exam.kind === 'grade1-june' || exam.kind === 'grade2-june') ? '부산광역시교육청' : exam.kind === 'grade3-may' ? '경기도교육청' : (exam.kind === 'grade3-oct' || exam.kind === 'grade3-march' || exam.kind === 'grade1-march') ? '서울특별시교육청' : '인천광역시교육청'} · EBSi ${examYearTitle(exam)} ${areaLabel(exam)}`}
        </p>
      )}
      {exam.solutionOnly && <p>공식 문제지에서 문항을 확인한 뒤 번호를 누르면 다풀어의 힌트와 풀이를 볼 수 있습니다.</p>}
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
                >
                  {problemNumberLabel(exam, n)}
                  {p.data.answerOnly && <span className="number-status">듣기</span>}
                  {isDraft && <span className="number-status">초안</span>}
                </a>
              ) : (
                <span>{problemNumberLabel(exam, n)}<span className="number-status">준비 중</span></span>
              )}
            </li>
          );
        })}
      </ul>
      {listed.some((p) => p.data.answerOnly) && (
        <p className="small muted">듣기 문항은 대본이 공개되지 않아 문제와 정답만 제공합니다.</p>
      )}
      <ExamAnalysis exam={exam} path={examPath(exam)} problems={listed} />
      <ExamReport exam={exam} path={examPath(exam)} problems={listed} />
    </>
  );
}
