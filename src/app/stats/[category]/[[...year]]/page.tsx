import { notFound } from 'next/navigation';
import UniversityAdmissions from '../../../../components/UniversityAdmissions';
import { universityAdmissions } from '../../../../lib/university-admissions';
import { grade9Statistics, historyStatistics } from '../../../../lib/other-exam-statistics';
import { pageMeta } from '../../../../lib/meta';
import { suneungGradeCuts } from '../../../../lib/suneung-grade-cuts';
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
  return { ...page, years, selectedYear, yearUnit: page.category === 'suneung' || page.category === 'mock' ? '학년도' : '년' };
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
      {category === 'other' && <OtherExamStatistics year={selectedYear} />}
      {category === 'university' && <UniversityStatistics year={selectedYear} />}
      {(category === 'suneung' || category === 'mock') && <ExamStatistics year={selectedYear} isMock={category === 'mock'} />}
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
      {!isMock && <SuneungGradeCuts year={year} />}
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

function SuneungGradeCuts({ year }: { year: number }) {
  const { main, social, science, vocational, secondLanguages } = suneungGradeCuts(year);
  const grades = main[0][1].map((_, index) => `${index + 1}등급`);
  const groups = [
    { title: '사회탐구', unit: '표준점수', subjects: social },
    { title: '과학탐구', unit: '표준점수', subjects: science },
    { title: '직업탐구', unit: '표준점수', subjects: vocational },
    { title: '제2외국어·한문', unit: '원점수', subjects: secondLanguages },
  ];

  return (
    <section aria-labelledby="suneung-grade-cuts">
      <h2 id="suneung-grade-cuts">수능 등급컷</h2>
      <p className="small muted">각 등급의 구분 점수입니다. 국어와 수학은 선택과목을 통합한 표준점수 기준입니다.</p>
      <table aria-label="국어·수학·영어·한국사 등급컷">
        <thead>
          <tr>
            <th scope="col">등급</th>
            {main.map(([subject], index) => (
              <th scope="col" key={subject}>
                {subject}<br /><span className="small">{index < 2 ? '표준점수' : '원점수'}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grades.map((grade, index) => (
            <tr key={grade}>
              <th scope="row">{grade}</th>
              {main.map(([subject, cuts]) => <td key={subject}>{cuts[index]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {groups.map(({ title, unit, subjects }) => (
        <details className="statistics-cuts" key={title}>
          <summary>{title} 등급컷 <span className="small muted">({unit})</span></summary>
          <div className="statistics-cuts-scroll" role="region" aria-label={`${title} 등급컷 표`} tabIndex={0}>
            <table aria-label={`${title} 등급컷 (${unit})`}>
              <thead>
                <tr>
                  <th scope="col">과목</th>
                  {grades.map((grade) => <th scope="col" key={grade}>{grade}</th>)}
                </tr>
              </thead>
              <tbody>
                {subjects.map(([subject, cuts]) => (
                  <tr key={subject}>
                    <th scope="row">{subject}</th>
                    {grades.map((grade, index) => <td key={grade}>{cuts[index] === '-' ? '—' : cuts[index]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ))}
      <p className="small muted">출처 · <a href={examSource(suneungStatistics[year][0])}>한국교육과정평가원 수능 채점 결과</a></p>
    </section>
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

const twoDecimals = new Intl.NumberFormat('ko-KR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function OtherExamStatistics({ year }: { year: number }) {
  const grade9 = grade9Statistics[year];
  const history = historyStatistics[year];
  const grade9Source = (id: number) =>
    `https://www.mpm.go.kr/mpm/comm/newsPress/newsPressRelease/?boardId=bbs_0000000000000029&cntId=${id}&mode=view`;
  const historySource = (id: string) =>
    `https://www.history.go.kr/board/boardDetail.do?itemId=${id}&menuId=000000000944`;

  return (
    <>
      {grade9 && (
        <section aria-labelledby="grade9-statistics">
          <h2 id="grade9-statistics">{year}년 국가직 9급 공채</h2>
          <table aria-labelledby="grade9-statistics">
            <tbody>
              <tr><th scope="row">지원자</th><td>{integer.format(grade9.applicants)}명</td></tr>
              <tr><th scope="row">선발 예정 인원</th><td>{integer.format(grade9.planned)}명</td></tr>
              <tr><th scope="row">원서접수 경쟁률</th><td>{decimal.format(grade9.applicants / grade9.planned)} 대 1</td></tr>
              <tr><th scope="row">필기 합격자</th><td>{integer.format(grade9.written)}명</td></tr>
              <tr><th scope="row">최종 합격자</th><td>{integer.format(grade9.final)}명</td></tr>
            </tbody>
          </table>
          <p className="small muted">
            출처 · 인사혁신처
            {grade9.sources.map((id, index) => (
              <span key={id}> · <a href={grade9Source(id)}>{['원서접수', '필기 합격', '최종 합격'][index]}</a></span>
            ))}
          </p>
        </section>
      )}
      {history && (
        <section aria-labelledby="history-statistics">
          <h2 id="history-statistics">{year}년 한국사능력검정시험</h2>
          <table aria-labelledby="history-statistics" aria-describedby="history-statistics-method">
            <thead>
              <tr>
                <th scope="col">회차</th>
                <th scope="col">시험 종류</th>
                <th scope="col">응시자</th>
                <th scope="col">인증 인원</th>
                <th scope="col">인증률</th>
              </tr>
            </thead>
            <tbody>
              {history.map(([session, level, attendees, certified, article]) => (
                <tr key={session}>
                  <th scope="row"><a href={historySource(article)} aria-label={`제${session}회 공식 채점 결과`}>제{session}회</a></th>
                  <td>{level}</td>
                  <td>{integer.format(attendees)}</td>
                  <td>{integer.format(certified)}</td>
                  <td>{twoDecimals.format(certified / attendees * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p id="history-statistics-method" className="small muted">
            인증률은 인증 인원을 응시자로 나눈 값입니다. 심화와 기본을 함께 시행한 회차는 전체 합계를 사용했습니다.
            회차를 누르면 국사편찬위원회 발표를 확인할 수 있습니다.
            {year === 2025 && ' 제76회 인증 인원은 보도자료의 채점 결과표 기준입니다.'}
          </p>
        </section>
      )}
    </>
  );
}
