import Breadcrumbs from '../../../components/Breadcrumbs';
import { pageMeta } from '../../../lib/meta';
import { examYearPath, examYears, isHistExam } from '../../../lib/exams';
import { allProblems, inExam } from '../../../lib/problems';

const path = '/history-exam/2026/';
export const metadata = pageMeta({
  title: '한국사능력검정시험 심화 기출문제와 해설',
  description: '한국사능력검정시험(한능검) 심화 기출문제를 회차별로 찾고, 공개된 문항의 힌트와 풀이를 확인하세요. 국사편찬위원회 공식 자료실도 볼 수 있습니다.',
  path,
});

export default function Page() {
  const published = allProblems().filter((problem) => problem.data.status === 'published');
  const sessions = examYears().filter(({ kind }) => isHistExam(kind));

  return (
    <>
      <Breadcrumbs current={{ label: '한국사능력검정시험', href: path }} />
      <h1>한국사능력검정시험 심화 기출문제와 해설</h1>
      <p className="muted">한국사능력검정시험(한능검) 심화 회차를 선택하면 1~50번 문항 목록과 공개된 풀이를 볼 수 있습니다. 공식 기출문제와 정답은 국사편찬위원회 자료실에서 확인할 수 있습니다.</p>
      <p><a href="https://www.historyexam.go.kr/pst/list.do?bbs=dat" target="_blank" rel="noopener">공식 기출문제·정답 자료실 ↗</a></p>
      <h2>심화 회차별 기출문제</h2>
      <ul className="exam-subject-cards">
        {sessions.map((session) => {
          const publishedCount = session.exams.reduce((count, exam) => count + inExam(published, exam).length, 0);
          const total = session.exams.reduce((count, exam) => count + exam.count, 0);
          return (
            <li key={session.kind}>
              <a className="card card-link" href={examYearPath(session)}>
                <strong>제{session.kind.slice(4)}회 심화</strong>
                <div className="small muted">{session.year}년 · {publishedCount}/{total}문항 공개</div>
              </a>
            </li>
          );
        })}
      </ul>
      <h2>기본 회차</h2>
      <ul className="exam-subject-cards">
        {[79, 77].map((session) => (
          <li className="card" key={`basic-${session}`}>
            <strong>제{session}회 기본</strong>
            <div className="small muted">풀이 준비 중</div>
          </li>
        ))}
      </ul>
      <p className="small"><a href="https://www.historyexam.go.kr/pageLink.do?link=examSchedule" target="_blank" rel="noopener">공식 시험 일정 ↗</a></p>
    </>
  );
}
