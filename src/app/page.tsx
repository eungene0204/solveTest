import SearchForm from '../components/SearchForm';
import JsonLd from '../components/JsonLd';
import { examYearPath, examYears, examYearTitle } from '../lib/exams';
import { pageMeta, SITE_URL } from '../lib/meta';
import { SITE_NAME } from '../site';

export const metadata = pageMeta({ title: '수능·국가직 9급·한능검 기출문제와 해설', path: '/' });

const searchExamples = ['2027 수능 수학 22번', '제81회 한능검 12번'];

export default function Home() {
  const years = examYears();
  const examGroups = [
    {
      title: '수능',
      links: years
        .filter((exam) => ['suneung', 'june', 'sept'].includes(exam.kind))
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
    {
      title: '국가직 9급',
      links: years
        .filter((exam) => exam.kind === 'grade9')
        .map((exam) => ({ href: examYearPath(exam), label: `${exam.year}년도 공채` })),
    },
    {
      title: '한국사능력검정시험',
      links: [{ href: '/history-exam/2026/', label: '심화 회차 보기' }],
    },
  ];

  return (
    <div className="home">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: new URL('/', SITE_URL).href, inLanguage: 'ko' }} />
      <section className="home-hero" aria-labelledby="home-heading">
        <h1 id="home-heading">기출문제와 해설</h1>
        <p>
          시험별 기출문제를 풀고, 막히면 힌트부터 확인하세요.
          <br />
          회원가입 없이 모든 풀이를 볼 수 있습니다.
        </p>
        <SearchForm />
        <div className="home-examples">
          <span>검색 예시</span>
          {searchExamples.map((example) => (
            <a key={example} href={`/search/?q=${encodeURIComponent(example)}`}>{example}</a>
          ))}
        </div>
      </section>

      <nav className="home-browse" aria-labelledby="home-browse-heading">
        <h2 id="home-browse-heading">시험별 기출문제</h2>
        <div className="home-exams">
          {examGroups.map(({ title, links }) => (
            <section className="home-exam" key={title}>
              <h3>{title}</h3>
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href}>
                      {label}
                      <span aria-hidden="true">›</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </nav>
    </div>
  );
}
