import { notFound } from 'next/navigation';
import ExamView from '../../[kind]/[year]/[subject]/[[...number]]/ExamView';
import ExamYear from '../../[kind]/[year]/page';
import { KIND_LABEL, type ExamKind } from '../../../lib/exams';
import { pageMeta } from '../../../lib/meta';
import { titleOnlyExamGroups } from '../../../lib/planned-exams';

const exams = titleOnlyExamGroups().flatMap(({ exams }) => exams);
const sogangSlug = '2027-sogang-mock-essay';
const skkuSlug = '2027-skku-mock-essay';
const juneYears = new Map([['2027-june', '2027'], ['2026-june', '2026']]);
const grade9Years = new Map([['2025-grade9', '2025'], ['2024-grade9', '2024'], ['2023-grade9', '2023'], ['2022-grade9', '2022']]);
const gedHighSlug = '2026-ged-high-1';
const grade3Slugs = new Map<string, ExamKind>([['2026-10-grade3', 'grade3-oct'], ['2026-05-grade3', 'grade3-may'], ['2026-03-grade3', 'grade3-march'], ['2026-03-grade1', 'grade1-march']]);
const grade1JuneYears = new Map([['2026-06-grade1', '2026'], ['2025-06-grade1', '2025']]);
const septYears = new Map([['2027-sept', '2027'], ['2025-sept', '2025']]);

export function generateStaticParams() {
  return [...exams.map(({ slug }) => ({ slug })), { slug: skkuSlug }, { slug: sogangSlug }, ...Array.from(juneYears.keys(), (slug) => ({ slug })), ...Array.from(septYears.keys(), (slug) => ({ slug })), { slug: gedHighSlug }, ...Array.from(grade3Slugs.keys(), (slug) => ({ slug })), ...Array.from(grade1JuneYears.keys(), (slug) => ({ slug })), ...Array.from(grade9Years.keys(), (slug) => ({ slug }))];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === sogangSlug) {
    return pageMeta({ title: '2027학년도 서강대 모의논술', path: '/sogang-mock/2027/', noindex: true });
  }
  if (slug === skkuSlug) {
    return pageMeta({ title: '2027학년도 성균관대 모의논술 수리형', path: '/skku-mock/2027/math/', noindex: true });
  }
  const juneYear = juneYears.get(slug);
  if (juneYear === '2027') {
    return pageMeta({ title: '2027학년도 6월 모의평가 영역별 기출문제', path: '/june/2027/', noindex: true });
  }
  if (juneYear) {
    return pageMeta({ title: `${juneYear}학년도 6월 모의평가 수학 공통`, path: `/june/${juneYear}/math/`, noindex: true });
  }
  const septYear = septYears.get(slug);
  if (septYear === '2025') {
    return pageMeta({ title: '2025학년도 9월 모의평가 영역별 기출문제', path: '/sept/2025/', noindex: true });
  }
  if (septYear) {
    return pageMeta({ title: `${septYear}학년도 9월 모의평가 수학 공통`, path: `/sept/${septYear}/math/`, noindex: true });
  }
  const grade9Year = grade9Years.get(slug);
  if (grade9Year) {
    return pageMeta({ title: `${grade9Year}년도 국가직 9급 공채`, path: `/grade9/${grade9Year}/`, noindex: true });
  }
  if (slug === gedHighSlug) {
    return pageMeta({ title: '2026년도 제1회 고졸 검정고시', path: '/ged-high-1/2026/', noindex: true });
  }
  const grade3Kind = grade3Slugs.get(slug);
  if (grade3Kind) {
    return pageMeta({ title: `2026년 ${KIND_LABEL[grade3Kind]}`, path: `/${grade3Kind}/2026/`, noindex: true });
  }
  const grade1JuneYear = grade1JuneYears.get(slug);
  if (grade1JuneYear) {
    return pageMeta({ title: `${grade1JuneYear}년 6월 고1 전국연합학력평가`, path: `/grade1-june/${grade1JuneYear}/`, noindex: true });
  }
  const exam = exams.find((entry) => entry.slug === slug);
  if (!exam) notFound();
  return pageMeta({ title: exam.title, path: `/exams/${slug}/`, noindex: true });
}

export default async function ExamIntro({ params }: Props) {
  const { slug } = await params;
  const grade1JuneYear = grade1JuneYears.get(slug);
  if (grade1JuneYear) {
    return <ExamYear params={Promise.resolve({ kind: 'grade1-june', year: grade1JuneYear })} />;
  }
  if (slug === sogangSlug) {
    return <ExamYear params={Promise.resolve({ kind: 'sogang-mock', year: '2027' })} />;
  }
  if (slug === skkuSlug) {
    return <ExamView params={{ kind: 'skku-mock', year: '2027', subject: 'math' }} />;
  }
  const juneYear = juneYears.get(slug);
  if (juneYear === '2027') {
    return <ExamYear params={Promise.resolve({ kind: 'june', year: juneYear })} />;
  }
  if (juneYear) {
    return <ExamView params={{ kind: 'june', year: juneYear, subject: 'math' }} />;
  }
  const septYear = septYears.get(slug);
  if (septYear === '2025') {
    return <ExamYear params={Promise.resolve({ kind: 'sept', year: septYear })} />;
  }
  if (septYear) {
    return <ExamView params={{ kind: 'sept', year: septYear, subject: 'math' }} />;
  }
  const grade9Year = grade9Years.get(slug);
  if (grade9Year) {
    return <ExamYear params={Promise.resolve({ kind: 'grade9', year: grade9Year })} />;
  }
  if (slug === gedHighSlug) {
    return <ExamYear params={Promise.resolve({ kind: 'ged-high-1', year: '2026' })} />;
  }
  const grade3Kind = grade3Slugs.get(slug);
  if (grade3Kind) {
    return <ExamYear params={Promise.resolve({ kind: grade3Kind, year: '2026' })} />;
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
