'use client';

import { Children, useState, type ReactNode } from 'react';

export default function ExamDirectory({ titles, children }: { titles: string[]; children: ReactNode }) {
  const [query, setQuery] = useState('');
  const normalize = (text: string) => text.replace(/\s/g, '').toLowerCase();
  const term = normalize(query);
  const matches = Children.toArray(children).filter((_, i) => normalize(titles[i]).includes(term));

  return (
    <>
      <div className="directory-tools">
        <h2 id="home-browse-heading">시험별 기출문제</h2>
        <input type="search" aria-label="시험명으로 목록 좁히기" placeholder="시험명 필터 · 예: 수능"
          value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div role="status">
        {term && (matches.length ? `시험 ${matches.length}개` : '일치하는 시험이 없어요. 시험명을 짧게 입력해 보세요.')}
      </div>
      <div className="home-exams">{matches}</div>
    </>
  );
}
