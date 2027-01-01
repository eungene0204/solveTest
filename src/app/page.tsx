import ExamLinks from '../components/ExamLinks';
import { examDirectoryGroups, examGroupPath } from '../lib/exam-directory';
import ExamDirectory from '../components/ExamDirectory';
import SearchForm from '../components/SearchForm';
import JsonLd from '../components/JsonLd';
import { pageMeta, SITE_URL } from '../lib/meta';
import { SITE_NAME } from '../site';

export const metadata = pageMeta({ title: '수능·국가직 9급·한능검 기출문제와 해설', path: '/' });

const visibleExamLimit = 5;
const popularExamPaths = [
  '/suneung/2027/',
  '/suneung/2026/',
  '/sept/2027/',
  '/june/2027/',
  '/grade9/2026/',
  '/hist81/2026/',
  '/suneung/2025/',
  '/sept/2026/',
  '/june/2026/',
  '/ged-high-1/2026/',
];

const searchExamples = ['2027 수능 수학 22번', '제81회 한능검 12번'];

export default function Home() {
  const examGroups = examDirectoryGroups();
  const linksByPath = new Map(examGroups.flatMap(({ links }) => links.map((link) => [link.href, link])));
  const popularExams = popularExamPaths.map((path) => linksByPath.get(path)).filter((link) => link !== undefined);

  return (
    <div className="home">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: new URL('/', SITE_URL).href, inLanguage: 'ko' }} />
      <section className="home-hero" aria-labelledby="home-heading">
        <svg className="study-art" viewBox="0 0 260 220" aria-hidden="true" fill="none" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <g transform="rotate(10 130 110)">
            <rect x="55" y="22" width="146" height="176" rx="14" fill="#8ce0be" stroke="#103f39" />
            <rect x="46" y="16" width="146" height="174" rx="14" fill="white" stroke="#103f39" />
            <path d="M70 10v17m30-17v17m30-17v17m30-17v17" stroke="#103f39" strokeWidth="6" />
            {[60, 100, 140].map(y => (
              <g key={y} transform={`translate(68 ${y})`}>
                <circle r="10" stroke="#81cbb6" />
                <path d="M24 -4h70M24 6h42" stroke="#bbcfcf" strokeWidth="5" />
              </g>
            ))}
            <path d="M60 57l8 8 17-21M60 97l8 8 17-21" stroke="#008362" strokeWidth="5" />
          </g>
          <g transform="translate(223 63) rotate(39)" stroke="#103f39">
            <path d="M0 0h23v125l-11 25L0 125Z" fill="#ffcf59" />
            <path d="M0 125h23l-11 25Z" fill="#fff2d9" />
            <path d="M0 17V4Q0 -4 8 -4h7q8 0 8 8v13Z" fill="#ff967d" />
            <path d="M8 25v90" stroke="white" />
          </g>
        </svg>
        <h1 id="home-heading">어떤 문제에서 막혔나요?</h1>
        <p>
          기출문제를 검색하고 힌트부터 단계별 풀이까지 무료로 확인하세요.
        </p>
        <SearchForm />
        <div className="home-examples">
          <span>검색 예시</span>
          {searchExamples.map((example) => (
            <a key={example} href={`/search/?q=${encodeURIComponent(example)}`}>{example}</a>
          ))}
        </div>
      </section>

      <div className="home-directory-layout">
        <nav className="home-popular home-exam" aria-labelledby="home-popular-heading">
          <h2 id="home-popular-heading">인기시험 TOP 10</h2>
          <p>추천 순서</p>
          <ol>
            {popularExams.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}<span aria-hidden="true">›</span></a>
              </li>
            ))}
          </ol>
        </nav>
        <nav id="exam-menu" className="home-browse" aria-labelledby="home-browse-heading">
          <ExamDirectory titles={examGroups.map(({ title }) => title)}>
            {examGroups.map(({ slug, title, links }) => (
              <section className="home-exam" key={title}>
                <h3>{title}</h3>
                <ExamLinks links={links.slice(0, visibleExamLimit)} />
                {(links.length > visibleExamLimit || title === '국가직 9급') && (
                  <a className="home-exam-more" href={examGroupPath(slug)} aria-label={`${title} 더 보기`}>
                    더 보기<span aria-hidden="true">›</span>
                  </a>
                )}
              </section>
            ))}
          </ExamDirectory>
        </nav>
      </div>

      <section aria-labelledby="home-about-heading">
        <h2 id="home-about-heading">{SITE_NAME}는 이렇게 씁니다</h2>
        <p>답을 바로 보지 말고 힌트를 먼저 펼쳐 보세요. 그래도 막히면 첫 발상에서 문제의 어느 조건부터 써야 하는지 확인한 뒤, 단계별 풀이를 한 단계씩 따라갑니다. 각 단계에는 그렇게 하는 이유를 적었습니다.</p>
        <p>풀이를 만들고 확인하는 방식과 한계는 <a href="/about/">소개와 검수 방식</a>에 정리했습니다.</p>
      </section>
    </div>
  );
}
