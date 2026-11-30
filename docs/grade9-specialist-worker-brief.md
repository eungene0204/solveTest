# 9급 전문과목 작성·검수 작업자 지침

프로젝트: `/Users/eugene/nullSpace/solveTest`. 대화·문서는 한국어. 먼저 `AGENTS.md`(=CLAUDE.md), `docs/content-guide.md`, `docs/review-sheet.md`, `docs/adr/0006*`, `docs/adr/0007*`을 읽고, 공개된 예시 `content/problems/2026-grade9-history-5.yaml`·`2026-grade9-english-6.yaml`의 형식을 따른다.

## 절대 규칙
- 커밋·푸시·배포·`npm run build*`·`next dev` 실행 금지(총괄만 빌드한다). `src/lib/*`, `src/app/*`, `src/styles/*`, 다른 작업조 파일 수정 금지. 맡은 과목의 `content/problems/2026-grade9-<키>-<번호>.yaml`과 `src/figures/2026-grade9-<키>-<번호>.svg`만 만든다.
- 공개 상태로 바꾸지 않는다. `status: draft`로 두고 `reviews`는 비워 둔다(검수는 별도 단계).
- `answerOnly` 금지. 원문을 그대로 전사한다(본문·선택지 4개·기호·표·그림·밑줄 `⟪ ⟫`). 전체 문제 캡처를 화면에 쓰지 않는다. 그림·회로·도표·구조도는 SVG(`currentColor`)로 다시 그려 `figure:`/`boxFigure:`로 연결. 표는 마크다운 표 또는 상자 항목으로. 식은 KaTeX(`$..$`, YAML `|` 블록). 선택지에 식이 있으면 `$..$`.
- 다른 사이트 해설 복사 금지. 풀이는 원문으로 직접 푼다. 법률·제도 문항은 시험일(2026-04-04) 기준 법령·제도로 판단하고, 근거 조문/출처를 풀이에 쓴다. 필요하면 공식 1차자료(국가법령정보센터 law.go.kr 등)를 WebFetch/WebSearch로 확인. 불확실하면 `status: draft` 유지하고 보류 사유를 보고한다.
- 정답은 `.cache/papers/2026-grade9-key.pdf`/`.txt`(공식 최종정답표, 해당 과목 가책형)에서 직접 읽고, 풀이로 도출한 답과 비교한다. 다르면 즉시 보고(날조 금지). `.cache/grade9-specialist-manifest.json`의 `answers`(order·label로 조회)와도 대조한다.

## 입력 자료
- 원문: `.cache/papers/2026-grade9-<키>.pdf`, 텍스트 `…-<키>-columns.txt`(단 구분), 쪽별 PNG `…-<키>-p<쪽>.png`(Read로 열어 눈으로 본다). 텍스트 레이어는 기호·표·그림이 빠지므로 PNG로 반드시 대조한다.

## 문항 YAML (예시 파일과 같은 구조)
`exam: {year: 2026, kind: grade9, subject: <키>, part: elective}`, `number`, `paperType: ga`, `paperPage`, `format: choice`, `problem: {body, figure?, conditions?, choices(4개), …}`, `answer: {value: <정답 선택지 문자열>, choice: N}`, `status: draft`, `difficulty`(easy/standard/hard, 정직하게), `concepts: [{label, course2015: <과목명>}]`, `hint`(정답·핵심값 노출 금지), `firstIdea`, `steps`(각 title/body/why, why는 "계산하면" 금지), `pitfalls`(그 문항의 구체적 오답 함정), `related`(실제 연결되는 같은 과목 id만, 없으면 `[]`), `reviews: []`, `changelog: []`.
- 풀이는 한 문항당 2~4단계, 모바일에서 읽기 쉽게. 선택지 오답마다 왜 틀린지 한 줄(법률·이론 문항은 특히). 계산 문항은 단계별 식과 단위.
- 문장 속 `<`는 `\\<` 등으로 이스케이프, 들여쓰기는 NBSP, `N.`로 시작하는 줄 주의(마크다운 목록 변환).
- 작성 후 `node -e`로 YAML 파싱(예: `npx tsx` 불가하면 python `yaml.safe_load`)해 문법 오류가 없는지 확인한다. 계산·논리로 확인할 수 있는 문항은 파이썬으로 교차 계산한다.

## 보고
`docs/grade9-specialist-progress.md`는 총괄만 수정한다. 작성이 끝나면 과목별로 작성 문항 수, 난이도 분포, 정답 불일치 의심, 보류 문항과 정확한 사유, 그림 SVG 목록을 간결히 보고한다.
