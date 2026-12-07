/** RSS 2.0 피드. 새로 공개된 문항 페이지를 구독자에게 알린다. */

export interface FeedItem {
  title: string;
  /** 사이트 안 경로 (끝에 / 포함) */
  path: string;
  /** 페이지가 처음 공개된 날 */
  published: Date;
  description: string;
}

interface Feed {
  siteUrl: string;
  title: string;
  description: string;
  items: FeedItem[];
}

/** 피드에 담는 최대 항목 수. 구독기는 새 항목만 보면 되므로 최근 것만 넣는다. */
export const FEED_LIMIT = 100;

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

/** 최근 공개 순(같은 날은 주소의 자연 순서)으로 FEED_LIMIT개까지 RSS XML을 만든다. */
export function buildRss({ siteUrl, title, description, items }: Feed): string {
  const abs = (path: string) => new URL(path, siteUrl).href;
  const recent = [...items]
    .sort((a, b) => +b.published - +a.published || a.path.localeCompare(b.path, 'ko', { numeric: true }))
    .slice(0, FEED_LIMIT);
  const entries = recent.map((it) => [
    '<item>',
    `<title>${escape(it.title)}</title>`,
    `<link>${escape(abs(it.path))}</link>`,
    `<guid isPermaLink="true">${escape(abs(it.path))}</guid>`,
    `<pubDate>${it.published.toUTCString()}</pubDate>`,
    `<description>${escape(it.description)}</description>`,
    '</item>',
  ].join('\n'));
  // 빌드 결과가 매번 같도록 빌드 시각 대신 가장 최근 공개일을 쓴다.
  const lastBuild = recent[0] ? `<lastBuildDate>${recent[0].published.toUTCString()}</lastBuildDate>` : '';
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    `<title>${escape(title)}</title>`,
    `<link>${escape(abs('/'))}</link>`,
    `<atom:link href="${escape(abs('/feed.xml'))}" rel="self" type="application/rss+xml"/>`,
    `<description>${escape(description)}</description>`,
    '<language>ko</language>',
    ...(lastBuild ? [lastBuild] : []),
    ...entries,
    '</channel>',
    '</rss>',
    '',
  ].join('\n');
}
