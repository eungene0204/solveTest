/** 개념 라벨이 같은 문항을 빌드 시점에 이어 준다. 손으로 적은 related가 먼저이고 모자란 자리만 채운다. */
import { isIndexable } from './indexing';
import type { Problem } from './problems';

export const RELATED_LIMIT = 4;

const group = (p: Problem) => p.data.exam.subject.split('-')[0];
const keyOf = (p: Problem, label: string) => `${group(p)}|${label}`;

const indexes = new WeakMap<Problem[], Map<string, Problem[]>>();

function conceptIndex(list: Problem[]) {
  let index = indexes.get(list);
  if (index) return index;
  index = new Map();
  for (const p of list) {
    if (!isIndexable(p)) continue;
    for (const { label } of p.data.concepts) {
      const key = keyOf(p, label);
      const bucket = index.get(key);
      if (bucket) bucket.push(p);
      else index.set(key, [p]);
    }
  }
  indexes.set(list, index);
  return index;
}

export function relatedProblems(problem: Problem, list: Problem[]): Problem[] {
  const picked = new Map<string, Problem>();
  for (const id of problem.data.related) {
    const hit = list.find((p) => p.id === id);
    if (hit) picked.set(hit.id, hit);
  }
  const index = conceptIndex(list);
  const shared = new Map<Problem, number>();
  for (const { label } of problem.data.concepts) {
    for (const p of index.get(keyOf(problem, label)) ?? []) {
      if (p.id !== problem.id && !picked.has(p.id)) shared.set(p, (shared.get(p) ?? 0) + 1);
    }
  }
  // 겹치는 개념이 많은 순, 같으면 최근 시험 순.
  const ranked = [...shared].sort(([a, x], [b, y]) => y - x || b.data.exam.year - a.data.exam.year || a.id.localeCompare(b.id, 'en', { numeric: true }));
  for (const [p] of ranked) {
    if (picked.size >= RELATED_LIMIT) break;
    picked.set(p.id, p);
  }
  return [...picked.values()];
}
