---
name: vercel-cost-check
description: Vercel 사용량·청구 요약을 프로젝트별로 분석해 비용 원인을 찾고 solve-test의 배포 비용을 줄인다. "Vercel 요금/usage summary 분석해줘", "배포 비용 줄여줘", 청구 화면 캡처를 보냈을 때 사용한다.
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

다른 프로젝트(allranks 등)의 코드 점검은 사용자가 요청할 때만 한다.

## 3. 배포 (사용자가 요청할 때)

- 다른 세션이 작업 폴더를 바꾸는 중인지 `pgrep`과 `git status`로 확인한다. 변환·빌드가 돌고 있으면 그 파일을 건드리지 않는다. 그동안의 빌드 검증은 `git archive HEAD` 사본에서 한다.
- 이미지를 일괄 변환한 커밋이면 `out/**/*.html`의 `/passages/` 참조가 모두 `out/`에 있는지 대조한다.
- 검증 네 가지(`CLAUDE.md` 완료 기준) 후 `npm run deploy`. 끝나면 운영에서 대표 문항 페이지와 그 이미지의 HTTP 200을 확인한다.
