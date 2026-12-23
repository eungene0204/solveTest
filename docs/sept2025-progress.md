# 2025학년도 9월 모의평가 남은 과목 작업 진행

사용자 요청(2026-12-23): 이 회차에서 올리지 못한 문제를 올린다. `/clear` 시점을 알려 준다. 배포는 요청받지 않았다.

이미 공개(2026-12-02~04): 수학 공통 22, 국어 공통 34, 영어 45.

## 남은 묶음(한 묶음이 끝나면 커밋하고 `/clear`를 알린다)

- [x] 수학 선택 24 공개·커밋 `b6e3b1df` (다음: 국어 선택 22)
- [x] 국어 선택 22(화법과 작문 35~45, 언어와 매체 35~45) 공개·커밋(다음: 한국사 20). 고난도 5문항 독립 재풀이 일치, 375px 22쪽 통과. 생성 원본은 `.cache/sept25k/`(`data.py`·`gen.py`)
- [x] 한국사 20 공개·커밋(다음: 사탐 180). 375px 20쪽 통과. 생성 원본은 `.cache/sept25h/`(`history.src`·`gen.mjs`, 검증은 `wt/`, `publish.mjs`)
- [x] 사탐 180(9과목) 공개·커밋(다음: 과탐 160). hard 문항 독립 재풀이 모두 일치, 375px 180쪽 통과. 생성 원본·작업 지침은 `.cache/sept25s/`(`README.md`, `<과목>.src`, `publish.mjs`, `verify-wt.sh`, `commit.sh`)
- [x] 과탐 160(8과목) 공개·커밋(다음: 직탐 120). hard 문항 독립 재풀이 모두 일치, 375px 160쪽 통과. 생성 원본은 `.cache/sept25s/`(크롭 여백 정리 `trim-sci.mjs`)
- [x] 직탐 119 공개·커밋(다음: 제2외국어/한문 270). 성공적인 직업생활 3번은 초안 보류: 정답표는 ④이나 <보기> ㄴ의 교과 근거 미확인, 블라인드 재풀이 ②. 375px 120쪽 통과. 생성 원본은 `.cache/sept25v/`
- [x] 제2외국어/한문 270(9과목) 공개·커밋. 과목별 작성·검수 에이전트 분리, hard 문항 독립 재풀이 모두 정답 일치(아랍어는 hard 없음), 375px 270쪽 통과. 생성 원본은 `.cache/sept25l/`

2025학년도 9월 모평에서 남은 것은 초안 보류 1건(성공적인 직업생활 3번)뿐이다. 배포는 하지 않았다.

## 원자료

평가원 게시판(`boardID=1500236`) 공식 파일. `https://www.suneung.re.kr/boardCnts/fileDown.do?fileSeq=<값>`

| 영역 | 문제지 | 정답표 |
| --- | --- | --- |
| 국어 | 19d62f3be60c1dd89286e2dc67583aa3 | ea80b7dc05e6b3b418a6334c35f1c8a9 |
| 수학 | 5405c74ad20839ea1325618e3aabc11e | 4e53fae88f6adce63d741bf9f7281889 |
| 한국사 | 65d611ad56d611e1a61a3518bd837df5 | 3e1d1cc7e8c3b29e8515277b12d436bd |
| 사탐(zip) | 9ca38b28485d480bdab7594004a70cc1 | 4fb597bfddc301fa639d7e8607f870cd |
| 과탐(zip) | f15b06890789d50d943dc0aed98678b0 | c8e13bc92cdd95520a67d71f738e1d48 |
| 직탐(zip) | f2edd3aeecc0ccd652fd1bdbfaada068 | 6dc0aea838fc0c094204e4b1d72bd698 |
| 제2외국어(zip) | 0e9338c019edf2eb3d797c6764d3427f | b918182bb85698fe790c1833db4c6f38 |

받은 파일은 `.cache/papers/2025-sept-<과목>.pdf`, `-ans.pdf`에 둔다. 국어·수학·한국사·사탐·과탐은 받아 두었다.

## 작업 방법

- 6월 작업 절차 `.cache/june25r/README.md`와 같다. 수학 선택의 스크립트는 `.cache/sept25m/`(`skel`·`trim`·`parse`·`gen`·`tile`).
- 같은 저장소에서 다른 세션이 2025학년도 6월 사탐 등을 작업 중이다. `git add`는 `2025-sept` 파일만 하고 `src/lib/exams.ts`는 내 블록만 스테이징한다. 빌드 검증은 `git write-tree` → 임시 `git worktree`(node_modules는 `cp -Rc`)에서 한다(`docs/june2025-progress.md` 주의 절).
