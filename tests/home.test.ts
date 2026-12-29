import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import Home from '../src/app/page';
import ExamGroupPage from '../src/app/exam-groups/[slug]/page';
import { examDirectoryGroups } from '../src/lib/exam-directory';

vi.mock('../src/components/SearchForm', () => ({ default: () => null }));

it('더 보기는 홈의 회차 목록을 펼치지 않고 해당 시험의 전체 회차 페이지로 연결한다', async () => {
  const html = renderToStaticMarkup(createElement(Home));
  for (const { slug, title, links } of examDirectoryGroups()) {
    const card = html.split(`<h3>${title}</h3>`)[1]?.split('</section>')[0];
    expect(card).toBeDefined();
    expect(card).not.toContain('<details');
    expect(card?.match(/<li>/g)).toHaveLength(Math.min(links.length, 5));

    if (links.length <= 5 && slug !== 'grade9') continue;
    expect(card).toContain(`href="/exam-groups/${slug}/"`);
    const page = renderToStaticMarkup(await ExamGroupPage({ params: Promise.resolve({ slug }) }));
    expect(page).toContain(`<h1>${title} 기출문제</h1>`);
    expect(page.match(/<li>/g)).toHaveLength(links.length);
  }
});
