import SearchForm from '../components/SearchForm';
import JsonLd from '../components/JsonLd';
import { examYearPath, examYears, examYearTitle, isGedExam, isHistExam, yearLabel } from '../lib/exams';
import { pageMeta, SITE_URL } from '../lib/meta';
import { titleOnlyExamGroups } from '../lib/planned-exams';
import { SITE_NAME } from '../site';

export const metadata = pageMeta({ title: '수능·국가직 9급·한능검 기출문제와 해설', path: '/' });

const visibleExamLimit = 5;
const examGroupPriority = new Map([
  ['수능', 0],
  ['평가원 모의평가', 1],
  ['전국연합학력평가', 2],
]);

function ExamLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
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
  );
}

const searchExamples = ['2027 수능 수학 22번', '제81회 한능검 12번'];

export default function Home() {
  const years = examYears();
  const examGroups = [
    {
      title: '수능',
      links: years
        .filter((exam) => exam.kind === 'suneung')
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
    {
      title: '평가원 모의평가',
      links: years
        .filter((exam) => exam.kind === 'june' || exam.kind === 'sept')
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
    {
      title: '전국연합학력평가',
      links: years
        .filter((exam) => exam.kind === 'grade1-sept' || exam.kind === 'grade2-sept' || exam.kind === 'grade2-june' || exam.kind === 'grade3-july')
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
    {
      title: '대학별 논술',
      links: years
        .filter((exam) => exam.kind === 'hanyang-mock' || exam.kind === 'sookmyung-mock' || exam.kind === 'dongguk-mock' || exam.kind === 'skku-mock' || exam.kind === 'sogang-mock')
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
    {
      title: '국가직 9급',
      links: years
        .filter((exam) => exam.kind === 'grade9')
        .map((exam) => ({ href: examYearPath(exam), label: `${yearLabel(exam)} 국가직 9급 공채` })),
    },
    {
      title: '한국사능력검정시험',
      links: [
        ...years
          .filter(({ kind }) => isHistExam(kind))
          .map((exam) => ({ href: examYearPath(exam), label: `제${exam.kind.slice(4)}회 한국사능력검정시험` })),
        { href: '/history-exam/2026/', label: '전체 회차 보기' },
      ],
    },
    {
      title: '그 밖의 시험',
      links: years
        .filter((exam) => isGedExam(exam.kind))
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
  ];

  for (const { title, exams } of titleOnlyExamGroups()) {
    const links = exams
      .filter(({ slug }) => slug !== '2027-sookmyung-mock-essay')
      .map(({ slug, title }) => ({ href: `/exams/${slug}/`, label: title }));
    const existingGroup = examGroups.find((group) => group.title === title);
    if (existingGroup) existingGroup.links.push(...links);
    else examGroups.push({ title, links });
  }

  examGroups.sort((a, b) => {
    const priorityA = examGroupPriority.get(a.title) ?? examGroupPriority.size;
    const priorityB = examGroupPriority.get(b.title) ?? examGroupPriority.size;
    return priorityA - priorityB || b.links.length - a.links.length;
  });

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

      <nav id="exam-menu" className="home-browse" aria-labelledby="home-browse-heading">
        <h2 id="home-browse-heading">시험별 기출문제</h2>
        <div className="home-exams">
          {examGroups.map(({ title, links }) => (
            <section className="home-exam" key={title}>
              <h3>{title}</h3>
              <ExamLinks links={links.slice(0, visibleExamLimit)} />
              {(links.length > visibleExamLimit || title === '국가직 9급') && (
                <details className="home-exam-more">
                  <summary>
                    <span className="home-exam-expand">더 보기</span>
                    <span className="home-exam-collapse">접기</span>
                  </summary>
                  {links.length > visibleExamLimit ? (
                    <ExamLinks links={links.slice(visibleExamLimit)} />
                  ) : (
                    <p className="home-exam-empty">추가 회차가 없습니다.</p>
                  )}
                </details>
              )}
            </section>
          ))}
        </div>
      </nav>
    </div>
  );
}
