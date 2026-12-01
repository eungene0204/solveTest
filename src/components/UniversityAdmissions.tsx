'use client';

import { useState } from 'react';
import type { UniversityAdmission } from '../lib/university-admissions';

const integer = new Intl.NumberFormat('ko-KR');
const ratio = new Intl.NumberFormat('ko-KR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const percentage = new Intl.NumberFormat('ko-KR', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
const normalize = (value: string) => value.normalize('NFKC').replace(/\s/g, '').toLowerCase();

export default function UniversityAdmissions({ schools }: { schools: UniversityAdmission[] }) {
  const [search, setSearch] = useState('');
  const term = normalize(search);
  const matching = schools.filter(([, name]) => normalize(name).includes(term));

  return (
    <section className="university-admissions" aria-labelledby="university-admissions">
      <h2 id="university-admissions">대학별 입학 현황</h2>
      <div className="university-search">
        <label htmlFor="university-name">대학명 검색</label>
        <input id="university-name" type="search" placeholder="예: 서울대" value={search} onChange={(event) => setSearch(event.target.value)} />
        <p role="status" className="small muted">{matching.length ? `${matching.length}개 학교·캠퍼스` : '검색 결과가 없습니다.'}</p>
      </div>
      {matching.length > 0 && (
        <table aria-labelledby="university-admissions" aria-describedby="admissions-method">
          <thead>
            <tr>
              <th scope="col">대학</th>
              <th scope="col">모집 인원<br />지원 건수</th>
              <th scope="col">입학자</th>
              <th scope="col">경쟁률</th>
              <th scope="col">남녀 비율</th>
            </tr>
          </thead>
          <tbody>
            {matching.map(([code, name, region, places, applications, men, women]) => {
              const entrants = men + women;
              return (
                <tr key={code}>
                  <th scope="row">{name}<br /><span className="small muted">{region}</span></th>
                  <td>{integer.format(places)}<br />{integer.format(applications)}</td>
                  <td>{integer.format(entrants)}</td>
                  <td>{places ? `${ratio.format(applications / places)}:1` : '—'}</td>
                  <td>{entrants ? <>남 {percentage.format(men / entrants)}<br />여 {percentage.format(women / entrants)}</> : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
