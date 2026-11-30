import { pageMeta } from '../../../lib/meta';

export const metadata = pageMeta({
  title: '2026년도 한국사능력검정시험',
  path: '/history-exam/2026/',
  noindex: true,
});

export default function Page() {
  return (
    <>
      <nav className="crumbs" aria-label="위치"><a href="/">시험 목록</a></nav>
      <h1>2026년도 한국사능력검정시험</h1>
      <p className="muted">제81회 심화는 문항별 힌트와 풀이를 볼 수 있습니다. 나머지 회차의 풀이는 준비 중이며, 공식 기출문제와 정답은 국사편찬위원회 자료실에서 확인할 수 있습니다.</p>
      <p><a href="https://www.historyexam.go.kr/pst/list.do?bbs=dat" target="_blank" rel="noopener">공식 기출문제·정답 자료실 ↗</a></p>
      <ul className="stack" style={{ listStyle: 'none', padding: 0 }}>
        <li>
          <a className="card card-link" href="/hist81/2026/">
            <strong>제81회 심화</strong>
            <div className="small muted">1~50번 · 문항별 힌트와 풀이 공개</div>
          </a>
        </li>
        {[80, 79, 78, 77].map((session) => (
          <li className="card" key={session}>
            <strong>제{session}회</strong>
            <div className="small muted">{session === 77 || session === 79 ? '심화·기본' : '심화'} · 풀이 준비 중</div>
          </li>
        ))}
      </ul>
      <p className="small"><a href="https://www.historyexam.go.kr/pageLink.do?link=examSchedule" target="_blank" rel="noopener">공식 시험 일정 ↗</a></p>
    </>
  );
}
