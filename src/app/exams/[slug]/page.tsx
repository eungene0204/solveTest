import { notFound } from 'next/navigation';
import ExamView from '../../[kind]/[year]/[subject]/[[...number]]/ExamView';
import ExamYear from '../../[kind]/[year]/page';
import { pageMeta } from '../../../lib/meta';
import { titleOnlyExamGroups } from '../../../lib/planned-exams';

const exams = titleOnlyExamGroups().flatMap(({ exams }) => exams);
const skkuSlug = '2027-skku-mock-essay';
const juneSlug = '2027-june';
const septSlug = '2027-sept';

export function generateStaticParams() {
  return [...exams.map(({ slug }) => ({ slug })), { slug: skkuSlug }, { slug: juneSlug }, { slug: septSlug }];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === skkuSlug) {
    return pageMeta({ title: '2027학년도 성균관대 모의논술 수리형', path: '/skku-mock/2027/math/', noindex: true });
  }
  if (slug === juneSlug) {
    return pageMeta({ title: '2027학년도 6월 모의평가 수학 공통', path: '/june/2027/math/', noindex: true });
  }
  if (slug === septSlug) {
    return pageMeta({ title: '2027학년도 9월 모의평가 수학 공통', path: '/sept/2027/math/', noindex: true });
  }
  const exam = exams.find((entry) => entry.slug === slug);
  if (!exam) notFound();
  return pageMeta({ title: exam.title, path: `/exams/${slug}/`, noindex: true });
}

export default async function ExamIntro({ params }: Props) {
  const { slug } = await params;
  if (slug === skkuSlug) {
    return <ExamView params={{ kind: 'skku-mock', year: '2027', subject: 'math' }} />;
  }
  if (slug === juneSlug) {
    return <ExamView params={{ kind: 'june', year: '2027', subject: 'math' }} />;
  }
  if (slug === septSlug) {
    return <ExamView params={{ kind: 'sept', year: '2027', subject: 'math' }} />;
  }
  const exam = exams.find((entry) => entry.slug === slug);
  if (!exam) notFound();
  if (slug === '2027-sookmyung-mock-essay') {
    return <ExamYear params={Promise.resolve({ kind: 'sookmyung-mock', year: '2027' })} />;
  }
  if (slug === '2027-hanyang-mock-essay') {
    return <ExamView params={{ kind: 'hanyang-mock', year: '2027', subject: 'math' }} />;
  }
  if (slug === '2027-dongguk-mock-essay') {
    return <ExamView params={{ kind: 'dongguk-mock', year: '2027', subject: 'math' }} />;
  }
  if (slug === '2026-06-grade2') {
    return <ExamView params={{ kind: 'grade2-june', year: '2026', subject: 'math' }} />;
  }
  if (slug === '2026-07-grade3') {
    return <ExamView params={{ kind: 'grade3-july', year: '2026', subject: 'math' }} />;
  }
  if (slug === '2026-09-grade1') {
    return <ExamView params={{ kind: 'grade1-sept', year: '2026', subject: 'math' }} />;
  }
  if (slug === '2026-09-grade2') {
    return <ExamView params={{ kind: 'grade2-sept', year: '2026', subject: 'math' }} />;
  }

  return (
    <>
      <h1>{exam.title}</h1>
      <p>기출문제와 풀이를 준비 중입니다.</p>
      <a href="/#exam-menu">시험 목록으로 돌아가기</a>
    </>
  );
}
