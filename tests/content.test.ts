import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { brokenMathFields, missingBogi } from '../src/lib/schema';

/** 풀이 단계의 '이유'가 이보다 짧으면 "ㄱ, ㄴ"·"④"처럼 답만 적은 것으로 본다. */
const MIN_WHY_LENGTH = 12;
/** 검사를 넣을 때 이미 빈 이유가 있던 문항. 고치면 지우고, 새로 더하지 않는다. */
const BASELINE = 'tests/thin-why-baseline.txt';

describe('문항 콘텐츠', () => {
  it('어느 문항의 풀이에도 수식이 잘린 흔적이 없다', () => {
    const dir = 'content/problems';
    const broken = readdirSync(dir)
      .filter((file) => file.endsWith('.yaml') && !file.startsWith('_'))
      .flatMap((file) => brokenMathFields(parse(readFileSync(`${dir}/${file}`, 'utf8'))).map((field) => `${file} ${field}`));
    expect(broken).toEqual([]);
  }, 120_000);

  it('선택지가 가리키는 <보기> 문장이 화면에 있다', () => {
    const dir = 'content/problems';
    const missing = readdirSync(dir)
      .filter((file) => file.endsWith('.yaml') && !file.startsWith('_'))
      .flatMap((file) => missingBogi(parse(readFileSync(`${dir}/${file}`, 'utf8'))?.problem).map((letter) => `${file} ${letter}`));
    expect(missing).toEqual([]);
  }, 120_000);

  it('새 풀이의 이유를 답만 적고 비워 두지 않는다', () => {
    const dir = 'content/problems';
    const thin = readdirSync(dir)
      .filter((file) => file.endsWith('.yaml') && !file.startsWith('_'))
      .filter((file) => {
        const p = parse(readFileSync(`${dir}/${file}`, 'utf8'));
        return p.status === 'published' && (p.steps ?? []).some((s: { why: string }) => s.why.trim().length < MIN_WHY_LENGTH);
      })
      .map((file) => file.replace(/\.yaml$/, ''));
    const baseline = new Set(readFileSync(BASELINE, 'utf8').split('\n').filter(Boolean));
    expect(thin.filter((id) => !baseline.has(id)), '이유를 문장으로 쓴다').toEqual([]);
    const now = new Set(thin);
    expect([...baseline].filter((id) => !now.has(id)), `고친 문항은 ${BASELINE}에서 지운다`).toEqual([]);
  }, 120_000);
});
