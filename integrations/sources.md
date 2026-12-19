# 외부 스킬과 도구의 사용 기준

확인일: 2026-12-19 (Asia/Seoul)

이 저장소의 직접 배포 대상은 `service-planning-chief`다. 아래 원본은 출처와 사용할 범위를 함께 관리한다. 원본 전체를 복사하거나 자동 설치하지 않았으며, 사용자 PC의 설치 여부는 현장에서 확인한다. 스킬별 실제 사용 과정은 [스킬 카탈로그](../docs/skill-catalog.md)를 참고한다.

## 구성과 역할

| 구성요소 | 출처 | 현재 적용 | Chief와의 관계 |
|---|---|---|---|
| chief-of-staff-lite | [jha0313/skills_repo](https://github.com/jha0313/skills_repo/tree/main/chief-of-staff-lite) | 업무 분해·보고·이력의 설계 참고 | 원본 실행 코드를 포함하지 않는다. 기획 완료와 사람의 검수 승인을 별도로 정의한다. |
| into | [jha0313/skills_repo/into](https://github.com/jha0313/skills_repo/tree/main/into) | 자료 설명이 필요한 단계에서 선택 | 실제 설치된 전체 패키지를 사용한다. 결과를 MD로 저장하고 업무와 연결하는 책임은 Chief에 있다. |
| Superpowers | [obra/superpowers](https://github.com/obra/superpowers) | 참고 목록에 보관 | 기획에 필요한 원칙만 적합성을 확인한다. 구현 계획·개발 실행 흐름을 기본 기획 절차로 추가하지 않는다. |
| ECC | [affaan-m/ECC](https://github.com/affaan-m/ECC) | 참고 목록에 보관 | 필요한 검색·검토 기능을 선택 검토한다. 전체 플러그인·수동 설치·훅을 중복 적용하지 않는다. |
| Figma | 사용자가 Claude에 이미 설치한 스킬 | 기존 연결 재사용 | 작업을 수행할 세션의 실제 읽기·편집 권한을 확인하고 대상 파일·프레임 범위에 반영한다. |
| Orca | [공식 문서](https://orca.dev/docs/cli/orchestration) | 실제 설치 환경에서 우선 확인할 실행 도구 | Chief가 업무를 판단하고, Orca는 지원되는 실행·작업자·보고 기능을 제공한다. |

## 출처와 버전 기록

[versions.lock.json](versions.lock.json)은 조사 시점에 확인한 원본 커밋을 기록한다. 원본을 가져오는 스크립트나 버전 강제 도구가 이 기록에 연결되어 있지는 않다. 이 파일이 있다는 이유로 사용자의 실제 설치 버전이 고정되었다고 판단하지 않는다.

외부 패키지를 실제 도입할 때 원본 URL, 선택한 구성요소, 정확한 버전/커밋, 설치 방식, 설치 위치, 훅·자동 실행 범위와 확인 결과를 업무 환경의 로컬 설치 기록에 남긴다. 새 PC에서도 동일한 구성을 재현하려면 실제 설치본과 기록이 일치하는지 확인한다.

## 도입 절차

1. 사용할 기획 업무를 먼저 정하고 [스킬 추가 기준](../docs/add-a-skill.md)에 사용 과정을 작성한다.
2. 기존 설치 목록과 연결을 읽어 같은 기능의 중복 설치 여부를 확인한다.
3. 원본의 라이선스와 함께 필요한 참조 파일·스크립트·훅을 확인한다. `SKILL.md` 하나만 복사해 상대 참조를 끊지 않는다.
4. 원본에서 현재 안내하는 공식 설치 방법을 확인해 선택한 구성만 설치한다.
5. 실제 기획 업무 한 건에서 입력, 저장 결과, 사용자 검수와 재시작 후 이력 조회를 확인한다.
6. 선택 버전과 실제 확인 결과를 기록한다. 설정 변경이 없는 단순 자료 설명에는 불필요한 설치를 추가하지 않는다.

## 실행 환경을 확인할 때

Claude Code는 프로젝트의 `.claude/skills/` 또는 사용자 홈의 `.claude/skills/`에 있는 스킬을 읽는다. 이 저장소의 설치 도구는 선택한 위치에 Chief 폴더 전체를 복사한다. [Claude Code 스킬 공식 문서](https://code.claude.com/docs/en/skills)

Orca의 명령은 설치 버전과 실행 중인 환경에 따라 달라질 수 있다. 해당 환경의 실행 파일을 확인한 뒤 상태와 `skills get orchestration` 가이드를 읽고 사용 가능한 기능만 실행한다. 공개 문서의 예시만 보고 작업자나 세션이 실행됐다고 보고하지 않는다. [Orca 스킬 가이드](https://orca.dev/docs/cli/skills) · [Orchestration](https://orca.dev/docs/cli/orchestration)

Figma는 기존 스킬을 호출한다. 화면 편집 도구가 지원되고 대상 파일 편집 권한이 있는지 확인한 뒤 작업한다. 편집이 불가능하면 화면 설명과 전달 자료를 MD로 준비하고 실제 Figma 반영은 대기로 남긴다. [Figma 공식 MCP 문서](https://developers.figma.com/docs/figma-mcp-server/)

## HTML 시안과 로컬 앱 목표

[HTML 시안](../apps/chief-dashboard/preview.html)은 브라우저에서 사용 절차를 검토하기 위한 예시다. 로컬 파일·세션·Figma를 제어하지 않는다. 향후 Claude Artifact 앱으로 적용할 때 실제 지원 방식과 로컬 기능을 확인하고, 이 시안의 업무 규칙과 UI를 재사용한다. [Claude Artifact 앱 공식 안내](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app)

이번 패키지는 별도의 Chief 시스템 개발 팀이나 개발 프로젝트를 시작하지 않는다. 설치된 AI 도구로 기획 업무를 수행하는 스킬, 문서 양식, 사용 안내와 화면 초안을 제공한다.
