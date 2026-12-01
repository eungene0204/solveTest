import { examYearPath, examYears, examYearTitle, isHistExam } from '../../lib/exams';
import { SITE_URL } from '../../lib/meta';
import { allProblems, PREVIEW } from '../../lib/problems';
import { SITE_DESCRIPTION, SITE_NAME } from '../../site';

export const dynamic = 'force-static';

export function GET() {
  const headers = { 'Content-Type': 'text/plain; charset=utf-8' };
  if (PREVIEW) return new Response('', { headers });

  const publishedYears = new Set(allProblems()
    .filter(({ data }) => data.status === 'published')
    .map(({ data }) => examYearPath(data.exam)));
  const link = (label: string, path: string) => `- [${label}](${new URL(path, SITE_URL).href})`;
  const text = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    '## 시험별 기출문제',
    '',
    link('다풀어 시험 목록', '/'),
    ...examYears().filter((exam) => !isHistExam(exam.kind) && publishedYears.has(examYearPath(exam)))
      .map((exam) => link(examYearTitle(exam), examYearPath(exam))),
    link('한국사능력검정시험 심화 회차 목록', '/history-exam/2026/'),
    '',
    '## 출처와 이용',
    '',
    '시험 문항과 공식 정답의 출처는 각 시험 시행기관입니다. 힌트와 단계별 풀이는 다풀어가 작성합니다. 인용할 때는 해당 문항의 주소와 시험·회차·과목·번호를 함께 표기해 주세요.',
    link('이용약관', '/terms/'),
    '',
  ].join('\n');
  return new Response(text, { headers });
}
