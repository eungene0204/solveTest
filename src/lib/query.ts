import { AREA_LABEL, EXAM_KINDS, HIST_SESSIONS, HIST_SESSION_YEAR, SUBJECT_LABEL, SUBJECTS, isHistExam, type ExamKind, type Subject } from './exams';

/**
 * 검색어를 학년도·시험·과목·문항 번호로 해석한다.
 */
export interface ParsedQuery {
  year?: number;
  kind?: ExamKind;
  subject?: Subject;
  number?: number;
  /** 한능검 검색어인데 회차를 말하지 않은 경우(모든 회차가 대상) */
  histAny?: true;
}

const HIST_WORDS = /한국사\s*능력\s*검정\s*시험|한능검|한국사\s*능력/;
const KIND_WORDS: [RegExp, ExamKind][] = [
  [/(?:제\s*)?2\s*(?:회|차)\s*고졸\s*검정고시|고졸\s*검정고시\s*(?:제\s*)?2\s*(?:회|차)/, 'ged-high-2'],
  [/(?:제\s*)?2\s*(?:회|차)\s*중졸\s*검정고시|중졸\s*검정고시\s*(?:제\s*)?2\s*(?:회|차)/, 'ged-middle-2'],
  [/(?:제\s*)?2\s*(?:회|차)\s*초졸\s*검정고시|초졸\s*검정고시\s*(?:제\s*)?2\s*(?:회|차)/, 'ged-elem-2'],
  [/(?:(?:제\s*)?1\s*회\s*)?초졸\s*검정고시|초졸\s*검정고시\s*(?:제\s*)?1\s*(?:회|차)/, 'ged-elem-1'],
  [/(?:(?:제\s*)?1\s*회\s*)?중졸\s*검정고시/, 'ged-middle-1'],
  [/(?:(?:제\s*)?1\s*회\s*)?고졸\s*검정고시/, 'ged-high-1'],
  [/(?:7\s*(?:월|모|평)\s*고\s*3|고\s*3\s*7\s*(?:월|모|평))(?:\s*(?:전국연합학력평가|학력평가|학평|모의고사))?/, 'grade3-july'],
  [/(?:10\s*(?:월|모|평)\s*고\s*3|고\s*3\s*10\s*(?:월|모|평))(?:\s*(?:전국연합학력평가|학력평가|학평|모의고사))?/, 'grade3-oct'],
  [/(?:3\s*(?:월|모|평)\s*고\s*3|고\s*3\s*3\s*(?:월|모|평))(?:\s*(?:전국연합학력평가|학력평가|학평|모의고사))?/, 'grade3-march'],
  [/(?:5\s*(?:월|모|평)\s*고\s*3|고\s*3\s*5\s*(?:월|모|평))(?:\s*(?:전국연합학력평가|학력평가|학평|모의고사))?/, 'grade3-may'],
  [/(?:6\s*(?:월|모|평)\s*고\s*2|고\s*2\s*6\s*(?:월|모|평))(?:\s*(?:전국연합학력평가|학력평가|학평|모의고사))?/, 'grade2-june'],
  [/(?:3\s*(?:월|모|평)\s*고\s*1|고\s*1\s*3\s*(?:월|모|평))(?:\s*(?:전국연합학력평가|학력평가|학평|모의고사))?/, 'grade1-march'],
  [/(?:6\s*(?:월|모|평)\s*고\s*1|고\s*1\s*6\s*(?:월|모|평))(?:\s*(?:전국연합학력평가|학력평가|학평|모의고사))?/, 'grade1-june'],
  [/(?:9\s*(?:월|모|평)\s*고\s*1|고\s*1\s*9\s*(?:월|모|평))(?:\s*(?:전국연합학력평가|학력평가|학평|모의고사))?/, 'grade1-sept'],
  [/(?:9\s*(?:월|모|평)\s*고\s*2|고\s*2\s*9\s*(?:월|모|평))(?:\s*(?:전국연합학력평가|학력평가|학평|모의고사))?/, 'grade2-sept'],
  [/(?:지방직|지방공무원)(?:\s*9\s*급)?(?:\s*(?:공채|공개경쟁채용))?(?:\s*필기(?:시험)?)?/, 'local9'],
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

  const hist = s.match(HIST_WORDS);
  if (hist) {
    s = s.replace(hist[0], ' ');
    const session = s.match(/(?:제\s*)?(?<!\d)(\d{2})\s*회/);
    const kind = session && (`hist${session[1]}` as ExamKind);
    if (session && kind && EXAM_KINDS.includes(kind)) {
      out.kind = kind;
      out.year ??= HIST_SESSION_YEAR[Number(session[1]) as (typeof HIST_SESSIONS)[number]];
      s = s.replace(session[0], ' ');
    } else {
      out.histAny = true;
    }
  }

  for (const [re, kind] of out.kind || out.histAny ? [] : KIND_WORDS) {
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
  const maxNumber = out.histAny || (out.kind && isHistExam(out.kind)) ? 50 : 45;
  if (n >= 1 && n <= maxNumber) out.number = n;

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
        (!parsed.histAny || isHistExam(e.kind)) &&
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
