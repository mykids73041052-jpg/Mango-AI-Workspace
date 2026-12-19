"""Local inventory and project routing helpers for Mango. No document uploads."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import tempfile
from urllib.parse import quote, unquote

from init_workspace import create, identifier

MARK = "<!-- Mango workspace v1 -->"
AUTO = "<!-- Mango generated index v1 -->"
TOPICS = ("서비스", "정책", "기능", "업무프로세스", "용어사전", "의사결정")
DOCS = {".md", ".txt", ".pdf", ".doc", ".docx", ".ppt", ".pptx", ".xls", ".xlsx",
        ".csv", ".hwp", ".hwpx", ".html", ".png", ".jpg", ".jpeg"}


def linked(path):
    return path.is_symlink() or getattr(path, "is_junction", lambda: False)() or bool(
        getattr(path.lstat(), "st_file_attributes", 0) & 0x400)


def checked(root, path):
    current = root
    for part in path.relative_to(root).parts:
        current /= part
        if current.is_symlink() or (current.exists() and linked(current)):
            raise ValueError(f"관리 경로의 연결을 확인하세요: {current}")
    return path


def seed(path, body):
    path.parent.mkdir(parents=True, exist_ok=True)
    try:
        with path.open("x", encoding="utf-8") as f:
            f.write(body)
    except FileExistsError:
        if not path.is_file():
            raise


def generate(path, body):
    def render(text):
        digest = hashlib.sha256(text.encode("utf-8")).hexdigest()
        return f"{AUTO}\n<!-- sha256 {digest} -->\n{text}"

    if path.exists():
        old = path.read_text(encoding="utf-8")
        if old != render(old.split("\n", 2)[-1]):
            raise ValueError(f"기존 사용자 파일 보존: {path}")
        if old == render(body):
            return
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=path.parent, delete=False) as f:
        f.write(render(body))
    Path(f.name).replace(path)


def label(rel):
    return re.sub(r"([\\[\]<>*_`|])", r"\\\1", rel.replace("\n", " ").replace("\r", " "))


def link(path, base):
    rel = path.relative_to(base).as_posix()
    return f"[{label(rel)}]({quote(rel)})"


def inventory(work, root):
    rows, errors = [], []
    for parent, dirs, files in os.walk(work, onerror=lambda e: errors.append(str(e))):
        folder = Path(parent)
        dirs[:] = sorted(n for n in dirs if not n.startswith((".", "~"))
                         and n.lower() not in {"node_modules", "venv", "__pycache__"}
                         and folder / n != root and not linked(folder / n))
        for name in sorted(files):
            p = folder / name
            if (name.startswith((".", "~")) or p.suffix.lower() not in DOCS
                    or linked(p) or not p.is_file()):
                continue
            rel = p.relative_to(work).as_posix()
            rows.append(f"- [{label(rel)}](../{quote(rel)})")
    if errors:
        raise OSError("목록 불완전, 기존 색인 유지: " + errors[0])
    generate(root / "sources.md", "# 기존 자료 목록 · 파일명 기준\n\n" + "\n".join(rows) + "\n")
    return len(rows)


def refresh(root):
    wiki = root / "wiki"
    issues = []
    for folder, name, title in [(wiki, "index.md", "주제별 지식"),
                                (root / "projects", "index.md", "프로젝트와 업무")]:
        rows = []
        for p in sorted(folder.rglob("*.md")):
            checked(root, p)
            if folder == wiki:
                if p.parent == wiki:
                    continue
                body = p.read_text(encoding="utf-8")
                for field in ("출처", "적용 범위", "상태", "확인일"):
                    if not re.search(rf"^- {field}:[ \t]*\S", body, re.M):
                        issues.append(f"{p.name} · {field} 누락")
                for target in re.findall(r"\]\(([^)]+)\)", body):
                    if target.startswith(("#", "https://", "http://")):
                        continue
                    dest = (p.parent / unquote(target.split("#")[0])).resolve()
                    if not dest.is_relative_to(root.parent) or not dest.exists():
                        issues.append(f"{p.name} · 링크 확인: {target}")
            elif p.name not in ("context.md", "tasks.md", "task.md") or "versions" in p.parts[len(folder.parts):]:
                continue
            rows.append("- " + link(p, folder))
        generate(folder / name, f"# {title}\n\n" + "\n".join(rows) + "\n")
    return issues


def run(args):
    work = args.work.expanduser().resolve(strict=True)
    if not work.is_dir() or work == Path.home() or work == work.parent:
        raise ValueError("지정된 전체 업무 폴더에서 실행하세요.")
    if any((p / "skills/service-planning-mango/SKILL.md").is_file()
           or (p / ".mango-workspace").exists() for p in (work, *work.parents)):
        raise ValueError("배포 저장소와 Mango 관리 공간 밖의 업무 폴더를 선택하세요.")
    root = checked(work, work / "Mango")
    marker = root / ".mango-workspace"
    if root.exists() and any(root.iterdir()):
        checked(work, marker)
        if not marker.is_file() or marker.read_text(encoding="utf-8") != MARK:
            raise ValueError("기존 Mango 폴더의 용도 확인 필요. 원본을 보존합니다.")
    seed(marker, MARK)
    for folder in ("projects", "archive", "memory", "wiki", *("wiki/" + t for t in TOPICS)):
        checked(root, root / folder).mkdir(parents=True, exist_ok=True)
    for name in ("sources.md", "projects/index.md", "wiki/index.md"):
        checked(root, root / name)
    files = {"wiki/log.md": "지식 변경 이력", "memory/업무현황.md": "업무현황",
             "memory/사용자선호.md": "사용자선호", "memory/주요결정.md": "주요결정"}
    for name, title in files.items():
        seed(checked(root, root / name), f"# {title}\n")
    seed(checked(root, root / "index.md"), """# Mango

- [기존 자료](sources.md)
- [프로젝트](projects/index.md)
- [지식](wiki/index.md) · [변경 이력](wiki/log.md)
- [업무현황](memory/업무현황.md) · [사용자선호](memory/사용자선호.md) · [주요결정](memory/주요결정.md)
- [종료 업무](archive/)
""")
    result = {"root": str(root)}
    if args.scan or not (root / "sources.md").exists():
        result["sources"] = inventory(work, root)
    if args.project:
        project = checked(root, root / "projects" / args.project)
        for name in ("README.md", "tasks.md", "context.md", "history/events.md", "tasks", "decisions"):
            checked(root, project / name)
        if args.task_id:
            for name in ("task.md", "briefs", "artifacts", "versions", "reviews", "worker-output"):
                checked(root, project / "tasks" / args.task_id / name)
        checked(root, root / "README.md")
        args.root = root
        result["project"] = create(args)
    result["issues"] = refresh(root)
    return result


def main():
    parser = argparse.ArgumentParser(description="전체 업무 폴더에서 Mango 관리 공간과 색인을 준비합니다.")
    parser.add_argument("--work", type=Path, default=Path.cwd())
    parser.add_argument("--scan", action="store_true", help="기존 자료 경로 다시 수집")
    parser.add_argument("--project", type=identifier)
    parser.add_argument("--task-id", type=identifier)
    parser.add_argument("--title")
    args = parser.parse_args()
    if (args.task_id and not args.project) or ((args.task_id is None) != (args.title is None)):
        parser.error("업무 생성에는 프로젝트, 업무 ID, 제목이 모두 필요합니다.")
    if args.title is not None and (not args.title.strip() or args.title.splitlines() != [args.title]):
        parser.error("업무 제목은 한 줄로 입력하세요.")
    try:
        result = run(args)
    except (OSError, ValueError) as exc:
        parser.exit(1, f"저장 상태 확인 필요: {exc}\n")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
