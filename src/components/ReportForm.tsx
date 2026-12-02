'use client';

import { useState, type FormEvent } from 'react';
import { reportTypes } from '../lib/report-types';
import { track } from '../lib/track';

interface Props {
  problemId: string;
  endpoint: string;
}

export default function ReportForm({ problemId, endpoint }: Props) {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return; // 봇
    const message = String(data.get('message') ?? '').trim();
    if (!message) {
      setStatus('설명을 입력해 주세요.');
      return;
    }

    setStatus('');
    setSending(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          problemId,
          type: data.get('type'),
          message,
          page: location.pathname,
        }),
      });
      if (res.status === 429) {
        setStatus('오늘 신고할 수 있는 횟수를 초과했습니다.');
        return;
      }
      if (res.status === 503) {
        setStatus('오류 신고 접수 설정이 아직 완료되지 않았습니다.');
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('신고가 접수됐습니다. 고맙습니다.');
      track('report_sent', { id: problemId });
    } catch {
      setStatus('전송하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setSending(false);
    }
  }

  return (
    <details className="fold report" id="report">
      <summary>오류 신고</summary>
      <div className="body">
        {endpoint ? (
          <form method="post" onSubmit={onSubmit}>
            <label>
              유형
              <select name="type" required>
                {Object.entries(reportTypes).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
            <label>
              설명 (최대 500자)
              <textarea name="message" rows={3} maxLength={500} required />
            </label>
            <label className="hp" aria-hidden="true">
              비워두세요 <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <p className="small muted">연락처는 받지 않습니다. 확인된 오류는 문항 하단 수정 기록에 반영됩니다.</p>
            <button className="primary" type="submit" disabled={sending}>
              보내기
            </button>
            <p className="small" role="status" aria-live="polite">
              {status}
            </p>
          </form>
        ) : (
          <p className="small muted">신고 접수 기능을 준비하고 있습니다.</p>
        )}
      </div>
    </details>
  );
}
