import { notFound } from 'next/navigation';
import ExamLinks from '../../../components/ExamLinks';
import { examDirectoryGroups, examGroupPath } from '../../../lib/exam-directory';
import { pageMeta } from '../../../lib/meta';

const groups = examDirectoryGroups();

export function generateStaticParams() {
  return groups.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getGroup({ params }: Props) {
  const { slug } = await params;
  const group = groups.find((item) => item.slug === slug);
  if (!group) notFound();
  return group;
}

export async function generateMetadata(props: Props) {
  const { slug, title } = await getGroup(props);
  return pageMeta({ title: `${title} 기출문제`, path: examGroupPath(slug) });
}

export default async function ExamGroupPage(props: Props) {
  const { title, links } = await getGroup(props);
  return (
    <>
      <a href="/#exam-menu">시험별 기출문제</a>
      <h1>{title} 기출문제</h1>
      <section className="home-exam" aria-label={`${title} 회차 목록`}>
        <ExamLinks links={links} />
      </section>
    </>
  );
}
