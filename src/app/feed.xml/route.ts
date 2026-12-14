import { buildRss } from '../../lib/feed';
import { SITE_URL } from '../../lib/meta';
import { allProblems, PREVIEW, titleOf, urlOf } from '../../lib/problems';
import { SITE_DESCRIPTION, SITE_NAME } from '../../site';

export const dynamic = 'force-static';

// 공개 문항 페이지가 처음 공개된 날(changelog의 가장 이른 날) 기준. 미리보기 빌드는 초안을 알리지 않도록 비운다.
export function GET() {
  const items = PREVIEW
    ? []
    : allProblems()
        .filter((p) => p.data.status === 'published' && p.data.changelog.length > 0)
        .map((p) => ({
          title: titleOf(p),
          path: urlOf(p),
          published: new Date(Math.min(...p.data.changelog.map((c) => +c.date))),
          description: p.data.answerOnly ? `${titleOf(p)} 문제와 공식 정답` : `${titleOf(p)} 문제, 힌트와 단계별 풀이`,
        }));
  const xml = buildRss({ siteUrl: SITE_URL, title: SITE_NAME, description: SITE_DESCRIPTION, items });
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
