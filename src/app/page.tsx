import { examYearPath, examYears, examYearTitle } from '../lib/exams';
import { pageMeta } from '../lib/meta';
import { SITE_NAME } from '../site';

export const metadata = pageMeta({ title: SITE_NAME, path: '/' });

export default function Home() {
  return (
    <>
      <h1>막힌 기출, 첫 발상부터</h1>
      <p className="muted">학년도와 문항 번호로 찾으면 힌트와 검수된 풀이를 바로 볼 수 있습니다. 회원가입은 필요 없습니다.</p>

      <h2>시험 목록</h2>
      <ul className="stack" style={{ listStyle: 'none', padding: 0 }}>
        {examYears().map((exam) => (
          <li key={examYearPath(exam)}>
            <a className="card card-link" href={examYearPath(exam)}>
              <strong>{examYearTitle(exam)}</strong>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
