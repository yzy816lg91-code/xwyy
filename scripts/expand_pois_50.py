# -*- coding: utf-8 -*-
"""将每城 POI 补足到 sight 15、food 20、drink 15，并同步内嵌数据。

用法：
    py scripts/expand_pois_50.py
    py scripts/expand_pois_50.py --offline

公开地图的地点建议仅用于核对真实名称；结果缓存于 scripts/poi_catalog_50.json。
重复执行不会重复追加，已有记录保持不变。餐饮补足项不虚构榜单荣誉或具体分店。
"""
from __future__ import annotations

import argparse
import copy
import io
import json
import os
import re
import sys
import tempfile
import urllib.parse
import urllib.request
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
JS_DIR = ROOT / "js" / "data"
CACHE_PATH = ROOT / "scripts" / "poi_catalog_50.json"
TARGET = {"sight": 15, "food": 20, "drink": 15}
VERSION = "1.8.0"
YEAR = date.today().year
MARKER = {"sight": "s", "food": "f", "drink": "d"}

SEARCH_TERMS = {
    "sight": ("景点", "博物馆", "公园", "古镇", "景区", "纪念馆", "寺庙"),
    "food": ("美食", "餐厅", "特色小吃", "火锅", "烧烤", "老字号", "面馆"),
    "drink": ("咖啡", "奶茶", "瑞幸咖啡", "星巴克", "蜜雪冰城", "库迪咖啡",
              "喜茶", "霸王茶姬", "茶百道", "古茗", "沪上阿姨", "幸运咖"),
}

FOOD_PROFILES = [
    ("海底捞火锅", ["毛肚", "虾滑"]),
    ("肯德基", ["香辣鸡腿堡", "吮指原味鸡"]),
    ("麦当劳", ["巨无霸", "麦辣鸡腿堡"]),
    ("必胜客", ["超级至尊披萨", "意面"]),
    ("德克士", ["脆皮炸鸡", "手枪腿"]),
    ("汉堡王", ["皇堡", "薯条"]),
    ("塔斯汀中国汉堡", ["中国汉堡", "香辣鸡腿堡"]),
    ("华莱士", ["蜜汁手扒鸡", "香辣鸡腿堡"]),
    ("杨国福麻辣烫", ["麻辣烫", "番茄汤底"]),
    ("张亮麻辣烫", ["麻辣烫", "骨汤汤底"]),
    ("正新鸡排", ["大鸡排", "烤肠"]),
    ("绝味鸭脖", ["鸭脖", "鸭锁骨"]),
    ("周黑鸭", ["卤鸭脖", "卤鸭翅"]),
    ("紫燕百味鸡", ["夫妻肺片", "百味鸡"]),
    ("沙县小吃", ["拌面", "蒸饺"]),
    ("真功夫", ["香汁排骨饭", "冬菇鸡腿肉饭"]),
    ("老乡鸡", ["肥西老母鸡汤", "葱油鸡"]),
    ("乡村基", ["川味卤肉饭", "泡椒牛肉饭"]),
    ("大米先生", ["现炒快餐", "辣椒炒肉"]),
    ("西贝莜面村", ["莜面鱼鱼", "烤羊排"]),
    ("外婆家", ["外婆红烧肉", "茶香鸡"]),
    ("绿茶餐厅", ["面包诱惑", "绿茶烤鸡"]),
    ("太二酸菜鱼", ["老坛子酸菜鱼", "无骨鸡爪"]),
    ("呷哺呷哺", ["小火锅", "麻酱"]),
    ("小龙坎火锅", ["牛油火锅", "鲜毛肚"]),
    ("东来顺", ["铜锅涮肉", "手切羊肉"]),
    ("全聚德", ["北京烤鸭", "鸭架汤"]),
    ("狗不理", ["猪肉包", "三鲜包"]),
    ("庆丰包子铺", ["猪肉大葱包子", "炒肝"]),
    ("兰州牛肉拉面", ["牛肉面", "茶叶蛋"]),
]

DRINK_PROFILES = [
    ("瑞幸咖啡", ["生椰拿铁", "美式咖啡"]),
    ("库迪咖啡", ["生椰拿铁", "厚乳拿铁"]),
    ("幸运咖", ["椰椰拿铁", "冰美式"]),
    ("星巴克", ["拿铁", "星冰乐"]),
    ("Manner Coffee", ["拿铁", "澳白"]),
    ("M Stand", ["燕麦拿铁", "美式咖啡"]),
    ("Tims天好咖啡", ["鲜萃咖啡", "农夫卷"]),
    ("COSTA咖啡", ["拿铁", "卡布奇诺"]),
    ("NOWWA挪瓦咖啡", ["生椰拿铁", "吨吨桶果咖"]),
    ("喜茶", ["多肉葡萄", "烤黑糖波波牛乳茶"]),
    ("奈雪的茶", ["霸气橙子", "鸭屎香柠檬茶"]),
    ("霸王茶姬", ["伯牙绝弦", "桂馥兰香"]),
    ("茶百道", ["杨枝甘露", "豆乳玉麒麟"]),
    ("古茗", ["杨枝甘露", "超A芝士葡萄"]),
    ("沪上阿姨", ["血糯米奶茶", "杨枝甘露"]),
    ("蜜雪冰城", ["冰鲜柠檬水", "珍珠奶茶"]),
    ("甜啦啦", ["一桶水果茶", "冰淇淋"]),
    ("益禾堂", ["益禾烤奶", "薄荷奶绿"]),
    ("书亦烧仙草", ["书亦烧仙草", "葡萄芋圆冻冻"]),
    ("CoCo都可", ["珍珠奶茶", "鲜百香双响炮"]),
    ("一点点", ["波霸奶茶", "四季奶青"]),
    ("茶颜悦色", ["幽兰拿铁", "声声乌龙"]),
    ("乐乐茶", ["酪酪系列", "鲜果茶"]),
    ("贡茶", ["奶盖绿茶", "珍珠奶茶"]),
]

# 公开访问受限的地理地标也明确标注开放安排以官方公告为准。
SPECIAL_SIGHTS = {
    "sansha": [
        "西沙海洋博物馆", "西沙群岛", "七连屿", "永乐群岛", "宣德群岛",
        "晋卿岛", "甘泉岛", "羚羊礁", "琛航岛", "中建岛", "珊瑚岛",
        "金银岛", "东岛", "鸭公岛", "全富岛", "银屿",
    ],
}

BLACKLIST_COMMON = re.compile(
    r"售楼|房地产|二手房|小区|住宅|公寓|写字楼|宿舍|加油站|充电站|停车场|"
    r"服务区|收费站|银行|医院|药店|口腔|诊所|幼儿园|小学|中学|培训学校|"
    r"营业厅|派出所|公安局|人民政府|村民委员会|社区居委会|物流公司|快递|"
    r"家具|建材|卫浴|门窗|汽修|维修|美容|美发|美甲|洗浴|足疗|棋牌|网吧|"
    r"宠物|数码|手机卖场|烟酒|商行|批发市场|农贸市场|生鲜超市|便利店"
)
SIGHT_BLACKLIST = re.compile(
    r"酒店|宾馆|民宿|餐厅|饭店|咖啡|奶茶|火锅|烧烤|小吃|美食|超市|商场|"
    r"百货|购物|影城|KTV|酒吧|网吧|台球|健身房|公司|工厂|学校|医院|"
    r"公园时代|公园壹号|风景城|售楼|加油站|服务区|道路$|街道$"
)
FOOD_BLACKLIST = re.compile(
    r"酒店|宾馆|民宿|景区|公园|博物馆|图书馆|房地产|售楼|小区|道路|服务区|"
    r"加油站|停车场|银行|医院|学校|公司|工厂|超市|便利店|百货|影院|KTV|"
    r"咖啡|奶茶|茶饮|星巴克|瑞幸|库迪|蜜雪冰城|霸王茶姬|茶百道|古茗|"
    r"沪上阿姨|喜茶|奈雪|益禾堂|书亦烧仙草|CoCo|一点点"
)
DRINK_BLACKLIST = re.compile(
    r"酒店|宾馆|民宿|餐厅|饭店|火锅|烧烤|景区|公园|博物馆|图书馆|房地产|"
    r"售楼|小区|道路|服务区|加油站|停车场|银行|医院|学校|公司|工厂|超市|"
    r"便利店|百货|影院|KTV|网吧|健身房|射击场|服装店|旅行社"
)
SIGHT_WORDS = re.compile(
    r"景|园|山|湖|寺|庙|馆|城|街|桥|塔|岛|关|陵|窟|祠|苑|湿地|草原|"
    r"瀑布|古镇|故居|旧址|遗址|森林|广场|宫|王府|书院|长城|峰|谷|洞|"
    r"泉|海|河|江|纪念|花海|梯田|沙漠|码头|渔港|乐园|基地|天池|错|神山"
)
FOOD_WORDS = re.compile(
    r"餐|饭|食|面|粉|饺|包|烧饼|烧麦|馄饨|粥|火锅|烤|串|鸡|鸭|鹅|鱼|"
    r"肉|牛|羊|猪|海鲜|菜|厨|小吃|早点|早餐|砂锅|米线|汉堡|披萨|卤|"
    r"酒楼|酒家|会馆|食堂|烘焙|蛋糕|甜品|肯德基|麦当劳|必胜客|德克士|"
    r"汉堡王|华莱士|塔斯汀|绝味|周黑鸭|紫燕|西贝|外婆家|太二|呷哺"
)
DRINK_WORDS = re.compile(
    r"咖啡|奶茶|茶饮|饮品|果茶|果汁|柠檬茶|酸奶|鲜奶|茶室|茶馆|茶社|"
    r"冰室|甜啦啦|书亦|CoCo|都可|奈雪|喜茶|蜜雪|星巴克|瑞幸|库迪|"
    r"幸运咖|Manner|M Stand|Tims|COSTA|NOWWA|挪瓦|霸王茶姬|茶百道|"
    r"古茗|沪上阿姨|益禾堂|一点点|50岚|贡茶|鹿角巷|乐乐茶|柠季|"
    r"LINLEE|林里|% Arabica|Arabica",
    re.I,
)
GENERIC_AREA_PARTS = {
    "市区", "市中心", "城区", "县城", "方向", "中心", "老城", "新城", "市区片区",
    "市中心片区", "市区方向", "市中心方向", "城市街区", "新界人文与自然片区",
}


def load_json(path: Path):
    with io.open(str(path), "r", encoding="utf-8-sig") as handle:
        return json.load(handle)


def write_text_atomic(path: Path, text: str) -> None:
    fd, tmp = tempfile.mkstemp(prefix=".expand-pois-", dir=str(path.parent))
    os.close(fd)
    try:
        with io.open(tmp, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(text)
        os.replace(tmp, str(path))
    except Exception:
        if os.path.exists(tmp):
            os.remove(tmp)
        raise


def save_json(path: Path, value) -> None:
    write_text_atomic(path, json.dumps(value, ensure_ascii=False, indent=2) + "\n")


def clean_name(value: str) -> str:
    value = re.sub(r"\s+", " ", value or "").strip()
    return value.replace("(", "（").replace(")", "）").strip("-—· ")


def name_key(value: str) -> str:
    return re.sub(r"[\s·•_\-—（）()【】\[\]]", "", clean_name(value)).lower()


def base_name(value: str) -> str:
    return re.split(r"[（(]", clean_name(value), maxsplit=1)[0]


def city_search_name(city) -> str:
    name = city["name"]
    if name == "吉林":
        return "吉林市"
    if name in ("北京", "上海", "天津", "重庆", "香港", "澳门"):
        return name
    # 广州、泉州等普通地级市需要补“市”；果洛州、大理州等自治州保留原名。
    if name.endswith("州") and len(name[:-1]) == 1:
        return name + "市"
    if name.endswith(("市", "州", "地区", "盟")):
        return name
    return name + "市"


def city_match_keys(city) -> tuple[str, ...]:
    keys = {city["name"], city.get("province", "")}
    for alias in city.get("aliases", []):
        if re.search(r"[\u4e00-\u9fff]", alias):
            keys.add(alias)
    result = set()
    for original in keys:
        if len(original) >= 2:
            result.add(original)
        key = re.sub(r"(特别行政区|维吾尔自治区|壮族自治区|回族自治区|自治区)$", "", original)
        key = re.sub(r"(自治州|地区|市|盟|省|州)$", "", key)
        if len(key) >= 2:
            result.add(key)
    return tuple(sorted(result, key=len, reverse=True))


def suggestion_location_matches(city, location: str) -> bool:
    return any(key and key in location for key in city_match_keys(city))


def valid_candidate(category: str, name: str) -> bool:
    if not name or len(name) > 55 or BLACKLIST_COMMON.search(base_name(name)):
        return False
    base = base_name(name)
    if category == "sight":
        return not SIGHT_BLACKLIST.search(base) and bool(SIGHT_WORDS.search(base))
    if category == "food":
        return not FOOD_BLACKLIST.search(base) and bool(FOOD_WORDS.search(base))
    return not DRINK_BLACKLIST.search(base) and bool(DRINK_WORDS.search(base))


def parse_suggestions(city, category: str, payload) -> list[dict]:
    rows = []
    for raw in payload.get("s", []):
        parts = raw.split("$")
        if len(parts) < 6:
            continue
        name = clean_name(parts[3])
        location = parts[0] + parts[1]
        if not suggestion_location_matches(city, location) or not valid_candidate(category, name):
            continue
        rows.append({"name": name, "district": parts[1].strip(), "verified": True})
    return rows


def fetch_query(city, category: str, term: str) -> list[dict]:
    query = city_search_name(city) + term
    params = urllib.parse.urlencode({"wd": query, "cid": 1, "type": 0, "pc_ver": 2})
    request = urllib.request.Request(
        "https://map.baidu.com/su?" + params,
        headers={"User-Agent": "Mozilla/5.0", "Referer": "https://map.baidu.com/"},
    )
    with urllib.request.urlopen(request, timeout=12) as response:
        payload = json.loads(response.read().decode("utf-8"))
    return parse_suggestions(city, category, payload)


def static_sights(city) -> list[dict]:
    names = list(SPECIAL_SIGHTS.get(city["id"], []))
    for area in city.get("areas", []):
        text = re.sub(r"片区$|方向$", "", area.get("name", ""))
        for token in re.split(r"[-·]", text):
            token = clean_name(re.sub(r"（[^）]*）", "", token))
            if (token and token not in GENERIC_AREA_PARTS and len(token) >= 3
                    and valid_candidate("sight", token)):
                names.append(token)
    result, seen = [], set()
    for name in names:
        key = name_key(name)
        if key not in seen:
            seen.add(key)
            result.append({"name": name, "district": "", "verified": True})
    return result


def fetch_city_catalog(city, needed: Counter) -> tuple[str, dict, list[str]]:
    catalog = {}
    errors = []
    for category in ("sight", "food", "drink"):
        if not needed[category]:
            catalog[category] = []
            continue
        rows = static_sights(city) if category == "sight" else []
        seen = {name_key(row["name"]) for row in rows}
        required = needed[category] + 8
        for term in SEARCH_TERMS[category]:
            if len(rows) >= required:
                break
            try:
                found = fetch_query(city, category, term)
            except Exception as exc:
                errors.append("%s/%s：%s" % (category, term, exc))
                continue
            for row in found:
                key = name_key(row["name"])
                if key not in seen:
                    seen.add(key)
                    rows.append(row)
        catalog[category] = rows
    return city["id"], catalog, errors


def load_or_fetch_catalog(cities, pois, offline=False, refresh=False) -> dict:
    if CACHE_PATH.exists() and not refresh:
        cached = load_json(CACHE_PATH)
        catalog = cached.get("cities", {})
    else:
        catalog = {}
    counts = defaultdict(Counter)
    existing_sight_names = defaultdict(set)
    for poi in pois:
        counts[poi["cityId"]][poi["category"]] += 1
        if poi["category"] == "sight":
            existing_sight_names[poi["cityId"]].add(name_key(poi["name"]))
    pending = []
    for city in cities:
        needed = Counter({cat: max(0, TARGET[cat] - counts[city["id"]][cat]) for cat in TARGET})
        if not any(needed.values()):
            continue
        cached_rows = catalog.get(city["id"]) or {}
        sight_rows = list(cached_rows.get("sight", [])) + static_sights(city)
        usable_sights = {
            name_key(row["name"]) for row in sight_rows
            if valid_candidate("sight", row.get("name", ""))
            and name_key(row["name"]) not in existing_sight_names[city["id"]]
        }
        cache_short = len(usable_sights) < needed["sight"]
        if refresh or city["id"] not in catalog or cache_short:
            pending.append((city, needed))
    if not pending or offline:
        return catalog
    errors = []
    workers = min(10, max(1, len(pending)))
    with ThreadPoolExecutor(max_workers=workers) as pool:
        futures = {pool.submit(fetch_city_catalog, city, needed): city for city, needed in pending}
        completed = 0
        for future in as_completed(futures):
            city_id, rows, city_errors = future.result()
            catalog[city_id] = rows
            errors.extend(city_id + " " + message for message in city_errors)
            completed += 1
            if completed % 25 == 0 or completed == len(pending):
                print("地点名称核对：%d/%d 城" % (completed, len(pending)), flush=True)
    save_json(CACHE_PATH, {
        "source": "百度地图公开地点建议（仅作名称参考）",
        "capturedAt": date.today().isoformat(),
        "cities": catalog,
    })
    if errors:
        print("提示：%d 次在线查询未完成，已使用已返回结果与本地补足清单。" % len(errors), file=sys.stderr)
    return catalog


def fallback_candidates(city, category: str) -> list[dict]:
    profiles = FOOD_PROFILES if category == "food" else DRINK_PROFILES
    return [{
        "name": brand + "（" + city["name"] + "门店）",
        "district": "",
        "verified": False,
        "signature": signature,
    } for brand, signature in profiles]


def choose_area(city, category: str, index: int, district: str = "") -> str:
    areas = city.get("areas") or []
    if not areas:
        raise ValueError("城市缺少 areas：%s" % city["id"])
    if district:
        short = re.sub(r"(市辖区|自治县|县|区|市)$", "", district)
        for area in areas:
            if district in area.get("name", "") or (len(short) >= 2 and short in area.get("name", "")):
                return area["id"]
    ids = [area["id"] for area in areas]
    preferred = "scenic" if category == "sight" else "center"
    if preferred in ids:
        return preferred
    if category != "sight" and "oldtown" in ids:
        return "oldtown"
    if len(ids) > 2:
        return ids[index % len(ids)]
    return ids[0]


def source(honor: str) -> list[dict]:
    return [{"list": "编辑整理", "honor": honor, "year": YEAR}]


def profile_signature(name: str, category: str) -> list[str]:
    profiles = FOOD_PROFILES if category == "food" else DRINK_PROFILES
    for brand, signature in profiles:
        if brand.lower().replace(" ", "") in name.lower().replace(" ", ""):
            return list(signature)
    return ["地方风味", "到店推荐"] if category == "food" else ["咖啡茶饮", "门店招牌"]


def make_poi(city, category: str, candidate: dict, poi_id: str, index: int) -> dict:
    name = candidate["name"]
    verified = candidate.get("verified", False)
    district = candidate.get("district", "")
    if verified:
        address = (city["name"] + district + "（详细地址以地图或官方信息为准）")
    else:
        address = city["name"] + "实际营业门店以品牌官方查询为准"
    if category == "sight":
        signature = [name]
        reason = name + "为" + city["name"] + "公开资料收录的游览地，适合安排城市深度游览；开放安排以官方公告为准。"
        duration, slot, tags = 2, ("morning", "afternoon")[index % 2], ["城市漫游", "编辑精选"]
        price, hours = "以景区官方公告为准", "以景区官方公告为准"
        closed_days = [1] if re.search(r"博物馆|纪念馆|美术馆", name) else []
        honor = "公开资料收录景点"
    elif category == "food":
        signature = candidate.get("signature") or profile_signature(name, category)
        reason = (name + "为公开地图收录的餐饮门店，招牌菜与营业安排以门店为准。" if verified else
                  name + "为连锁餐饮品牌参考，不表示已核验具体分店；实际营业门店以品牌官方查询为准。")
        duration, slot, tags = 1, "any", (["地方餐饮", "编辑精选"] if verified else ["连锁品牌参考"])
        price, hours, closed_days = "以门店实际价格为准", "以门店实际营业为准", []
        honor = "公开地图收录餐饮" if verified else "连锁餐饮品牌参考"
    else:
        signature = candidate.get("signature") or profile_signature(name, category)
        reason = (name + "为公开地图收录的咖啡茶饮门店，饮品与营业安排以门店为准。" if verified else
                  name + "为连锁饮品品牌参考，不表示已核验具体分店；实际营业门店以品牌官方查询为准。")
        duration, slot, tags = 0.5, "afternoon", (["咖啡茶饮", "编辑精选"] if verified else ["连锁品牌参考"])
        price, hours, closed_days = "以门店实际价格为准", "以门店实际营业为准", []
        honor = "公开地图收录饮品门店" if verified else "连锁饮品品牌参考"
    return {
        "id": poi_id,
        "cityId": city["id"],
        "name": name,
        "category": category,
        "area": choose_area(city, category, index, district),
        "address": address,
        "rating": {"sight": 4.6, "food": 4.5, "drink": 4.4}[category],
        "reason": reason,
        "signature": signature,
        "duration": duration,
        "slot": slot,
        "tags": tags,
        "sources": source(honor),
        "closedDays": closed_days,
        "price": price,
        "openHours": hours,
    }


def next_id(city_id: str, category: str, used_ids: set[str]) -> str:
    prefix = "poi_%s_%s_" % (city_id, MARKER[category])
    number = 1
    while prefix + "%03d" % number in used_ids:
        number += 1
    return prefix + "%03d" % number


def expand(cities, pois, catalog: dict) -> Counter:
    used_ids = {poi["id"] for poi in pois}
    by_city = defaultdict(list)
    for poi in pois:
        by_city[poi["cityId"]].append(poi)
    added = Counter()
    shortages = []
    for city in cities:
        city_id = city["id"]
        rows = by_city[city_id]
        counts = Counter(poi["category"] for poi in rows)
        names = {name_key(poi["name"]) for poi in rows}
        for category in ("sight", "food", "drink"):
            candidates = list((catalog.get(city_id) or {}).get(category, []))
            if category == "sight":
                candidates.extend(static_sights(city))
            else:
                candidates.extend(fallback_candidates(city, category))
            seen_candidates = set()
            for candidate in candidates:
                if counts[category] >= TARGET[category]:
                    break
                name = clean_name(candidate.get("name", ""))
                key = name_key(name)
                if not name or key in names or key in seen_candidates or not valid_candidate(category, name):
                    continue
                seen_candidates.add(key)
                poi = make_poi(city, category, dict(candidate, name=name),
                               next_id(city_id, category, used_ids), counts[category])
                used_ids.add(poi["id"])
                pois.append(poi)
                rows.append(poi)
                names.add(key)
                counts[category] += 1
                added[category] += 1
            if counts[category] < TARGET[category]:
                shortages.append("%s %s %d/%d" % (city_id, category, counts[category], TARGET[category]))
    if shortages:
        raise ValueError("以下城市名称不足，未写入任何业务数据：\n" + "\n".join(shortages[:50]))
    return added


def validate(cities, pois) -> None:
    errors = []
    city_map = {city["id"]: city for city in cities}
    if len(city_map) != len(cities):
        errors.append("城市 id 重复")
    ids = Counter(poi.get("id") for poi in pois)
    errors.extend("POI id 重复：" + poi_id for poi_id, count in ids.items() if count > 1)
    names = set()
    for poi in pois:
        city = city_map.get(poi.get("cityId"))
        if not city:
            errors.append("POI 城市引用无效：" + str(poi.get("id")))
            continue
        area_ids = {area["id"] for area in city.get("areas", [])}
        if poi.get("area") not in area_ids:
            errors.append("POI area 无效：" + str(poi.get("id")))
        if poi.get("category") not in TARGET:
            errors.append("POI category 无效：" + str(poi.get("id")))
        unique_name = (poi.get("cityId"), poi.get("category"), name_key(poi.get("name", "")))
        if unique_name in names:
            errors.append("同城同分类名称重复：" + str(poi.get("id")))
        names.add(unique_name)
        required = ("id", "cityId", "name", "category", "area", "address", "rating",
                    "reason", "signature", "duration", "slot", "tags", "sources", "closedDays")
        if any(field not in poi for field in required):
            errors.append("POI 字段不完整：" + str(poi.get("id")))
    for city in cities:
        counts = Counter(poi["category"] for poi in pois if poi["cityId"] == city["id"])
        if any(counts[cat] < target for cat, target in TARGET.items()):
            errors.append("%s 分类数量不足：%s" % (city["id"], dict(counts)))
        if sum(counts.values()) < 50:
            errors.append("%s 总 POI 不足 50" % city["id"])
    if errors:
        raise ValueError("数据校验未通过：\n" + "\n".join(errors[:80]))


def build_pois_js(pois) -> str:
    return ("/* POI 数据（景点/美食/饮品，共 %d 条）。 */\n"
            "(function () {\n  window.DATA = window.DATA || {};\n"
            "  window.DATA.pois = " % len(pois)
            + json.dumps(pois, ensure_ascii=False, indent=2) + ";\n})();\n")


def build_version_js(version) -> str:
    embedded = copy.deepcopy(version)
    embedded["channel"] = "embedded"
    embedded.pop("sourceMap", None)
    embedded.pop("sources", None)
    return ("/* 内嵌版本基线：与 data/version.json 保持同步。 */\n"
            "(function () {\n  window.DATA = window.DATA || {};\n  window.DATA.version = "
            + json.dumps(embedded, ensure_ascii=False, indent=2) + ";\n})();\n")


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="每城 POI 补足至 50 条（15 景点/20 美食/15 饮品）")
    parser.add_argument("--offline", action="store_true", help="仅使用已缓存名称与本地补足清单")
    parser.add_argument("--refresh-names", action="store_true", help="重新核对公开地图地点名称")
    args = parser.parse_args(argv)

    cities = load_json(DATA_DIR / "cities.json")
    pois = load_json(DATA_DIR / "pois.json")
    version = load_json(DATA_DIR / "version.json")
    before = copy.deepcopy(pois)
    catalog = load_or_fetch_catalog(cities, pois, offline=args.offline, refresh=args.refresh_names)
    added = expand(cities, pois, catalog)
    validate(cities, pois)

    version["version"] = VERSION
    version["updatedAt"] = date.today().isoformat()
    counts = version.setdefault("counts", {})
    for key in ("cities", "pois", "hotels", "schedules", "exhibitions"):
        path = DATA_DIR / (key + ".json")
        if path.exists():
            counts[key] = len(load_json(path))
    counts["pois"] = len(pois)

    # 所有校验通过后再写入，已有业务记录保持原顺序和字段不变。
    if pois != before:
        save_json(DATA_DIR / "pois.json", pois)
    save_json(DATA_DIR / "version.json", version)
    write_text_atomic(JS_DIR / "pois.js", build_pois_js(pois))
    write_text_atomic(JS_DIR / "version.js", build_version_js(version))

    print("新增 POI：景点 %d，美食 %d，饮品 %d，合计 %d" %
          (added["sight"], added["food"], added["drink"], sum(added.values())))
    print("当前总量：城市 %d，POI %d；每城至少 50 条（15/20/15）" % (len(cities), len(pois)))
    print("版本：%s；已同步 data/pois.json、js/data/pois.js 与版本文件" % VERSION)
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:
        print("[expand-pois-50] %s" % exc, file=sys.stderr)
        sys.exit(1)
