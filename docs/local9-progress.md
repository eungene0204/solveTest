# 지방직 9급 진척

시험 종류 `local9`, 기준 책형은 2026년 D(`paperType: d`), 2025년 B(`paperType: b`). 주소 `/local9/2026/<과목>/<번호>/`. 한 세션은 한 회차×한 과목.

## 원자료

- 공식 게시판(국가공무원 채용시스템) 문제 pstId=6010, 최종정답 pstId=6011. 첨부는 직접 내려받기가 막혀 gosi24의 동일 사본을 `.cache/papers/2026-local9-<과목>.pdf`, 정답은 `.cache/papers/2026-local9-key.pdf`로 받았다.
- 최종정답은 정답가안 그대로 확정(게시글 본문). 정답표 사본은 공식 첨부와 크기(75,088바이트)가 같다.
- 2023~2025년도 게시글: 문제 4321·4526·4738, 최종정답 4322·4531·4742.
- 2025년 최종정답표(`.cache/papers/2025-local9-key.pdf`)는 게시글 4742에서 브라우저(Playwright)로 `RAONKUPLOAD.DownloadAllFile('kupload')`를 호출해 받았다(공식 첨부, zip 안에 hwp·pdf). 최종정답은 가안 그대로 확정. 2025년 문제지는 gosi24의 B책형 사본(국어 `2025-exam-6339-bb7bcac56a88.pdf`, `wp-json/wp/v2/media?search=<과목>(지방9급)`)을 `.cache/papers/2025-local9-<과목>.pdf`로 둔다.

## 순서

- [x] 2026 국어 20문항 (2026-12-29 공개, 분리 검수·375px 24쪽 통과)
- [x] 2026 영어 20문항 (2026-12-29 공개, 분리 검수·375px 22쪽 통과)
- [x] 2026 한국사 20문항 (2026-12-29 공개, 분리 검수·375px 통과)
- [x] 2026 행정법총론 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-admin-law.pdf`, `part: elective`
- [x] 2026 행정학개론 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-public-admin.pdf`(gosi24 `wp-content/uploads/2026/10/붙임-3.-시험문제한글-PDF-—-행정학개론지방행정-포함지방9급-D.pdf`, 다른 과목 주소는 `wp-json/wp/v2/media?search=<과목명>`으로 찾는다)
- [x] 2026 교육학개론 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-education.pdf`
- [x] 2026 사회복지학개론 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-social-welfare.pdf`. 목록 검색 API는 `gosi24.com`(www 없이)
- [x] 2026 회계학 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-accounting.pdf`
- [x] 2026 컴퓨터일반 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-computer.pdf`. 7번(RIP 계층)·5번(1의 보수 발문)은 해설에 분류·표현상의 주의를 적음
- [x] 2026 지방세법 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 새 과목 키 `cs-local-tax-law`, 문제지 사본 `.cache/papers/2026-local9-cs-local-tax-law.pdf`(3쪽)
- [x] 2026 정보보호론 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-infosec.pdf`(2쪽, gosi24 `…정보보호론지방9급-D.pdf`)
- [x] 2026 간호관리 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 새 과목 키 `cs-nursing-mgmt`, 문제지 사본 `.cache/papers/2026-local9-cs-nursing-mgmt.pdf`(2쪽)
- [x] 2026 건축계획 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-arch-plan.pdf`(2쪽)
- [x] 2026 건축구조 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-arch-struct.pdf`(2쪽)
- [x] 2026 공업화학 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 과목 키 `cs-ind-chem`, 문제지 사본 `.cache/papers/2026-local9-cs-ind-chem.pdf`(2쪽)
- [x] 2026 공중보건 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 새 과목 키 `cs-public-health`, 문제지 사본 `.cache/papers/2026-local9-cs-public-health.pdf`(2쪽)
- [x] 2026 기계설계 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-mech-design.pdf`(2쪽)
- [x] 2026 기계일반 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-mech-general.pdf`(2쪽)
- [x] 2026 보건행정 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 새 과목 키 `cs-health-admin`, 문제지 사본 `.cache/papers/2026-local9-cs-health-admin.pdf`(2쪽)
- [x] 2026 식용작물 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-food-crops.pdf`(2쪽)
- [x] 2026 안전관리론 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-safety-mgmt.pdf`(2쪽)
- [x] 2026 응용역학개론 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-applied-mech.pdf`(4쪽)
- [x] 2026 임업경영 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-forest-mgmt.pdf`(2쪽)
- [x] 2026 자료조직개론 20문항 (2026-12-29 공개, 분리 검수·375px 통과). 새 과목 키 `cs-data-org`, 문제지 사본 `.cache/papers/2026-local9-cs-data-org.pdf`(3쪽)
- [x] 2026 재난관리론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-disaster-mgmt.pdf`(2쪽)
- [x] 2026 재배학개론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-cultivation.pdf`(2쪽)
- [x] 2026 전기기기 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-elec-machines.pdf`(3쪽). 10번(인가전압 일정 조건)·18번(‘피치값’ 표현)은 해설에 해석을 적음
- [x] 2026 전기이론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-elec-theory.pdf`(4쪽)
- [x] 2026 전자공학개론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-electronics.pdf`(4쪽)
- [x] 2026 정보봉사개론 19문항 (2026-12-30 공개, 분리 검수·375px 통과). 새 과목 키 `cs-info-service`, 문제지 사본 `.cache/papers/2026-local9-cs-info-service.pdf`(2쪽). **19번은 초안 보류**: 공식 정답 ②가 Cranfield II 원보고서(제2권 8장 253~259쪽, 초록≥표제, 개념 색인은 확장 시 개선 → 원자료로는 ③)와 어긋남. 사용자 결정 대기
- [x] 2026 조림 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2026-local9-cs-silviculture.pdf`(2쪽)
- [x] 2026 지역사회간호 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 새 과목 키 `cs-community-nursing`, 문제지 사본 `.cache/papers/2026-local9-cs-community-nursing.pdf`(2쪽). 작업 순서상 연번보다 먼저 올림(사용자 요청)
- [x] 2026 지적전산학개론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 새 과목 키 `cs-cadastral-computing`, 문제지 사본 `.cache/papers/2026-local9-cs-cadastral-computing.pdf`(2쪽). 19번 운영규정은 2026-12-03 전부개정(풀이에 표시)
- [x] 2026 지적측량 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 새 과목 키 `cs-cadastral-surveying`, 문제지 사본 `.cache/papers/2026-local9-cs-cadastral-surveying.pdf`(2쪽)
- [x] 2026 토목설계 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 과목 키 `cs-civil-design`, 문제지 사본 `.cache/papers/2026-local9-cs-civil-design.pdf`(4쪽). 17번 선지 ②는 200 mm와 1/2 둘 다 틀림(풀이에 표시)
- [x] 2026 통신이론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 새 과목 키 `cs-comm-theory`, 문제지 사본 `.cache/papers/2026-local9-cs-comm-theory.pdf`(4쪽). 17번은 ①이 ‘미분기 뒤 포락선 검파’를 전제해야 성립(풀이에 표시)
- [x] 2026 화학 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 과목 키 `cs-chemistry`, 문제지 사본 `.cache/papers/2026-local9-cs-chemistry.pdf`(2쪽). 다음은 화학공학일반 → 환경공학개론
- [x] 2026 화학공학일반 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 과목 키 `cs-chem-eng`, 문제지 사본 `.cache/papers/2026-local9-cs-chem-eng.pdf`(2쪽). 다음은 환경공학개론
- [x] 2026 환경공학개론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 과목 키 `cs-env-eng`, 문제지 사본 `.cache/papers/2026-local9-cs-env-eng.pdf`(2쪽)
- [x] 2026 전 과목 완료(2026-12-30, 정답표 마지막 과목이 환경공학개론). 남은 것: 정보봉사개론 19번 보류(사용자 결정 대기)
- [x] 2025 국어 20문항 (2026-12-30 공개, 분리 검수·375px 통과)
- [x] 2025 영어 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지는 gosi24에 사본이 없어 공식 게시글 4738에서 Playwright `DownloadAllFile`로 전 과목 zip(안에 PDF zip)을 받았다. 한국사·전문과목도 같은 방법
- [x] 2025 한국사 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-history.pdf`(2쪽, 공식 zip에서 추출)
- [x] 2025 행정법총론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-admin-law.pdf`(4쪽, 공식 zip에서 추출), `part: elective`
- [x] 2025 행정학개론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-public-admin.pdf`(2쪽, 공식 zip에서 추출), `part: elective`
- [x] 2025 교육학개론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-education.pdf`(2쪽, 공식 zip에서 추출), `part: elective`
- [x] 2025 사회복지학개론 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-social-welfare.pdf`(2쪽, 공식 zip에서 추출), `part: elective`
- [x] 2025 회계학 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-accounting.pdf`(4쪽, 공식 zip에서 추출), `part: elective`
- [x] 2025 컴퓨터일반 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-computer.pdf`(2쪽, 공식 zip에서 추출), `part: elective`
- [x] 2025 지방세법 20문항 (2026-12-30 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-local-tax-law.pdf`(3쪽, 공식 zip에서 추출), `part: elective`. 법령은 law.go.kr 현행 조문(`lsInfoR.do`에 lsiSeq·efYd POST)으로 확인
- [x] 2025 정보보호론 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-infosec.pdf`(2쪽, 공식 zip에서 추출), `part: elective`
- [x] 2025 간호관리 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-nursing-mgmt.pdf`(2쪽, 공식 zip에서 추출), `part: elective`
- [x] 2025 건축계획 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-arch-plan.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 16번은 2027-03-09 시행 주택법 개정을 풀이에 안내
- [x] 2025 건축구조 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-arch-struct.pdf`(2쪽, 공식 zip에서 추출), `part: elective`
- [x] 2025 공업화학 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-ind-chem.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 16번은 입체 이성질체를 포함한 5개. 다음은 공중보건
- [x] 2025 공중보건 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-public-health.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 15번은 제5차 계획 기준임을 풀이에 안내. 다음은 기계설계
- [x] 2025 기계설계 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-mech-design.pdf`(3쪽, 공식 zip에서 추출), `part: elective`. 다음은 기계일반
- [x] 2025 기계일반 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-mech-general.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 다음은 보건행정
- [x] 2025 보건행정 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-health-admin.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 다음은 식용작물
- [x] 2025 식용작물 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-food-crops.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 다음은 안전관리론
- [x] 2025 안전관리론 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-safety-mgmt.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 6번은 2027-04-14 시행 소방기본법 개정을 풀이에 안내. 다음은 정답표 연번 15 응용역학개론
- [x] 2025 응용역학개론 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-applied-mech.pdf`(4쪽, 공식 zip에서 추출), `part: elective`. 다음은 정답표 연번 16 (2026 순서상 임업경영)
- [x] 2025 임업경영 19문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-forest-mgmt.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. **7번은 초안 보류**: 공식 정답 ③(560만 원 = 1,400 − 700×1.2)이 일반 시장가역산식 1,400/1.2 − 700 ≈ 466.7만 원과 어긋남. 사용자 결정 대기. 다음은 정답표 연번 16 뒤 과목(2026 순서상 자료조직개론)
- [x] 2025 자료조직개론 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-data-org.pdf`(3쪽, 공식 zip에서 추출), `part: elective`. 2·11·17번 등 일부 규칙 원문은 1차 자료 미확인. 다음은 정답표 연번 18
- [x] 2025 재난관리론 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-disaster-mgmt.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 19번은 2025-08-19 시행 개정(60일→120일)을 풀이에 안내. 다음은 정답표 연번 19 재배학개론
- [x] 2025 재배학개론 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-cultivation.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 전 과목 zip은 `.cache/local9-2025-zip/download.zip`(게시글 4738). 다음은 정답표 연번 20
- [x] 2025 전기기기 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-elec-machines.pdf`(3쪽, 공식 zip에서 추출), `part: elective`. 다음은 정답표 연번 21
- [x] 2025 전기이론 20문항 (2026-12-31 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-elec-theory.pdf`(4쪽, 공식 zip에서 추출), `part: elective`. 다음은 정답표 연번 22
- [x] 2025 전자공학개론 20문항 (2027-01-01 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-electronics.pdf`(4쪽, 공식 zip에서 추출), `part: elective`. 다음은 정답표 연번 24 정보봉사개론(연번 23 정보보호론은 완료)
- [x] 2025 정보봉사개론 20문항 (2027-01-01 공개, 분리 검수·375px 통과). 문제지 사본 `.cache/papers/2025-local9-cs-info-service.pdf`(2쪽, 공식 zip에서 추출), `part: elective`. 15번(번기·셰라)은 원전 도해 미확인. 다음은 정답표 연번 25 이후 과목
- [ ] 2025 나머지 전문과목, 그 뒤 2024년도 이전
