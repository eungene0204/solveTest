# 컴퓨터·경제·회계·법률 320문항 검수 인계

2026-11-30, Codex. 공개 완료 보고가 아니라 실제 수행 범위와 보류 목록이다. 전역 빌드와 모바일 검사는 root가 수행한다.

## 현재 파일 집계

- 대상: 16과목 각 20문항, 총 320문항. 모든 파일에 풀이 존재.
- 실제 YAML `answer-check`: 160개. `solution-review`: 159개. `independent-resolve`: 0개. 기존 기록은 보존했다.
- 새롭게 완전 검수 320개를 완료했다는 뜻이 아니다. 원문 PNG의 세부 문자·자료·SVG 대조가 끝나지 않아 공개 보류다.
- 파일별 mtime와 실제 단계 집계: `.cache/computing-finance-current-review-manifest.json` (320행). 법률80개 작성·검수 근거: `.cache/computing-finance-law-review-evidence.json`.

| 과목 키 (`2026-grade9-cs-` 뒤) | 문항 | answer-check | solution-review |
|---|---:|---:|---:|
| network-sec, infosec, system-sec, computer | 각1~20 | 0 | 0 |
| database, algorithm, statistics, econ-intro | 각1~20 | 0 | 0 |
| accounting-principles | 1~20 | 20 | 20 |
| accounting | 1~20 | 20 | 19 |
| tax-law, customs-law | 각1~20 | 20 | 20 |
| criminal-law, criminal-general, crim-procedure, crim-procedure-intro | 각1~20 | 20 | 20 |

## 실제 수행과 교정

법률4과목80개는 누락됐던 힌트·첫 발상·풀이·why·함정을 새 작성했다. root가 별도 맥락에서 원문 선지와 새 풀이를 모두 대조해 판단과 정답 근거를 재검토했다. 원본 JSON은 `.cache/criminal-general-solutions.json`, `.cache/criminal-law-extra-solutions.json`, `.cache/crim-procedure-solutions.json`, `.cache/crim-procedure-intro-extra-solutions.json`이다. 최종 재읽기로 80개 모두 JSON의 5개 풀이 필드와 정확히 일치하고, 80개 모두 solution-review 기록이 있음을 확인했다. 본문·선지의 법률명 누락은 columns 추출본 대조로 보완했다. 형소개론15③의 ‘열람·지정’은 실제 p3 PNG에서도 확인했다. 원문 표현을 임의로 ‘열람·등사’로 바꾸면 안 된다.

세법·관세법40개는 원문 문자 정규화 대조, 전 선지의 풀이 판단과 힌트·why·함정을 읽었다. 세법2 장기할부 기간은 ‘인도일의 다음 날’로, 관세2는 신고기한30일·자진신고 미이행 가산세40%(반복60%)·지연가산세 최대2%로 구체화했다. 관세11 추천 주체 등도 구체화했다. 공식 국가법령정보센터·국세청·관세청 자료를 참조했다. 기존 사진 대조 미완료 기록은 해소하지 않았다.

나머지 기술·경제·회계240개는 본문과 풀이의 의미 검토를 진행했다. 컴퓨터14 FIFO의 정답8회는 맞지만 기존 설명이 적중·부재 시점을 잘못 적었다. Python 큐 추적으로 부재 위치가 1·2·3·4·6·7·10·12번째임을 확인하고 풀이와 why를 교정했다. 시스템보안3·9·18, 네트워크3, 컴퓨터9의 직접 답을 노출하는 힌트·첫 발상을 수정했다. 정보보호20의 설립5년 요건 관련 불명확한 해설은 지정기준(기술인력15명·자본20억원·평가70점)을 공식 자료로 확인해 고쳤다. 이 의미 검토만으로 미완료 사진 검수를 완료 처리하지 않았다.

## 남은 ID와 보류 이유

- `2026-grade9-cs-{network-sec,infosec,system-sec,computer,database,algorithm,statistics,econ-intro}-1`~`-20`: 총160개, 정식 answer-check·solution-review 없음. 의미 검토 이외 원문 쪽 PNG와 SVG 대조 및 계산 증거 정리가 필요하다.
- `2026-grade9-cs-accounting-20`: 정식 solution-review 없음. FIFO 환산량 해설은 읽었고 root 재계산값20%와 같지만 이미지 자료 대조를 포함한 완전 절차가 남았다.
- 전체320개: 이미지의 세부 문자·자료·SVG 전수 대조 완료를 주장하지 않는다. 형소개론15③만 별도로 실제 PNG 확인했다. 기존 answer-check의 이미지 미완료 보류 문구가 있는 문항은 그대로 보류한다.
- 고난도 독립 재풀이: `.cache/independent-computing-finance.json` 20문항. root 재계산은 공식키 노출 이력이 있으므로 formal independent-resolve로 인정하지 않고 관련 임시 독립기록20개를 제거했다. 새 빈 맥락 검토가 필요하다.
- 형법총론6의 병역 관련 기대가능성 판단은 해당 사례의 판례 원문을 더 직접 확인할 필요가 있다.

## 근거 자료

- OWASP LLM03: https://genai.owasp.org/llmrisk/llm032025-supply-chain/
- 정보보호 전문서비스기업 기준: https://www.ksecurity.or.kr/kisis/subIndex/472.do
- 형소법10: https://www.law.go.kr/LSW/precInfoP.do?evtNo=2024도11314
- 형소법20 제3자 녹음: https://law.go.kr/precInfoP.do?precSeq=126346
- 국가회계기준 수익인식: https://www.law.go.kr/lsInfoP.do?lsiSeq=282613

## 작업 중 검증 누락

앞선 완료 보고 후 실제 파일 재집계에서 검수 기록이 없음을 확인했다. 기록 소실의 원인은 미확인이다. 중첩 작업자 가능성은 root가 조사 중이며 원인으로 단정하지 않는다. 이후 최신 YAML을 쓰기 직전에 읽어 필요한 필드만 바꾸고, 작성 JSON과의 일치 및 실제 리뷰 수·mtime를 다시 확인했다. 같은 파일을 수정하는 작업에서는 쓰기 성공 응답만으로 완료를 말하지 않고 최종 디스크 재읽기와 집계를 완료 조건으로 삼는다.
