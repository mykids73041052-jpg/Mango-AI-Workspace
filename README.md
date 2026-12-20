# Mango AI Workspace

서비스기획자가 **Mango(망고)에게 업무를 지시하고, 기획 결과를 검수하는 방식**으로 일하기 위한 개인 스킬 저장소입니다.

Mango는 요청과 과거 기록을 확인하고, 필요한 분석·기획·스토리보드·검토 업무를 조정합니다. 업무 문서는 기본적으로 Markdown으로 저장하며, 초안·수정본·결정 이유·승인 이력을 다음 작업에서 다시 활용합니다.

**업무 완료 기준은 기획 산출물 검수 승인 및 개발 전달 준비 완료입니다.** 요구사항·정책·예외·화면 설명·인수 기준을 다루며, 일상 기획 업무에 제품 개발·배포 절차를 자동으로 붙이지 않습니다.

## 전체 업무 폴더에서 시작하기

[최초 설정](docs/setup-prompt.md) 후 전체 업무 폴더에서 **“망고야, 기존 자료를 파악하고 오늘 검수할 일을 알려 줘”**라고 요청하세요. 스킬이 자동 선택되지 않으면 `/service-planning-mango`로 시작하세요.

```mermaid
flowchart TD
    A["전체 업무 폴더에서 Mango에게 요청"] --> B["기존 자료와 관련 Wiki 확인"]
    B --> C{"조회만 필요한가?"}
    C -->|예| D["근거와 현재 상태 보고"]
    C -->|아니요| E["기존 프로젝트 재사용 또는 새 업무 배치"]
    E --> F["산출물 작성과 사용자 검수"]
    F --> G["결정과 미확인 사항을 구분해 Wiki와 이력 갱신"]
    G --> H["다음 업무에 재사용"]
```

[폴더와 Wiki 운영 방식](skills/service-planning-mango/references/workspace.md) · 옵시디언 없이 Markdown으로 관리합니다. 기존 자료는 제자리에 보존합니다. 파일명과 경로가 포함된 색인도 업무 자료이므로 공개 저장소와 분리하세요.

## 빠른 안내

| 하고 싶은 일 | 먼저 볼 곳 |
|---|---|
| 설치하고 첫 업무 시작하기 | 아래의 [시작하기](#시작하기) |
| 실제 사용 흐름과 지시 예시 확인하기 | [사용 가이드](docs/usage-guide.md) |
| Mango·into·Figma 등의 역할과 사용 과정 확인하기 | [스킬 목록과 사용 절차](docs/skill-catalog.md) |
| Claude에 초기 설정을 맡기기 | [초기 설정 프롬프트](docs/setup-prompt.md) |
| 대시보드·칸반 화면을 먼저 보기 | [단일 HTML 시안](apps/mango-dashboard/preview.html) |
| 서비스기획 보고서 작성하기 | [공통 양식](skills/service-planning-mango/assets/templates/report.md) · [지시 예시](docs/usage-guide.md#서비스기획-보고서) |
| 새로운 스킬을 추가하기 | [스킬 추가 규칙](docs/add-a-skill.md) |
| 외부 스킬의 원본과 적용 범위 확인하기 | [외부 자료와 연결 정보](integrations/sources.md) |

[담당자 세션을 직접 여는 방법과 테스트 지시문](docs/usage-guide.md#담당자-세션-직접-열기)으로 현재 앱에서 Mango가 각각의 작업 세션을 만들고 연결할 수 있는지 확인하세요.

## 포함된 것과 실행 조건

| 구성 | 이 저장소에서 제공하는 내용 | 사용하는 방법 |
|---|---|---|
| 서비스기획 Mango | 호출 조건, 업무 수행 순서, 배분·검수·저장 규칙 | Claude Code 등에 스킬을 설치한 뒤 호출 |
| 기획 문서 양식 | 분석, 요구사항, 정책, 화면 설명, 인수 기준, 검수, 결정, 전달 자료 | Mango가 업무에 필요한 양식만 사용 |
| 폴더 초기화 도구 | 프로젝트·업무 폴더와 기본 MD 생성 | Mango의 파일 도구 또는 포함된 Python 도구 사용 |
| 대시보드 HTML | 지시, 칸반, 검수·수정 요청, 업무 기억을 체험하는 시안 | HTML을 내려받아 브라우저에서 열기 |
| 외부 스킬 목록 | into·Superpowers·ECC의 출처와 선택 기준 | 실제 필요에 따라 별도로 연결·설치 |
| Figma 연결 규칙 | 이미 설치된 Figma 스킬에 전달할 자료와 결과 확인 기준 | 기존 연결과 편집 권한을 확인해 재사용 |

스킬을 설치하면 Claude Code의 기존 읽기·쓰기 도구로 기획 문서 작성과 저장을 수행할 수 있습니다. 실제 담당 세션 생성은 현재 실행 환경이 제공하는 기능을 사용합니다. 스킬 파일을 보관한 사실만으로 Orca·Figma·대시보드 연결이 완료되는 것은 아닙니다.

HTML은 **가상의 예시 데이터를 사용하는 화면 시안**입니다. 브라우저 안에서 지시 등록·승인·수정 요청 등을 체험할 수 있으나, 실제 Mango를 실행하거나 Figma·업무 폴더에 기록하지 않습니다. 브라우저 저장 데이터도 실제 업무 기억과 별개입니다.

## 시작하기

### 1. 저장소 내려받기

```bash
git clone https://github.com/mykids73041052-jpg/Mango-AI-Workspace.git
cd Mango-AI-Workspace
```

Git을 사용하지 않는 경우 GitHub의 **Code → Download ZIP**으로 파일을 내려받아 압축을 풀어도 됩니다.

### 2. 사용할 업무 폴더에 Mango 설치하기

설치 도구는 Python 3.10 이상을 사용하며, 별도 Python 패키지를 요구하지 않습니다. 아래 경로를 자신의 **업무 자료를 저장할 폴더**로 바꿔 실행합니다.

Windows:

```powershell
python scripts/install_skill.py --project "C:\Mango-Work"
```

macOS / Linux:

```bash
python3 scripts/install_skill.py --project "$HOME/Mango-Work"
```

설치 위치는 선택한 업무 폴더의 `.claude/skills/service-planning-mango/`입니다. 여러 프로젝트에서 개인 공통 스킬로 사용하려면 `--project` 대신 `--user`를 사용합니다. 같은 스킬을 여러 위치에 중복 설치하기보다 한 방식을 선택합니다.

설치 도구는 이 저장소의 Mango 스킬만 복사합니다. 기존 Figma 연결이나 외부 플러그인을 설치·변경하지 않습니다. Python이 없다면 `skills/service-planning-mango/` 폴더 전체를 원하는 업무 폴더의 `.claude/skills/` 아래에 복사할 수 있습니다.

Claude Code는 프로젝트의 `.claude/skills/` 또는 개인의 `~/.claude/skills/`에 있는 스킬을 사용할 수 있습니다. [Claude Code 공식 안내](https://code.claude.com/docs/en/skills)

### 3. 해당 업무 폴더에서 Mango 호출하기

Orca 안의 Claude Code 또는 직접 실행한 Claude Code에서 **위에서 선택한 업무 폴더**를 작업 위치로 사용하고 다음처럼 지시합니다.

```text
/service-planning-mango

망고야, 기존 자료를 이동하지 말고 프로젝트별로 찾아볼 수 있게 정리해줘.
이 작업 폴더를 업무 저장 기준 경로로 사용해줘.
현재 사용할 수 있는 파일 도구, 담당 세션 실행 기능, 기존 Figma 스킬을 확인해줘.
실제로 확인된 연결 상태를 기록하고, 내가 맡기는 첫 기획 업무부터 진행해줘.
모든 업무 문서는 특별히 요청하지 않으면 MD로 저장해줘.
```

처음 사용할 때는 [초기 설정 프롬프트](docs/setup-prompt.md)를 통째로 전달해도 됩니다. 이미 정해진 경로와 연결은 다음 작업에서 다시 묻지 않도록 업무 기록에 남깁니다.

### 4. 실제 업무 맡기기

```text
여행준비 알림톡 인터뷰 자료를 읽고 개선 요구사항을 정리해줘.
기존 정책과 충돌하거나 결정이 필요한 부분은 따로 표시해줘.
정책과 예외를 MD로 정리한 뒤, 내가 전달한 Figma 화면에 반영하고 검수 요청해줘.
초안과 변경 이유도 같은 업무 이력에 남겨줘.
```

Mango는 이미 받은 자료와 기록을 먼저 찾습니다. 필요한 정보가 부족하면 해당 부분을 질문하고, 독립적으로 진행할 수 있는 작업은 이어갑니다. 작은 요청은 Mango가 직접 처리할 수 있습니다.

## 일하는 흐름

| 단계 | Mango와 담당 AI가 하는 일 | 내가 하는 일 |
|---|---|---|
| 요청 접수 | 목적·범위·완료 조건을 기록하고 관련 이력 조회 | 목표와 필요한 자료 전달 |
| 분석·기획 | 근거, 요구사항, 정책, 예외, 인수 기준 작성·저장 | 필요한 정책 판단에 답변 |
| 화면 반영 | 기존 Figma 스킬로 지정한 화면 작성·수정 | 필요하면 방향 조정 |
| 자체 검토 | 문서·화면 정합성, 누락, 미해결 사항 확인 | — |
| 검수 요청 | 정확한 산출물 버전과 변경점을 묶어 제시 | 승인 또는 수정 요청 |
| 완료·기억 갱신 | 승인 기록, 전달 자료, 현재 맥락과 이력 갱신 | 다음 업무 지시 |

칸반 기본 상태는 **할 일 / 작업 중 / 검수 요청 / 대기 / 완료**입니다. AI 실행 종료와 사람의 검수 승인은 따로 기록합니다. 수정 요청은 같은 업무에서 이어가며 이전 초안과 검수 기록을 보존합니다.

## HTML 시안 보기

간단히 확인하려면 [preview.html](apps/mango-dashboard/preview.html)을 내려받아 브라우저에서 엽니다. GitHub 파일 화면의 **Download raw file**을 사용하면 파일로 받을 수 있습니다.

시안을 수정하려면 `apps/mango-dashboard/`의 `index.html`, `styles.css`, `data.js`, `app.js`를 사용합니다. 여러 파일을 유지한 상태로 `index.html`을 열 수 있습니다.

시안은 대시보드·칸반·검수 상세·업무 기억·사용 흐름·설정 화면을 포함합니다. 실제 운영 목표는 Claude Artifact 기반 로컬 앱에서 같은 흐름을 사용하는 것입니다. 현재 파일은 그 화면과 동작을 검토하기 위한 초안이며, Artifact 설치나 실제 도구 연결을 완료했다고 표시하지 않습니다.

## 파일은 어디에 저장되나요?

스킬 소스는 이 저장소에서 관리합니다. **실제 업무 자료는 처음 정한 업무 폴더에 저장**합니다.

| 내용 | 기본 위치 |
|---|---|
| 전체 안내와 기존 자료 경로 | `Mango/index.md`, `Mango/sources.md` |
| 주제별 지식과 업무 기억 | `Mango/wiki/`, `Mango/memory/` |
| 프로젝트 소개·현재 맥락·업무 목록 | 업무 폴더의 `Mango/projects/<프로젝트>/` |
| 업무 요청·담당·상태 | `Mango/projects/<프로젝트>/tasks/<업무 ID>/task.md` |
| 분석·기획·화면 설명 등 | 해당 업무의 `artifacts/` |
| 검수와 승인 기록 | 해당 업무의 `reviews/` |
| 이전 문서 버전 | 해당 업무의 `versions/` |
| 결정 이유·프로젝트 변경 이력 | 프로젝트의 `decisions/`, `history/` |
| 실제 화면 | 기존 Figma 파일. 링크와 확인 버전은 업무 MD에 저장 |

현재 저장소는 Public입니다. 예시·양식·공통 규칙을 관리하고, 실제 인터뷰 원문·회사 문서·업무 기록·인증 정보는 이 저장소에 넣지 않습니다. 프로젝트의 결정이 모든 프로젝트의 공통 정책으로 자동 승격되지 않도록 구분합니다.

## 스킬 업데이트

저장소를 갱신한 뒤 처음 선택한 설치 방식으로 업데이트합니다.

```bash
git pull --ff-only
```

```powershell
python scripts/install_skill.py --project "C:\Mango-Work" --update
```

macOS / Linux에서는 `python3`와 자신의 경로를 사용합니다. 설치 도구는 기존 설치본을 백업한 뒤 업데이트합니다. 업무 문서와 이력 폴더는 스킬 설치 대상에서 제외되어 별도로 유지됩니다.

새 스킬을 추가할 때는 [스킬 추가 규칙](docs/add-a-skill.md)에 따라 **사용 시점·입력·처리 순서·산출물·저장 위치·검수·완료 조건**을 함께 작성합니다.

## 주요 경로

| 경로 | 용도 |
|---|---|
| `skills/service-planning-mango/` | 설치할 Mango 스킬, 상세 규칙, 양식, 초기화 도구 |
| `scripts/` | 설치와 저장소 관리 보조 도구 |
| `apps/mango-dashboard/` | HTML 화면 시안 |
| `docs/` | 사용자 가이드와 스킬 추가 안내 |
| `integrations/` | 외부 원본과 선택 범위·버전 정보 |

형식 기준: [Agent Skills](https://agentskills.io/specification) · 실행 환경: [Claude Code](https://code.claude.com/docs/en/skills), [Orca](https://orca.dev/docs/cli/skills)
