# 2022학년도 수능 전 과목 작업 진행 (2026-12-23 시작)

대상 897문항(국어 56, 수학 46, 영어 45, 한국사 20, 사탐 180, 과탐 160, 직탐 120, 제2외국어/한문 270).

## 원자료
- 평가원 수능 게시판(boardID=1500234, `C01=2022`)의 영역별 ZIP·정답표. 원본은 `.cache/suneung22/dl/`, 과목별 PDF는 `.cache/papers/2022-<과목키>.pdf`(`unz.py`, `split.py`).
- `exams.ts`의 `areas2022`에 전 과목 등록 완료.

## 도구 (`.cache/suneung22/`, `sh py.sh <스크립트>`)
`crops.py <키> <첫번호> <문항수>` → `data_<키>.py` 작성 → `gen.py` → `verify.py` → `revmd.py` → `npm run crop` → 검수 에이전트 → `apply.py <키> <검수 메모>` → 375px 검사.
`gen.py`는 초안을 덮어쓴다. 공개 뒤에는 `data_*.py` 수정이 반영되지 않는다.

## 상태
- 공개: 한국사 20, 수학 46(공통 22 + 선택 24). 375px 66쪽 통과
- 작성 중: 생활과 윤리(data_soc_ethics.py)
- 남음: 나머지 과목 전부

## 주의
- 과학탐구 생명과학Ⅱ 20번은 법원 판결로 전원 정답 처리된 문항이다. 정답표와 별개로 처리 방법을 정한다.
- 375px 검사는 `export PLAYWRIGHT_MODULE=/Users/eugene/nullstock-cf/pw/node_modules/playwright/index.mjs` 후 `npm run overflow -- <id…>`.
