# 2026학년도 9월 모의평가 남은 과목 진행

사용자 요청(2026-12-22): "2026학년도 9월 모의평가 문제를 올려줘". 배포는 요청받지 않았다.

## 상태

- [x] 동아시아사·세계사·정치와 법·경제·사회·문화 100문항 공개·커밋
- [x] 물리학Ⅱ·화학Ⅱ·생명과학Ⅱ·지구과학Ⅱ 80문항 공개·커밋
- [ ] 제2외국어/한문 9과목 270문항: 미착수
- [ ] 직업탐구 6과목 120문항: 미착수

## 이어 하는 법 (`/clear` 뒤에는 "docs/sept2026-progress.md 보고 이어서 해"라고 요청)

절차와 스크립트 설명은 `.cache/sept26s/README.md`. 과목마다 작성 에이전트 1개 → 다른 검수 에이전트 1개, 총괄이 발행·커밋한다.
다른 세션이 6월 모평을 같은 트리에서 작업 중이다(`src/lib/exams.ts` 공유).

## 과학 4과목: 완료

80문항 공개·커밋. 네 검사와 375px는 `.cache/sept26s/worktree.sh`(HEAD+내 파일만 얹은 worktree `.cache/wt-sept`)로 통과. 375px에는 `PLAYWRIGHT_MODULE=~/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs`가 필요하다.
커밋은 임시 `GIT_INDEX_FILE`에 worktree의 `exams.ts`(HEAD+내 항목)를 넣어 한다.

## 이후

제2외국어/한문 270, 직업탐구 120. 원자료 확보부터(과학 때처럼 EBSi 목록, `dl/`·`register.py` 참고).
