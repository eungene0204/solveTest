'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import { KIND_LABEL, isCalendarYearExam, SUBJECT_LABEL, type ExamKind, type Subject } from '../../lib/exams';
import { search, type IndexEntry } from '../../lib/query';
import { track } from '../../lib/track';

export type ExamInfo = {
  year: number;
  kind: ExamKind;
  subject: Subject;
  first: number;
  last: number;
  url: string;
  paperUrl: string | null;
};

export default function SearchResults({ index, exams }: { index: IndexEntry[]; exams: ExamInfo[] }) {
  const q = useSearchParams().get('q') ?? '';
  const r = useMemo(() => (q.trim() ? search(q, index) : null), [q, index]);
  // 문항 하나를 정확히 가리키면 바로 이동한다.
  const redirect = r && r.specific && r.results.length === 1 ? r.results[0].url : null;

  useEffect(() => {
    if (!r) return;
    track('search', { results: r.results.length });
    if (redirect) location.replace(redirect);
  }, [r, redirect]);

  return (
    <>
      <div id="out" aria-live="polite">
        {r && !redirect && <Results r={r} exams={exams} />}
      </div>
    </>
  );
}

function Results({ r, exams }: { r: ReturnType<typeof search>; exams: ExamInfo[] }) {
  if (r.results.length > 0) {
    return (
      <>
        <p className="muted small">{r.results.length}개 문항</p>
        <ul className="stack" style={{ listStyle: 'none', padding: 0 }}>
          {r.results.map((e) => (
            <li className="card" key={e.id}>
              <a href={e.url}>{e.title}</a>
              <div className="small muted">{e.concepts.join(' · ')}</div>
            </li>
          ))}
        </ul>
      </>
    );
  }
  const { year, kind = 'suneung', subject, number } = r.parsed;
  if (year != null && (number != null || subject != null)) {
    const exam = exams.find((e) => e.year === year && e.kind === kind && e.subject === (subject ?? 'math'));
    const label = `${year}${isCalendarYearExam(kind) ? '년도' : '학년도'} ${KIND_LABEL[kind]} ${SUBJECT_LABEL[subject ?? 'math']}${number == null ? '' : ` ${number}번`}`;
    if (!exam) return <p>{label}는 아직 지원하지 않는 시험입니다.</p>;
    if (number != null && (number < exam.first || number > exam.last)) {
      return <p><a href={exam.url}>{SUBJECT_LABEL[exam.subject]} 문항 목록</a>에는 {exam.first}~{exam.last}번이 있습니다.</p>;
    }
    return (
      <div className="card">
        <p>
          <strong>{label}</strong> 풀이는 준비 중입니다.
        </p>
        <a href={exam.url}>과목 문항 목록</a>
        {exam.paperUrl && (
          <>
            {' · '}
            <a href={exam.paperUrl} target="_blank" rel="noopener">공식 문제지 ↗</a>
          </>
        )}
      </div>
    );
  }
  return (
    <p>
      검색 결과가 없습니다. <span className="muted">‘2027 수능 22번’처럼 학년도와 번호로 찾아보세요.</span>
    </p>
  );
}
