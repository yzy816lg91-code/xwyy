# -*- coding: utf-8 -*-
"""self_optimize 的单元测试：只验证确定性检查与白名单修复。"""
import io
import json
import os
import shutil
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(ROOT, "scripts"))

import self_optimize as opt  # noqa: E402
import sync_exhibitions as sync  # noqa: E402


def build_root():
    root = tempfile.mkdtemp(prefix="xwyy-opt-")
    os.makedirs(os.path.join(root, "data"))
    os.makedirs(os.path.join(root, "js", "data"))
    os.makedirs(os.path.join(root, "css"))
    os.makedirs(os.path.join(root, "scripts"))
    with io.open(os.path.join(root, "js", "data", "exhibitions.js"), "w", encoding="utf-8") as f:
        f.write(sync.build_embedded_js([{"id": "e1", "title": "甲", "url": "https://x.org/1"},
                                        {"id": "e2", "title": "乙", "url": "https://x.org/2"}]))
    return root


def write(root, rel, text):
    path = os.path.join(root, rel.replace("/", os.sep))
    with io.open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


def read(root, rel):
    with io.open(os.path.join(root, rel.replace("/", os.sep)), "r", encoding="utf-8") as f:
        return f.read()


class TestStamps(unittest.TestCase):
    def test_unify_all(self):
        html = '<link href="css/a.css?v=1"><script src="js/b.js?v=2"></script>'
        out = opt.unify_stamps(html, "abc")
        self.assertEqual(out.count("?v=abc"), 2)
        self.assertNotIn("?v=1", out)

    def test_stamp_changes_with_content(self):
        root = build_root()
        try:
            write(root, "css/a.css", "body{}")
            write(root, "js/b.js", "var a=1;")
            html = '<link href="css/a.css?v=1"><script src="js/b.js?v=1"></script>'
            s1 = opt.compute_stamp(root, html)
            s2 = opt.compute_stamp(root, html)
            self.assertEqual(s1, s2)
            write(root, "js/b.js", "var a=2;")
            s3 = opt.compute_stamp(root, html)
            self.assertNotEqual(s1, s3)
            self.assertTrue(s1.startswith("c"))
        finally:
            shutil.rmtree(root, ignore_errors=True)


class TestChecks(unittest.TestCase):
    def setUp(self):
        self.root = build_root()
        self.records = [{"id": "e1", "title": "甲", "url": "https://x.org/1"},
                        {"id": "e2", "title": "乙", "url": "https://x.org/2"}]
        write(self.root, "data/exhibitions.json", json.dumps(self.records, ensure_ascii=False))
        write(self.root, "data/version.json", json.dumps({
            "version": "1.6.0", "updatedAt": "2026-12-01", "counts": {"exhibitions": 2}
        }, ensure_ascii=False))
        write(self.root, "css/a.css", "body{}")
        write(self.root, "js/app.js", "var x = 1;")
        write(self.root, "index.html",
              '<link href="css/a.css?v=old"><script src="js/app.js?v=old"></script>')

    def tearDown(self):
        shutil.rmtree(self.root, ignore_errors=True)

    def test_embedded_mismatch_detected(self):
        write(self.root, "js/data/exhibitions.js",
              sync.build_embedded_js([{"id": "e1", "title": "甲", "url": "https://x.org/1"}]))
        res = opt.Result()
        opt.check_embedded(self.root, res)
        self.assertFalse(res.ok)

    def test_embedded_fix_regenerates(self):
        write(self.root, "js/data/exhibitions.js",
              sync.build_embedded_js([{"id": "e1", "title": "甲", "url": "https://x.org/1"}]))
        res = opt.Result()
        opt.check_embedded(self.root, res, fix=True)
        self.assertTrue(res.ok)
        self.assertIn("e2", read(self.root, "js/data/exhibitions.js"))

    def test_missing_ref_reported(self):
        html = read(self.root, "index.html") + '<script src="js/missing.js?v=old"></script>'
        res = opt.Result()
        opt.check_refs(self.root, html, res)
        self.assertFalse(res.ok)
        self.assertIn("missing.js", res.errors[0])

    def test_counts_mismatch_and_fix(self):
        write(self.root, "data/version.json", json.dumps({
            "version": "1.6.0", "updatedAt": "2026-12-01", "counts": {"exhibitions": 99}
        }, ensure_ascii=False))
        res = opt.Result()
        opt.check_counts(self.root, res)
        self.assertFalse(res.ok)
        res2 = opt.Result()
        opt.check_counts(self.root, res2, write_counts=True)
        self.assertTrue(res2.ok)
        self.assertEqual(json.loads(read(self.root, "data/version.json"))["counts"]["exhibitions"], 2)

    def test_stale_stamp_warns_and_fixes(self):
        res = opt.Result()
        opt.check_stamps(self.root, read(self.root, "index.html"), res)
        self.assertTrue(res.ok)
        self.assertTrue(res.warnings)
        res2 = opt.Result()
        opt.check_stamps(self.root, read(self.root, "index.html"), res2, fix=True)
        self.assertTrue(res2.fixed)
        self.assertNotIn("?v=old", read(self.root, "index.html"))


if __name__ == "__main__":
    unittest.main()
