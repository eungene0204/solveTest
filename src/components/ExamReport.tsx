import { EXAM_POINTS, pointsOf } from '../lib/exam-report';
import { problemNumberLabel, type Exam } from '../lib/exams';
import { urlOf, type Problem } from '../lib/problems';
import { examSource, suneungStatistics } from '../lib/statistics';
import { suneungGradeCuts } from '../lib/suneung-grade-cuts';

export const DIFFICULTY_LABELS = { basic: '기본', standard: '중간', hard: '어려움' } as const;

/** 수능 회차의 등급컷과 출제표. 배점을 옮겨 둔 회차에만 보인다. */
export default function ExamReport({ exam, path, problems }: { exam: Exam; path: string; problems: Problem[] }) {
  const points = EXAM_POINTS[path];
  if (!points) return null;
  const rows = problems.filter((p) => p.data.status === 'published').sort((a, b) => a.data.number - b.data.number);
  // 풀이가 없는 듣기 문항은 난도를 판정하지 않는다. 판정이 모두 같으면 열을 숨긴다.
  const showDifficulty = new Set(rows.filter((p) => !p.data.answerOnly).map((p) => p.data.difficulty)).size > 1;

  return (
    <>
      <GradeCuts exam={exam} />
      <section className="statistics" aria-labelledby="exam-table">
        <h2 id="exam-table">출제표</h2>
        <p className="small muted">배점은 공식 문제지 기준이며 합계 {points.total}점입니다. 출제 내용{showDifficulty && '과 난도'}는 다풀어가 분류했습니다.</p>
        <table aria-labelledby="exam-table">
          <thead>
            <tr>
              <th scope="col">번호</th>
              <th scope="col">배점</th>
              <th scope="col">출제 내용</th>
              {showDifficulty && <th scope="col">난도</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id}>
                <th scope="row"><a href={urlOf(p)}>{problemNumberLabel(exam, p.data.number)}</a></th>
                <td>{pointsOf(points, p.data.number)}</td>
                <td>{p.data.concepts.map((c) => c.label).join(', ')}</td>
                {showDifficulty && <td>{p.data.answerOnly ? '—' : DIFFICULTY_LABELS[p.data.difficulty]}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

function GradeCuts({ exam }: { exam: Exam }) {
  const index = exam.subject.startsWith('korean') ? 0 : exam.subject.startsWith('math') ? 1 : 2;
  const absolute = index === 2;
  const [area, cuts] = suneungGradeCuts(exam.year).main[index];
  // 상대평가 영역만 직전 학년도와 나란히 보인다. 영어는 절대평가라 해마다 같다.
  const previous = absolute ? undefined : suneungGradeCuts(exam.year - 1).main[index][1];

  return (
    <section className="statistics" aria-labelledby="exam-grade-cuts">
      <h2 id="exam-grade-cuts">{area} 등급컷</h2>
      <p className="small muted">
        {absolute ? '영어는 절대평가로, 원점수 기준이 정해져 있습니다.' : '선택과목을 통합한 표준점수 기준의 등급 구분 점수입니다.'}
      </p>
      <table aria-labelledby="exam-grade-cuts">
        <thead>
          <tr>
            <th scope="col">등급</th>
            <th scope="col">{exam.year}학년도</th>
            {previous && <th scope="col">{exam.year - 1}학년도</th>}
          </tr>
        </thead>
        <tbody>
          {cuts.map((cut, i) => (
            <tr key={i}>
              <th scope="row">{i + 1}등급</th>
              <td>{cut}</td>
              {previous && <td>{previous[i]}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">
        출처 · <a href={examSource(suneungStatistics[exam.year][0])}>{exam.year}학년도 수능 채점 결과</a>
      </p>
    </section>
  );
}
