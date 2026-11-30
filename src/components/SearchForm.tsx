'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

/** 검색 입력(헤더에 하나만 둔다). JS 없이도 /search/?q= 로 이동한다. */
export default function SearchForm() {
  // 정적 HTML에는 빈 검색창이 들어가고, 브라우저에서 ?q= 를 읽어 채운다.
  return (
    <Suspense fallback={<Form />}>
      <WithQuery />
    </Suspense>
  );
}

function WithQuery() {
  const q = useSearchParams().get('q') ?? '';
  return <Form key={q} defaultValue={q} />;
}

function Form({ defaultValue }: { defaultValue?: string }) {
  return (
    <form className="search" action="/search/" method="get" role="search">
      <input name="q" type="search" placeholder="예: 2027 수능 22번" aria-label="문항 검색" defaultValue={defaultValue} />
      <button className="primary" type="submit">검색</button>
    </form>
  );
}
