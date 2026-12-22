# 다풀어

수험생이 막힌 기출문항을 검색해 힌트와 검수된 풀이를 바로 보는 무료·무로그인 정적 사이트. 범위는 최근 5년(2023~2027학년도) 수능 수학 공통 110문항. 사용자와의 대화·문서·커밋 메시지는 한국어로 쓴다.

## 문서 지도

작업 전에 해당하는 문서를 읽는다.

- **무엇을 만드나·범위 판단** → `docs/prd.md` (요구사항 ID: FR-xx, NFR-xx)
- **코드 구조·데이터 흐름** → `docs/architecture.md`
- **"왜 이렇게 했지?"** → `docs/adr/` (뒤집기 전에 반드시 읽는다)
- **용어** → `GLOSSARY.md` (회차, 문항, 홀수형, 첫 발상, 공개 조건…)
- **해설·문제 본문 작성, 발행 흐름** → `docs/content-guide.md`
- **지금 어느 단계인가·다음 할 일** → `docs/roadmap.md`, 파일럿 세부는 `docs/pilot.md`, 사람 검수는 `docs/review-sheet.md`

명령은 `package.json` scripts가 기준이다.

## 작업 규칙

- **완료 기준**: `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 네 개가 모두 통과하고, 바꾼 문항 페이지를 375px 폭에서 확인해 가로 넘침이 없어야 끝난 것이다.
- **자동 커밋**: 작업에 필요한 검증을 마치면 최종 응답 전에 이번 작업에서 변경한 내용만 스테이징하고 한국어 메시지로 로컬 커밋한다. 커밋 해시를 확인해 최종 응답에 적는다. 커밋까지만 하고 푸시·배포는 하지 않는다.
- **배포**: 사용자가 요청할 때만 푸시·배포한다. 배포하기 전에 항상 푸시한다. 운영 배포는 `npm run deploy`로만 한다(현재 브랜치를 푸시한 뒤 그 커밋만 Vercel에 올린다). `vercel deploy`를 직접 실행하지 않는다. 빌드·저장공간 비용 때문에 문항 묶음마다 배포하지 않고 모아서 하루 1~2번만 한다. GitHub 푸시의 자동 빌드는 `vercel.json`에서 꺼 두었다.
- **문항 콘텐츠**: `content/problems/<id>.yaml` 한 파일이 한 문항이다. 공개 조건은 `src/lib/schema.ts`의 `publishBlockers`가 유일한 기준이며, 조건을 우회하지 말고 빠진 검수 기록을 채운다. 공식 문제지 주소를 구하지 못한 회차는 사용자가 정한 경우에만 `exams.ts`의 `noOfficialPaper`로 `paperUrl` 요구를 면제한다.
- **문항 작업 전반**(본문 옮기기·해설·검수·업로드): Claude와 Codex는 저장소의 [low-token-verification](.claude/skills/low-token-verification/SKILL.md)을 적용한다. 새 문항 발행에는 아래 발행 스킬도 적용한다.
- **검수**: 작성과 분리된 절차로 수행한다(ADR 0006, 절차는 `docs/review-sheet.md`). `by`에는 실제로 검수한 주체(Codex·Claude·사람 등)를, `note`에는 방법을 적는다. 독립 재풀이는 해설을 보지 않은 새 맥락에서 푼 것만 인정한다.
- **문제 본문**: 새 문항은 모두 공식 PDF 크롭으로 보여준다. 단독 문항은 `passageOnly`, 지문을 함께 쓰는 문항은 지문 크롭과 `questionImage`다(ADR 0007). 절차는 `.agents/skills/solvetest-publish-problems/SKILL.md`에 있다. 이미 공개된 텍스트·SVG 문항은 사용자가 요청할 때 바꾼다.
- **공식 자료 링크**: 모든 시험의 문항 상세 화면에는 공식 문제지·정답표 링크를 넣지 않는다. 링크는 회차·과목 목록에 둔다.
- **긴 별도 줄 수식**: 375px에서 넘치면 `aligned`로 나눈다.
- **정답이 의심되면** 즉시 사용자에게 알리고, 공개된 문항이면 `status: withdrawn`을 제안한다.

## 함정

- Next.js 16 정적 export(`output: 'export'`)다(ADR 0005). 서버가 필요한 기능(Route Handler의 Request, cookies, rewrites, Server Actions, ISR)은 쓸 수 없다. 메이저 업그레이드는 사용자 요청이 있을 때만.
- 동적 경로의 `generateStaticParams()`가 빈 배열이면 `next build`가 실패한다. 회차 목록과 문항 페이지를 `[[...number]]` 하나로 묶은 이유다. 경로를 새로 나눌 때 공개 문항 0개인 공개 빌드에서도 통과하는지 확인한다.
- 환경변수는 서버 컴포넌트에서 빌드 시점에 읽어 클라이언트 컴포넌트에 props로 넘긴다. 클라이언트 컴포넌트에서 `process.env`를 직접 읽지 않는다.
- 평가원 정답표 링크는 공개 가채점본이다. 확정 정답 발표 후 재대조가 필요하다(`docs/roadmap.md`).
- 평가원에 이용 허락 문의는 하지 않기로 했다. 다시 제안하지 않는다.

## Gotchas

실패 기록 전체는 `docs/gotchas.md`에 있다. 매 턴 맥락에 실리지 않도록 이 파일에는 적지 않는다.

- 작업 전에 관련 키워드로 검색해 해당 줄만 읽는다: `rg -n "SVG|375px" docs/gotchas.md`
- 새 기록은 `docs/gotchas.md` 맨 위에 같은 한 줄 형식으로 추가한다(Codex 전역 지침의 "프로젝트 Gotchas"도 이 파일을 가리킨다).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
