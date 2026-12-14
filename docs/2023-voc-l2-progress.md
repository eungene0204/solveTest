# 2023학년도 수능 직업탐구·제2외국어 작업 진행 (2026-12-14)

대상: 성공적인 직업생활(voc-life 20), 농업 기초 기술(voc-agri 20), 독일어Ⅰ(l2-de 30), 프랑스어Ⅰ(l2-fr 30). 모두 `status: draft`이며 아직 공개하지 않았다.

## 끝난 것

- `exams.ts` 등록, 공식 PDF 확보(`.cache/papers/2023-<과목키>.pdf`, 정답표는 `-answer.pdf`).
- 100문항 YAML 작성, `answer-check` 기록. 정답 100개는 정답표 PDF 좌표로 읽었다.
- 발문·선택지·기호 배열을 PDF 텍스트와 스크립트로 대조했다. 그림 속 글자는 크롭을 보고 옮겼다.
- 크롭 105장 생성. 좌표는 생성 전에 합본으로 확인했고, 최종 PNG는 아직 전부 훑어보지 않았다.

## 남은 것

1. `solution-review`: 작성과 분리된 새 맥락에서 100문항의 크롭과 해설을 대조한다.
2. `independent-resolve`: `difficulty: hard`인 11문항(voc-life 9·10·14·20, voc-agri 2·6, l2-de 28·30, l2-fr 27·28·29)을 크롭만 보고 다시 푼다.
3. `mobile-preview`: `npm run build:preview` 뒤 `npm run overflow`로 375px 검사.
4. 검수 기록과 `changelog`를 적고 `status: published`로 바꾼 뒤 네 검사, 커밋. 운영 배포는 `npm run deploy`.

작업 스크립트와 검수용 축소 크롭(`rev/imgs`)은 `.cache/suneung23-voc-l2/`에 있다. `gen.py`는 YAML을 초안으로 덮어쓰므로 검수 기록을 넣은 뒤에는 실행하지 않는다.
