# 2026학년도 6월 모의평가 남은 과목 진행

사용자 요청(2026-12-22): 아직 안 올라간 문항을 모두 올린다. 맥락이 쌓이면 이 파일을 남기고 비운 뒤 이어 간다. 배포는 요청받지 않았다.

이어 하기: 이 파일과 `.cache/june26r/README.md`(작성·검수 절차와 스크립트)를 읽고 아래 미완료 과목부터 진행한다. 과목마다 새 맥락 에이전트 1개가 작성, 다른 새 에이전트가 검수한다.

발행(총괄): `reviews-<과목>.json`에 `mobile-preview` 추가 → `exams.ts` 등록 → `node gen.mjs <과목> --final` → 네 검사 + `npm run overflow` → 내 파일만 `git commit --pathspec-from-file`(Codex·다른 Claude 세션 병행 중, reset 금지).

이미 공개: 국어 56, 영어 45, 수학 공통 22.

- [x] 한국사 20 (공개·커밋)
- [x] 수학 선택 24 (공개·커밋)
- [x] 사탐 180 (동아시아사·생윤·윤사·한지·세지·세계사·경제·정치와 법·사회문화 공개·커밋)
- [ ] 과탐 160: phys1·phys2·chem1·chem2 공개·커밋 / 남음: bio1 bio2 earth1 earth2
- [ ] 직탐 120: voc-life agri ind biz sea human
- [ ] 제2외국어/한문 270: l2-de fr es zh ja ru ar vi han (l2-ar 좌표 28/30 — 2문항 수동)

검증: 다른 세션의 미완성 파일 때문에 `bash .cache/june26r/verify-wt.sh <과목…>`로 만든 `.cache/june26r/wt`(HEAD+내 파일)에서 네 검사·overflow를 돌린 뒤, overflow 통과 후 `node publish.mjs <과목…>`(작업 폴더에서, zsh는 과목 목록을 배열 `S=(…)`로).

overflow: `PLAYWRIGHT_MODULE=/Users/eugene/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs npm run overflow -- <ID…>`. 커밋은 wt의 `exams.ts`를 쓰는 임시 index로 만든다.
