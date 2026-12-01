# 컴퓨터·경제·회계 후속 원문 검수

Codex, 2026-12-01. 기존 인계의 원문 PNG 미대조를 해소하는 별도 절차다. 네트워크보안과 형법·형소 80개는 총괄이 처리하여 제외했다. 대상 11과목 220개 중 실제 승인 완료는 현재 40개다. 승인 ID는 `.cache/review-computing-finish-approved.json`에 즉시 저장하며, 독립·모바일·공개 상태와 별도다.

## 완료 40개

- 정보보호론 1~20: 전체 YAML 풀이·힌트·첫발상·why·함정과 원문 PNG 2쪽의 본문·조건·선지 직접 대조. 14번 CBC SVG의 모든 경로·키·IV·암호문·평문·각주를 원문과 대조하고 빠진 n bits/n 라벨을 보완. 법26 역원 7→15,11→19,13→없음,23→17을 코드 전수검산. SSH RFC4251, 대검찰청 증거규정, 개인정보위원 자격5년, 보안관제15명/20억원/70점 공식자료를 확인했다.
- 정보시스템보안 1~20: 전체 YAML 풀이·힌트·첫발상·why·함정과 원문 PNG 2쪽의 모든 문자·코드·상자 직접 대조. 잘못 저장된 6~10번 paperPage를 2→1로 교정. SQL 주입 조건이 admin뿐 아니라 guest까지 참으로 반환함을 SQLite로 검증,4755·655 권한 숫자 계산. 9번 함정에서 같은 프로세스의 스레드 문맥교환도 가능함을 명확히 교정. 18번 S/MIME의 혼합 설명은 X.509/로컬신뢰 모델의 비교이며 PGP 인증서 형식 채택이라는 뜻은 아님을 보강했다.

공식 최종정답표 번호 40/40 일치. 기존 PNG 미완료 근거는 위 실제 대조로 해소했으며 기존 기록은 보존하고 새 수행 기록만 추가했다. 이번 단계의 독립·모바일 리뷰는 0개다.

## 남은 180개

computer,database,algorithm,statistics,econ-intro,accounting-principles,accounting,tax-law,customs-law 각1~20. 아직 새 완료로 집계하지 않는다.

## 참고 근거

- [SSH 구조 RFC4251](https://www.rfc-editor.org/rfc/rfc4251.html)
- [보안관제 지정기준](https://www.ksecurity.or.kr/kisis/subIndex/472.do)
- [대검찰청 디지털 증거 규정](https://www.spo.go.kr/cmm/fms/FileDown.do?atchFileId=FILE_000000000622806&fileSn=0)
- [Linux shadow 필드](https://www.man7.org/linux/man-pages/man5/shadow.5.html), [realpath 버퍼 제약](https://www.man7.org/linux/man-pages/man3/realpath.3.html), [GNU chmod](https://www.gnu.org/software/coreutils/manual/html_node/chmod-invocation.html)
- [S/MIME 인증서 RFC3850](https://www.rfc-editor.org/info/rfc3850/), [Stallings 교재 강의자료](https://uomustansiriyah.edu.iq/media/lectures/6/6_2017_12_05%2106_30_17_PM.pdf)
