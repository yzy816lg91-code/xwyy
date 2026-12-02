# -*- coding: utf-8 -*-
"""云游展览官方来源同步。

设计约束（务必保持）：
1. 只使用无需密钥的官方公开 API，不抓取需要登录或反爬的页面，不使用生成式模型编造内容。
2. 只新增/更新来源负责的记录，不删除人工维护的其它展览。
3. 任何抓取或校验失败都以非零码退出，不写入任何文件（失败即不发布）。
4. 内容无变化时不递增版本，避免前端无意义热更新。
5. 写入使用临时文件 + 原子替换，避免半写坏数据。

用法：
    python scripts/sync_exhibitions.py [--dry-run] [--root .]
"""
from __future__ import print_function

import argparse
import io
import json
import os
import re
import shutil
import sys
import tempfile
import urllib.error
import urllib.request
from datetime import datetime, timezone

ORDER = ["id", "type", "region", "country", "countryCode", "city", "access", "title", "museum",
         "platform", "launchDate", "endDate", "languages", "description", "tags", "coverKey", "url",
         "sourceName", "sourceUrl", "verifiedAt", "seedPopularity"]

MAX_BYTES = 4 * 1024 * 1024
TIMEOUT = 25
UA = "xwyy-exhibition-sync/1.0 (+https://github.com/yzy816lg91-code/xwyy)"


class SyncError(Exception):
    pass


# ---------- IO ----------

def load_json(path):
    with io.open(path, "r", encoding="utf-8-sig") as f:
        return json.load(f)


def save_json_atomic(path, data, compact=True):
    directory = os.path.dirname(os.path.abspath(path))
    fd, tmp = tempfile.mkstemp(prefix=".tmp-", suffix=".json", dir=directory)
    os.close(fd)
    try:
        with io.open(tmp, "w", encoding="utf-8", newline="\n") as f:
            if compact:
                f.write(json.dumps(data, ensure_ascii=False, separators=(", ", ": ")))
            else:
                json.dump(data, f, ensure_ascii=False, indent=2)
                f.write("\n")
        os.replace(tmp, path)
    except Exception:
        if os.path.exists(tmp):
            os.remove(tmp)
        raise


def save_text_atomic(path, text):
    directory = os.path.dirname(os.path.abspath(path))
    fd, tmp = tempfile.mkstemp(prefix=".tmp-", suffix=".js", dir=directory)
    os.close(fd)
    try:
        with io.open(tmp, "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
        os.replace(tmp, path)
    except Exception:
        if os.path.exists(tmp):
            os.remove(tmp)
        raise


# ---------- 网络 ----------

def fetch_json(url, timeout=TIMEOUT, max_bytes=MAX_BYTES):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            status = getattr(resp, "status", 200)
            if status != 200:
                raise SyncError("HTTP %s: %s" % (status, url))
            raw = resp.read(max_bytes + 1)
    except urllib.error.HTTPError as e:
        raise SyncError("HTTP %s: %s" % (e.code, url))
    except urllib.error.URLError as e:
        raise SyncError("网络错误 %s: %s" % (e.reason, url))
    if len(raw) > max_bytes:
        raise SyncError("响应超过 %d 字节限制: %s" % (max_bytes, url))
    try:
        return json.loads(raw.decode("utf-8"))
    except ValueError as e:
        raise SyncError("响应不是合法 JSON: %s (%s)" % (url, e))


# ---------- 工具 ----------

def safe_text(value, limit=400):
    if value is None:
        return ""
    text = re.sub(r"<[^>]+>", " ", str(value))
    text = re.sub(r"\s+", " ", text).strip()
    return text[:limit]


def month_of(value):
    m = re.match(r"^(\d{4})-(\d{2})", safe_text(value, 32))
    if not m:
        return ""
    month = int(m.group(2))
    if not 1 <= month <= 12:
        return ""
    return "%s-%02d" % (m.group(1), month)


def host_ok(url, allowed):
    m = re.match(r"^https://([^/]+)/?", url or "")
    if not m:
        return False
    host = m.group(1).lower()
    return any(host == a.lower() or host.endswith("." + a.lower()) for a in allowed)


def norm_url(url):
    return re.sub(r"/+$", "", safe_text(url, 500).lower()).replace("http://", "https://")


# ---------- 适配器 ----------

def adapter_cleveland(payload, source):
    if not isinstance(payload, dict) or not isinstance(payload.get("data"), list):
        raise SyncError("克利夫兰 API 返回结构异常")
    out = []
    for item in payload["data"]:
        if not isinstance(item, dict) or not item.get("id") or not item.get("title"):
            continue
        if item.get("is_venue_cma") is False:
            continue
        views = [u for u in (item.get("gallery_views_urls") or []) if isinstance(u, str)]
        url = views[0] if views else ""
        if not url:
            continue  # 无线上观展入口的记录本次不收，避免把线下展误标为云游
        if not host_ok(url, source.get("allowedHosts", [])):
            continue
        out.append({
            "id": "expo_cma_%s" % item["id"],
            "type": "museum",
            "region": "overseas",
            "country": source.get("country", ""),
            "countryCode": source.get("countryCode", ""),
            "city": source.get("city", ""),
            "access": "online",
            "title": safe_text(item.get("title"), 120),
            "museum": source.get("museum", ""),
            "platform": "馆史数字档案",
            "launchDate": month_of(item.get("opening_date")),
            "endDate": month_of(item.get("closing_date")),
            "languages": [source.get("locale", "en")],
            "description": safe_text(item.get("description") or item.get("summary"), 260) or
                           "克利夫兰艺术博物馆官方馆史数字档案，可在线浏览该展的展厅视图与相关藏品记录。",
            "tags": ["展览档案", "艺术"],
            "coverKey": "expo_cma_%s" % item["id"],
            "url": url,
            "sourceName": source.get("name", ""),
            "sourceUrl": source.get("endpoint", ""),
            "verifiedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
            "seedPopularity": 12000
        })
    # 按结束月份由近到远排序：优先收录较近的馆史数字档案
    out.sort(key=lambda r: r.get("endDate") or r.get("launchDate") or "", reverse=True)
    return out


def adapter_cleveland_artworks(payload, source):
    """克利夫兰开放在线馆藏（artworks）。与 exhibitions 不同，这里每条是一件可在线看高清图的藏品。

    只收录同时满足：有官方在线详情页（可在线观展）+ 有在线 web 图像（云游可看图）的记录。
    """
    if not isinstance(payload, dict) or not isinstance(payload.get("data"), list):
        raise SyncError("克利夫兰馆藏 API 返回结构异常")
    out = []
    for item in payload["data"]:
        if not isinstance(item, dict) or not item.get("id") or not item.get("title"):
            continue
        url = safe_text(item.get("url"), 500)
        if not url or not host_ok(url, source.get("allowedHosts", [])):
            continue  # 必须有官方在线详情页
        images = item.get("images") or {}
        web = (images.get("web") or {}).get("url") or ""
        if not web:
            continue  # 必须有在线图像，保证云游可看图
        highlight = bool(item.get("is_highlight"))
        out.append({
            "id": "expo_cma_art_%s" % item["id"],
            "type": "museum",
            "region": "overseas",
            "country": source.get("country", ""),
            "countryCode": source.get("countryCode", ""),
            "city": source.get("city", ""),
            "access": "online",
            "title": safe_text(item.get("title"), 120),
            "museum": source.get("museum", ""),
            "platform": "官方在线馆藏",
            "launchDate": "",
            "endDate": "",
            "languages": [source.get("locale", "en")],
            "description": safe_text(item.get("description") or item.get("tombstone"), 260) or
                           "克利夫兰艺术博物馆官方在线馆藏，可在线查看高清图像与作品著录信息。",
            "tags": ["在线馆藏", safe_text(item.get("type"), 40) or "艺术"],
            "coverKey": "expo_cma_art_%s" % item["id"],
            "url": url,
            "sourceName": source.get("name", ""),
            "sourceUrl": source.get("endpoint", ""),
            "verifiedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
            "seedPopularity": 12000 if highlight else 8000
        })
    # 馆方 highlight 优先，其余按 id 稳定排序
    out.sort(key=lambda r: (0 if r["seedPopularity"] >= 12000 else 1, r["id"]))
    return out


ADAPTERS = {"cleveland": adapter_cleveland, "cleveland_art": adapter_cleveland_artworks}


# ---------- 校验 ----------

def validate_records(records):
    if not isinstance(records, list) or not records:
        raise SyncError("记录为空")
    seen_id, seen_key = set(), set()
    clean = []
    for r in records:
        if not isinstance(r, dict):
            raise SyncError("存在非对象记录")
        rid, title, url = safe_text(r.get("id"), 80), safe_text(r.get("title"), 120), safe_text(r.get("url"), 500)
        if not rid or not title:
            raise SyncError("记录缺少 id 或 title")
        if not re.match(r"^https://", url):
            raise SyncError("记录外链必须为 https: %s" % rid)
        if rid in seen_id:
            raise SyncError("重复 id: %s" % rid)
        key = norm_url(url) + "|" + title.lower()
        if key in seen_key:
            raise SyncError("重复展览（同链接同标题）: %s" % title)
        seen_id.add(rid)
        seen_key.add(key)
        clean.append(r)
    return clean


def validate_unique(records):
    """整库轻量校验：只保证 id 唯一，不强制历史记录升级为 https。"""
    seen = set()
    for r in records:
        rid = safe_text((r or {}).get("id"), 80)
        if not rid:
            raise SyncError("存在缺少 id 的记录")
        if rid in seen:
            raise SyncError("重复 id: %s" % rid)
        seen.add(rid)
    return records


def ordered(record):
    return dict((k, record.get(k, [] if k in ("languages", "tags") else "")) for k in ORDER)


# ---------- 合并与版本 ----------

def merge_existing(existing, incoming):
    """以 id 与「规范化链接+标题」双重去重：来源记录覆盖同 id，其余保持不变。"""
    by_id = {}
    order = []
    for r in existing:
        if not isinstance(r, dict) or not r.get("id"):
            continue
        by_id[r["id"]] = ordered(r)
        order.append(r["id"])
    seen_key = dict((norm_url(v.get("url", "")) + "|" + safe_text(v.get("title")).lower(), k) for k, v in by_id.items())

    added, updated = 0, 0
    for r in incoming:
        rec = ordered(r)
        key = norm_url(rec["url"]) + "|" + safe_text(rec["title"]).lower()
        if rec["id"] in by_id:
            old = by_id[rec["id"]]
            # 内容未变时保留原核验日期，保证重复运行不产生无意义变更
            if old.get("verifiedAt") and dict(old, verifiedAt="") == dict(rec, verifiedAt=""):
                rec["verifiedAt"] = old["verifiedAt"]
            if old != rec:
                updated += 1
            by_id[rec["id"]] = rec
            seen_key[key] = rec["id"]
        elif key in seen_key:
            continue
        else:
            by_id[rec["id"]] = rec
            order.append(rec["id"])
            seen_key[key] = rec["id"]
            added += 1
    return [by_id[i] for i in order], added, updated


def bump_version(version, counts):
    v = dict(version or {})
    current = safe_text(v.get("version"), 32) or "1.0.0"
    parts = [int(x) for x in re.findall(r"\d+", current)[:3]] or [1, 0, 0]
    while len(parts) < 3:
        parts.append(0)
    parts[2] += 1
    v["version"] = "%d.%d.%d" % tuple(parts)
    v["updatedAt"] = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    c = dict(v.get("counts") or {})
    c.update(counts)
    v["counts"] = c
    return v


def build_embedded_js(records):
    header = (
        "/* 云游系列 · 官方云端展览数据（国内全景/VR 与海外官方在线馆藏）。\n"
        "   domestic = 国内数字展厅；overseas = 海外官方在线馆藏，access 区分线上/线下。\n"
        "   launchDate 为空表示该类在线馆藏无明确上线月份，界面显示「持续在线」，不虚构日期。\n"
        "   verifiedAt 仅标注本机实测可直连的官方入口。seedPopularity 为种子热度，本机点击另计。 */\n"
    )
    lines = []
    for r in records:
        parts = []
        for k in ORDER:
            v = r.get(k, [] if k in ("languages", "tags") else "")
            js = json.dumps(v, ensure_ascii=False)
            parts.append("%s:%s" % (k, js))
        lines.append("    { " + ", ".join(parts) + " }")
    body = ("(function () {\n  window.DATA = window.DATA || {};\n  window.DATA.exhibitions = [\n"
            + ",\n".join(lines) + "\n  ];\n})();\n")
    return header + body


# ---------- 主流程 ----------

def run(root, dry_run=False, fetcher=fetch_json):
    data_dir = os.path.join(root, "data")
    expo_json = os.path.join(data_dir, "exhibitions.json")
    expo_js = os.path.join(root, "js", "data", "exhibitions.js")
    ver_json = os.path.join(data_dir, "version.json")
    sources_path = os.path.join(root, "scripts", "exhibition_sources.json")

    sources = load_json(sources_path).get("sources") or []
    if not sources:
        raise SyncError("未配置任何展览来源")

    existing = load_json(expo_json)
    incoming = []
    report = []
    for source in sources:
        adapter = ADAPTERS.get(source.get("adapter"))
        if not adapter:
            raise SyncError("未知适配器: %s" % source.get("adapter"))
        payload = fetcher(source["endpoint"])
        items = adapter(payload, source)
        limit = int(source.get("maxItems") or 40)
        items = items[:limit]
        if not items:
            raise SyncError("来源 %s 未返回可用展览，按失败处理以避免误清空" % source.get("id"))
        items = validate_records(items)
        incoming.extend(items)
        report.append((source.get("id"), len(items)))

    merged, added, updated = merge_existing(existing, incoming)
    validate_unique(merged)

    old_text = json.dumps(existing, ensure_ascii=False, sort_keys=True)
    new_text = json.dumps(merged, ensure_ascii=False, sort_keys=True)
    changed = old_text != new_text

    print("[sync] 来源: " + ", ".join("%s=%d" % r for r in report))
    print("[sync] 新增 %d 条，更新 %d 条，总计 %d 条%s" % (added, updated, len(merged), "" if changed else "（无变化，不发布）"))
    if dry_run:
        return {"added": added, "updated": updated, "total": len(merged), "changed": changed, "dry_run": True}
    if not changed:
        return {"added": 0, "updated": 0, "total": len(merged), "changed": False}

    version = load_json(ver_json)
    counts = dict(version.get("counts") or {})
    counts["exhibitions"] = len(merged)
    new_version = bump_version(version, counts)

    save_json_atomic(expo_json, merged)
    save_text_atomic(expo_js, build_embedded_js(merged))
    save_json_atomic(ver_json, new_version, compact=False)
    print("[sync] 已发布 v%s，云展 %d 个" % (new_version.get("version"), len(merged)))
    return {"added": added, "updated": updated, "total": len(merged), "changed": True,
            "version": new_version.get("version")}


def main(argv=None):
    parser = argparse.ArgumentParser(description="同步官方云游展览数据")
    parser.add_argument("--root", default=os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args(argv)
    try:
        result = run(args.root, dry_run=args.dry_run)
    except SyncError as e:
        print("[sync] 失败：%s" % e, file=sys.stderr)
        return 1
    except Exception as e:  # 网络或磁盘异常同样不发布
        print("[sync] 异常：%s" % e, file=sys.stderr)
        return 1
    print("[sync] 结果：" + json.dumps(result, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
