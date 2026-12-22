# 2026학년도 9월 모의평가 남은 과목 진행

사용자 요청(2026-12-22): "2026학년도 9월 모의평가 문제를 올려줘". 배포는 요청받지 않았다.

## 상태

- [x] 동아시아사·세계사·정치와 법·경제·사회·문화 100문항 공개·커밋
- [x] 물리학Ⅱ·화학Ⅱ·생명과학Ⅱ·지구과학Ⅱ 80문항 공개·커밋
- [x] 제2외국어/한문 9과목 270문항 공개·커밋
- [x] 직업탐구 6과목 120문항 공개·커밋

## 이어 하는 법 (`/clear` 뒤에는 "docs/sept2026-progress.md 보고 이어서 해"라고 요청)

절차와 스크립트 설명은 `.cache/sept26s/README.md`. 과목마다 작성 에이전트 1개 → 다른 검수 에이전트 1개, 총괄이 발행·커밋한다.
다른 세션이 6월 모평을 같은 트리에서 작업 중이다(`src/lib/exams.ts` 공유).

## 과학 4과목: 완료

80문항 공개·커밋. 네 검사와 375px는 `.cache/sept26s/worktree.sh`(HEAD+내 파일만 얹은 worktree `.cache/wt-sept`)로 통과. 375px에는 `PLAYWRIGHT_MODULE=~/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs`가 필요하다.
커밋은 임시 `GIT_INDEX_FILE`에 worktree의 `exams.ts`(HEAD+내 항목)를 넣어 한다.

## 직업탐구 120 · 제2외국어/한문 270 (작업 폴더 `.cache/sept26r`, 절차는 그 README.md)

- [x] 평가원 원자료(`.cache/papers/2026-sept-*.pdf`)·정답 `keys.json`·줄 좌표·크롭 좌표 (l2-ar만 17/30, 나머지 좌표는 작성 에이전트가 수동 보정)
- [x] 15과목 exams.ts 등록, 초안·크롭·타일(.cache/view/s26r, l2-ar 타일은 좌표 보정 뒤) 생성. register·skel은 다시 돌리지 않는다. 다음 할 일은 작성 에이전트 시작
- [x] voc-life agri ind biz sea human 작성·검수·발행
- [x] 9과목 270문항 작성·검수·발행(`5eae9701`, `26f4f4f8`, `0e7e14e2`, `734043a2`, `61152907`). 남은 작업 없음(푸시·배포는 요청 전)
- 커밋 직전 HEAD가 검사한 worktree의 HEAD와 같은지 확인한다(`docs/gotchas.md` 첫 줄). `publish.sh`는 검수 기록의 날짜가 2026-12-22로 고정돼 있다
- 발행: `.cache/sept26r/publish.sh <과목…>`(worktree 검사까지) → 임시 인덱스로 커밋. 검수 기록은 `reviews-<과목>.json`이다. 셸 변수 이름으로 `path`를 쓰지 않는다(zsh에서 PATH가 덮인다).
