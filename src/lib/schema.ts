import { z } from 'zod';
import { EXAM_KINDS, PARTS, SUBJECTS, findExam, firstNumber, lastNumber, isGedExam, isNineExam } from './exams';

/**
 * 발행 흐름: 초안 → 정답 대조 → 풀이 검수 → 모바일 미리보기 → 공개.
 * 각 단계를 마치면 reviews에 기록하고, 모든 단계가 기록돼야 status: published 빌드가 통과한다.
 */
export const REVIEW_STEPS = ['answer-check', 'solution-review', 'mobile-preview', 'independent-resolve'] as const;
export type ReviewStep = (typeof REVIEW_STEPS)[number];

export const REVIEW_LABEL: Record<ReviewStep, string> = {
  'answer-check': '공식 정답 대조',
  'solution-review': '풀이 검수',
  'mobile-preview': '모바일 미리보기',
  'independent-resolve': '독립 재풀이',
};

const md = z.string().trim().min(1);

/** 2015 개정(수학Ⅰ·Ⅱ)과 2022 개정(대수·미적분Ⅰ·확률과 통계) 과목명을 함께 기록해 2028 수험생 기준으로도 묶을 수 있게 한다. */
const concept = z.object({
  label: z.string().min(1),
  /** 수학은 과목명, 영어·국어·한국사·탐구·제2외국어는 영역(과목)명을 쓴다. */
  course2015: z.string().min(1),
  course2022: z.enum(['공통수학1', '대수', '미적분Ⅰ', '확률과 통계', '미적분Ⅱ', '기하']).optional(),
});

const date = z.coerce.date();

export const problemFields = z.object({
  exam: z.object({
    year: z.number().int().min(2000).max(2100),
    kind: z.enum(EXAM_KINDS),
    subject: z.enum(SUBJECTS),
    part: z.enum(PARTS),
  }),
  number: z.number().int().min(1).max(50),
  /** 정답 선택지 번호의 기준 시험지 유형 */
  paperType: z.enum(['odd', 'even', 'ga', 'na', 'b', 'd', 'shared']).default('odd'),
  /** 공식 PDF에서 이 문항이 있는 쪽 */
  paperPage: z.number().int().min(1).optional(),
  /** 입력 대조용 원문 이미지를 잘라낼 영역 (쪽 대비 비율 x0, y0, x1, y1). `npm run crop` 이 .cache/crops/ 에 저장한다. 자체 해설 문항에서는 공식 PDF의 문항 표시 범위로도 사용한다. */
  paperCrop: z.tuple([z.number(), z.number(), z.number(), z.number()]).optional(),
  /** 지문이 2단에 걸칠 때 두 번째 영역. 첫 영역 아래에 이어 붙여 지문 이미지로 쓴다. */
  /** 여러 문항이 함께 쓰는 지문 이미지를 만들 영역들 [쪽, x0, y0, x1, y1]. 위아래로 이어 붙인다. 지문의 첫 문항에만 적는다. */
  passageCrops: z.array(z.tuple([z.number(), z.number(), z.number(), z.number(), z.number()])).optional(),
  paperCrop2: z.tuple([z.number(), z.number(), z.number(), z.number()]).optional(),
  /** paperCrop2가 다음 쪽에 있을 때의 쪽 번호. 없으면 paperPage와 같은 쪽이다. */
  paperPage2: z.number().int().min(1).optional(),
  /**
   * 문제 본문. 원문 이미지 대신 텍스트·수식으로 다시 입력해 보여준다.
   * 화면 순서: body → passage → figure → conditions(상자) → after → choices
   */
  problem: z
    .object({
      body: md,
      /** 긴 지문. 공식 문제지에서 잘라 public/passages/<이름>.webp(이전 문항은 .png) 로 두고, 문항 본문에 바로 표시한다(ADR 0007). */
      passage: z.string().regex(/^[\w-]+$/).optional(),
      /** passage 이미지가 발문·자료·선택지를 모두 담은 문항 전체 크롭일 때 true. 화면에는 이미지만 보이고 나머지 텍스트는 스크린리더용으로만 남는다(ADR 0007). */
      passageOnly: z.literal(true).optional(),
      /** 지문을 함께 쓰는 문항에서 true. passage(공통 지문) 아래에 public/passages/<문항 id>-question.webp(이전 문항은 .png)(발문·보기·선택지 크롭)를 보여주고, 텍스트는 스크린리더용으로만 남는다(ADR 0007). */
      questionImage: z.literal(true).optional(),
      /** src/figures/<이름>.svg 의 이름. 그래프·도형을 SVG로 다시 그린 것 */
      figure: z.string().optional(),
      /** 조건 상자의 항목. "(가) ...", "ㄱ. ..." 형태로 쓰면 라벨이 내어쓰기된다. 라벨 없는 항목은 그대로 보인다. */
      conditions: z.array(md).optional(),
      /** 조건 상자 안의 자료 그림 */
      boxFigure: z.string().optional(),
      /** 조건 상자 위쪽 가운데 제목. 예: 보기 → <보기> */
      boxTitle: z.string().trim().min(1).optional(),
      /** 첫 번째 상자와 두 번째 상자 사이의 문장 */
      middle: md.optional(),
      /** 첫 번째 상자 뒤에 오는 자료 그림 */
      middleFigure: z.string().optional(),
      /** 두 번째 테두리 상자 (예: 빈칸이 있는 증명 과정). 항목 규칙은 conditions와 같다. */
      conditions2: z.array(md).optional(),
      /** 두 번째 상자 위쪽 가운데 제목 (예: 공문서, 개요) */
      boxTitle2: z.string().trim().min(1).optional(),
      /** 그림·조건 상자 뒤에 오는 문장 (보통 묻는 말) */
      after: md.optional(),
      /** 5지선다 선택지 ①~⑤ */
      choices: z.array(z.string().trim().min(1)).min(4).max(5).optional(),
    })
    .optional(),
  format: z.enum(['choice', 'short']),
  answer: z.object({
    /** 정답 값 (선택형이면 선택지에 적힌 값) */
    value: z.string().trim().min(1),
    /** 선택형일 때 paperType 기준 선택지 번호 */
    choice: z.number().int().min(1).max(5).optional(),
    /** 같은 책형에서 공식적으로 인정된 추가 정답 번호 */
    additionalChoices: z.array(z.number().int().min(1).max(5)).nonempty().optional(),
    /** 홀수형과 짝수형의 선택지 번호가 다를 때 반대 유형의 번호 */
    choiceOtherPaper: z.number().int().min(1).max(5).optional(),
  }),
  status: z.enum(['draft', 'published', 'withdrawn']),
  difficulty: z.enum(['basic', 'standard', 'hard']),
  concepts: z.array(concept).min(1),
  /** 듣기처럼 대본이 공개되지 않아 풀이를 쓸 수 없는 문항. 문제와 공식 정답만 보여준다. */
  answerOnly: z.boolean().optional(),
  hint: md.optional(),
  /** 지문의 우리말 해석(영어·국어). 풀이와 따로 접어서 보여준다. */
  translation: md.optional(),
  /** 첫 식을 세우는 근거. 모든 해설에서 같은 위치에 보인다. */
  firstIdea: md.optional(),
  steps: z.array(z.object({ title: z.string().trim().min(1), body: md, why: md })).optional(),
  /** 자주 틀리는 지점. 모든 해설에서 같은 위치에 보인다. */
  pitfalls: z.array(md).optional(),
  /** 선택지별 오답 이유. 키는 paperType 기준 선택지 번호(1~5)이고 정답 번호에는 쓰지 않는다. 풀이 안에 보인다. */
  choiceNotes: z.record(z.string().regex(/^[1-5]$/), md).optional(),
  /** 본 풀이와 접근이 다른 풀이. 풀이 안에 보인다. */
  altSolution: md.optional(),
  /** 답을 다시 확인하는 방법. 풀이 안에 보인다. */
  checkMethod: md.optional(),
  /** 개념이 실제로 이어지는 문항 id. 공개된 문항만 화면에 표시된다. */
  related: z.array(z.string()).default([]),
  reviews: z
    .array(z.object({ step: z.enum(REVIEW_STEPS), by: z.string().min(1), date, note: z.string().optional() }))
    .default([]),
  changelog: z.array(z.object({ date, note: z.string().min(1) })).default([]),
  /** 파일럿 측정용: 문항당 작성·검수 시간(분) */
  minutes: z.object({ writing: z.number().optional(), review: z.number().optional() }).optional(),
});

export type ProblemData = z.infer<typeof problemFields>;

const TODO = /TODO/;
/** 선택지와 정답 값 비교용: $, 공백, \dfrac/\frac 차이를 무시한다. */
const bare = (s: string) => s.replace(/\$/g, '').replace(/\\dfrac/g, '\\frac').replace(/\s+/g, '');

/**
 * 금액($5, $60(⑤))과 기호 설명($ 금지). 수식의 여는 `$`와 구별하려고 뒤에 수식 기호나 닫는 `$`가 오면
 * 금액으로 보지 않는다.
 */
const PRICE = /\$\d[\d,.]*(?![\d,.$\\=^_<>+*/|{[a-zA-Z°-]|\([\x21-\x7e])|\$(?= [가-힣])/g;
const TEX_COMMAND = /\\(?:d?frac|sqrt|vec|overline|sum|int|lim|sin|cos|tan|log|le|ge|cdot|times|left|right|mathrm)(?![a-zA-Z])/;

/**
 * 풀이 문장이 중간에 잘린 흔적이 있는 필드 이름. 원고를 `|`로 나눠 옮기면 절댓값 기호에서 잘려
 * 수식의 `$`가 짝을 잃거나 TeX 명령이 수식 밖에 남는다.
 */
export function brokenMathFields(p: Partial<Pick<ProblemData, 'hint' | 'firstIdea' | 'steps' | 'pitfalls' | 'choiceNotes' | 'altSolution' | 'checkMethod'>>): string[] {
  const fields: [string, string | undefined][] = [
    ['hint', p.hint],
    ['firstIdea', p.firstIdea],
    ['altSolution', p.altSolution],
    ['checkMethod', p.checkMethod],
    ...(p.steps ?? []).flatMap((s, i): [string, string][] => [
      [`steps.${i}.title`, s.title],
      [`steps.${i}.body`, s.body],
      [`steps.${i}.why`, s.why],
    ]),
    ...(p.pitfalls ?? []).map((t, i): [string, string] => [`pitfalls.${i}`, t]),
    ...Object.entries(p.choiceNotes ?? {}).map(([k, t]): [string, string] => [`choiceNotes.${k}`, t]),
  ];
  const odd = (t: string) => (t.match(/\$/g)?.length ?? 0) % 2 === 1;
  return fields
    .filter(([, text]) => {
      const t = (text ?? '').replace(/\\\$/g, '');
      if (odd(t) && odd(t.replace(PRICE, ''))) return true;
      return TEX_COMMAND.test(t.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$|`[^`]*`/g, ''));
    })
    .map(([name]) => name);
}

const LETTER_COMBO = /^[ㄱ-ㅎ](\s*,\s*[ㄱ-ㅎ])*$/;

/**
 * 선택지가 가리키는데 화면에 문장이 없는 <보기> 라벨(ㄱ·ㄴ…). 문장은 상자나 본문에 "ㄱ. …" 꼴로 적는다.
 * 문항 전체를 이미지로 보여주는 문항(passageOnly·questionImage)은 크롭을 눈으로 확인하므로 검사하지 않는다.
 */
export function missingBogi(problem: ProblemData['problem']): string[] {
  if (!problem?.choices || problem.passageOnly || problem.questionImage) return [];
  if (!problem.choices.every((c) => LETTER_COMBO.test(c))) return [];
  const shown = [problem.body, ...(problem.conditions ?? []), problem.middle, ...(problem.conditions2 ?? []), problem.after].join('\n');
  const letters = [...new Set(problem.choices.join('').match(/[ㄱ-ㅎ]/g))];
  return letters.filter((letter) => !new RegExp(`(^|\\s)${letter}\\s*[.．]`).test(shown));
}

// 지문·자료 이미지는 본문에 바로 보인다. 없는 팝업을 안내하는 문구를 막되, 원문의 "팝업 안내문·팝업 정원"은 허용한다.
const POPUP_NOTICE = /팝업\s*(이미지|참고|창|에서)/;

/** 공개를 막는 사유 목록. 비어 있으면 공개 가능하다. 미리보기 배너에서도 사용한다. */
export function publishBlockers(p: ProblemData): string[] {
  const out: string[] = [];
  const done = new Set(p.reviews.map((r) => r.step));
  const required: ReviewStep[] = p.answerOnly ? ['answer-check', 'mobile-preview'] : ['answer-check', 'solution-review', 'mobile-preview'];
  if (!p.answerOnly && (!p.hint || !p.firstIdea || !p.steps?.length || !p.pitfalls?.length)) out.push('힌트·첫 발상·풀이·함정 중 빠진 항목 있음');
  const broken = brokenMathFields(p);
  if (broken.length) out.push(`풀이 수식이 잘림: ${broken.join(', ')}`);
  if (p.difficulty === 'hard') required.push('independent-resolve');
  for (const step of required) if (!done.has(step)) out.push(`${REVIEW_LABEL[step]} 기록 없음`);

  const exam = findExam(p.exam);
  if (!exam) out.push('exams.ts에 등록되지 않은 회차');
  else {
    const choiceCount = isNineExam(exam.kind) || isGedExam(exam.kind) ? 4 : 5;
    if (p.format === 'choice' && p.problem?.choices && p.problem.choices.length !== choiceCount)
      out.push(`선택형은 선택지 ${choiceCount}개 필요`);
    const grade9PaperType = exam.grade9PaperType ?? 'ga';
    if (isNineExam(exam.kind) && p.paperType !== grade9PaperType) out.push(`9급 문항의 기준 책형은 ${{ ga: '가', na: '나', b: 'B', d: 'D' }[grade9PaperType]}책형이어야 함`);
    if (!isNineExam(p.exam.kind) && (p.paperType === 'ga' || p.paperType === 'na' || p.paperType === 'b' || p.paperType === 'd')) out.push('가·나·B·D책형은 9급 문항에만 사용 가능');
    if (isNineExam(p.exam.kind) && p.answer.choiceOtherPaper != null) out.push('9급 문항에 수능 홀짝형 정답을 기록할 수 없음');
    if (!exam.paperUrl && !exam.noOfficialPaper) out.push('회차의 공식 문제지 링크(paperUrl) 없음');
    if (p.number < firstNumber(exam) || p.number > lastNumber(exam))
      out.push(`문항 번호가 영역 범위(${firstNumber(exam)}~${lastNumber(exam)}번)를 벗어남`);
  }

  if (p.format === 'choice' && p.answer.choice == null) out.push('선택형인데 정답 선택지 번호(answer.choice) 없음');
  if (p.format === 'short' && p.answer.choice != null) out.push('단답형인데 선택지 번호가 있음');
  if (p.answer.additionalChoices) {
    const choices = [p.answer.choice, ...p.answer.additionalChoices];
    const choiceCount = p.problem?.choices?.length;
    if (p.format !== 'choice' || choiceCount == null || p.answer.choice == null)
      out.push('복수정답은 선택지가 있는 선택형 문항에만 기록할 수 있음');
    else if (p.answer.additionalChoices.some((choice) => choice > choiceCount))
      out.push('추가 정답 번호가 선택지 개수를 벗어남');
    if (new Set(choices).size !== choices.length) out.push('복수정답 번호가 중복됨');
  }


  for (const key of Object.keys(p.choiceNotes ?? {})) {
    const n = Number(key);
    if (p.format !== 'choice') out.push('선택형이 아닌데 선택지 오답 이유(choiceNotes)가 있음');
    else if (p.problem?.choices && n > p.problem.choices.length) out.push(`오답 이유 번호(${n})가 선택지 개수를 벗어남`);
    else if (n === p.answer.choice || p.answer.additionalChoices?.includes(n)) out.push(`정답 ${n}번에 오답 이유가 있음`);
  }

  if (exam?.solutionOnly) {
    if (p.problem || p.translation) out.push('자체 해설 전용 회차에는 원문과 전체 해석을 싣지 않음');
    if (!exam.paperUrl) out.push('자체 해설 전용 회차의 공식 문제지 링크 없음');
    if (p.answerOnly || (p.format === 'choice' && (p.answer.choice == null || p.answer.value !== '①②③④⑤'[p.answer.choice - 1])))
      out.push('자체 해설 전용 문항에는 풀이와 공식 정답이 필요');
  } else if (!p.problem) out.push('문제 본문(problem) 없음');
  else {
    if (p.format === 'choice' && !p.problem.choices) out.push('선택형인데 선택지(problem.choices) 없음');
    if (p.answer.choice != null && p.problem.choices && p.answer.choice > p.problem.choices.length)
      out.push('정답 선택지 번호가 선택지 개수를 벗어남');
    if (p.format === 'short' && p.problem.choices) out.push('단답형인데 선택지가 있음');
    const picked = p.answer.choice != null ? p.problem.choices?.[p.answer.choice - 1] : undefined;
    if (picked != null && bare(picked) !== bare(p.answer.value))
      out.push(`정답 값(${p.answer.value})과 ${p.answer.choice}번 선택지(${picked})가 다름`);
  }

  const missing = missingBogi(p.problem);
  if (missing.length) out.push(`<보기> 문장이 화면에 없음: ${missing.join(', ')}`);

  const pr = p.problem;
  const problemText = pr
    ? [pr.body, pr.middle ?? '', pr.after ?? '', ...(pr.conditions ?? []), ...(pr.conditions2 ?? []), ...(pr.choices ?? [])]
    : [];
  const text = [...problemText, p.translation ?? '', p.hint ?? '', p.firstIdea ?? '', ...(p.steps ?? []).flatMap((s) => [s.title, s.body, s.why]), ...(p.pitfalls ?? []), ...Object.values(p.choiceNotes ?? {}), p.answer.value];
  if (pr?.passageOnly && !pr.passage) out.push('passageOnly인데 문항 이미지(problem.passage) 없음');
  if (pr?.questionImage && (!pr.passage || pr.passageOnly)) out.push('questionImage는 공통 지문(problem.passage)과 함께 쓰고 passageOnly와 겹치지 않아야 함');
  if ([...problemText, pr?.boxTitle ?? '', pr?.boxTitle2 ?? ''].some((t) => POPUP_NOTICE.test(t))) out.push('화면에 없는 팝업을 안내하는 문구가 있음(이미지는 본문에 바로 보임)');
  if (text.some((t) => TODO.test(t))) out.push('본문에 TODO가 남아 있음');
  if (p.changelog.length === 0) out.push('수정 기록(changelog) 없음');
  return out;
}

export const problemSchema = problemFields.superRefine((p, ctx) => {
  if (p.status !== 'published') return;
  for (const message of publishBlockers(p)) ctx.addIssue({ code: z.ZodIssueCode.custom, message: `공개 불가: ${message}` });
});
