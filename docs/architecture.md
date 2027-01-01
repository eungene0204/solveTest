# 설계 (아키텍처)

코드가 어떻게 짜여 있고 데이터가 어떻게 흐르는지. 요구사항은 `docs/prd.md`, 결정 이유는 `docs/adr/`.

## 한눈에

```
content/problems/*.yaml ──┐
src/figures/*.svg ────────┤   Next.js 정적 export        정적 호스팅
src/lib/exams.ts ─────────┼──▶  zod 스키마 검사   ──▶  out/   ──▶  (서버·DB 없음)
                          │     공개 조건 검사
                          │     KaTeX 서버 렌더링
                          └──   페이지 생성
```

문항 콘텐츠는 저장소 안의 파일이다. 빌드가검수 게이트이며 문의 게시판은 Vercel 함수와 Neon 데이터베이스를 사용한다.

## 빌드 모드

| 명령 | `PREVIEW` | 페이지 대상 | 검색 노출 |
| - | - | - | - |
| `npm run dev` | true | 초안 + 공개 + 공개 중지 | 전부 noindex |
| `npm run build:preview` | true | 같음 (휴대전화 검수용 배포) | 전부 noindex, robots 전체 차단 |
| `npm run build` | false | 공개 + 공개 중지 | 공개 문항만 색인·사이트맵 |

배포 빌드에서 **초안은 페이지 자체가 생기지 않는다.** 미리보기 모드에서만 공개 전 확인 항목 배너가 보인다.

## 디렉터리

| 위치 | 역할 |
| - | - |
| `content/problems/<id>.yaml` | 문항 하나 = 파일 하나. id = `<학년도>-<시험>-<과목>-<번호>` |
| `src/lib/schema.ts` | 문항 스키마, 검수 단계, **`publishBlockers`(공개 조건의 유일한 기준)** |
| `src/lib/exams.ts` | 회차 등록부: 문항 수, 공식 문제지·정답표 링크, 이용 조건 기록(`rights`), 주소·제목 헬퍼 |
| `src/lib/problems.ts` | YAML을 읽어 `problemSchema`로 검증(실패 시 빌드 중단), 목록 노출(`isListed`)·페이지 생성(`hasPage`) 규칙, 그림 SVG 읽기 |
| `src/lib/meta.ts` | 페이지 `<head>` 메타데이터(`pageMeta`): 제목, canonical, noindex(미리보기는 전부) |
| `src/lib/query.ts` | 검색어 해석(NFKC, 연도·시험·번호 표현)과 검색 |
| `src/lib/markdown.ts` | 마크다운 + KaTeX 렌더링. 수식 오류는 빌드 실패 |
| `src/lib/track.ts` | 측정 이벤트(dataLayer). 두 번째 문항 열람 판정 |
| `src/figures/<id>.svg` | 문제 그림. 문항 페이지에 인라인으로 삽입 |
| `src/app/layout.tsx` | 공통 머리글·바닥글, KaTeX·전역 CSS, 측정 시작 |
| `src/app/[kind]/[year]/page.tsx` | 학년도별 시험 페이지에서 등록된 영역 목록을 보여준다. 예를 들어 `/suneung/2027/`에서 수학 공통으로 이동한다. |
| `src/app/[kind]/[year]/[subject]/[[...number]]/` | `page.tsx`가 주소를 보고 `ExamView`(영역별 문항 목록) 또는 `ProblemView`(문항 페이지)로 나눈다. |
| `src/app/search/` | 검색. 색인은 빌드 시 페이지에 넣고 `SearchResults`(클라이언트)가 `?q=`를 해석 |
| `src/app/console/`, `api/reports.js` | 문항 오류 신고 접수와 운영자 전용 목록. DB 스키마는 `scripts/reports/schema.sql` |
| `src/app/contact/`, `api/board.js` | 공개 문의·답변 화면과 Vercel 함수. DB 스키마는 `scripts/board/schema.sql` |
| `src/app/sitemap.ts`, `robots.ts`, `not-found.tsx` | 공개 문항 기준 사이트맵, 모드별 robots, 404 |
| `src/app/feed.xml/route.ts`, `src/lib/feed.ts` | 새로 공개된 문항 페이지 RSS (최근 100개, 미리보기 빌드는 빈 피드) |
| `src/components/` | `ReportForm`·`AdSlot`·`Tracking`·`OpenSolutionOnHash`(클라이언트), `SearchForm`(헤더에만 하나, `?q=`를 읽어 채움) |
| `scripts/` | 초안 생성(`new`), 원문 대조 이미지 생성(`crop`, macOS PDFKit) |
| `tests/` | 검색어 해석, 공개 조건 (Vitest) |

## 데이터 모델 (문항)

필드 정의와 주석은 `src/lib/schema.ts`가 원본이다. 주요 묶음:

- **식별**: `exam {year, kind, subject, part}`, `number`, `paperType`(odd/even), `paperPage`
- **문제 본문**: `problem {body, figure?, conditions?, boxTitle?, middle?, conditions2?, after?, choices?}` → 화면 순서도 이 순서
- **정답**: `format`(choice/short), `answer {value, choice?, choiceOtherPaper?}`
- **해설**: `hint`, `firstIdea`, `steps[] {title, body, why}`, `pitfalls[]`, `choiceNotes{번호: 이유}`, `concepts[]`(2015·2022 과목명), `related[]`
- **운영**: `status`(draft/published/withdrawn), `difficulty`, `reviews[]`, `changelog[]`, `minutes`

## 공개 조건 (게이트)

`publishBlockers(p)`가 사유 목록을 돌려준다. `status: published`면 스키마의 `superRefine`이 이 목록을 빌드 오류로 바꾸고, 미리보기에서는 같은 목록을 배너로 보여준다. 검사 항목:

- 검수 기록: 정답 대조, 풀이 검수, 모바일 미리보기 (+ 고난도는 독립 재풀이)
- 회차 등록 여부, 회차의 공식 문제지 링크, 번호 범위
- 형식 일관성: 선택형의 정답 번호·선택지 5개, 정답 값과 해당 선택지 일치
- 문제 본문 존재, 본문·해설에 TODO 없음, 수정 기록 존재

## 문항 페이지 구성

제목·메타 → **문제 본문과 출처** → 개념 태그 → 힌트(접힘) → 첫 발상(기본 노출) → 풀이(접힘, 단계) → 정답(접힘) → 자주 틀리는 지점 → 오답 선택지(풀이 안) → 광고 → 관련 기출 → 앞뒤 문항 → 오류 신고 → 검수·수정 기록.
공식 문제지와 정답표 링크는 과목별 문항 목록에서 제공한다.
공개 중지 문항은 같은 주소에 “수정 중” 안내만 남기고 해설·광고를 숨긴다. 정답만 제공하는 문항도 광고를 제외한다. AdSense 소유권 확인은 공통 메타 태그와 ads.txt로 제공하며, 광고 스크립트는 광고가 활성화된 풀이 문항에서만 불러온다.

## 외부 연결 (환경변수, `.env.example`)

| 변수 | 용도 | 현재 |
| - | - | - |
| `SITE_URL` | canonical, 사이트맵 | `https://www.examatlas.study` |
| `PUBLIC_REPORT_ENDPOINT` | 오류 신고 POST(JSON) 수신처 재정의 | 기본값 `/api/reports` |
| `REPORT_CONSOLE_TOKEN` | 오류 신고 목록 조회용 운영자 토큰 | Vercel 서버 환경변수로 설정 |
| `DATABASE_URL`, `BOARD_RATE_SECRET` | 문의·오류 신고 DB 연결과 등록 횟수 제한 | Vercel 환경변수로 설정 |
| `PUBLIC_ADSENSE_CLIENT`, `PUBLIC_ADSENSE_SLOT` | 광고 | 미설정 → 광고 없음 |

공개 빌드의 공통 `<head>`에 Google 태그 관리자(`GTM-WLKWHH3N`)를 설치한다. `track.ts`는 `window.dataLayer`에 이벤트를 전달하며, 실제 분석 수집은 컨테이너에서 태그와 트리거를 설정해야 시작된다.

게시판 글과 답변은 모두 공개되며, 새 글과 답변의 삭제 비밀번호는 개별 salt를 적용한 scrypt 해시로 저장한다. 비밀번호 기능 도입 전의 글은 작성자가 직접 삭제할 수 없다. 운영자는 Neon 콘솔에서 `board_posts` 또는 `board_replies`의 해당 행을 삭제할 수 있다. 글을 삭제하면 답변도 삭제된다. 미리보기와 운영 배포는 현재 같은 데이터베이스를 사용한다. 스키마 변경 시 `scripts/board/schema.sql`을 DB에 적용한다.

오류 신고를 활성화하려면 기존 Neon DB에 `scripts/reports/schema.sql`을 적용하고, `openssl rand -hex 32`로 생성한 토큰을 Vercel의 `REPORT_CONSOLE_TOKEN`에 설정한 뒤 배포한다. 운영자는 `/console/`에서 해당 토큰을 입력해 접수된 신고를 볼 수 있다. 토큰은 화면을 열어 둔 동안 메모리에만 남는다. 기본 수신처는 IP별로 UTC 하루에 10건까지 접수한다. 신고에는 문항 ID, 경로, 유형, 설명, 접수 시각만 저장하고 요청 제한에는 일별로 생성한 IP 해시를 사용한다.

## 확장 지점

- **새 회차**: `exams.ts`의 `EXAMS`에 추가 → `npm run new -- <학년도> <번호>`.
- **새 시험 종류·과목**: `EXAM_KINDS`/`SUBJECTS`/`PARTS`와 라벨, `query.ts`의 시험 표현을 함께 확장.
- **선택과목·2028 체제**: `part`와 개념 태그의 `course2022`로 구분한다.
