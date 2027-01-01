import { EXAM_OVERVIEWS } from '../lib/editorial';
import { problemNumberLabel, type Exam } from '../lib/exams';
import { urlOf, type Problem } from '../lib/problems';
import { DIFFICULTY_LABELS } from './ExamReport';

const LEVELS = ['basic', 'standard', 'hard'] as const;

/** 회차 목록 아래의 분석. 수치는 공개 문항의 난도·개념 기록에서 센 것이다. */
export default function ExamAnalysis({ exam, path, problems }: { exam: Exam; path: string; problems: Problem[] }) {
  const solved = problems.filter((p) => p.data.status === 'published' && !p.data.answerOnly).sort((a, b) => a.data.number - b.data.number);
  if (!solved.length) return null;
  const counts = new Map<string, number>();
  for (const p of solved) for (const { label } of p.data.concepts) counts.set(label, (counts.get(label) ?? 0) + 1);
  // 한 번만 나온 개념만 있으면 순위가 의미 없어 두 번 이상만 보인다.
  const frequent = [...counts].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const hard = solved.filter((p) => p.data.difficulty === 'hard');
  return (
    <section aria-labelledby="exam-analysis">
      <h2 id="exam-analysis">{EXAM_OVERVIEWS[path] ? '총평' : '회차 분석'}</h2>
      {EXAM_OVERVIEWS[path]?.map((text) => <p key={text}>{text}</p>)}
      {/* 판정이 모두 같으면 분포가 알려 주는 것이 없다. */}
      {new Set(solved.map((p) => p.data.difficulty)).size > 1 && (
        <p>
          풀이를 공개한 {solved.length}문항의 다풀어 난도 판정:{' '}
          {LEVELS.map((key) => `${DIFFICULTY_LABELS[key]} ${solved.filter((p) => p.data.difficulty === key).length}문항`).join(', ')}.
        </p>
      )}
      {hard.length > 0 && (
        <p>
          어려움으로 판정한 문항:{' '}
          {hard.map((p, i) => (
            <span key={p.id}>
              {i > 0 && ', '}
              <a href={urlOf(p)}>{problemNumberLabel(exam, p.data.number)}번</a>
            </span>
          ))}
        </p>
      )}
      {frequent.length > 0 && <p>두 번 이상 쓰인 개념: {frequent.map(([label, n]) => `${label}(${n})`).join(', ')}</p>}
    </section>
  );
}
