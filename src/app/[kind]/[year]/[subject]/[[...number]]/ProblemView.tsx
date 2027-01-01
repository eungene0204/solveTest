import { notFound } from 'next/navigation';
import AdSlot from '../../../../../components/AdSlot';
import Breadcrumbs from '../../../../../components/Breadcrumbs';
import JsonLd from '../../../../../components/JsonLd';
import OfficialProblemPage from '../../../../../components/OfficialProblemPage';
import OpenSolutionOnHash from '../../../../../components/OpenSolutionOnHash';
import { CONCEPT_NOTES } from '../../../../../lib/editorial';
import { isIndexable } from '../../../../../lib/indexing';
import { relatedProblems } from '../../../../../lib/related';
import ReportForm from '../../../../../components/ReportForm';
import { examPath, examYearPath, examYearTitle, areaLabel, findExam, KIND_LABEL, SUBJECT_LABEL, yearLabel, isCalendarYearExam, isHistExam, isSchoolSeptExam, problemNumberLabel, isNineExam } from '../../../../../lib/exams';
import { renderInline, renderMarkdown } from '../../../../../lib/markdown';
import { pageMeta, SITE_URL } from '../../../../../lib/meta';
import { SITE_NAME } from '../../../../../site';
import { allProblems, figureSvg, hasPage, inExam, isListed, passageSrc, PREVIEW, titleOf, urlOf, type Problem } from '../../../../../lib/problems';
import { publishBlockers } from '../../../../../lib/schema';

export type ProblemParams = { kind: string; year: string; subject: string; number: string };

const CIRCLED = ['①', '②', '③', '④', '⑤'];
/** "(가) 내용", "ㄱ. 내용", "• 내용" → 라벨과 내용으로 나눈다. */
const splitCondition = (src: string) => {
  // 라벨은 (가)·(1)·(Manon)처럼 짧다. "(그림: …)" 같은 긴 괄호 설명을 줄바꿈 없는 라벨로 잡지 않도록 제한한다.
  const m = src.match(/^\s*(\([^)]{1,4}\)|\([A-Za-z]{1,12}\)|[ㄱ-ㅎ]\.|•)\s*([\s\S]*)$/);
  return m ? { label: m[1], body: m[2] } : { label: '', body: src };
};

/** 문제 본문의 테두리 상자 (조건, <보기>, 증명 과정 등) */
function ConditionBox({ items, title, figure }: { items: string[]; title?: string; figure?: string }) {
  return (
    <div className={title ? 'problem-conditions titled' : 'problem-conditions'}>
      {title && <div className="box-title">&lt;{title}&gt;</div>}
      {figure && <div className="problem-figure" {...html(figureSvg(figure))} />}
      {items.map((c, i) => {
        const { label, body } = splitCondition(c);
        return (
          <div className="cond" key={i}>
            {label && <span className="cond-label">{label}</span>}
            <div {...html(renderMarkdown(body))} />
          </div>
        );
      })}
    </div>
  );
}
const fmt = (x: Date) => x.toISOString().slice(0, 10);
/** 문항 번호를 첫 문단 안에 넣어 본문과 같은 기준선에 놓는다. 큰 수식(분수·lim)이 있는 줄에서도 번호가 위로 뜨지 않는다. */
/** 선택지가 화면에서 차지할 대략의 글자 수. 분수는 분자·분모 중 긴 쪽만, 나머지는 LaTeX 명령·괄호·$를 뺀 길이로 어림한다. */
const choiceLength = (c: string) =>
  c
    .replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, n: string, d: string) => (n.length >= d.length ? n : d))
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}$\s]/g, '').length;

const withNumber = (n: number, body: string) => {
  const no = `<span class="problem-no">${n}.</span> `;
  return body.startsWith('<p>') ? `<p>${no}${body.slice(3)}` : `<p>${no}</p>${body}`;
};
/** 빌드 시점에 렌더링한 HTML(마크다운·KaTeX·SVG)을 넣는다. 원시 HTML은 renderMarkdown 단계에서 이미 막혀 있다. */
const html = (__html: string) => ({ dangerouslySetInnerHTML: { __html } });

/** 색인·관련 기출이 같은 배열을 재사용하게 해 2만 쪽 빌드가 느려지지 않게 한다. */
let listedCache: WeakMap<Problem[], Problem[]> | undefined;

export function problemStaticParams(): ProblemParams[] {
  return allProblems()
    .filter(hasPage)
    .map((p) => ({
      kind: p.data.exam.kind,
      year: String(p.data.exam.year),
      subject: p.data.exam.subject,
      number: String(p.data.number),
    }));
}

function load(params: ProblemParams): Problem {
  const problem = allProblems().find(
    (p) =>
      hasPage(p) &&
      p.data.exam.kind === params.kind &&
      String(p.data.exam.year) === params.year &&
      p.data.exam.subject === params.subject &&
      String(p.data.number) === params.number,
  );
  if (!problem) notFound();
  return problem;
}

export function problemMetadata(params: ProblemParams) {
  const problem = load(params);
  const title = titleOf(problem);
  const { answerOnly, status } = problem.data;
  return pageMeta({
    title: `${title} ${answerOnly ? '듣기 문제와 정답' : '풀이'}`,
    description: status === 'withdrawn' ? `${title} 풀이는 수정 중입니다.`
      : answerOnly ? `${title} 듣기 문항의 문제와 공식 정답을 확인할 수 있습니다.`
        : `${title} 기출문제와 힌트, 단계별 풀이를 확인할 수 있습니다.`,
    path: urlOf(problem),
    noindex: !isIndexable(problem),
    type: 'article',
  });
}

export default function ProblemView({ params }: { params: ProblemParams }) {
  const problem = load(params);
  const d = problem.data;
  const exam = findExam(d.exam)!;
  const title = titleOf(problem);
  const withdrawn = d.status === 'withdrawn';
  const published = d.status === 'published';

  const all = allProblems();
  const list = (listedCache ??= new WeakMap()).get(all) ?? all.filter(isListed);
  listedCache.set(all, list);
  const siblings = inExam(list, exam).sort((a, b) => a.data.number - b.data.number);
  const prev = siblings.filter((p) => p.data.number < d.number).at(-1);
  const next = siblings.find((p) => p.data.number > d.number);
  const related = relatedProblems(problem, list);
  const notes = d.exam.subject.startsWith('math') ? d.concepts.filter((c) => CONCEPT_NOTES[c.label]) : [];

  const blockers = PREVIEW && !published ? publishBlockers(d) : [];
  const essayUniversity = d.exam.kind === 'skku-mock' ? '성균관대학교'
    : d.exam.kind === 'sogang-mock' ? '서강대학교'
    : d.exam.kind === 'sookmyung-mock' ? '숙명여자대학교' : undefined;
  const numberLabel = problemNumberLabel(d.exam, d.number);
  const inlinePaperUrl = exam.inlinePaperUrl ?? (exam.paperUrl?.endsWith('.pdf') ? exam.paperUrl : undefined);
  const noPaperType = d.paperType === 'shared' || d.exam.kind === 'sogang-mock' || isCalendarYearExam(d.exam.kind) || d.exam.kind === 'june' || d.exam.kind === 'sept';
  const paperTypeLabel = d.paperType === 'ga' ? '가책형' : d.paperType === 'na' ? '나책형' : d.paperType === 'b' ? 'B책형' : d.paperType === 'd' ? 'D책형' : noPaperType ? '' : d.paperType === 'odd' ? '홀수형' : '짝수형';
  const otherPaperLabel = d.paperType === 'odd' ? '짝수형' : '홀수형';
  const formatLabel = essayUniversity ? '논술형' : d.format === 'choice' ? `${d.problem?.choices?.length ?? 5}지선다형` : '단답형';
  const lastReviewed = d.reviews.map((r) => r.date).sort((a, b) => +b - +a)[0];
  const pr = d.problem;

  const adClient = process.env.PUBLIC_ADSENSE_CLIENT;
  const adSlot = process.env.PUBLIC_ADSENSE_SLOT;
  const showAd = published && !d.answerOnly && !PREVIEW && adClient && adSlot;

  const modified = d.changelog.map(({ date }) => date).sort((a, b) => +b - +a)[0];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${title} 풀이`,
    url: new URL(urlOf(problem), SITE_URL).href,
    inLanguage: 'ko',
    publisher: { '@type': 'Organization', name: SITE_NAME, url: new URL('/', SITE_URL).href },
    learningResourceType: '단계별 풀이',
    citation: [exam.paperUrl, exam.answerKeyUrl].filter(Boolean),
    dateModified: modified ? fmt(modified) : undefined,
  };

  const answer = (
    <>
      <p className="answer">
        <strong>{essayUniversity ? '답안의 핵심' : '정답'}</strong>{' '}
        {d.format === 'choice' && d.answer.choice != null ? (
          <>
            {paperTypeLabel && `${paperTypeLabel} `}{CIRCLED[d.answer.choice - 1]}
            {d.answer.additionalChoices
              ? <>{d.answer.additionalChoices.map((choice) => `, ${CIRCLED[choice - 1]}`).join('')} ({d.answer.additionalChoices.length + 1 === d.problem?.choices?.length ? '모두 정답 처리' : '복수정답'})</>
              : d.answer.value !== CIRCLED[d.answer.choice - 1] && <> <span {...html(renderInline(d.answer.value))} /></>}
          </>
        ) : (
          <span {...html(renderInline(d.answer.value))} />
        )}
      </p>
      {d.format === 'choice' && d.answer.choiceOtherPaper != null && (
        <p className="small muted">
          {otherPaperLabel}은 {CIRCLED[d.answer.choiceOtherPaper - 1]}번입니다.{!exam.solutionOnly && ' 값으로 확인하세요.'}
        </p>
      )}
    </>
  );

  const pitfalls = d.pitfalls && (
    <>
      <h2 className="solution-heading">자주 틀리는 지점</h2>
      <div className="pitfalls">
        <ul>
          {d.pitfalls.map((p, i) => (
            <li key={i} {...html(renderInline(p))} />
          ))}
        </ul>
      </div>
    </>
  );

  const choiceNotes = d.choiceNotes && (
    <>
      <h2 className="solution-heading">오답 선택지가 틀린 이유</h2>
      {paperTypeLabel && <p className="small muted">선택지 번호는 {paperTypeLabel} 기준입니다.</p>}
      <dl className="choice-notes">
        {Object.entries(d.choiceNotes).map(([n, note]) => {
          const value = d.problem?.choices?.[Number(n) - 1];
          return (
            <div key={n}>
              <dt>
                {CIRCLED[Number(n) - 1]}
                {value && value !== CIRCLED[Number(n) - 1] && <> <span {...html(renderInline(value))} /></>}
              </dt>
              <dd {...html(renderInline(note))} />
            </div>
          );
        })}
      </dl>
    </>
  );

  // 개념 라벨은 정답을 드러낼 수 있어 풀이를 펼친 뒤(듣기는 정답 아래)에만 보인다.
  const tags = (
    <ul className="tags" aria-label="개념">
      {d.concepts.map((c) => (
        <li key={c.label}>{c.label}</li>
      ))}
    </ul>
  );

  return (
    <>
      {published && !PREVIEW && !d.answerOnly && <JsonLd data={jsonLd} />}

      {blockers.length > 0 && (
        <details className="banner">
          <summary>초안 · 공개 전 확인할 항목 {blockers.length}건</summary>
          <ul>
            {blockers.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </details>
      )}

      <article data-problem-id={problem.id}>
        <Breadcrumbs
          parents={[
            { label: examYearTitle(exam), href: examYearPath(exam) },
            { label: areaLabel(exam), href: examPath(exam) },
          ]}
          current={{ label: `${numberLabel}번`, href: urlOf(problem) }}
          indexable={published}
        />
        <h1>{title}</h1>
        <p className="muted small" style={{ margin: 0 }}>
          {yearLabel(d.exam)} · {KIND_LABEL[d.exam.kind]} · {areaLabel(d.exam)} · {numberLabel}번 · {formatLabel}
          {d.answerOnly && <span className="badge-listening">듣기</span>}
        </p>

        {exam.solutionOnly && (
          <p className="muted small">출처: {exam.kind === 'suneung' ? '한국교육과정평가원' : exam.kind === 'grade3-may' ? '경기도교육청 · EBSi' : (exam.kind === 'grade3-oct' || exam.kind === 'grade3-march' || exam.kind === 'grade1-march') ? '서울특별시교육청 · EBSi' : '인천광역시교육청 · EBSi'}. <a href={examPath(exam)}>{SUBJECT_LABEL[exam.subject]} 문항 목록</a>에서 공식 문제지의 {numberLabel}번을 확인하세요.</p>
        )}
        {exam.solutionOnly && inlinePaperUrl && d.paperPage && (
          <OfficialProblemPage key={title} url={inlinePaperUrl} zipEntry={exam.inlinePaperZipEntry} page={d.paperPage} number={numberLabel} crop={d.paperCrop} passages={d.passageCrops} />
        )}
        {pr && (
          <section className="problem" aria-label="문제">
            {pr.passage && pr.passageOnly && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="problem-passage" src={passageSrc(pr.passage)} alt={`${title} 문제 전체 (공식 문제지 일부)`} />
            )}
            {pr.passage && pr.questionImage && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="problem-passage" src={passageSrc(pr.passage)} alt={`${title} 지문 또는 자료 (공식 문제지 일부)`} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="problem-passage" src={passageSrc(`${problem.id}-question`)} alt={`${title} 발문과 선택지 (공식 문제지 일부)`} />
              </>
            )}
            <div className={pr.passageOnly || pr.questionImage ? 'sr-only' : undefined}>
              <div className="problem-text" {...html(essayUniversity ? renderMarkdown(pr.body) : withNumber(d.number, renderMarkdown(pr.body)))} />
              {pr.passage && !pr.passageOnly && !pr.questionImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="problem-passage"
                  src={passageSrc(pr.passage)}
                  alt={`${title} 지문 또는 자료 (공식 문제지 일부)`}
                />
              )}
              {pr.figure && <div className="problem-figure" {...html(figureSvg(pr.figure))} />}
              {(pr.conditions || pr.boxFigure) && (
                <ConditionBox items={pr.conditions ?? []} title={pr.boxTitle} figure={pr.boxFigure} />
              )}
              {pr.middle && <div className="problem-text" {...html(renderMarkdown(pr.middle))} />}
              {pr.middleFigure && <div className="problem-figure" {...html(figureSvg(pr.middleFigure))} />}
              {pr.conditions2 && <ConditionBox items={pr.conditions2} title={pr.boxTitle2} />}
              {pr.after && <div className="problem-text" {...html(renderMarkdown(pr.after))} />}
              {pr.choices && (
                <ol className={pr.choices.some((c) => c.length > 10) ? 'choices choices-text' : pr.choices.some((c) => choiceLength(c) > 4) ? 'choices choices-wide' : 'choices'}>
                  {pr.choices.map((c, i) => (
                    <li key={i}>
                      <span className="choice-no">{CIRCLED[i]}</span>
                      {c !== CIRCLED[i] && <> <span {...html(renderInline(c))} /></>}
                    </li>
                  ))}
                </ol>
              )}
            </div>
            {d.exam.kind === 'grade1-march' && (
              <p className="problem-source">출처: 서울특별시교육청 · EBSi {examYearTitle(d.exam)} {areaLabel(d.exam)}</p>
            )}
            {d.exam.kind === 'grade1-june' && (
              <p className="problem-source">출처: 부산광역시교육청 · EBSi {examYearTitle(d.exam)} {areaLabel(d.exam)}</p>
            )}
            {!isSchoolSeptExam(d.exam.kind) && (
              <p className="problem-source">
              {essayUniversity
                ? <>출처: {essayUniversity} {yearLabel(d.exam)} 모의논술 {areaLabel(d.exam)}</>
                : isHistExam(d.exam.kind)
                ? <>출처: 국사편찬위원회 {yearLabel(d.exam)} {KIND_LABEL[d.exam.kind]}</>
                : isNineExam(d.exam.kind)
                  ? <>출처: 인사혁신처 {examYearTitle(d.exam)} {SUBJECT_LABEL[d.exam.subject]} {paperTypeLabel}</>
                  : <>출처: 한국교육과정평가원 {examYearTitle(d.exam)} {SUBJECT_LABEL[d.exam.subject]} 영역 {paperTypeLabel}</>}{pr.passage && (pr.passageOnly || pr.questionImage ? ' · 문제 이미지는 공식 문제지 일부' : ' · 지문은 공식 문제지 일부')}
              </p>
            )}
          </section>
        )}

        {withdrawn ? (
          <div className="card">
            <p>
              <strong>이 풀이는 수정 중입니다.</strong>
            </p>
            <p className="muted small">오류가 확인돼 공개를 잠시 중지했습니다. 검수한 수정본을 다시 올리겠습니다.</p>
          </div>
        ) : (
          <>
            {d.hint && (
              <details className="fold" data-track="hint_open">
                <summary>힌트 보기</summary>
                <div className="body" {...html(renderMarkdown(d.hint))} />
              </details>
            )}

            {d.translation && (
              <details className="fold" data-track="translation_open">
                <summary>해석 보기</summary>
                <div className="body" {...html(renderMarkdown(d.translation))} />
              </details>
            )}

            {!d.answerOnly && d.firstIdea && (
              <section className="first-idea">
                <h2>첫 발상</h2>
                <div {...html(renderMarkdown(d.firstIdea))} />
              </section>
            )}

            {d.answerOnly ? <>{answer}{pitfalls}{tags}</> : (
              <details className="fold" id="solution" data-track="solution_open">
                <summary>풀이 보기</summary>
                <div className="body">
                  {d.steps && (
                    <>
                      <h2 className="solution-heading">풀이</h2>
                      <ol className="steps">
                        {d.steps.map((s, i) => (
                          <li
                            className="step"
                            id={`step-${i + 1}`}
                            key={i}
                            {...html(
                              `<h3>${renderInline(s.title)}</h3>${renderMarkdown(s.body)}` +
                                `<div class="why"><strong>이렇게 하는 이유</strong> ${renderMarkdown(s.why)}</div>`,
                            )}
                          />
                        ))}
                      </ol>
                    </>
                  )}
                  {d.altSolution && (
                    <>
                      <h2 className="solution-heading">다른 풀이</h2>
                      <div {...html(renderMarkdown(d.altSolution))} />
                    </>
                  )}
                  {answer}
                  {d.checkMethod && (
                    <>
                      <h2 className="solution-heading">검산하기</h2>
                      <div {...html(renderMarkdown(d.checkMethod))} />
                    </>
                  )}
                  {pitfalls}
                  {choiceNotes}
                  {tags}
                  {notes.length > 0 && (
                    <>
                      <h2 className="solution-heading">쓰인 개념</h2>
                      <dl>
                        {notes.map(({ label }) => (
                          <div key={label}>
                            <dt><strong>{label}</strong></dt>
                            <dd>{CONCEPT_NOTES[label]}</dd>
                          </div>
                        ))}
                      </dl>
                    </>
                  )}
                </div>
              </details>
            )}

            {d.answerOnly && (
              <p className="small muted">듣기 문항은 평가원이 대본을 공개하지 않아 풀이를 싣지 않았습니다. 문제지와 공식 정답만 정리했습니다.</p>
            )}

            {showAd && <AdSlot client={adClient} slot={adSlot} />}

            {related.length > 0 && (
              <>
                <h2>이어서 볼 기출</h2>
                <ul className="stack" style={{ listStyle: 'none', padding: 0 }}>
                  {related.map((r) => (
                    <li className="card" key={r.id}>
                      <a href={urlOf(r)}>{titleOf(r)}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}

        <nav className="pager" aria-label="앞뒤 문항">
          {prev ? <a href={urlOf(prev)}>← {problemNumberLabel(d.exam, prev.data.number)}번</a> : <span>처음 문항</span>}
          {next ? (
            <a className="next" href={urlOf(next)}>
              {problemNumberLabel(d.exam, next.data.number)}번 →
            </a>
          ) : (
            <span className="next">마지막 문항</span>
          )}
        </nav>

        <ReportForm problemId={problem.id} endpoint={process.env.PUBLIC_REPORT_ENDPOINT || '/api/reports'} />

        {(lastReviewed || d.changelog.length > 0) && (
          <details className="fold">
            <summary>검수·수정 기록</summary>
            <div className="body small">
              {lastReviewed && <p>최근 검수: {fmt(lastReviewed)}</p>}
              <ul>
                {d.changelog.map((c, i) => (
                  <li key={i}>
                    {fmt(c.date)} · {c.note}
                  </li>
                ))}
              </ul>
            </div>
          </details>
        )}
      </article>
      <OpenSolutionOnHash />
    </>
  );
}
