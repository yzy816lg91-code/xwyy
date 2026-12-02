# -*- coding: utf-8 -*-
"""sync_exhibitions 的单元测试：只验证确定性逻辑，不访问网络。"""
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

import sync_exhibitions as sync  # noqa: E402


def sample_payload():
    return {
        "data": [
            {
                "id": 1001,
                "title": "示例展览 A",
                "opening_date": "2025-03-10T04:00:00",
                "closing_date": "2025-06-01T04:00:00",
                "is_venue_cma": True,
                "gallery_views_urls": ["https://digitalarchives.clevelandart.org/digital/collection/a"],
            },
            {
                "id": 1002,
                "title": "示例展览 B",
                "opening_date": "2024-11-01T04:00:00",
                "is_venue_cma": True,
                "gallery_views_urls": ["https://digitalarchives.clevelandart.org/digital/collection/b"],
            },
            {
                "id": 1003,
                "title": "无线上入口的线下展",
                "is_venue_cma": True,
                "gallery_views_urls": [],
            },
            {
                "id": 1004,
                "title": "非本馆展览",
                "is_venue_cma": False,
                "gallery_views_urls": ["https://digitalarchives.clevelandart.org/digital/collection/x"],
            },
        ]
    }


class TestValidation(unittest.TestCase):
    def rec(self, **kw):
        base = {"id": "expo_t1", "title": "标题", "url": "https://example.org/a"}
        base.update(kw)
        return base

    def test_rejects_http(self):
        with self.assertRaises(sync.SyncError):
            sync.validate_records([self.rec(url="http://example.org/a")])

    def test_rejects_duplicate_id(self):
        with self.assertRaises(sync.SyncError):
            sync.validate_records([
                self.rec(id="x1", url="https://a.org/1"),
                self.rec(id="x1", url="https://a.org/2", title="另一标题"),
            ])

    def test_rejects_duplicate_url_title(self):
        with self.assertRaises(sync.SyncError):
            sync.validate_records([
                self.rec(id="x1", url="https://a.org/1"),
                self.rec(id="x2", url="https://a.org/1/", title="标题"),
            ])

    def test_accepts_valid(self):
        out = sync.validate_records([self.rec()])
        self.assertEqual(len(out), 1)


class TestAdapter(unittest.TestCase):
    def test_filters_offline_and_foreign(self):
        source = {"museum": "克利夫兰艺术博物馆", "country": "美国", "countryCode": "US",
                  "city": "克利夫兰", "allowedHosts": ["digitalarchives.clevelandart.org"],
                  "name": "官方 API", "endpoint": "https://openaccess-api.clevelandart.org/api/exhibitions"}
        items = sync.adapter_cleveland(sample_payload(), source)
        ids = [x["id"] for x in items]
        self.assertEqual(ids, ["expo_cma_1001", "expo_cma_1002"])
        self.assertEqual(items[0]["launchDate"], "2025-03")
        self.assertEqual(items[0]["region"], "overseas")
        self.assertEqual(items[0]["access"], "online")

    def test_rejects_bad_payload(self):
        with self.assertRaises(sync.SyncError):
            sync.adapter_cleveland({"data": "oops"}, {"museum": "x"})


class TestArtworkAdapter(unittest.TestCase):
    SRC = {"museum": "克利夫兰艺术博物馆", "country": "美国", "countryCode": "US",
           "city": "克利夫兰", "name": "官方馆藏", "endpoint": "https://x",
           "allowedHosts": ["clevelandart.org"]}

    def payload(self):
        return {"data": [
            {"id": 1, "title": "普通藏品", "url": "https://clevelandart.org/art/1",
             "images": {"web": {"url": "https://cdn/x.jpg"}}, "type": "Painting"},
            {"id": 2, "title": "精选藏品", "url": "https://clevelandart.org/art/2", "is_highlight": True,
             "images": {"web": {"url": "https://cdn/y.jpg"}}, "type": "Print"},
            {"id": 3, "title": "无图藏品", "url": "https://clevelandart.org/art/3", "images": {}},
            {"id": 4, "title": "无链接藏品", "images": {"web": {"url": "https://cdn/z.jpg"}}},
            {"id": 5, "title": "外域链接", "url": "https://evil.org/art/5",
             "images": {"web": {"url": "https://cdn/w.jpg"}}},
        ]}

    def test_filters_and_fields(self):
        items = sync.adapter_cleveland_artworks(self.payload(), self.SRC)
        ids = sorted(x["id"] for x in items)
        self.assertEqual(ids, ["expo_cma_art_1", "expo_cma_art_2"])  # 无图/无链接/外域均被过滤
        self.assertEqual(items[0]["access"], "online")
        self.assertEqual(items[0]["platform"], "官方在线馆藏")

    def test_highlight_first(self):
        items = sync.adapter_cleveland_artworks(self.payload(), self.SRC)
        self.assertEqual(items[0]["id"], "expo_cma_art_2")
        self.assertEqual(items[0]["seedPopularity"], 12000)

    def test_rejects_bad_payload(self):
        with self.assertRaises(sync.SyncError):
            sync.adapter_cleveland_artworks({"data": 1}, self.SRC)


class TestMerge(unittest.TestCase):
    def test_dedupe_and_update(self):
        existing = [
            {"id": "a", "title": "甲", "url": "https://x.org/a"},
            {"id": "b", "title": "乙", "url": "https://x.org/b"},
        ]
        incoming = [
            {"id": "b", "title": "乙（更新）", "url": "https://x.org/b"},
            {"id": "c", "title": "丙", "url": "https://x.org/c"},
            {"id": "d", "title": "甲", "url": "https://x.org/a/"},  # 同链接同标题，应跳过
        ]
        merged, added, updated = sync.merge_existing(existing, incoming)
        ids = [m["id"] for m in merged]
        self.assertEqual(ids, ["a", "b", "c"])
        self.assertEqual(added, 1)
        self.assertEqual(updated, 1)

    def test_same_content_keeps_verified_at(self):
        existing = [{"id": "a", "title": "甲", "url": "https://x.org/a", "verifiedAt": "2025-01-01"}]
        incoming = [{"id": "a", "title": "甲", "url": "https://x.org/a", "verifiedAt": "2026-01-01"}]
        merged, added, updated = sync.merge_existing(existing, incoming)
        self.assertEqual(merged[0]["verifiedAt"], "2025-01-01")
        self.assertEqual((added, updated), (0, 0))


class TestVersion(unittest.TestCase):
    def test_bump_patch_and_counts(self):
        v = sync.bump_version({"version": "1.5.9", "counts": {"cities": 338}}, {"exhibitions": 83})
        self.assertEqual(v["version"], "1.5.10")
        self.assertEqual(v["counts"]["exhibitions"], 83)
        self.assertEqual(v["counts"]["cities"], 338)
        self.assertRegex(v["updatedAt"], r"^\d{4}-\d{2}-\d{2}$")


class TestRun(unittest.TestCase):
    def setUp(self):
        self.root = tempfile.mkdtemp(prefix="xwyy-sync-")
        os.makedirs(os.path.join(self.root, "data"))
        os.makedirs(os.path.join(self.root, "js", "data"))
        os.makedirs(os.path.join(self.root, "scripts"))
        with io.open(os.path.join(self.root, "scripts", "exhibition_sources.json"), "w", encoding="utf-8") as f:
            json.dump({"sources": [{
                "id": "cleveland", "adapter": "cleveland",
                "endpoint": "https://example.org/api", "museum": "克利夫兰艺术博物馆",
                "country": "美国", "countryCode": "US", "city": "克利夫兰",
                "allowedHosts": ["digitalarchives.clevelandart.org"],
                "name": "官方 API", "maxItems": 40,
            }]}, f, ensure_ascii=False)
        self.write_json("data/exhibitions.json", [{"id": "expo_a", "title": "甲", "url": "https://example.org/a"}])
        self.write_json("data/version.json", {"version": "1.5.0", "updatedAt": "2026-11-30",
                                              "counts": {"cities": 338, "exhibitions": 1}})
        with io.open(os.path.join(self.root, "js", "data", "exhibitions.js"), "w", encoding="utf-8") as f:
            f.write("(function(){})();")

    def tearDown(self):
        shutil.rmtree(self.root, ignore_errors=True)

    def write_json(self, rel, data):
        with io.open(os.path.join(self.root, rel), "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False)

    def read_json(self, rel):
        with io.open(os.path.join(self.root, rel), "r", encoding="utf-8") as f:
            return json.load(f)

    def test_publish_when_changed(self):
        res = sync.run(self.root, fetcher=lambda url: sample_payload())
        self.assertTrue(res["changed"])
        self.assertEqual(res["total"], 3)
        self.assertEqual(self.read_json("data/version.json")["version"], "1.5.1")
        self.assertEqual(self.read_json("data/version.json")["counts"]["exhibitions"], 3)
        js_path = os.path.join(self.root, "js", "data", "exhibitions.js")
        with io.open(js_path, encoding="utf-8") as f:
            js = f.read()
        self.assertIn("expo_cma_1001", js)

    def test_no_change_no_version_bump(self):
        sync.run(self.root, fetcher=lambda url: sample_payload())
        res = sync.run(self.root, fetcher=lambda url: sample_payload())
        self.assertFalse(res["changed"])
        self.assertEqual(self.read_json("data/version.json")["version"], "1.5.1")

    def test_empty_source_does_not_publish(self):
        empty = {"data": []}
        with self.assertRaises(sync.SyncError):
            sync.run(self.root, fetcher=lambda url: empty)
        self.assertEqual(self.read_json("data/version.json")["version"], "1.5.0")
        self.assertEqual(len(self.read_json("data/exhibitions.json")), 1)

    def test_fetch_error_does_not_publish(self):
        def boom(url):
            raise sync.SyncError("网络错误")
        with self.assertRaises(sync.SyncError):
            sync.run(self.root, fetcher=boom)
        self.assertEqual(self.read_json("data/version.json")["version"], "1.5.0")

    def test_dry_run_writes_nothing(self):
        res = sync.run(self.root, dry_run=True, fetcher=lambda url: sample_payload())
        self.assertTrue(res["dry_run"])
        self.assertEqual(self.read_json("data/version.json")["version"], "1.5.0")


class TestEmbeddedJs(unittest.TestCase):
    def test_build_contains_fields(self):
        js = sync.build_embedded_js([{"id": "e1", "title": "甲", "url": "https://x.org/1", "languages": ["en"]}])
        self.assertIn("window.DATA.exhibitions", js)
        self.assertIn('"e1"', js)
        self.assertIn('"en"', js)


if __name__ == "__main__":
    unittest.main()
