'use client';

import { useState, type FormEvent } from 'react';
import { reportTypes } from '../../lib/report-types';

interface Report {
  id: number;
  problem_id: string;
  page: string;
  type: keyof typeof reportTypes;
  message: string;
  created_at: string;
}

interface ReportPage {
  reports: Report[];
  next: number | null;
}

const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Seoul',
});

export default function Reports() {
  const [token, setToken] = useState('');
  const [result, setResult] = useState<ReportPage | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function load(key: string, before?: number) {
    setBusy(true);
    setError('');
    try {
      const response = await fetch(before ? `/api/reports?before=${before}` : '/api/reports', {
        headers: { Authorization: `Bearer ${key}` },
        cache: 'no-store',
      });
      if (response.status === 401) {
        setToken('');
        setResult(null);
        setError('운영자 토큰을 확인해 주세요.');
        return;
      }
      if (!response.ok) throw new Error();
      const page: ReportPage = await response.json();
      setToken(key);
      setResult(previous => ({
        reports: before && previous ? [...previous.reports, ...page.reports] : page.reports,
        next: page.next,
      }));
    } catch {
      setError('신고 목록을 불러오지 못했습니다. 다시 시도해 주세요.');
    } finally {
      setBusy(false);
    }
  }

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const key = String(new FormData(event.currentTarget).get('token') ?? '').trim();
    if (key) void load(key);
  }

  function signOut() {
    setToken('');
    setResult(null);
    setError('');
  }

  return (
    <>
      {result ? (
        <>
          <button type="button" disabled={busy} onClick={signOut}>잠그기</button>
          {result.reports.length ? (
            <ul className="board-list">
              {result.reports.map(report => (
                <li key={report.id} className="board-reply">
                  <a href={report.page}>{report.problem_id}</a>
                  <div className="small muted">
                    {reportTypes[report.type]} · <time dateTime={report.created_at}>{dateFormat.format(new Date(report.created_at))}</time>
                  </div>
                  <p className="board-text">{report.message}</p>
                </li>
              ))}
            </ul>
          ) : <p className="board-empty">접수된 신고가 없습니다.</p>}
          {result.next !== null && (
            <button type="button" disabled={busy} onClick={() => void load(token, result.next ?? undefined)}>
              이전 신고 더 보기
            </button>
          )}
        </>
      ) : (
        <form className="board-form" method="post" onSubmit={signIn}>
          <label>
            운영자 토큰
            <input type="password" name="token" required autoComplete="off" />
          </label>
          <button className="primary" type="submit" disabled={busy}>신고 목록 열기</button>
        </form>
      )}
      {busy && <p role="status">신고 목록을 불러오는 중입니다.</p>}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
