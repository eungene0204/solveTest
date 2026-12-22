# 2025학년도 6월 모의평가 작업 진행

사용자 요청(2026-12-22): 이 회차를 **수학 → 국어 → 영어** 순으로 올린다. 배포는 요청받지 않았다.

## 상태

- [x] 수학 46문항(공통 22 + 선택 24) 공개·커밋 `3545143b`
- [x] 국어 56문항(공통 34, 화법과 작문 35~45, 언어와 매체 35~45) 공개. 독립 재풀이 13문항(26번은 1차 ④·2차 ⑤)
- [ ] 영어 45문항

## 원자료

`.cache/papers/2025-june-{korean,english,math}.pdf`, 정답표 `…-ans.pdf`. 모두 평가원 게시판 공식 파일이고 텍스트 레이어가 있다.
`https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=<값>` (게시판 `boardID=1500236`)

| 과목 | 문제지 | 정답표 | 기타 |
| --- | --- | --- | --- |
| 국어 | c33572d9b6d556324a5cc93e97eee0fc | b95be6d3cadc766d2f41b7e96e070d9e | |
| 영어 | 6ae9013673bcc7226d19d536d337733c | b589da9509036b93560087955c79d5b0 | 듣기 대본 a8e37ec95dcf0c8a1640f198a1f4d6ff, 음원 zip a865be83814ad0de8806d3c5d6aef76c |

## 이어서 할 일

- `src/lib/exams.ts`에 `year: 2025, kind: 'june'` 항목을 추가한다(수학 항목 옆). `rights: { ...UNCHECKED, thirdPartyMaterial: true }`. 선택과목 `korean-speech`, `korean-lang`은 `first: 35`.
- 선택과목은 크롭 스크립트가 `.cache/papers/2025-june-<과목키>.pdf`를 찾으므로 국어 PDF를 `2025-june-korean-speech.pdf`, `2025-june-korean-lang.pdf`로도 복사한다.
- 국어 지문 묶음은 `passageCrops` + `questionImage`(ADR 0007).

## 주의

- 같은 저장소에서 Codex 세션이 병행 작업 중이었다. `git add`는 내 파일만 하고, `exams.ts`는 내 블록만 스테이징한다.
- 작업 트리의 미완성 문항 때문에 `npm run build`가 실패할 수 있다. 스테이징한 내용을 `git write-tree` → 임시 `git worktree`(node_modules는 `cp -Rc`)에서 검증했다.
- `npm run overflow`는 `PLAYWRIGHT_MODULE=/Users/eugene/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs`가 필요하다. zsh에서 ID 목록은 `${=ids}`로 넘긴다.
