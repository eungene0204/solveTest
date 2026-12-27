# 2026년 3월 고1 학평 작업 진행 (kind: grade1-march)

2026-12-27 시작. 시험 회차·공식 주소는 6과목 모두 `src/lib/exams.ts`에 등록했다.

| 과목 (subject) | 문항 | 상태 |
| --- | --- | --- |
| 수학 (math) | 30 | 공개·커밋 |
| 한국사 (history) | 20 | 공개·커밋 |
| 사회 (social) | 25 | 공개·커밋 (`c733f54d`) |
| 과학 (science) | 25 | 공개·커밋 (`43f28c11`) |
| 국어 (korean) | 45 | 공개·커밋 (`d711ffc0`) |
| 영어 (english) | 45 | 공개·커밋 |

6과목 175문항 작업 완료(2026-12-27). 아래는 다른 회차에 재사용할 때 참고한다.

## 이어서 할 때

- 공식 문제지 사본: `.cache/papers/2026-grade1-march-<과목>.pdf`
- 정답표·해설지 주소: EBSi `previousPaperListAjax.ajax?targetCd=D100&yearList=2026&monthList=03&arOrd=<국 1·수 2·영 3·한국사 4·사회 5·과학 6>&subjIdList=<17012·110001·17014·17020·140072·140073>`
- 작업 스크립트: `.cache/grade1-march/`
  1. `swiftc -O lines.swift -o lines && ./lines <pdf> > <과목>.tsv` (글줄 좌표)
  2. `node boxes.mjs <과목> <문항수> 8` (크롭 영역 `<과목>-boxes.json`과 합본 `-sheetN.png`)
  3. `<과목>.mjs`에서 `gen.mjs`의 `gen()`을 불러 YAML 생성
  4. `npm run crop -- <id…>`
  5. `bash ship.sh <과목> <문항수> "<커밋 제목>"` (미리보기 빌드·375px·공개·검사·커밋)
- `boxes.mjs`는 `[n～m]` 공통 자료를 자동으로 묶지 않는다. 공통 자료 문항은 `pc`(passageCrops)와 `shared`를 직접 지정한다(사회 11·12번 참고). 마지막 문항은 `* 확인 사항` 줄 위에서 끊는다.
- 국어 스크립트: `korboxes.mjs`(문항·공통 지문 영역, 숨은 텍스트. 지문 구간은 쪽 이미지를 보고 `groups`에 직접 지정), `korean.mjs`(해설), `korsheet.mjs`(크롭 합본). 영어도 지문 묶음은 같은 방식으로 한다.
