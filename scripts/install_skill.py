#!/usr/bin/env python3
"""Install only the Mango service planning skill into a chosen Claude Code skill directory."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
from pathlib import Path
import shutil
import sys
import tempfile
import uuid


SKILL_NAME = "service-planning-mango"
SOURCE = Path(__file__).resolve().parents[1] / "skills" / SKILL_NAME


def signature(path: Path) -> dict[str, str]:
    result = {}
    for item in sorted(path.rglob("*")):
        if item.is_file() and "__pycache__" not in item.parts and item.name != ".DS_Store":
            result[item.relative_to(path).as_posix()] = hashlib.sha256(item.read_bytes()).hexdigest()
    return result


def install(args: argparse.Namespace) -> None:
    if not (SOURCE / "SKILL.md").is_file():
        raise ValueError(f"스킬 원본을 찾지 못했습니다: {SOURCE}")
    base = Path.home() if args.user else args.project.expanduser().resolve()
    destination = base / ".claude" / "skills" / SKILL_NAME
    if destination.is_symlink():
        raise ValueError(f"설치 대상이 심볼릭 링크입니다. 실제 설치 위치를 먼저 확인하세요: {destination}")
    if SOURCE == destination.resolve() or SOURCE.is_relative_to(destination.resolve()):
        raise ValueError("원본 스킬 폴더 위에 설치할 수 없습니다.")
    if destination.exists() and not destination.is_dir():
        raise ValueError(f"설치 대상과 같은 이름의 파일이 있습니다: {destination}")
    if destination.is_dir() and signature(SOURCE) == signature(destination):
        print(f"동일한 스킬이 이미 있습니다: {destination}")
        return
    if destination.exists() and not args.update:
        raise ValueError("기존 스킬이 있습니다. 변경 내용을 확인한 뒤 --update를 지정하면 기존 폴더를 백업하고 갱신합니다.")
    print(f"원본: {SOURCE}")
    print(f"설치 대상: {destination}")
    if args.dry_run:
        print("미리보기만 수행했습니다. 파일을 변경하지 않았습니다.")
        return

    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary = Path(tempfile.mkdtemp(prefix=".mango-install-", dir=destination.parent))
    backup = None
    try:
        staged = temporary / SKILL_NAME
        shutil.copytree(SOURCE, staged, ignore=shutil.ignore_patterns("__pycache__", "*.pyc", ".DS_Store"))
        if destination.exists():
            stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
            backup = base / ".mango-skill-backups" / f"{SKILL_NAME}-{stamp}-{uuid.uuid4().hex[:6]}"
            backup.parent.mkdir(parents=True, exist_ok=True)
            destination.rename(backup)
        staged.rename(destination)
    except Exception:
        if backup is not None and backup.exists() and not destination.exists():
            backup.rename(destination)
        raise
    finally:
        shutil.rmtree(temporary, ignore_errors=True)

    print(f"스킬 파일 설치 완료: {destination}")
    if backup is not None:
        print(f"이전 스킬 백업: {backup}")
    print("대상 업무 폴더의 Claude Code에서 /service-planning-mango를 호출하세요.")
    print("기존 Figma, Orca, 외부 플러그인과 인증 설정은 이 설치 과정에서 변경하지 않습니다.")


def main() -> int:
    parser = argparse.ArgumentParser(description="Mango 서비스기획 스킬 파일 설치")
    scope = parser.add_mutually_exclusive_group(required=True)
    scope.add_argument("--project", type=Path, metavar="PATH", help="업무 폴더/.claude/skills에 설치")
    scope.add_argument("--user", action="store_true", help="사용자 홈의 .claude/skills에 설치")
    parser.add_argument("--update", action="store_true", help="기존 스킬을 별도 폴더에 백업한 뒤 갱신")
    parser.add_argument("--dry-run", action="store_true", help="설치 위치만 확인")
    args = parser.parse_args()
    try:
        install(args)
    except (OSError, ValueError) as exc:
        print(f"설치 중단: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
