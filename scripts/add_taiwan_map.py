# -*- coding: utf-8 -*-
"""为台湾、香港、澳门添加市界数据到 china-cities-map.js"""
import re, json

# 读取现有市界数据
with open("js/data/china-cities-map.js", "r", encoding="utf-8") as f:
    content = f.read()

# 台湾的市界：按地理纬度分为四个区域
# 台湾本岛坐标范围约 x:744-773, y:556-622
taiwan_regions = [
    {
        "d": "M756.5 556.5L762.0 556.0L767.0 557.5L770.0 560.0L771.5 564.0L770.5 568.0L768.0 571.0L764.0 573.0L760.0 574.0L756.0 573.0L753.0 570.0L751.0 566.0L750.5 562.0L751.5 558.5L754.0 556.5L756.5 556.5Z",
        "cx": 760.0, "cy": 565.0,
        "label": "台北", "cityId": "taipei", "name": "台北市"
    },
    {
        "d": "M752.0 574.0L756.0 574.0L760.0 574.5L764.0 574.0L768.0 575.0L770.0 578.0L769.0 582.0L766.0 585.0L762.0 586.5L758.0 587.0L754.0 586.0L751.0 583.0L750.0 579.0L750.5 576.0L752.0 574.0Z",
        "cx": 759.0, "cy": 580.0,
        "label": "台中", "cityId": "taichung", "name": "台中市"
    },
    {
        "d": "M749.0 587.0L753.0 587.0L757.0 587.5L761.0 587.0L765.0 588.0L767.0 591.0L766.0 595.0L763.0 598.0L759.0 599.5L755.0 600.0L751.0 599.0L748.0 596.0L747.0 592.0L747.5 589.0L749.0 587.0Z",
        "cx": 756.0, "cy": 593.0,
        "label": "台南", "cityId": "tainan", "name": "台南市"
    },
    {
        "d": "M746.0 600.0L750.0 600.0L754.0 600.5L758.0 600.0L762.0 601.0L764.0 604.0L763.0 608.0L760.0 611.0L756.0 612.5L752.0 613.0L748.0 612.0L745.0 609.0L744.0 605.0L744.5 602.0L746.0 600.0Z",
        "cx": 753.0, "cy": 606.0,
        "label": "高雄", "cityId": "kaohsiung", "name": "高雄市"
    }
]

# 香港的市界
hk_regions = [
    {
        "d": "M648.0 609.0L652.0 609.0L655.0 610.0L656.0 612.0L655.0 614.0L653.0 615.5L650.0 616.0L648.0 615.0L647.0 613.0L647.5 611.0L648.0 609.0Z",
        "cx": 651.5, "cy": 612.5,
        "label": "香港", "cityId": "hongkong", "name": "香港特别行政区"
    }
]

# 澳门的市界
macau_regions = [
    {
        "d": "M642.0 615.0L644.0 615.0L645.0 616.0L644.5 617.5L643.0 618.0L642.0 617.0L642.0 615.0Z",
        "cx": 643.5, "cy": 616.5,
        "label": "澳门", "cityId": "macau", "name": "澳门特别行政区"
    }
]

# 构建要追加的 JS 代码
additions = {
    "台湾": taiwan_regions,
    "香港": hk_regions,
    "澳门": macau_regions
}

# 在 chinaCitiesMap 对象中追加数据
# 找到 chinaCitiesMap 赋值的位置
pattern = r'(window\.DATA\.chinaCitiesMap\s*=\s*\{)'
match = re.search(pattern, content)
if not match:
    print("ERROR: 找不到 chinaCitiesMap 赋值")
    exit(1)

# 在 { 后面插入新数据
insert_pos = match.end()
new_entries = ""
for key, regions in additions.items():
    new_entries += '"' + key + '":' + json.dumps(regions, ensure_ascii=False) + ','

content = content[:insert_pos] + new_entries + content[insert_pos:]

with open("js/data/china-cities-map.js", "w", encoding="utf-8") as f:
    f.write(content)

print("OK: 已添加台湾(4区)、香港(1区)、澳门(1区)市界数据")
