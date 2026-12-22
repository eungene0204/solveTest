import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import Home from '../src/app/page';

vi.mock('../src/components/SearchForm', () => ({ default: () => null }));

it('국가직 9급 카드에는 추가 회차가 없어도 더 보기와 접기를 제공한다', () => {
  const html = renderToStaticMarkup(createElement(Home));
  const card = html.split('<h3>국가직 9급</h3>')[1]?.split('</section>')[0];
  expect(card).toContain('더 보기');
  expect(card).toContain('접기');
  if (card?.match(/<a /g)?.length === 5) expect(card).toContain('추가 회차가 없습니다.');
});
