# -*- coding: utf-8 -*-
"""平台自检与白名单自动修复。

只做「可证明正确」的确定性修复，绝不改写业务逻辑：
  * 静态资源缓存戳统一（按内容哈希生成，内容不变则戳不变）
  * 由 data/exhibitions.json 重新生成 js/data/exhibitions.js 内嵌基线
  * 校验 version.json 的 counts 与实际条数一致
其余问题只报告、不自动修改。

用法：
    python scripts/self_optimize.py                 # 只检查
    python scripts/self_optimize.py --fix           # 执行白名单修复
    python scripts/self_optimize.py --fix --write-counts
"""
from __future__ import print_function

import argparse
import hashlib
import io
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import sync_exhibitions as sync  # noqa: E402

STAMP_RE = re.compile(r'\?v=([\w.\-]+)')
REF_RE = re.compile(r'(?:src|href)="((?:css|js)/[^"?#]+)(?:\?v=[\w.\-]+)?"')
EMBED_COUNT_RE = re.compile(r'^\s*\{ id:', re.MULTILINE)
COUNT_SETS = ["cities", "pois", "hotels", "schedules", "exhibitions"]


class Result(object):
    def __init__(self):
        self.errors = []
        self.warnings = []
        self.fixed = []

    def error(self, msg):
        self.errors.append(msg)

    def warn(self, msg):
        self.warnings.append(msg)

    def fix(self, msg):
        self.fixed.append(msg)

    @property
    def ok(self):
        return not self.errors


def read(path):
    with io.open(path, "r", encoding="utf-8-sig") as f:
        return f.read()


def write(path, text):
    with io.open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


def local_refs(html):
    return [m.group(1) for m in REF_RE.finditer(html)]


def compute_stamp(root, html):
    """按被引用资源的内容生成稳定戳：内容不变则戳不变，改动即变。"""
    h = hashlib.sha256()
    for rel in sorted(set(local_refs(html))):
        path = os.path.join(root, rel.replace("/", os.sep))
        if os.path.isfile(path):
            with open(path, "rb") as f:
                h.update(f.read())
        h.update(rel.encode("utf-8"))
    return "c" + h.hexdigest()[:10]


def unify_stamps(html, stamp):
    return STAMP_RE.sub("?v=" + stamp, html)


def current_stamps(html):
    return sorted(set(STAMP_RE.findall(html)))


def check_js_syntax(root, res):
    node = None
    for candidate in ("node", "node.exe"):
        try:
            subprocess.check_output([candidate, "--version"], stderr=subprocess.STDOUT)
            node = candidate
            break
        except Exception:
            continue
    if not node:
        res.warn("未找到 node，跳过 JS 语法检查")
        return
    js_dir = os.path.join(root, "js")
    for dirpath, _dirs, files in os.walk(js_dir):
        for name in files:
            if not name.endswith(".js"):
                continue
            path = os.path.join(dirpath, name)
            proc = subprocess.run([node, "--check", path], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
            if proc.returncode != 0:
                res.error("JS 语法错误：%s" % os.path.relpath(path, root))
    # 站点内联脚本无法直接 node --check，交由浏览器回归覆盖


def check_json(root, res):
    for rel in ("data/exhibitions.json", "data/version.json",
                "data/cities.json", "data/pois.json",
                "data/hotels.json", "data/schedules.json",
                "scripts/exhibition_sources.json"):
        path = os.path.join(root, rel.replace("/", os.sep))
        if not os.path.isfile(path):
            res.error("缺少文件：%s" % rel)
            continue
        try:
            with io.open(path, "r", encoding="utf-8-sig") as f:
                json.load(f)
        except Exception as e:
            res.error("JSON 解析失败：%s（%s）" % (rel, e))


def check_refs(root, html, res):
    for rel in local_refs(html):
        if not os.path.isfile(os.path.join(root, rel.replace("/", os.sep))):
            res.error("index.html 引用了不存在的资源：%s" % rel)


def check_counts(root, res, write_counts=False):
    data_dir = os.path.join(root, "data")
    ver_path = os.path.join(data_dir, "version.json")
    version = json.load(io.open(ver_path, "r", encoding="utf-8-sig"))
    counts = dict(version.get("counts") or {})
    expected, changed = {}, False
    for key in COUNT_SETS:
        path = os.path.join(data_dir, key + ".json")
        if not os.path.isfile(path):
            continue
        items = json.load(io.open(path, "r", encoding="utf-8-sig"))
        expected[key] = len(items)
        if counts.get(key) != len(items):
            changed = True
            res.warn("counts.%s 与实际条数不符（%s → %d）" % (key, counts.get(key), len(items)))
    if changed and write_counts:
        counts.update(expected)
        version["counts"] = counts
        write(ver_path, json.dumps(version, ensure_ascii=False, indent=2) + "\n")
        res.fix("已按实际条数更新 version.json counts")
    elif changed:
        res.error("version.json counts 与实际条数不一致（可加 --write-counts 修复）")


def build_version_js(version):
    v = dict(version or {})
    v["channel"] = "embedded"
    for key in ("sourceMap", "sources"):
        v.pop(key, None)
    return (
        "/* 内嵌版本基线：与 data/version.json 保持同步（由 scripts/self_optimize.py 校验/重生成）。\n"
        "   loader 用它判断远程版本是否真的更新，避免旧 CDN 数据把新部署覆盖回旧版本。 */\n"
        "(function () {\n  window.DATA = window.DATA || {};\n  window.DATA.version = "
        + json.dumps(v, ensure_ascii=False, indent=2)
        + ";\n})();\n"
    )


def check_version_js(root, res, fix=False):
    json_path = os.path.join(root, "data", "version.json")
    js_path = os.path.join(root, "js", "data", "version.js")
    if not os.path.isfile(json_path):
        res.error("缺少 data/version.json")
        return
    version = json.load(io.open(json_path, "r", encoding="utf-8-sig"))
    expected = str(version.get("version") or "")
    if not os.path.isfile(js_path):
        if fix:
            write(js_path, build_version_js(version))
            res.fix("已生成 js/data/version.js（%s）" % expected)
        else:
            res.error("缺少 js/data/version.js 内嵌版本基线")
        return
    m = re.search(r'"version"\s*:\s*"([^"]+)"', read(js_path))
    actual = m.group(1) if m else ""
    if actual != expected:
        if fix:
            write(js_path, build_version_js(version))
            res.fix("已同步内嵌版本基线：%s → %s" % (actual, expected))
        else:
            res.error("内嵌版本基线 %s 与 data/version.json %s 不一致" % (actual, expected))


def check_embedded(root, res, fix=False):
    json_path = os.path.join(root, "data", "exhibitions.json")
    js_path = os.path.join(root, "js", "data", "exhibitions.js")
    if not os.path.isfile(json_path) or not os.path.isfile(js_path):
        res.error("缺少云展数据文件")
        return
    records = json.load(io.open(json_path, "r", encoding="utf-8-sig"))
    js_text = read(js_path)
    embedded = len(EMBED_COUNT_RE.findall(js_text))
    if embedded != len(records):
        if fix:
            write(js_path, sync.build_embedded_js([sync.ordered(r) for r in records]))
            res.fix("已由 JSON 重新生成内嵌基线（%d → %d 条）" % (embedded, len(records)))
        else:
            res.error("内嵌基线 %d 条与 JSON %d 条不一致（可加 --fix 重新生成）" % (embedded, len(records)))


def check_stamps(root, html, res, fix=False):
    stamps = current_stamps(html)
    computed = compute_stamp(root, html)
    if not stamps:
        res.warn("index.html 未发现 ?v= 缓存戳")
        return
    if len(stamps) > 1:
        if fix:
            write(os.path.join(root, "index.html"), unify_stamps(html, computed))
            res.fix("已统一缓存戳为 ?v=%s（原 %s）" % (computed, ", ".join(stamps)))
        else:
            res.error("缓存戳不一致：%s" % ", ".join(stamps))
    elif stamps[0] != computed:
        if fix:
            write(os.path.join(root, "index.html"), unify_stamps(html, computed))
            res.fix("缓存戳已随资源内容更新：%s → %s" % (stamps[0], computed))
        else:
            res.warn("缓存戳未随资源内容更新（当前 %s，应为 %s），可加 --fix 更新" % (stamps[0], computed))


def run(root, fix=False, write_counts=False):
    res = Result()
    html_path = os.path.join(root, "index.html")
    if not os.path.isfile(html_path):
        res.error("缺少 index.html")
        return res
    html = read(html_path)

    check_json(root, res)
    check_refs(root, html, res)
    check_version_js(root, res, fix=fix)
    check_embedded(root, res, fix=fix)
    check_stamps(root, html, res, fix=fix)
    check_counts(root, res, write_counts=write_counts)
    check_js_syntax(root, res)
    return res


def main(argv=None):
    parser = argparse.ArgumentParser(description="寻味云游自检与白名单修复")
    parser.add_argument("--root", default=os.path.dirname(HERE))
    parser.add_argument("--fix", action="store_true")
    parser.add_argument("--write-counts", action="store_true")
    args = parser.parse_args(argv)

    res = run(args.root, fix=args.fix, write_counts=args.write_counts)
    for m in res.fixed:
        print("[fix] " + m)
    for m in res.warnings:
        print("[warn] " + m)
    for m in res.errors:
        print("[error] " + m)
    print("[self-optimize] %s（错误 %d / 警告 %d / 修复 %d）" %
          ("通过" if res.ok else "未通过", len(res.errors), len(res.warnings), len(res.fixed)))
    return 0 if res.ok else 1


if __name__ == "__main__":
    sys.exit(main())
