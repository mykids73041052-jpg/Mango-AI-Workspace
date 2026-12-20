import os
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

TOOL = Path(__file__).resolve().parents[1] / "skills/service-planning-mango/scripts/workspace.py"


class WorkspaceTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.work = Path(tmp.name) / "내 업무"
        self.work.mkdir()
        self.root = self.work / "Mango"

    def invoke(self, *args, fail=False):
        out = subprocess.run([sys.executable, str(TOOL), *args], cwd=self.work,
                             capture_output=True, text=True, encoding="utf-8",
                             env={**os.environ, "PYTHONUTF8": "1"})
        if fail:
            self.assertNotEqual(out.returncode, 0)
            return
        self.assertEqual(out.returncode, 0, out.stderr)
        return json.loads(out.stdout)

    def test_inventory_and_resume(self):
        source = self.work / "예전 자료 (1).md"
        source.write_bytes(b"private contents")
        (self.work / ".hidden.md").touch()
        self.assertEqual(self.invoke()["sources"], 1)
        index = (self.root / "sources.md").read_text(encoding="utf-8")
        self.assertIn("%20%281%29", index)
        self.assertNotIn("private contents", index)
        args = ["--project", "travel", "--task-id", "TASK-001", "--title", "알림톡"]
        task = Path(self.invoke(*args)["project"]["task"])
        doc = task / "artifacts/report.md"
        doc.write_bytes(b"v1")
        self.assertEqual(self.invoke(*args, "--scan")["sources"], 1)
        self.assertEqual(doc.read_bytes(), b"v1")
        self.assertEqual(source.read_bytes(), b"private contents")
        self.assertEqual((task.parents[1] / "tasks.md").read_text(encoding="utf-8").count("| TASK-001 |"), 1)
        self.assertIn("TASK-001", (self.root / "projects/index.md").read_text(encoding="utf-8"))

    def test_project_sessions_survive_reopen(self):
        project = Path(self.invoke("--project", "travel")["project"]["project"])
        context = project / "context.md"
        self.assertIn("## 담당 세션", context.read_text(encoding="utf-8"))
        with context.open("a", encoding="utf-8") as stream:
            stream.write("가상 세션 연결")
        self.invoke("--project", "travel")
        self.assertIn("가상 세션 연결", context.read_text(encoding="utf-8"))
        self.assertIn("travel/context.md", (self.root / "projects/index.md").read_text(encoding="utf-8"))

    def test_wiki(self):
        self.invoke()
        page = self.root / "wiki/정책/발송.md"
        page.write_text("- 출처: [자료](missing.md)\n- 적용 범위: 알림톡\n- 상태: 제안\n- 확인일: 2026-01-01\n", encoding="utf-8")
        self.assertEqual(len(self.invoke()["issues"]), 1)
        (page.parent / "missing.md").write_text("# 원문", encoding="utf-8")
        self.assertEqual(len(self.invoke()["issues"]), 4)
        self.assertIn("발송", (self.root / "wiki/index.md").read_text(encoding="utf-8"))

        page.write_text(page.read_text(encoding="utf-8").replace("missing.md", "../../memory/주요결정.md"), encoding="utf-8")
        (page.parent / "missing.md").unlink()
        self.assertEqual(self.invoke()["issues"], [])

    def test_preserve_manual_index_edits(self):
        self.invoke()
        index = self.root / "sources.md"
        with index.open("a", encoding="utf-8") as stream:
            stream.write("수기 메모")
        self.invoke("--scan", fail=True)
        self.assertTrue(index.read_text(encoding="utf-8").endswith("수기 메모"))

    def test_collision(self):
        self.root.mkdir()
        (self.root / "index.md").write_bytes(b"existing")
        self.invoke(fail=True)
        self.assertEqual((self.root / "index.md").read_bytes(), b"existing")

    def test_link(self):
        self.invoke()
        original = self.work / "자료"
        original.mkdir()
        try:
            (self.root / "projects/travel").symlink_to(original, target_is_directory=True)
        except OSError:
            self.skipTest("symlink unavailable")
        self.invoke("--project", "travel", fail=True)
        self.assertFalse(list(original.iterdir()))
