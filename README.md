# Mango AI Workspace

서비스기획자가 **Mango(망고)에게 업무를 지시하고, 기획 결과를 검수하는 방식**으로 일하기 위한 개인 스킬 저장소입니다.

Mango는 요청과 과거 기록을 확인하고, 필요한 분석·기획·스토리보드·검토 업무를 조정합니다. 업무 문서는 기본적으로 Markdown으로 저장하며, 초안·수정본·결정 이유·승인 이력을 다음 작업에서 다시 활용합니다.

**업무 완료 기준은 기획 산출물 검수 승인 및 개발 전달 준비 완료입니다.** 요구사항·정책·예외·화면 설명·인수 기준을 다루며, 일상 기획 업무에 제품 개발·배포 절차를 자동으로 붙이지 않습니다.

## 전체 업무 폴더에서 시작하기

> 망고야, 여행준비 알림톡 인터뷰를 읽고 중복 발송 문제를 분석해 줘. 정책과 화면을 개선하고 개발팀에 넘길 자료까지 준비해 줘.

이런 요청 하나로 시작합니다. 아래는 가상의 알림톡 개선 사례입니다. **주황색은 내가 직접 하는 일**, 파란색은 Mango가 조율하는 일, 초록색은 확인된 결과입니다. 각 단계의 분기와 예외는 [상세 플로우차트](#일하는-흐름)에서 볼 수 있습니다.

```mermaid
flowchart TD
    A["처음 한 번 · 전체 업무 폴더에 Mango 설정"]:::user --> B["Mango에게 목표와 자료 전달"]:::user
    B --> C["기존 자료와 Wiki 확인 · 프로젝트와 업무 선택"]:::work
    C --> D["역할 배정 · 인터뷰와 현행 서비스 분석"]:::work
    D --> E{"정책 결정이 필요한가?"}
    E -->|예| F["선택지와 영향을 보고 결정"]:::user
    F --> G["요구사항과 예외 작성 · 필요한 화면 연결"]:::work
    E -->|아니요| G
    G --> H["문서와 화면 대조 · 검수할 버전 제출"]:::work
    H --> I{"내가 검수한 결과는?"}:::user
    I -->|수정 요청| J["같은 업무에서 수정하고 다시 검토"]:::work
    J --> H
    I -->|승인| K["승인본과 개발 전달 자료 확인"]:::work
    K --> L["기획 완료 · 결정과 근거를 다음 업무에 연결"]:::done
    classDef user fill:#ffedd5,stroke:#c2410c,color:#7c2d12
    classDef work fill:#eff6ff,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
```

[① 최초 설정](#1-최초-설정) · [② 업무 접수](#2-업무-접수) · [③ 담당자 배정](#3-담당자-배정) · [④ 분석과 정책 결정](#4-분석과-정책-결정) · [⑤ 화면과 경로 검증](#5-화면과-경로-검증) · [⑥ 검수와 수정](#6-검수와-수정) · [⑦ 완료와 재개](#7-완료와-재개)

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

아래 예시에서는 **여행준비 알림톡이 두 번 왔다**는 인터뷰 한 건을 출발점으로 삼습니다. 사용자는 Mango와 대화하고, 필요할 때 담당 세션을 열어 진행 상황을 확인합니다. 이미 설치했다면 [업무 접수](#2-업무-접수)부터 시작하세요.

### 1. 최초 설정

```mermaid
flowchart TD
    A["저장소를 내려받고 전체 업무 폴더 지정"]:::user --> B["업무 폴더에 Mango 스킬 설치"]:::user
    B --> C["Claude Code 또는 Orca에서 업무 폴더 열기"]:::user
    C --> D["Mango 호출 · 파일 권한과 실행 도구 확인"]:::work
    D --> E{"관리 폴더를 안전하게 쓸 수 있나?"}
    E -->|권한 부족 또는 이름 충돌| F["원본을 보존하고 경로와 권한 확인"]:::user
    F --> D
    E -->|예| G["Mango 폴더 준비 · 기존 자료 경로 색인"]:::work
    G --> H["프로젝트와 Wiki 확인 · 읽지 못한 자료 표시"]:::done
    classDef user fill:#ffedd5,stroke:#c2410c,color:#7c2d12
    classDef work fill:#eff6ff,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
```

[초기 설정 프롬프트](docs/setup-prompt.md)를 사용하세요. 자동 호출이 되지 않으면 `/service-planning-mango`로 시작합니다. 기존 파일은 제자리에 두고 필요한 원문만 읽습니다. 파일명과 경로가 담긴 색인도 공개 저장소 밖에 둡니다.

### 2. 업무 접수

```mermaid
flowchart TD
    A["망고야, 알림톡 중복 발송 문제를 확인해 줘"]:::user --> B["관련 프로젝트·업무 목록·결정·승인본 조회"]:::work
    B --> C{"어떤 요청인가?"}
    C -->|단순 조회| D["근거와 현황 답변"]:::done
    C -->|기존 업무| E["기존 카드 재개"]:::work
    C -->|새 업무| F["프로젝트 선택·카드 생성"]:::work
    E --> G["목표·범위·입력 자료·완료 조건 기록"]:::work
    F --> G
    G --> H["업무 카드와 산출물 저장 위치 확인"]:::done
    classDef user fill:#ffedd5,stroke:#c2410c,color:#7c2d12
    classDef work fill:#eff6ff,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
```

“이전에 발송 시간을 왜 바꿨지?”는 조회로 끝납니다. “그 정책을 이번에 바꿔 줘”는 업무로 이어집니다. Mango가 프로젝트와 업무 ID를 정하고, 서로 다른 서비스의 정책이 섞일 위험이 있을 때만 범위를 확인합니다.

### 3. 담당자 배정

담당자를 직접 고를 필요가 없습니다. “망고야, 알림톡 개선 기획안만 작성해 줘”라고 하면 기획 담당이 맡고, 근거가 부족할 때 분석 담당이 참여합니다. 화면 작업을 요청하면 스토리보드 담당이 참여합니다. 주요 결과물은 작성자와 다른 검토 담당에게 우선 맡깁니다. 간단한 조회와 문구 수정은 Mango가 직접 처리합니다. [업무별 담당자 배정 기준 보기](skills/service-planning-mango/references/workflow-and-roles.md#업무별-담당자-배정)

```mermaid
flowchart TD
    A["업무 분해·담당자 지정"]:::work --> B{"별도 담당자가 필요한가?"}
    B -->|아니요| C["Mango가 직접 수행"]:::work
    B -->|예| D{"독립 세션 지원?"}
    D -->|예| E["세션 생성·재사용 후 배정"]:::work
    E --> F{"작업 시작 확인?"}
    F -->|예| G["세션 열기 위치 안내"]:::work
    D -->|아니요| H["제약과 원인 안내"]:::work
    F -->|아니요| H
    H --> I{"직접 열람 필수?"}
    I -->|예| J["대기 후 환경 재확인"]:::user
    J --> D
    I -->|아니요| K["내부 작업자 또는 직접 수행"]:::work
    C --> L["담당별 산출물 확인"]:::done
    G --> L
    K --> L
    classDef user fill:#ffedd5,stroke:#c2410c,color:#7c2d12
    classDef work fill:#eff6ff,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
```

예를 들어 인터뷰 분석과 기존 발송 정책 조사는 동시에 진행할 수 있습니다. 정책 결정에 영향을 받는 화면은 결정 후 수정합니다. 같은 파일이나 Figma 프레임을 두 담당자가 동시에 수정하지 않습니다.

[세션 직접 열기 테스트](docs/usage-guide.md#담당자-세션-직접-열기)로 앱에서 각 담당자의 작업을 실제로 볼 수 있는지 확인하세요. 내부 작업자에게 실행 ID가 있어도 별도 대화창이 열리는지는 앱에 따라 다릅니다.

### 4. 분석과 정책 결정

```mermaid
flowchart TD
    A["인터뷰 원문·기존 정책·발송 기록 대조"]:::work --> B["확인된 사실과 원인 가설 분리"]:::work
    B --> C{"기존 결정으로 처리할 수 있나?"}
    C -->|예| D["유효한 정책과 근거 연결"]:::work
    C -->|아니요| E["선택지·영향·추천안 정리"]:::work
    E --> F["정책 선택 또는 추가 자료 제공"]:::user
    F --> G["결정 이유와 적용 범위 기록"]:::work
    D --> H["현행과 개선 흐름 비교 · 요구사항 작성"]:::work
    G --> H
    H --> I["정책·예외·인수 기준을 요구사항 ID로 연결"]:::done
    classDef user fill:#ffedd5,stroke:#c2410c,color:#7c2d12
    classDef work fill:#eff6ff,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
```

인터뷰에서 확인한 사실은 사용자가 알림을 두 번 받았다고 말한 것입니다. 재시도가 원인이었는지는 발송 기록을 확인해야 합니다. 증거가 부족하면 원인은 미확인으로 남깁니다. 답변이 필요한 부분만 대기하고 나머지 분석은 계속합니다.

필요하면 [into](docs/skill-catalog.md#into)로 원문을 정리합니다. [기획 보고서](skills/service-planning-mango/assets/templates/report.md)는 결론부터 쓰고 AS-IS와 TO-BE를 플로우차트로 비교합니다.

### 5. 화면과 경로 검증

```mermaid
flowchart TD
    A{"화면 작업이 포함됐나?"}
    A -->|아니요| B["문서 검토"]:::done
    A -->|예| C["메뉴별 탭·검색·필터·권한 조합 나열"]:::work
    C --> D{"기존 Figma 파일에 반영할 수 있나?"}
    D -->|아니요| E["미반영 기록·문서 우선 작성"]:::work
    E --> F["연결과 편집 권한 확인"]:::user
    F --> D
    D -->|예| G["상태별 화면 작성 · 버튼과 복귀 경로 연결"]:::work
    G --> H["진입부터 정상·오류·취소·복귀까지 실행"]:::work
    H --> I{"누락 또는 미확인 경로가 있나?"}
    I -->|누락이나 오연결| G
    I -->|실행 확인 불가| J["검수 보류·확인 수단 확보"]:::work
    J --> H
    I -->|없음| K["화면·경로 검증 근거 저장"]:::done
    classDef user fill:#ffedd5,stroke:#c2410c,color:#7c2d12
    classDef work fill:#eff6ff,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
```

예를 들어 발송 실패 탭에서 기간을 선택하고 3페이지의 상세 내역을 열었다면, 뒤로 갈 때 탭·기간·페이지·스크롤 위치가 복원되는지 확인합니다. [메뉴별 검수 규칙](skills/service-planning-mango/references/figma-navigation.md)에 따라 다른 진입점도 각각 확인합니다.

### 6. 검수와 수정

```mermaid
flowchart TD
    A["Mango가 요구사항·정책·산출물 대조"]:::work --> B{"누락이나 모순이 있나?"}
    B -->|예| C["수정 후 경로 재검증"]:::work
    C --> A
    B -->|없음| D["검수 버전 보존 · 변경점과 링크 제출"]:::work
    D --> E{"내 검수 결과는?"}:::user
    E -->|수정 요청| F["같은 카드에서 새 버전 작성"]:::work
    F --> C
    E -->|보류| G["보류·재개 조건 기록"]:::work
    G -->|재개 요청| A
    E -->|승인| H["승인자·시각·버전·범위 기록"]:::done
    classDef user fill:#ffedd5,stroke:#c2410c,color:#7c2d12
    classDef work fill:#eff6ff,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
```

> “발송 실패 시 재시도 조건을 보완해 줘.” → Mango가 기존 초안을 보존하고 수정본을 제출합니다.
>
> “보고서 v002와 이번에 확인한 화면을 승인해.” → 해당 버전에만 승인을 기록합니다.

검수 이력은 같은 업무 카드에 남깁니다. 담당자 실행이 끝나도 사용자 승인은 별도입니다. 승인 후 내용이 바뀌면 변경된 범위의 검수를 다시 엽니다.

### 7. 완료와 재개

```mermaid
flowchart TD
    A["승인본·화면 근거·인수 기준·협의 사항 정리"]:::work --> B{"개발 전달 자료가 준비됐나?"}
    B -->|아니요| C["누락 보완 · 내용이 바뀌면 다시 승인받기"]:::work
    C --> A
    B -->|예| D["전달 자료와 링크 확인 · 업무 완료 기록"]:::done
    D --> E["현재 맥락·업무 목록·결정·Wiki 갱신"]:::work
    E --> F["산출물 위치와 남은 협의 사항 안내"]:::work
    F --> G["다음 대화에서 이전 결정이나 후속 작업 요청"]:::user
    G --> H["승인 근거를 찾아 답하거나 해당 업무 재개"]:::work
    classDef user fill:#ffedd5,stroke:#c2410c,color:#7c2d12
    classDef work fill:#eff6ff,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
```

**완료 지점은 사용자 승인과 개발 전달 준비입니다.** [전달 문서](skills/service-planning-mango/assets/templates/handoff.md)를 준비한 뒤 실제 발송은 별도 요청이 있을 때만 진행합니다. 개발·배포는 이 흐름에 포함하지 않습니다.

[폴더와 Wiki 운영 방식](skills/service-planning-mango/references/workspace.md)에 따라 Mango는 대화 중에 주제별 지식과 출처를 갱신합니다. 다음에 “알림톡 재시도 기준을 왜 이렇게 정했지?”라고 물으면 결정 기록과 승인본까지 찾아 답합니다.

### 작업이 중간에 멈췄다면

```mermaid
flowchart TD
    A["자료 부족·실행 실패·저장 중단"]:::work --> B["완료한 범위와 남은 단계 기록"]:::work
    B --> C{"사용자 조치가 필요한가?"}
    C -->|예| D["필요한 답변이나 권한 제공"]:::user
    C -->|아니요| E["기존 실행 기록·파일·마지막 버전 대조"]:::work
    D --> E
    E --> F["중복과 덮어쓰기를 피하고 미완료 단계부터 재개"]:::done
    classDef user fill:#ffedd5,stroke:#c2410c,color:#7c2d12
    classDef work fill:#eff6ff,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#15803d,color:#14532d
```

“망고야, 어제 멈춘 알림톡 업무를 이어서 해 줘”라고 요청하세요. 저장 기록과 실행 환경에서 확인되는 범위부터 복구합니다. 앱을 닫은 동안 작업이 계속됐다고 가정하지 않습니다.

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
