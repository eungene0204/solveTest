import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { brokenMathFields } from '../src/lib/schema';

describe('문항 콘텐츠', () => {
  it('어느 문항의 풀이에도 수식이 잘린 흔적이 없다', () => {
    const dir = 'content/problems';
    const broken = readdirSync(dir)
      .filter((file) => file.endsWith('.yaml') && !file.startsWith('_'))
      .flatMap((file) => brokenMathFields(parse(readFileSync(`${dir}/${file}`, 'utf8'))).map((field) => `${file} ${field}`));
    expect(broken).toEqual([]);
  }, 120_000);
});
