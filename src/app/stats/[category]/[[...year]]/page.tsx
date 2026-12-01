import { notFound } from 'next/navigation';
import UniversityAdmissions from '../../../../components/UniversityAdmissions';
import { universityAdmissions } from '../../../../lib/university-admissions';
import { pageMeta } from '../../../../lib/meta';
import {
  examSource,
  mockStatistics,
  suneungStatistics,
  statisticsPages,
  statisticsPath,
  statisticsRoutes,
  statisticsYears,
  universityStatistics,
  universityStatisticsSource,
  type ExamCounts,
  type RegionAdmissions,
} from '../../../../lib/statistics';

type Props = { params: Promise<{ category: string; year?: string[] }> };

const integer = new Intl.NumberFormat('ko-KR');
const decimal = new Intl.NumberFormat('ko-KR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const percent = (count: number, total: number) => `${decimal.format(count / total * 100)}%`;

export const dynamicParams = false;

export function generateStaticParams() {
  return statisticsRoutes().map(({ category, year }) => ({ category, year: year === undefined ? [] : [String(year)] }));
}

async function getPage(params: Props['params']) {
  const { category, year: segments = [] } = await params;
  const page = statisticsPages.find((entry) => entry.category === category);
  if (!page || segments.length > 1) notFound();

  const years = statisticsYears[page.category];
  const selectedYear = segments.length ? years.slice(1).find((year) => String(year) === segments[0]) : years[0];
  if (selectedYear === undefined) notFound();
  return { ...page, years, selectedYear, yearUnit: page.category === 'university' ? '년' : '학년도' };
}

export async function generateMetadata({ params }: Props) {
  const { category, title, description, years, selectedYear, yearUnit } = await getPage(params);
  return pageMeta({
    title: `${selectedYear}${yearUnit} ${title}`,
    description,
    path: statisticsPath(category, selectedYear === years[0] ? undefined : selectedYear),
  });
}

export default async function StatisticsPage({ params }: Props) {
  const { category, title, years, selectedYear, yearUnit } = await getPage(params);
  return (
    <article className="statistics">
      <h1>{title}</h1>
      <nav className="statistics-years" aria-label={`${yearUnit === '년' ? '연도' : '학년도'} 선택`}>
        {years.map((year, index) => (
          <a key={year} href={statisticsPath(category, index === 0 ? undefined : year)} aria-current={year === selectedYear ? 'page' : undefined}>
            {year}{yearUnit}
          </a>
        ))}
      </nav>
      {category === 'university' ? <UniversityStatistics year={selectedYear} /> : <ExamStatistics year={selectedYear} isMock={category === 'mock'} />}
    </article>
  );
}

function ExamStatistics({ year, isMock }: { year: number; isMock: boolean }) {
  const counts: ExamCounts[] = isMock ? mockStatistics[year] : [suneungStatistics[year]];
  const labels = isMock ? ['6월 모의평가', '9월 모의평가'] : ['수능'];
  const exams = counts.map(([board, total, ...areas], index) => ({ board, total, areas, label: labels[index] }));
  const metrics = ['국어', '수학', '영어', '확률과 통계', '미적분', '기하'];

  return (
    <>
      <p className="muted">{year}학년도 {isMock ? '평가원 모의평가' : '대학수학능력시험'} · {year - 1}년 시행</p>
      <dl className="statistics-summary">
        {exams.map(({ label, total }) => (
          <div className="card" key={label}>
            <dt>{isMock ? label : '전체 응시자'}</dt>
            <dd>{integer.format(total)}명</dd>
          </div>
        ))}
      </dl>
      <table>
        <caption>영역 및 수학 선택과목별 응시자</caption>
        <thead>
          <tr>
            <th scope="col">영역·과목</th>
            {exams.map(({ label }) => <th scope="col" key={label}>{isMock ? label : '응시자 수'}</th>)}
          </tr>
        </thead>
        <tbody>
          {metrics.map((label, index) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {exams.map((exam) => <td key={exam.label}>{integer.format(exam.areas[index])}명</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">
        출처 · 한국교육과정평가원
        {exams.map(({ board, label }) => (
          <span key={board}> · <a href={examSource(board)}>{label} 채점 결과</a></span>
        ))}
      </p>
    </>
  );
}

function UniversityStatistics({ year }: { year: number }) {
  const regions = universityStatistics[year];
  const [, places, applications, men, women] = regions.reduce<RegionAdmissions>(
    ([region, places, applications, men, women], [, localPlaces, localApplications, localMen, localWomen]) =>
      [region, places + localPlaces, applications + localApplications, men + localMen, women + localWomen],
    ['전국', 0, 0, 0, 0],
  );
  const entrants = men + women;

  return (
    <>
      <p className="muted">{year}년 대학교 신입생 공시 · 정원 내·외 합산</p>
      <dl className="statistics-summary">
        <div className="card">
          <dt>전국 입학자</dt>
          <dd>{integer.format(entrants)}명</dd>
        </div>
        <div className="card">
          <dt>전국 경쟁률</dt>
          <dd>{decimal.format(applications / places)} 대 1</dd>
        </div>
        <div className="card">
          <dt>신입생 남녀 비율</dt>
          <dd>남 {percent(men, entrants)}<br />여 {percent(women, entrants)}</dd>
        </div>
      </dl>
      <p className="small"><a href="#university-admissions">대학별 입학 현황 보기</a></p>
      <table aria-describedby="admissions-method">
        <caption>대학 소재지별 입학 현황</caption>
        <thead>
          <tr>
            <th scope="col">지역</th>
            <th scope="col">지원 건수</th>
            <th scope="col">입학자</th>
            <th scope="col">경쟁률</th>
            <th scope="col">여성 비율</th>
          </tr>
        </thead>
        <tbody>
          {regions.map(([region, places, applications, men, women]) => (
            <tr key={region}>
              <th scope="row">{region}</th>
              <td>{integer.format(applications)}</td>
              <td>{integer.format(men + women)}</td>
              <td>{decimal.format(applications / places)}:1</td>
              <td>{percent(women, men + women)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <UniversityAdmissions key={year} schools={universityAdmissions[year]} />
      <p id="admissions-method" className="small muted">
        경쟁률은 지원 건수를 모집 인원으로 나눈 값입니다. 여성 비율은 입학자 중 여성의 비율입니다.
        {regions.some(([region]) => region === '광주·전남') && ' 이 연도 공시는 광주와 전남을 한 지역으로 집계합니다.'}
        합격률을 계산하는 데 필요한 최초·충원 합격자 수는 이 자료에서 제공하지 않습니다.
      </p>
      <p className="small muted">출처 · <a href={universityStatisticsSource}>교육부 대학알리미, 학과별 신입생 충원 현황</a></p>
    </>
  );
}
