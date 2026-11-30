import { examYearPath, examYears, examYearTitle } from '../lib/exams';
import { pageMeta } from '../lib/meta';
import { SITE_NAME } from '../site';

export const metadata = pageMeta({ title: SITE_NAME, path: '/' });

export default function Home() {
  return (
    <>
      <h1>막힌 기출, 첫 발상부터</h1>
      <p className="muted">시험·연도와 문항 번호로 찾으면 힌트와 검수된 풀이를 바로 볼 수 있습니다. 회원가입은 필요 없습니다.</p>

      <div className="exam-columns">
      {[
        { label: '수능', civil: false },
        { label: '국가직 9급 공채 필기시험', civil: true },
      ].map(({ label, civil }) => (
        <section key={label} aria-label={label}>
          <h2>{label}</h2>
          <ul className="stack" style={{ listStyle: 'none', padding: 0 }}>
            {examYears().filter((exam) => civil ? exam.kind === 'grade9' : ['suneung', 'june', 'sept'].includes(exam.kind)).map((exam) => (
              <li key={examYearPath(exam)}>
                <a className="card card-link" href={examYearPath(exam)} aria-label={examYearTitle(exam)} title={examYearTitle(exam)}>
                  <strong>{civil ? `${exam.year}년도 9급 공채` : examYearTitle(exam)}</strong>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
        <section aria-label="한국사능력검정시험">
          <h2>한국사능력검정시험</h2>
          <ul className="stack" style={{ listStyle: 'none', padding: 0 }}>
            <li>
              <a className="card card-link" href="/history-exam/2026/" aria-label="2026년도 한국사능력검정시험" title="2026년도 한국사능력검정시험">
                <strong>2026년도 한능검</strong>
              </a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
