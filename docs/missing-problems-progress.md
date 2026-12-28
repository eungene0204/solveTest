# 누락 문항 작업 목록

2026-12-28 기준 미작성 0문항, 검수 보류 16문항. 기준 커밋은 `6b16d327`이다. 조사 범위와 배포 상태는 [전수 조사 결과](problem-coverage-2026-12-27.md)를 참고한다.

## 새 세션에서 이어서 작업하기

1. 작업 목록에서 한 회차·과목을 고르고 `content/problems/<문항 ID>.yaml`의 현재 상태와 대조한다. 이미 완료한 번호는 건너뛴다.
2. [저토큰 검수 스킬](../.claude/skills/low-token-verification/SKILL.md)과 [발행 스킬](../.agents/skills/solvetest-publish-problems/SKILL.md)을 적용한다. 원자료 주소는 `src/lib/exams.ts`에서 찾는다.
3. 새 문항은 작성·검수하고, 보류 문항은 기존 YAML과 검수 기록에서 보류 사유를 확인한다. 작업 후 이 목록에 남은 문항 번호, 검증 결과와 커밋을 갱신한다.

2026년 6월 고1 학평은 전 과목을 완료했다. 6월 고1 학평 수학 정답표에는 '문제지는 EBSi에서만 제공, 무단 전재·재배포 금지' 안내가 있으며, 수학은 기존 학평 회차처럼 공식 PDF 크롭으로 공개했다(배포 전 사용자 확인 대상).

## 완료

- 2026-12-27: 2026년 5월 고3 학평 확률과 통계 23~30번 8문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 확률과 통계 8문항 공개`.
- 2026-12-27: 2026년 5월 고3 학평 미적분 23~30번 8문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 미적분 8문항 공개`.
- 2026-12-27: 2026년 5월 고3 학평 기하 23~30번 8문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 기하 8문항 공개`.
- 2026-12-27: 2026년 5월 고3 학평 한국사 1~20번 20문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 한국사 20문항 공개`.
- 2026-12-27: 2026년 5월 고3 학평 생활과 윤리 1~20번 20문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 생활과 윤리 20문항 공개`.
- 2026-12-27: 2026년 5월 고3 학평 윤리와 사상 1~20번 20문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 11번 ④는 복수 정답 시비 소지가 있어 검수 기록에 남김(공식 정답 ③ 유지). 커밋 메시지 `2026년 5월 고3 학평 윤리와 사상 20문항 공개`.
- 2026-12-27: 2026년 5월 고3 학평 한국지리 1~20번 20문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 한국지리 20문항 공개`.
- 2026-12-27: 2026년 5월 고3 학평 동아시아사 1~20번 20문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 동아시아사 20문항 공개`.
- 2026-12-27: 2026년 5월 고3 학평 세계지리 1~20번 20문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 세계지리 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 사회·문화 1~20번 20문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 사회·문화 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 정치와 법 1~20번 20문항 작성·검수·공개. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 정치와 법 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 경제 1~20번 20문항 작성·검수·공개. 공식 정답표와 독립 재풀이 20문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 목록·상세 21쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 경제 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 세계사 1~20번 20문항 작성·검수·공개. 공식 정답표와 독립 재풀이 20문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 20쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 세계사 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 물리학Ⅰ 1~20번 20문항 작성·검수·공개. 공식 정답표와 독립 재풀이 20문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 20쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 물리학Ⅰ 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 화학Ⅰ 1~20번 20문항 작성·검수·공개. 공식 정답표와 독립 재풀이 20문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 20쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 화학Ⅰ 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 생명과학Ⅰ 1~20번 20문항 작성·검수·공개. 공식 정답표와 독립 재풀이 20문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 20쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 생명과학Ⅰ 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 지구과학Ⅰ 1~20번 20문항 작성·검수·공개. 공식 정답표와 독립 재풀이 20문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 20쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 지구과학Ⅰ 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 물리학Ⅱ 1~20번 20문항 작성·검수·공개. 공식 정답표와 독립 재풀이 20문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 20쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 물리학Ⅱ 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 화학Ⅱ 1~10·12~20번 19문항 작성·검수·공개, 11번은 초안 보류. 19문항은 공식 정답표와 독립 재풀이 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 20쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 화학Ⅱ 19문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 생명과학Ⅱ 1~20번 20문항 작성·검수·공개. 공식 정답표와 독립 재풀이 20문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 20쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 생명과학Ⅱ 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 지구과학Ⅱ 1~20번 20문항 작성·검수·공개. 공식 정답표와 독립 재풀이 20문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 20쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 지구과학Ⅱ 20문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 국어 공통 1~34번 34문항 작성·검수·공개. 공식 정답표와 독립 재풀이(34문항 원문 선풀이) 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 목록·상세 35쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 국어 공통 34문항 공개`. 선택과목(35~45번)은 같은 문제지 PDF(`.cache/papers/2026-grade3-may-korean.pdf`)를 쓴다.
- 2026-12-28: 2026년 5월 고3 학평 화법과 작문 35~45번 11문항 작성·검수·공개. 공식 정답표와 독립 재풀이 11문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 목록·상세 12쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 화법과 작문 11문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 언어와 매체 35~45번 11문항 작성·검수·공개. 공식 정답표와 독립 재풀이 11문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 11쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 언어와 매체 11문항 공개`.
- 2026-12-28: 2026년 5월 고3 학평 영어 1~22번 22문항 작성·검수·공개. 공식 정답표와 독립 재풀이 22문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 22쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 영어 1~22번 공개`.
- 2026-12-28: 2026년 5월 고3 학평 영어 23~45번 23문항 작성·검수·공개. 공식 정답표와 독립 재풀이 23문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 23쪽 넘침 0건. 커밋 메시지 `2026년 5월 고3 학평 영어 23~45번 공개`.
- 2026-12-28: 2026년 6월 고1 학평 국어 1~45번 45문항 작성·검수·공개. 공식 정답표와 풀이 전 검수 답 45문항 일치, 3점 10문항 독립 재풀이 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 45쪽 넘침 0건. 커밋 메시지 `2026년 6월 고1 학평 국어 45문항 공개`.
- 2026-12-28: 2026년 6월 고1 학평 수학 1~30번 30문항 작성·검수·공개. 공식 정답표 30문항 일치, 고난도 11문항 독립 재풀이 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 30쪽 넘침 0건. 커밋 메시지 `2026년 6월 고1 학평 수학 30문항 공개`.

- 2026-12-28: 2026년 6월 고1 학평 영어 1~45번 45문항 작성·검수·공개. 공식 정답표와 독립 재풀이 45문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 45쪽 넘침 0건. 커밋 메시지 `2026년 6월 고1 학평 영어 45문항 공개`.
- 2026-12-28: 2026년 6월 고1 학평 통합사회 1~25번 25문항 작성·검수·공개. 공식 정답표와 독립 재풀이 25문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 25쪽 넘침 0건. 커밋 메시지 `2026년 6월 고1 학평 통합사회 25문항 공개`.
- 2026-12-28: 2026년 6월 고1 학평 통합과학 1~25번 25문항 작성·검수·공개. 공식 정답표와 독립 재풀이 25문항 일치. `npm test`, `npm run check`, `npm run build:preview`, `npm run build` 통과, 375px 상세 25쪽 넘침 0건. 커밋 메시지 `2026년 6월 고1 학평 통합과학 25문항 공개`.

## 미작성 0문항

조사 범위의 미작성 문항은 없다. 남은 일은 아래 검수 보류 문항이다.

## 검수 보류 16문항

아래는 기존 초안이다. 공식 정답과 독립 재풀이가 어긋난 기록은 근거를 재확인한다.

- [ ] `2022-grade9-cs-silviculture-18`
- [ ] `2022-suneung-voc-sea-10`
- [ ] `2023-grade9-cs-food-crops-7`
- [ ] `2024-grade9-cs-forest-mgmt-12`
- [ ] `2024-grade9-cs-landscape-10`
- [ ] `2025-grade9-cs-computer-6`
- [ ] `2025-sept-voc-life-3`
- [ ] `2026-grade2-sept-integrated-social-16`
- [ ] `2026-grade3-may-sci-chem2-11` (공식 ②, 독립 재풀이 ⑤: 그래프 직선과 라울 법칙 불일치)
- [ ] `2026-grade9-cs-silviculture-16`
- [ ] `2026-grade9-cs-silviculture-17`
- [ ] `2026-grade9-cs-silviculture-2`
- [ ] `2026-grade9-cs-silviculture-6`
- [ ] `2026-grade9-cs-silviculture-8`
- [ ] `2027-sept-korean-8`
- [ ] `2027-sept-voc-ind-20`
