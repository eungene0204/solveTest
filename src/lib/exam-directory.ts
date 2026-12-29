import { examYearPath, examYears, examYearTitle, isGedExam, isHistExam, isSchoolSeptExam, yearLabel } from './exams';
import { titleOnlyExamGroups } from './planned-exams';

const examGroupPriority = new Map([
  ['수능', 0],
  ['평가원 모의평가', 1],
  ['전국연합학력평가', 2],
  ['검정고시', Infinity],
]);

export function examDirectoryGroups() {
  const years = examYears();
  const examGroups = [
    {
      slug: 'suneung',
      title: '수능',
      links: years
        .filter((exam) => exam.kind === 'suneung')
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
    {
      slug: 'mock',
      title: '평가원 모의평가',
      links: years
        .filter((exam) => exam.kind === 'june' || exam.kind === 'sept')
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
    {
      slug: 'school',
      title: '전국연합학력평가',
      links: years
        .filter((exam) => isSchoolSeptExam(exam.kind))
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
    {
      slug: 'essay',
      title: '대학별 논술',
      links: years
        .filter((exam) => exam.kind === 'hanyang-mock' || exam.kind === 'sookmyung-mock' || exam.kind === 'dongguk-mock' || exam.kind === 'skku-mock' || exam.kind === 'sogang-mock')
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
    {
      slug: 'grade9',
      title: '국가직 9급',
      links: years
        .filter((exam) => exam.kind === 'grade9')
        .map((exam) => ({ href: examYearPath(exam), label: `${yearLabel(exam)} 국가직 9급 공채` })),
    },
    {
      slug: 'local9',
      title: '지방직 9급',
      links: years
        .filter((exam) => exam.kind === 'local9')
        .map((exam) => ({ href: examYearPath(exam), label: `${yearLabel(exam)} 지방직 9급 공채` })),
    },
    {
      slug: 'history',
      title: '한국사능력검정시험',
      links: [
        ...years
          .filter(({ kind }) => isHistExam(kind))
          .map((exam) => ({ href: examYearPath(exam), label: `제${exam.kind.slice(4)}회 한국사능력검정시험` })),
        { href: '/history-exam/2026/', label: '전체 회차 보기' },
      ],
    },
    {
      slug: 'ged',
      title: '검정고시',
      links: years
        .filter((exam) => isGedExam(exam.kind))
        .map((exam) => ({ href: examYearPath(exam), label: examYearTitle(exam) })),
    },
  ];

  for (const { title, exams } of titleOnlyExamGroups()) {
    const existingGroup = examGroups.find((group) => group.title === title);
    if (!existingGroup) continue;
    const links = exams
      .filter(({ slug }) => slug !== '2027-sookmyung-mock-essay')
      .map(({ slug, title }) => ({ href: `/exams/${slug}/`, label: title }));
    existingGroup.links.push(...links);
  }

  examGroups.sort((a, b) => {
    const priorityA = examGroupPriority.get(a.title) ?? examGroupPriority.size;
    const priorityB = examGroupPriority.get(b.title) ?? examGroupPriority.size;
    return priorityA - priorityB || b.links.length - a.links.length;
  });

  return examGroups;
}

export const examGroupPath = (slug: string) => `/exam-groups/${slug}/`;
