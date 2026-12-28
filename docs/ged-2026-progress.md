# 2026년도 검정고시 추가 업로드 진행 (2026-12-29 시작)

우리에게 있던 것은 제1회 중졸·고졸뿐이었다. 사용자 요청: 나머지도 모두 올린다.

| 묶음 | 상태 |
|---|---|
| 제2회 고졸: 사회·과학·한국사·도덕·기술가정·체육·음악·미술 (200문항) | 완료 |
| 제2회 고졸: 국어·영어·수학 (70문항) | 완료 |
| 제2회 중졸: 사회·과학·도덕·기술가정·체육·음악·미술·정보 (200문항) | 완료 |
| 제2회 중졸: 국어·영어·수학 (70문항) | 남음 |
| 제1회 초졸 10과목 (245문항) | 남음 |
| 제2회 초졸 10과목 (245문항) | 남음 |

## 원자료

평가원 게시판 `boardID=1500211`(m=030305). 4월에 올린 제1회 글도 파일명이 "2차시험"이라 회차는 PDF 표지로 확인한다. 4월 글이 제1회(초졸 1회 포함), 8월 13일 글이 제2회다.
문제지·정답표의 `fileSeq`는 `view.do?boardID=1500211&boardSeq=<글번호>&lev=0&m=030305&s=kice`의 `fn_fileDown('…')`에서 얻는다(고졸 2회는 5100926~5100935). 고졸 2회 정답표는 `.cache/papers/2026-ged-high-2-key.pdf`.
PDF는 `.cache/papers/2026-<kind>-<과목>.pdf`에 둔다.

제2회 중졸: 문제지·정답표(`.cache/papers/2026-ged-middle-2-*.pdf`, `-key.pdf`)는 내려받았고 국어·영어·수학의 `segment.py`와 쪽 이미지(`.cache/ged/pages/m2-{korean,math,english}-*.png`)까지 만들었다.
fileSeq: 정답표 `07e203b7b04888315c0030f5d15225be`, 국어 `c1e724cfcebc8cf790f113f34577856b`, 수학 `950e65df32ed247442a57e9067cc23cf`, 영어 `ac187a766d58538cff28d00c9d61084c`.
수학 8·9·10·18번은 `segment.py`가 선택지 4개를 못 읽어 원고의 `choices`로 넣는다. `query.ts` 검색 패턴은 추가했다.
375px 검사는 `PLAYWRIGHT_MODULE=/Users/eugene/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs npm run overflow -- <id …>` (build:preview 뒤).

## 절차 (과목 묶음마다)

1. `python3 -I scripts/ged/segment.py <high|middle|elem> <1|2> <과목> <정답표.pdf>`
2. `swift scripts/ged/pages.swift <pdf> .cache/ged/pages/<이름>` 후 `node scripts/view-image.mjs --max 1200 …`(`npm run view`는 서버를 띄우는 다른 명령)로 쪽을 한 번 읽고 정답을 먼저 판단한다.
3. 원고 `.cache/ged/<kind>-<과목>.content.json`을 쓰고 `python3 -I scripts/ged/build.py <level> <회> <과목> <날짜>`
4. `src/lib/exams.ts`의 `gedExams(...)`에 과목 추가 → `npm run crop -- <id …>` → `node scripts/ged/sheet.mjs <접두어>`로 전 문항 확인
5. 네 가지 검사와 375px 넘침 검사 후 커밋

새 kind(`ged-elem-*`, `ged-middle-2`)를 처음 올릴 때 `src/lib/query.ts`에 검색 패턴을 더한다. 초졸은 과목 `practical`(실과)과 과목 구성(`[kind]/[year]/page.tsx`)을 추가해야 한다.
