import { notFound } from 'next/navigation';
import { pageMeta } from '../../../lib/meta';
import { titleOnlyExamGroups } from '../../../lib/planned-exams';

const exams = titleOnlyExamGroups().flatMap(({ exams }) => exams);

export function generateStaticParams() {
  return exams.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const exam = exams.find((entry) => entry.slug === slug);
  if (!exam) notFound();
  return pageMeta({ title: exam.title, path: `/exams/${slug}/`, noindex: true });
}

export default async function ExamIntro({ params }: Props) {
  const { slug } = await params;
  const exam = exams.find((entry) => entry.slug === slug);
  if (!exam) notFound();

  return (
    <>
      <h1>{exam.title}</h1>
      <p>기출문제와 풀이를 준비 중입니다.</p>
      <a href="/#exam-menu">시험 목록으로 돌아가기</a>
    </>
  );
}
