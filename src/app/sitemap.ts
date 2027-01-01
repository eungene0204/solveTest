import type { MetadataRoute } from 'next';
import { examPath, examYearPath, examYears } from '../lib/exams';
import { isIndexable } from '../lib/indexing';
import { SITE_URL } from '../lib/meta';
import { allProblems, inExam, urlOf } from '../lib/problems';
import { statisticsPath, statisticsRoutes } from '../lib/statistics';

export const dynamic = 'force-static';

// 색인 기준(lib/indexing.ts)을 통과한 문항과 해당 상위 목록만 넣는다. 미리보기 빌드에서도 초안은 넣지 않는다.
export default function sitemap(): MetadataRoute.Sitemap {
  const indexed = allProblems().filter(isIndexable);
  const lastmod = (dates: Date[]) => (dates.length ? [...dates].sort((a, b) => +b - +a)[0].toISOString().slice(0, 10) : undefined);
  const url = (loc: string, lastModified?: string) => ({ url: new URL(loc, SITE_URL).href, lastModified });

  const out: MetadataRoute.Sitemap = [url('/'), url('/about/'), url('/terms/'), url('/privacy/'), ...statisticsRoutes().map(({ category, year }) => url(statisticsPath(category, year)))];
  for (const examYear of examYears()) {
    const yearDates: Date[] = [];
    for (const exam of examYear.exams) {
      const problems = inExam(indexed, exam);
      if (!problems.length) continue;
      const dates = problems.flatMap((p) => p.data.changelog.map((c) => c.date));
      out.push(url(examPath(exam), lastmod(dates)));
      yearDates.push(...dates);
    }
    if (yearDates.length) out.push(url(examYearPath(examYear), lastmod(yearDates)));
  }
  for (const p of indexed) out.push(url(urlOf(p), lastmod(p.data.changelog.map((c) => c.date))));
  return out;
}
