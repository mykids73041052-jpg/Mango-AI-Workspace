#!/usr/bin/env python3
"""Create a planning workspace/project/task without replacing existing files.

This is a folder-and-Markdown helper, not an agent runtime or a task database.
One Mango owns the shared indexes; run this helper sequentially for a project.
"""

from __future__ import annotations

import argparse
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import re
import sys


KST = timezone(timedelta(hours=9), "Asia/Seoul")
SAFE_ID = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$")
RESERVED = {"CON", "PRN", "AUX", "NUL"} | {f"{p}{n}" for p in ("COM", "LPT") for n in range(1, 10)}


def identifier(value: str) -> str:
    if not SAFE_ID.fullmatch(value) or value.upper() in RESERVED:
        raise argparse.ArgumentTypeError("ID에는 영문·숫자·-·_를 사용하세요(1~64자). 경로나 예약된 장치 이름은 사용할 수 없습니다.")
    return value


def scalar(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def create(args: argparse.Namespace) -> dict:
    root = args.root.expanduser().resolve()
    project = root / "projects" / args.project
    created = []
    preserved = []
    now = datetime.now(KST).isoformat(timespec="seconds")

    def write_new(path: Path, text: str) -> bool:
        # Resolve existing symlinks before making a write outside the chosen root.
        if not path.resolve().is_relative_to(root):
            raise ValueError(f"선택한 업무 폴더 밖으로 이어지는 경로입니다: {path}")
        path.parent.mkdir(parents=True, exist_ok=True)
        try:
            with path.open("x", encoding="utf-8", newline="\n") as stream:
                stream.write(text)
        except FileExistsError:
            if not path.is_file():
                raise ValueError(f"MD 파일이 있어야 할 자리에 다른 항목이 있습니다: {path}")
            preserved.append(str(path))
            return False
        created.append(str(path))
        return True

    def directory(path: Path) -> None:
        if not path.resolve().is_relative_to(root):
            raise ValueError(f"선택한 업무 폴더 밖으로 이어지는 경로입니다: {path}")
        path.mkdir(parents=True, exist_ok=True)

    write_new(root / "README.md", "# 기획 업무 저장소\n\n이 폴더는 실제 업무 문서와 이력을 보관합니다. 스킬 배포용 공개 Git 저장소와 별도로 유지합니다.\n\n프로젝트는 `projects/` 아래에 저장합니다. 새 작업을 시작할 때 해당 프로젝트의 `context.md`, `tasks.md`, 관련 결정과 산출물을 읽습니다.\n")
    write_new(project / "README.md", f"# {args.project}\n\n- [현재 맥락](context.md)\n- [업무 목록](tasks.md)\n- [결정 기록](decisions/)\n- [업무 이력](history/events.md)\n\n완료 기준: 기획 산출물에 대한 사용자 검수 승인 및 개발 전달 준비 완료.\n")
    write_new(project / "context.md", f"# 프로젝트 현재 맥락\n\n생성 시각: {now}\n\n## 목적과 범위\n\n미확인. 사용자 요청과 근거 자료로 보완한다.\n\n## 확정한 결정\n\n아직 없음. 결정 기록의 경로와 근거를 연결한다.\n\n## 진행 중인 업무와 다음 행동\n\n[tasks.md](tasks.md)를 확인한다.\n\n## 미확인 사항\n\n확인이 필요한 항목과 다음 확인 주체를 기록한다.\n\n## 담당 세션\n\n| 업무 ID | 담당 역할 | 앱의 프로젝트·세션 이름 | 열기 링크 또는 찾는 위치 | 작업 중 직접 열람 확인 |\n|---|---|---|---|---|\n\n## 관련 자료\n\n자료 경로·링크·버전을 기록한다.\n")
    write_new(project / "tasks.md", "# 업무 목록\n\nMango가 업무 변경 후 원본 task.md를 기준으로 이 목록을 갱신한다. 상태: todo / doing / review / waiting / done.\n\n| ID | 업무 | 상태 | 다음 행동 |\n|---|---|---|---|\n")
    write_new(project / "history" / "events.md", "# 업무 이력\n\n결정·실행·검수·수정 내역을 시간순으로 추가한다. 과거 기록은 지우지 않고 정정 기록을 추가한다.\n")
    directory(project / "decisions")
    directory(project / "tasks")

    task_path = None
    if args.task_id:
        task_path = project / "tasks" / args.task_id
        for name in ("briefs", "artifacts", "reviews", "versions", "worker-output"):
            directory(task_path / name)
        task_file = task_path / "task.md"
        added_task = write_new(task_file, f'''---
task_id: {scalar(args.task_id)}
project: {scalar(args.project)}
title: {scalar(args.title)}
status: todo
execution: not_started
review: not_requested
hold: false
owner: mango
priority: unset
due_at: null
created_at: {scalar(now)}
updated_at: {scalar(now)}
---

# {args.title}

## 목적과 범위

사용자 요청과 원문 자료를 근거로 작성한다.

## 입력 자료와 기준 버전

미확인. 실제 입력 자료를 연결한다.

## 완료 기준

기획 산출물의 검수 승인 및 개발 전달 준비 완료. 업무 범위에 맞게 구체화한다.

## 다음 행동

Mango가 관련 맥락을 읽고 작업 범위·입력 자료·담당·기한을 확인한다.

## 작업 배정과 실행 근거

아직 실제 작업자를 실행하지 않았다.

## 산출물과 검수 묶음

아직 없음. 파일 경로, 버전, Figma 근거와 검수 기록을 연결한다.

## 대기·보류·수정 이력

아직 없음.
''')
        index_path = project / "tasks.md"
        index = index_path.read_text(encoding="utf-8")
        if f"| {args.task_id} |" not in index:
            actual_text = task_file.read_text(encoding="utf-8")
            title_match = re.search(r"^title: (.+)$", actual_text, re.MULTILINE)
            status_match = re.search(r"^status: ([a-z_]+)$", actual_text, re.MULTILINE)
            title = args.title
            if title_match:
                try:
                    title = json.loads(title_match.group(1))
                except json.JSONDecodeError:
                    title = title_match.group(1).strip()
            title = str(title).replace("|", "\\|").replace("[", "\\[").replace("]", "\\]").replace("\n", " ")
            status = status_match.group(1) if status_match else "todo"
            with index_path.open("a", encoding="utf-8", newline="\n") as stream:
                stream.write(f"| {args.task_id} | [{title}](tasks/{args.task_id}/task.md) | {status} | task.md 확인 |\n")
        if added_task:
            with (project / "history" / "events.md").open("a", encoding="utf-8", newline="\n") as stream:
                stream.write(f"\n- {now} · 업무 폴더 생성 · [{args.task_id}](../tasks/{args.task_id}/task.md). 실제 AI 실행과 검수 승인은 아직 없음.\n")

    return {"root": str(root), "project": str(project), "task": str(task_path) if task_path else None, "created_files": created, "preserved_files": preserved, "note": "폴더와 MD 초기화만 수행했습니다. Mango가 입력 자료·작업 지시·상태·산출물·검수 기록을 이어서 작성해야 합니다."}


def main() -> int:
    parser = argparse.ArgumentParser(description="기획 업무 폴더와 MD를 기존 파일 보존 방식으로 생성")
    parser.add_argument("--root", required=True, type=Path, help="스킬 배포 저장소와 별도로 사용할 실제 업무 저장 폴더")
    parser.add_argument("--project", required=True, type=identifier, help="프로젝트 ID")
    parser.add_argument("--task-id", type=identifier, help="선택: 업무 ID")
    parser.add_argument("--title", help="업무 이름 (--task-id와 함께 사용)")
    args = parser.parse_args()
    if bool(args.task_id) != bool(args.title):
        parser.error("--task-id와 --title은 함께 지정하세요.")
    if args.title and (not args.title.strip() or "\n" in args.title or "\r" in args.title):
        parser.error("업무 이름은 비어 있지 않은 한 줄로 입력하세요.")
    try:
        print(json.dumps(create(args), ensure_ascii=False, indent=2))
    except (OSError, ValueError) as exc:
        print(f"초기화 중단: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
