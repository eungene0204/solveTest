import { AREA_LABEL, SUBJECT_LABEL, SUBJECTS, type ExamKind, type Subject } from './exams';

/**
 * 검색어를 학년도·시험·과목·문항 번호로 해석한다.
 */
export interface ParsedQuery {
  year?: number;
  kind?: ExamKind;
  subject?: Subject;
  number?: number;
}

const KIND_WORDS: [RegExp, ExamKind][] = [
  [/(?:국가직|국가공무원)?\s*9\s*급(?:\s*(?:공채|공개경쟁채용))?(?:\s*필기(?:시험)?)?|국가직/, 'grade9'],
  [/6\s*월\s*(모의평가|모평|모의고사)?|6\s*모|6\s*평/, 'june'],
  [/9\s*월\s*(모의평가|모평|모의고사)?|9\s*모|9\s*평/, 'sept'],
  [/대학수학능력시험|수학능력시험|대수능|수능/, 'suneung'],
];
const KIND_LOOKAHEAD = '(?=\\s*(?:대수능|수능|6\\s*[월모평]|9\\s*[월모평]))';
const normalizeSubject = (s: string) => s.normalize('NFKC').toLowerCase().replace(/영역|[\s()[\]·.]/g, '');
const SUBJECT_WORDS = new Map(
  SUBJECTS.flatMap((subject) => {
    const label = SUBJECT_LABEL[subject];
    const elective = label.match(/\(([^)]+)\)$/)?.[1];
    const names = elective ? [label, AREA_LABEL[subject], elective] : [label, AREA_LABEL[subject]];
    return names.map((name) => [normalizeSubject(name), subject] as const);
  }),
);

export function parseQuery(raw: string): ParsedQuery {
  let s = ` ${raw.normalize('NFKC').toLowerCase()} `.replace(/학년도|년도|년/g, ' ');
  const out: ParsedQuery = {};

  const full = s.match(/(?<!\d)(20\d{2})(?!\d)/);
  if (full) {
    out.year = Number(full[1]);
    s = s.replace(full[0], ' ');
  } else {
    // 시험명 바로 앞의 두 자리 숫자는 학년도로 본다: '27수능', "'27 6모"
    const short = s.match(new RegExp(`(?<!\\d)'?(\\d{2})${KIND_LOOKAHEAD}`));
    if (short) {
      out.year = 2000 + Number(short[1]);
      s = s.replace(short[0], ' ');
    }
  }

  for (const [re, kind] of KIND_WORDS) {
    const m = s.match(re);
    if (m) {
      out.kind = kind;
      s = s.replace(m[0], ' ');
      break;
    }
  }

  const numbered = s.match(/(?<!\d)(\d{1,2})\s*번/);
  const bare = [...s.matchAll(/(?<!\d)(\d{1,2})(?!\d)/g)].pop();
  const numberMatch = numbered ?? bare;
  const n = Number(numberMatch?.[1]);
  if (n >= 1 && n <= 45) out.number = n;

  const subject = SUBJECT_WORDS.get(normalizeSubject(numberMatch ? s.replace(numberMatch[0], ' ') : s));
  if (subject) out.subject = subject;

  return out;
}

export interface IndexEntry {
  id: string;
  year: number;
  kind: ExamKind;
  subject: Subject;
  number: number;
  url: string;
  title: string;
  concepts: string[];
}

export interface SearchResult {
  parsed: ParsedQuery;
  /** 학년도와 번호가 모두 있어 문항 하나를 가리키는 검색어인지 */
  specific: boolean;
  results: IndexEntry[];
}

export function search(query: string, entries: IndexEntry[]): SearchResult {
  const parsed = parseQuery(query);
  const specific = parsed.year != null && parsed.number != null;
  if (parsed.year != null || parsed.number != null || parsed.kind != null || parsed.subject != null) {
    const results = entries.filter(
      (e) =>
        (parsed.year == null || e.year === parsed.year) &&
        (parsed.kind == null || e.kind === parsed.kind) &&
        (parsed.subject == null || e.subject === parsed.subject) &&
        (parsed.number == null || e.number === parsed.number),
    );
    return { parsed, specific, results };
  }
  const t = query.trim().toLowerCase();
  if (!t) return { parsed, specific, results: [] };
  const results = entries.filter(
    (e) => e.title.toLowerCase().includes(t) || e.concepts.some((c) => c.toLowerCase().includes(t)),
  );
  return { parsed, specific, results };
}
