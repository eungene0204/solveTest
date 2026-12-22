---
name: vercel-cost-check
description: Vercel 사용량·청구 요약을 프로젝트별로 분석해 비용 원인을 찾고 solve-test의 배포 비용을 줄인다. "Vercel 요금/usage summary 분석해줘", "배포 비용 줄여줘", 청구 화면 캡처를 보냈을 때, "업로드 용량 확인해줘", "오래된 배포 지워줘"라고 할 때 사용한다.
---

# Vercel 비용 점검

## 1. 분석 (읽기 전용)

- `vercel usage --group-by project`: 어느 프로젝트의 비용인지 먼저 가른다. 청구 화면은 팀 전체 합계다.
- `vercel usage --breakdown daily`: 하루 사용량으로 주기 말 청구액을 추정한다. Pro 구독료와 포함 크레딧 $20은 따로 계산한다.
- 배포 횟수는 `vercel ls`가 한 쪽(20개)만 보여주므로 `vercel api "/v6/deployments?projectId=<id>&teamId=<id>&limit=100&since=<주기 시작 ms>"`를 페이지 끝까지 받아 `source`(cli·git)와 `target`별로 센다. ID는 `.vercel/project.json`에 있다.
- 설정은 `vercel api "/v9/projects/<id>?teamId=<id>"`의 `resourceConfig`, `deploymentExpiration`, `link`를 본다.

## 2. solve-test의 비용 구조

정적 사이트라 비용은 거의 빌드 CPU와 배포 저장공간이다. 다음 순서로 확인한다.

1. GitHub 푸시의 자동 빌드와 CLI 배포가 겹치는가 → `vercel.json`의 `git.deploymentEnabled: false`가 유지돼야 한다.
2. 배포 횟수 → 모아서 하루 1~2번(`CLAUDE.md` 배포 규칙).
3. 보관 기간 → API(PATCH `/v9/projects`)가 `deploymentExpiration`을 거부한다(2026-12-23). 대시보드 [Build and Deployment](https://vercel.com/eugene204-5519/solve-test/settings/build-and-deployment) → Deployment Retention Policy를 사용자가 바꾼다. 권장: Canceled·Errored·Pre-Production 1일, Production 1주. 최근 배포 일부와 운영 별칭 배포는 남지만, 삭제된 배포는 복구 기간 30일 뒤 되살릴 수 없다는 점을 알린다([문서](https://vercel.com/docs/deployment-retention)).
4. 산출물 크기 → `du -sh out public`. 크롭 이미지는 무손실 WebP다.
5. 저장공간 단가는 GB-월당 $0.10이고, 보관 중인 배포마다 붙는다([문서](https://vercel.com/docs/deployment-storage)). 삭제하면 그때부터 멈추고 이미 쌓인 금액은 남는다. 단가와 한도는 바뀔 수 있으므로 답하기 전에 문서를 다시 확인한다.

**소스 업로드 용량**: Pro의 CLI 업로드 한도는 1GB다([문서](https://vercel.com/docs/limits)). `git archive HEAD | gzip -6 | wc -c`로 잰다. 2026-12-23에 PNG를 WebP로 바꿔 약 1.73GB → 0.98GB가 됐고 여유가 거의 없었다. 다시 넘으면 이미지를 외부 저장소(R2, Vercel Blob)로 옮기는 것을 제안한다.

다른 프로젝트(allranks 등)의 코드 점검은 사용자가 요청할 때만 한다.

## 3. 오래된 배포 삭제 (사용자가 요청할 때)

되살리기 어려우므로, 전체·유지·삭제 개수와 "롤백할 수 없다"는 점을 먼저 알리고 삭제 범위를 확인받는다. 기본 제안은 **별칭 연결 배포 + 최근 운영 배포 3개 + 빌드 중인 배포만 남기기**다.

1. 실행 직전에 배포 목록(`/v6/deployments`, `--paginate`)과 별칭(`/v4/aliases?projectId=…`)을 새로 받아 삭제할 `dpl_` ID를 파일로 만든다. 유지 대상의 URL과 별칭을 출력해 `examatlas.study`가 유지 쪽에 있는지 확인한다.
2. `xargs -n 20 vercel remove --safe --yes < delete.txt > remove.log 2>&1`. `--safe`는 별칭 연결 배포를 건너뛴다. `vercel remove solve-test`를 `--safe` 없이 실행하면 운영까지 지워진다. 300개 안팎은 10분을 넘을 수 있으니 백그라운드로 돌린다.
3. 끝나면 남은 배포 목록을 다시 받고, 운영 첫 화면과 대표 문항의 HTTP 200을 확인한다. 도중에 새로 생긴 배포는 다른 세션의 것일 수 있으므로 지우지 않고 보고한다.

## 4. 배포 (사용자가 요청할 때)

- 다른 세션이 작업 폴더를 바꾸는 중인지 `pgrep`과 `git status`로 확인한다. 변환·빌드가 돌고 있으면 그 파일을 건드리지 않는다. 그동안의 빌드 검증은 `git archive HEAD` 사본에서 한다.
- 이미지를 일괄 변환한 커밋이면 `out/**/*.html`의 `/passages/` 참조가 모두 `out/`에 있는지 대조한다.
- 검증 네 가지(`CLAUDE.md` 완료 기준) 후 `npm run deploy`. 끝나면 운영에서 대표 문항 페이지와 그 이미지의 HTTP 200을 확인한다.
