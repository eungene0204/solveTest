import { describe, expect, it } from 'vitest';
import { buildRss, FEED_LIMIT, type FeedItem } from '../src/lib/feed';

const item = (path: string, day: string, title = path): FeedItem => ({ title, path, published: new Date(day), description: '설명' });
const feed = (items: FeedItem[]) => buildRss({ siteUrl: 'https://example.com', title: '다풀어', description: '소개', items });
const links = (xml: string) => [...xml.matchAll(/<link>([^<]*)<\/link>/g)].map((m) => m[1]).slice(1);

describe('buildRss', () => {
  it('최근 공개 순으로, 같은 날은 번호 순으로 싣는다', () => {
    const xml = feed([item('/a/1/', '2026-12-01'), item('/b/10/', '2026-12-03'), item('/b/2/', '2026-12-03')]);
    expect(links(xml)).toEqual(['https://example.com/b/2/', 'https://example.com/b/10/', 'https://example.com/a/1/']);
    expect(xml).toContain('<lastBuildDate>Thu, 03 Dec 2026 00:00:00 GMT</lastBuildDate>');
  });

  it(`최근 ${FEED_LIMIT}개까지만 싣는다`, () => {
    const many = Array.from({ length: FEED_LIMIT + 5 }, (_, i) => item(`/p/${i}/`, '2026-12-01'));
    expect(feed(many).match(/<item>/g)).toHaveLength(FEED_LIMIT);
  });

  it('XML 특수문자를 이스케이프하고 항목이 없어도 유효한 채널을 만든다', () => {
    expect(feed([item('/x/', '2026-12-01', 'A & <B>')])).toContain('<title>A &amp; &lt;B&gt;</title>');
    const empty = feed([]);
    expect(empty).not.toContain('<item>');
    expect(empty).not.toContain('lastBuildDate');
    expect(empty).toContain('</rss>');
  });
});
