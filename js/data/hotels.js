/* 住宿数据（四档，共 2752 条）。价格为参考区间，以预订平台实时为准。 */
(function () {
  window.DATA = window.DATA || {};
  window.DATA.hotels = [
  {
    "id": "shijiazhuang_h1",
    "tier": "economy",
    "name": "汉庭酒店（石家庄中山路商圈）",
    "area": "中山路/北国商城",
    "price": "约140-220元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "shijiazhuang"
  },
  {
    "id": "shijiazhuang_h2",
    "tier": "comfort",
    "name": "全季酒店（石家庄市中心）",
    "area": "市中心商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "shijiazhuang"
  },
  {
    "id": "shijiazhuang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（石家庄）",
    "area": "裕华区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "shijiazhuang"
  },
  {
    "id": "shijiazhuang_h4",
    "tier": "luxury",
    "name": "石家庄富力洲际酒店",
    "area": "长安区",
    "price": "约700-1200元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "shijiazhuang"
  },
  {
    "id": "tangshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（唐山新华道商圈）",
    "area": "新华道/市中心",
    "price": "约130-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "tangshan"
  },
  {
    "id": "tangshan_h2",
    "tier": "comfort",
    "name": "全季酒店（唐山市中心）",
    "area": "市中心商圈",
    "price": "约250-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "tangshan"
  },
  {
    "id": "tangshan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（唐山）",
    "area": "路北区商圈",
    "price": "约380-560元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "tangshan"
  },
  {
    "id": "tangshan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（唐山市中心）",
    "area": "市中心/万达商圈",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tangshan"
  },
  {
    "id": "qinhuangdao_h1",
    "tier": "economy",
    "name": "汉庭酒店（秦皇岛太阳城商圈）",
    "area": "海港区/太阳城",
    "price": "约140-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "qinhuangdao"
  },
  {
    "id": "qinhuangdao_h2",
    "tier": "comfort",
    "name": "全季酒店（秦皇岛市中心）",
    "area": "海港区商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "qinhuangdao"
  },
  {
    "id": "qinhuangdao_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（秦皇岛）",
    "area": "海港区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "qinhuangdao"
  },
  {
    "id": "qinhuangdao_h4",
    "tier": "luxury",
    "name": "当地高端酒店（北戴河海滨）",
    "area": "北戴河海滨",
    "price": "约700-1300元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "海景"
    ],
    "cityId": "qinhuangdao"
  },
  {
    "id": "handan_h1",
    "tier": "economy",
    "name": "汉庭酒店（邯郸丛台商圈）",
    "area": "丛台区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "handan"
  },
  {
    "id": "handan_h2",
    "tier": "comfort",
    "name": "全季酒店（邯郸市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "handan"
  },
  {
    "id": "handan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（邯郸）",
    "area": "丛台区商圈",
    "price": "约380-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "handan"
  },
  {
    "id": "handan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（邯郸市中心）",
    "area": "市中心/新世纪商圈",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "handan"
  },
  {
    "id": "xingtai_h1",
    "tier": "economy",
    "name": "汉庭酒店（邢台中兴大街商圈）",
    "area": "襄都区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "xingtai"
  },
  {
    "id": "xingtai_h2",
    "tier": "comfort",
    "name": "全季酒店（邢台市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xingtai"
  },
  {
    "id": "xingtai_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（邢台）",
    "area": "襄都区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "xingtai"
  },
  {
    "id": "xingtai_h4",
    "tier": "luxury",
    "name": "当地高端酒店（邢台市中心）",
    "area": "市中心/天一城商圈",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "xingtai"
  },
  {
    "id": "baoding_h1",
    "tier": "economy",
    "name": "汉庭酒店（保定裕华路商圈）",
    "area": "莲池区/市中心",
    "price": "约130-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "baoding"
  },
  {
    "id": "baoding_h2",
    "tier": "comfort",
    "name": "全季酒店（保定市中心）",
    "area": "市中心商圈",
    "price": "约250-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "baoding"
  },
  {
    "id": "baoding_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（保定）",
    "area": "莲池区商圈",
    "price": "约380-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "baoding"
  },
  {
    "id": "baoding_h4",
    "tier": "luxury",
    "name": "当地高端酒店（保定市中心）",
    "area": "市中心/万博商圈",
    "price": "约550-950元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "baoding"
  },
  {
    "id": "zhangjiakou_h1",
    "tier": "economy",
    "name": "汉庭酒店（张家口桥西商圈）",
    "area": "桥西区/市中心",
    "price": "约130-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "zhangjiakou"
  },
  {
    "id": "zhangjiakou_h2",
    "tier": "comfort",
    "name": "全季酒店（张家口市中心）",
    "area": "市中心商圈",
    "price": "约250-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zhangjiakou"
  },
  {
    "id": "zhangjiakou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（张家口）",
    "area": "桥东区商圈",
    "price": "约380-560元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "zhangjiakou"
  },
  {
    "id": "zhangjiakou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（崇礼滑雪小镇）",
    "area": "崇礼区",
    "price": "约700-1400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "滑雪"
    ],
    "cityId": "zhangjiakou"
  },
  {
    "id": "chengde_h1",
    "tier": "economy",
    "name": "汉庭酒店（承德南营子大街商圈）",
    "area": "双桥区/市中心",
    "price": "约140-220元/晚",
    "note": "经济连锁，近避暑山庄",
    "tags": [
      "连锁"
    ],
    "cityId": "chengde"
  },
  {
    "id": "chengde_h2",
    "tier": "comfort",
    "name": "全季酒店（承德市中心）",
    "area": "市中心商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "chengde"
  },
  {
    "id": "chengde_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（承德）",
    "area": "双桥区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "chengde"
  },
  {
    "id": "chengde_h4",
    "tier": "luxury",
    "name": "当地高端酒店（承德市中心）",
    "area": "市中心/避暑山庄周边",
    "price": "约600-1100元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "chengde"
  },
  {
    "id": "cangzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（沧州新华路商圈）",
    "area": "新华区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "cangzhou"
  },
  {
    "id": "cangzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（沧州市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "cangzhou"
  },
  {
    "id": "cangzhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（沧州）",
    "area": "运河区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "cangzhou"
  },
  {
    "id": "cangzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（沧州市中心）",
    "area": "市中心/运河商圈",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "cangzhou"
  },
  {
    "id": "langfang_h1",
    "tier": "economy",
    "name": "汉庭酒店（廊坊广阳道商圈）",
    "area": "广阳区/市中心",
    "price": "约130-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "langfang"
  },
  {
    "id": "langfang_h2",
    "tier": "comfort",
    "name": "全季酒店（廊坊市中心）",
    "area": "市中心商圈",
    "price": "约250-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "langfang"
  },
  {
    "id": "langfang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（廊坊）",
    "area": "广阳区商圈",
    "price": "约380-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "langfang"
  },
  {
    "id": "langfang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（廊坊市中心）",
    "area": "市中心/万达商圈",
    "price": "约550-950元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "langfang"
  },
  {
    "id": "hengshui_h1",
    "tier": "economy",
    "name": "汉庭酒店（衡水人民路商圈）",
    "area": "桃城区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "hengshui"
  },
  {
    "id": "hengshui_h2",
    "tier": "comfort",
    "name": "全季酒店（衡水市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "hengshui"
  },
  {
    "id": "hengshui_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（衡水）",
    "area": "桃城区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "hengshui"
  },
  {
    "id": "hengshui_h4",
    "tier": "luxury",
    "name": "当地高端酒店（衡水市中心）",
    "area": "市中心/衡水湖周边",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "hengshui"
  },
  {
    "id": "taiyuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（太原柳巷商圈）",
    "area": "迎泽区/柳巷",
    "price": "约140-220元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "taiyuan"
  },
  {
    "id": "taiyuan_h2",
    "tier": "comfort",
    "name": "全季酒店（太原市中心）",
    "area": "市中心商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "taiyuan"
  },
  {
    "id": "taiyuan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（太原）",
    "area": "小店区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "taiyuan"
  },
  {
    "id": "taiyuan_h4",
    "tier": "luxury",
    "name": "太原万达文华酒店",
    "area": "杏花岭区",
    "price": "约700-1200元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "taiyuan"
  },
  {
    "id": "datong_h1",
    "tier": "economy",
    "name": "汉庭酒店（大同古城商圈）",
    "area": "平城区/古城",
    "price": "约130-200元/晚",
    "note": "经济连锁，近古城，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "datong"
  },
  {
    "id": "datong_h2",
    "tier": "comfort",
    "name": "全季酒店（大同市中心）",
    "area": "市中心商圈",
    "price": "约250-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "datong"
  },
  {
    "id": "datong_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（大同）",
    "area": "平城区商圈",
    "price": "约380-560元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "datong"
  },
  {
    "id": "datong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（大同古城）",
    "area": "平城区/古城",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "datong"
  },
  {
    "id": "yangquan_h1",
    "tier": "economy",
    "name": "汉庭酒店（阳泉南大街商圈）",
    "area": "城区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yangquan"
  },
  {
    "id": "yangquan_h2",
    "tier": "comfort",
    "name": "全季酒店（阳泉市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yangquan"
  },
  {
    "id": "yangquan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阳泉）",
    "area": "城区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "yangquan"
  },
  {
    "id": "yangquan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（阳泉市中心）",
    "area": "市中心/滨海商圈",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yangquan"
  },
  {
    "id": "changzhi_h1",
    "tier": "economy",
    "name": "汉庭酒店（长治英雄路商圈）",
    "area": "潞州区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "changzhi"
  },
  {
    "id": "changzhi_h2",
    "tier": "comfort",
    "name": "全季酒店（长治市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "changzhi"
  },
  {
    "id": "changzhi_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（长治）",
    "area": "潞州区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "changzhi"
  },
  {
    "id": "changzhi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（长治市中心）",
    "area": "市中心/八一广场商圈",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "changzhi"
  },
  {
    "id": "jincheng_h1",
    "tier": "economy",
    "name": "汉庭酒店（晋城凤台街商圈）",
    "area": "城区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jincheng"
  },
  {
    "id": "jincheng_h2",
    "tier": "comfort",
    "name": "全季酒店（晋城市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jincheng"
  },
  {
    "id": "jincheng_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（晋城）",
    "area": "城区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "jincheng"
  },
  {
    "id": "jincheng_h4",
    "tier": "luxury",
    "name": "当地高端酒店（晋城市中心）",
    "area": "市中心/人民广场商圈",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jincheng"
  },
  {
    "id": "shuozhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（朔州开发路商圈）",
    "area": "朔城区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "shuozhou"
  },
  {
    "id": "shuozhou_h2",
    "tier": "comfort",
    "name": "全季酒店（朔州市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "shuozhou"
  },
  {
    "id": "shuozhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（朔州）",
    "area": "朔城区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "shuozhou"
  },
  {
    "id": "shuozhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（朔州市中心）",
    "area": "市中心/开发路商圈",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "shuozhou"
  },
  {
    "id": "jinzhong_h1",
    "tier": "economy",
    "name": "汉庭酒店（晋中榆次商圈）",
    "area": "榆次区/市中心",
    "price": "约130-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jinzhong"
  },
  {
    "id": "jinzhong_h2",
    "tier": "comfort",
    "name": "全季酒店（晋中市中心）",
    "area": "市中心商圈",
    "price": "约250-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jinzhong"
  },
  {
    "id": "jinzhong_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（晋中）",
    "area": "榆次区商圈",
    "price": "约380-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "jinzhong"
  },
  {
    "id": "jinzhong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（平遥古城）",
    "area": "平遥古城",
    "price": "约600-1100元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "古城"
    ],
    "cityId": "jinzhong"
  },
  {
    "id": "yuncheng_h1",
    "tier": "economy",
    "name": "汉庭酒店（运城河东街商圈）",
    "area": "盐湖区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yuncheng"
  },
  {
    "id": "yuncheng_h2",
    "tier": "comfort",
    "name": "全季酒店（运城市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yuncheng"
  },
  {
    "id": "yuncheng_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（运城）",
    "area": "盐湖区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "yuncheng"
  },
  {
    "id": "yuncheng_h4",
    "tier": "luxury",
    "name": "当地高端酒店（运城市中心）",
    "area": "市中心/南风广场商圈",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yuncheng"
  },
  {
    "id": "xinzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（忻州长征街商圈）",
    "area": "忻府区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "xinzhou"
  },
  {
    "id": "xinzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（忻州市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xinzhou"
  },
  {
    "id": "xinzhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（忻州）",
    "area": "忻府区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "xinzhou"
  },
  {
    "id": "xinzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（五台山景区）",
    "area": "五台山台怀镇",
    "price": "约600-1100元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "景区"
    ],
    "cityId": "xinzhou"
  },
  {
    "id": "linfen_h1",
    "tier": "economy",
    "name": "汉庭酒店（临汾鼓楼商圈）",
    "area": "尧都区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "linfen"
  },
  {
    "id": "linfen_h2",
    "tier": "comfort",
    "name": "全季酒店（临汾市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "linfen"
  },
  {
    "id": "linfen_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（临汾）",
    "area": "尧都区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "linfen"
  },
  {
    "id": "linfen_h4",
    "tier": "luxury",
    "name": "当地高端酒店（临汾市中心）",
    "area": "市中心/平阳广场商圈",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "linfen"
  },
  {
    "id": "lvliang_h1",
    "tier": "economy",
    "name": "汉庭酒店（吕梁离石商圈）",
    "area": "离石区/市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "lvliang"
  },
  {
    "id": "lvliang_h2",
    "tier": "comfort",
    "name": "全季酒店（吕梁市中心）",
    "area": "市中心商圈",
    "price": "约240-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "lvliang"
  },
  {
    "id": "lvliang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（吕梁）",
    "area": "离石区商圈",
    "price": "约360-520元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "lvliang"
  },
  {
    "id": "lvliang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（吕梁市中心）",
    "area": "市中心/永宁路商圈",
    "price": "约500-850元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "lvliang"
  },
  {
    "id": "huhehaote_h1",
    "tier": "economy",
    "name": "汉庭酒店（呼和浩特中山路商圈）",
    "area": "回民区/中山路",
    "price": "约140-220元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "huhehaote"
  },
  {
    "id": "huhehaote_h2",
    "tier": "comfort",
    "name": "全季酒店（呼和浩特市中心）",
    "area": "市中心商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "huhehaote"
  },
  {
    "id": "huhehaote_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（呼和浩特）",
    "area": "赛罕区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "huhehaote"
  },
  {
    "id": "huhehaote_h4",
    "tier": "luxury",
    "name": "呼和浩特香格里拉大酒店",
    "area": "新城区",
    "price": "约700-1200元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "huhehaote"
  },
  {
    "id": "baotou_h1",
    "tier": "economy",
    "name": "汉庭酒店（包头钢铁大街商圈）",
    "area": "昆都仑区/钢铁大街",
    "price": "约130-210元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "baotou"
  },
  {
    "id": "baotou_h2",
    "tier": "comfort",
    "name": "全季酒店（包头市中心）",
    "area": "市中心商圈",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "baotou"
  },
  {
    "id": "baotou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（包头）",
    "area": "青山区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "baotou"
  },
  {
    "id": "baotou_h4",
    "tier": "luxury",
    "name": "包头香格里拉大酒店",
    "area": "青山区",
    "price": "约650-1100元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "baotou"
  },
  {
    "id": "wuhai_h1",
    "tier": "economy",
    "name": "汉庭酒店（乌海海勃湾商圈）",
    "area": "海勃湾区/人民路",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "wuhai"
  },
  {
    "id": "wuhai_h2",
    "tier": "comfort",
    "name": "维也纳酒店（乌海市中心）",
    "area": "海勃湾区商圈",
    "price": "约250-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "wuhai"
  },
  {
    "id": "wuhai_h3",
    "tier": "upscale",
    "name": "当地高端酒店（乌海海勃湾）",
    "area": "海勃湾区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "wuhai"
  },
  {
    "id": "chifeng_h1",
    "tier": "economy",
    "name": "汉庭酒店（赤峰哈达街商圈）",
    "area": "红山区/哈达街",
    "price": "约130-210元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "chifeng"
  },
  {
    "id": "chifeng_h2",
    "tier": "comfort",
    "name": "全季酒店（赤峰市中心）",
    "area": "市中心商圈",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "chifeng"
  },
  {
    "id": "chifeng_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（赤峰）",
    "area": "松山区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "chifeng"
  },
  {
    "id": "chifeng_h4",
    "tier": "luxury",
    "name": "赤峰万达嘉华酒店",
    "area": "红山区",
    "price": "约600-1000元/晚",
    "note": "高端五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "chifeng"
  },
  {
    "id": "tongliao_h1",
    "tier": "economy",
    "name": "汉庭酒店（通辽明仁大街商圈）",
    "area": "科尔沁区/明仁大街",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "tongliao"
  },
  {
    "id": "tongliao_h2",
    "tier": "comfort",
    "name": "全季酒店（通辽市中心）",
    "area": "科尔沁区商圈",
    "price": "约250-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "tongliao"
  },
  {
    "id": "tongliao_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（通辽）",
    "area": "科尔沁区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "tongliao"
  },
  {
    "id": "tongliao_h4",
    "tier": "luxury",
    "name": "当地高端酒店（通辽科尔沁区）",
    "area": "科尔沁区",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tongliao"
  },
  {
    "id": "eerduosi_h1",
    "tier": "economy",
    "name": "汉庭酒店（鄂尔多斯东胜商圈）",
    "area": "东胜区",
    "price": "约140-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "eerduosi"
  },
  {
    "id": "eerduosi_h2",
    "tier": "comfort",
    "name": "全季酒店（鄂尔多斯康巴什）",
    "area": "康巴什区",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "eerduosi"
  },
  {
    "id": "eerduosi_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（鄂尔多斯）",
    "area": "康巴什区商圈",
    "price": "约400-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "eerduosi"
  },
  {
    "id": "eerduosi_h4",
    "tier": "luxury",
    "name": "鄂尔多斯皇冠假日酒店",
    "area": "东胜区",
    "price": "约700-1200元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "eerduosi"
  },
  {
    "id": "hulunbeier_h1",
    "tier": "economy",
    "name": "汉庭酒店（海拉尔中央街商圈）",
    "area": "海拉尔区/中央街",
    "price": "约140-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "hulunbeier"
  },
  {
    "id": "hulunbeier_h2",
    "tier": "comfort",
    "name": "全季酒店（海拉尔市中心）",
    "area": "海拉尔区商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "hulunbeier"
  },
  {
    "id": "hulunbeier_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（呼伦贝尔海拉尔）",
    "area": "海拉尔区商圈",
    "price": "约400-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "hulunbeier"
  },
  {
    "id": "hulunbeier_h4",
    "tier": "luxury",
    "name": "满洲里香格里拉大酒店",
    "area": "满洲里市",
    "price": "约700-1200元/晚",
    "note": "国际五星，边境城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "hulunbeier"
  },
  {
    "id": "bayannaoer_h1",
    "tier": "economy",
    "name": "汉庭酒店（临河新华街商圈）",
    "area": "临河区/新华街",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "bayannaoer"
  },
  {
    "id": "bayannaoer_h2",
    "tier": "comfort",
    "name": "维也纳酒店（巴彦淖尔临河）",
    "area": "临河区商圈",
    "price": "约250-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "bayannaoer"
  },
  {
    "id": "bayannaoer_h3",
    "tier": "upscale",
    "name": "当地高端酒店（巴彦淖尔临河）",
    "area": "临河区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "bayannaoer"
  },
  {
    "id": "wulanchabu_h1",
    "tier": "economy",
    "name": "汉庭酒店（集宁恩和路商圈）",
    "area": "集宁区/恩和路",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "wulanchabu"
  },
  {
    "id": "wulanchabu_h2",
    "tier": "comfort",
    "name": "全季酒店（乌兰察布集宁）",
    "area": "集宁区商圈",
    "price": "约250-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "wulanchabu"
  },
  {
    "id": "wulanchabu_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（乌兰察布）",
    "area": "集宁区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "wulanchabu"
  },
  {
    "id": "wulanchabu_h4",
    "tier": "luxury",
    "name": "当地高端酒店（乌兰察布集宁）",
    "area": "集宁区",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "wulanchabu"
  },
  {
    "id": "xingan_h1",
    "tier": "economy",
    "name": "汉庭酒店（乌兰浩特兴安路商圈）",
    "area": "乌兰浩特市/兴安路",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "xingan"
  },
  {
    "id": "xingan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（乌兰浩特市中心）",
    "area": "乌兰浩特市商圈",
    "price": "约250-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xingan"
  },
  {
    "id": "xingan_h3",
    "tier": "upscale",
    "name": "当地高端酒店（阿尔山市）",
    "area": "阿尔山市",
    "price": "约400-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "xingan"
  },
  {
    "id": "xilingol_h1",
    "tier": "economy",
    "name": "汉庭酒店（锡林浩特贝子庙商圈）",
    "area": "锡林浩特市/贝子庙",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "xilingol"
  },
  {
    "id": "xilingol_h2",
    "tier": "comfort",
    "name": "维也纳酒店（锡林浩特市中心）",
    "area": "锡林浩特市商圈",
    "price": "约250-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xilingol"
  },
  {
    "id": "xilingol_h3",
    "tier": "upscale",
    "name": "当地高端酒店（锡林浩特市）",
    "area": "锡林浩特市",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "xilingol"
  },
  {
    "id": "alxa_h1",
    "tier": "economy",
    "name": "汉庭酒店（巴彦浩特新华街商圈）",
    "area": "阿拉善左旗/巴彦浩特",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "alxa"
  },
  {
    "id": "alxa_h2",
    "tier": "comfort",
    "name": "维也纳酒店（阿拉善左旗）",
    "area": "巴彦浩特镇商圈",
    "price": "约250-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "alxa"
  },
  {
    "id": "alxa_h3",
    "tier": "upscale",
    "name": "当地高端酒店（巴彦浩特）",
    "area": "巴彦浩特镇",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "alxa"
  },
  {
    "id": "lanzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（兰州西关十字）",
    "area": "西关十字/张掖路",
    "price": "约150-230元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "lanzhou"
  },
  {
    "id": "lanzhou_h2",
    "tier": "comfort",
    "name": "亚朵酒店（兰州张掖路步行街）",
    "area": "张掖路/南关十字",
    "price": "约300-420元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "lanzhou"
  },
  {
    "id": "lanzhou_h3",
    "tier": "upscale",
    "name": "兰州飞天大酒店",
    "area": "城关区天水南路",
    "price": "约450-650元/晚",
    "note": "本地老牌高端酒店，近兰州站",
    "tags": [
      "商务"
    ],
    "cityId": "lanzhou"
  },
  {
    "id": "lanzhou_h4",
    "tier": "luxury",
    "name": "兰州万达文华酒店",
    "area": "城关区天水北路",
    "price": "约700-1200元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "lanzhou"
  },
  {
    "id": "jiayuguan_h1",
    "tier": "economy",
    "name": "汉庭酒店（嘉峪关新华路）",
    "area": "新华路/雄关广场",
    "price": "约130-200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "jiayuguan"
  },
  {
    "id": "jiayuguan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（嘉峪关雄关广场）",
    "area": "雄关广场商圈",
    "price": "约250-360元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "jiayuguan"
  },
  {
    "id": "jiayuguan_h3",
    "tier": "upscale",
    "name": "嘉峪关宾馆",
    "area": "新华南路",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店，近市中心",
    "tags": [
      "商务"
    ],
    "cityId": "jiayuguan"
  },
  {
    "id": "jiayuguan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（嘉峪关市中心）",
    "area": "雄关广场/新华路",
    "price": "约600-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jiayuguan"
  },
  {
    "id": "jinchang_h1",
    "tier": "economy",
    "name": "汉庭酒店（金昌市中心）",
    "area": "金川区市中心",
    "price": "约120-190元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "jinchang"
  },
  {
    "id": "jinchang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（金昌金川区）",
    "area": "金川区商圈",
    "price": "约230-340元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "jinchang"
  },
  {
    "id": "jinchang_h3",
    "tier": "upscale",
    "name": "金昌宾馆",
    "area": "金川区新华路",
    "price": "约350-500元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "jinchang"
  },
  {
    "id": "jinchang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（金昌市中心）",
    "area": "金川区市中心",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jinchang"
  },
  {
    "id": "baiyin_h1",
    "tier": "economy",
    "name": "汉庭酒店（白银市中心）",
    "area": "白银区市中心",
    "price": "约120-190元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "baiyin"
  },
  {
    "id": "baiyin_h2",
    "tier": "comfort",
    "name": "维也纳酒店（白银区）",
    "area": "白银区商圈",
    "price": "约230-340元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "baiyin"
  },
  {
    "id": "baiyin_h3",
    "tier": "upscale",
    "name": "白银饭店",
    "area": "白银区人民路",
    "price": "约350-500元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "baiyin"
  },
  {
    "id": "baiyin_h4",
    "tier": "luxury",
    "name": "当地高端酒店（白银市中心）",
    "area": "白银区市中心",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "baiyin"
  },
  {
    "id": "tianshui_h1",
    "tier": "economy",
    "name": "汉庭酒店（天水秦州区）",
    "area": "秦州区市中心",
    "price": "约130-200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "tianshui"
  },
  {
    "id": "tianshui_h2",
    "tier": "comfort",
    "name": "亚朵酒店（天水秦州古城）",
    "area": "秦州区古城商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "tianshui"
  },
  {
    "id": "tianshui_h3",
    "tier": "upscale",
    "name": "天水阳光饭店",
    "area": "秦州区民主西路",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "tianshui"
  },
  {
    "id": "tianshui_h4",
    "tier": "luxury",
    "name": "当地高端酒店（天水市中心）",
    "area": "秦州区市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tianshui"
  },
  {
    "id": "wuwei_h1",
    "tier": "economy",
    "name": "汉庭酒店（武威凉州区）",
    "area": "凉州区市中心",
    "price": "约120-190元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "wuwei"
  },
  {
    "id": "wuwei_h2",
    "tier": "comfort",
    "name": "维也纳酒店（武威凉州）",
    "area": "凉州区商圈",
    "price": "约230-340元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "wuwei"
  },
  {
    "id": "wuwei_h3",
    "tier": "upscale",
    "name": "武威宾馆",
    "area": "凉州区东大街",
    "price": "约350-500元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "wuwei"
  },
  {
    "id": "wuwei_h4",
    "tier": "luxury",
    "name": "当地高端酒店（武威市中心）",
    "area": "凉州区市中心",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "wuwei"
  },
  {
    "id": "zhangye_h1",
    "tier": "economy",
    "name": "汉庭酒店（张掖甘州区）",
    "area": "甘州区市中心",
    "price": "约130-200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "zhangye"
  },
  {
    "id": "zhangye_h2",
    "tier": "comfort",
    "name": "亚朵酒店（张掖甘州古城）",
    "area": "甘州区古城商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "zhangye"
  },
  {
    "id": "zhangye_h3",
    "tier": "upscale",
    "name": "张掖宾馆",
    "area": "甘州区县府街",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "zhangye"
  },
  {
    "id": "zhangye_h4",
    "tier": "luxury",
    "name": "当地高端酒店（张掖市中心）",
    "area": "甘州区市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "zhangye"
  },
  {
    "id": "pingliang_h1",
    "tier": "economy",
    "name": "汉庭酒店（平凉崆峒区）",
    "area": "崆峒区市中心",
    "price": "约120-190元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "pingliang"
  },
  {
    "id": "pingliang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（平凉崆峒区）",
    "area": "崆峒区商圈",
    "price": "约230-340元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "pingliang"
  },
  {
    "id": "pingliang_h3",
    "tier": "upscale",
    "name": "平凉宾馆",
    "area": "崆峒区西大街",
    "price": "约350-500元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "pingliang"
  },
  {
    "id": "pingliang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（平凉市中心）",
    "area": "崆峒区市中心",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "pingliang"
  },
  {
    "id": "jiuquan_h1",
    "tier": "economy",
    "name": "汉庭酒店（敦煌沙州夜市）",
    "area": "敦煌市沙州夜市商圈",
    "price": "约150-250元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "jiuquan"
  },
  {
    "id": "jiuquan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（敦煌市中心）",
    "area": "敦煌市阳关东路",
    "price": "约280-420元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "jiuquan"
  },
  {
    "id": "jiuquan_h3",
    "tier": "upscale",
    "name": "敦煌山庄",
    "area": "敦煌市鸣山路",
    "price": "约500-800元/晚",
    "note": "本地高端度假酒店，近鸣沙山，庄园式建筑",
    "tags": [
      "度假"
    ],
    "cityId": "jiuquan"
  },
  {
    "id": "jiuquan_h4",
    "tier": "luxury",
    "name": "敦煌国际大酒店",
    "area": "敦煌市阳关中路",
    "price": "约700-1200元/晚",
    "note": "本地高端酒店，设施完善",
    "tags": [
      "高端"
    ],
    "cityId": "jiuquan"
  },
  {
    "id": "qingyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（庆阳西峰区）",
    "area": "西峰区市中心",
    "price": "约120-190元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "qingyang"
  },
  {
    "id": "qingyang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（庆阳西峰）",
    "area": "西峰区商圈",
    "price": "约230-340元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "qingyang"
  },
  {
    "id": "qingyang_h3",
    "tier": "upscale",
    "name": "庆阳宾馆",
    "area": "西峰区南大街",
    "price": "约350-500元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "qingyang"
  },
  {
    "id": "qingyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（庆阳市中心）",
    "area": "西峰区市中心",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "qingyang"
  },
  {
    "id": "dingxi_h1",
    "tier": "economy",
    "name": "汉庭酒店（定西安定区）",
    "area": "安定区市中心",
    "price": "约120-190元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "dingxi"
  },
  {
    "id": "dingxi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（定西安定）",
    "area": "安定区商圈",
    "price": "约230-340元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "dingxi"
  },
  {
    "id": "dingxi_h3",
    "tier": "upscale",
    "name": "定西宾馆",
    "area": "安定区中华路",
    "price": "约350-500元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "dingxi"
  },
  {
    "id": "dingxi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（定西市中心）",
    "area": "安定区市中心",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "dingxi"
  },
  {
    "id": "longnan_h1",
    "tier": "economy",
    "name": "汉庭酒店（陇南武都区）",
    "area": "武都区市中心",
    "price": "约120-190元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "longnan"
  },
  {
    "id": "longnan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（陇南武都）",
    "area": "武都区商圈",
    "price": "约230-340元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "longnan"
  },
  {
    "id": "longnan_h3",
    "tier": "upscale",
    "name": "陇南宾馆",
    "area": "武都区人民路",
    "price": "约350-500元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "longnan"
  },
  {
    "id": "longnan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（陇南市中心）",
    "area": "武都区市中心",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "longnan"
  },
  {
    "id": "linxia_h1",
    "tier": "economy",
    "name": "汉庭酒店（临夏市中心）",
    "area": "临夏市市中心",
    "price": "约120-190元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "linxia"
  },
  {
    "id": "linxia_h2",
    "tier": "comfort",
    "name": "维也纳酒店（临夏八坊）",
    "area": "临夏市八坊商圈",
    "price": "约230-340元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "linxia"
  },
  {
    "id": "linxia_h3",
    "tier": "upscale",
    "name": "临夏宾馆",
    "area": "临夏市红园路",
    "price": "约350-500元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "linxia"
  },
  {
    "id": "linxia_h4",
    "tier": "luxury",
    "name": "当地高端酒店（临夏市中心）",
    "area": "临夏市市中心",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "linxia"
  },
  {
    "id": "gannan_h1",
    "tier": "economy",
    "name": "经济连锁酒店（夏河县城）",
    "area": "夏河县拉卜楞镇",
    "price": "约130-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "gannan"
  },
  {
    "id": "gannan_h2",
    "tier": "comfort",
    "name": "当地舒适酒店（拉卜楞寺周边）",
    "area": "夏河县拉卜楞寺周边",
    "price": "约260-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "舒适"
    ],
    "cityId": "gannan"
  },
  {
    "id": "gannan_h3",
    "tier": "upscale",
    "name": "当地高端酒店（夏河县城）",
    "area": "夏河县拉卜楞镇",
    "price": "约450-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "gannan"
  },
  {
    "id": "xining_h1",
    "tier": "economy",
    "name": "汉庭酒店（西宁莫家街）",
    "area": "城中区莫家街商圈",
    "price": "约150-230元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "xining"
  },
  {
    "id": "xining_h2",
    "tier": "comfort",
    "name": "亚朵酒店（西宁中心广场）",
    "area": "城中区中心广场",
    "price": "约300-420元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "xining"
  },
  {
    "id": "xining_h3",
    "tier": "upscale",
    "name": "西宁万达嘉华酒店",
    "area": "城西区五四西路",
    "price": "约500-750元/晚",
    "note": "国际高端商务酒店，设施完善",
    "tags": [
      "商务"
    ],
    "cityId": "xining"
  },
  {
    "id": "xining_h4",
    "tier": "luxury",
    "name": "西宁索菲特大酒店",
    "area": "城西区胜利路",
    "price": "约700-1200元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "xining"
  },
  {
    "id": "haidong_h1",
    "tier": "economy",
    "name": "汉庭酒店（海东乐都区）",
    "area": "乐都区市中心",
    "price": "约120-190元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "haidong"
  },
  {
    "id": "haidong_h2",
    "tier": "comfort",
    "name": "维也纳酒店（海东平安区）",
    "area": "平安区商圈",
    "price": "约230-340元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "haidong"
  },
  {
    "id": "haidong_h3",
    "tier": "upscale",
    "name": "海东宾馆",
    "area": "平安区平安大道",
    "price": "约350-500元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "haidong"
  },
  {
    "id": "haidong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（海东市中心）",
    "area": "平安区/乐都区",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "haidong"
  },
  {
    "id": "haibei_h1",
    "tier": "economy",
    "name": "经济连锁酒店（海晏西海镇）",
    "area": "海晏县西海镇",
    "price": "约130-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "haibei"
  },
  {
    "id": "haibei_h2",
    "tier": "comfort",
    "name": "当地舒适酒店（原子城周边）",
    "area": "海晏县西海镇",
    "price": "约260-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "舒适"
    ],
    "cityId": "haibei"
  },
  {
    "id": "haibei_h3",
    "tier": "upscale",
    "name": "当地高端酒店（海晏西海镇）",
    "area": "海晏县西海镇",
    "price": "约450-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "haibei"
  },
  {
    "id": "huangnan_h1",
    "tier": "economy",
    "name": "经济连锁酒店（同仁隆务镇）",
    "area": "同仁市隆务镇",
    "price": "约130-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "huangnan"
  },
  {
    "id": "huangnan_h2",
    "tier": "comfort",
    "name": "当地舒适酒店（同仁市中心）",
    "area": "同仁市隆务镇",
    "price": "约260-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "舒适"
    ],
    "cityId": "huangnan"
  },
  {
    "id": "huangnan_h3",
    "tier": "upscale",
    "name": "当地高端酒店（同仁隆务镇）",
    "area": "同仁市隆务镇",
    "price": "约450-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "huangnan"
  },
  {
    "id": "hainanzhou_h1",
    "tier": "economy",
    "name": "经济连锁酒店（共和县）",
    "area": "共和县市中心",
    "price": "约130-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "hainanzhou"
  },
  {
    "id": "hainanzhou_h2",
    "tier": "comfort",
    "name": "当地舒适酒店（共和县）",
    "area": "共和县市中心",
    "price": "约260-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "舒适"
    ],
    "cityId": "hainanzhou"
  },
  {
    "id": "hainanzhou_h3",
    "tier": "upscale",
    "name": "当地高端酒店（共和县）",
    "area": "共和县市中心",
    "price": "约450-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "hainanzhou"
  },
  {
    "id": "guoluo_h1",
    "tier": "economy",
    "name": "经济宾馆（玛沁大武镇）",
    "area": "玛沁县大武镇",
    "price": "约130-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "经济"
    ],
    "cityId": "guoluo"
  },
  {
    "id": "guoluo_h2",
    "tier": "comfort",
    "name": "当地舒适酒店（玛沁大武镇）",
    "area": "玛沁县大武镇",
    "price": "约260-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "舒适"
    ],
    "cityId": "guoluo"
  },
  {
    "id": "yushu_h1",
    "tier": "economy",
    "name": "经济宾馆（玉树结古镇）",
    "area": "玉树市结古镇",
    "price": "约130-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "经济"
    ],
    "cityId": "yushu"
  },
  {
    "id": "yushu_h2",
    "tier": "comfort",
    "name": "当地舒适酒店（玉树结古镇）",
    "area": "玉树市结古镇",
    "price": "约260-420元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "舒适"
    ],
    "cityId": "yushu"
  },
  {
    "id": "haixi_h1",
    "tier": "economy",
    "name": "汉庭酒店（格尔木市中心）",
    "area": "格尔木市市中心",
    "price": "约130-210元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "haixi"
  },
  {
    "id": "haixi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（格尔木）",
    "area": "格尔木市商圈",
    "price": "约250-360元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "haixi"
  },
  {
    "id": "haixi_h3",
    "tier": "upscale",
    "name": "格尔木宾馆",
    "area": "格尔木市昆仑路",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "haixi"
  },
  {
    "id": "haixi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（格尔木市中心）",
    "area": "格尔木市市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "haixi"
  },
  {
    "id": "urumqi_h1",
    "tier": "economy",
    "name": "汉庭酒店（乌鲁木齐大巴扎）",
    "area": "天山区解放南路",
    "price": "约160-250元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "urumqi"
  },
  {
    "id": "urumqi_h2",
    "tier": "comfort",
    "name": "亚朵酒店（乌鲁木齐红山）",
    "area": "沙依巴克区红山商圈",
    "price": "约320-450元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "urumqi"
  },
  {
    "id": "urumqi_h3",
    "tier": "upscale",
    "name": "乌鲁木齐希尔顿酒店",
    "area": "水磨沟区红光山路",
    "price": "约550-800元/晚",
    "note": "国际高端商务酒店，设施完善",
    "tags": [
      "商务"
    ],
    "cityId": "urumqi"
  },
  {
    "id": "urumqi_h4",
    "tier": "luxury",
    "name": "乌鲁木齐万达文华酒店",
    "area": "沙依巴克区玄武湖路",
    "price": "约750-1300元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "urumqi"
  },
  {
    "id": "kelamayi_h1",
    "tier": "economy",
    "name": "汉庭酒店（克拉玛依市中心）",
    "area": "克拉玛依区友谊路",
    "price": "约140-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "kelamayi"
  },
  {
    "id": "kelamayi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（克拉玛依）",
    "area": "克拉玛依区商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "kelamayi"
  },
  {
    "id": "kelamayi_h3",
    "tier": "upscale",
    "name": "克拉玛依宾馆",
    "area": "克拉玛依区友谊路",
    "price": "约400-600元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "kelamayi"
  },
  {
    "id": "kelamayi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（克拉玛依市中心）",
    "area": "克拉玛依区市中心",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "kelamayi"
  },
  {
    "id": "tulufan_h1",
    "tier": "economy",
    "name": "汉庭酒店（吐鲁番市中心）",
    "area": "高昌区市中心",
    "price": "约140-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "tulufan"
  },
  {
    "id": "tulufan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（吐鲁番）",
    "area": "高昌区商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "tulufan"
  },
  {
    "id": "tulufan_h3",
    "tier": "upscale",
    "name": "吐鲁番宾馆",
    "area": "高昌区青年路",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "tulufan"
  },
  {
    "id": "tulufan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（吐鲁番市中心）",
    "area": "高昌区市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tulufan"
  },
  {
    "id": "hami_h1",
    "tier": "economy",
    "name": "汉庭酒店（哈密伊州区）",
    "area": "伊州区市中心",
    "price": "约140-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "hami"
  },
  {
    "id": "hami_h2",
    "tier": "comfort",
    "name": "维也纳酒店（哈密）",
    "area": "伊州区商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "hami"
  },
  {
    "id": "hami_h3",
    "tier": "upscale",
    "name": "哈密宾馆",
    "area": "伊州区建国路",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "hami"
  },
  {
    "id": "hami_h4",
    "tier": "luxury",
    "name": "当地高端酒店（哈密市中心）",
    "area": "伊州区市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "hami"
  },
  {
    "id": "akesu_h1",
    "tier": "economy",
    "name": "汉庭酒店（阿克苏市中心）",
    "area": "阿克苏市市中心",
    "price": "约140-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "akesu"
  },
  {
    "id": "akesu_h2",
    "tier": "comfort",
    "name": "维也纳酒店（阿克苏）",
    "area": "阿克苏市商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "akesu"
  },
  {
    "id": "akesu_h3",
    "tier": "upscale",
    "name": "阿克苏宾馆",
    "area": "阿克苏市东大街",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "akesu"
  },
  {
    "id": "akesu_h4",
    "tier": "luxury",
    "name": "当地高端酒店（阿克苏市中心）",
    "area": "阿克苏市市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "akesu"
  },
  {
    "id": "kashi_h1",
    "tier": "economy",
    "name": "汉庭酒店（喀什古城）",
    "area": "喀什市古城周边",
    "price": "约150-240元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "kashi"
  },
  {
    "id": "kashi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（喀什市中心）",
    "area": "喀什市人民广场商圈",
    "price": "约280-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "kashi"
  },
  {
    "id": "kashi_h3",
    "tier": "upscale",
    "name": "喀什其尼瓦克宾馆",
    "area": "喀什市色满路",
    "price": "约450-700元/晚",
    "note": "本地老牌高端酒店，历史悠久",
    "tags": [
      "商务"
    ],
    "cityId": "kashi"
  },
  {
    "id": "kashi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（喀什市中心）",
    "area": "喀什市市中心",
    "price": "约650-1100元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "kashi"
  },
  {
    "id": "hetian_h1",
    "tier": "economy",
    "name": "经济连锁酒店（和田市中心）",
    "area": "和田市市中心",
    "price": "约140-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "hetian"
  },
  {
    "id": "hetian_h2",
    "tier": "comfort",
    "name": "当地舒适酒店（和田市中心）",
    "area": "和田市市中心",
    "price": "约260-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "舒适"
    ],
    "cityId": "hetian"
  },
  {
    "id": "hetian_h3",
    "tier": "upscale",
    "name": "当地高端酒店（和田市中心）",
    "area": "和田市市中心",
    "price": "约450-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "hetian"
  },
  {
    "id": "tacheng_h1",
    "tier": "economy",
    "name": "汉庭酒店（塔城市中心）",
    "area": "塔城市市中心",
    "price": "约140-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "tacheng"
  },
  {
    "id": "tacheng_h2",
    "tier": "comfort",
    "name": "维也纳酒店（塔城）",
    "area": "塔城市商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "tacheng"
  },
  {
    "id": "tacheng_h3",
    "tier": "upscale",
    "name": "塔城宾馆",
    "area": "塔城市友谊路",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "tacheng"
  },
  {
    "id": "tacheng_h4",
    "tier": "luxury",
    "name": "当地高端酒店（塔城市中心）",
    "area": "塔城市市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tacheng"
  },
  {
    "id": "aletai_h1",
    "tier": "economy",
    "name": "汉庭酒店（阿勒泰市中心）",
    "area": "阿勒泰市市中心",
    "price": "约150-240元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "aletai"
  },
  {
    "id": "aletai_h2",
    "tier": "comfort",
    "name": "维也纳酒店（阿勒泰）",
    "area": "阿勒泰市商圈",
    "price": "约280-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "aletai"
  },
  {
    "id": "aletai_h3",
    "tier": "upscale",
    "name": "阿勒泰宾馆",
    "area": "阿勒泰市团结路",
    "price": "约400-600元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "aletai"
  },
  {
    "id": "aletai_h4",
    "tier": "luxury",
    "name": "当地高端酒店（阿勒泰市中心）",
    "area": "阿勒泰市市中心",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "aletai"
  },
  {
    "id": "changji_h1",
    "tier": "economy",
    "name": "汉庭酒店（昌吉市中心）",
    "area": "昌吉市市中心",
    "price": "约140-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "changji"
  },
  {
    "id": "changji_h2",
    "tier": "comfort",
    "name": "维也纳酒店（昌吉）",
    "area": "昌吉市商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "changji"
  },
  {
    "id": "changji_h3",
    "tier": "upscale",
    "name": "昌吉宾馆",
    "area": "昌吉市延安北路",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "changji"
  },
  {
    "id": "changji_h4",
    "tier": "luxury",
    "name": "当地高端酒店（昌吉市中心）",
    "area": "昌吉市市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "changji"
  },
  {
    "id": "boertala_h1",
    "tier": "economy",
    "name": "汉庭酒店（博乐市中心）",
    "area": "博乐市市中心",
    "price": "约140-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "boertala"
  },
  {
    "id": "boertala_h2",
    "tier": "comfort",
    "name": "维也纳酒店（博乐）",
    "area": "博乐市商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "boertala"
  },
  {
    "id": "boertala_h3",
    "tier": "upscale",
    "name": "博乐宾馆",
    "area": "博乐市青得里大街",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "boertala"
  },
  {
    "id": "boertala_h4",
    "tier": "luxury",
    "name": "当地高端酒店（博乐市中心）",
    "area": "博乐市市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "boertala"
  },
  {
    "id": "bayinguoleng_h1",
    "tier": "economy",
    "name": "汉庭酒店（库尔勒市中心）",
    "area": "库尔勒市市中心",
    "price": "约140-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "bayinguoleng"
  },
  {
    "id": "bayinguoleng_h2",
    "tier": "comfort",
    "name": "维也纳酒店（库尔勒）",
    "area": "库尔勒市商圈",
    "price": "约260-380元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "bayinguoleng"
  },
  {
    "id": "bayinguoleng_h3",
    "tier": "upscale",
    "name": "库尔勒宾馆",
    "area": "库尔勒市人民东路",
    "price": "约380-550元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "bayinguoleng"
  },
  {
    "id": "bayinguoleng_h4",
    "tier": "luxury",
    "name": "当地高端酒店（库尔勒市中心）",
    "area": "库尔勒市市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "bayinguoleng"
  },
  {
    "id": "kezilesu_h1",
    "tier": "economy",
    "name": "经济宾馆（阿图什市中心）",
    "area": "阿图什市市中心",
    "price": "约130-220元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "经济"
    ],
    "cityId": "kezilesu"
  },
  {
    "id": "kezilesu_h2",
    "tier": "comfort",
    "name": "当地舒适酒店（阿图什市中心）",
    "area": "阿图什市市中心",
    "price": "约260-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "舒适"
    ],
    "cityId": "kezilesu"
  },
  {
    "id": "yili_h1",
    "tier": "economy",
    "name": "汉庭酒店（伊宁市中心）",
    "area": "伊宁市市中心",
    "price": "约150-240元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "yili"
  },
  {
    "id": "yili_h2",
    "tier": "comfort",
    "name": "维也纳酒店（伊宁）",
    "area": "伊宁市商圈",
    "price": "约280-400元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "yili"
  },
  {
    "id": "yili_h3",
    "tier": "upscale",
    "name": "伊宁宾馆",
    "area": "伊宁市斯大林街",
    "price": "约400-600元/晚",
    "note": "本地老牌高端酒店",
    "tags": [
      "商务"
    ],
    "cityId": "yili"
  },
  {
    "id": "yili_h4",
    "tier": "luxury",
    "name": "当地高端酒店（伊宁市中心）",
    "area": "伊宁市市中心",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yili"
  },
  {
    "id": "shenyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（沈阳中街商圈）",
    "area": "中街/故宫",
    "price": "约150-240元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "shenyang"
  },
  {
    "id": "shenyang_h2",
    "tier": "comfort",
    "name": "亚朵酒店（沈阳中街）",
    "area": "中街商圈",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "shenyang"
  },
  {
    "id": "shenyang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（沈阳）",
    "area": "浑南/奥体商圈",
    "price": "约450-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "shenyang"
  },
  {
    "id": "shenyang_h4",
    "tier": "luxury",
    "name": "沈阳香格里拉大酒店",
    "area": "青年大街商圈",
    "price": "约700-1200元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "shenyang"
  },
  {
    "id": "dalian_h1",
    "tier": "economy",
    "name": "汉庭酒店（大连西安路商圈）",
    "area": "西安路",
    "price": "约160-260元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "dalian"
  },
  {
    "id": "dalian_h2",
    "tier": "comfort",
    "name": "亚朵酒店（大连东港）",
    "area": "东港商务区",
    "price": "约320-480元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "dalian"
  },
  {
    "id": "dalian_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（大连）",
    "area": "中山区商圈",
    "price": "约450-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "dalian"
  },
  {
    "id": "dalian_h4",
    "tier": "luxury",
    "name": "大连香格里拉大酒店",
    "area": "人民路商圈",
    "price": "约750-1300元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "dalian"
  },
  {
    "id": "anshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（鞍山站前商圈）",
    "area": "站前",
    "price": "约130-210元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "anshan"
  },
  {
    "id": "anshan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（鞍山市中心）",
    "area": "站前商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "anshan"
  },
  {
    "id": "anshan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（鞍山）",
    "area": "铁东区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "anshan"
  },
  {
    "id": "anshan_h4",
    "tier": "luxury",
    "name": "鞍山国际酒店（市中心）",
    "area": "站前/胜利广场",
    "price": "约500-800元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "anshan"
  },
  {
    "id": "fushun_h1",
    "tier": "economy",
    "name": "汉庭酒店（抚顺中央大街）",
    "area": "新抚/中央大街",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "fushun"
  },
  {
    "id": "fushun_h2",
    "tier": "comfort",
    "name": "维也纳酒店（抚顺市中心）",
    "area": "新抚商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "fushun"
  },
  {
    "id": "fushun_h3",
    "tier": "upscale",
    "name": "抚顺友谊宾馆（市中心）",
    "area": "新抚区",
    "price": "约350-550元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "fushun"
  },
  {
    "id": "fushun_h4",
    "tier": "luxury",
    "name": "当地高端酒店（抚顺市中心）",
    "area": "新抚区",
    "price": "约450-700元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "fushun"
  },
  {
    "id": "benxi_h1",
    "tier": "economy",
    "name": "汉庭酒店（本溪火车站）",
    "area": "平山/站前",
    "price": "约120-200元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "benxi"
  },
  {
    "id": "benxi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（本溪市中心）",
    "area": "平山商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "benxi"
  },
  {
    "id": "benxi_h3",
    "tier": "upscale",
    "name": "本溪富虹国际酒店（市中心）",
    "area": "平山区",
    "price": "约350-550元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "benxi"
  },
  {
    "id": "benxi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（本溪市中心）",
    "area": "平山区",
    "price": "约450-700元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "benxi"
  },
  {
    "id": "dandong_h1",
    "tier": "economy",
    "name": "汉庭酒店（丹东鸭绿江断桥）",
    "area": "振兴区江畔",
    "price": "约140-230元/晚",
    "note": "经济连锁，近江畔景点，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "dandong"
  },
  {
    "id": "dandong_h2",
    "tier": "comfort",
    "name": "亚朵酒店（丹东鸭绿江）",
    "area": "振兴区江畔",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "dandong"
  },
  {
    "id": "dandong_h3",
    "tier": "upscale",
    "name": "丹东万达嘉华酒店",
    "area": "振兴区万达广场",
    "price": "约450-650元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "dandong"
  },
  {
    "id": "dandong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（丹东江畔）",
    "area": "振兴区鸭绿江畔",
    "price": "约550-900元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "江景"
    ],
    "cityId": "dandong"
  },
  {
    "id": "jinzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（锦州中央大街）",
    "area": "凌河/中央大街",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jinzhou"
  },
  {
    "id": "jinzhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（锦州市中心）",
    "area": "凌河商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jinzhou"
  },
  {
    "id": "jinzhou_h3",
    "tier": "upscale",
    "name": "锦州万达嘉华酒店",
    "area": "太和区万达广场",
    "price": "约400-600元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "jinzhou"
  },
  {
    "id": "jinzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（锦州市中心）",
    "area": "凌河区",
    "price": "约500-800元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jinzhou"
  },
  {
    "id": "yingkou_h1",
    "tier": "economy",
    "name": "汉庭酒店（营口辽河老街）",
    "area": "西市区",
    "price": "约130-210元/晚",
    "note": "经济连锁，近老街，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yingkou"
  },
  {
    "id": "yingkou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（营口鲅鱼圈）",
    "area": "鲅鱼圈区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yingkou"
  },
  {
    "id": "yingkou_h3",
    "tier": "upscale",
    "name": "营口万达嘉华酒店",
    "area": "站前区万达广场",
    "price": "约400-600元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "yingkou"
  },
  {
    "id": "yingkou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（营口鲅鱼圈海滨）",
    "area": "鲅鱼圈区",
    "price": "约500-850元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "海滨"
    ],
    "cityId": "yingkou"
  },
  {
    "id": "fuxin_h1",
    "tier": "economy",
    "name": "汉庭酒店（阜新解放广场）",
    "area": "海州区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "fuxin"
  },
  {
    "id": "fuxin_h2",
    "tier": "comfort",
    "name": "维也纳酒店（阜新市中心）",
    "area": "海州商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "fuxin"
  },
  {
    "id": "fuxin_h3",
    "tier": "upscale",
    "name": "阜新迎宾馆（市中心）",
    "area": "海州区",
    "price": "约320-500元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "fuxin"
  },
  {
    "id": "fuxin_h4",
    "tier": "luxury",
    "name": "当地高端酒店（阜新市中心）",
    "area": "海州区",
    "price": "约420-650元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "fuxin"
  },
  {
    "id": "liaoyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（辽阳白塔商圈）",
    "area": "白塔区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "liaoyang"
  },
  {
    "id": "liaoyang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（辽阳市中心）",
    "area": "白塔商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "liaoyang"
  },
  {
    "id": "liaoyang_h3",
    "tier": "upscale",
    "name": "辽阳宾馆（市中心）",
    "area": "白塔区",
    "price": "约320-500元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "liaoyang"
  },
  {
    "id": "liaoyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（辽阳市中心）",
    "area": "白塔区",
    "price": "约420-650元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "liaoyang"
  },
  {
    "id": "panjin_h1",
    "tier": "economy",
    "name": "汉庭酒店（盘锦兴隆台）",
    "area": "兴隆台区",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "panjin"
  },
  {
    "id": "panjin_h2",
    "tier": "comfort",
    "name": "维也纳酒店（盘锦市中心）",
    "area": "兴隆台商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "panjin"
  },
  {
    "id": "panjin_h3",
    "tier": "upscale",
    "name": "盘锦万达嘉华酒店",
    "area": "兴隆台区万达广场",
    "price": "约400-600元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "panjin"
  },
  {
    "id": "panjin_h4",
    "tier": "luxury",
    "name": "当地高端酒店（盘锦市中心）",
    "area": "兴隆台区",
    "price": "约500-800元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "panjin"
  },
  {
    "id": "tieling_h1",
    "tier": "economy",
    "name": "汉庭酒店（铁岭银州商圈）",
    "area": "银州区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "tieling"
  },
  {
    "id": "tieling_h2",
    "tier": "comfort",
    "name": "维也纳酒店（铁岭市中心）",
    "area": "银州商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "tieling"
  },
  {
    "id": "tieling_h3",
    "tier": "upscale",
    "name": "铁岭天兴酒店（市中心）",
    "area": "银州区",
    "price": "约320-500元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tieling"
  },
  {
    "id": "tieling_h4",
    "tier": "luxury",
    "name": "当地高端酒店（铁岭市中心）",
    "area": "银州区",
    "price": "约420-650元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tieling"
  },
  {
    "id": "chaoyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（朝阳双塔商圈）",
    "area": "双塔区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "chaoyang"
  },
  {
    "id": "chaoyang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（朝阳市中心）",
    "area": "双塔商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "chaoyang"
  },
  {
    "id": "chaoyang_h3",
    "tier": "upscale",
    "name": "朝阳燕都国际酒店（市中心）",
    "area": "双塔区",
    "price": "约320-500元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "chaoyang"
  },
  {
    "id": "chaoyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（朝阳市中心）",
    "area": "双塔区",
    "price": "约420-650元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "chaoyang"
  },
  {
    "id": "huludao_h1",
    "tier": "economy",
    "name": "汉庭酒店（葫芦岛龙湾海滨）",
    "area": "龙港区",
    "price": "约130-220元/晚",
    "note": "经济连锁，近海滨，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "huludao"
  },
  {
    "id": "huludao_h2",
    "tier": "comfort",
    "name": "维也纳酒店（葫芦岛市中心）",
    "area": "龙港商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "huludao"
  },
  {
    "id": "huludao_h3",
    "tier": "upscale",
    "name": "葫芦岛华泰国际酒店（市中心）",
    "area": "龙港区",
    "price": "约380-580元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "huludao"
  },
  {
    "id": "huludao_h4",
    "tier": "luxury",
    "name": "当地高端酒店（葫芦岛海滨）",
    "area": "龙港区龙湾海滨",
    "price": "约500-850元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "海滨"
    ],
    "cityId": "huludao"
  },
  {
    "id": "changchun_h1",
    "tier": "economy",
    "name": "汉庭酒店（长春人民广场）",
    "area": "人民广场/重庆路",
    "price": "约150-240元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "changchun"
  },
  {
    "id": "changchun_h2",
    "tier": "comfort",
    "name": "亚朵酒店（长春红旗街）",
    "area": "红旗街商圈",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "changchun"
  },
  {
    "id": "changchun_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（长春）",
    "area": "南关区商圈",
    "price": "约420-620元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "changchun"
  },
  {
    "id": "changchun_h4",
    "tier": "luxury",
    "name": "长春香格里拉大酒店",
    "area": "西安大路商圈",
    "price": "约650-1100元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "changchun"
  },
  {
    "id": "jilin_h1",
    "tier": "economy",
    "name": "汉庭酒店（吉林松江中路）",
    "area": "船营区",
    "price": "约140-220元/晚",
    "note": "经济连锁，近江畔，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jilin"
  },
  {
    "id": "jilin_h2",
    "tier": "comfort",
    "name": "亚朵酒店（吉林松花江畔）",
    "area": "船营区松江中路",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jilin"
  },
  {
    "id": "jilin_h3",
    "tier": "upscale",
    "name": "吉林世贸万锦大酒店",
    "area": "昌邑区",
    "price": "约420-620元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jilin"
  },
  {
    "id": "jilin_h4",
    "tier": "luxury",
    "name": "当地高端酒店（吉林松花江畔）",
    "area": "船营区松江中路",
    "price": "约550-900元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "江景"
    ],
    "cityId": "jilin"
  },
  {
    "id": "siping_h1",
    "tier": "economy",
    "name": "汉庭酒店（四平英雄广场）",
    "area": "铁西区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "siping"
  },
  {
    "id": "siping_h2",
    "tier": "comfort",
    "name": "维也纳酒店（四平市中心）",
    "area": "铁西商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "siping"
  },
  {
    "id": "siping_h3",
    "tier": "upscale",
    "name": "四平宾馆（市中心）",
    "area": "铁西区",
    "price": "约320-500元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "siping"
  },
  {
    "id": "siping_h4",
    "tier": "luxury",
    "name": "当地高端酒店（四平市中心）",
    "area": "铁西区",
    "price": "约420-650元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "siping"
  },
  {
    "id": "liaoyuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（辽源龙山商圈）",
    "area": "龙山区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "liaoyuan"
  },
  {
    "id": "liaoyuan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（辽源市中心）",
    "area": "龙山商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "liaoyuan"
  },
  {
    "id": "liaoyuan_h3",
    "tier": "upscale",
    "name": "辽源宾馆（市中心）",
    "area": "龙山区",
    "price": "约300-480元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "liaoyuan"
  },
  {
    "id": "liaoyuan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（辽源市中心）",
    "area": "龙山区",
    "price": "约400-620元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "liaoyuan"
  },
  {
    "id": "tonghua_h1",
    "tier": "economy",
    "name": "汉庭酒店（通化东昌商圈）",
    "area": "东昌区",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "tonghua"
  },
  {
    "id": "tonghua_h2",
    "tier": "comfort",
    "name": "维也纳酒店（通化市中心）",
    "area": "东昌商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "tonghua"
  },
  {
    "id": "tonghua_h3",
    "tier": "upscale",
    "name": "通化宾馆（市中心）",
    "area": "东昌区",
    "price": "约330-520元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tonghua"
  },
  {
    "id": "tonghua_h4",
    "tier": "luxury",
    "name": "当地高端酒店（通化市中心）",
    "area": "东昌区",
    "price": "约450-700元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tonghua"
  },
  {
    "id": "baishan_h1",
    "tier": "economy",
    "name": "汉庭酒店（白山浑江商圈）",
    "area": "浑江区",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "baishan"
  },
  {
    "id": "baishan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（白山松江河）",
    "area": "抚松县松江河镇",
    "price": "约260-400元/晚",
    "note": "中端连锁，近长白山西坡集散地",
    "tags": [
      "连锁"
    ],
    "cityId": "baishan"
  },
  {
    "id": "baishan_h3",
    "tier": "upscale",
    "name": "长白山万达嘉华酒店（松江河）",
    "area": "抚松县长白山度假区",
    "price": "约500-800元/晚",
    "note": "高端度假，近长白山西坡",
    "tags": [
      "度假",
      "连锁"
    ],
    "cityId": "baishan"
  },
  {
    "id": "baishan_h4",
    "tier": "luxury",
    "name": "长白山柏悦酒店（度假区）",
    "area": "抚松县长白山国际度假区",
    "price": "约1200-2500元/晚",
    "note": "国际奢华度假，滑雪胜地",
    "tags": [
      "五星",
      "度假"
    ],
    "cityId": "baishan"
  },
  {
    "id": "songyuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（松原宁江商圈）",
    "area": "宁江区",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "songyuan"
  },
  {
    "id": "songyuan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（松原市中心）",
    "area": "宁江商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "songyuan"
  },
  {
    "id": "songyuan_h3",
    "tier": "upscale",
    "name": "松原宾馆（市中心）",
    "area": "宁江区",
    "price": "约330-520元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "songyuan"
  },
  {
    "id": "songyuan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（松原查干湖畔）",
    "area": "前郭尔罗斯查干湖",
    "price": "约450-750元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "湖畔"
    ],
    "cityId": "songyuan"
  },
  {
    "id": "baicheng_h1",
    "tier": "economy",
    "name": "汉庭酒店（白城洮北商圈）",
    "area": "洮北区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "baicheng"
  },
  {
    "id": "baicheng_h2",
    "tier": "comfort",
    "name": "维也纳酒店（白城市中心）",
    "area": "洮北商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "baicheng"
  },
  {
    "id": "baicheng_h3",
    "tier": "upscale",
    "name": "白城宾馆（市中心）",
    "area": "洮北区",
    "price": "约300-480元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "baicheng"
  },
  {
    "id": "baicheng_h4",
    "tier": "luxury",
    "name": "当地高端酒店（白城市中心）",
    "area": "洮北区",
    "price": "约400-620元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "baicheng"
  },
  {
    "id": "yanbian_h1",
    "tier": "economy",
    "name": "汉庭酒店（延吉布尔哈通河）",
    "area": "延吉市中心",
    "price": "约150-240元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yanbian"
  },
  {
    "id": "yanbian_h2",
    "tier": "comfort",
    "name": "亚朵酒店（延吉）",
    "area": "延吉市中心",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yanbian"
  },
  {
    "id": "yanbian_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（延吉）",
    "area": "延吉市商圈",
    "price": "约420-620元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "yanbian"
  },
  {
    "id": "yanbian_h4",
    "tier": "luxury",
    "name": "当地高端酒店（延吉布尔哈通河畔）",
    "area": "延吉市中心",
    "price": "约550-900元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yanbian"
  },
  {
    "id": "harbin_h1",
    "tier": "economy",
    "name": "汉庭酒店（哈尔滨中央大街）",
    "area": "道里区中央大街",
    "price": "约160-260元/晚",
    "note": "经济连锁，近中央大街，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "harbin"
  },
  {
    "id": "harbin_h2",
    "tier": "comfort",
    "name": "亚朵酒店（哈尔滨中央大街）",
    "area": "道里区中央大街",
    "price": "约320-480元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "harbin"
  },
  {
    "id": "harbin_h3",
    "tier": "upscale",
    "name": "哈尔滨万达嘉华酒店",
    "area": "哈西/南岗区",
    "price": "约450-680元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "harbin"
  },
  {
    "id": "harbin_h4",
    "tier": "luxury",
    "name": "哈尔滨香格里拉大酒店",
    "area": "道里区友谊路",
    "price": "约700-1200元/晚",
    "note": "国际五星，松花江畔地标",
    "tags": [
      "五星",
      "江景"
    ],
    "cityId": "harbin"
  },
  {
    "id": "qiqihar_h1",
    "tier": "economy",
    "name": "汉庭酒店（齐齐哈尔龙沙商圈）",
    "area": "龙沙区",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "qiqihar"
  },
  {
    "id": "qiqihar_h2",
    "tier": "comfort",
    "name": "维也纳酒店（齐齐哈尔市中心）",
    "area": "龙沙商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "qiqihar"
  },
  {
    "id": "qiqihar_h3",
    "tier": "upscale",
    "name": "齐齐哈尔万达嘉华酒店",
    "area": "建华区万达广场",
    "price": "约400-600元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "qiqihar"
  },
  {
    "id": "qiqihar_h4",
    "tier": "luxury",
    "name": "当地高端酒店（齐齐哈尔市中心）",
    "area": "龙沙区",
    "price": "约500-800元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "qiqihar"
  },
  {
    "id": "jixi_h1",
    "tier": "economy",
    "name": "汉庭酒店（鸡西鸡冠商圈）",
    "area": "鸡冠区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jixi"
  },
  {
    "id": "jixi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（鸡西市中心）",
    "area": "鸡冠商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jixi"
  },
  {
    "id": "jixi_h3",
    "tier": "upscale",
    "name": "鸡西宾馆（市中心）",
    "area": "鸡冠区",
    "price": "约300-480元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jixi"
  },
  {
    "id": "jixi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（鸡西市中心）",
    "area": "鸡冠区",
    "price": "约400-620元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jixi"
  },
  {
    "id": "hegang_h1",
    "tier": "economy",
    "name": "汉庭酒店（鹤岗向阳商圈）",
    "area": "向阳区",
    "price": "约110-180元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "hegang"
  },
  {
    "id": "hegang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（鹤岗市中心）",
    "area": "向阳商圈",
    "price": "约220-330元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "hegang"
  },
  {
    "id": "hegang_h3",
    "tier": "upscale",
    "name": "鹤岗宾馆（市中心）",
    "area": "向阳区",
    "price": "约280-450元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "hegang"
  },
  {
    "id": "shuangyashan_h1",
    "tier": "economy",
    "name": "汉庭酒店（双鸭山尖山商圈）",
    "area": "尖山区",
    "price": "约110-180元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "shuangyashan"
  },
  {
    "id": "shuangyashan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（双鸭山市中心）",
    "area": "尖山商圈",
    "price": "约220-330元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "shuangyashan"
  },
  {
    "id": "shuangyashan_h3",
    "tier": "upscale",
    "name": "双鸭山宾馆（市中心）",
    "area": "尖山区",
    "price": "约280-450元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "shuangyashan"
  },
  {
    "id": "daqing_h1",
    "tier": "economy",
    "name": "汉庭酒店（大庆萨尔图万达）",
    "area": "萨尔图区",
    "price": "约140-220元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "daqing"
  },
  {
    "id": "daqing_h2",
    "tier": "comfort",
    "name": "亚朵酒店（大庆萨尔图）",
    "area": "萨尔图区万达",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "daqing"
  },
  {
    "id": "daqing_h3",
    "tier": "upscale",
    "name": "大庆万达嘉华酒店",
    "area": "萨尔图区万达广场",
    "price": "约420-620元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "daqing"
  },
  {
    "id": "daqing_h4",
    "tier": "luxury",
    "name": "当地高端酒店（大庆市中心）",
    "area": "萨尔图区",
    "price": "约550-850元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "daqing"
  },
  {
    "id": "yichun_hlj_h1",
    "tier": "economy",
    "name": "汉庭酒店（伊春伊美商圈）",
    "area": "伊美区",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yichun_hlj"
  },
  {
    "id": "yichun_hlj_h2",
    "tier": "comfort",
    "name": "维也纳酒店（伊春市中心）",
    "area": "伊美商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yichun_hlj"
  },
  {
    "id": "yichun_hlj_h3",
    "tier": "upscale",
    "name": "伊春宾馆（市中心）",
    "area": "伊美区",
    "price": "约320-500元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yichun_hlj"
  },
  {
    "id": "yichun_hlj_h4",
    "tier": "luxury",
    "name": "当地高端酒店（伊春林都）",
    "area": "伊美区",
    "price": "约450-700元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yichun_hlj"
  },
  {
    "id": "jiamusi_h1",
    "tier": "economy",
    "name": "汉庭酒店（佳木斯向阳商圈）",
    "area": "向阳区",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jiamusi"
  },
  {
    "id": "jiamusi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（佳木斯市中心）",
    "area": "向阳商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jiamusi"
  },
  {
    "id": "jiamusi_h3",
    "tier": "upscale",
    "name": "佳木斯宾馆（市中心）",
    "area": "向阳区",
    "price": "约320-500元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jiamusi"
  },
  {
    "id": "jiamusi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（佳木斯松花江畔）",
    "area": "向阳区松花江畔",
    "price": "约450-700元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "江景"
    ],
    "cityId": "jiamusi"
  },
  {
    "id": "qitaihe_h1",
    "tier": "economy",
    "name": "汉庭酒店（七台河桃山商圈）",
    "area": "桃山区",
    "price": "约110-180元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "qitaihe"
  },
  {
    "id": "qitaihe_h2",
    "tier": "comfort",
    "name": "维也纳酒店（七台河市中心）",
    "area": "桃山商圈",
    "price": "约220-330元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "qitaihe"
  },
  {
    "id": "qitaihe_h3",
    "tier": "upscale",
    "name": "七台河宾馆（市中心）",
    "area": "桃山区",
    "price": "约280-450元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "qitaihe"
  },
  {
    "id": "mudanjiang_h1",
    "tier": "economy",
    "name": "汉庭酒店（牡丹江东安商圈）",
    "area": "东安区",
    "price": "约140-220元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "mudanjiang"
  },
  {
    "id": "mudanjiang_h2",
    "tier": "comfort",
    "name": "亚朵酒店（牡丹江）",
    "area": "东安区商圈",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "mudanjiang"
  },
  {
    "id": "mudanjiang_h3",
    "tier": "upscale",
    "name": "牡丹江万达嘉华酒店",
    "area": "东安区万达广场",
    "price": "约420-620元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "mudanjiang"
  },
  {
    "id": "mudanjiang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（牡丹江市中心）",
    "area": "东安区",
    "price": "约550-850元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "mudanjiang"
  },
  {
    "id": "heihe_h1",
    "tier": "economy",
    "name": "汉庭酒店（黑河爱辉商圈）",
    "area": "爱辉区",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "heihe"
  },
  {
    "id": "heihe_h2",
    "tier": "comfort",
    "name": "维也纳酒店（黑河市中心）",
    "area": "爱辉商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "heihe"
  },
  {
    "id": "heihe_h3",
    "tier": "upscale",
    "name": "黑河国际饭店（市中心）",
    "area": "爱辉区",
    "price": "约320-500元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "heihe"
  },
  {
    "id": "heihe_h4",
    "tier": "luxury",
    "name": "当地高端酒店（黑河黑龙江畔）",
    "area": "爱辉区黑龙江畔",
    "price": "约450-700元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "江景"
    ],
    "cityId": "heihe"
  },
  {
    "id": "suihua_h1",
    "tier": "economy",
    "name": "汉庭酒店（绥化北林商圈）",
    "area": "北林区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "suihua"
  },
  {
    "id": "suihua_h2",
    "tier": "comfort",
    "name": "维也纳酒店（绥化市中心）",
    "area": "北林商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "suihua"
  },
  {
    "id": "suihua_h3",
    "tier": "upscale",
    "name": "绥化宾馆（市中心）",
    "area": "北林区",
    "price": "约300-480元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "suihua"
  },
  {
    "id": "suihua_h4",
    "tier": "luxury",
    "name": "当地高端酒店（绥化市中心）",
    "area": "北林区",
    "price": "约400-620元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "suihua"
  },
  {
    "id": "daxinganling_h1",
    "tier": "economy",
    "name": "汉庭酒店（加格达奇商圈）",
    "area": "加格达奇区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "daxinganling"
  },
  {
    "id": "daxinganling_h2",
    "tier": "comfort",
    "name": "维也纳酒店（加格达奇）",
    "area": "加格达奇区",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "daxinganling"
  },
  {
    "id": "daxinganling_h3",
    "tier": "upscale",
    "name": "当地高端酒店（漠河北极村）",
    "area": "漠河市北极村",
    "price": "约350-600元/晚",
    "note": "当地高端酒店参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "景区"
    ],
    "cityId": "daxinganling"
  },
  {
    "id": "wuxi_h1",
    "tier": "economy",
    "name": "汉庭酒店（无锡三阳广场商圈）",
    "area": "中山路/三阳广场",
    "price": "约150-230元/晚",
    "note": "经济连锁，近地铁1/2号线，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "wuxi"
  },
  {
    "id": "wuxi_h2",
    "tier": "comfort",
    "name": "全季酒店（无锡南长街）",
    "area": "南长街/古运河",
    "price": "约280-400元/晚",
    "note": "中端连锁，品质稳定，近古运河景区",
    "tags": [
      "连锁"
    ],
    "cityId": "wuxi"
  },
  {
    "id": "wuxi_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（无锡）",
    "area": "滨湖区",
    "price": "约420-620元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "wuxi"
  },
  {
    "id": "wuxi_h4",
    "tier": "luxury",
    "name": "无锡苏宁凯悦酒店",
    "area": "梁溪区中山路",
    "price": "约700-1300元/晚",
    "note": "国际五星，城市地标，近恒隆广场",
    "tags": [
      "五星",
      "地标"
    ],
    "cityId": "wuxi"
  },
  {
    "id": "xuzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（徐州彭城广场商圈）",
    "area": "彭城广场/户部山",
    "price": "约130-210元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "xuzhou"
  },
  {
    "id": "xuzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（徐州户部山）",
    "area": "户部山/市中心",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xuzhou"
  },
  {
    "id": "xuzhou_h3",
    "tier": "upscale",
    "name": "徐州开元名都大酒店",
    "area": "泉山区",
    "price": "约400-600元/晚",
    "note": "高端商务，近云龙湖",
    "tags": [
      "商务"
    ],
    "cityId": "xuzhou"
  },
  {
    "id": "xuzhou_h4",
    "tier": "luxury",
    "name": "徐州绿地铂瑞酒店",
    "area": "云龙区",
    "price": "约600-1100元/晚",
    "note": "当地高端五星，设施较新",
    "tags": [
      "五星"
    ],
    "cityId": "xuzhou"
  },
  {
    "id": "changzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（常州南大街商圈）",
    "area": "南大街/文化宫",
    "price": "约140-220元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "changzhou"
  },
  {
    "id": "changzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（常州文化宫）",
    "area": "文化宫/市中心",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "changzhou"
  },
  {
    "id": "changzhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（常州）",
    "area": "新北区",
    "price": "约400-600元/晚",
    "note": "高端商务，近环球恐龙城",
    "tags": [
      "商务"
    ],
    "cityId": "changzhou"
  },
  {
    "id": "changzhou_h4",
    "tier": "luxury",
    "name": "常州万豪酒店",
    "area": "新北区",
    "price": "约600-1100元/晚",
    "note": "国际五星，设施较新",
    "tags": [
      "五星"
    ],
    "cityId": "changzhou"
  },
  {
    "id": "nantong_h1",
    "tier": "economy",
    "name": "汉庭酒店（南通南大街商圈）",
    "area": "南大街/环西文化广场",
    "price": "约140-220元/晚",
    "note": "经济连锁，近濠河，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "nantong"
  },
  {
    "id": "nantong_h2",
    "tier": "comfort",
    "name": "全季酒店（南通濠河）",
    "area": "濠河/市中心",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "nantong"
  },
  {
    "id": "nantong_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南通）",
    "area": "崇川区",
    "price": "约400-600元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "nantong"
  },
  {
    "id": "nantong_h4",
    "tier": "luxury",
    "name": "南通金石国际大酒店",
    "area": "崇川区",
    "price": "约600-1000元/晚",
    "note": "当地高端五星，近市中心",
    "tags": [
      "五星"
    ],
    "cityId": "nantong"
  },
  {
    "id": "lianyungang_h1",
    "tier": "economy",
    "name": "汉庭酒店（连云港民主路商圈）",
    "area": "民主路/苏宁广场",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市中心，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "lianyungang"
  },
  {
    "id": "lianyungang_h2",
    "tier": "comfort",
    "name": "全季酒店（连云港苏宁广场）",
    "area": "苏宁广场/市中心",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "lianyungang"
  },
  {
    "id": "lianyungang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（连云港）",
    "area": "海州区",
    "price": "约380-580元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "lianyungang"
  },
  {
    "id": "lianyungang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（连云港海滨）",
    "area": "连云区海滨",
    "price": "约500-900元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "lianyungang"
  },
  {
    "id": "huaian_h1",
    "tier": "economy",
    "name": "汉庭酒店（淮安淮海广场商圈）",
    "area": "淮海广场/里运河",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市中心，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "huaian"
  },
  {
    "id": "huaian_h2",
    "tier": "comfort",
    "name": "全季酒店（淮安康马路）",
    "area": "市中心/里运河",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "huaian"
  },
  {
    "id": "huaian_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（淮安）",
    "area": "清江浦区",
    "price": "约380-580元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "huaian"
  },
  {
    "id": "huaian_h4",
    "tier": "luxury",
    "name": "淮安富力万达嘉华酒店",
    "area": "清江浦区",
    "price": "约550-950元/晚",
    "note": "高端五星，近万达广场",
    "tags": [
      "五星"
    ],
    "cityId": "huaian"
  },
  {
    "id": "yancheng_h1",
    "tier": "economy",
    "name": "汉庭酒店（盐城建军路商圈）",
    "area": "建军路/市中心",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市中心，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yancheng"
  },
  {
    "id": "yancheng_h2",
    "tier": "comfort",
    "name": "全季酒店（盐城聚龙湖）",
    "area": "聚龙湖/盐都区",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yancheng"
  },
  {
    "id": "yancheng_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（盐城）",
    "area": "盐都区",
    "price": "约380-580元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "yancheng"
  },
  {
    "id": "yancheng_h4",
    "tier": "luxury",
    "name": "当地高端酒店（盐城市中心）",
    "area": "亭湖区/盐都区",
    "price": "约500-900元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yancheng"
  },
  {
    "id": "yangzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（扬州东关街商圈）",
    "area": "东关街/市中心",
    "price": "约150-230元/晚",
    "note": "经济连锁，近东关街，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yangzhou"
  },
  {
    "id": "yangzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（扬州瘦西湖）",
    "area": "瘦西湖/市中心",
    "price": "约280-400元/晚",
    "note": "中端连锁，品质稳定，近瘦西湖",
    "tags": [
      "连锁"
    ],
    "cityId": "yangzhou"
  },
  {
    "id": "yangzhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（扬州）",
    "area": "邗江区",
    "price": "约400-620元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "yangzhou"
  },
  {
    "id": "yangzhou_h4",
    "tier": "luxury",
    "name": "扬州香格里拉大酒店",
    "area": "邗江区",
    "price": "约650-1200元/晚",
    "note": "国际五星，近瘦西湖",
    "tags": [
      "五星"
    ],
    "cityId": "yangzhou"
  },
  {
    "id": "zhenjiang_h1",
    "tier": "economy",
    "name": "汉庭酒店（镇江大市口商圈）",
    "area": "大市口/市中心",
    "price": "约140-220元/晚",
    "note": "经济连锁，近市中心，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "zhenjiang"
  },
  {
    "id": "zhenjiang_h2",
    "tier": "comfort",
    "name": "全季酒店（镇江高铁站）",
    "area": "镇江站/市中心",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zhenjiang"
  },
  {
    "id": "zhenjiang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（镇江）",
    "area": "润州区",
    "price": "约380-580元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "zhenjiang"
  },
  {
    "id": "zhenjiang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（镇江市中心）",
    "area": "京口区/润州区",
    "price": "约500-900元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "zhenjiang"
  },
  {
    "id": "taizhou_js_h1",
    "tier": "economy",
    "name": "汉庭酒店（泰州坡子街商圈）",
    "area": "坡子街/凤城河",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市中心，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "taizhou_js"
  },
  {
    "id": "taizhou_js_h2",
    "tier": "comfort",
    "name": "全季酒店（泰州凤城河）",
    "area": "凤城河/市中心",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "taizhou_js"
  },
  {
    "id": "taizhou_js_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（泰州）",
    "area": "海陵区",
    "price": "约380-580元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "taizhou_js"
  },
  {
    "id": "taizhou_js_h4",
    "tier": "luxury",
    "name": "当地高端酒店（泰州市中心）",
    "area": "海陵区",
    "price": "约500-900元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "taizhou_js"
  },
  {
    "id": "suqian_h1",
    "tier": "economy",
    "name": "汉庭酒店（宿迁宝龙广场商圈）",
    "area": "宝龙广场/市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "suqian"
  },
  {
    "id": "suqian_h2",
    "tier": "comfort",
    "name": "全季酒店（宿迁项王故里）",
    "area": "项王故里/市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "suqian"
  },
  {
    "id": "suqian_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宿迁）",
    "area": "宿城区",
    "price": "约360-560元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "suqian"
  },
  {
    "id": "suqian_h4",
    "tier": "luxury",
    "name": "当地高端酒店（宿迁市中心）",
    "area": "宿城区",
    "price": "约450-850元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "suqian"
  },
  {
    "id": "ningbo_h1",
    "tier": "economy",
    "name": "汉庭酒店（宁波天一广场商圈）",
    "area": "天一广场/鼓楼",
    "price": "约150-230元/晚",
    "note": "经济连锁，近地铁1/2号线，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "ningbo"
  },
  {
    "id": "ningbo_h2",
    "tier": "comfort",
    "name": "全季酒店（宁波老外滩）",
    "area": "老外滩/江北",
    "price": "约280-400元/晚",
    "note": "中端连锁，品质稳定，近老外滩景区",
    "tags": [
      "连锁"
    ],
    "cityId": "ningbo"
  },
  {
    "id": "ningbo_h3",
    "tier": "upscale",
    "name": "宁波开元名都大酒店",
    "area": "鄞州区",
    "price": "约420-650元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "ningbo"
  },
  {
    "id": "ningbo_h4",
    "tier": "luxury",
    "name": "宁波香格里拉大酒店",
    "area": "江东北路",
    "price": "约700-1300元/晚",
    "note": "国际五星，近三江口，城市地标",
    "tags": [
      "五星",
      "地标"
    ],
    "cityId": "ningbo"
  },
  {
    "id": "wenzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（温州五马街商圈）",
    "area": "五马街/禅街",
    "price": "约140-220元/晚",
    "note": "经济连锁，近老城商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "wenzhou"
  },
  {
    "id": "wenzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（温州五马街）",
    "area": "五马街/市中心",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "wenzhou"
  },
  {
    "id": "wenzhou_h3",
    "tier": "upscale",
    "name": "温州万和豪生大酒店",
    "area": "鹿城区",
    "price": "约400-600元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "wenzhou"
  },
  {
    "id": "wenzhou_h4",
    "tier": "luxury",
    "name": "温州香格里拉大酒店",
    "area": "鹿城区会展路",
    "price": "约650-1200元/晚",
    "note": "国际五星，近会展中心，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "wenzhou"
  },
  {
    "id": "jiaxing_h1",
    "tier": "economy",
    "name": "汉庭酒店（嘉兴南湖商圈）",
    "area": "南湖/市中心",
    "price": "约130-210元/晚",
    "note": "经济连锁，近南湖景区，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jiaxing"
  },
  {
    "id": "jiaxing_h2",
    "tier": "comfort",
    "name": "全季酒店（嘉兴月河）",
    "area": "月河/市中心",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定，近月河老街",
    "tags": [
      "连锁"
    ],
    "cityId": "jiaxing"
  },
  {
    "id": "jiaxing_h3",
    "tier": "upscale",
    "name": "嘉兴开元名都大酒店",
    "area": "秀洲区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "jiaxing"
  },
  {
    "id": "jiaxing_h4",
    "tier": "luxury",
    "name": "嘉兴富悦大酒店",
    "area": "南湖区",
    "price": "约600-1100元/晚",
    "note": "当地高端五星，设施较新",
    "tags": [
      "五星"
    ],
    "cityId": "jiaxing"
  },
  {
    "id": "huzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（湖州衣裳街商圈）",
    "area": "衣裳街/市中心",
    "price": "约130-210元/晚",
    "note": "经济连锁，近老城街区，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "huzhou"
  },
  {
    "id": "huzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（湖州市中心）",
    "area": "吴兴区市中心",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "huzhou"
  },
  {
    "id": "huzhou_h3",
    "tier": "upscale",
    "name": "湖州开元名都大酒店",
    "area": "吴兴区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "huzhou"
  },
  {
    "id": "huzhou_h4",
    "tier": "luxury",
    "name": "湖州喜来登温泉度假酒店",
    "area": "太湖旅游度假区",
    "price": "约900-1800元/晚",
    "note": "国际五星，太湖月亮酒店地标，温泉度假",
    "tags": [
      "五星",
      "地标",
      "度假"
    ],
    "cityId": "huzhou"
  },
  {
    "id": "shaoxing_h1",
    "tier": "economy",
    "name": "汉庭酒店（绍兴鲁迅故里商圈）",
    "area": "鲁迅故里/市中心",
    "price": "约140-220元/晚",
    "note": "经济连锁，近鲁迅故里，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "shaoxing"
  },
  {
    "id": "shaoxing_h2",
    "tier": "comfort",
    "name": "全季酒店（绍兴鲁迅故里）",
    "area": "鲁迅故里/市中心",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定，近老城景区",
    "tags": [
      "连锁"
    ],
    "cityId": "shaoxing"
  },
  {
    "id": "shaoxing_h3",
    "tier": "upscale",
    "name": "绍兴咸亨酒店",
    "area": "鲁迅中路",
    "price": "约450-700元/晚",
    "note": "鲁迅文化主题高端酒店，近鲁迅故里",
    "tags": [
      "文化",
      "商务"
    ],
    "cityId": "shaoxing"
  },
  {
    "id": "shaoxing_h4",
    "tier": "luxury",
    "name": "绍兴饭店",
    "area": "越城区环山路",
    "price": "约600-1100元/晚",
    "note": "园林式五星，环境清幽，近府山",
    "tags": [
      "五星",
      "园林"
    ],
    "cityId": "shaoxing"
  },
  {
    "id": "jinhua_h1",
    "tier": "economy",
    "name": "汉庭酒店（金华古子城商圈）",
    "area": "古子城/市中心",
    "price": "约130-210元/晚",
    "note": "经济连锁，近老城街区，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jinhua"
  },
  {
    "id": "jinhua_h2",
    "tier": "comfort",
    "name": "全季酒店（金华市中心）",
    "area": "婺城区市中心",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jinhua"
  },
  {
    "id": "jinhua_h3",
    "tier": "upscale",
    "name": "金华开元名都大酒店",
    "area": "婺城区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "jinhua"
  },
  {
    "id": "jinhua_h4",
    "tier": "luxury",
    "name": "金华国贸景澜大饭店",
    "area": "婺城区",
    "price": "约600-1100元/晚",
    "note": "当地高端五星，设施较新",
    "tags": [
      "五星"
    ],
    "cityId": "jinhua"
  },
  {
    "id": "quzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（衢州水亭门商圈）",
    "area": "水亭门/市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，近老城街区，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "quzhou"
  },
  {
    "id": "quzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（衢州市中心）",
    "area": "柯城区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "quzhou"
  },
  {
    "id": "quzhou_h3",
    "tier": "upscale",
    "name": "衢州饭店",
    "area": "柯城区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "quzhou"
  },
  {
    "id": "quzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（衢州市中心）",
    "area": "柯城区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "quzhou"
  },
  {
    "id": "zhoushan_h1",
    "tier": "economy",
    "name": "汉庭酒店（舟山定海商圈）",
    "area": "定海/市中心",
    "price": "约150-240元/晚",
    "note": "经济连锁，近定海老城，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "zhoushan"
  },
  {
    "id": "zhoushan_h2",
    "tier": "comfort",
    "name": "全季酒店（舟山普陀）",
    "area": "普陀区/沈家门",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定，近沈家门渔港",
    "tags": [
      "连锁"
    ],
    "cityId": "zhoushan"
  },
  {
    "id": "zhoushan_h3",
    "tier": "upscale",
    "name": "舟山华侨饭店",
    "area": "定海区",
    "price": "约400-620元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "zhoushan"
  },
  {
    "id": "zhoushan_h4",
    "tier": "luxury",
    "name": "舟山喜来登绿城酒店",
    "area": "临城新区",
    "price": "约700-1300元/晚",
    "note": "国际五星，近海景，城市地标",
    "tags": [
      "五星",
      "海景"
    ],
    "cityId": "zhoushan"
  },
  {
    "id": "taizhou_zj_h1",
    "tier": "economy",
    "name": "汉庭酒店（台州椒江商圈）",
    "area": "椒江/市中心",
    "price": "约140-220元/晚",
    "note": "经济连锁，近海门老街，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "taizhou_zj"
  },
  {
    "id": "taizhou_zj_h2",
    "tier": "comfort",
    "name": "全季酒店（台州市中心）",
    "area": "椒江区市中心",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "taizhou_zj"
  },
  {
    "id": "taizhou_zj_h3",
    "tier": "upscale",
    "name": "台州开元名都大酒店",
    "area": "椒江区",
    "price": "约400-620元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "taizhou_zj"
  },
  {
    "id": "taizhou_zj_h4",
    "tier": "luxury",
    "name": "当地高端酒店（台州市中心）",
    "area": "椒江区市中心",
    "price": "约600-1100元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "taizhou_zj"
  },
  {
    "id": "lishui_h1",
    "tier": "economy",
    "name": "汉庭酒店（丽水莲都商圈）",
    "area": "莲都/市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "lishui"
  },
  {
    "id": "lishui_h2",
    "tier": "comfort",
    "name": "全季酒店（丽水市中心）",
    "area": "莲都区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "lishui"
  },
  {
    "id": "lishui_h3",
    "tier": "upscale",
    "name": "丽水华侨饭店",
    "area": "莲都区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "lishui"
  },
  {
    "id": "lishui_h4",
    "tier": "luxury",
    "name": "丽水东方文廷大酒店",
    "area": "莲都区",
    "price": "约550-1000元/晚",
    "note": "当地高端五星，设施较新",
    "tags": [
      "五星"
    ],
    "cityId": "lishui"
  },
  {
    "id": "hefei_h1",
    "tier": "economy",
    "name": "汉庭酒店（合肥淮河路商圈）",
    "area": "淮河路/大东门",
    "price": "约150-230元/晚",
    "note": "经济连锁，近地铁1/2号线，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "hefei"
  },
  {
    "id": "hefei_h2",
    "tier": "comfort",
    "name": "全季酒店（合肥市中心）",
    "area": "庐阳区市中心",
    "price": "约270-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "hefei"
  },
  {
    "id": "hefei_h3",
    "tier": "upscale",
    "name": "合肥开元名都大酒店",
    "area": "蜀山区",
    "price": "约420-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "hefei"
  },
  {
    "id": "hefei_h4",
    "tier": "luxury",
    "name": "合肥元一希尔顿酒店",
    "area": "瑶海区",
    "price": "约650-1200元/晚",
    "note": "国际五星，城市地标，设施较新",
    "tags": [
      "五星"
    ],
    "cityId": "hefei"
  },
  {
    "id": "wuhu_h1",
    "tier": "economy",
    "name": "汉庭酒店（芜湖中山路商圈）",
    "area": "中山路/镜湖",
    "price": "约130-210元/晚",
    "note": "经济连锁，近步行街，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "wuhu"
  },
  {
    "id": "wuhu_h2",
    "tier": "comfort",
    "name": "全季酒店（芜湖镜湖）",
    "area": "镜湖/市中心",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "wuhu"
  },
  {
    "id": "wuhu_h3",
    "tier": "upscale",
    "name": "芜湖开元名都大酒店",
    "area": "镜湖区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "wuhu"
  },
  {
    "id": "wuhu_h4",
    "tier": "luxury",
    "name": "芜湖海螺国际大酒店",
    "area": "镜湖区",
    "price": "约550-1000元/晚",
    "note": "当地高端五星，设施较新",
    "tags": [
      "五星"
    ],
    "cityId": "wuhu"
  },
  {
    "id": "bengbu_h1",
    "tier": "economy",
    "name": "汉庭酒店（蚌埠淮河路商圈）",
    "area": "淮河路/市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "bengbu"
  },
  {
    "id": "bengbu_h2",
    "tier": "comfort",
    "name": "全季酒店（蚌埠市中心）",
    "area": "蚌山区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "bengbu"
  },
  {
    "id": "bengbu_h3",
    "tier": "upscale",
    "name": "蚌埠锦江国际酒店",
    "area": "蚌山区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "bengbu"
  },
  {
    "id": "bengbu_h4",
    "tier": "luxury",
    "name": "当地高端酒店（蚌埠市中心）",
    "area": "蚌山区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "bengbu"
  },
  {
    "id": "huainan_h1",
    "tier": "economy",
    "name": "汉庭酒店（淮南田家庵商圈）",
    "area": "田家庵/市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "huainan"
  },
  {
    "id": "huainan_h2",
    "tier": "comfort",
    "name": "全季酒店（淮南市中心）",
    "area": "田家庵区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "huainan"
  },
  {
    "id": "huainan_h3",
    "tier": "upscale",
    "name": "淮南金茂国际酒店",
    "area": "田家庵区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "huainan"
  },
  {
    "id": "huainan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（淮南市中心）",
    "area": "田家庵区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "huainan"
  },
  {
    "id": "maanshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（马鞍山湖南路商圈）",
    "area": "湖南路/雨山湖",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "maanshan"
  },
  {
    "id": "maanshan_h2",
    "tier": "comfort",
    "name": "全季酒店（马鞍山市中心）",
    "area": "花山区市中心",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "maanshan"
  },
  {
    "id": "maanshan_h3",
    "tier": "upscale",
    "name": "马鞍山梦都雨山湖饭店",
    "area": "花山区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，近雨山湖",
    "tags": [
      "商务"
    ],
    "cityId": "maanshan"
  },
  {
    "id": "maanshan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（马鞍山市中心）",
    "area": "花山区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "maanshan"
  },
  {
    "id": "huaibei_h1",
    "tier": "economy",
    "name": "汉庭酒店（淮北淮海路商圈）",
    "area": "淮海路/相山",
    "price": "约110-190元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "huaibei"
  },
  {
    "id": "huaibei_h2",
    "tier": "comfort",
    "name": "全季酒店（淮北市中心）",
    "area": "相山区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "huaibei"
  },
  {
    "id": "huaibei_h3",
    "tier": "upscale",
    "name": "淮北口子国际大酒店",
    "area": "相山区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "huaibei"
  },
  {
    "id": "huaibei_h4",
    "tier": "luxury",
    "name": "当地高端酒店（淮北市中心）",
    "area": "相山区市中心",
    "price": "约500-900元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "huaibei"
  },
  {
    "id": "tongling_h1",
    "tier": "economy",
    "name": "汉庭酒店（铜陵长江路商圈）",
    "area": "长江路/天井湖",
    "price": "约110-190元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "tongling"
  },
  {
    "id": "tongling_h2",
    "tier": "comfort",
    "name": "全季酒店（铜陵市中心）",
    "area": "铜官区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "tongling"
  },
  {
    "id": "tongling_h3",
    "tier": "upscale",
    "name": "铜陵铜都国际大酒店",
    "area": "铜官区",
    "price": "约360-540元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "tongling"
  },
  {
    "id": "tongling_h4",
    "tier": "luxury",
    "name": "当地高端酒店（铜陵市中心）",
    "area": "铜官区市中心",
    "price": "约500-900元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "tongling"
  },
  {
    "id": "anqing_h1",
    "tier": "economy",
    "name": "汉庭酒店（安庆人民路商圈）",
    "area": "人民路/迎江寺",
    "price": "约120-200元/晚",
    "note": "经济连锁，近老城，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "anqing"
  },
  {
    "id": "anqing_h2",
    "tier": "comfort",
    "name": "全季酒店（安庆市中心）",
    "area": "迎江区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "anqing"
  },
  {
    "id": "anqing_h3",
    "tier": "upscale",
    "name": "安庆天域花园酒店",
    "area": "迎江区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "anqing"
  },
  {
    "id": "anqing_h4",
    "tier": "luxury",
    "name": "当地高端酒店（安庆市中心）",
    "area": "迎江区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "anqing"
  },
  {
    "id": "huangshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（黄山屯溪老街商圈）",
    "area": "屯溪老街/市中心",
    "price": "约140-230元/晚",
    "note": "经济连锁，近老街，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "huangshan"
  },
  {
    "id": "huangshan_h2",
    "tier": "comfort",
    "name": "全季酒店（黄山屯溪）",
    "area": "屯溪区/黎阳",
    "price": "约260-400元/晚",
    "note": "中端连锁，品质稳定，近老街景区",
    "tags": [
      "连锁"
    ],
    "cityId": "huangshan"
  },
  {
    "id": "huangshan_h3",
    "tier": "upscale",
    "name": "黄山轩辕国际大酒店",
    "area": "屯溪区",
    "price": "约400-620元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "huangshan"
  },
  {
    "id": "huangshan_h4",
    "tier": "luxury",
    "name": "黄山昱城皇冠假日酒店",
    "area": "屯溪区",
    "price": "约600-1100元/晚",
    "note": "国际五星，近新安江，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "huangshan"
  },
  {
    "id": "chuzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（滁州琅琊路商圈）",
    "area": "琅琊路/市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "chuzhou"
  },
  {
    "id": "chuzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（滁州市中心）",
    "area": "琅琊区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "chuzhou"
  },
  {
    "id": "chuzhou_h3",
    "tier": "upscale",
    "name": "滁州金鹏广场酒店",
    "area": "琅琊区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "chuzhou"
  },
  {
    "id": "chuzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（滁州市中心）",
    "area": "琅琊区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "chuzhou"
  },
  {
    "id": "fuyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（阜阳清河路商圈）",
    "area": "清河路/市中心",
    "price": "约110-190元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "fuyang"
  },
  {
    "id": "fuyang_h2",
    "tier": "comfort",
    "name": "全季酒店（阜阳市中心）",
    "area": "颍州区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "fuyang"
  },
  {
    "id": "fuyang_h3",
    "tier": "upscale",
    "name": "阜阳天筑豪生大酒店",
    "area": "颍州区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "fuyang"
  },
  {
    "id": "fuyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（阜阳市中心）",
    "area": "颍州区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "fuyang"
  },
  {
    "id": "suzhou_ah_h1",
    "tier": "economy",
    "name": "汉庭酒店（宿州汴河路商圈）",
    "area": "汴河路/市中心",
    "price": "约110-190元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "suzhou_ah"
  },
  {
    "id": "suzhou_ah_h2",
    "tier": "comfort",
    "name": "全季酒店（宿州市中心）",
    "area": "埇桥区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "suzhou_ah"
  },
  {
    "id": "suzhou_ah_h3",
    "tier": "upscale",
    "name": "宿州国际大酒店",
    "area": "埇桥区",
    "price": "约360-540元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "suzhou_ah"
  },
  {
    "id": "suzhou_ah_h4",
    "tier": "luxury",
    "name": "当地高端酒店（宿州市中心）",
    "area": "埇桥区市中心",
    "price": "约500-900元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "suzhou_ah"
  },
  {
    "id": "luan_h1",
    "tier": "economy",
    "name": "汉庭酒店（六安解放路商圈）",
    "area": "解放路/市中心",
    "price": "约110-190元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "luan"
  },
  {
    "id": "luan_h2",
    "tier": "comfort",
    "name": "全季酒店（六安市中心）",
    "area": "金安区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "luan"
  },
  {
    "id": "luan_h3",
    "tier": "upscale",
    "name": "六安索伊国际大酒店",
    "area": "金安区",
    "price": "约360-540元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "luan"
  },
  {
    "id": "luan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（六安市中心）",
    "area": "金安区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "luan"
  },
  {
    "id": "bozhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（亳州花戏楼商圈）",
    "area": "花戏楼/北关",
    "price": "约110-190元/晚",
    "note": "经济连锁，近老城，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "bozhou"
  },
  {
    "id": "bozhou_h2",
    "tier": "comfort",
    "name": "全季酒店（亳州市中心）",
    "area": "谯城区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "bozhou"
  },
  {
    "id": "bozhou_h3",
    "tier": "upscale",
    "name": "亳州古井君莱酒店",
    "area": "谯城区",
    "price": "约360-540元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "bozhou"
  },
  {
    "id": "bozhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（亳州市中心）",
    "area": "谯城区市中心",
    "price": "约500-900元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "bozhou"
  },
  {
    "id": "chizhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（池州翠微路商圈）",
    "area": "翠微路/市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "chizhou"
  },
  {
    "id": "chizhou_h2",
    "tier": "comfort",
    "name": "全季酒店（池州市中心）",
    "area": "贵池区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "chizhou"
  },
  {
    "id": "chizhou_h3",
    "tier": "upscale",
    "name": "池州碧桂园凤凰酒店",
    "area": "贵池区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "chizhou"
  },
  {
    "id": "chizhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（池州市中心）",
    "area": "贵池区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "chizhou"
  },
  {
    "id": "xuancheng_h1",
    "tier": "economy",
    "name": "汉庭酒店（宣城府山广场商圈）",
    "area": "府山广场/市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "xuancheng"
  },
  {
    "id": "xuancheng_h2",
    "tier": "comfort",
    "name": "全季酒店（宣城市中心）",
    "area": "宣州区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xuancheng"
  },
  {
    "id": "xuancheng_h3",
    "tier": "upscale",
    "name": "宣城文苑山庄",
    "area": "宣州区",
    "price": "约380-560元/晚",
    "note": "当地高端商务，环境清幽",
    "tags": [
      "商务"
    ],
    "cityId": "xuancheng"
  },
  {
    "id": "xuancheng_h4",
    "tier": "luxury",
    "name": "当地高端酒店（宣城市中心）",
    "area": "宣州区市中心",
    "price": "约550-1000元/晚",
    "note": "当地高端档位参考，具体酒店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "xuancheng"
  },
  {
    "id": "fuzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（福州三坊七巷）",
    "area": "东街口/三坊七巷",
    "price": "约150-240元/晚",
    "note": "经济连锁，近地铁1号线，逛坊巷便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "fuzhou"
  },
  {
    "id": "fuzhou_h2",
    "tier": "comfort",
    "name": "亚朵酒店（福州五一广场）",
    "area": "五一广场商圈",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定，市中心出行方便",
    "tags": [
      "连锁"
    ],
    "cityId": "fuzhou"
  },
  {
    "id": "fuzhou_h3",
    "tier": "upscale",
    "name": "福州东湖酒店",
    "area": "鼓楼区东大路",
    "price": "约450-700元/晚",
    "note": "本地高端商务酒店，近温泉公园，设施成熟",
    "tags": [
      "商务",
      "本地高端"
    ],
    "cityId": "fuzhou"
  },
  {
    "id": "fuzhou_h4",
    "tier": "luxury",
    "name": "福州香格里拉大酒店",
    "area": "鼓楼区新权南路",
    "price": "约700-1300元/晚",
    "note": "国际五星，市中心地标，服务稳定",
    "tags": [
      "五星"
    ],
    "cityId": "fuzhou"
  },
  {
    "id": "xiamen_h1",
    "tier": "economy",
    "name": "汉庭酒店（厦门中山路）",
    "area": "中山路/轮渡",
    "price": "约180-280元/晚",
    "note": "经济连锁，近轮渡码头，上岛方便",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "xiamen"
  },
  {
    "id": "xiamen_h2",
    "tier": "comfort",
    "name": "亚朵酒店（厦门中山路）",
    "area": "中山路商圈",
    "price": "约350-500元/晚",
    "note": "中端连锁，品质稳定，步行可达老街",
    "tags": [
      "连锁"
    ],
    "cityId": "xiamen"
  },
  {
    "id": "xiamen_h3",
    "tier": "upscale",
    "name": "厦门鹭江宾馆",
    "area": "鹭江道/轮渡",
    "price": "约500-800元/晚",
    "note": "本地高端海景酒店，正对鼓浪屿，观景绝佳",
    "tags": [
      "海景",
      "本地高端"
    ],
    "cityId": "xiamen"
  },
  {
    "id": "xiamen_h4",
    "tier": "luxury",
    "name": "厦门香格里拉大酒店",
    "area": "思明区观音山",
    "price": "约800-1500元/晚",
    "note": "国际五星，海滨度假，设施完善",
    "tags": [
      "五星",
      "海滨"
    ],
    "cityId": "xiamen"
  },
  {
    "id": "putian_h1",
    "tier": "economy",
    "name": "汉庭酒店（莆田万达广场）",
    "area": "城厢区万达商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "putian"
  },
  {
    "id": "putian_h2",
    "tier": "comfort",
    "name": "维也纳酒店（莆田文献路）",
    "area": "文献路商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定，市中心位置",
    "tags": [
      "连锁"
    ],
    "cityId": "putian"
  },
  {
    "id": "putian_h3",
    "tier": "upscale",
    "name": "莆田悦华酒店",
    "area": "城厢区东园路",
    "price": "约400-650元/晚",
    "note": "本地高端商务酒店，设施成熟，近市政府",
    "tags": [
      "商务",
      "本地高端"
    ],
    "cityId": "putian"
  },
  {
    "id": "putian_h4",
    "tier": "luxury",
    "name": "当地高端酒店（莆田城厢区）",
    "area": "城厢区市中心",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "putian"
  },
  {
    "id": "sanming_h1",
    "tier": "economy",
    "name": "汉庭酒店（三明列东街）",
    "area": "三元区列东商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，市中心出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "sanming"
  },
  {
    "id": "sanming_h2",
    "tier": "comfort",
    "name": "维也纳酒店（三明）",
    "area": "三元区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "sanming"
  },
  {
    "id": "sanming_h3",
    "tier": "upscale",
    "name": "三明梅园国际大酒店",
    "area": "三元区东新四路",
    "price": "约400-600元/晚",
    "note": "本地高端商务酒店，设施成熟",
    "tags": [
      "商务",
      "本地高端"
    ],
    "cityId": "sanming"
  },
  {
    "id": "sanming_h4",
    "tier": "luxury",
    "name": "当地高端酒店（泰宁度假区）",
    "area": "泰宁县度假区",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "sanming"
  },
  {
    "id": "quanzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（泉州西街）",
    "area": "鲤城区西街/钟楼",
    "price": "约150-240元/晚",
    "note": "经济连锁，古城核心，步行逛世遗点",
    "tags": [
      "连锁",
      "古城"
    ],
    "cityId": "quanzhou"
  },
  {
    "id": "quanzhou_h2",
    "tier": "comfort",
    "name": "亚朵酒店（泉州丰泽广场）",
    "area": "丰泽区市中心",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "quanzhou"
  },
  {
    "id": "quanzhou_h3",
    "tier": "upscale",
    "name": "泉州酒店",
    "area": "鲤城区庄府巷",
    "price": "约450-700元/晚",
    "note": "本地高端老牌酒店，近古城，服务成熟",
    "tags": [
      "本地高端",
      "古城"
    ],
    "cityId": "quanzhou"
  },
  {
    "id": "quanzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（泉州丰泽区）",
    "area": "丰泽区东海片区",
    "price": "约700-1200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "quanzhou"
  },
  {
    "id": "zhangzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（漳州古城）",
    "area": "芗城区古城商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近古城，逛吃便利",
    "tags": [
      "连锁",
      "古城"
    ],
    "cityId": "zhangzhou"
  },
  {
    "id": "zhangzhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（漳州万达）",
    "area": "龙文区万达商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zhangzhou"
  },
  {
    "id": "zhangzhou_h3",
    "tier": "upscale",
    "name": "漳州宾馆",
    "area": "芗城区胜利路",
    "price": "约400-600元/晚",
    "note": "本地高端老牌酒店，园林式环境，近古城",
    "tags": [
      "本地高端"
    ],
    "cityId": "zhangzhou"
  },
  {
    "id": "zhangzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（南靖土楼度假区）",
    "area": "南靖县土楼景区",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "zhangzhou"
  },
  {
    "id": "nanping_h1",
    "tier": "economy",
    "name": "汉庭酒店（武夷山度假区）",
    "area": "武夷山三姑度假区",
    "price": "约150-240元/晚",
    "note": "经济连锁，近景区入口，出行便利",
    "tags": [
      "连锁",
      "景区"
    ],
    "cityId": "nanping"
  },
  {
    "id": "nanping_h2",
    "tier": "comfort",
    "name": "亚朵酒店（武夷山度假区）",
    "area": "武夷山三姑度假区",
    "price": "约300-480元/晚",
    "note": "中端连锁，品质稳定，度假氛围好",
    "tags": [
      "连锁"
    ],
    "cityId": "nanping"
  },
  {
    "id": "nanping_h3",
    "tier": "upscale",
    "name": "武夷山悦华酒店",
    "area": "武夷山度假区",
    "price": "约450-750元/晚",
    "note": "本地高端度假酒店，园林环境，近景区",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "nanping"
  },
  {
    "id": "nanping_h4",
    "tier": "luxury",
    "name": "当地高端度假酒店（武夷山度假区）",
    "area": "武夷山度假区",
    "price": "约700-1500元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "nanping"
  },
  {
    "id": "longyan_h1",
    "tier": "economy",
    "name": "汉庭酒店（龙岩中山路）",
    "area": "新罗区中山路商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，市中心出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "longyan"
  },
  {
    "id": "longyan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（龙岩）",
    "area": "新罗区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "longyan"
  },
  {
    "id": "longyan_h3",
    "tier": "upscale",
    "name": "龙岩美伦国际酒店",
    "area": "新罗区龙岩大道",
    "price": "约400-600元/晚",
    "note": "本地高端商务酒店，设施较新",
    "tags": [
      "商务",
      "本地高端"
    ],
    "cityId": "longyan"
  },
  {
    "id": "longyan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（永定土楼度假区）",
    "area": "永定区土楼景区",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "longyan"
  },
  {
    "id": "ningde_h1",
    "tier": "economy",
    "name": "汉庭酒店（宁德万达广场）",
    "area": "蕉城区万达商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "ningde"
  },
  {
    "id": "ningde_h2",
    "tier": "comfort",
    "name": "维也纳酒店（宁德）",
    "area": "蕉城区市中心",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "ningde"
  },
  {
    "id": "ningde_h3",
    "tier": "upscale",
    "name": "宁德万达嘉华酒店",
    "area": "蕉城区天湖东路",
    "price": "约400-650元/晚",
    "note": "高端商务连锁，设施较新，近万达商圈",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "ningde"
  },
  {
    "id": "ningde_h4",
    "tier": "luxury",
    "name": "当地高端酒店（福鼎太姥山度假区）",
    "area": "福鼎市太姥山镇",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "ningde"
  },
  {
    "id": "nanchang_h1",
    "tier": "economy",
    "name": "汉庭酒店（南昌八一广场）",
    "area": "八一广场商圈",
    "price": "约140-230元/晚",
    "note": "经济连锁，近地铁，市中心出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "nanchang"
  },
  {
    "id": "nanchang_h2",
    "tier": "comfort",
    "name": "亚朵酒店（南昌红谷滩）",
    "area": "红谷滩中心区",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定，近秋水广场",
    "tags": [
      "连锁"
    ],
    "cityId": "nanchang"
  },
  {
    "id": "nanchang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南昌红谷滩）",
    "area": "红谷滩商务区",
    "price": "约400-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "nanchang"
  },
  {
    "id": "nanchang_h4",
    "tier": "luxury",
    "name": "南昌香格里拉大酒店",
    "area": "红谷滩翠林路",
    "price": "约700-1300元/晚",
    "note": "国际五星，赣江江景，城市地标",
    "tags": [
      "五星",
      "江景"
    ],
    "cityId": "nanchang"
  },
  {
    "id": "jingdezhen_h1",
    "tier": "economy",
    "name": "汉庭酒店（景德镇人民广场）",
    "area": "珠山区人民广场",
    "price": "约140-220元/晚",
    "note": "经济连锁，市中心出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jingdezhen"
  },
  {
    "id": "jingdezhen_h2",
    "tier": "comfort",
    "name": "亚朵酒店（景德镇陶溪川）",
    "area": "陶溪川街区",
    "price": "约300-450元/晚",
    "note": "中端连锁，近文创街区，逛夜市方便",
    "tags": [
      "连锁",
      "文创"
    ],
    "cityId": "jingdezhen"
  },
  {
    "id": "jingdezhen_h3",
    "tier": "upscale",
    "name": "景德镇宾馆",
    "area": "珠山区马鞍山路",
    "price": "约400-600元/晚",
    "note": "本地高端老牌酒店，园林环境，接待成熟",
    "tags": [
      "本地高端"
    ],
    "cityId": "jingdezhen"
  },
  {
    "id": "jingdezhen_h4",
    "tier": "luxury",
    "name": "当地高端酒店（景德镇陶溪川片区）",
    "area": "陶溪川片区",
    "price": "约600-1200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jingdezhen"
  },
  {
    "id": "pingxiang_h1",
    "tier": "economy",
    "name": "汉庭酒店（萍乡秋收起义广场）",
    "area": "安源区市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，市中心出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "pingxiang"
  },
  {
    "id": "pingxiang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（萍乡）",
    "area": "安源区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "pingxiang"
  },
  {
    "id": "pingxiang_h3",
    "tier": "upscale",
    "name": "当地高端酒店（萍乡安源区）",
    "area": "安源区市中心",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "pingxiang"
  },
  {
    "id": "pingxiang_h4",
    "tier": "luxury",
    "name": "当地高端度假酒店（武功山景区）",
    "area": "武功山游客中心周边",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "pingxiang"
  },
  {
    "id": "jiujiang_h1",
    "tier": "economy",
    "name": "汉庭酒店（九江火车站）",
    "area": "浔阳区长虹大道",
    "price": "约130-210元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jiujiang"
  },
  {
    "id": "jiujiang_h2",
    "tier": "comfort",
    "name": "亚朵酒店（九江浔阳路）",
    "area": "浔阳区市中心",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定，近长江",
    "tags": [
      "连锁"
    ],
    "cityId": "jiujiang"
  },
  {
    "id": "jiujiang_h3",
    "tier": "upscale",
    "name": "九江宾馆",
    "area": "浔阳区南湖路",
    "price": "约400-600元/晚",
    "note": "本地高端老牌酒店，园林环境，接待成熟",
    "tags": [
      "本地高端"
    ],
    "cityId": "jiujiang"
  },
  {
    "id": "jiujiang_h4",
    "tier": "luxury",
    "name": "当地高端度假酒店（庐山牯岭镇）",
    "area": "庐山牯岭镇",
    "price": "约600-1200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "山景"
    ],
    "cityId": "jiujiang"
  },
  {
    "id": "xinyu_h1",
    "tier": "economy",
    "name": "汉庭酒店（新余抱石公园）",
    "area": "渝水区市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，市中心出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "xinyu"
  },
  {
    "id": "xinyu_h2",
    "tier": "comfort",
    "name": "维也纳酒店（新余）",
    "area": "渝水区市中心",
    "price": "约220-340元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xinyu"
  },
  {
    "id": "xinyu_h3",
    "tier": "upscale",
    "name": "当地高端酒店（新余渝水区）",
    "area": "渝水区市中心",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "xinyu"
  },
  {
    "id": "xinyu_h4",
    "tier": "luxury",
    "name": "当地高端度假酒店（仙女湖景区）",
    "area": "仙女湖景区周边",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "xinyu"
  },
  {
    "id": "yingtan_h1",
    "tier": "economy",
    "name": "汉庭酒店（鹰潭火车站）",
    "area": "月湖区市中心",
    "price": "约120-190元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yingtan"
  },
  {
    "id": "yingtan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（鹰潭）",
    "area": "月湖区市中心",
    "price": "约220-340元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yingtan"
  },
  {
    "id": "yingtan_h3",
    "tier": "upscale",
    "name": "当地高端酒店（鹰潭月湖区）",
    "area": "月湖区市中心",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "yingtan"
  },
  {
    "id": "yingtan_h4",
    "tier": "luxury",
    "name": "当地高端度假酒店（龙虎山景区）",
    "area": "龙虎山游客中心周边",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "yingtan"
  },
  {
    "id": "ganzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（赣州南门口）",
    "area": "章贡区南门口商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近古城，出行便利",
    "tags": [
      "连锁",
      "古城"
    ],
    "cityId": "ganzhou"
  },
  {
    "id": "ganzhou_h2",
    "tier": "comfort",
    "name": "亚朵酒店（赣州万象城）",
    "area": "章江新区万象城",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定，新区商圈",
    "tags": [
      "连锁"
    ],
    "cityId": "ganzhou"
  },
  {
    "id": "ganzhou_h3",
    "tier": "upscale",
    "name": "赣州宾馆",
    "area": "章贡区红旗大道",
    "price": "约400-600元/晚",
    "note": "本地高端老牌酒店，园林环境，接待成熟",
    "tags": [
      "本地高端"
    ],
    "cityId": "ganzhou"
  },
  {
    "id": "ganzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（赣州章江新区）",
    "area": "章江新区市中心",
    "price": "约600-1100元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "ganzhou"
  },
  {
    "id": "jian_h1",
    "tier": "economy",
    "name": "汉庭酒店（吉安人民广场）",
    "area": "吉州区市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，市中心出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jian"
  },
  {
    "id": "jian_h2",
    "tier": "comfort",
    "name": "维也纳酒店（吉安）",
    "area": "吉州区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jian"
  },
  {
    "id": "jian_h3",
    "tier": "upscale",
    "name": "当地高端酒店（吉安吉州区）",
    "area": "吉州区市中心",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "jian"
  },
  {
    "id": "jian_h4",
    "tier": "luxury",
    "name": "当地高端度假酒店（井冈山茨坪）",
    "area": "井冈山市茨坪镇",
    "price": "约550-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "jian"
  },
  {
    "id": "yichun_jx_h1",
    "tier": "economy",
    "name": "汉庭酒店（宜春鼓楼步行街）",
    "area": "袁州区市中心",
    "price": "约120-200元/晚",
    "note": "经济连锁，市中心出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yichun_jx"
  },
  {
    "id": "yichun_jx_h2",
    "tier": "comfort",
    "name": "维也纳酒店（宜春）",
    "area": "袁州区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yichun_jx"
  },
  {
    "id": "yichun_jx_h3",
    "tier": "upscale",
    "name": "当地高端酒店（宜春袁州区）",
    "area": "袁州区市中心",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "yichun_jx"
  },
  {
    "id": "yichun_jx_h4",
    "tier": "luxury",
    "name": "当地高端温泉度假酒店（温汤镇）",
    "area": "温汤镇温泉度假区",
    "price": "约600-1200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "温泉",
      "度假"
    ],
    "cityId": "yichun_jx"
  },
  {
    "id": "fuzhou_jx_h1",
    "tier": "economy",
    "name": "汉庭酒店（抚州万达广场）",
    "area": "临川区万达商圈",
    "price": "约120-190元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "fuzhou_jx"
  },
  {
    "id": "fuzhou_jx_h2",
    "tier": "comfort",
    "name": "维也纳酒店（抚州）",
    "area": "临川区市中心",
    "price": "约220-340元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "fuzhou_jx"
  },
  {
    "id": "fuzhou_jx_h3",
    "tier": "upscale",
    "name": "当地高端酒店（抚州临川区）",
    "area": "临川区市中心",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "fuzhou_jx"
  },
  {
    "id": "fuzhou_jx_h4",
    "tier": "luxury",
    "name": "当地高端度假酒店（资溪大觉山）",
    "area": "资溪县大觉山景区",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "fuzhou_jx"
  },
  {
    "id": "shangrao_h1",
    "tier": "economy",
    "name": "汉庭酒店（上饶火车站）",
    "area": "信州区上饶站商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近高铁枢纽，中转便利",
    "tags": [
      "连锁",
      "近高铁"
    ],
    "cityId": "shangrao"
  },
  {
    "id": "shangrao_h2",
    "tier": "comfort",
    "name": "亚朵酒店（上饶万达广场）",
    "area": "信州区万达商圈",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定，商圈便利",
    "tags": [
      "连锁"
    ],
    "cityId": "shangrao"
  },
  {
    "id": "shangrao_h3",
    "tier": "upscale",
    "name": "当地高端酒店（上饶信州区）",
    "area": "信州区市中心",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "shangrao"
  },
  {
    "id": "shangrao_h4",
    "tier": "luxury",
    "name": "当地高端度假酒店（婺源篁岭）",
    "area": "婺源县篁岭景区",
    "price": "约600-1200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "古村"
    ],
    "cityId": "shangrao"
  },
  {
    "id": "jinan_h1",
    "tier": "economy",
    "name": "汉庭酒店（济南泉城广场）",
    "area": "历下区泉城广场",
    "price": "约150-240元/晚",
    "note": "经济连锁，近趵突泉芙蓉街，出行便利",
    "tags": [
      "连锁",
      "市中心"
    ],
    "cityId": "jinan"
  },
  {
    "id": "jinan_h2",
    "tier": "comfort",
    "name": "亚朵酒店（济南大明湖）",
    "area": "历下区大明湖商圈",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定，近大明湖",
    "tags": [
      "连锁"
    ],
    "cityId": "jinan"
  },
  {
    "id": "jinan_h3",
    "tier": "upscale",
    "name": "济南贵都大酒店",
    "area": "市中区经四路",
    "price": "约450-700元/晚",
    "note": "本地高端商务酒店，设施成熟，市中心位置",
    "tags": [
      "商务",
      "本地高端"
    ],
    "cityId": "jinan"
  },
  {
    "id": "jinan_h4",
    "tier": "luxury",
    "name": "济南索菲特银座大饭店",
    "area": "历下区泺源大街",
    "price": "约700-1300元/晚",
    "note": "国际五星，城市地标，服务稳定",
    "tags": [
      "五星"
    ],
    "cityId": "jinan"
  },
  {
    "id": "qingdao_h1",
    "tier": "economy",
    "name": "汉庭酒店（青岛中山路）",
    "area": "市南区中山路/栈桥",
    "price": "约180-280元/晚",
    "note": "经济连锁，近栈桥老街，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "qingdao"
  },
  {
    "id": "qingdao_h2",
    "tier": "comfort",
    "name": "亚朵酒店（青岛五四广场）",
    "area": "市南区五四广场",
    "price": "约350-550元/晚",
    "note": "中端连锁，品质稳定，近海滨",
    "tags": [
      "连锁"
    ],
    "cityId": "qingdao"
  },
  {
    "id": "qingdao_h3",
    "tier": "upscale",
    "name": "青岛海景花园大酒店",
    "area": "市南区彰化路",
    "price": "约500-800元/晚",
    "note": "本地高端海景酒店，服务口碑好，近海滨",
    "tags": [
      "海景",
      "本地高端"
    ],
    "cityId": "qingdao"
  },
  {
    "id": "qingdao_h4",
    "tier": "luxury",
    "name": "青岛香格里拉大酒店",
    "area": "市南区香港中路",
    "price": "约800-1500元/晚",
    "note": "国际五星，市中心地标，服务稳定",
    "tags": [
      "五星"
    ],
    "cityId": "qingdao"
  },
  {
    "id": "zibo_h1",
    "tier": "economy",
    "name": "汉庭酒店（淄博火车站）",
    "area": "张店区火车站商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "zibo"
  },
  {
    "id": "zibo_h2",
    "tier": "comfort",
    "name": "亚朵酒店（淄博万象汇）",
    "area": "张店区万象汇商圈",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定，商圈便利",
    "tags": [
      "连锁"
    ],
    "cityId": "zibo"
  },
  {
    "id": "zibo_h3",
    "tier": "upscale",
    "name": "淄博蓝海国际大饭店",
    "area": "张店区联通路",
    "price": "约400-650元/晚",
    "note": "本地高端商务酒店，蓝海集团品质，设施成熟",
    "tags": [
      "商务",
      "本地高端"
    ],
    "cityId": "zibo"
  },
  {
    "id": "zibo_h4",
    "tier": "luxury",
    "name": "淄博喜来登酒店",
    "area": "张店区金晶大道",
    "price": "约650-1200元/晚",
    "note": "国际五星，城市地标，服务稳定",
    "tags": [
      "五星"
    ],
    "cityId": "zibo"
  },
  {
    "id": "zaozhuang_h1",
    "tier": "economy",
    "name": "汉庭酒店（枣庄东湖）",
    "area": "市中区东湖商圈",
    "price": "约120-190元/晚",
    "note": "经济连锁，近东湖，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "zaozhuang"
  },
  {
    "id": "zaozhuang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（枣庄）",
    "area": "市中区市中心",
    "price": "约220-340元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zaozhuang"
  },
  {
    "id": "zaozhuang_h3",
    "tier": "upscale",
    "name": "当地高端酒店（枣庄市中区）",
    "area": "市中区市中心",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "zaozhuang"
  },
  {
    "id": "zaozhuang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（台儿庄古城）",
    "area": "台儿庄古城内",
    "price": "约550-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "古城",
      "度假"
    ],
    "cityId": "zaozhuang"
  },
  {
    "id": "dongying_h1",
    "tier": "economy",
    "name": "汉庭酒店（东营万达广场）",
    "area": "东营区万达商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "dongying"
  },
  {
    "id": "dongying_h2",
    "tier": "comfort",
    "name": "维也纳酒店（东营）",
    "area": "东营区市中心",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "dongying"
  },
  {
    "id": "dongying_h3",
    "tier": "upscale",
    "name": "东营蓝海国际大饭店",
    "area": "东营区庐山路",
    "price": "约400-650元/晚",
    "note": "本地高端商务酒店，蓝海集团品质，设施成熟",
    "tags": [
      "商务",
      "本地高端"
    ],
    "cityId": "dongying"
  },
  {
    "id": "dongying_h4",
    "tier": "luxury",
    "name": "当地高端酒店（东营东营区）",
    "area": "东营区市中心",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "dongying"
  },
  {
    "id": "yantai_h1",
    "tier": "economy",
    "name": "汉庭酒店（烟台火车站）",
    "area": "芝罘区火车站商圈",
    "price": "约140-220元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yantai"
  },
  {
    "id": "yantai_h2",
    "tier": "comfort",
    "name": "亚朵酒店（烟台滨海广场）",
    "area": "芝罘区滨海广场",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定，近海滨",
    "tags": [
      "连锁"
    ],
    "cityId": "yantai"
  },
  {
    "id": "yantai_h3",
    "tier": "upscale",
    "name": "烟台金海湾酒店",
    "area": "芝罘区海岸路",
    "price": "约450-750元/晚",
    "note": "本地高端海景酒店，近烟台山，观景绝佳",
    "tags": [
      "海景",
      "本地高端"
    ],
    "cityId": "yantai"
  },
  {
    "id": "yantai_h4",
    "tier": "luxury",
    "name": "烟台希尔顿酒店",
    "area": "莱山区滨海中路",
    "price": "约700-1300元/晚",
    "note": "国际五星，海滨度假，设施完善",
    "tags": [
      "五星",
      "海滨"
    ],
    "cityId": "yantai"
  },
  {
    "id": "weifang_h1",
    "tier": "economy",
    "name": "汉庭酒店（潍坊火车站）",
    "area": "潍城区火车站商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "weifang"
  },
  {
    "id": "weifang_h2",
    "tier": "comfort",
    "name": "亚朵酒店（潍坊风筝广场）",
    "area": "奎文区风筝广场",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定，市中心位置",
    "tags": [
      "连锁"
    ],
    "cityId": "weifang"
  },
  {
    "id": "weifang_h3",
    "tier": "upscale",
    "name": "潍坊富华大酒店",
    "area": "奎文区福寿东街",
    "price": "约400-650元/晚",
    "note": "本地高端商务酒店，设施成熟，近富华游乐园",
    "tags": [
      "商务",
      "本地高端"
    ],
    "cityId": "weifang"
  },
  {
    "id": "weifang_h4",
    "tier": "luxury",
    "name": "潍坊蓝海国际大饭店",
    "area": "奎文区东风东街",
    "price": "约600-1100元/晚",
    "note": "本地高端酒店，蓝海集团品质，设施完善",
    "tags": [
      "高端",
      "本地高端"
    ],
    "cityId": "weifang"
  },
  {
    "id": "jining_h1",
    "tier": "economy",
    "name": "汉庭酒店（济宁太白楼）",
    "area": "任城区太白楼商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，市中心出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jining"
  },
  {
    "id": "jining_h2",
    "tier": "comfort",
    "name": "亚朵酒店（济宁万达广场）",
    "area": "任城区万达商圈",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定，商圈便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jining"
  },
  {
    "id": "jining_h3",
    "tier": "upscale",
    "name": "曲阜阙里宾舍",
    "area": "曲阜市阙里街",
    "price": "约450-700元/晚",
    "note": "本地高端文化酒店，近孔庙，儒家文化氛围浓",
    "tags": [
      "文化",
      "本地高端"
    ],
    "cityId": "jining"
  },
  {
    "id": "jining_h4",
    "tier": "luxury",
    "name": "曲阜香格里拉大酒店",
    "area": "曲阜市春秋路",
    "price": "约700-1300元/晚",
    "note": "国际五星，近三孔景区，服务稳定",
    "tags": [
      "五星"
    ],
    "cityId": "jining"
  },
  {
    "id": "taian_h1",
    "tier": "economy",
    "name": "汉庭酒店（泰安火车站）",
    "area": "泰山区火车站商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "taian"
  },
  {
    "id": "taian_h2",
    "tier": "comfort",
    "name": "亚朵酒店（泰安岱庙）",
    "area": "泰山区岱庙商圈",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定，近岱庙",
    "tags": [
      "连锁"
    ],
    "cityId": "taian"
  },
  {
    "id": "taian_h3",
    "tier": "upscale",
    "name": "泰安万达嘉华酒店",
    "area": "泰山区泰山大街",
    "price": "约400-650元/晚",
    "note": "高端商务连锁，设施较新，近万达商圈",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "taian"
  },
  {
    "id": "taian_h4",
    "tier": "luxury",
    "name": "当地高端酒店（泰山景区）",
    "area": "泰山脚下",
    "price": "约600-1200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "山景"
    ],
    "cityId": "taian"
  },
  {
    "id": "weihai_h1",
    "tier": "economy",
    "name": "汉庭酒店（威海幸福门）",
    "area": "环翠区幸福门商圈",
    "price": "约140-220元/晚",
    "note": "经济连锁，近海滨，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "weihai"
  },
  {
    "id": "weihai_h2",
    "tier": "comfort",
    "name": "亚朵酒店（威海国际海水浴场）",
    "area": "高区国际海水浴场",
    "price": "约300-480元/晚",
    "note": "中端连锁，品质稳定，近海水浴场",
    "tags": [
      "连锁",
      "海滨"
    ],
    "cityId": "weihai"
  },
  {
    "id": "weihai_h3",
    "tier": "upscale",
    "name": "威海金海湾国际饭店",
    "area": "高区国际海水浴场",
    "price": "约450-750元/晚",
    "note": "本地高端海景酒店，近海水浴场，观景绝佳",
    "tags": [
      "海景",
      "本地高端"
    ],
    "cityId": "weihai"
  },
  {
    "id": "weihai_h4",
    "tier": "luxury",
    "name": "当地高端海景酒店（威海国际海水浴场）",
    "area": "高区国际海水浴场",
    "price": "约650-1200元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "海景",
      "度假"
    ],
    "cityId": "weihai"
  },
  {
    "id": "rizhao_h1",
    "tier": "economy",
    "name": "汉庭酒店（日照万平口）",
    "area": "东港区万平口商圈",
    "price": "约140-220元/晚",
    "note": "经济连锁，近万平口海滨，出行便利",
    "tags": [
      "连锁",
      "海滨"
    ],
    "cityId": "rizhao"
  },
  {
    "id": "rizhao_h2",
    "tier": "comfort",
    "name": "亚朵酒店（日照灯塔广场）",
    "area": "东港区灯塔广场",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定，近海滨",
    "tags": [
      "连锁"
    ],
    "cityId": "rizhao"
  },
  {
    "id": "rizhao_h3",
    "tier": "upscale",
    "name": "日照岚桥锦江大酒店",
    "area": "东港区山海天",
    "price": "约450-700元/晚",
    "note": "高端商务连锁，近山海天度假区，设施成熟",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "rizhao"
  },
  {
    "id": "rizhao_h4",
    "tier": "luxury",
    "name": "日照喜来登酒店",
    "area": "东港区烟台路",
    "price": "约650-1200元/晚",
    "note": "国际五星，城市地标，服务稳定",
    "tags": [
      "五星"
    ],
    "cityId": "rizhao"
  },
  {
    "id": "linyi_h1",
    "tier": "economy",
    "name": "汉庭酒店（临沂人民广场）",
    "area": "兰山区人民广场",
    "price": "约130-210元/晚",
    "note": "经济连锁，市中心出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "linyi"
  },
  {
    "id": "linyi_h2",
    "tier": "comfort",
    "name": "亚朵酒店（临沂万达广场）",
    "area": "兰山区万达商圈",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定，商圈便利",
    "tags": [
      "连锁"
    ],
    "cityId": "linyi"
  },
  {
    "id": "linyi_h3",
    "tier": "upscale",
    "name": "临沂蓝海国际大饭店",
    "area": "兰山区通达路",
    "price": "约400-650元/晚",
    "note": "本地高端商务酒店，蓝海集团品质，设施成熟",
    "tags": [
      "商务",
      "本地高端"
    ],
    "cityId": "linyi"
  },
  {
    "id": "linyi_h4",
    "tier": "luxury",
    "name": "临沂鲁商铂尔曼大酒店",
    "area": "兰山区北京路",
    "price": "约650-1200元/晚",
    "note": "国际五星，城市地标，服务稳定",
    "tags": [
      "五星"
    ],
    "cityId": "linyi"
  },
  {
    "id": "dezhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（德州火车站）",
    "area": "德城区火车站商圈",
    "price": "约120-190元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "dezhou"
  },
  {
    "id": "dezhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（德州）",
    "area": "德城区市中心",
    "price": "约220-340元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "dezhou"
  },
  {
    "id": "dezhou_h3",
    "tier": "upscale",
    "name": "当地高端酒店（德州德城区）",
    "area": "德城区市中心",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "dezhou"
  },
  {
    "id": "dezhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（德州德城区）",
    "area": "德城区市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "dezhou"
  },
  {
    "id": "liaocheng_h1",
    "tier": "economy",
    "name": "汉庭酒店（聊城东昌湖）",
    "area": "东昌府区东昌湖商圈",
    "price": "约120-190元/晚",
    "note": "经济连锁，近东昌湖，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "liaocheng"
  },
  {
    "id": "liaocheng_h2",
    "tier": "comfort",
    "name": "维也纳酒店（聊城）",
    "area": "东昌府区市中心",
    "price": "约220-340元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "liaocheng"
  },
  {
    "id": "liaocheng_h3",
    "tier": "upscale",
    "name": "聊城阿尔卡迪亚国际温泉酒店",
    "area": "东昌府区湖南路",
    "price": "约400-650元/晚",
    "note": "本地高端温泉酒店，近东昌湖，度假设施完善",
    "tags": [
      "温泉",
      "本地高端"
    ],
    "cityId": "liaocheng"
  },
  {
    "id": "liaocheng_h4",
    "tier": "luxury",
    "name": "当地高端酒店（聊城东昌府区）",
    "area": "东昌府区市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "liaocheng"
  },
  {
    "id": "binzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（滨州万达广场）",
    "area": "滨城区万达商圈",
    "price": "约120-190元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "binzhou"
  },
  {
    "id": "binzhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（滨州）",
    "area": "滨城区市中心",
    "price": "约220-340元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "binzhou"
  },
  {
    "id": "binzhou_h3",
    "tier": "upscale",
    "name": "当地高端酒店（滨州滨城区）",
    "area": "滨城区市中心",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "binzhou"
  },
  {
    "id": "binzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（滨州滨城区）",
    "area": "滨城区市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "binzhou"
  },
  {
    "id": "heze_h1",
    "tier": "economy",
    "name": "汉庭酒店（菏泽火车站）",
    "area": "牡丹区火车站商圈",
    "price": "约120-190元/晚",
    "note": "经济连锁，近火车站，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "heze"
  },
  {
    "id": "heze_h2",
    "tier": "comfort",
    "name": "维也纳酒店（菏泽）",
    "area": "牡丹区市中心",
    "price": "约220-340元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "heze"
  },
  {
    "id": "heze_h3",
    "tier": "upscale",
    "name": "当地高端酒店（菏泽牡丹区）",
    "area": "牡丹区市中心",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "heze"
  },
  {
    "id": "heze_h4",
    "tier": "luxury",
    "name": "当地高端酒店（菏泽牡丹区）",
    "area": "牡丹区市中心",
    "price": "约550-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "heze"
  },
  {
    "id": "zhengzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（郑州二七广场商圈）",
    "area": "二七广场/德化街",
    "price": "约150-240元/晚",
    "note": "经济连锁，近地铁与火车站",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "zhengzhou"
  },
  {
    "id": "zhengzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（郑州二七广场）",
    "area": "二七广场商圈",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zhengzhou"
  },
  {
    "id": "zhengzhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（郑州）",
    "area": "郑东新区CBD",
    "price": "约450-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "zhengzhou"
  },
  {
    "id": "zhengzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（郑东新区CBD）",
    "area": "郑东新区",
    "price": "约700-1300元/晚",
    "note": "郑州高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "zhengzhou"
  },
  {
    "id": "kaifeng_h1",
    "tier": "economy",
    "name": "汉庭酒店（开封鼓楼商圈）",
    "area": "鼓楼/书店街",
    "price": "约130-220元/晚",
    "note": "经济连锁，近夜市与景点",
    "tags": [
      "连锁"
    ],
    "cityId": "kaifeng"
  },
  {
    "id": "kaifeng_h2",
    "tier": "comfort",
    "name": "全季酒店（开封清明上河园）",
    "area": "龙亭湖片区",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "kaifeng"
  },
  {
    "id": "kaifeng_h3",
    "tier": "upscale",
    "name": "开封开元名都大酒店",
    "area": "郑开大道/大梁路",
    "price": "约450-700元/晚",
    "note": "本地高端园林式酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "园林"
    ],
    "cityId": "kaifeng"
  },
  {
    "id": "kaifeng_h4",
    "tier": "luxury",
    "name": "当地高端酒店（开封古城片区）",
    "area": "古城片区",
    "price": "约600-1000元/晚",
    "note": "开封高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "kaifeng"
  },
  {
    "id": "luoyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（洛阳老城十字街）",
    "area": "老城十字街",
    "price": "约140-230元/晚",
    "note": "经济连锁，近夜市与洛邑古城",
    "tags": [
      "连锁"
    ],
    "cityId": "luoyang"
  },
  {
    "id": "luoyang_h2",
    "tier": "comfort",
    "name": "全季酒店（洛阳王城公园）",
    "area": "王城公园商圈",
    "price": "约270-400元/晚",
    "note": "中端连锁，牡丹花会期间建议早订",
    "tags": [
      "连锁"
    ],
    "cityId": "luoyang"
  },
  {
    "id": "luoyang_h3",
    "tier": "upscale",
    "name": "洛阳开元名都大酒店",
    "area": "洛龙区开元大道",
    "price": "约450-700元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "商务"
    ],
    "cityId": "luoyang"
  },
  {
    "id": "luoyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（洛龙/龙门片区）",
    "area": "洛龙区",
    "price": "约650-1200元/晚",
    "note": "洛阳高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "luoyang"
  },
  {
    "id": "pingdingshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（平顶山开源路商圈）",
    "area": "开源路商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "pingdingshan"
  },
  {
    "id": "pingdingshan_h2",
    "tier": "comfort",
    "name": "全季酒店（平顶山矿工路）",
    "area": "矿工路商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "pingdingshan"
  },
  {
    "id": "pingdingshan_h3",
    "tier": "upscale",
    "name": "高档品牌酒店（平顶山新城区）",
    "area": "新城区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "pingdingshan"
  },
  {
    "id": "pingdingshan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（平顶山市中心）",
    "area": "市中心",
    "price": "约600-1000元/晚",
    "note": "平顶山高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "pingdingshan"
  },
  {
    "id": "anyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（安阳火车站商圈）",
    "area": "安阳站商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近火车站",
    "tags": [
      "连锁"
    ],
    "cityId": "anyang"
  },
  {
    "id": "anyang_h2",
    "tier": "comfort",
    "name": "全季酒店（安阳文峰大道）",
    "area": "文峰大道商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "anyang"
  },
  {
    "id": "anyang_h3",
    "tier": "upscale",
    "name": "安阳万达嘉华酒店",
    "area": "文峰区中华路",
    "price": "约400-650元/晚",
    "note": "具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "高端"
    ],
    "cityId": "anyang"
  },
  {
    "id": "anyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（安阳市中心）",
    "area": "市中心",
    "price": "约600-1000元/晚",
    "note": "安阳高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "anyang"
  },
  {
    "id": "hebi_h1",
    "tier": "economy",
    "name": "汉庭酒店（鹤壁淇滨区九州路）",
    "area": "淇滨区九州路",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "hebi"
  },
  {
    "id": "hebi_h2",
    "tier": "comfort",
    "name": "全季酒店（鹤壁市政府商圈）",
    "area": "淇滨区市政府商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "hebi"
  },
  {
    "id": "xinxiang_h1",
    "tier": "economy",
    "name": "汉庭酒店（新乡火车站商圈）",
    "area": "新乡站商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近火车站",
    "tags": [
      "连锁"
    ],
    "cityId": "xinxiang"
  },
  {
    "id": "xinxiang_h2",
    "tier": "comfort",
    "name": "全季酒店（新乡平原路）",
    "area": "平原路商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xinxiang"
  },
  {
    "id": "xinxiang_h3",
    "tier": "upscale",
    "name": "新乡开元名都大酒店",
    "area": "平原路/市政府片区",
    "price": "约400-650元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "商务"
    ],
    "cityId": "xinxiang"
  },
  {
    "id": "xinxiang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（新乡市中心）",
    "area": "市中心",
    "price": "约600-1000元/晚",
    "note": "新乡高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "xinxiang"
  },
  {
    "id": "jiaozuo_h1",
    "tier": "economy",
    "name": "汉庭酒店（焦作解放路商圈）",
    "area": "解放路商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jiaozuo"
  },
  {
    "id": "jiaozuo_h2",
    "tier": "comfort",
    "name": "全季酒店（焦作民主路）",
    "area": "民主路商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jiaozuo"
  },
  {
    "id": "jiaozuo_h3",
    "tier": "upscale",
    "name": "焦作三维戴斯酒店",
    "area": "解放区民主路",
    "price": "约400-650元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "商务"
    ],
    "cityId": "jiaozuo"
  },
  {
    "id": "jiaozuo_h4",
    "tier": "luxury",
    "name": "当地高端酒店（云台山/市区）",
    "area": "云台山景区或市区",
    "price": "约600-1000元/晚",
    "note": "焦作高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "度假"
    ],
    "cityId": "jiaozuo"
  },
  {
    "id": "puyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（濮阳中原路商圈）",
    "area": "华龙区中原路",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "puyang"
  },
  {
    "id": "puyang_h2",
    "tier": "comfort",
    "name": "全季酒店（濮阳市政府商圈）",
    "area": "华龙区市政府商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "puyang"
  },
  {
    "id": "xuchang_h1",
    "tier": "economy",
    "name": "汉庭酒店（许昌春秋广场商圈）",
    "area": "春秋广场商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近曹魏古城",
    "tags": [
      "连锁"
    ],
    "cityId": "xuchang"
  },
  {
    "id": "xuchang_h2",
    "tier": "comfort",
    "name": "全季酒店（许昌曹魏古城）",
    "area": "曹魏古城片区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xuchang"
  },
  {
    "id": "xuchang_h3",
    "tier": "upscale",
    "name": "高档品牌酒店（许昌东城区）",
    "area": "东城区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "xuchang"
  },
  {
    "id": "xuchang_h4",
    "tier": "luxury",
    "name": "许昌三鼎华悦大酒店",
    "area": "魏都区七一路",
    "price": "约600-1000元/晚",
    "note": "本地高端酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "xuchang"
  },
  {
    "id": "luohe_h1",
    "tier": "economy",
    "name": "汉庭酒店（漯河交通路商圈）",
    "area": "交通路商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "luohe"
  },
  {
    "id": "luohe_h2",
    "tier": "comfort",
    "name": "全季酒店（漯河市源汇区）",
    "area": "源汇区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "luohe"
  },
  {
    "id": "sanmenxia_h1",
    "tier": "economy",
    "name": "汉庭酒店（三门峡市区商圈）",
    "area": "湖滨区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "sanmenxia"
  },
  {
    "id": "sanmenxia_h2",
    "tier": "comfort",
    "name": "全季酒店（三门峡天鹅湖）",
    "area": "天鹅湖片区",
    "price": "约250-380元/晚",
    "note": "中端连锁，观天鹅季建议早订",
    "tags": [
      "连锁"
    ],
    "cityId": "sanmenxia"
  },
  {
    "id": "sanmenxia_h3",
    "tier": "upscale",
    "name": "三门峡天鹅湖国际大酒店",
    "area": "天鹅湖片区",
    "price": "约400-650元/晚",
    "note": "本地高端酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "度假"
    ],
    "cityId": "sanmenxia"
  },
  {
    "id": "sanmenxia_h4",
    "tier": "luxury",
    "name": "当地高端酒店（三门峡市中心）",
    "area": "市中心",
    "price": "约600-1000元/晚",
    "note": "三门峡高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "sanmenxia"
  },
  {
    "id": "nanyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（南阳火车站商圈）",
    "area": "南阳站商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近火车站",
    "tags": [
      "连锁"
    ],
    "cityId": "nanyang"
  },
  {
    "id": "nanyang_h2",
    "tier": "comfort",
    "name": "全季酒店（南阳白河片区）",
    "area": "白河片区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "nanyang"
  },
  {
    "id": "nanyang_h3",
    "tier": "upscale",
    "name": "南阳建业森林半岛假日酒店",
    "area": "宛城区白河大道",
    "price": "约450-700元/晚",
    "note": "具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "度假"
    ],
    "cityId": "nanyang"
  },
  {
    "id": "nanyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（南阳市中心）",
    "area": "市中心",
    "price": "约600-1100元/晚",
    "note": "南阳高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "nanyang"
  },
  {
    "id": "shangqiu_h1",
    "tier": "economy",
    "name": "汉庭酒店（商丘古城商圈）",
    "area": "睢阳区古城商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近古城",
    "tags": [
      "连锁"
    ],
    "cityId": "shangqiu"
  },
  {
    "id": "shangqiu_h2",
    "tier": "comfort",
    "name": "全季酒店（商丘神火大道）",
    "area": "神火大道商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "shangqiu"
  },
  {
    "id": "shangqiu_h3",
    "tier": "upscale",
    "name": "高档品牌酒店（商丘日月湖片区）",
    "area": "日月湖片区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "shangqiu"
  },
  {
    "id": "shangqiu_h4",
    "tier": "luxury",
    "name": "当地高端酒店（商丘市中心）",
    "area": "市中心",
    "price": "约600-1000元/晚",
    "note": "商丘高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "shangqiu"
  },
  {
    "id": "xinyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（信阳火车站商圈）",
    "area": "信阳站商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近火车站",
    "tags": [
      "连锁"
    ],
    "cityId": "xinyang"
  },
  {
    "id": "xinyang_h2",
    "tier": "comfort",
    "name": "全季酒店（信阳南湾湖）",
    "area": "南湾湖片区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xinyang"
  },
  {
    "id": "xinyang_h3",
    "tier": "upscale",
    "name": "高档品牌酒店（信阳羊山新区）",
    "area": "羊山新区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "xinyang"
  },
  {
    "id": "xinyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（南湾湖/鸡公山）",
    "area": "南湾湖或鸡公山",
    "price": "约600-1100元/晚",
    "note": "信阳高端度假酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "度假"
    ],
    "cityId": "xinyang"
  },
  {
    "id": "zhoukou_h1",
    "tier": "economy",
    "name": "汉庭酒店（周口市区商圈）",
    "area": "川汇区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "zhoukou"
  },
  {
    "id": "zhoukou_h2",
    "tier": "comfort",
    "name": "全季酒店（周口沙颍河片区）",
    "area": "沙颍河片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zhoukou"
  },
  {
    "id": "zhumadian_h1",
    "tier": "economy",
    "name": "汉庭酒店（驻马店火车站商圈）",
    "area": "驻马店站商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近火车站",
    "tags": [
      "连锁"
    ],
    "cityId": "zhumadian"
  },
  {
    "id": "zhumadian_h2",
    "tier": "comfort",
    "name": "全季酒店（驻马店天中片区）",
    "area": "天中片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zhumadian"
  },
  {
    "id": "jiyuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（济源市区商圈）",
    "area": "沁园片区",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jiyuan"
  },
  {
    "id": "jiyuan_h2",
    "tier": "comfort",
    "name": "全季酒店（济源市政府商圈）",
    "area": "市政府商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jiyuan"
  },
  {
    "id": "wuhan_h1",
    "tier": "economy",
    "name": "汉庭酒店（武汉江汉路商圈）",
    "area": "江汉路/江滩",
    "price": "约160-260元/晚",
    "note": "经济连锁，近地铁与江滩",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "wuhan"
  },
  {
    "id": "wuhan_h2",
    "tier": "comfort",
    "name": "全季酒店（武汉江汉路步行街）",
    "area": "江汉路步行街",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "wuhan"
  },
  {
    "id": "wuhan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（武汉）",
    "area": "武昌/汉口商圈",
    "price": "约450-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "wuhan"
  },
  {
    "id": "wuhan_h4",
    "tier": "luxury",
    "name": "武汉汉口泛海喜来登大酒店",
    "area": "江汉区泛海CBD",
    "price": "约700-1300元/晚",
    "note": "具体门店与价格以预订平台实时为准",
    "tags": [
      "五星",
      "商务"
    ],
    "cityId": "wuhan"
  },
  {
    "id": "yichang_h1",
    "tier": "economy",
    "name": "汉庭酒店（宜昌CBD商圈）",
    "area": "CBD商圈",
    "price": "约130-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "yichang"
  },
  {
    "id": "yichang_h2",
    "tier": "comfort",
    "name": "全季酒店（宜昌滨江片区）",
    "area": "滨江片区",
    "price": "约260-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yichang"
  },
  {
    "id": "yichang_h3",
    "tier": "upscale",
    "name": "宜昌万达嘉华酒店",
    "area": "伍家岗区沿江大道",
    "price": "约450-700元/晚",
    "note": "具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "商务"
    ],
    "cityId": "yichang"
  },
  {
    "id": "yichang_h4",
    "tier": "luxury",
    "name": "宜昌均瑶锦江国际大酒店",
    "area": "西陵区云集路",
    "price": "约600-1100元/晚",
    "note": "本地高端酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yichang"
  },
  {
    "id": "xiangyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（襄阳古城商圈）",
    "area": "襄城区古城商圈",
    "price": "约130-220元/晚",
    "note": "经济连锁，近古城",
    "tags": [
      "连锁"
    ],
    "cityId": "xiangyang"
  },
  {
    "id": "xiangyang_h2",
    "tier": "comfort",
    "name": "全季酒店（襄阳北街）",
    "area": "北街片区",
    "price": "约260-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xiangyang"
  },
  {
    "id": "xiangyang_h3",
    "tier": "upscale",
    "name": "襄阳万达嘉华酒店",
    "area": "樊城区长虹路",
    "price": "约400-650元/晚",
    "note": "具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "商务"
    ],
    "cityId": "xiangyang"
  },
  {
    "id": "xiangyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（襄阳市中心）",
    "area": "市中心",
    "price": "约600-1100元/晚",
    "note": "襄阳高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "xiangyang"
  },
  {
    "id": "huangshi_h1",
    "tier": "economy",
    "name": "汉庭酒店（黄石市区商圈）",
    "area": "黄石港区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "huangshi"
  },
  {
    "id": "huangshi_h2",
    "tier": "comfort",
    "name": "全季酒店（黄石磁湖片区）",
    "area": "磁湖片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "huangshi"
  },
  {
    "id": "huangshi_h3",
    "tier": "upscale",
    "name": "高档品牌酒店（黄石团城山）",
    "area": "团城山片区",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "huangshi"
  },
  {
    "id": "huangshi_h4",
    "tier": "luxury",
    "name": "黄石托尼洛·兰博基尼酒店",
    "area": "磁湖片区",
    "price": "约600-1100元/晚",
    "note": "本地高端酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "度假"
    ],
    "cityId": "huangshi"
  },
  {
    "id": "shiyan_h1",
    "tier": "economy",
    "name": "汉庭酒店（十堰市区商圈）",
    "area": "张湾区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "shiyan"
  },
  {
    "id": "shiyan_h2",
    "tier": "comfort",
    "name": "全季酒店（十堰张湾）",
    "area": "张湾区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "shiyan"
  },
  {
    "id": "shiyan_h3",
    "tier": "upscale",
    "name": "十堰万达嘉华酒店",
    "area": "张湾区北京路",
    "price": "约400-650元/晚",
    "note": "具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "商务"
    ],
    "cityId": "shiyan"
  },
  {
    "id": "shiyan_h4",
    "tier": "luxury",
    "name": "武当山建国饭店",
    "area": "武当山特区",
    "price": "约600-1100元/晚",
    "note": "本地高端度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "度假"
    ],
    "cityId": "shiyan"
  },
  {
    "id": "jingzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（荆州古城商圈）",
    "area": "荆州区古城商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近古城",
    "tags": [
      "连锁"
    ],
    "cityId": "jingzhou"
  },
  {
    "id": "jingzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（荆州东门）",
    "area": "东门片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jingzhou"
  },
  {
    "id": "jingzhou_h3",
    "tier": "upscale",
    "name": "荆州万达嘉华酒店",
    "area": "荆州区荆沙大道",
    "price": "约400-650元/晚",
    "note": "具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "商务"
    ],
    "cityId": "jingzhou"
  },
  {
    "id": "jingzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（荆州市中心）",
    "area": "市中心",
    "price": "约600-1000元/晚",
    "note": "荆州高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jingzhou"
  },
  {
    "id": "jingmen_h1",
    "tier": "economy",
    "name": "汉庭酒店（荆门市区商圈）",
    "area": "东宝区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "jingmen"
  },
  {
    "id": "jingmen_h2",
    "tier": "comfort",
    "name": "全季酒店（荆门象山片区）",
    "area": "象山片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "jingmen"
  },
  {
    "id": "ezhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（鄂州市区商圈）",
    "area": "鄂城区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "ezhou"
  },
  {
    "id": "ezhou_h2",
    "tier": "comfort",
    "name": "全季酒店（鄂州西山片区）",
    "area": "西山片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "ezhou"
  },
  {
    "id": "xiaogan_h1",
    "tier": "economy",
    "name": "汉庭酒店（孝感市区商圈）",
    "area": "孝南区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "xiaogan"
  },
  {
    "id": "xiaogan_h2",
    "tier": "comfort",
    "name": "全季酒店（孝感槐荫片区）",
    "area": "槐荫片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xiaogan"
  },
  {
    "id": "huanggang_h1",
    "tier": "economy",
    "name": "汉庭酒店（黄冈市区商圈）",
    "area": "黄州区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "huanggang"
  },
  {
    "id": "huanggang_h2",
    "tier": "comfort",
    "name": "全季酒店（黄冈东坡赤壁）",
    "area": "东坡赤壁片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "huanggang"
  },
  {
    "id": "xianning_h1",
    "tier": "economy",
    "name": "汉庭酒店（咸宁市区商圈）",
    "area": "咸安区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "xianning"
  },
  {
    "id": "xianning_h2",
    "tier": "comfort",
    "name": "全季酒店（咸宁潜山片区）",
    "area": "潜山片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xianning"
  },
  {
    "id": "xianning_h3",
    "tier": "upscale",
    "name": "咸宁碧桂园凤凰温泉酒店",
    "area": "咸安区温泉区",
    "price": "约450-700元/晚",
    "note": "本地高端温泉酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "温泉"
    ],
    "cityId": "xianning"
  },
  {
    "id": "xianning_h4",
    "tier": "luxury",
    "name": "当地高端酒店（咸宁市中心）",
    "area": "市中心",
    "price": "约600-1000元/晚",
    "note": "咸宁高端酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "xianning"
  },
  {
    "id": "suizhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（随州市区商圈）",
    "area": "曾都区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "suizhou"
  },
  {
    "id": "suizhou_h2",
    "tier": "comfort",
    "name": "全季酒店（随州白云湖片区）",
    "area": "白云湖片区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "suizhou"
  },
  {
    "id": "enshi_h1",
    "tier": "economy",
    "name": "汉庭酒店（恩施市区商圈）",
    "area": "恩施市商圈",
    "price": "约130-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "enshi"
  },
  {
    "id": "enshi_h2",
    "tier": "comfort",
    "name": "全季酒店（恩施清江片区）",
    "area": "清江片区",
    "price": "约260-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "enshi"
  },
  {
    "id": "enshi_h3",
    "tier": "upscale",
    "name": "恩施奥山雅阁酒店",
    "area": "恩施市",
    "price": "约400-650元/晚",
    "note": "本地高端酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "商务"
    ],
    "cityId": "enshi"
  },
  {
    "id": "enshi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（恩施大峡谷/市区）",
    "area": "恩施大峡谷或市区",
    "price": "约600-1100元/晚",
    "note": "恩施高端度假酒店档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "度假"
    ],
    "cityId": "enshi"
  },
  {
    "id": "zhuzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（株洲神农城商圈）",
    "area": "天元区神农城",
    "price": "约130-220元/晚",
    "note": "经济连锁，近神农城，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "zhuzhou"
  },
  {
    "id": "zhuzhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（株洲天元区）",
    "area": "天元区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "zhuzhou"
  },
  {
    "id": "zhuzhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（株洲天元区）",
    "area": "天元区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "zhuzhou"
  },
  {
    "id": "zhuzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（神农城商圈）",
    "area": "天元区神农城",
    "price": "约600-1000元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "zhuzhou"
  },
  {
    "id": "xiangtan_h1",
    "tier": "economy",
    "name": "汉庭酒店（湘潭建设路口商圈）",
    "area": "岳塘区建设路口",
    "price": "约120-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "xiangtan"
  },
  {
    "id": "xiangtan_h2",
    "tier": "comfort",
    "name": "全季酒店（湘潭市中心）",
    "area": "市中心商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "xiangtan"
  },
  {
    "id": "xiangtan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（湘潭）",
    "area": "岳塘区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "xiangtan"
  },
  {
    "id": "xiangtan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（岳塘区商圈）",
    "area": "岳塘区",
    "price": "约550-950元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "xiangtan"
  },
  {
    "id": "hengyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（衡阳解放路商圈）",
    "area": "石鼓区解放路",
    "price": "约120-210元/晚",
    "note": "经济连锁，近商圈，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "hengyang"
  },
  {
    "id": "hengyang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（衡阳蒸湘区）",
    "area": "蒸湘区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "hengyang"
  },
  {
    "id": "hengyang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（衡阳）",
    "area": "蒸湘区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "hengyang"
  },
  {
    "id": "hengyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（蒸湘区商圈）",
    "area": "蒸湘区",
    "price": "约550-950元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "hengyang"
  },
  {
    "id": "shaoyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（邵阳大祥区）",
    "area": "大祥区",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "shaoyang"
  },
  {
    "id": "shaoyang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（邵阳红旗路）",
    "area": "大祥区红旗路",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "shaoyang"
  },
  {
    "id": "shaoyang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（邵阳）",
    "area": "大祥区商圈",
    "price": "约360-560元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "shaoyang"
  },
  {
    "id": "shaoyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（邵阳市中心）",
    "area": "大祥区",
    "price": "约500-900元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "shaoyang"
  },
  {
    "id": "yueyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（岳阳岳阳楼商圈）",
    "area": "岳阳楼区",
    "price": "约130-220元/晚",
    "note": "经济连锁，近岳阳楼，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "yueyang"
  },
  {
    "id": "yueyang_h2",
    "tier": "comfort",
    "name": "全季酒店（岳阳市中心）",
    "area": "市中心商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "yueyang"
  },
  {
    "id": "yueyang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（岳阳）",
    "area": "岳阳楼区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "yueyang"
  },
  {
    "id": "yueyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（南湖商圈）",
    "area": "南湖新区",
    "price": "约550-950元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yueyang"
  },
  {
    "id": "changde_h1",
    "tier": "economy",
    "name": "汉庭酒店（常德武陵区）",
    "area": "武陵区",
    "price": "约120-210元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "changde"
  },
  {
    "id": "changde_h2",
    "tier": "comfort",
    "name": "维也纳酒店（常德柳叶湖）",
    "area": "武陵区柳叶湖",
    "price": "约240-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "changde"
  },
  {
    "id": "changde_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（常德）",
    "area": "武陵区商圈",
    "price": "约370-560元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "changde"
  },
  {
    "id": "changde_h4",
    "tier": "luxury",
    "name": "当地高端酒店（柳叶湖商圈）",
    "area": "柳叶湖畔",
    "price": "约550-950元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "changde"
  },
  {
    "id": "zhangjiajie_h1",
    "tier": "economy",
    "name": "汉庭酒店（张家界永定区）",
    "area": "永定区",
    "price": "约140-240元/晚",
    "note": "经济连锁，近天门山索道站",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "zhangjiajie"
  },
  {
    "id": "zhangjiajie_h2",
    "tier": "comfort",
    "name": "维也纳酒店（张家界武陵源）",
    "area": "武陵源区",
    "price": "约280-420元/晚",
    "note": "中端连锁，近森林公园入口",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "zhangjiajie"
  },
  {
    "id": "zhangjiajie_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（张家界）",
    "area": "永定区商圈",
    "price": "约420-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "zhangjiajie"
  },
  {
    "id": "zhangjiajie_h4",
    "tier": "luxury",
    "name": "张家界京武铂尔曼酒店",
    "area": "武陵源区",
    "price": "约700-1300元/晚",
    "note": "国际五星，近武陵源景区",
    "tags": [
      "五星",
      "度假"
    ],
    "cityId": "zhangjiajie"
  },
  {
    "id": "yiyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（益阳赫山区）",
    "area": "赫山区",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "yiyang"
  },
  {
    "id": "yiyang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（益阳桃花仑）",
    "area": "赫山区桃花仑",
    "price": "约230-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "yiyang"
  },
  {
    "id": "yiyang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（益阳）",
    "area": "赫山区商圈",
    "price": "约360-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "yiyang"
  },
  {
    "id": "yiyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（益阳市中心）",
    "area": "赫山区",
    "price": "约500-900元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yiyang"
  },
  {
    "id": "chenzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（郴州北湖区）",
    "area": "北湖区",
    "price": "约120-210元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "chenzhou"
  },
  {
    "id": "chenzhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（郴州五岭广场）",
    "area": "北湖区五岭广场",
    "price": "约240-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "chenzhou"
  },
  {
    "id": "chenzhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（郴州）",
    "area": "北湖区商圈",
    "price": "约370-560元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "chenzhou"
  },
  {
    "id": "chenzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（北湖区商圈）",
    "area": "北湖区",
    "price": "约550-950元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "chenzhou"
  },
  {
    "id": "yongzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（永州零陵区）",
    "area": "零陵区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近零陵古城",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "yongzhou"
  },
  {
    "id": "yongzhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（永州冷水滩）",
    "area": "冷水滩区",
    "price": "约230-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "yongzhou"
  },
  {
    "id": "yongzhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（永州）",
    "area": "冷水滩区商圈",
    "price": "约360-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "yongzhou"
  },
  {
    "id": "yongzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（冷水滩区）",
    "area": "冷水滩区",
    "price": "约500-900元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yongzhou"
  },
  {
    "id": "huaihua_h1",
    "tier": "economy",
    "name": "汉庭酒店（怀化鹤城区）",
    "area": "鹤城区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近火车站",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "huaihua"
  },
  {
    "id": "huaihua_h2",
    "tier": "comfort",
    "name": "维也纳酒店（怀化迎丰路）",
    "area": "鹤城区迎丰路",
    "price": "约230-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "huaihua"
  },
  {
    "id": "huaihua_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（怀化）",
    "area": "鹤城区商圈",
    "price": "约360-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "huaihua"
  },
  {
    "id": "huaihua_h4",
    "tier": "luxury",
    "name": "当地高端酒店（鹤城区商圈）",
    "area": "鹤城区",
    "price": "约500-900元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "huaihua"
  },
  {
    "id": "loudi_h1",
    "tier": "economy",
    "name": "汉庭酒店（娄底娄星区）",
    "area": "娄星区",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "loudi"
  },
  {
    "id": "loudi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（娄底长青街）",
    "area": "娄星区长青街",
    "price": "约230-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "loudi"
  },
  {
    "id": "loudi_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（娄底）",
    "area": "娄星区商圈",
    "price": "约360-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "loudi"
  },
  {
    "id": "loudi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（娄星区商圈）",
    "area": "娄星区",
    "price": "约500-900元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "loudi"
  },
  {
    "id": "xiangxi_h1",
    "tier": "economy",
    "name": "汉庭酒店（吉首乾州古城）",
    "area": "吉首市乾州",
    "price": "约130-220元/晚",
    "note": "经济连锁，近乾州古城",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "xiangxi"
  },
  {
    "id": "xiangxi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（凤凰古城）",
    "area": "凤凰县",
    "price": "约260-400元/晚",
    "note": "中端连锁，近古城",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "xiangxi"
  },
  {
    "id": "xiangxi_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（吉首）",
    "area": "吉首市商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "xiangxi"
  },
  {
    "id": "xiangxi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（凤凰沱江畔）",
    "area": "凤凰古城沱江边",
    "price": "约600-1200元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "江景"
    ],
    "cityId": "xiangxi"
  },
  {
    "id": "shenzhen_h1",
    "tier": "economy",
    "name": "汉庭酒店（深圳福田CBD）",
    "area": "福田区",
    "price": "约200-320元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "shenzhen"
  },
  {
    "id": "shenzhen_h2",
    "tier": "comfort",
    "name": "全季酒店（深圳市民中心）",
    "area": "福田中心区",
    "price": "约380-550元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "shenzhen"
  },
  {
    "id": "shenzhen_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（深圳福田）",
    "area": "福田区商圈",
    "price": "约550-800元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "shenzhen"
  },
  {
    "id": "shenzhen_h4",
    "tier": "luxury",
    "name": "深圳福田香格里拉大酒店",
    "area": "福田中心区",
    "price": "约900-1600元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星",
      "商务"
    ],
    "cityId": "shenzhen"
  },
  {
    "id": "zhuhai_h1",
    "tier": "economy",
    "name": "汉庭酒店（珠海香洲）",
    "area": "香洲区",
    "price": "约180-280元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "zhuhai"
  },
  {
    "id": "zhuhai_h2",
    "tier": "comfort",
    "name": "全季酒店（珠海情侣路）",
    "area": "香洲区情侣路",
    "price": "约320-480元/晚",
    "note": "中端连锁，近海滨",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "zhuhai"
  },
  {
    "id": "zhuhai_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（珠海香洲）",
    "area": "香洲区商圈",
    "price": "约480-700元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "zhuhai"
  },
  {
    "id": "zhuhai_h4",
    "tier": "luxury",
    "name": "珠海长隆横琴湾酒店",
    "area": "横琴新区",
    "price": "约900-1800元/晚",
    "note": "长隆度假区五星，亲子度假",
    "tags": [
      "五星",
      "度假"
    ],
    "cityId": "zhuhai"
  },
  {
    "id": "shantou_h1",
    "tier": "economy",
    "name": "汉庭酒店（汕头金平区）",
    "area": "金平区",
    "price": "约150-250元/晚",
    "note": "经济连锁，近小公园",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "shantou"
  },
  {
    "id": "shantou_h2",
    "tier": "comfort",
    "name": "全季酒店（汕头小公园）",
    "area": "金平区小公园",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "shantou"
  },
  {
    "id": "shantou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（汕头）",
    "area": "龙湖区商圈",
    "price": "约420-620元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "shantou"
  },
  {
    "id": "shantou_h4",
    "tier": "luxury",
    "name": "汕头龙光喜来登酒店",
    "area": "龙湖区",
    "price": "约700-1300元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星",
      "商务"
    ],
    "cityId": "shantou"
  },
  {
    "id": "foshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（佛山祖庙商圈）",
    "area": "禅城区祖庙",
    "price": "约160-260元/晚",
    "note": "经济连锁，近地铁祖庙站",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "foshan"
  },
  {
    "id": "foshan_h2",
    "tier": "comfort",
    "name": "全季酒店（佛山禅城）",
    "area": "禅城区",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "foshan"
  },
  {
    "id": "foshan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（佛山）",
    "area": "禅城区商圈",
    "price": "约450-650元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "foshan"
  },
  {
    "id": "foshan_h4",
    "tier": "luxury",
    "name": "佛山保利洲际酒店",
    "area": "南海千灯湖",
    "price": "约700-1300元/晚",
    "note": "国际五星，近千灯湖",
    "tags": [
      "五星",
      "商务"
    ],
    "cityId": "foshan"
  },
  {
    "id": "shaoguan_h1",
    "tier": "economy",
    "name": "汉庭酒店（韶关浈江区）",
    "area": "浈江区",
    "price": "约130-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "shaoguan"
  },
  {
    "id": "shaoguan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（韶关风采楼）",
    "area": "浈江区风采楼",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "shaoguan"
  },
  {
    "id": "shaoguan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（韶关）",
    "area": "浈江区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "shaoguan"
  },
  {
    "id": "shaoguan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（浈江区商圈）",
    "area": "浈江区",
    "price": "约550-950元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "shaoguan"
  },
  {
    "id": "zhanjiang_h1",
    "tier": "economy",
    "name": "汉庭酒店（湛江赤坎区）",
    "area": "赤坎区",
    "price": "约140-230元/晚",
    "note": "经济连锁，近老街",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "zhanjiang"
  },
  {
    "id": "zhanjiang_h2",
    "tier": "comfort",
    "name": "全季酒店（湛江霞山）",
    "area": "霞山区",
    "price": "约270-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "zhanjiang"
  },
  {
    "id": "zhanjiang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（湛江）",
    "area": "霞山区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "zhanjiang"
  },
  {
    "id": "zhanjiang_h4",
    "tier": "luxury",
    "name": "湛江皇冠假日酒店",
    "area": "霞山区",
    "price": "约600-1100元/晚",
    "note": "国际五星，近海滨",
    "tags": [
      "五星",
      "商务"
    ],
    "cityId": "zhanjiang"
  },
  {
    "id": "zhaoqing_h1",
    "tier": "economy",
    "name": "汉庭酒店（肇庆端州）",
    "area": "端州区",
    "price": "约140-230元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "zhaoqing"
  },
  {
    "id": "zhaoqing_h2",
    "tier": "comfort",
    "name": "全季酒店（肇庆七星岩）",
    "area": "端州区星湖",
    "price": "约270-400元/晚",
    "note": "中端连锁，近七星岩",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "zhaoqing"
  },
  {
    "id": "zhaoqing_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（肇庆）",
    "area": "端州区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "zhaoqing"
  },
  {
    "id": "zhaoqing_h4",
    "tier": "luxury",
    "name": "肇庆奥威斯酒店",
    "area": "端州星湖畔",
    "price": "约600-1200元/晚",
    "note": "当地高端，近七星岩",
    "tags": [
      "高端",
      "湖景"
    ],
    "cityId": "zhaoqing"
  },
  {
    "id": "jiangmen_h1",
    "tier": "economy",
    "name": "汉庭酒店（江门蓬江区）",
    "area": "蓬江区",
    "price": "约140-230元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "jiangmen"
  },
  {
    "id": "jiangmen_h2",
    "tier": "comfort",
    "name": "全季酒店（江门万达）",
    "area": "蓬江区万达",
    "price": "约270-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "jiangmen"
  },
  {
    "id": "jiangmen_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（江门）",
    "area": "蓬江区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "jiangmen"
  },
  {
    "id": "jiangmen_h4",
    "tier": "luxury",
    "name": "江门万达嘉华酒店",
    "area": "蓬江区",
    "price": "约600-1100元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星",
      "商务"
    ],
    "cityId": "jiangmen"
  },
  {
    "id": "maoming_h1",
    "tier": "economy",
    "name": "汉庭酒店（茂名茂南区）",
    "area": "茂南区",
    "price": "约130-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "maoming"
  },
  {
    "id": "maoming_h2",
    "tier": "comfort",
    "name": "维也纳酒店（茂名市区）",
    "area": "茂南区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "maoming"
  },
  {
    "id": "maoming_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（茂名）",
    "area": "茂南区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "maoming"
  },
  {
    "id": "maoming_h4",
    "tier": "luxury",
    "name": "当地高端酒店（电白海滨）",
    "area": "电白区海滨",
    "price": "约550-1000元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "海景"
    ],
    "cityId": "maoming"
  },
  {
    "id": "huizhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（惠州西湖商圈）",
    "area": "惠城区西湖",
    "price": "约150-250元/晚",
    "note": "经济连锁，近西湖",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "huizhou"
  },
  {
    "id": "huizhou_h2",
    "tier": "comfort",
    "name": "全季酒店（惠州惠城）",
    "area": "惠城区",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "huizhou"
  },
  {
    "id": "huizhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（惠州）",
    "area": "惠城区商圈",
    "price": "约420-620元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "huizhou"
  },
  {
    "id": "huizhou_h4",
    "tier": "luxury",
    "name": "惠州金海湾喜来登度假酒店",
    "area": "惠东巽寮湾",
    "price": "约800-1500元/晚",
    "note": "国际五星，海滨度假",
    "tags": [
      "五星",
      "度假"
    ],
    "cityId": "huizhou"
  },
  {
    "id": "meizhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（梅州梅江区）",
    "area": "梅江区",
    "price": "约130-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "meizhou"
  },
  {
    "id": "meizhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（梅州江南）",
    "area": "梅江区江南",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "meizhou"
  },
  {
    "id": "meizhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（梅州）",
    "area": "梅江区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "meizhou"
  },
  {
    "id": "meizhou_h4",
    "tier": "luxury",
    "name": "梅州客天下国际大酒店",
    "area": "梅江区客天下",
    "price": "约500-900元/晚",
    "note": "当地高端，客家文化主题",
    "tags": [
      "高端",
      "度假"
    ],
    "cityId": "meizhou"
  },
  {
    "id": "shanwei_h1",
    "tier": "economy",
    "name": "汉庭酒店（汕尾城区）",
    "area": "城区",
    "price": "约130-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "shanwei"
  },
  {
    "id": "shanwei_h2",
    "tier": "comfort",
    "name": "维也纳酒店（汕尾二马路）",
    "area": "城区二马路",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "shanwei"
  },
  {
    "id": "shanwei_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（汕尾）",
    "area": "城区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "shanwei"
  },
  {
    "id": "shanwei_h4",
    "tier": "luxury",
    "name": "当地高端酒店（红海湾海滨）",
    "area": "红海湾",
    "price": "约550-1000元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "海景"
    ],
    "cityId": "shanwei"
  },
  {
    "id": "heyuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（河源源城区）",
    "area": "源城区",
    "price": "约130-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "heyuan"
  },
  {
    "id": "heyuan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（河源太平古街）",
    "area": "源城区太平古街",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "heyuan"
  },
  {
    "id": "heyuan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（河源）",
    "area": "源城区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "heyuan"
  },
  {
    "id": "heyuan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（万绿湖畔）",
    "area": "万绿湖畔",
    "price": "约550-1000元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "湖景"
    ],
    "cityId": "heyuan"
  },
  {
    "id": "yangjiang_h1",
    "tier": "economy",
    "name": "汉庭酒店（阳江江城区）",
    "area": "江城区",
    "price": "约130-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "yangjiang"
  },
  {
    "id": "yangjiang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（阳江市区）",
    "area": "江城区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "yangjiang"
  },
  {
    "id": "yangjiang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阳江）",
    "area": "江城区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "yangjiang"
  },
  {
    "id": "yangjiang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（海陵岛大角湾）",
    "area": "海陵岛",
    "price": "约600-1200元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "海景"
    ],
    "cityId": "yangjiang"
  },
  {
    "id": "qingyuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（清远清城区）",
    "area": "清城区",
    "price": "约130-220元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "qingyuan"
  },
  {
    "id": "qingyuan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（清远北江）",
    "area": "清城区北江",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "qingyuan"
  },
  {
    "id": "qingyuan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（清远）",
    "area": "清城区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "qingyuan"
  },
  {
    "id": "qingyuan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（清城区）",
    "area": "清城区",
    "price": "约550-1000元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "qingyuan"
  },
  {
    "id": "dongguan_h1",
    "tier": "economy",
    "name": "汉庭酒店（东莞南城）",
    "area": "南城街道",
    "price": "约160-260元/晚",
    "note": "经济连锁，近地铁",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "dongguan"
  },
  {
    "id": "dongguan_h2",
    "tier": "comfort",
    "name": "全季酒店（东莞鸿福路）",
    "area": "南城鸿福路",
    "price": "约300-450元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "dongguan"
  },
  {
    "id": "dongguan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（东莞）",
    "area": "南城商圈",
    "price": "约450-650元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "dongguan"
  },
  {
    "id": "dongguan_h4",
    "tier": "luxury",
    "name": "东莞松山湖凯悦酒店",
    "area": "松山湖",
    "price": "约800-1500元/晚",
    "note": "国际五星，近松山湖",
    "tags": [
      "五星",
      "度假"
    ],
    "cityId": "dongguan"
  },
  {
    "id": "zhongshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（中山石岐）",
    "area": "石岐街道",
    "price": "约150-250元/晚",
    "note": "经济连锁，近孙文西路",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "zhongshan"
  },
  {
    "id": "zhongshan_h2",
    "tier": "comfort",
    "name": "全季酒店（中山孙文西路）",
    "area": "石岐孙文西路",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "zhongshan"
  },
  {
    "id": "zhongshan_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（中山）",
    "area": "东区商圈",
    "price": "约420-620元/晚",
    "note": "高端商务，设施较新",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "zhongshan"
  },
  {
    "id": "zhongshan_h4",
    "tier": "luxury",
    "name": "中山利和希尔顿酒店",
    "area": "东区利和广场",
    "price": "约700-1300元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星",
      "商务"
    ],
    "cityId": "zhongshan"
  },
  {
    "id": "chaozhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（潮州湘桥区）",
    "area": "湘桥区",
    "price": "约140-230元/晚",
    "note": "经济连锁，近古城",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "chaozhou"
  },
  {
    "id": "chaozhou_h2",
    "tier": "comfort",
    "name": "全季酒店（潮州牌坊街）",
    "area": "湘桥区牌坊街",
    "price": "约270-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "chaozhou"
  },
  {
    "id": "chaozhou_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（潮州）",
    "area": "湘桥区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "chaozhou"
  },
  {
    "id": "chaozhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（韩江畔/古城）",
    "area": "湘桥区韩江畔",
    "price": "约550-1000元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "江景"
    ],
    "cityId": "chaozhou"
  },
  {
    "id": "jieyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（揭阳榕城区）",
    "area": "榕城区",
    "price": "约130-220元/晚",
    "note": "经济连锁，近进贤门",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "jieyang"
  },
  {
    "id": "jieyang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（揭阳进贤门）",
    "area": "榕城区进贤门",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "jieyang"
  },
  {
    "id": "jieyang_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（揭阳）",
    "area": "榕城区商圈",
    "price": "约380-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "jieyang"
  },
  {
    "id": "jieyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（榕城区商圈）",
    "area": "榕城区",
    "price": "约550-950元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "jieyang"
  },
  {
    "id": "yunfu_h1",
    "tier": "economy",
    "name": "汉庭酒店（云浮云城区）",
    "area": "云城区",
    "price": "约120-200元/晚",
    "note": "经济连锁，出行便利",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "yunfu"
  },
  {
    "id": "yunfu_h2",
    "tier": "comfort",
    "name": "维也纳酒店（云浮市区）",
    "area": "云城区",
    "price": "约230-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁",
      "舒适"
    ],
    "cityId": "yunfu"
  },
  {
    "id": "yunfu_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（云浮）",
    "area": "云城区商圈",
    "price": "约360-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务",
      "连锁"
    ],
    "cityId": "yunfu"
  },
  {
    "id": "yunfu_h4",
    "tier": "luxury",
    "name": "当地高端酒店（新兴六祖故里）",
    "area": "新兴县六祖故里",
    "price": "约500-900元/晚",
    "note": "当地高端参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "度假"
    ],
    "cityId": "yunfu"
  },
  {
    "id": "nanning_h1",
    "tier": "economy",
    "name": "汉庭酒店（南宁朝阳广场）",
    "area": "朝阳广场/三街两巷",
    "price": "约140-220元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "nanning"
  },
  {
    "id": "nanning_h2",
    "tier": "comfort",
    "name": "全季酒店（南宁民族大道）",
    "area": "民族大道商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "nanning"
  },
  {
    "id": "nanning_h3",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南宁青秀区）",
    "area": "青秀区商圈",
    "price": "约400-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "nanning"
  },
  {
    "id": "nanning_h4",
    "tier": "luxury",
    "name": "南宁万豪酒店",
    "area": "青秀区",
    "price": "约700-1200元/晚",
    "note": "国际五星，邕江畔城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "nanning"
  },
  {
    "id": "liuzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（柳州五星街）",
    "area": "五星街商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "liuzhou"
  },
  {
    "id": "liuzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（柳州城中）",
    "area": "城中区商圈",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "liuzhou"
  },
  {
    "id": "liuzhou_h3",
    "tier": "upscale",
    "name": "品牌酒店（柳州五星街商圈）",
    "area": "五星街/柳江畔",
    "price": "约400-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "liuzhou"
  },
  {
    "id": "liuzhou_h4",
    "tier": "luxury",
    "name": "柳州饭店",
    "area": "城中区",
    "price": "约600-1000元/晚",
    "note": "本地老牌高端酒店，柳江畔地标",
    "tags": [
      "本地高端"
    ],
    "cityId": "liuzhou"
  },
  {
    "id": "guilin_h1",
    "tier": "economy",
    "name": "汉庭酒店（桂林中心广场）",
    "area": "中心广场/两江四湖",
    "price": "约140-220元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "guilin"
  },
  {
    "id": "guilin_h2",
    "tier": "comfort",
    "name": "全季酒店（桂林两江四湖）",
    "area": "两江四湖商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "guilin"
  },
  {
    "id": "guilin_h3",
    "tier": "upscale",
    "name": "桂林漓江大瀑布饭店",
    "area": "秀峰区",
    "price": "约450-700元/晚",
    "note": "本地高端，人工瀑布夜景地标",
    "tags": [
      "本地高端"
    ],
    "cityId": "guilin"
  },
  {
    "id": "guilin_h4",
    "tier": "luxury",
    "name": "桂林香格里拉大酒店",
    "area": "七星区",
    "price": "约700-1200元/晚",
    "note": "国际五星，漓江畔",
    "tags": [
      "五星"
    ],
    "cityId": "guilin"
  },
  {
    "id": "wuzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（梧州骑楼城）",
    "area": "骑楼城商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近老城区",
    "tags": [
      "连锁"
    ],
    "cityId": "wuzhou"
  },
  {
    "id": "wuzhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（梧州）",
    "area": "万秀区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "wuzhou"
  },
  {
    "id": "wuzhou_h3",
    "tier": "upscale",
    "name": "品牌酒店（梧州西江畔）",
    "area": "西江/市中心",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "wuzhou"
  },
  {
    "id": "beihai_h1",
    "tier": "economy",
    "name": "汉庭酒店（北海老街）",
    "area": "老街商圈",
    "price": "约140-220元/晚",
    "note": "经济连锁，近老街",
    "tags": [
      "连锁"
    ],
    "cityId": "beihai"
  },
  {
    "id": "beihai_h2",
    "tier": "comfort",
    "name": "维也纳酒店（北海）",
    "area": "海城区商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "beihai"
  },
  {
    "id": "beihai_h3",
    "tier": "upscale",
    "name": "品牌酒店（北海银滩）",
    "area": "银滩度假区",
    "price": "约400-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "beihai"
  },
  {
    "id": "beihai_h4",
    "tier": "luxury",
    "name": "北海香格里拉大酒店",
    "area": "海城区",
    "price": "约600-1100元/晚",
    "note": "国际五星，海景房",
    "tags": [
      "五星"
    ],
    "cityId": "beihai"
  },
  {
    "id": "fangchenggang_h1",
    "tier": "economy",
    "name": "汉庭酒店（防城港港口区）",
    "area": "港口区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "fangchenggang"
  },
  {
    "id": "fangchenggang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（防城港）",
    "area": "行政中心区",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "fangchenggang"
  },
  {
    "id": "fangchenggang_h3",
    "tier": "upscale",
    "name": "品牌酒店（防城港行政中心区）",
    "area": "行政中心区",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "fangchenggang"
  },
  {
    "id": "qinzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（钦州）",
    "area": "钦南区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "qinzhou"
  },
  {
    "id": "qinzhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（钦州）",
    "area": "钦南区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "qinzhou"
  },
  {
    "id": "qinzhou_h3",
    "tier": "upscale",
    "name": "品牌酒店（钦州市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "qinzhou"
  },
  {
    "id": "guigang_h1",
    "tier": "economy",
    "name": "汉庭酒店（贵港）",
    "area": "港北区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "guigang"
  },
  {
    "id": "guigang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（贵港）",
    "area": "港北区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "guigang"
  },
  {
    "id": "guigang_h3",
    "tier": "upscale",
    "name": "品牌酒店（贵港市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "guigang"
  },
  {
    "id": "yulin_gx_h1",
    "tier": "economy",
    "name": "汉庭酒店（玉林）",
    "area": "玉州区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "yulin_gx"
  },
  {
    "id": "yulin_gx_h2",
    "tier": "comfort",
    "name": "维也纳酒店（玉林）",
    "area": "玉州区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yulin_gx"
  },
  {
    "id": "yulin_gx_h3",
    "tier": "upscale",
    "name": "品牌酒店（玉林市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "yulin_gx"
  },
  {
    "id": "baise_h1",
    "tier": "economy",
    "name": "汉庭酒店（百色）",
    "area": "右江区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "baise"
  },
  {
    "id": "baise_h2",
    "tier": "comfort",
    "name": "维也纳酒店（百色）",
    "area": "右江区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "baise"
  },
  {
    "id": "baise_h3",
    "tier": "upscale",
    "name": "品牌酒店（百色市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "baise"
  },
  {
    "id": "hezhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（贺州）",
    "area": "平桂区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "hezhou"
  },
  {
    "id": "hezhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（贺州）",
    "area": "平桂区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "hezhou"
  },
  {
    "id": "hezhou_h3",
    "tier": "upscale",
    "name": "品牌酒店（贺州市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "hezhou"
  },
  {
    "id": "hechi_h1",
    "tier": "economy",
    "name": "汉庭酒店（河池金城江）",
    "area": "金城江区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "hechi"
  },
  {
    "id": "hechi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（河池）",
    "area": "金城江区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "hechi"
  },
  {
    "id": "hechi_h3",
    "tier": "upscale",
    "name": "品牌酒店（河池金城江区）",
    "area": "金城江区",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "hechi"
  },
  {
    "id": "laibin_h1",
    "tier": "economy",
    "name": "汉庭酒店（来宾）",
    "area": "兴宾区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "laibin"
  },
  {
    "id": "laibin_h2",
    "tier": "comfort",
    "name": "维也纳酒店（来宾）",
    "area": "兴宾区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "laibin"
  },
  {
    "id": "laibin_h3",
    "tier": "upscale",
    "name": "品牌酒店（来宾市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "laibin"
  },
  {
    "id": "chongzuo_h1",
    "tier": "economy",
    "name": "汉庭酒店（崇左）",
    "area": "江州区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "chongzuo"
  },
  {
    "id": "chongzuo_h2",
    "tier": "comfort",
    "name": "维也纳酒店（崇左）",
    "area": "江州区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "chongzuo"
  },
  {
    "id": "chongzuo_h3",
    "tier": "upscale",
    "name": "品牌酒店（崇左市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "chongzuo"
  },
  {
    "id": "haikou_h1",
    "tier": "economy",
    "name": "汉庭酒店（海口骑楼老街）",
    "area": "骑楼老街商圈",
    "price": "约140-230元/晚",
    "note": "经济连锁，近老街",
    "tags": [
      "连锁"
    ],
    "cityId": "haikou"
  },
  {
    "id": "haikou_h2",
    "tier": "comfort",
    "name": "全季酒店（海口国贸）",
    "area": "国贸商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "haikou"
  },
  {
    "id": "haikou_h3",
    "tier": "upscale",
    "name": "海口希尔顿酒店",
    "area": "龙华区",
    "price": "约450-700元/晚",
    "note": "国际高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "haikou"
  },
  {
    "id": "haikou_h4",
    "tier": "luxury",
    "name": "海口香格里拉大酒店",
    "area": "龙华区",
    "price": "约650-1100元/晚",
    "note": "国际五星，滨海城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "haikou"
  },
  {
    "id": "sanya_h1",
    "tier": "economy",
    "name": "汉庭酒店（三亚湾）",
    "area": "三亚湾商圈",
    "price": "约150-240元/晚",
    "note": "经济连锁，近三亚湾",
    "tags": [
      "连锁"
    ],
    "cityId": "sanya"
  },
  {
    "id": "sanya_h2",
    "tier": "comfort",
    "name": "全季酒店（三亚大东海）",
    "area": "大东海商圈",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "sanya"
  },
  {
    "id": "sanya_h3",
    "tier": "upscale",
    "name": "三亚亚龙湾万豪度假酒店",
    "area": "亚龙湾",
    "price": "约700-1200元/晚",
    "note": "国际高端度假，亚龙湾海景",
    "tags": [
      "度假"
    ],
    "cityId": "sanya"
  },
  {
    "id": "sanya_h4",
    "tier": "luxury",
    "name": "三亚亚特兰蒂斯酒店",
    "area": "海棠湾",
    "price": "约1500-3500元/晚",
    "note": "顶级度假综合体，含水世界与水族馆",
    "tags": [
      "度假",
      "地标"
    ],
    "cityId": "sanya"
  },
  {
    "id": "sansha_h1",
    "tier": "economy",
    "name": "三沙永兴岛酒店（当地住宿）",
    "area": "永兴岛",
    "price": "约300-600元/晚",
    "note": "海岛住宿资源有限，具体酒店与价格以预订平台实时为准",
    "tags": [
      "海岛",
      "有限"
    ],
    "cityId": "sansha"
  },
  {
    "id": "danzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（儋州那大镇）",
    "area": "那大镇商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "danzhou"
  },
  {
    "id": "danzhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（儋州）",
    "area": "那大镇商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "danzhou"
  },
  {
    "id": "danzhou_h3",
    "tier": "upscale",
    "name": "品牌酒店（儋州海花岛）",
    "area": "海花岛/滨海新区",
    "price": "约400-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "danzhou"
  },
  {
    "id": "guiyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（贵阳喷水池）",
    "area": "喷水池商圈",
    "price": "约140-220元/晚",
    "note": "经济连锁，近地铁",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "guiyang"
  },
  {
    "id": "guiyang_h2",
    "tier": "comfort",
    "name": "全季酒店（贵阳喷水池）",
    "area": "喷水池商圈",
    "price": "约260-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "guiyang"
  },
  {
    "id": "guiyang_h3",
    "tier": "upscale",
    "name": "贵阳希尔顿酒店",
    "area": "观山湖区",
    "price": "约450-700元/晚",
    "note": "国际高端商务，设施较新",
    "tags": [
      "商务"
    ],
    "cityId": "guiyang"
  },
  {
    "id": "guiyang_h4",
    "tier": "luxury",
    "name": "贵阳中天凯悦酒店",
    "area": "观山湖区",
    "price": "约650-1100元/晚",
    "note": "国际五星，城市地标",
    "tags": [
      "五星"
    ],
    "cityId": "guiyang"
  },
  {
    "id": "liupanshui_h1",
    "tier": "economy",
    "name": "汉庭酒店（六盘水）",
    "area": "钟山区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "liupanshui"
  },
  {
    "id": "liupanshui_h2",
    "tier": "comfort",
    "name": "维也纳酒店（六盘水）",
    "area": "钟山区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "liupanshui"
  },
  {
    "id": "liupanshui_h3",
    "tier": "upscale",
    "name": "品牌酒店（六盘水市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "liupanshui"
  },
  {
    "id": "zunyi_h1",
    "tier": "economy",
    "name": "汉庭酒店（遵义）",
    "area": "红花岗区商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "zunyi"
  },
  {
    "id": "zunyi_h2",
    "tier": "comfort",
    "name": "全季酒店（遵义）",
    "area": "红花岗区商圈",
    "price": "约250-370元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zunyi"
  },
  {
    "id": "zunyi_h3",
    "tier": "upscale",
    "name": "品牌酒店（遵义市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "zunyi"
  },
  {
    "id": "zunyi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（遵义市中心）",
    "area": "市中心商圈",
    "price": "约600-1000元/晚",
    "note": "当地高端，具体酒店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "zunyi"
  },
  {
    "id": "anshun_h1",
    "tier": "economy",
    "name": "汉庭酒店（安顺）",
    "area": "西秀区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "anshun"
  },
  {
    "id": "anshun_h2",
    "tier": "comfort",
    "name": "维也纳酒店（安顺）",
    "area": "西秀区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "anshun"
  },
  {
    "id": "anshun_h3",
    "tier": "upscale",
    "name": "品牌酒店（安顺市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "anshun"
  },
  {
    "id": "bijie_h1",
    "tier": "economy",
    "name": "汉庭酒店（毕节）",
    "area": "七星关区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "bijie"
  },
  {
    "id": "bijie_h2",
    "tier": "comfort",
    "name": "维也纳酒店（毕节）",
    "area": "七星关区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "bijie"
  },
  {
    "id": "bijie_h3",
    "tier": "upscale",
    "name": "品牌酒店（毕节市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "bijie"
  },
  {
    "id": "tongren_h1",
    "tier": "economy",
    "name": "汉庭酒店（铜仁）",
    "area": "碧江区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "tongren"
  },
  {
    "id": "tongren_h2",
    "tier": "comfort",
    "name": "维也纳酒店（铜仁）",
    "area": "碧江区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "tongren"
  },
  {
    "id": "tongren_h3",
    "tier": "upscale",
    "name": "品牌酒店（铜仁市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "tongren"
  },
  {
    "id": "qianxinan_h1",
    "tier": "economy",
    "name": "汉庭酒店（兴义）",
    "area": "兴义市区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "qianxinan"
  },
  {
    "id": "qianxinan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（兴义）",
    "area": "兴义市区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "qianxinan"
  },
  {
    "id": "qianxinan_h3",
    "tier": "upscale",
    "name": "品牌酒店（兴义市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "qianxinan"
  },
  {
    "id": "qiandongnan_h1",
    "tier": "economy",
    "name": "汉庭酒店（凯里）",
    "area": "凯里市区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "qiandongnan"
  },
  {
    "id": "qiandongnan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（凯里）",
    "area": "凯里市区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "qiandongnan"
  },
  {
    "id": "qiandongnan_h3",
    "tier": "upscale",
    "name": "品牌酒店（凯里市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "qiandongnan"
  },
  {
    "id": "qiannan_h1",
    "tier": "economy",
    "name": "汉庭酒店（都匀）",
    "area": "都匀市区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市区",
    "tags": [
      "连锁"
    ],
    "cityId": "qiannan"
  },
  {
    "id": "qiannan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（都匀）",
    "area": "都匀市区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "qiannan"
  },
  {
    "id": "qiannan_h3",
    "tier": "upscale",
    "name": "品牌酒店（都匀市中心）",
    "area": "市中心商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "qiannan"
  },
  {
    "id": "zigong_h1",
    "tier": "economy",
    "name": "汉庭酒店（自贡自流井）",
    "area": "自流井商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市区，出行便利",
    "tags": [
      "连锁"
    ],
    "cityId": "zigong"
  },
  {
    "id": "zigong_h2",
    "tier": "comfort",
    "name": "维也纳酒店（自贡）",
    "area": "自流井商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zigong"
  },
  {
    "id": "zigong_h3",
    "tier": "upscale",
    "name": "品牌酒店（自贡东部新城）",
    "area": "东部新城/彩灯大世界",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "zigong"
  },
  {
    "id": "zigong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（自贡市中心）",
    "area": "市中心",
    "price": "约550-900元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "zigong"
  },
  {
    "id": "panzhihua_h1",
    "tier": "economy",
    "name": "如家酒店（攀枝花炳草岗）",
    "area": "炳草岗商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "panzhihua"
  },
  {
    "id": "panzhihua_h2",
    "tier": "comfort",
    "name": "维也纳酒店（攀枝花）",
    "area": "东区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "panzhihua"
  },
  {
    "id": "panzhihua_h3",
    "tier": "upscale",
    "name": "品牌酒店（攀枝花市中心）",
    "area": "东区/炳草岗",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "panzhihua"
  },
  {
    "id": "panzhihua_h4",
    "tier": "luxury",
    "name": "当地高端酒店（攀枝花康养度假区）",
    "area": "康养度假区",
    "price": "约550-900元/晚",
    "note": "本地高端康养酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "康养",
      "本地高端"
    ],
    "cityId": "panzhihua"
  },
  {
    "id": "luzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（泸州江阳）",
    "area": "江阳区商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "luzhou"
  },
  {
    "id": "luzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（泸州市中心）",
    "area": "江阳区商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "luzhou"
  },
  {
    "id": "luzhou_h3",
    "tier": "upscale",
    "name": "品牌酒店（泸州酒城大道）",
    "area": "酒城大道商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "luzhou"
  },
  {
    "id": "luzhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（泸州市中心）",
    "area": "江阳区",
    "price": "约550-950元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "luzhou"
  },
  {
    "id": "deyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（德阳旌阳）",
    "area": "旌阳区商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "deyang"
  },
  {
    "id": "deyang_h2",
    "tier": "comfort",
    "name": "全季酒店（德阳市中心）",
    "area": "旌阳区商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "deyang"
  },
  {
    "id": "deyang_h3",
    "tier": "upscale",
    "name": "品牌酒店（德阳文庙广场）",
    "area": "文庙广场商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "deyang"
  },
  {
    "id": "deyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（德阳市中心）",
    "area": "旌阳区",
    "price": "约550-900元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "deyang"
  },
  {
    "id": "mianyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（绵阳涪城）",
    "area": "涪城区商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "mianyang"
  },
  {
    "id": "mianyang_h2",
    "tier": "comfort",
    "name": "全季酒店（绵阳市中心）",
    "area": "涪城区商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "mianyang"
  },
  {
    "id": "mianyang_h3",
    "tier": "upscale",
    "name": "品牌酒店（绵阳临园路）",
    "area": "临园路商圈",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "mianyang"
  },
  {
    "id": "mianyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（绵阳市中心）",
    "area": "涪城区",
    "price": "约550-950元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "mianyang"
  },
  {
    "id": "guangyuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（广元利州）",
    "area": "利州区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "guangyuan"
  },
  {
    "id": "guangyuan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（广元）",
    "area": "利州区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "guangyuan"
  },
  {
    "id": "guangyuan_h3",
    "tier": "upscale",
    "name": "品牌酒店（广元市中心）",
    "area": "利州区",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "guangyuan"
  },
  {
    "id": "guangyuan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（广元市中心）",
    "area": "利州区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "guangyuan"
  },
  {
    "id": "suining_h1",
    "tier": "economy",
    "name": "汉庭酒店（遂宁船山）",
    "area": "船山区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "suining"
  },
  {
    "id": "suining_h2",
    "tier": "comfort",
    "name": "维也纳酒店（遂宁）",
    "area": "船山区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "suining"
  },
  {
    "id": "suining_h3",
    "tier": "upscale",
    "name": "品牌酒店（遂宁中国死海）",
    "area": "大英县/死海度假区",
    "price": "约380-620元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "suining"
  },
  {
    "id": "suining_h4",
    "tier": "luxury",
    "name": "当地高端酒店（遂宁市中心）",
    "area": "船山区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "suining"
  },
  {
    "id": "neijiang_h1",
    "tier": "economy",
    "name": "汉庭酒店（内江市中区）",
    "area": "市中区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "neijiang"
  },
  {
    "id": "neijiang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（内江）",
    "area": "市中区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "neijiang"
  },
  {
    "id": "neijiang_h3",
    "tier": "upscale",
    "name": "品牌酒店（内江沱江畔）",
    "area": "市中区/沱江畔",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "neijiang"
  },
  {
    "id": "neijiang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（内江市中心）",
    "area": "市中区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "neijiang"
  },
  {
    "id": "leshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（乐山市中区）",
    "area": "市中区商圈",
    "price": "约130-220元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "leshan"
  },
  {
    "id": "leshan_h2",
    "tier": "comfort",
    "name": "全季酒店（乐山大佛景区）",
    "area": "市中区/大佛景区",
    "price": "约260-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "leshan"
  },
  {
    "id": "leshan_h3",
    "tier": "upscale",
    "name": "品牌酒店（乐山嘉定坊）",
    "area": "嘉定坊/大佛景区",
    "price": "约400-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "leshan"
  },
  {
    "id": "leshan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（峨眉山麓）",
    "area": "峨眉山市/山麓度假区",
    "price": "约600-1200元/晚",
    "note": "本地高端度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "leshan"
  },
  {
    "id": "nanchong_h1",
    "tier": "economy",
    "name": "汉庭酒店（南充顺庆）",
    "area": "顺庆区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "nanchong"
  },
  {
    "id": "nanchong_h2",
    "tier": "comfort",
    "name": "维也纳酒店（南充）",
    "area": "顺庆区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "nanchong"
  },
  {
    "id": "nanchong_h3",
    "tier": "upscale",
    "name": "品牌酒店（南充嘉陵江畔）",
    "area": "顺庆区/嘉陵江畔",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "nanchong"
  },
  {
    "id": "nanchong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（阆中古城）",
    "area": "阆中古城",
    "price": "约500-900元/晚",
    "note": "本地高端古城度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "nanchong"
  },
  {
    "id": "meishan_h1",
    "tier": "economy",
    "name": "汉庭酒店（眉山东坡区）",
    "area": "东坡区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "meishan"
  },
  {
    "id": "meishan_h2",
    "tier": "comfort",
    "name": "全季酒店（眉山市中心）",
    "area": "东坡区商圈",
    "price": "约240-360元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "meishan"
  },
  {
    "id": "meishan_h3",
    "tier": "upscale",
    "name": "品牌酒店（眉山三苏祠）",
    "area": "东坡区/三苏祠",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "meishan"
  },
  {
    "id": "meishan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（眉山市中心）",
    "area": "东坡区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "meishan"
  },
  {
    "id": "yibin_h1",
    "tier": "economy",
    "name": "汉庭酒店（宜宾翠屏）",
    "area": "翠屏区商圈",
    "price": "约130-210元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "yibin"
  },
  {
    "id": "yibin_h2",
    "tier": "comfort",
    "name": "全季酒店（宜宾市中心）",
    "area": "翠屏区商圈",
    "price": "约250-380元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yibin"
  },
  {
    "id": "yibin_h3",
    "tier": "upscale",
    "name": "品牌酒店（宜宾三江口）",
    "area": "三江口/合江门",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "yibin"
  },
  {
    "id": "yibin_h4",
    "tier": "luxury",
    "name": "当地高端酒店（宜宾市中心）",
    "area": "翠屏区",
    "price": "约550-950元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "yibin"
  },
  {
    "id": "guangan_h1",
    "tier": "economy",
    "name": "汉庭酒店（广安广安区）",
    "area": "广安区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "guangan"
  },
  {
    "id": "guangan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（广安）",
    "area": "广安区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "guangan"
  },
  {
    "id": "guangan_h3",
    "tier": "upscale",
    "name": "品牌酒店（广安市中心）",
    "area": "广安区",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "guangan"
  },
  {
    "id": "guangan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（广安市中心）",
    "area": "广安区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "guangan"
  },
  {
    "id": "dazhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（达州通川）",
    "area": "通川区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "dazhou"
  },
  {
    "id": "dazhou_h2",
    "tier": "comfort",
    "name": "维也纳酒店（达州）",
    "area": "通川区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "dazhou"
  },
  {
    "id": "dazhou_h3",
    "tier": "upscale",
    "name": "品牌酒店（达州市中心）",
    "area": "通川区",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "dazhou"
  },
  {
    "id": "dazhou_h4",
    "tier": "luxury",
    "name": "当地高端酒店（达州市中心）",
    "area": "通川区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "dazhou"
  },
  {
    "id": "yaan_h1",
    "tier": "economy",
    "name": "汉庭酒店（雅安雨城）",
    "area": "雨城区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "yaan"
  },
  {
    "id": "yaan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（雅安）",
    "area": "雨城区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yaan"
  },
  {
    "id": "yaan_h3",
    "tier": "upscale",
    "name": "品牌酒店（雅安碧峰峡）",
    "area": "雨城区/碧峰峡",
    "price": "约360-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "yaan"
  },
  {
    "id": "yaan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（雅安市中心）",
    "area": "雨城区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "yaan"
  },
  {
    "id": "bazhong_h1",
    "tier": "economy",
    "name": "汉庭酒店（巴中巴州）",
    "area": "巴州区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "bazhong"
  },
  {
    "id": "bazhong_h2",
    "tier": "comfort",
    "name": "维也纳酒店（巴中）",
    "area": "巴州区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "bazhong"
  },
  {
    "id": "bazhong_h3",
    "tier": "upscale",
    "name": "品牌酒店（巴中市中心）",
    "area": "巴州区",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "bazhong"
  },
  {
    "id": "bazhong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（光雾山度假区）",
    "area": "南江县/光雾山",
    "price": "约500-900元/晚",
    "note": "本地高端度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "bazhong"
  },
  {
    "id": "ziyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（资阳雁江）",
    "area": "雁江区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "ziyang"
  },
  {
    "id": "ziyang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（资阳）",
    "area": "雁江区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "ziyang"
  },
  {
    "id": "ziyang_h3",
    "tier": "upscale",
    "name": "品牌酒店（资阳市中心）",
    "area": "雁江区",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "ziyang"
  },
  {
    "id": "ziyang_h4",
    "tier": "luxury",
    "name": "当地高端酒店（资阳市中心）",
    "area": "雁江区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "ziyang"
  },
  {
    "id": "aba_h1",
    "tier": "economy",
    "name": "当地客栈（九寨沟口）",
    "area": "九寨沟口/漳扎镇",
    "price": "约180-320元/晚",
    "note": "景区周边客栈民宿，具体门店与价格以预订平台实时为准",
    "tags": [
      "客栈"
    ],
    "cityId": "aba"
  },
  {
    "id": "aba_h2",
    "tier": "comfort",
    "name": "品牌酒店（九寨沟口）",
    "area": "九寨沟口/漳扎镇",
    "price": "约350-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "aba"
  },
  {
    "id": "aba_h3",
    "tier": "upscale",
    "name": "品牌酒店（九寨沟度假区）",
    "area": "九寨沟度假区",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "aba"
  },
  {
    "id": "ganzi_h1",
    "tier": "economy",
    "name": "当地客栈（稻城香格里拉镇）",
    "area": "稻城香格里拉镇",
    "price": "约180-320元/晚",
    "note": "景区周边客栈民宿，具体门店与价格以预订平台实时为准",
    "tags": [
      "客栈"
    ],
    "cityId": "ganzi"
  },
  {
    "id": "ganzi_h2",
    "tier": "comfort",
    "name": "品牌酒店（康定）",
    "area": "康定市区",
    "price": "约320-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "ganzi"
  },
  {
    "id": "ganzi_h3",
    "tier": "upscale",
    "name": "品牌酒店（稻城亚丁度假区）",
    "area": "稻城亚丁度假区",
    "price": "约600-1100元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "ganzi"
  },
  {
    "id": "liangshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（西昌市区）",
    "area": "西昌市区",
    "price": "约130-220元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "liangshan"
  },
  {
    "id": "liangshan_h2",
    "tier": "comfort",
    "name": "全季酒店（西昌邛海）",
    "area": "西昌/邛海",
    "price": "约260-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "liangshan"
  },
  {
    "id": "liangshan_h3",
    "tier": "upscale",
    "name": "品牌酒店（西昌邛海度假区）",
    "area": "邛海度假区",
    "price": "约400-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "liangshan"
  },
  {
    "id": "liangshan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（西昌邛海）",
    "area": "邛海度假区",
    "price": "约600-1100元/晚",
    "note": "本地高端度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "liangshan"
  },
  {
    "id": "kunming_h1",
    "tier": "economy",
    "name": "汉庭酒店（昆明南屏街）",
    "area": "南屏街商圈",
    "price": "约150-240元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "kunming"
  },
  {
    "id": "kunming_h2",
    "tier": "comfort",
    "name": "全季酒店（昆明翠湖）",
    "area": "翠湖商圈",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "kunming"
  },
  {
    "id": "kunming_h3",
    "tier": "upscale",
    "name": "品牌酒店（昆明滇池度假区）",
    "area": "滇池度假区",
    "price": "约450-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "kunming"
  },
  {
    "id": "kunming_h4",
    "tier": "luxury",
    "name": "昆明洲际酒店",
    "area": "滇池国家旅游度假区",
    "price": "约700-1300元/晚",
    "note": "国际五星，滇池畔度假地标",
    "tags": [
      "五星",
      "度假"
    ],
    "cityId": "kunming"
  },
  {
    "id": "qujing_h1",
    "tier": "economy",
    "name": "汉庭酒店（曲靖麒麟）",
    "area": "麒麟区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "qujing"
  },
  {
    "id": "qujing_h2",
    "tier": "comfort",
    "name": "维也纳酒店（曲靖）",
    "area": "麒麟区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "qujing"
  },
  {
    "id": "qujing_h3",
    "tier": "upscale",
    "name": "品牌酒店（曲靖市中心）",
    "area": "麒麟区",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "qujing"
  },
  {
    "id": "qujing_h4",
    "tier": "luxury",
    "name": "当地高端酒店（曲靖市中心）",
    "area": "麒麟区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "qujing"
  },
  {
    "id": "yuxi_h1",
    "tier": "economy",
    "name": "汉庭酒店（玉溪红塔）",
    "area": "红塔区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "yuxi"
  },
  {
    "id": "yuxi_h2",
    "tier": "comfort",
    "name": "维也纳酒店（玉溪）",
    "area": "红塔区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "yuxi"
  },
  {
    "id": "yuxi_h3",
    "tier": "upscale",
    "name": "品牌酒店（抚仙湖度假区）",
    "area": "澄江/抚仙湖",
    "price": "约400-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "yuxi"
  },
  {
    "id": "yuxi_h4",
    "tier": "luxury",
    "name": "当地高端酒店（抚仙湖畔）",
    "area": "澄江/抚仙湖",
    "price": "约600-1200元/晚",
    "note": "本地高端湖景度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "yuxi"
  },
  {
    "id": "baoshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（保山隆阳）",
    "area": "隆阳区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "baoshan"
  },
  {
    "id": "baoshan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（保山）",
    "area": "隆阳区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "baoshan"
  },
  {
    "id": "baoshan_h3",
    "tier": "upscale",
    "name": "品牌酒店（腾冲和顺）",
    "area": "腾冲/和顺古镇",
    "price": "约400-650元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "baoshan"
  },
  {
    "id": "baoshan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（腾冲温泉度假区）",
    "area": "腾冲温泉度假区",
    "price": "约600-1300元/晚",
    "note": "本地高端温泉度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "温泉",
      "本地高端"
    ],
    "cityId": "baoshan"
  },
  {
    "id": "zhaotong_h1",
    "tier": "economy",
    "name": "汉庭酒店（昭通昭阳）",
    "area": "昭阳区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "zhaotong"
  },
  {
    "id": "zhaotong_h2",
    "tier": "comfort",
    "name": "维也纳酒店（昭通）",
    "area": "昭阳区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "zhaotong"
  },
  {
    "id": "zhaotong_h3",
    "tier": "upscale",
    "name": "品牌酒店（昭通市中心）",
    "area": "昭阳区",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "zhaotong"
  },
  {
    "id": "zhaotong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（昭通市中心）",
    "area": "昭阳区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "zhaotong"
  },
  {
    "id": "lijiang_h1",
    "tier": "economy",
    "name": "当地客栈（丽江古城）",
    "area": "大研古城",
    "price": "约150-300元/晚",
    "note": "古城纳西客栈民宿，具体门店与价格以预订平台实时为准",
    "tags": [
      "客栈"
    ],
    "cityId": "lijiang"
  },
  {
    "id": "lijiang_h2",
    "tier": "comfort",
    "name": "品牌酒店（丽江古城口）",
    "area": "古城口/福慧路",
    "price": "约300-500元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "lijiang"
  },
  {
    "id": "lijiang_h3",
    "tier": "upscale",
    "name": "品牌酒店（丽江束河）",
    "area": "束河古镇",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "lijiang"
  },
  {
    "id": "lijiang_h4",
    "tier": "luxury",
    "name": "丽江和府洲际度假酒店",
    "area": "古城区祥和路",
    "price": "约800-1600元/晚",
    "note": "国际五星，纳西庭院度假地标",
    "tags": [
      "五星",
      "度假"
    ],
    "cityId": "lijiang"
  },
  {
    "id": "puer_h1",
    "tier": "economy",
    "name": "汉庭酒店（普洱思茅）",
    "area": "思茅区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "puer"
  },
  {
    "id": "puer_h2",
    "tier": "comfort",
    "name": "维也纳酒店（普洱）",
    "area": "思茅区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "puer"
  },
  {
    "id": "puer_h3",
    "tier": "upscale",
    "name": "品牌酒店（普洱市中心）",
    "area": "思茅区",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "puer"
  },
  {
    "id": "puer_h4",
    "tier": "luxury",
    "name": "当地高端酒店（普洱茶度假区）",
    "area": "思茅区/茶度假区",
    "price": "约550-1000元/晚",
    "note": "本地高端度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "puer"
  },
  {
    "id": "lincang_h1",
    "tier": "economy",
    "name": "汉庭酒店（临沧临翔）",
    "area": "临翔区商圈",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "lincang"
  },
  {
    "id": "lincang_h2",
    "tier": "comfort",
    "name": "维也纳酒店（临沧）",
    "area": "临翔区商圈",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "lincang"
  },
  {
    "id": "lincang_h3",
    "tier": "upscale",
    "name": "品牌酒店（临沧市中心）",
    "area": "临翔区",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "lincang"
  },
  {
    "id": "chuxiong_h1",
    "tier": "economy",
    "name": "汉庭酒店（楚雄市区）",
    "area": "楚雄市区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "chuxiong"
  },
  {
    "id": "chuxiong_h2",
    "tier": "comfort",
    "name": "维也纳酒店（楚雄）",
    "area": "楚雄市区",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "chuxiong"
  },
  {
    "id": "chuxiong_h3",
    "tier": "upscale",
    "name": "品牌酒店（楚雄彝人古镇）",
    "area": "彝人古镇",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "chuxiong"
  },
  {
    "id": "chuxiong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（楚雄市中心）",
    "area": "楚雄市区",
    "price": "约500-850元/晚",
    "note": "本地高端商务酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "本地高端"
    ],
    "cityId": "chuxiong"
  },
  {
    "id": "honghe_h1",
    "tier": "economy",
    "name": "汉庭酒店（蒙自市区）",
    "area": "蒙自市区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "honghe"
  },
  {
    "id": "honghe_h2",
    "tier": "comfort",
    "name": "维也纳酒店（红河蒙自）",
    "area": "蒙自市区",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "honghe"
  },
  {
    "id": "honghe_h3",
    "tier": "upscale",
    "name": "品牌酒店（建水古城）",
    "area": "建水古城",
    "price": "约380-600元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "honghe"
  },
  {
    "id": "honghe_h4",
    "tier": "luxury",
    "name": "当地高端酒店（元阳梯田景区）",
    "area": "元阳梯田景区",
    "price": "约550-1100元/晚",
    "note": "本地高端梯田景观酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "honghe"
  },
  {
    "id": "wenshan_h1",
    "tier": "economy",
    "name": "汉庭酒店（文山市区）",
    "area": "文山市区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "wenshan"
  },
  {
    "id": "wenshan_h2",
    "tier": "comfort",
    "name": "维也纳酒店（文山）",
    "area": "文山市区",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "wenshan"
  },
  {
    "id": "wenshan_h3",
    "tier": "upscale",
    "name": "品牌酒店（普者黑景区）",
    "area": "丘北/普者黑",
    "price": "约380-620元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "wenshan"
  },
  {
    "id": "wenshan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（普者黑湖畔）",
    "area": "丘北/普者黑",
    "price": "约550-1000元/晚",
    "note": "本地高端湖景度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "wenshan"
  },
  {
    "id": "xishuangbanna_h1",
    "tier": "economy",
    "name": "汉庭酒店（景洪告庄）",
    "area": "景洪/告庄",
    "price": "约150-250元/晚",
    "note": "经济连锁，近告庄夜市",
    "tags": [
      "连锁"
    ],
    "cityId": "xishuangbanna"
  },
  {
    "id": "xishuangbanna_h2",
    "tier": "comfort",
    "name": "全季酒店（西双版纳景洪）",
    "area": "景洪市区",
    "price": "约280-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xishuangbanna"
  },
  {
    "id": "xishuangbanna_h3",
    "tier": "upscale",
    "name": "品牌酒店（告庄西双景）",
    "area": "告庄西双景",
    "price": "约450-700元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "xishuangbanna"
  },
  {
    "id": "xishuangbanna_h4",
    "tier": "luxury",
    "name": "西双版纳洲际度假酒店",
    "area": "景洪嘎洒旅游度假区",
    "price": "约800-1600元/晚",
    "note": "国际五星，热带雨林度假地标",
    "tags": [
      "五星",
      "度假"
    ],
    "cityId": "xishuangbanna"
  },
  {
    "id": "dali_h1",
    "tier": "economy",
    "name": "当地客栈（大理古城）",
    "area": "大理古城",
    "price": "约150-300元/晚",
    "note": "古城白族客栈民宿，具体门店与价格以预订平台实时为准",
    "tags": [
      "客栈"
    ],
    "cityId": "dali"
  },
  {
    "id": "dali_h2",
    "tier": "comfort",
    "name": "品牌酒店（大理古城口）",
    "area": "古城口/才村",
    "price": "约300-500元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "dali"
  },
  {
    "id": "dali_h3",
    "tier": "upscale",
    "name": "品牌酒店（洱海畔）",
    "area": "洱海/双廊",
    "price": "约500-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "dali"
  },
  {
    "id": "dali_h4",
    "tier": "luxury",
    "name": "当地高端酒店（洱海畔）",
    "area": "洱海/双廊",
    "price": "约700-1500元/晚",
    "note": "本地高端海景度假酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假",
      "本地高端"
    ],
    "cityId": "dali"
  },
  {
    "id": "dehong_h1",
    "tier": "economy",
    "name": "汉庭酒店（芒市市区）",
    "area": "芒市市区",
    "price": "约120-200元/晚",
    "note": "经济连锁，近市中心",
    "tags": [
      "连锁"
    ],
    "cityId": "dehong"
  },
  {
    "id": "dehong_h2",
    "tier": "comfort",
    "name": "维也纳酒店（德宏芒市）",
    "area": "芒市市区",
    "price": "约230-350元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "dehong"
  },
  {
    "id": "dehong_h3",
    "tier": "upscale",
    "name": "品牌酒店（芒市大金塔）",
    "area": "芒市/大金塔",
    "price": "约360-580元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "dehong"
  },
  {
    "id": "nujiang_h1",
    "tier": "economy",
    "name": "当地客栈（六库）",
    "area": "六库市区",
    "price": "约150-280元/晚",
    "note": "峡谷小城客栈民宿，具体门店与价格以预订平台实时为准",
    "tags": [
      "客栈"
    ],
    "cityId": "nujiang"
  },
  {
    "id": "nujiang_h2",
    "tier": "comfort",
    "name": "品牌酒店（丙中洛）",
    "area": "丙中洛",
    "price": "约300-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "nujiang"
  },
  {
    "id": "diqing_h1",
    "tier": "economy",
    "name": "当地客栈（香格里拉独克宗）",
    "area": "独克宗古城",
    "price": "约160-300元/晚",
    "note": "古城藏式客栈民宿，具体门店与价格以预订平台实时为准",
    "tags": [
      "客栈"
    ],
    "cityId": "diqing"
  },
  {
    "id": "diqing_h2",
    "tier": "comfort",
    "name": "品牌酒店（香格里拉市区）",
    "area": "香格里拉市区",
    "price": "约320-550元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "diqing"
  },
  {
    "id": "diqing_h3",
    "tier": "upscale",
    "name": "品牌酒店（香格里拉度假区）",
    "area": "香格里拉度假区",
    "price": "约600-1100元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "度假"
    ],
    "cityId": "diqing"
  },
  {
    "id": "lasa_h1",
    "tier": "economy",
    "name": "汉庭酒店（拉萨北京东路商圈）",
    "area": "北京东路/八廓街",
    "price": "约150-250元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "lasa"
  },
  {
    "id": "lasa_h2",
    "tier": "comfort",
    "name": "全季酒店（拉萨布达拉宫商圈）",
    "area": "北京中路/布达拉宫",
    "price": "约300-450元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "lasa"
  },
  {
    "id": "lasa_h3",
    "tier": "upscale",
    "name": "拉萨雅鲁藏布大酒店",
    "area": "北京东路",
    "price": "约450-700元/晚",
    "note": "本地知名高档酒店，藏式风格，具体价格以预订平台实时为准",
    "tags": [
      "高档",
      "藏式"
    ],
    "cityId": "lasa"
  },
  {
    "id": "lasa_h4",
    "tier": "luxury",
    "name": "拉萨香格里拉大酒店",
    "area": "城关区",
    "price": "约900-1500元/晚",
    "note": "国际五星，具体门店与价格以预订平台实时为准",
    "tags": [
      "五星"
    ],
    "cityId": "lasa"
  },
  {
    "id": "rikaze_h1",
    "tier": "economy",
    "name": "汉庭酒店（日喀则市区）",
    "area": "桑珠孜区市中心",
    "price": "约150-250元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "rikaze"
  },
  {
    "id": "rikaze_h2",
    "tier": "comfort",
    "name": "全季酒店（日喀则市区）",
    "area": "桑珠孜区市中心",
    "price": "约300-450元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "rikaze"
  },
  {
    "id": "rikaze_h3",
    "tier": "upscale",
    "name": "日喀则饭店",
    "area": "桑珠孜区",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "rikaze"
  },
  {
    "id": "rikaze_h4",
    "tier": "luxury",
    "name": "当地高端酒店（日喀则扎什伦布寺商圈）",
    "area": "扎什伦布寺周边",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "rikaze"
  },
  {
    "id": "changdu_h1",
    "tier": "economy",
    "name": "汉庭酒店（昌都城区）",
    "area": "卡若区昌都镇",
    "price": "约150-250元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "changdu"
  },
  {
    "id": "changdu_h2",
    "tier": "comfort",
    "name": "全季酒店（昌都城区）",
    "area": "卡若区昌都镇",
    "price": "约300-450元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "changdu"
  },
  {
    "id": "changdu_h3",
    "tier": "upscale",
    "name": "昌都饭店",
    "area": "卡若区",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "changdu"
  },
  {
    "id": "linzhi_h1",
    "tier": "economy",
    "name": "汉庭酒店（林芝巴宜区商圈）",
    "area": "巴宜区八一镇",
    "price": "约150-250元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "linzhi"
  },
  {
    "id": "linzhi_h2",
    "tier": "comfort",
    "name": "全季酒店（林芝巴宜区商圈）",
    "area": "巴宜区八一镇",
    "price": "约300-450元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "linzhi"
  },
  {
    "id": "linzhi_h3",
    "tier": "upscale",
    "name": "林芝饭店（八一镇）",
    "area": "巴宜区",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "linzhi"
  },
  {
    "id": "linzhi_h4",
    "tier": "luxury",
    "name": "林芝希尔顿酒店",
    "area": "巴宜区",
    "price": "约700-1200元/晚",
    "note": "国际品牌，具体门店与价格以预订平台实时为准",
    "tags": [
      "五星"
    ],
    "cityId": "linzhi"
  },
  {
    "id": "shannan_h1",
    "tier": "economy",
    "name": "汉庭酒店（山南泽当镇）",
    "area": "乃东区泽当镇",
    "price": "约150-250元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "shannan"
  },
  {
    "id": "shannan_h2",
    "tier": "comfort",
    "name": "全季酒店（山南泽当镇）",
    "area": "乃东区泽当镇",
    "price": "约300-450元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "shannan"
  },
  {
    "id": "shannan_h3",
    "tier": "upscale",
    "name": "山南饭店（泽当镇）",
    "area": "乃东区",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "shannan"
  },
  {
    "id": "naqu_h1",
    "tier": "economy",
    "name": "汉庭酒店（那曲城区）",
    "area": "色尼区那曲镇",
    "price": "约150-250元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "naqu"
  },
  {
    "id": "naqu_h2",
    "tier": "comfort",
    "name": "全季酒店（那曲城区）",
    "area": "色尼区那曲镇",
    "price": "约300-450元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "naqu"
  },
  {
    "id": "naqu_h3",
    "tier": "upscale",
    "name": "那曲饭店",
    "area": "色尼区",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "naqu"
  },
  {
    "id": "ali_h1",
    "tier": "economy",
    "name": "汉庭酒店（阿里狮泉河镇）",
    "area": "噶尔县狮泉河镇",
    "price": "约150-250元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "ali"
  },
  {
    "id": "ali_h2",
    "tier": "comfort",
    "name": "全季酒店（阿里狮泉河镇）",
    "area": "噶尔县狮泉河镇",
    "price": "约300-450元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "ali"
  },
  {
    "id": "ali_h3",
    "tier": "upscale",
    "name": "阿里饭店（狮泉河镇）",
    "area": "噶尔县",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "ali"
  },
  {
    "id": "tongchuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（铜川耀州区商圈）",
    "area": "耀州区城区",
    "price": "约120-200元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "tongchuan"
  },
  {
    "id": "tongchuan_h2",
    "tier": "comfort",
    "name": "全季酒店（铜川新区商圈）",
    "area": "铜川新区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "tongchuan"
  },
  {
    "id": "tongchuan_h3",
    "tier": "upscale",
    "name": "铜川宾馆",
    "area": "王益区",
    "price": "约350-550元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "tongchuan"
  },
  {
    "id": "baoji_h1",
    "tier": "economy",
    "name": "汉庭酒店（宝鸡经二路商圈）",
    "area": "渭滨区经二路",
    "price": "约130-220元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "baoji"
  },
  {
    "id": "baoji_h2",
    "tier": "comfort",
    "name": "全季酒店（宝鸡高新商圈）",
    "area": "宝鸡高新区",
    "price": "约260-400元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "baoji"
  },
  {
    "id": "baoji_h3",
    "tier": "upscale",
    "name": "宝鸡宾馆",
    "area": "渭滨区",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "baoji"
  },
  {
    "id": "baoji_h4",
    "tier": "luxury",
    "name": "当地高端酒店（宝鸡市中心）",
    "area": "渭滨区/高新区",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "baoji"
  },
  {
    "id": "xianyang_h1",
    "tier": "economy",
    "name": "汉庭酒店（咸阳人民路商圈）",
    "area": "秦都区人民路",
    "price": "约130-220元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "xianyang"
  },
  {
    "id": "xianyang_h2",
    "tier": "comfort",
    "name": "全季酒店（咸阳世纪大道商圈）",
    "area": "秦都区世纪大道",
    "price": "约260-400元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "xianyang"
  },
  {
    "id": "xianyang_h3",
    "tier": "upscale",
    "name": "咸阳宾馆",
    "area": "秦都区",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "xianyang"
  },
  {
    "id": "xianyang_h4",
    "tier": "luxury",
    "name": "咸阳海泉湾维景国际大酒店",
    "area": "渭城区海泉湾",
    "price": "约700-1200元/晚",
    "note": "温泉度假五星，具体门店与价格以预订平台实时为准",
    "tags": [
      "五星",
      "温泉"
    ],
    "cityId": "xianyang"
  },
  {
    "id": "weinan_h1",
    "tier": "economy",
    "name": "汉庭酒店（渭南东风大街商圈）",
    "area": "临渭区东风大街",
    "price": "约120-200元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "weinan"
  },
  {
    "id": "weinan_h2",
    "tier": "comfort",
    "name": "全季酒店（渭南市中心）",
    "area": "临渭区市中心",
    "price": "约250-380元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "weinan"
  },
  {
    "id": "weinan_h3",
    "tier": "upscale",
    "name": "渭南宾馆",
    "area": "临渭区",
    "price": "约380-600元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "weinan"
  },
  {
    "id": "weinan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（渭南市中心）",
    "area": "临渭区",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "weinan"
  },
  {
    "id": "yanan_h1",
    "tier": "economy",
    "name": "汉庭酒店（延安二道街商圈）",
    "area": "宝塔区二道街",
    "price": "约130-220元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "yanan"
  },
  {
    "id": "yanan_h2",
    "tier": "comfort",
    "name": "全季酒店（延安宝塔山商圈）",
    "area": "宝塔区宝塔山周边",
    "price": "约260-400元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "yanan"
  },
  {
    "id": "yanan_h3",
    "tier": "upscale",
    "name": "延安宾馆",
    "area": "宝塔区",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "yanan"
  },
  {
    "id": "yanan_h4",
    "tier": "luxury",
    "name": "当地高端酒店（延安市中心）",
    "area": "宝塔区/新区",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yanan"
  },
  {
    "id": "hanzhong_h1",
    "tier": "economy",
    "name": "汉庭酒店（汉中中心广场商圈）",
    "area": "汉台区中心广场",
    "price": "约120-200元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "hanzhong"
  },
  {
    "id": "hanzhong_h2",
    "tier": "comfort",
    "name": "全季酒店（汉中汉台区商圈）",
    "area": "汉台区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "hanzhong"
  },
  {
    "id": "hanzhong_h3",
    "tier": "upscale",
    "name": "汉中宾馆",
    "area": "汉台区",
    "price": "约380-600元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "hanzhong"
  },
  {
    "id": "hanzhong_h4",
    "tier": "luxury",
    "name": "当地高端酒店（汉中市中心）",
    "area": "汉台区",
    "price": "约600-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "hanzhong"
  },
  {
    "id": "yulin_sn_h1",
    "tier": "economy",
    "name": "汉庭酒店（榆林新建路商圈）",
    "area": "榆阳区新建路",
    "price": "约130-220元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "yulin_sn"
  },
  {
    "id": "yulin_sn_h2",
    "tier": "comfort",
    "name": "全季酒店（榆林高新区商圈）",
    "area": "榆林高新区",
    "price": "约260-400元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "yulin_sn"
  },
  {
    "id": "yulin_sn_h3",
    "tier": "upscale",
    "name": "榆林宾馆",
    "area": "榆阳区",
    "price": "约400-650元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "yulin_sn"
  },
  {
    "id": "yulin_sn_h4",
    "tier": "luxury",
    "name": "当地高端酒店（榆林市中心）",
    "area": "榆阳区/高新区",
    "price": "约600-1100元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端"
    ],
    "cityId": "yulin_sn"
  },
  {
    "id": "ankang_h1",
    "tier": "economy",
    "name": "汉庭酒店（安康金州路商圈）",
    "area": "汉滨区金州路",
    "price": "约120-200元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "ankang"
  },
  {
    "id": "ankang_h2",
    "tier": "comfort",
    "name": "全季酒店（安康高新区商圈）",
    "area": "安康高新区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "ankang"
  },
  {
    "id": "ankang_h3",
    "tier": "upscale",
    "name": "安康宾馆",
    "area": "汉滨区",
    "price": "约380-600元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "ankang"
  },
  {
    "id": "shangluo_h1",
    "tier": "economy",
    "name": "汉庭酒店（商洛州城路商圈）",
    "area": "商州区州城路",
    "price": "约120-200元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "shangluo"
  },
  {
    "id": "shangluo_h2",
    "tier": "comfort",
    "name": "全季酒店（商洛商州区商圈）",
    "area": "商州区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "shangluo"
  },
  {
    "id": "shangluo_h3",
    "tier": "upscale",
    "name": "商洛宾馆",
    "area": "商州区",
    "price": "约380-600元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "shangluo"
  },
  {
    "id": "yinchuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（银川鼓楼商圈）",
    "area": "兴庆区鼓楼",
    "price": "约140-230元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "yinchuan"
  },
  {
    "id": "yinchuan_h2",
    "tier": "comfort",
    "name": "全季酒店（银川金凤区商圈）",
    "area": "金凤区",
    "price": "约280-420元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "yinchuan"
  },
  {
    "id": "yinchuan_h3",
    "tier": "upscale",
    "name": "万达嘉华酒店（银川金凤区商圈）",
    "area": "金凤区万达广场",
    "price": "约450-700元/晚",
    "note": "高端商务，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "yinchuan"
  },
  {
    "id": "yinchuan_h4",
    "tier": "luxury",
    "name": "银川悦海宾馆",
    "area": "金凤区",
    "price": "约700-1200元/晚",
    "note": "本地高端国宾馆，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "国宾馆"
    ],
    "cityId": "yinchuan"
  },
  {
    "id": "shizuishan_h1",
    "tier": "economy",
    "name": "汉庭酒店（石嘴山大武口商圈）",
    "area": "大武口区",
    "price": "约120-200元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "shizuishan"
  },
  {
    "id": "shizuishan_h2",
    "tier": "comfort",
    "name": "全季酒店（石嘴山大武口商圈）",
    "area": "大武口区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "shizuishan"
  },
  {
    "id": "shizuishan_h3",
    "tier": "upscale",
    "name": "石嘴山宾馆",
    "area": "大武口区",
    "price": "约380-600元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "shizuishan"
  },
  {
    "id": "wuzhong_h1",
    "tier": "economy",
    "name": "汉庭酒店（吴忠利通区商圈）",
    "area": "利通区",
    "price": "约120-200元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "wuzhong"
  },
  {
    "id": "wuzhong_h2",
    "tier": "comfort",
    "name": "全季酒店（吴忠利通区商圈）",
    "area": "利通区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "wuzhong"
  },
  {
    "id": "wuzhong_h3",
    "tier": "upscale",
    "name": "吴忠宾馆",
    "area": "利通区",
    "price": "约380-600元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "wuzhong"
  },
  {
    "id": "guyuan_h1",
    "tier": "economy",
    "name": "汉庭酒店（固原原州区商圈）",
    "area": "原州区",
    "price": "约120-200元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "guyuan"
  },
  {
    "id": "guyuan_h2",
    "tier": "comfort",
    "name": "全季酒店（固原原州区商圈）",
    "area": "原州区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "guyuan"
  },
  {
    "id": "guyuan_h3",
    "tier": "upscale",
    "name": "固原宾馆",
    "area": "原州区",
    "price": "约380-600元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "guyuan"
  },
  {
    "id": "zhongwei_h1",
    "tier": "economy",
    "name": "汉庭酒店（中卫沙坡头区商圈）",
    "area": "沙坡头区",
    "price": "约120-200元/晚",
    "note": "经济连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁",
      "经济"
    ],
    "cityId": "zhongwei"
  },
  {
    "id": "zhongwei_h2",
    "tier": "comfort",
    "name": "全季酒店（中卫沙坡头区商圈）",
    "area": "沙坡头区",
    "price": "约250-380元/晚",
    "note": "中端连锁，品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "连锁"
    ],
    "cityId": "zhongwei"
  },
  {
    "id": "zhongwei_h3",
    "tier": "upscale",
    "name": "中卫宾馆",
    "area": "沙坡头区",
    "price": "约380-600元/晚",
    "note": "本地知名高档酒店，具体价格以预订平台实时为准",
    "tags": [
      "高档"
    ],
    "cityId": "zhongwei"
  },
  {
    "id": "zhongwei_h4",
    "tier": "luxury",
    "name": "沙坡头沙漠星星酒店",
    "area": "沙坡头景区/腾格里沙漠",
    "price": "约800-1500元/晚",
    "note": "沙漠特色高端酒店，具体门店与价格以预订平台实时为准",
    "tags": [
      "高端",
      "沙漠"
    ],
    "cityId": "zhongwei"
  },
  {
    "id": "beijing_h1",
    "tier": "economy",
    "name": "汉庭酒店（北京前门/王府井商圈）",
    "area": "前门/王府井",
    "price": "约200-320元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "beijing"
  },
  {
    "id": "beijing_h2",
    "tier": "comfort",
    "name": "全季酒店（北京王府井/国贸）",
    "area": "王府井/国贸",
    "price": "约380-520元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "beijing"
  },
  {
    "id": "beijing_h3",
    "tier": "upscale",
    "name": "北京希尔顿酒店（东三环）",
    "area": "东三环/亮马桥",
    "price": "约700-1000元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "beijing"
  },
  {
    "id": "beijing_h4",
    "tier": "luxury",
    "name": "北京王府井文华东方酒店",
    "area": "王府井",
    "price": "约2500-4500元/晚",
    "note": "国际奢华，城市地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "beijing"
  },
  {
    "id": "shanghai_h1",
    "tier": "economy",
    "name": "汉庭酒店（上海人民广场/南京路）",
    "area": "人民广场/南京路",
    "price": "约220-340元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "shanghai"
  },
  {
    "id": "shanghai_h2",
    "tier": "comfort",
    "name": "全季酒店（上海静安寺/陆家嘴）",
    "area": "静安寺/陆家嘴",
    "price": "约400-560元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "shanghai"
  },
  {
    "id": "shanghai_h3",
    "tier": "upscale",
    "name": "上海静安希尔顿酒店",
    "area": "静安寺",
    "price": "约750-1100元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "shanghai"
  },
  {
    "id": "shanghai_h4",
    "tier": "luxury",
    "name": "上海浦东丽思卡尔顿酒店",
    "area": "陆家嘴",
    "price": "约2200-4000元/晚",
    "note": "国际奢华，江景地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "shanghai"
  },
  {
    "id": "chengdu_h1",
    "tier": "economy",
    "name": "汉庭酒店（成都春熙路/太古里）",
    "area": "春熙路/太古里",
    "price": "约160-260元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "chengdu"
  },
  {
    "id": "chengdu_h2",
    "tier": "comfort",
    "name": "全季酒店（成都天府广场/宽窄巷子）",
    "area": "天府广场/宽窄巷子",
    "price": "约300-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "chengdu"
  },
  {
    "id": "chengdu_h3",
    "tier": "upscale",
    "name": "成都希尔顿酒店（天府大道）",
    "area": "天府大道/金融城",
    "price": "约550-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "chengdu"
  },
  {
    "id": "chengdu_h4",
    "tier": "luxury",
    "name": "成都博舍酒店（太古里）",
    "area": "太古里",
    "price": "约1800-3200元/晚",
    "note": "奢华设计酒店，城市地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "chengdu"
  },
  {
    "id": "chongqing_h1",
    "tier": "economy",
    "name": "汉庭酒店（重庆解放碑/洪崖洞）",
    "area": "解放碑/洪崖洞",
    "price": "约150-240元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "chongqing"
  },
  {
    "id": "chongqing_h2",
    "tier": "comfort",
    "name": "全季酒店（重庆观音桥/解放碑）",
    "area": "观音桥/解放碑",
    "price": "约280-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "chongqing"
  },
  {
    "id": "chongqing_h3",
    "tier": "upscale",
    "name": "重庆希尔顿酒店（两路口）",
    "area": "两路口/渝中",
    "price": "约500-750元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "chongqing"
  },
  {
    "id": "chongqing_h4",
    "tier": "luxury",
    "name": "重庆来福士洲际酒店",
    "area": "朝天门/来福士",
    "price": "约1200-2200元/晚",
    "note": "国际五星，江景地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "chongqing"
  },
  {
    "id": "xian_h1",
    "tier": "economy",
    "name": "汉庭酒店（西安钟楼/回民街）",
    "area": "钟楼/回民街",
    "price": "约150-240元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "xian"
  },
  {
    "id": "xian_h2",
    "tier": "comfort",
    "name": "全季酒店（西安大雁塔/小寨）",
    "area": "大雁塔/小寨",
    "price": "约280-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "xian"
  },
  {
    "id": "xian_h3",
    "tier": "upscale",
    "name": "西安希尔顿酒店（曲江）",
    "area": "曲江新区",
    "price": "约500-750元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "xian"
  },
  {
    "id": "xian_h4",
    "tier": "luxury",
    "name": "西安索菲特传奇酒店（人民大厦）",
    "area": "新城广场",
    "price": "约1300-2400元/晚",
    "note": "国际奢华，历史建筑地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "xian"
  },
  {
    "id": "hangzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（杭州西湖/湖滨）",
    "area": "西湖/湖滨",
    "price": "约180-280元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "hangzhou"
  },
  {
    "id": "hangzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（杭州武林/西湖）",
    "area": "武林广场/西湖",
    "price": "约320-460元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "hangzhou"
  },
  {
    "id": "hangzhou_h3",
    "tier": "upscale",
    "name": "杭州希尔顿酒店（钱江新城）",
    "area": "钱江新城",
    "price": "约600-900元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "hangzhou"
  },
  {
    "id": "hangzhou_h4",
    "tier": "luxury",
    "name": "杭州西子湖四季酒店",
    "area": "西湖/灵隐",
    "price": "约2500-4500元/晚",
    "note": "国际奢华，湖景度假地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "hangzhou"
  },
  {
    "id": "nanjing_h1",
    "tier": "economy",
    "name": "汉庭酒店（南京新街口/夫子庙）",
    "area": "新街口/夫子庙",
    "price": "约160-260元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "nanjing"
  },
  {
    "id": "nanjing_h2",
    "tier": "comfort",
    "name": "全季酒店（南京新街口/玄武湖）",
    "area": "新街口/玄武湖",
    "price": "约300-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "nanjing"
  },
  {
    "id": "nanjing_h3",
    "tier": "upscale",
    "name": "南京希尔顿酒店（河西）",
    "area": "河西/奥体",
    "price": "约550-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "nanjing"
  },
  {
    "id": "nanjing_h4",
    "tier": "luxury",
    "name": "南京丽思卡尔顿酒店（新街口）",
    "area": "新街口",
    "price": "约1600-2800元/晚",
    "note": "国际奢华，城市地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "nanjing"
  },
  {
    "id": "changsha_h1",
    "tier": "economy",
    "name": "汉庭酒店（长沙五一广场/太平街）",
    "area": "五一广场/太平街",
    "price": "约150-240元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "changsha"
  },
  {
    "id": "changsha_h2",
    "tier": "comfort",
    "name": "全季酒店（长沙岳麓山/橘子洲）",
    "area": "岳麓山/橘子洲",
    "price": "约280-400元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "changsha"
  },
  {
    "id": "changsha_h3",
    "tier": "upscale",
    "name": "长沙希尔顿酒店（开福）",
    "area": "开福区/湘江",
    "price": "约500-750元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "changsha"
  },
  {
    "id": "changsha_h4",
    "tier": "luxury",
    "name": "长沙瑞吉酒店（运达中央广场）",
    "area": "雨花区",
    "price": "约1200-2200元/晚",
    "note": "国际奢华，城市地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "changsha"
  },
  {
    "id": "guangzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（广州北京路/上下九）",
    "area": "北京路/上下九",
    "price": "约180-280元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "guangzhou"
  },
  {
    "id": "guangzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（广州天河/珠江新城）",
    "area": "天河/珠江新城",
    "price": "约340-480元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "guangzhou"
  },
  {
    "id": "guangzhou_h3",
    "tier": "upscale",
    "name": "广州希尔顿酒店（天河）",
    "area": "天河/珠江新城",
    "price": "约650-950元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "guangzhou"
  },
  {
    "id": "guangzhou_h4",
    "tier": "luxury",
    "name": "广州四季酒店（珠江新城）",
    "area": "珠江新城",
    "price": "约1800-3200元/晚",
    "note": "国际奢华，江景地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "guangzhou"
  },
  {
    "id": "suzhou_h1",
    "tier": "economy",
    "name": "汉庭酒店（苏州观前街/平江路）",
    "area": "观前街/平江路",
    "price": "约160-260元/晚",
    "note": "经济连锁，近地铁，出行便利",
    "tags": [
      "连锁",
      "近地铁"
    ],
    "cityId": "suzhou"
  },
  {
    "id": "suzhou_h2",
    "tier": "comfort",
    "name": "全季酒店（苏州工业园区/金鸡湖）",
    "area": "工业园区/金鸡湖",
    "price": "约300-420元/晚",
    "note": "中端连锁，品质稳定",
    "tags": [
      "连锁"
    ],
    "cityId": "suzhou"
  },
  {
    "id": "suzhou_h3",
    "tier": "upscale",
    "name": "苏州希尔顿酒店（工业园区）",
    "area": "工业园区/金鸡湖",
    "price": "约550-800元/晚",
    "note": "品牌档位参考，具体门店与价格以预订平台实时为准",
    "tags": [
      "商务"
    ],
    "cityId": "suzhou"
  },
  {
    "id": "suzhou_h4",
    "tier": "luxury",
    "name": "苏州柏悦酒店（金鸡湖）",
    "area": "金鸡湖",
    "price": "约1600-2800元/晚",
    "note": "国际奢华，湖景地标",
    "tags": [
      "五星",
      "奢华"
    ],
    "cityId": "suzhou"
  },
  {
    "id": "tj_h1",
    "cityId": "tianjin",
    "name": "汉庭酒店（天津小白楼店）",
    "area": "小白楼/五大道",
    "tier": "economy",
    "price": "约170-260元/晚",
    "note": "经济连锁，步行可达五大道，地铁小白楼站换乘方便",
    "tags": [
      "连锁",
      "近地铁"
    ]
  },
  {
    "id": "tj_h2",
    "cityId": "tianjin",
    "name": "全季酒店（天津五大道店）",
    "area": "五大道/营口道",
    "tier": "comfort",
    "price": "约300-420元/晚",
    "note": "中端连锁，房间安静，适合家庭与商务出行",
    "tags": [
      "连锁",
      "安静"
    ]
  },
  {
    "id": "tj_h3",
    "cityId": "tianjin",
    "name": "桔子水晶天津滨江道酒店",
    "area": "滨江道/西开教堂",
    "tier": "comfort",
    "price": "约320-450元/晚",
    "note": "紧邻滨江道商圈，逛街吃饭都近，夜间略吵",
    "tags": [
      "商圈",
      "设计感"
    ]
  },
  {
    "id": "tj_h4",
    "cityId": "tianjin",
    "name": "天津中心唐拉雅秀酒店",
    "area": "河西文化中心",
    "tier": "upscale",
    "price": "约600-900元/晚",
    "note": "高层视野好，距天津博物馆、自然博物馆步行可达",
    "tags": [
      "高层",
      "近博物馆"
    ]
  },
  {
    "id": "tj_h5",
    "cityId": "tianjin",
    "name": "天津利顺德大饭店",
    "area": "小白楼/解放北路",
    "tier": "luxury",
    "price": "约900-1600元/晚",
    "note": "百年历史饭店，名人套房与老电梯是看点，适合纪念日",
    "tags": [
      "历史建筑",
      "奢华"
    ]
  },
  {
    "id": "hongkong_h1",
    "tier": "economy",
    "name": "宜必思香港北角酒店",
    "area": "北角",
    "price": "约450-850港币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "hongkong"
  },
  {
    "id": "hongkong_h2",
    "tier": "economy",
    "name": "香港红茶馆酒店（油麻地店）",
    "area": "油麻地",
    "price": "约450-850港币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "hongkong"
  },
  {
    "id": "hongkong_h3",
    "tier": "comfort",
    "name": "香港逸东酒店",
    "area": "佐敦",
    "price": "约800-1400港币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "hongkong"
  },
  {
    "id": "hongkong_h4",
    "tier": "comfort",
    "name": "香港湾仔帝盛酒店",
    "area": "湾仔",
    "price": "约800-1400港币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "hongkong"
  },
  {
    "id": "hongkong_h5",
    "tier": "upscale",
    "name": "香港维港凯悦尚萃酒店",
    "area": "北角",
    "price": "约1300-2200港币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "hongkong"
  },
  {
    "id": "hongkong_h6",
    "tier": "upscale",
    "name": "香港康得思酒店",
    "area": "旺角",
    "price": "约1300-2200港币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "hongkong"
  },
  {
    "id": "hongkong_h7",
    "tier": "luxury",
    "name": "香港半岛酒店",
    "area": "尖沙咀",
    "price": "约2500-5000港币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "hongkong"
  },
  {
    "id": "hongkong_h8",
    "tier": "luxury",
    "name": "香港四季酒店",
    "area": "中环",
    "price": "约2500-5000港币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "hongkong"
  },
  {
    "id": "macau_h1",
    "tier": "economy",
    "name": "澳门英京酒店",
    "area": "澳门半岛",
    "price": "约450-850澳门币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "macau"
  },
  {
    "id": "macau_h2",
    "tier": "economy",
    "name": "澳门万事发酒店",
    "area": "澳门半岛",
    "price": "约450-850澳门币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "macau"
  },
  {
    "id": "macau_h3",
    "tier": "comfort",
    "name": "澳门骏龙酒店",
    "area": "氹仔",
    "price": "约800-1400澳门币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "macau"
  },
  {
    "id": "macau_h4",
    "tier": "comfort",
    "name": "澳门金龙酒店",
    "area": "澳门半岛",
    "price": "约800-1400澳门币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "macau"
  },
  {
    "id": "macau_h5",
    "tier": "upscale",
    "name": "澳门威尼斯人",
    "area": "路氹城",
    "price": "约1300-2200澳门币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "macau"
  },
  {
    "id": "macau_h6",
    "tier": "upscale",
    "name": "澳门巴黎人",
    "area": "路氹城",
    "price": "约1300-2200澳门币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "macau"
  },
  {
    "id": "macau_h7",
    "tier": "luxury",
    "name": "澳门伦敦人酒店",
    "area": "路氹城",
    "price": "约2500-5000澳门币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "macau"
  },
  {
    "id": "macau_h8",
    "tier": "luxury",
    "name": "澳门永利皇宫",
    "area": "路氹城",
    "price": "约2500-5000澳门币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "macau"
  },
  {
    "id": "taipei_h1",
    "tier": "economy",
    "name": "台北日记旅店（西门町馆）",
    "area": "万华区",
    "price": "约900-1800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taipei"
  },
  {
    "id": "taipei_h2",
    "tier": "economy",
    "name": "捷丝旅（台北西门町馆）",
    "area": "万华区",
    "price": "约900-1800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taipei"
  },
  {
    "id": "taipei_h3",
    "tier": "comfort",
    "name": "台北德立庄酒店",
    "area": "中正区",
    "price": "约1700-3000新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taipei"
  },
  {
    "id": "taipei_h4",
    "tier": "comfort",
    "name": "台北洛碁大饭店（中华馆）",
    "area": "万华区",
    "price": "约1700-3000新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taipei"
  },
  {
    "id": "taipei_h5",
    "tier": "upscale",
    "name": "台北兄弟大饭店",
    "area": "松山区",
    "price": "约3000-4800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taipei"
  },
  {
    "id": "taipei_h6",
    "tier": "upscale",
    "name": "台北神旺大饭店",
    "area": "大安区",
    "price": "约3000-4800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taipei"
  },
  {
    "id": "taipei_h7",
    "tier": "luxury",
    "name": "台北文华东方酒店",
    "area": "松山区",
    "price": "约5200-9800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taipei"
  },
  {
    "id": "taipei_h8",
    "tier": "luxury",
    "name": "台北W饭店",
    "area": "信义区",
    "price": "约5200-9800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taipei"
  },
  {
    "id": "taichung_h1",
    "tier": "economy",
    "name": "台中宝岛53行馆",
    "area": "中区",
    "price": "约900-1800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taichung"
  },
  {
    "id": "taichung_h2",
    "tier": "economy",
    "name": "台中巧合大饭店",
    "area": "中区",
    "price": "约900-1800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taichung"
  },
  {
    "id": "taichung_h3",
    "tier": "comfort",
    "name": "台中公园智选假日饭店",
    "area": "中区",
    "price": "约1700-3000新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taichung"
  },
  {
    "id": "taichung_h4",
    "tier": "comfort",
    "name": "台中全国大饭店",
    "area": "西区",
    "price": "约1700-3000新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taichung"
  },
  {
    "id": "taichung_h5",
    "tier": "upscale",
    "name": "台中长荣桂冠酒店",
    "area": "西区",
    "price": "约3000-4800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taichung"
  },
  {
    "id": "taichung_h6",
    "tier": "upscale",
    "name": "台中金典酒店",
    "area": "西区",
    "price": "约3000-4800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taichung"
  },
  {
    "id": "taichung_h7",
    "tier": "luxury",
    "name": "台中林酒店",
    "area": "西屯区",
    "price": "约5200-9800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taichung"
  },
  {
    "id": "taichung_h8",
    "tier": "luxury",
    "name": "台中日月千禧酒店",
    "area": "西屯区",
    "price": "约5200-9800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "taichung"
  },
  {
    "id": "kaohsiung_h1",
    "tier": "economy",
    "name": "康桥商旅（高雄六合夜市七贤馆）",
    "area": "新兴区",
    "price": "约900-1800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "kaohsiung"
  },
  {
    "id": "kaohsiung_h2",
    "tier": "economy",
    "name": "佳适旅舍（高雄站前馆）",
    "area": "三民区",
    "price": "约900-1800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "kaohsiung"
  },
  {
    "id": "kaohsiung_h3",
    "tier": "comfort",
    "name": "高雄福容大饭店",
    "area": "盐埕区",
    "price": "约1700-3000新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "kaohsiung"
  },
  {
    "id": "kaohsiung_h4",
    "tier": "comfort",
    "name": "高雄翰品酒店",
    "area": "盐埕区",
    "price": "约1700-3000新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "kaohsiung"
  },
  {
    "id": "kaohsiung_h5",
    "tier": "upscale",
    "name": "高雄汉来大饭店",
    "area": "前金区",
    "price": "约3000-4800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "kaohsiung"
  },
  {
    "id": "kaohsiung_h6",
    "tier": "upscale",
    "name": "高雄承亿酒店",
    "area": "前镇区",
    "price": "约3000-4800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "kaohsiung"
  },
  {
    "id": "kaohsiung_h7",
    "tier": "luxury",
    "name": "高雄洲际酒店",
    "area": "前镇区",
    "price": "约5200-9800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "kaohsiung"
  },
  {
    "id": "kaohsiung_h8",
    "tier": "luxury",
    "name": "高雄晶英国际行馆",
    "area": "前镇区",
    "price": "约5200-9800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "kaohsiung"
  },
  {
    "id": "tainan_h1",
    "tier": "economy",
    "name": "台南剑桥大饭店（台南馆）",
    "area": "北区",
    "price": "约900-1800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "tainan"
  },
  {
    "id": "tainan_h2",
    "tier": "economy",
    "name": "台南铁道大饭店",
    "area": "东区",
    "price": "约900-1800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "tainan"
  },
  {
    "id": "tainan_h3",
    "tier": "comfort",
    "name": "台南富信大饭店",
    "area": "北区",
    "price": "约1700-3000新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "tainan"
  },
  {
    "id": "tainan_h4",
    "tier": "comfort",
    "name": "台南老爷行旅",
    "area": "东区",
    "price": "约1700-3000新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "tainan"
  },
  {
    "id": "tainan_h5",
    "tier": "upscale",
    "name": "台南桂田酒店",
    "area": "永康区",
    "price": "约3000-4800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "tainan"
  },
  {
    "id": "tainan_h6",
    "tier": "upscale",
    "name": "台南大员皇冠假日酒店",
    "area": "安平区",
    "price": "约3000-4800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "tainan"
  },
  {
    "id": "tainan_h7",
    "tier": "luxury",
    "name": "台南晶英酒店",
    "area": "中西区",
    "price": "约5200-9800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "tainan"
  },
  {
    "id": "tainan_h8",
    "tier": "luxury",
    "name": "台南香格里拉远东国际大饭店",
    "area": "东区",
    "price": "约5200-9800新台币/晚",
    "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
    "tags": [
      "品牌酒店",
      "参考价"
    ],
    "cityId": "tainan"
  },
  {
    "id": "beijing_h5",
    "tier": "economy",
    "name": "汉庭酒店（北京中心商圈）",
    "area": "故宫-王府井-前门片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "beijing"
  },
  {
    "id": "beijing_h6",
    "tier": "comfort",
    "name": "全季酒店（北京中心商圈）",
    "area": "故宫-王府井-前门片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "beijing"
  },
  {
    "id": "beijing_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（北京中心商圈）",
    "area": "故宫-王府井-前门片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "beijing"
  },
  {
    "id": "beijing_h8",
    "tier": "luxury",
    "name": "万豪酒店（北京中心商圈）",
    "area": "故宫-王府井-前门片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "beijing"
  },
  {
    "id": "shanghai_h5",
    "tier": "economy",
    "name": "汉庭酒店（上海中心商圈）",
    "area": "外滩-豫园-南京路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shanghai"
  },
  {
    "id": "shanghai_h6",
    "tier": "comfort",
    "name": "全季酒店（上海中心商圈）",
    "area": "外滩-豫园-南京路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shanghai"
  },
  {
    "id": "shanghai_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（上海中心商圈）",
    "area": "外滩-豫园-南京路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shanghai"
  },
  {
    "id": "shanghai_h8",
    "tier": "luxury",
    "name": "万豪酒店（上海中心商圈）",
    "area": "外滩-豫园-南京路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shanghai"
  },
  {
    "id": "chengdu_h5",
    "tier": "economy",
    "name": "汉庭酒店（成都中心商圈）",
    "area": "春熙路-太古里-骡马市片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chengdu"
  },
  {
    "id": "chengdu_h6",
    "tier": "comfort",
    "name": "全季酒店（成都中心商圈）",
    "area": "春熙路-太古里-骡马市片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chengdu"
  },
  {
    "id": "chengdu_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（成都中心商圈）",
    "area": "春熙路-太古里-骡马市片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chengdu"
  },
  {
    "id": "chengdu_h8",
    "tier": "luxury",
    "name": "万豪酒店（成都中心商圈）",
    "area": "春熙路-太古里-骡马市片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chengdu"
  },
  {
    "id": "chongqing_h5",
    "tier": "economy",
    "name": "汉庭酒店（重庆中心商圈）",
    "area": "解放碑-洪崖洞-长江索道片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chongqing"
  },
  {
    "id": "chongqing_h6",
    "tier": "comfort",
    "name": "全季酒店（重庆中心商圈）",
    "area": "解放碑-洪崖洞-长江索道片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chongqing"
  },
  {
    "id": "chongqing_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（重庆中心商圈）",
    "area": "解放碑-洪崖洞-长江索道片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chongqing"
  },
  {
    "id": "chongqing_h8",
    "tier": "luxury",
    "name": "万豪酒店（重庆中心商圈）",
    "area": "解放碑-洪崖洞-长江索道片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chongqing"
  },
  {
    "id": "xian_h5",
    "tier": "economy",
    "name": "汉庭酒店（西安中心商圈）",
    "area": "城墙-钟鼓楼-回民街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xian"
  },
  {
    "id": "xian_h6",
    "tier": "comfort",
    "name": "全季酒店（西安中心商圈）",
    "area": "城墙-钟鼓楼-回民街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xian"
  },
  {
    "id": "xian_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（西安中心商圈）",
    "area": "城墙-钟鼓楼-回民街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xian"
  },
  {
    "id": "xian_h8",
    "tier": "luxury",
    "name": "万豪酒店（西安中心商圈）",
    "area": "城墙-钟鼓楼-回民街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xian"
  },
  {
    "id": "hangzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（杭州中心商圈）",
    "area": "西湖环湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hangzhou"
  },
  {
    "id": "hangzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（杭州中心商圈）",
    "area": "西湖环湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hangzhou"
  },
  {
    "id": "hangzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（杭州中心商圈）",
    "area": "西湖环湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hangzhou"
  },
  {
    "id": "hangzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（杭州中心商圈）",
    "area": "西湖环湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hangzhou"
  },
  {
    "id": "nanjing_h5",
    "tier": "economy",
    "name": "汉庭酒店（南京中心商圈）",
    "area": "中山陵-明孝陵-南博片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanjing"
  },
  {
    "id": "nanjing_h6",
    "tier": "comfort",
    "name": "全季酒店（南京中心商圈）",
    "area": "中山陵-明孝陵-南博片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanjing"
  },
  {
    "id": "nanjing_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南京中心商圈）",
    "area": "中山陵-明孝陵-南博片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanjing"
  },
  {
    "id": "nanjing_h8",
    "tier": "luxury",
    "name": "万豪酒店（南京中心商圈）",
    "area": "中山陵-明孝陵-南博片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanjing"
  },
  {
    "id": "changsha_h5",
    "tier": "economy",
    "name": "汉庭酒店（长沙中心商圈）",
    "area": "五一广场-太平老街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changsha"
  },
  {
    "id": "changsha_h6",
    "tier": "comfort",
    "name": "全季酒店（长沙中心商圈）",
    "area": "五一广场-太平老街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changsha"
  },
  {
    "id": "changsha_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（长沙中心商圈）",
    "area": "五一广场-太平老街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changsha"
  },
  {
    "id": "changsha_h8",
    "tier": "luxury",
    "name": "万豪酒店（长沙中心商圈）",
    "area": "五一广场-太平老街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changsha"
  },
  {
    "id": "guangzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（广州中心商圈）",
    "area": "上下九-沙面-永庆坊片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangzhou"
  },
  {
    "id": "guangzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（广州中心商圈）",
    "area": "上下九-沙面-永庆坊片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangzhou"
  },
  {
    "id": "guangzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（广州中心商圈）",
    "area": "上下九-沙面-永庆坊片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangzhou"
  },
  {
    "id": "guangzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（广州中心商圈）",
    "area": "上下九-沙面-永庆坊片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangzhou"
  },
  {
    "id": "suzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（苏州中心商圈）",
    "area": "拙政园-苏博-平江路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suzhou"
  },
  {
    "id": "suzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（苏州中心商圈）",
    "area": "拙政园-苏博-平江路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suzhou"
  },
  {
    "id": "suzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（苏州中心商圈）",
    "area": "拙政园-苏博-平江路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suzhou"
  },
  {
    "id": "suzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（苏州中心商圈）",
    "area": "拙政园-苏博-平江路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suzhou"
  },
  {
    "id": "shijiazhuang_h5",
    "tier": "economy",
    "name": "汉庭酒店（石家庄中心商圈）",
    "area": "中山路-北国商城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shijiazhuang"
  },
  {
    "id": "shijiazhuang_h6",
    "tier": "comfort",
    "name": "全季酒店（石家庄中心商圈）",
    "area": "中山路-北国商城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shijiazhuang"
  },
  {
    "id": "shijiazhuang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（石家庄中心商圈）",
    "area": "中山路-北国商城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shijiazhuang"
  },
  {
    "id": "shijiazhuang_h8",
    "tier": "luxury",
    "name": "万豪酒店（石家庄中心商圈）",
    "area": "中山路-北国商城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shijiazhuang"
  },
  {
    "id": "tangshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（唐山中心商圈）",
    "area": "新华道-万达片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tangshan"
  },
  {
    "id": "tangshan_h6",
    "tier": "comfort",
    "name": "全季酒店（唐山中心商圈）",
    "area": "新华道-万达片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tangshan"
  },
  {
    "id": "tangshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（唐山中心商圈）",
    "area": "新华道-万达片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tangshan"
  },
  {
    "id": "tangshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（唐山中心商圈）",
    "area": "新华道-万达片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tangshan"
  },
  {
    "id": "qinhuangdao_h5",
    "tier": "economy",
    "name": "汉庭酒店（秦皇岛中心商圈）",
    "area": "海港区-太阳城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qinhuangdao"
  },
  {
    "id": "qinhuangdao_h6",
    "tier": "comfort",
    "name": "全季酒店（秦皇岛中心商圈）",
    "area": "海港区-太阳城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qinhuangdao"
  },
  {
    "id": "qinhuangdao_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（秦皇岛中心商圈）",
    "area": "海港区-太阳城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qinhuangdao"
  },
  {
    "id": "qinhuangdao_h8",
    "tier": "luxury",
    "name": "万豪酒店（秦皇岛中心商圈）",
    "area": "海港区-太阳城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qinhuangdao"
  },
  {
    "id": "handan_h5",
    "tier": "economy",
    "name": "汉庭酒店（邯郸中心商圈）",
    "area": "丛台-新世纪片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "handan"
  },
  {
    "id": "handan_h6",
    "tier": "comfort",
    "name": "全季酒店（邯郸中心商圈）",
    "area": "丛台-新世纪片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "handan"
  },
  {
    "id": "handan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（邯郸中心商圈）",
    "area": "丛台-新世纪片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "handan"
  },
  {
    "id": "handan_h8",
    "tier": "luxury",
    "name": "万豪酒店（邯郸中心商圈）",
    "area": "丛台-新世纪片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "handan"
  },
  {
    "id": "xingtai_h5",
    "tier": "economy",
    "name": "汉庭酒店（邢台中心商圈）",
    "area": "中兴大街-天一城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xingtai"
  },
  {
    "id": "xingtai_h6",
    "tier": "comfort",
    "name": "全季酒店（邢台中心商圈）",
    "area": "中兴大街-天一城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xingtai"
  },
  {
    "id": "xingtai_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（邢台中心商圈）",
    "area": "中兴大街-天一城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xingtai"
  },
  {
    "id": "xingtai_h8",
    "tier": "luxury",
    "name": "万豪酒店（邢台中心商圈）",
    "area": "中兴大街-天一城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xingtai"
  },
  {
    "id": "baoding_h5",
    "tier": "economy",
    "name": "汉庭酒店（保定中心商圈）",
    "area": "裕华路-直隶总督署片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoding"
  },
  {
    "id": "baoding_h6",
    "tier": "comfort",
    "name": "全季酒店（保定中心商圈）",
    "area": "裕华路-直隶总督署片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoding"
  },
  {
    "id": "baoding_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（保定中心商圈）",
    "area": "裕华路-直隶总督署片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoding"
  },
  {
    "id": "baoding_h8",
    "tier": "luxury",
    "name": "万豪酒店（保定中心商圈）",
    "area": "裕华路-直隶总督署片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoding"
  },
  {
    "id": "zhangjiakou_h5",
    "tier": "economy",
    "name": "汉庭酒店（张家口中心商圈）",
    "area": "桥西-大境门片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangjiakou"
  },
  {
    "id": "zhangjiakou_h6",
    "tier": "comfort",
    "name": "全季酒店（张家口中心商圈）",
    "area": "桥西-大境门片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangjiakou"
  },
  {
    "id": "zhangjiakou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（张家口中心商圈）",
    "area": "桥西-大境门片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangjiakou"
  },
  {
    "id": "zhangjiakou_h8",
    "tier": "luxury",
    "name": "万豪酒店（张家口中心商圈）",
    "area": "桥西-大境门片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangjiakou"
  },
  {
    "id": "chengde_h5",
    "tier": "economy",
    "name": "汉庭酒店（承德中心商圈）",
    "area": "南营子大街-避暑山庄片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chengde"
  },
  {
    "id": "chengde_h6",
    "tier": "comfort",
    "name": "全季酒店（承德中心商圈）",
    "area": "南营子大街-避暑山庄片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chengde"
  },
  {
    "id": "chengde_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（承德中心商圈）",
    "area": "南营子大街-避暑山庄片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chengde"
  },
  {
    "id": "chengde_h8",
    "tier": "luxury",
    "name": "万豪酒店（承德中心商圈）",
    "area": "南营子大街-避暑山庄片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chengde"
  },
  {
    "id": "cangzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（沧州中心商圈）",
    "area": "新华路-运河片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "cangzhou"
  },
  {
    "id": "cangzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（沧州中心商圈）",
    "area": "新华路-运河片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "cangzhou"
  },
  {
    "id": "cangzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（沧州中心商圈）",
    "area": "新华路-运河片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "cangzhou"
  },
  {
    "id": "cangzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（沧州中心商圈）",
    "area": "新华路-运河片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "cangzhou"
  },
  {
    "id": "langfang_h5",
    "tier": "economy",
    "name": "汉庭酒店（廊坊中心商圈）",
    "area": "广阳道-万达片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "langfang"
  },
  {
    "id": "langfang_h6",
    "tier": "comfort",
    "name": "全季酒店（廊坊中心商圈）",
    "area": "广阳道-万达片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "langfang"
  },
  {
    "id": "langfang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（廊坊中心商圈）",
    "area": "广阳道-万达片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "langfang"
  },
  {
    "id": "langfang_h8",
    "tier": "luxury",
    "name": "万豪酒店（廊坊中心商圈）",
    "area": "广阳道-万达片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "langfang"
  },
  {
    "id": "hengshui_h5",
    "tier": "economy",
    "name": "汉庭酒店（衡水中心商圈）",
    "area": "人民路-百货大楼片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hengshui"
  },
  {
    "id": "hengshui_h6",
    "tier": "comfort",
    "name": "全季酒店（衡水中心商圈）",
    "area": "人民路-百货大楼片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hengshui"
  },
  {
    "id": "hengshui_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（衡水中心商圈）",
    "area": "人民路-百货大楼片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hengshui"
  },
  {
    "id": "hengshui_h8",
    "tier": "luxury",
    "name": "万豪酒店（衡水中心商圈）",
    "area": "人民路-百货大楼片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hengshui"
  },
  {
    "id": "taiyuan_h5",
    "tier": "economy",
    "name": "汉庭酒店（太原中心商圈）",
    "area": "柳巷-迎泽大街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taiyuan"
  },
  {
    "id": "taiyuan_h6",
    "tier": "comfort",
    "name": "全季酒店（太原中心商圈）",
    "area": "柳巷-迎泽大街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taiyuan"
  },
  {
    "id": "taiyuan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（太原中心商圈）",
    "area": "柳巷-迎泽大街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taiyuan"
  },
  {
    "id": "taiyuan_h8",
    "tier": "luxury",
    "name": "万豪酒店（太原中心商圈）",
    "area": "柳巷-迎泽大街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taiyuan"
  },
  {
    "id": "datong_h5",
    "tier": "economy",
    "name": "汉庭酒店（大同中心商圈）",
    "area": "古城-鼓楼片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "datong"
  },
  {
    "id": "datong_h6",
    "tier": "comfort",
    "name": "全季酒店（大同中心商圈）",
    "area": "古城-鼓楼片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "datong"
  },
  {
    "id": "datong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（大同中心商圈）",
    "area": "古城-鼓楼片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "datong"
  },
  {
    "id": "datong_h8",
    "tier": "luxury",
    "name": "万豪酒店（大同中心商圈）",
    "area": "古城-鼓楼片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "datong"
  },
  {
    "id": "yangquan_h5",
    "tier": "economy",
    "name": "汉庭酒店（阳泉中心商圈）",
    "area": "南大街-滨海片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangquan"
  },
  {
    "id": "yangquan_h6",
    "tier": "comfort",
    "name": "全季酒店（阳泉中心商圈）",
    "area": "南大街-滨海片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangquan"
  },
  {
    "id": "yangquan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阳泉中心商圈）",
    "area": "南大街-滨海片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangquan"
  },
  {
    "id": "yangquan_h8",
    "tier": "luxury",
    "name": "万豪酒店（阳泉中心商圈）",
    "area": "南大街-滨海片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangquan"
  },
  {
    "id": "changzhi_h5",
    "tier": "economy",
    "name": "汉庭酒店（长治中心商圈）",
    "area": "英雄路-八一广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changzhi"
  },
  {
    "id": "changzhi_h6",
    "tier": "comfort",
    "name": "全季酒店（长治中心商圈）",
    "area": "英雄路-八一广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changzhi"
  },
  {
    "id": "changzhi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（长治中心商圈）",
    "area": "英雄路-八一广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changzhi"
  },
  {
    "id": "changzhi_h8",
    "tier": "luxury",
    "name": "万豪酒店（长治中心商圈）",
    "area": "英雄路-八一广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changzhi"
  },
  {
    "id": "jincheng_h5",
    "tier": "economy",
    "name": "汉庭酒店（晋城中心商圈）",
    "area": "凤台街-人民广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jincheng"
  },
  {
    "id": "jincheng_h6",
    "tier": "comfort",
    "name": "全季酒店（晋城中心商圈）",
    "area": "凤台街-人民广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jincheng"
  },
  {
    "id": "jincheng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（晋城中心商圈）",
    "area": "凤台街-人民广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jincheng"
  },
  {
    "id": "jincheng_h8",
    "tier": "luxury",
    "name": "万豪酒店（晋城中心商圈）",
    "area": "凤台街-人民广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jincheng"
  },
  {
    "id": "shuozhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（朔州中心商圈）",
    "area": "开发路-市政府片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shuozhou"
  },
  {
    "id": "shuozhou_h6",
    "tier": "comfort",
    "name": "全季酒店（朔州中心商圈）",
    "area": "开发路-市政府片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shuozhou"
  },
  {
    "id": "shuozhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（朔州中心商圈）",
    "area": "开发路-市政府片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shuozhou"
  },
  {
    "id": "shuozhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（朔州中心商圈）",
    "area": "开发路-市政府片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shuozhou"
  },
  {
    "id": "jinzhong_h5",
    "tier": "economy",
    "name": "汉庭酒店（晋中中心商圈）",
    "area": "榆次老城-顺城街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinzhong"
  },
  {
    "id": "jinzhong_h6",
    "tier": "comfort",
    "name": "全季酒店（晋中中心商圈）",
    "area": "榆次老城-顺城街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinzhong"
  },
  {
    "id": "jinzhong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（晋中中心商圈）",
    "area": "榆次老城-顺城街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinzhong"
  },
  {
    "id": "jinzhong_h8",
    "tier": "luxury",
    "name": "万豪酒店（晋中中心商圈）",
    "area": "榆次老城-顺城街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinzhong"
  },
  {
    "id": "yuncheng_h5",
    "tier": "economy",
    "name": "汉庭酒店（运城中心商圈）",
    "area": "河东街-南风广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yuncheng"
  },
  {
    "id": "yuncheng_h6",
    "tier": "comfort",
    "name": "全季酒店（运城中心商圈）",
    "area": "河东街-南风广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yuncheng"
  },
  {
    "id": "yuncheng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（运城中心商圈）",
    "area": "河东街-南风广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yuncheng"
  },
  {
    "id": "yuncheng_h8",
    "tier": "luxury",
    "name": "万豪酒店（运城中心商圈）",
    "area": "河东街-南风广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yuncheng"
  },
  {
    "id": "xinzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（忻州中心商圈）",
    "area": "长征街-七一北路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinzhou"
  },
  {
    "id": "xinzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（忻州中心商圈）",
    "area": "长征街-七一北路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinzhou"
  },
  {
    "id": "xinzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（忻州中心商圈）",
    "area": "长征街-七一北路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinzhou"
  },
  {
    "id": "xinzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（忻州中心商圈）",
    "area": "长征街-七一北路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinzhou"
  },
  {
    "id": "linfen_h5",
    "tier": "economy",
    "name": "汉庭酒店（临汾中心商圈）",
    "area": "鼓楼-平阳广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linfen"
  },
  {
    "id": "linfen_h6",
    "tier": "comfort",
    "name": "全季酒店（临汾中心商圈）",
    "area": "鼓楼-平阳广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linfen"
  },
  {
    "id": "linfen_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（临汾中心商圈）",
    "area": "鼓楼-平阳广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linfen"
  },
  {
    "id": "linfen_h8",
    "tier": "luxury",
    "name": "万豪酒店（临汾中心商圈）",
    "area": "鼓楼-平阳广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linfen"
  },
  {
    "id": "lvliang_h5",
    "tier": "economy",
    "name": "汉庭酒店（吕梁中心商圈）",
    "area": "离石-永宁路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lvliang"
  },
  {
    "id": "lvliang_h6",
    "tier": "comfort",
    "name": "全季酒店（吕梁中心商圈）",
    "area": "离石-永宁路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lvliang"
  },
  {
    "id": "lvliang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（吕梁中心商圈）",
    "area": "离石-永宁路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lvliang"
  },
  {
    "id": "lvliang_h8",
    "tier": "luxury",
    "name": "万豪酒店（吕梁中心商圈）",
    "area": "离石-永宁路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lvliang"
  },
  {
    "id": "huhehaote_h5",
    "tier": "economy",
    "name": "汉庭酒店（呼和浩特中心商圈）",
    "area": "中山路-大召片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huhehaote"
  },
  {
    "id": "huhehaote_h6",
    "tier": "comfort",
    "name": "全季酒店（呼和浩特中心商圈）",
    "area": "中山路-大召片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huhehaote"
  },
  {
    "id": "huhehaote_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（呼和浩特中心商圈）",
    "area": "中山路-大召片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huhehaote"
  },
  {
    "id": "huhehaote_h8",
    "tier": "luxury",
    "name": "万豪酒店（呼和浩特中心商圈）",
    "area": "中山路-大召片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huhehaote"
  },
  {
    "id": "baotou_h5",
    "tier": "economy",
    "name": "汉庭酒店（包头中心商圈）",
    "area": "钢铁大街-昆都仑片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baotou"
  },
  {
    "id": "baotou_h6",
    "tier": "comfort",
    "name": "全季酒店（包头中心商圈）",
    "area": "钢铁大街-昆都仑片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baotou"
  },
  {
    "id": "baotou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（包头中心商圈）",
    "area": "钢铁大街-昆都仑片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baotou"
  },
  {
    "id": "baotou_h8",
    "tier": "luxury",
    "name": "万豪酒店（包头中心商圈）",
    "area": "钢铁大街-昆都仑片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baotou"
  },
  {
    "id": "wuhai_h4",
    "tier": "economy",
    "name": "汉庭酒店（乌海中心商圈）",
    "area": "海勃湾-人民路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhai"
  },
  {
    "id": "wuhai_h5",
    "tier": "comfort",
    "name": "全季酒店（乌海中心商圈）",
    "area": "海勃湾-人民路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhai"
  },
  {
    "id": "wuhai_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（乌海中心商圈）",
    "area": "海勃湾-人民路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhai"
  },
  {
    "id": "wuhai_h7",
    "tier": "luxury",
    "name": "万豪酒店（乌海中心商圈）",
    "area": "海勃湾-人民路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhai"
  },
  {
    "id": "wuhai_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（乌海中心商圈）",
    "area": "海勃湾-人民路片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhai"
  },
  {
    "id": "chifeng_h5",
    "tier": "economy",
    "name": "汉庭酒店（赤峰中心商圈）",
    "area": "红山-哈达街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chifeng"
  },
  {
    "id": "chifeng_h6",
    "tier": "comfort",
    "name": "全季酒店（赤峰中心商圈）",
    "area": "红山-哈达街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chifeng"
  },
  {
    "id": "chifeng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（赤峰中心商圈）",
    "area": "红山-哈达街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chifeng"
  },
  {
    "id": "chifeng_h8",
    "tier": "luxury",
    "name": "万豪酒店（赤峰中心商圈）",
    "area": "红山-哈达街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chifeng"
  },
  {
    "id": "tongliao_h5",
    "tier": "economy",
    "name": "汉庭酒店（通辽中心商圈）",
    "area": "科尔沁-明仁大街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongliao"
  },
  {
    "id": "tongliao_h6",
    "tier": "comfort",
    "name": "全季酒店（通辽中心商圈）",
    "area": "科尔沁-明仁大街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongliao"
  },
  {
    "id": "tongliao_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（通辽中心商圈）",
    "area": "科尔沁-明仁大街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongliao"
  },
  {
    "id": "tongliao_h8",
    "tier": "luxury",
    "name": "万豪酒店（通辽中心商圈）",
    "area": "科尔沁-明仁大街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongliao"
  },
  {
    "id": "eerduosi_h5",
    "tier": "economy",
    "name": "汉庭酒店（鄂尔多斯中心商圈）",
    "area": "东胜-康巴什片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "eerduosi"
  },
  {
    "id": "eerduosi_h6",
    "tier": "comfort",
    "name": "全季酒店（鄂尔多斯中心商圈）",
    "area": "东胜-康巴什片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "eerduosi"
  },
  {
    "id": "eerduosi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（鄂尔多斯中心商圈）",
    "area": "东胜-康巴什片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "eerduosi"
  },
  {
    "id": "eerduosi_h8",
    "tier": "luxury",
    "name": "万豪酒店（鄂尔多斯中心商圈）",
    "area": "东胜-康巴什片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "eerduosi"
  },
  {
    "id": "hulunbeier_h5",
    "tier": "economy",
    "name": "汉庭酒店（呼伦贝尔中心商圈）",
    "area": "海拉尔-中央街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hulunbeier"
  },
  {
    "id": "hulunbeier_h6",
    "tier": "comfort",
    "name": "全季酒店（呼伦贝尔中心商圈）",
    "area": "海拉尔-中央街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hulunbeier"
  },
  {
    "id": "hulunbeier_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（呼伦贝尔中心商圈）",
    "area": "海拉尔-中央街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hulunbeier"
  },
  {
    "id": "hulunbeier_h8",
    "tier": "luxury",
    "name": "万豪酒店（呼伦贝尔中心商圈）",
    "area": "海拉尔-中央街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hulunbeier"
  },
  {
    "id": "bayannaoer_h4",
    "tier": "economy",
    "name": "汉庭酒店（巴彦淖尔中心商圈）",
    "area": "临河-新华街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bayannaoer"
  },
  {
    "id": "bayannaoer_h5",
    "tier": "comfort",
    "name": "全季酒店（巴彦淖尔中心商圈）",
    "area": "临河-新华街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bayannaoer"
  },
  {
    "id": "bayannaoer_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（巴彦淖尔中心商圈）",
    "area": "临河-新华街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bayannaoer"
  },
  {
    "id": "bayannaoer_h7",
    "tier": "luxury",
    "name": "万豪酒店（巴彦淖尔中心商圈）",
    "area": "临河-新华街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bayannaoer"
  },
  {
    "id": "bayannaoer_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（巴彦淖尔中心商圈）",
    "area": "临河-新华街片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bayannaoer"
  },
  {
    "id": "wulanchabu_h5",
    "tier": "economy",
    "name": "汉庭酒店（乌兰察布中心商圈）",
    "area": "集宁-恩和路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wulanchabu"
  },
  {
    "id": "wulanchabu_h6",
    "tier": "comfort",
    "name": "全季酒店（乌兰察布中心商圈）",
    "area": "集宁-恩和路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wulanchabu"
  },
  {
    "id": "wulanchabu_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（乌兰察布中心商圈）",
    "area": "集宁-恩和路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wulanchabu"
  },
  {
    "id": "wulanchabu_h8",
    "tier": "luxury",
    "name": "万豪酒店（乌兰察布中心商圈）",
    "area": "集宁-恩和路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wulanchabu"
  },
  {
    "id": "xingan_h4",
    "tier": "economy",
    "name": "汉庭酒店（兴安盟中心商圈）",
    "area": "乌兰浩特-兴安路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xingan"
  },
  {
    "id": "xingan_h5",
    "tier": "comfort",
    "name": "全季酒店（兴安盟中心商圈）",
    "area": "乌兰浩特-兴安路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xingan"
  },
  {
    "id": "xingan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（兴安盟中心商圈）",
    "area": "乌兰浩特-兴安路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xingan"
  },
  {
    "id": "xingan_h7",
    "tier": "luxury",
    "name": "万豪酒店（兴安盟中心商圈）",
    "area": "乌兰浩特-兴安路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xingan"
  },
  {
    "id": "xingan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（兴安盟中心商圈）",
    "area": "乌兰浩特-兴安路片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xingan"
  },
  {
    "id": "xilingol_h4",
    "tier": "economy",
    "name": "汉庭酒店（锡林郭勒盟中心商圈）",
    "area": "锡林浩特-贝子庙片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xilingol"
  },
  {
    "id": "xilingol_h5",
    "tier": "comfort",
    "name": "全季酒店（锡林郭勒盟中心商圈）",
    "area": "锡林浩特-贝子庙片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xilingol"
  },
  {
    "id": "xilingol_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（锡林郭勒盟中心商圈）",
    "area": "锡林浩特-贝子庙片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xilingol"
  },
  {
    "id": "xilingol_h7",
    "tier": "luxury",
    "name": "万豪酒店（锡林郭勒盟中心商圈）",
    "area": "锡林浩特-贝子庙片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xilingol"
  },
  {
    "id": "xilingol_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（锡林郭勒盟中心商圈）",
    "area": "锡林浩特-贝子庙片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xilingol"
  },
  {
    "id": "alxa_h4",
    "tier": "economy",
    "name": "汉庭酒店（阿拉善盟中心商圈）",
    "area": "巴彦浩特-新华街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "alxa"
  },
  {
    "id": "alxa_h5",
    "tier": "comfort",
    "name": "全季酒店（阿拉善盟中心商圈）",
    "area": "巴彦浩特-新华街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "alxa"
  },
  {
    "id": "alxa_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阿拉善盟中心商圈）",
    "area": "巴彦浩特-新华街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "alxa"
  },
  {
    "id": "alxa_h7",
    "tier": "luxury",
    "name": "万豪酒店（阿拉善盟中心商圈）",
    "area": "巴彦浩特-新华街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "alxa"
  },
  {
    "id": "alxa_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（阿拉善盟中心商圈）",
    "area": "巴彦浩特-新华街片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "alxa"
  },
  {
    "id": "lanzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（兰州中心商圈）",
    "area": "西关十字-张掖路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lanzhou"
  },
  {
    "id": "lanzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（兰州中心商圈）",
    "area": "西关十字-张掖路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lanzhou"
  },
  {
    "id": "lanzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（兰州中心商圈）",
    "area": "西关十字-张掖路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lanzhou"
  },
  {
    "id": "lanzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（兰州中心商圈）",
    "area": "西关十字-张掖路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lanzhou"
  },
  {
    "id": "jiayuguan_h5",
    "tier": "economy",
    "name": "汉庭酒店（嘉峪关中心商圈）",
    "area": "新华路-雄关广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiayuguan"
  },
  {
    "id": "jiayuguan_h6",
    "tier": "comfort",
    "name": "全季酒店（嘉峪关中心商圈）",
    "area": "新华路-雄关广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiayuguan"
  },
  {
    "id": "jiayuguan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（嘉峪关中心商圈）",
    "area": "新华路-雄关广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiayuguan"
  },
  {
    "id": "jiayuguan_h8",
    "tier": "luxury",
    "name": "万豪酒店（嘉峪关中心商圈）",
    "area": "新华路-雄关广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiayuguan"
  },
  {
    "id": "jinchang_h5",
    "tier": "economy",
    "name": "汉庭酒店（金昌中心商圈）",
    "area": "金川区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinchang"
  },
  {
    "id": "jinchang_h6",
    "tier": "comfort",
    "name": "全季酒店（金昌中心商圈）",
    "area": "金川区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinchang"
  },
  {
    "id": "jinchang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（金昌中心商圈）",
    "area": "金川区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinchang"
  },
  {
    "id": "jinchang_h8",
    "tier": "luxury",
    "name": "万豪酒店（金昌中心商圈）",
    "area": "金川区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinchang"
  },
  {
    "id": "baiyin_h5",
    "tier": "economy",
    "name": "汉庭酒店（白银中心商圈）",
    "area": "白银区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baiyin"
  },
  {
    "id": "baiyin_h6",
    "tier": "comfort",
    "name": "全季酒店（白银中心商圈）",
    "area": "白银区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baiyin"
  },
  {
    "id": "baiyin_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（白银中心商圈）",
    "area": "白银区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baiyin"
  },
  {
    "id": "baiyin_h8",
    "tier": "luxury",
    "name": "万豪酒店（白银中心商圈）",
    "area": "白银区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baiyin"
  },
  {
    "id": "tianshui_h5",
    "tier": "economy",
    "name": "汉庭酒店（天水中心商圈）",
    "area": "秦州古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tianshui"
  },
  {
    "id": "tianshui_h6",
    "tier": "comfort",
    "name": "全季酒店（天水中心商圈）",
    "area": "秦州古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tianshui"
  },
  {
    "id": "tianshui_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（天水中心商圈）",
    "area": "秦州古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tianshui"
  },
  {
    "id": "tianshui_h8",
    "tier": "luxury",
    "name": "万豪酒店（天水中心商圈）",
    "area": "秦州古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tianshui"
  },
  {
    "id": "wuwei_h5",
    "tier": "economy",
    "name": "汉庭酒店（武威中心商圈）",
    "area": "凉州古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuwei"
  },
  {
    "id": "wuwei_h6",
    "tier": "comfort",
    "name": "全季酒店（武威中心商圈）",
    "area": "凉州古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuwei"
  },
  {
    "id": "wuwei_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（武威中心商圈）",
    "area": "凉州古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuwei"
  },
  {
    "id": "wuwei_h8",
    "tier": "luxury",
    "name": "万豪酒店（武威中心商圈）",
    "area": "凉州古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuwei"
  },
  {
    "id": "zhangye_h5",
    "tier": "economy",
    "name": "汉庭酒店（张掖中心商圈）",
    "area": "甘州古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangye"
  },
  {
    "id": "zhangye_h6",
    "tier": "comfort",
    "name": "全季酒店（张掖中心商圈）",
    "area": "甘州古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangye"
  },
  {
    "id": "zhangye_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（张掖中心商圈）",
    "area": "甘州古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangye"
  },
  {
    "id": "zhangye_h8",
    "tier": "luxury",
    "name": "万豪酒店（张掖中心商圈）",
    "area": "甘州古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangye"
  },
  {
    "id": "pingliang_h5",
    "tier": "economy",
    "name": "汉庭酒店（平凉中心商圈）",
    "area": "崆峒区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingliang"
  },
  {
    "id": "pingliang_h6",
    "tier": "comfort",
    "name": "全季酒店（平凉中心商圈）",
    "area": "崆峒区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingliang"
  },
  {
    "id": "pingliang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（平凉中心商圈）",
    "area": "崆峒区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingliang"
  },
  {
    "id": "pingliang_h8",
    "tier": "luxury",
    "name": "万豪酒店（平凉中心商圈）",
    "area": "崆峒区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingliang"
  },
  {
    "id": "jiuquan_h5",
    "tier": "economy",
    "name": "汉庭酒店（酒泉中心商圈）",
    "area": "肃州区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiuquan"
  },
  {
    "id": "jiuquan_h6",
    "tier": "comfort",
    "name": "全季酒店（酒泉中心商圈）",
    "area": "肃州区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiuquan"
  },
  {
    "id": "jiuquan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（酒泉中心商圈）",
    "area": "肃州区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiuquan"
  },
  {
    "id": "jiuquan_h8",
    "tier": "luxury",
    "name": "万豪酒店（酒泉中心商圈）",
    "area": "肃州区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiuquan"
  },
  {
    "id": "qingyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（庆阳中心商圈）",
    "area": "西峰区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingyang"
  },
  {
    "id": "qingyang_h6",
    "tier": "comfort",
    "name": "全季酒店（庆阳中心商圈）",
    "area": "西峰区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingyang"
  },
  {
    "id": "qingyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（庆阳中心商圈）",
    "area": "西峰区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingyang"
  },
  {
    "id": "qingyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（庆阳中心商圈）",
    "area": "西峰区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingyang"
  },
  {
    "id": "dingxi_h5",
    "tier": "economy",
    "name": "汉庭酒店（定西中心商圈）",
    "area": "安定区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dingxi"
  },
  {
    "id": "dingxi_h6",
    "tier": "comfort",
    "name": "全季酒店（定西中心商圈）",
    "area": "安定区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dingxi"
  },
  {
    "id": "dingxi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（定西中心商圈）",
    "area": "安定区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dingxi"
  },
  {
    "id": "dingxi_h8",
    "tier": "luxury",
    "name": "万豪酒店（定西中心商圈）",
    "area": "安定区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dingxi"
  },
  {
    "id": "longnan_h5",
    "tier": "economy",
    "name": "汉庭酒店（陇南中心商圈）",
    "area": "武都区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "longnan"
  },
  {
    "id": "longnan_h6",
    "tier": "comfort",
    "name": "全季酒店（陇南中心商圈）",
    "area": "武都区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "longnan"
  },
  {
    "id": "longnan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（陇南中心商圈）",
    "area": "武都区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "longnan"
  },
  {
    "id": "longnan_h8",
    "tier": "luxury",
    "name": "万豪酒店（陇南中心商圈）",
    "area": "武都区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "longnan"
  },
  {
    "id": "linxia_h5",
    "tier": "economy",
    "name": "汉庭酒店（临夏州中心商圈）",
    "area": "临夏市八坊片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linxia"
  },
  {
    "id": "linxia_h6",
    "tier": "comfort",
    "name": "全季酒店（临夏州中心商圈）",
    "area": "临夏市八坊片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linxia"
  },
  {
    "id": "linxia_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（临夏州中心商圈）",
    "area": "临夏市八坊片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linxia"
  },
  {
    "id": "linxia_h8",
    "tier": "luxury",
    "name": "万豪酒店（临夏州中心商圈）",
    "area": "临夏市八坊片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linxia"
  },
  {
    "id": "gannan_h4",
    "tier": "economy",
    "name": "汉庭酒店（甘南州中心商圈）",
    "area": "夏河县城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "gannan"
  },
  {
    "id": "gannan_h5",
    "tier": "comfort",
    "name": "全季酒店（甘南州中心商圈）",
    "area": "夏河县城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "gannan"
  },
  {
    "id": "gannan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（甘南州中心商圈）",
    "area": "夏河县城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "gannan"
  },
  {
    "id": "gannan_h7",
    "tier": "luxury",
    "name": "万豪酒店（甘南州中心商圈）",
    "area": "夏河县城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "gannan"
  },
  {
    "id": "gannan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（甘南州中心商圈）",
    "area": "夏河县城片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "gannan"
  },
  {
    "id": "xining_h5",
    "tier": "economy",
    "name": "汉庭酒店（西宁中心商圈）",
    "area": "城中-东关片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xining"
  },
  {
    "id": "xining_h6",
    "tier": "comfort",
    "name": "全季酒店（西宁中心商圈）",
    "area": "城中-东关片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xining"
  },
  {
    "id": "xining_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（西宁中心商圈）",
    "area": "城中-东关片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xining"
  },
  {
    "id": "xining_h8",
    "tier": "luxury",
    "name": "万豪酒店（西宁中心商圈）",
    "area": "城中-东关片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xining"
  },
  {
    "id": "haidong_h5",
    "tier": "economy",
    "name": "汉庭酒店（海东中心商圈）",
    "area": "乐都-平安片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haidong"
  },
  {
    "id": "haidong_h6",
    "tier": "comfort",
    "name": "全季酒店（海东中心商圈）",
    "area": "乐都-平安片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haidong"
  },
  {
    "id": "haidong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（海东中心商圈）",
    "area": "乐都-平安片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haidong"
  },
  {
    "id": "haidong_h8",
    "tier": "luxury",
    "name": "万豪酒店（海东中心商圈）",
    "area": "乐都-平安片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haidong"
  },
  {
    "id": "haibei_h4",
    "tier": "economy",
    "name": "汉庭酒店（海北州中心商圈）",
    "area": "海晏西海镇片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haibei"
  },
  {
    "id": "haibei_h5",
    "tier": "comfort",
    "name": "全季酒店（海北州中心商圈）",
    "area": "海晏西海镇片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haibei"
  },
  {
    "id": "haibei_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（海北州中心商圈）",
    "area": "海晏西海镇片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haibei"
  },
  {
    "id": "haibei_h7",
    "tier": "luxury",
    "name": "万豪酒店（海北州中心商圈）",
    "area": "海晏西海镇片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haibei"
  },
  {
    "id": "haibei_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（海北州中心商圈）",
    "area": "海晏西海镇片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haibei"
  },
  {
    "id": "huangnan_h4",
    "tier": "economy",
    "name": "汉庭酒店（黄南州中心商圈）",
    "area": "同仁隆务片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangnan"
  },
  {
    "id": "huangnan_h5",
    "tier": "comfort",
    "name": "全季酒店（黄南州中心商圈）",
    "area": "同仁隆务片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangnan"
  },
  {
    "id": "huangnan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（黄南州中心商圈）",
    "area": "同仁隆务片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangnan"
  },
  {
    "id": "huangnan_h7",
    "tier": "luxury",
    "name": "万豪酒店（黄南州中心商圈）",
    "area": "同仁隆务片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangnan"
  },
  {
    "id": "huangnan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（黄南州中心商圈）",
    "area": "同仁隆务片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangnan"
  },
  {
    "id": "hainanzhou_h4",
    "tier": "economy",
    "name": "汉庭酒店（海南州中心商圈）",
    "area": "共和县片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hainanzhou"
  },
  {
    "id": "hainanzhou_h5",
    "tier": "comfort",
    "name": "全季酒店（海南州中心商圈）",
    "area": "共和县片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hainanzhou"
  },
  {
    "id": "hainanzhou_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（海南州中心商圈）",
    "area": "共和县片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hainanzhou"
  },
  {
    "id": "hainanzhou_h7",
    "tier": "luxury",
    "name": "万豪酒店（海南州中心商圈）",
    "area": "共和县片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hainanzhou"
  },
  {
    "id": "hainanzhou_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（海南州中心商圈）",
    "area": "共和县片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hainanzhou"
  },
  {
    "id": "guoluo_h3",
    "tier": "economy",
    "name": "汉庭酒店（果洛州中心商圈）",
    "area": "玛沁大武镇片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guoluo"
  },
  {
    "id": "guoluo_h4",
    "tier": "comfort",
    "name": "全季酒店（果洛州中心商圈）",
    "area": "玛沁大武镇片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guoluo"
  },
  {
    "id": "guoluo_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（果洛州中心商圈）",
    "area": "玛沁大武镇片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guoluo"
  },
  {
    "id": "guoluo_h6",
    "tier": "upscale",
    "name": "亚朵酒店（果洛州中心商圈）",
    "area": "玛沁大武镇片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guoluo"
  },
  {
    "id": "guoluo_h7",
    "tier": "luxury",
    "name": "万豪酒店（果洛州中心商圈）",
    "area": "玛沁大武镇片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guoluo"
  },
  {
    "id": "guoluo_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（果洛州中心商圈）",
    "area": "玛沁大武镇片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guoluo"
  },
  {
    "id": "yushu_h3",
    "tier": "economy",
    "name": "汉庭酒店（玉树州中心商圈）",
    "area": "玉树结古镇片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yushu"
  },
  {
    "id": "yushu_h4",
    "tier": "comfort",
    "name": "全季酒店（玉树州中心商圈）",
    "area": "玉树结古镇片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yushu"
  },
  {
    "id": "yushu_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（玉树州中心商圈）",
    "area": "玉树结古镇片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yushu"
  },
  {
    "id": "yushu_h6",
    "tier": "upscale",
    "name": "亚朵酒店（玉树州中心商圈）",
    "area": "玉树结古镇片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yushu"
  },
  {
    "id": "yushu_h7",
    "tier": "luxury",
    "name": "万豪酒店（玉树州中心商圈）",
    "area": "玉树结古镇片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yushu"
  },
  {
    "id": "yushu_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（玉树州中心商圈）",
    "area": "玉树结古镇片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yushu"
  },
  {
    "id": "haixi_h5",
    "tier": "economy",
    "name": "汉庭酒店（海西州中心商圈）",
    "area": "德令哈-格尔木片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haixi"
  },
  {
    "id": "haixi_h6",
    "tier": "comfort",
    "name": "全季酒店（海西州中心商圈）",
    "area": "德令哈-格尔木片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haixi"
  },
  {
    "id": "haixi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（海西州中心商圈）",
    "area": "德令哈-格尔木片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haixi"
  },
  {
    "id": "haixi_h8",
    "tier": "luxury",
    "name": "万豪酒店（海西州中心商圈）",
    "area": "德令哈-格尔木片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haixi"
  },
  {
    "id": "urumqi_h5",
    "tier": "economy",
    "name": "汉庭酒店（乌鲁木齐中心商圈）",
    "area": "天山-沙依巴克片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "urumqi"
  },
  {
    "id": "urumqi_h6",
    "tier": "comfort",
    "name": "全季酒店（乌鲁木齐中心商圈）",
    "area": "天山-沙依巴克片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "urumqi"
  },
  {
    "id": "urumqi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（乌鲁木齐中心商圈）",
    "area": "天山-沙依巴克片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "urumqi"
  },
  {
    "id": "urumqi_h8",
    "tier": "luxury",
    "name": "万豪酒店（乌鲁木齐中心商圈）",
    "area": "天山-沙依巴克片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "urumqi"
  },
  {
    "id": "kelamayi_h5",
    "tier": "economy",
    "name": "汉庭酒店（克拉玛依中心商圈）",
    "area": "克拉玛依区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kelamayi"
  },
  {
    "id": "kelamayi_h6",
    "tier": "comfort",
    "name": "全季酒店（克拉玛依中心商圈）",
    "area": "克拉玛依区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kelamayi"
  },
  {
    "id": "kelamayi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（克拉玛依中心商圈）",
    "area": "克拉玛依区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kelamayi"
  },
  {
    "id": "kelamayi_h8",
    "tier": "luxury",
    "name": "万豪酒店（克拉玛依中心商圈）",
    "area": "克拉玛依区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kelamayi"
  },
  {
    "id": "tulufan_h5",
    "tier": "economy",
    "name": "汉庭酒店（吐鲁番中心商圈）",
    "area": "高昌区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tulufan"
  },
  {
    "id": "tulufan_h6",
    "tier": "comfort",
    "name": "全季酒店（吐鲁番中心商圈）",
    "area": "高昌区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tulufan"
  },
  {
    "id": "tulufan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（吐鲁番中心商圈）",
    "area": "高昌区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tulufan"
  },
  {
    "id": "tulufan_h8",
    "tier": "luxury",
    "name": "万豪酒店（吐鲁番中心商圈）",
    "area": "高昌区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tulufan"
  },
  {
    "id": "hami_h5",
    "tier": "economy",
    "name": "汉庭酒店（哈密中心商圈）",
    "area": "伊州区市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hami"
  },
  {
    "id": "hami_h6",
    "tier": "comfort",
    "name": "全季酒店（哈密中心商圈）",
    "area": "伊州区市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hami"
  },
  {
    "id": "hami_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（哈密中心商圈）",
    "area": "伊州区市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hami"
  },
  {
    "id": "hami_h8",
    "tier": "luxury",
    "name": "万豪酒店（哈密中心商圈）",
    "area": "伊州区市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hami"
  },
  {
    "id": "akesu_h5",
    "tier": "economy",
    "name": "汉庭酒店（阿克苏地区中心商圈）",
    "area": "阿克苏市市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "akesu"
  },
  {
    "id": "akesu_h6",
    "tier": "comfort",
    "name": "全季酒店（阿克苏地区中心商圈）",
    "area": "阿克苏市市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "akesu"
  },
  {
    "id": "akesu_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阿克苏地区中心商圈）",
    "area": "阿克苏市市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "akesu"
  },
  {
    "id": "akesu_h8",
    "tier": "luxury",
    "name": "万豪酒店（阿克苏地区中心商圈）",
    "area": "阿克苏市市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "akesu"
  },
  {
    "id": "kashi_h5",
    "tier": "economy",
    "name": "汉庭酒店（喀什地区中心商圈）",
    "area": "喀什古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kashi"
  },
  {
    "id": "kashi_h6",
    "tier": "comfort",
    "name": "全季酒店（喀什地区中心商圈）",
    "area": "喀什古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kashi"
  },
  {
    "id": "kashi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（喀什地区中心商圈）",
    "area": "喀什古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kashi"
  },
  {
    "id": "kashi_h8",
    "tier": "luxury",
    "name": "万豪酒店（喀什地区中心商圈）",
    "area": "喀什古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kashi"
  },
  {
    "id": "hetian_h4",
    "tier": "economy",
    "name": "汉庭酒店（和田地区中心商圈）",
    "area": "和田市市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hetian"
  },
  {
    "id": "hetian_h5",
    "tier": "comfort",
    "name": "全季酒店（和田地区中心商圈）",
    "area": "和田市市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hetian"
  },
  {
    "id": "hetian_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（和田地区中心商圈）",
    "area": "和田市市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hetian"
  },
  {
    "id": "hetian_h7",
    "tier": "luxury",
    "name": "万豪酒店（和田地区中心商圈）",
    "area": "和田市市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hetian"
  },
  {
    "id": "hetian_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（和田地区中心商圈）",
    "area": "和田市市中心",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hetian"
  },
  {
    "id": "tacheng_h5",
    "tier": "economy",
    "name": "汉庭酒店（塔城地区中心商圈）",
    "area": "塔城市市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tacheng"
  },
  {
    "id": "tacheng_h6",
    "tier": "comfort",
    "name": "全季酒店（塔城地区中心商圈）",
    "area": "塔城市市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tacheng"
  },
  {
    "id": "tacheng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（塔城地区中心商圈）",
    "area": "塔城市市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tacheng"
  },
  {
    "id": "tacheng_h8",
    "tier": "luxury",
    "name": "万豪酒店（塔城地区中心商圈）",
    "area": "塔城市市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tacheng"
  },
  {
    "id": "aletai_h5",
    "tier": "economy",
    "name": "汉庭酒店（阿勒泰地区中心商圈）",
    "area": "阿勒泰市市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "aletai"
  },
  {
    "id": "aletai_h6",
    "tier": "comfort",
    "name": "全季酒店（阿勒泰地区中心商圈）",
    "area": "阿勒泰市市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "aletai"
  },
  {
    "id": "aletai_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阿勒泰地区中心商圈）",
    "area": "阿勒泰市市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "aletai"
  },
  {
    "id": "aletai_h8",
    "tier": "luxury",
    "name": "万豪酒店（阿勒泰地区中心商圈）",
    "area": "阿勒泰市市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "aletai"
  },
  {
    "id": "changji_h5",
    "tier": "economy",
    "name": "汉庭酒店（昌吉州中心商圈）",
    "area": "昌吉市市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changji"
  },
  {
    "id": "changji_h6",
    "tier": "comfort",
    "name": "全季酒店（昌吉州中心商圈）",
    "area": "昌吉市市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changji"
  },
  {
    "id": "changji_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（昌吉州中心商圈）",
    "area": "昌吉市市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changji"
  },
  {
    "id": "changji_h8",
    "tier": "luxury",
    "name": "万豪酒店（昌吉州中心商圈）",
    "area": "昌吉市市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changji"
  },
  {
    "id": "boertala_h5",
    "tier": "economy",
    "name": "汉庭酒店（博尔塔拉州中心商圈）",
    "area": "博乐市市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "boertala"
  },
  {
    "id": "boertala_h6",
    "tier": "comfort",
    "name": "全季酒店（博尔塔拉州中心商圈）",
    "area": "博乐市市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "boertala"
  },
  {
    "id": "boertala_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（博尔塔拉州中心商圈）",
    "area": "博乐市市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "boertala"
  },
  {
    "id": "boertala_h8",
    "tier": "luxury",
    "name": "万豪酒店（博尔塔拉州中心商圈）",
    "area": "博乐市市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "boertala"
  },
  {
    "id": "bayinguoleng_h5",
    "tier": "economy",
    "name": "汉庭酒店（巴音郭楞州中心商圈）",
    "area": "库尔勒市市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bayinguoleng"
  },
  {
    "id": "bayinguoleng_h6",
    "tier": "comfort",
    "name": "全季酒店（巴音郭楞州中心商圈）",
    "area": "库尔勒市市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bayinguoleng"
  },
  {
    "id": "bayinguoleng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（巴音郭楞州中心商圈）",
    "area": "库尔勒市市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bayinguoleng"
  },
  {
    "id": "bayinguoleng_h8",
    "tier": "luxury",
    "name": "万豪酒店（巴音郭楞州中心商圈）",
    "area": "库尔勒市市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bayinguoleng"
  },
  {
    "id": "kezilesu_h3",
    "tier": "economy",
    "name": "汉庭酒店（克孜勒苏州中心商圈）",
    "area": "阿图什市市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kezilesu"
  },
  {
    "id": "kezilesu_h4",
    "tier": "comfort",
    "name": "全季酒店（克孜勒苏州中心商圈）",
    "area": "阿图什市市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kezilesu"
  },
  {
    "id": "kezilesu_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（克孜勒苏州中心商圈）",
    "area": "阿图什市市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kezilesu"
  },
  {
    "id": "kezilesu_h6",
    "tier": "upscale",
    "name": "亚朵酒店（克孜勒苏州中心商圈）",
    "area": "阿图什市市中心",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kezilesu"
  },
  {
    "id": "kezilesu_h7",
    "tier": "luxury",
    "name": "万豪酒店（克孜勒苏州中心商圈）",
    "area": "阿图什市市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kezilesu"
  },
  {
    "id": "kezilesu_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（克孜勒苏州中心商圈）",
    "area": "阿图什市市中心",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kezilesu"
  },
  {
    "id": "yili_h5",
    "tier": "economy",
    "name": "汉庭酒店（伊犁州中心商圈）",
    "area": "伊宁市市中心",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yili"
  },
  {
    "id": "yili_h6",
    "tier": "comfort",
    "name": "全季酒店（伊犁州中心商圈）",
    "area": "伊宁市市中心",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yili"
  },
  {
    "id": "yili_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（伊犁州中心商圈）",
    "area": "伊宁市市中心",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yili"
  },
  {
    "id": "yili_h8",
    "tier": "luxury",
    "name": "万豪酒店（伊犁州中心商圈）",
    "area": "伊宁市市中心",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yili"
  },
  {
    "id": "shenyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（沈阳中心商圈）",
    "area": "中街-沈阳故宫片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shenyang"
  },
  {
    "id": "shenyang_h6",
    "tier": "comfort",
    "name": "全季酒店（沈阳中心商圈）",
    "area": "中街-沈阳故宫片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shenyang"
  },
  {
    "id": "shenyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（沈阳中心商圈）",
    "area": "中街-沈阳故宫片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shenyang"
  },
  {
    "id": "shenyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（沈阳中心商圈）",
    "area": "中街-沈阳故宫片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shenyang"
  },
  {
    "id": "dalian_h5",
    "tier": "economy",
    "name": "汉庭酒店（大连中心商圈）",
    "area": "中山广场-东港片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dalian"
  },
  {
    "id": "dalian_h6",
    "tier": "comfort",
    "name": "全季酒店（大连中心商圈）",
    "area": "中山广场-东港片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dalian"
  },
  {
    "id": "dalian_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（大连中心商圈）",
    "area": "中山广场-东港片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dalian"
  },
  {
    "id": "dalian_h8",
    "tier": "luxury",
    "name": "万豪酒店（大连中心商圈）",
    "area": "中山广场-东港片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dalian"
  },
  {
    "id": "anshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（鞍山中心商圈）",
    "area": "站前-二一九公园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anshan"
  },
  {
    "id": "anshan_h6",
    "tier": "comfort",
    "name": "全季酒店（鞍山中心商圈）",
    "area": "站前-二一九公园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anshan"
  },
  {
    "id": "anshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（鞍山中心商圈）",
    "area": "站前-二一九公园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anshan"
  },
  {
    "id": "anshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（鞍山中心商圈）",
    "area": "站前-二一九公园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anshan"
  },
  {
    "id": "fushun_h5",
    "tier": "economy",
    "name": "汉庭酒店（抚顺中心商圈）",
    "area": "新抚-中央大街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fushun"
  },
  {
    "id": "fushun_h6",
    "tier": "comfort",
    "name": "全季酒店（抚顺中心商圈）",
    "area": "新抚-中央大街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fushun"
  },
  {
    "id": "fushun_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（抚顺中心商圈）",
    "area": "新抚-中央大街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fushun"
  },
  {
    "id": "fushun_h8",
    "tier": "luxury",
    "name": "万豪酒店（抚顺中心商圈）",
    "area": "新抚-中央大街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fushun"
  },
  {
    "id": "benxi_h5",
    "tier": "economy",
    "name": "汉庭酒店（本溪中心商圈）",
    "area": "平山-望溪公园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "benxi"
  },
  {
    "id": "benxi_h6",
    "tier": "comfort",
    "name": "全季酒店（本溪中心商圈）",
    "area": "平山-望溪公园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "benxi"
  },
  {
    "id": "benxi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（本溪中心商圈）",
    "area": "平山-望溪公园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "benxi"
  },
  {
    "id": "benxi_h8",
    "tier": "luxury",
    "name": "万豪酒店（本溪中心商圈）",
    "area": "平山-望溪公园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "benxi"
  },
  {
    "id": "dandong_h5",
    "tier": "economy",
    "name": "汉庭酒店（丹东中心商圈）",
    "area": "鸭绿江-断桥片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dandong"
  },
  {
    "id": "dandong_h6",
    "tier": "comfort",
    "name": "全季酒店（丹东中心商圈）",
    "area": "鸭绿江-断桥片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dandong"
  },
  {
    "id": "dandong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（丹东中心商圈）",
    "area": "鸭绿江-断桥片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dandong"
  },
  {
    "id": "dandong_h8",
    "tier": "luxury",
    "name": "万豪酒店（丹东中心商圈）",
    "area": "鸭绿江-断桥片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dandong"
  },
  {
    "id": "jinzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（锦州中心商圈）",
    "area": "中央大街-辽沈战役纪念馆片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinzhou"
  },
  {
    "id": "jinzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（锦州中心商圈）",
    "area": "中央大街-辽沈战役纪念馆片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinzhou"
  },
  {
    "id": "jinzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（锦州中心商圈）",
    "area": "中央大街-辽沈战役纪念馆片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinzhou"
  },
  {
    "id": "jinzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（锦州中心商圈）",
    "area": "中央大街-辽沈战役纪念馆片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinzhou"
  },
  {
    "id": "yingkou_h5",
    "tier": "economy",
    "name": "汉庭酒店（营口中心商圈）",
    "area": "辽河老街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yingkou"
  },
  {
    "id": "yingkou_h6",
    "tier": "comfort",
    "name": "全季酒店（营口中心商圈）",
    "area": "辽河老街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yingkou"
  },
  {
    "id": "yingkou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（营口中心商圈）",
    "area": "辽河老街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yingkou"
  },
  {
    "id": "yingkou_h8",
    "tier": "luxury",
    "name": "万豪酒店（营口中心商圈）",
    "area": "辽河老街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yingkou"
  },
  {
    "id": "fuxin_h5",
    "tier": "economy",
    "name": "汉庭酒店（阜新中心商圈）",
    "area": "海州-解放广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuxin"
  },
  {
    "id": "fuxin_h6",
    "tier": "comfort",
    "name": "全季酒店（阜新中心商圈）",
    "area": "海州-解放广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuxin"
  },
  {
    "id": "fuxin_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阜新中心商圈）",
    "area": "海州-解放广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuxin"
  },
  {
    "id": "fuxin_h8",
    "tier": "luxury",
    "name": "万豪酒店（阜新中心商圈）",
    "area": "海州-解放广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuxin"
  },
  {
    "id": "liaoyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（辽阳中心商圈）",
    "area": "白塔-中华广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaoyang"
  },
  {
    "id": "liaoyang_h6",
    "tier": "comfort",
    "name": "全季酒店（辽阳中心商圈）",
    "area": "白塔-中华广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaoyang"
  },
  {
    "id": "liaoyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（辽阳中心商圈）",
    "area": "白塔-中华广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaoyang"
  },
  {
    "id": "liaoyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（辽阳中心商圈）",
    "area": "白塔-中华广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaoyang"
  },
  {
    "id": "panjin_h5",
    "tier": "economy",
    "name": "汉庭酒店（盘锦中心商圈）",
    "area": "兴隆台-市府片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "panjin"
  },
  {
    "id": "panjin_h6",
    "tier": "comfort",
    "name": "全季酒店（盘锦中心商圈）",
    "area": "兴隆台-市府片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "panjin"
  },
  {
    "id": "panjin_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（盘锦中心商圈）",
    "area": "兴隆台-市府片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "panjin"
  },
  {
    "id": "panjin_h8",
    "tier": "luxury",
    "name": "万豪酒店（盘锦中心商圈）",
    "area": "兴隆台-市府片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "panjin"
  },
  {
    "id": "tieling_h5",
    "tier": "economy",
    "name": "汉庭酒店（铁岭中心商圈）",
    "area": "银州-银冈书院片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tieling"
  },
  {
    "id": "tieling_h6",
    "tier": "comfort",
    "name": "全季酒店（铁岭中心商圈）",
    "area": "银州-银冈书院片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tieling"
  },
  {
    "id": "tieling_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（铁岭中心商圈）",
    "area": "银州-银冈书院片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tieling"
  },
  {
    "id": "tieling_h8",
    "tier": "luxury",
    "name": "万豪酒店（铁岭中心商圈）",
    "area": "银州-银冈书院片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tieling"
  },
  {
    "id": "chaoyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（朝阳中心商圈）",
    "area": "双塔-北塔片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chaoyang"
  },
  {
    "id": "chaoyang_h6",
    "tier": "comfort",
    "name": "全季酒店（朝阳中心商圈）",
    "area": "双塔-北塔片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chaoyang"
  },
  {
    "id": "chaoyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（朝阳中心商圈）",
    "area": "双塔-北塔片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chaoyang"
  },
  {
    "id": "chaoyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（朝阳中心商圈）",
    "area": "双塔-北塔片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chaoyang"
  },
  {
    "id": "huludao_h5",
    "tier": "economy",
    "name": "汉庭酒店（葫芦岛中心商圈）",
    "area": "龙湾海滨片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huludao"
  },
  {
    "id": "huludao_h6",
    "tier": "comfort",
    "name": "全季酒店（葫芦岛中心商圈）",
    "area": "龙湾海滨片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huludao"
  },
  {
    "id": "huludao_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（葫芦岛中心商圈）",
    "area": "龙湾海滨片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huludao"
  },
  {
    "id": "huludao_h8",
    "tier": "luxury",
    "name": "万豪酒店（葫芦岛中心商圈）",
    "area": "龙湾海滨片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huludao"
  },
  {
    "id": "changchun_h5",
    "tier": "economy",
    "name": "汉庭酒店（长春中心商圈）",
    "area": "人民广场-红旗街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changchun"
  },
  {
    "id": "changchun_h6",
    "tier": "comfort",
    "name": "全季酒店（长春中心商圈）",
    "area": "人民广场-红旗街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changchun"
  },
  {
    "id": "changchun_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（长春中心商圈）",
    "area": "人民广场-红旗街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changchun"
  },
  {
    "id": "changchun_h8",
    "tier": "luxury",
    "name": "万豪酒店（长春中心商圈）",
    "area": "人民广场-红旗街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changchun"
  },
  {
    "id": "jilin_h5",
    "tier": "economy",
    "name": "汉庭酒店（吉林中心商圈）",
    "area": "松江中路-北山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jilin"
  },
  {
    "id": "jilin_h6",
    "tier": "comfort",
    "name": "全季酒店（吉林中心商圈）",
    "area": "松江中路-北山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jilin"
  },
  {
    "id": "jilin_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（吉林中心商圈）",
    "area": "松江中路-北山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jilin"
  },
  {
    "id": "jilin_h8",
    "tier": "luxury",
    "name": "万豪酒店（吉林中心商圈）",
    "area": "松江中路-北山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jilin"
  },
  {
    "id": "siping_h5",
    "tier": "economy",
    "name": "汉庭酒店（四平中心商圈）",
    "area": "铁西-英雄广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "siping"
  },
  {
    "id": "siping_h6",
    "tier": "comfort",
    "name": "全季酒店（四平中心商圈）",
    "area": "铁西-英雄广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "siping"
  },
  {
    "id": "siping_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（四平中心商圈）",
    "area": "铁西-英雄广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "siping"
  },
  {
    "id": "siping_h8",
    "tier": "luxury",
    "name": "万豪酒店（四平中心商圈）",
    "area": "铁西-英雄广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "siping"
  },
  {
    "id": "liaoyuan_h5",
    "tier": "economy",
    "name": "汉庭酒店（辽源中心商圈）",
    "area": "龙山-龙首山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaoyuan"
  },
  {
    "id": "liaoyuan_h6",
    "tier": "comfort",
    "name": "全季酒店（辽源中心商圈）",
    "area": "龙山-龙首山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaoyuan"
  },
  {
    "id": "liaoyuan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（辽源中心商圈）",
    "area": "龙山-龙首山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaoyuan"
  },
  {
    "id": "liaoyuan_h8",
    "tier": "luxury",
    "name": "万豪酒店（辽源中心商圈）",
    "area": "龙山-龙首山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaoyuan"
  },
  {
    "id": "tonghua_h5",
    "tier": "economy",
    "name": "汉庭酒店（通化中心商圈）",
    "area": "东昌-浑江片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tonghua"
  },
  {
    "id": "tonghua_h6",
    "tier": "comfort",
    "name": "全季酒店（通化中心商圈）",
    "area": "东昌-浑江片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tonghua"
  },
  {
    "id": "tonghua_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（通化中心商圈）",
    "area": "东昌-浑江片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tonghua"
  },
  {
    "id": "tonghua_h8",
    "tier": "luxury",
    "name": "万豪酒店（通化中心商圈）",
    "area": "东昌-浑江片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tonghua"
  },
  {
    "id": "baishan_h5",
    "tier": "economy",
    "name": "汉庭酒店（白山中心商圈）",
    "area": "浑江-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baishan"
  },
  {
    "id": "baishan_h6",
    "tier": "comfort",
    "name": "全季酒店（白山中心商圈）",
    "area": "浑江-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baishan"
  },
  {
    "id": "baishan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（白山中心商圈）",
    "area": "浑江-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baishan"
  },
  {
    "id": "baishan_h8",
    "tier": "luxury",
    "name": "万豪酒店（白山中心商圈）",
    "area": "浑江-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baishan"
  },
  {
    "id": "songyuan_h5",
    "tier": "economy",
    "name": "汉庭酒店（松原中心商圈）",
    "area": "宁江-松花江片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "songyuan"
  },
  {
    "id": "songyuan_h6",
    "tier": "comfort",
    "name": "全季酒店（松原中心商圈）",
    "area": "宁江-松花江片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "songyuan"
  },
  {
    "id": "songyuan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（松原中心商圈）",
    "area": "宁江-松花江片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "songyuan"
  },
  {
    "id": "songyuan_h8",
    "tier": "luxury",
    "name": "万豪酒店（松原中心商圈）",
    "area": "宁江-松花江片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "songyuan"
  },
  {
    "id": "baicheng_h5",
    "tier": "economy",
    "name": "汉庭酒店（白城中心商圈）",
    "area": "洮北-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baicheng"
  },
  {
    "id": "baicheng_h6",
    "tier": "comfort",
    "name": "全季酒店（白城中心商圈）",
    "area": "洮北-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baicheng"
  },
  {
    "id": "baicheng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（白城中心商圈）",
    "area": "洮北-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baicheng"
  },
  {
    "id": "baicheng_h8",
    "tier": "luxury",
    "name": "万豪酒店（白城中心商圈）",
    "area": "洮北-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baicheng"
  },
  {
    "id": "yanbian_h5",
    "tier": "economy",
    "name": "汉庭酒店（延边州中心商圈）",
    "area": "延吉-布尔哈通河片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yanbian"
  },
  {
    "id": "yanbian_h6",
    "tier": "comfort",
    "name": "全季酒店（延边州中心商圈）",
    "area": "延吉-布尔哈通河片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yanbian"
  },
  {
    "id": "yanbian_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（延边州中心商圈）",
    "area": "延吉-布尔哈通河片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yanbian"
  },
  {
    "id": "yanbian_h8",
    "tier": "luxury",
    "name": "万豪酒店（延边州中心商圈）",
    "area": "延吉-布尔哈通河片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yanbian"
  },
  {
    "id": "harbin_h5",
    "tier": "economy",
    "name": "汉庭酒店（哈尔滨中心商圈）",
    "area": "中央大街-索菲亚片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "harbin"
  },
  {
    "id": "harbin_h6",
    "tier": "comfort",
    "name": "全季酒店（哈尔滨中心商圈）",
    "area": "中央大街-索菲亚片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "harbin"
  },
  {
    "id": "harbin_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（哈尔滨中心商圈）",
    "area": "中央大街-索菲亚片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "harbin"
  },
  {
    "id": "harbin_h8",
    "tier": "luxury",
    "name": "万豪酒店（哈尔滨中心商圈）",
    "area": "中央大街-索菲亚片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "harbin"
  },
  {
    "id": "qiqihar_h5",
    "tier": "economy",
    "name": "汉庭酒店（齐齐哈尔中心商圈）",
    "area": "龙沙-中环片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiqihar"
  },
  {
    "id": "qiqihar_h6",
    "tier": "comfort",
    "name": "全季酒店（齐齐哈尔中心商圈）",
    "area": "龙沙-中环片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiqihar"
  },
  {
    "id": "qiqihar_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（齐齐哈尔中心商圈）",
    "area": "龙沙-中环片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiqihar"
  },
  {
    "id": "qiqihar_h8",
    "tier": "luxury",
    "name": "万豪酒店（齐齐哈尔中心商圈）",
    "area": "龙沙-中环片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiqihar"
  },
  {
    "id": "jixi_h5",
    "tier": "economy",
    "name": "汉庭酒店（鸡西中心商圈）",
    "area": "鸡冠-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jixi"
  },
  {
    "id": "jixi_h6",
    "tier": "comfort",
    "name": "全季酒店（鸡西中心商圈）",
    "area": "鸡冠-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jixi"
  },
  {
    "id": "jixi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（鸡西中心商圈）",
    "area": "鸡冠-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jixi"
  },
  {
    "id": "jixi_h8",
    "tier": "luxury",
    "name": "万豪酒店（鸡西中心商圈）",
    "area": "鸡冠-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jixi"
  },
  {
    "id": "hegang_h4",
    "tier": "economy",
    "name": "汉庭酒店（鹤岗中心商圈）",
    "area": "向阳-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hegang"
  },
  {
    "id": "hegang_h5",
    "tier": "comfort",
    "name": "全季酒店（鹤岗中心商圈）",
    "area": "向阳-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hegang"
  },
  {
    "id": "hegang_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（鹤岗中心商圈）",
    "area": "向阳-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hegang"
  },
  {
    "id": "hegang_h7",
    "tier": "luxury",
    "name": "万豪酒店（鹤岗中心商圈）",
    "area": "向阳-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hegang"
  },
  {
    "id": "hegang_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（鹤岗中心商圈）",
    "area": "向阳-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hegang"
  },
  {
    "id": "shuangyashan_h4",
    "tier": "economy",
    "name": "汉庭酒店（双鸭山中心商圈）",
    "area": "尖山-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shuangyashan"
  },
  {
    "id": "shuangyashan_h5",
    "tier": "comfort",
    "name": "全季酒店（双鸭山中心商圈）",
    "area": "尖山-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shuangyashan"
  },
  {
    "id": "shuangyashan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（双鸭山中心商圈）",
    "area": "尖山-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shuangyashan"
  },
  {
    "id": "shuangyashan_h7",
    "tier": "luxury",
    "name": "万豪酒店（双鸭山中心商圈）",
    "area": "尖山-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shuangyashan"
  },
  {
    "id": "shuangyashan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（双鸭山中心商圈）",
    "area": "尖山-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shuangyashan"
  },
  {
    "id": "daqing_h5",
    "tier": "economy",
    "name": "汉庭酒店（大庆中心商圈）",
    "area": "萨尔图-万达片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "daqing"
  },
  {
    "id": "daqing_h6",
    "tier": "comfort",
    "name": "全季酒店（大庆中心商圈）",
    "area": "萨尔图-万达片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "daqing"
  },
  {
    "id": "daqing_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（大庆中心商圈）",
    "area": "萨尔图-万达片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "daqing"
  },
  {
    "id": "daqing_h8",
    "tier": "luxury",
    "name": "万豪酒店（大庆中心商圈）",
    "area": "萨尔图-万达片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "daqing"
  },
  {
    "id": "yichun_hlj_h5",
    "tier": "economy",
    "name": "汉庭酒店（伊春中心商圈）",
    "area": "伊美-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichun_hlj"
  },
  {
    "id": "yichun_hlj_h6",
    "tier": "comfort",
    "name": "全季酒店（伊春中心商圈）",
    "area": "伊美-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichun_hlj"
  },
  {
    "id": "yichun_hlj_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（伊春中心商圈）",
    "area": "伊美-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichun_hlj"
  },
  {
    "id": "yichun_hlj_h8",
    "tier": "luxury",
    "name": "万豪酒店（伊春中心商圈）",
    "area": "伊美-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichun_hlj"
  },
  {
    "id": "jiamusi_h5",
    "tier": "economy",
    "name": "汉庭酒店（佳木斯中心商圈）",
    "area": "向阳-松花江片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiamusi"
  },
  {
    "id": "jiamusi_h6",
    "tier": "comfort",
    "name": "全季酒店（佳木斯中心商圈）",
    "area": "向阳-松花江片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiamusi"
  },
  {
    "id": "jiamusi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（佳木斯中心商圈）",
    "area": "向阳-松花江片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiamusi"
  },
  {
    "id": "jiamusi_h8",
    "tier": "luxury",
    "name": "万豪酒店（佳木斯中心商圈）",
    "area": "向阳-松花江片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiamusi"
  },
  {
    "id": "qitaihe_h4",
    "tier": "economy",
    "name": "汉庭酒店（七台河中心商圈）",
    "area": "桃山-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qitaihe"
  },
  {
    "id": "qitaihe_h5",
    "tier": "comfort",
    "name": "全季酒店（七台河中心商圈）",
    "area": "桃山-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qitaihe"
  },
  {
    "id": "qitaihe_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（七台河中心商圈）",
    "area": "桃山-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qitaihe"
  },
  {
    "id": "qitaihe_h7",
    "tier": "luxury",
    "name": "万豪酒店（七台河中心商圈）",
    "area": "桃山-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qitaihe"
  },
  {
    "id": "qitaihe_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（七台河中心商圈）",
    "area": "桃山-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qitaihe"
  },
  {
    "id": "mudanjiang_h5",
    "tier": "economy",
    "name": "汉庭酒店（牡丹江中心商圈）",
    "area": "东安-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "mudanjiang"
  },
  {
    "id": "mudanjiang_h6",
    "tier": "comfort",
    "name": "全季酒店（牡丹江中心商圈）",
    "area": "东安-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "mudanjiang"
  },
  {
    "id": "mudanjiang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（牡丹江中心商圈）",
    "area": "东安-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "mudanjiang"
  },
  {
    "id": "mudanjiang_h8",
    "tier": "luxury",
    "name": "万豪酒店（牡丹江中心商圈）",
    "area": "东安-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "mudanjiang"
  },
  {
    "id": "heihe_h5",
    "tier": "economy",
    "name": "汉庭酒店（黑河中心商圈）",
    "area": "爱辉-黑龙江畔片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heihe"
  },
  {
    "id": "heihe_h6",
    "tier": "comfort",
    "name": "全季酒店（黑河中心商圈）",
    "area": "爱辉-黑龙江畔片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heihe"
  },
  {
    "id": "heihe_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（黑河中心商圈）",
    "area": "爱辉-黑龙江畔片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heihe"
  },
  {
    "id": "heihe_h8",
    "tier": "luxury",
    "name": "万豪酒店（黑河中心商圈）",
    "area": "爱辉-黑龙江畔片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heihe"
  },
  {
    "id": "suihua_h5",
    "tier": "economy",
    "name": "汉庭酒店（绥化中心商圈）",
    "area": "北林-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suihua"
  },
  {
    "id": "suihua_h6",
    "tier": "comfort",
    "name": "全季酒店（绥化中心商圈）",
    "area": "北林-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suihua"
  },
  {
    "id": "suihua_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（绥化中心商圈）",
    "area": "北林-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suihua"
  },
  {
    "id": "suihua_h8",
    "tier": "luxury",
    "name": "万豪酒店（绥化中心商圈）",
    "area": "北林-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suihua"
  },
  {
    "id": "daxinganling_h4",
    "tier": "economy",
    "name": "汉庭酒店（大兴安岭地区中心商圈）",
    "area": "加格达奇-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "daxinganling"
  },
  {
    "id": "daxinganling_h5",
    "tier": "comfort",
    "name": "全季酒店（大兴安岭地区中心商圈）",
    "area": "加格达奇-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "daxinganling"
  },
  {
    "id": "daxinganling_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（大兴安岭地区中心商圈）",
    "area": "加格达奇-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "daxinganling"
  },
  {
    "id": "daxinganling_h7",
    "tier": "luxury",
    "name": "万豪酒店（大兴安岭地区中心商圈）",
    "area": "加格达奇-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "daxinganling"
  },
  {
    "id": "daxinganling_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（大兴安岭地区中心商圈）",
    "area": "加格达奇-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "daxinganling"
  },
  {
    "id": "wuxi_h5",
    "tier": "economy",
    "name": "汉庭酒店（无锡中心商圈）",
    "area": "崇安寺·南长街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuxi"
  },
  {
    "id": "wuxi_h6",
    "tier": "comfort",
    "name": "全季酒店（无锡中心商圈）",
    "area": "崇安寺·南长街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuxi"
  },
  {
    "id": "wuxi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（无锡中心商圈）",
    "area": "崇安寺·南长街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuxi"
  },
  {
    "id": "wuxi_h8",
    "tier": "luxury",
    "name": "万豪酒店（无锡中心商圈）",
    "area": "崇安寺·南长街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuxi"
  },
  {
    "id": "xuzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（徐州中心商圈）",
    "area": "彭城广场·户部山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuzhou"
  },
  {
    "id": "xuzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（徐州中心商圈）",
    "area": "彭城广场·户部山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuzhou"
  },
  {
    "id": "xuzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（徐州中心商圈）",
    "area": "彭城广场·户部山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuzhou"
  },
  {
    "id": "xuzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（徐州中心商圈）",
    "area": "彭城广场·户部山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuzhou"
  },
  {
    "id": "changzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（常州中心商圈）",
    "area": "南大街·文化宫片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changzhou"
  },
  {
    "id": "changzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（常州中心商圈）",
    "area": "南大街·文化宫片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changzhou"
  },
  {
    "id": "changzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（常州中心商圈）",
    "area": "南大街·文化宫片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changzhou"
  },
  {
    "id": "changzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（常州中心商圈）",
    "area": "南大街·文化宫片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changzhou"
  },
  {
    "id": "nantong_h5",
    "tier": "economy",
    "name": "汉庭酒店（南通中心商圈）",
    "area": "南大街·环西文化广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nantong"
  },
  {
    "id": "nantong_h6",
    "tier": "comfort",
    "name": "全季酒店（南通中心商圈）",
    "area": "南大街·环西文化广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nantong"
  },
  {
    "id": "nantong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南通中心商圈）",
    "area": "南大街·环西文化广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nantong"
  },
  {
    "id": "nantong_h8",
    "tier": "luxury",
    "name": "万豪酒店（南通中心商圈）",
    "area": "南大街·环西文化广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nantong"
  },
  {
    "id": "lianyungang_h5",
    "tier": "economy",
    "name": "汉庭酒店（连云港中心商圈）",
    "area": "民主路老街·苏宁广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lianyungang"
  },
  {
    "id": "lianyungang_h6",
    "tier": "comfort",
    "name": "全季酒店（连云港中心商圈）",
    "area": "民主路老街·苏宁广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lianyungang"
  },
  {
    "id": "lianyungang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（连云港中心商圈）",
    "area": "民主路老街·苏宁广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lianyungang"
  },
  {
    "id": "lianyungang_h8",
    "tier": "luxury",
    "name": "万豪酒店（连云港中心商圈）",
    "area": "民主路老街·苏宁广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lianyungang"
  },
  {
    "id": "huaian_h5",
    "tier": "economy",
    "name": "汉庭酒店（淮安中心商圈）",
    "area": "淮海广场·里运河片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaian"
  },
  {
    "id": "huaian_h6",
    "tier": "comfort",
    "name": "全季酒店（淮安中心商圈）",
    "area": "淮海广场·里运河片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaian"
  },
  {
    "id": "huaian_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（淮安中心商圈）",
    "area": "淮海广场·里运河片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaian"
  },
  {
    "id": "huaian_h8",
    "tier": "luxury",
    "name": "万豪酒店（淮安中心商圈）",
    "area": "淮海广场·里运河片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaian"
  },
  {
    "id": "yancheng_h5",
    "tier": "economy",
    "name": "汉庭酒店（盐城中心商圈）",
    "area": "建军路·聚龙湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yancheng"
  },
  {
    "id": "yancheng_h6",
    "tier": "comfort",
    "name": "全季酒店（盐城中心商圈）",
    "area": "建军路·聚龙湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yancheng"
  },
  {
    "id": "yancheng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（盐城中心商圈）",
    "area": "建军路·聚龙湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yancheng"
  },
  {
    "id": "yancheng_h8",
    "tier": "luxury",
    "name": "万豪酒店（盐城中心商圈）",
    "area": "建军路·聚龙湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yancheng"
  },
  {
    "id": "yangzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（扬州中心商圈）",
    "area": "东关街·个园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangzhou"
  },
  {
    "id": "yangzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（扬州中心商圈）",
    "area": "东关街·个园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangzhou"
  },
  {
    "id": "yangzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（扬州中心商圈）",
    "area": "东关街·个园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangzhou"
  },
  {
    "id": "yangzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（扬州中心商圈）",
    "area": "东关街·个园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangzhou"
  },
  {
    "id": "zhenjiang_h5",
    "tier": "economy",
    "name": "汉庭酒店（镇江中心商圈）",
    "area": "大市口·西津渡片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhenjiang"
  },
  {
    "id": "zhenjiang_h6",
    "tier": "comfort",
    "name": "全季酒店（镇江中心商圈）",
    "area": "大市口·西津渡片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhenjiang"
  },
  {
    "id": "zhenjiang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（镇江中心商圈）",
    "area": "大市口·西津渡片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhenjiang"
  },
  {
    "id": "zhenjiang_h8",
    "tier": "luxury",
    "name": "万豪酒店（镇江中心商圈）",
    "area": "大市口·西津渡片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhenjiang"
  },
  {
    "id": "taizhou_js_h5",
    "tier": "economy",
    "name": "汉庭酒店（泰州中心商圈）",
    "area": "凤城河·坡子街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taizhou_js"
  },
  {
    "id": "taizhou_js_h6",
    "tier": "comfort",
    "name": "全季酒店（泰州中心商圈）",
    "area": "凤城河·坡子街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taizhou_js"
  },
  {
    "id": "taizhou_js_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（泰州中心商圈）",
    "area": "凤城河·坡子街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taizhou_js"
  },
  {
    "id": "taizhou_js_h8",
    "tier": "luxury",
    "name": "万豪酒店（泰州中心商圈）",
    "area": "凤城河·坡子街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taizhou_js"
  },
  {
    "id": "suqian_h5",
    "tier": "economy",
    "name": "汉庭酒店（宿迁中心商圈）",
    "area": "项王故里·宝龙广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suqian"
  },
  {
    "id": "suqian_h6",
    "tier": "comfort",
    "name": "全季酒店（宿迁中心商圈）",
    "area": "项王故里·宝龙广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suqian"
  },
  {
    "id": "suqian_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宿迁中心商圈）",
    "area": "项王故里·宝龙广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suqian"
  },
  {
    "id": "suqian_h8",
    "tier": "luxury",
    "name": "万豪酒店（宿迁中心商圈）",
    "area": "项王故里·宝龙广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suqian"
  },
  {
    "id": "ningbo_h5",
    "tier": "economy",
    "name": "汉庭酒店（宁波中心商圈）",
    "area": "天一阁·月湖·老外滩片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ningbo"
  },
  {
    "id": "ningbo_h6",
    "tier": "comfort",
    "name": "全季酒店（宁波中心商圈）",
    "area": "天一阁·月湖·老外滩片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ningbo"
  },
  {
    "id": "ningbo_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宁波中心商圈）",
    "area": "天一阁·月湖·老外滩片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ningbo"
  },
  {
    "id": "ningbo_h8",
    "tier": "luxury",
    "name": "万豪酒店（宁波中心商圈）",
    "area": "天一阁·月湖·老外滩片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ningbo"
  },
  {
    "id": "wenzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（温州中心商圈）",
    "area": "五马街·禅街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wenzhou"
  },
  {
    "id": "wenzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（温州中心商圈）",
    "area": "五马街·禅街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wenzhou"
  },
  {
    "id": "wenzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（温州中心商圈）",
    "area": "五马街·禅街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wenzhou"
  },
  {
    "id": "wenzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（温州中心商圈）",
    "area": "五马街·禅街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wenzhou"
  },
  {
    "id": "jiaxing_h5",
    "tier": "economy",
    "name": "汉庭酒店（嘉兴中心商圈）",
    "area": "南湖·月河历史街区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiaxing"
  },
  {
    "id": "jiaxing_h6",
    "tier": "comfort",
    "name": "全季酒店（嘉兴中心商圈）",
    "area": "南湖·月河历史街区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiaxing"
  },
  {
    "id": "jiaxing_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（嘉兴中心商圈）",
    "area": "南湖·月河历史街区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiaxing"
  },
  {
    "id": "jiaxing_h8",
    "tier": "luxury",
    "name": "万豪酒店（嘉兴中心商圈）",
    "area": "南湖·月河历史街区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiaxing"
  },
  {
    "id": "huzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（湖州中心商圈）",
    "area": "衣裳街·小西街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huzhou"
  },
  {
    "id": "huzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（湖州中心商圈）",
    "area": "衣裳街·小西街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huzhou"
  },
  {
    "id": "huzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（湖州中心商圈）",
    "area": "衣裳街·小西街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huzhou"
  },
  {
    "id": "huzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（湖州中心商圈）",
    "area": "衣裳街·小西街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huzhou"
  },
  {
    "id": "shaoxing_h5",
    "tier": "economy",
    "name": "汉庭酒店（绍兴中心商圈）",
    "area": "鲁迅故里·仓桥直街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoxing"
  },
  {
    "id": "shaoxing_h6",
    "tier": "comfort",
    "name": "全季酒店（绍兴中心商圈）",
    "area": "鲁迅故里·仓桥直街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoxing"
  },
  {
    "id": "shaoxing_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（绍兴中心商圈）",
    "area": "鲁迅故里·仓桥直街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoxing"
  },
  {
    "id": "shaoxing_h8",
    "tier": "luxury",
    "name": "万豪酒店（绍兴中心商圈）",
    "area": "鲁迅故里·仓桥直街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoxing"
  },
  {
    "id": "jinhua_h5",
    "tier": "economy",
    "name": "汉庭酒店（金华中心商圈）",
    "area": "古子城·八咏楼片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinhua"
  },
  {
    "id": "jinhua_h6",
    "tier": "comfort",
    "name": "全季酒店（金华中心商圈）",
    "area": "古子城·八咏楼片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinhua"
  },
  {
    "id": "jinhua_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（金华中心商圈）",
    "area": "古子城·八咏楼片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinhua"
  },
  {
    "id": "jinhua_h8",
    "tier": "luxury",
    "name": "万豪酒店（金华中心商圈）",
    "area": "古子城·八咏楼片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinhua"
  },
  {
    "id": "quzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（衢州中心商圈）",
    "area": "水亭门·孔庙片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "quzhou"
  },
  {
    "id": "quzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（衢州中心商圈）",
    "area": "水亭门·孔庙片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "quzhou"
  },
  {
    "id": "quzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（衢州中心商圈）",
    "area": "水亭门·孔庙片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "quzhou"
  },
  {
    "id": "quzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（衢州中心商圈）",
    "area": "水亭门·孔庙片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "quzhou"
  },
  {
    "id": "zhoushan_h5",
    "tier": "economy",
    "name": "汉庭酒店（舟山中心商圈）",
    "area": "定海古城·沈家门渔港片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoushan"
  },
  {
    "id": "zhoushan_h6",
    "tier": "comfort",
    "name": "全季酒店（舟山中心商圈）",
    "area": "定海古城·沈家门渔港片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoushan"
  },
  {
    "id": "zhoushan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（舟山中心商圈）",
    "area": "定海古城·沈家门渔港片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoushan"
  },
  {
    "id": "zhoushan_h8",
    "tier": "luxury",
    "name": "万豪酒店（舟山中心商圈）",
    "area": "定海古城·沈家门渔港片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoushan"
  },
  {
    "id": "taizhou_zj_h5",
    "tier": "economy",
    "name": "汉庭酒店（台州中心商圈）",
    "area": "椒江·海门老街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taizhou_zj"
  },
  {
    "id": "taizhou_zj_h6",
    "tier": "comfort",
    "name": "全季酒店（台州中心商圈）",
    "area": "椒江·海门老街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taizhou_zj"
  },
  {
    "id": "taizhou_zj_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（台州中心商圈）",
    "area": "椒江·海门老街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taizhou_zj"
  },
  {
    "id": "taizhou_zj_h8",
    "tier": "luxury",
    "name": "万豪酒店（台州中心商圈）",
    "area": "椒江·海门老街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taizhou_zj"
  },
  {
    "id": "lishui_h5",
    "tier": "economy",
    "name": "汉庭酒店（丽水中心商圈）",
    "area": "莲都·瓯江片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lishui"
  },
  {
    "id": "lishui_h6",
    "tier": "comfort",
    "name": "全季酒店（丽水中心商圈）",
    "area": "莲都·瓯江片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lishui"
  },
  {
    "id": "lishui_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（丽水中心商圈）",
    "area": "莲都·瓯江片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lishui"
  },
  {
    "id": "lishui_h8",
    "tier": "luxury",
    "name": "万豪酒店（丽水中心商圈）",
    "area": "莲都·瓯江片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lishui"
  },
  {
    "id": "hefei_h5",
    "tier": "economy",
    "name": "汉庭酒店（合肥中心商圈）",
    "area": "淮河路步行街·包公园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hefei"
  },
  {
    "id": "hefei_h6",
    "tier": "comfort",
    "name": "全季酒店（合肥中心商圈）",
    "area": "淮河路步行街·包公园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hefei"
  },
  {
    "id": "hefei_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（合肥中心商圈）",
    "area": "淮河路步行街·包公园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hefei"
  },
  {
    "id": "hefei_h8",
    "tier": "luxury",
    "name": "万豪酒店（合肥中心商圈）",
    "area": "淮河路步行街·包公园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hefei"
  },
  {
    "id": "wuhu_h5",
    "tier": "economy",
    "name": "汉庭酒店（芜湖中心商圈）",
    "area": "中山路步行街·镜湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhu"
  },
  {
    "id": "wuhu_h6",
    "tier": "comfort",
    "name": "全季酒店（芜湖中心商圈）",
    "area": "中山路步行街·镜湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhu"
  },
  {
    "id": "wuhu_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（芜湖中心商圈）",
    "area": "中山路步行街·镜湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhu"
  },
  {
    "id": "wuhu_h8",
    "tier": "luxury",
    "name": "万豪酒店（芜湖中心商圈）",
    "area": "中山路步行街·镜湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhu"
  },
  {
    "id": "bengbu_h5",
    "tier": "economy",
    "name": "汉庭酒店（蚌埠中心商圈）",
    "area": "淮河路·百货大楼片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bengbu"
  },
  {
    "id": "bengbu_h6",
    "tier": "comfort",
    "name": "全季酒店（蚌埠中心商圈）",
    "area": "淮河路·百货大楼片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bengbu"
  },
  {
    "id": "bengbu_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（蚌埠中心商圈）",
    "area": "淮河路·百货大楼片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bengbu"
  },
  {
    "id": "bengbu_h8",
    "tier": "luxury",
    "name": "万豪酒店（蚌埠中心商圈）",
    "area": "淮河路·百货大楼片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bengbu"
  },
  {
    "id": "huainan_h5",
    "tier": "economy",
    "name": "汉庭酒店（淮南中心商圈）",
    "area": "田家庵·商贸文化广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huainan"
  },
  {
    "id": "huainan_h6",
    "tier": "comfort",
    "name": "全季酒店（淮南中心商圈）",
    "area": "田家庵·商贸文化广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huainan"
  },
  {
    "id": "huainan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（淮南中心商圈）",
    "area": "田家庵·商贸文化广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huainan"
  },
  {
    "id": "huainan_h8",
    "tier": "luxury",
    "name": "万豪酒店（淮南中心商圈）",
    "area": "田家庵·商贸文化广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huainan"
  },
  {
    "id": "maanshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（马鞍山中心商圈）",
    "area": "雨山湖·湖南路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "maanshan"
  },
  {
    "id": "maanshan_h6",
    "tier": "comfort",
    "name": "全季酒店（马鞍山中心商圈）",
    "area": "雨山湖·湖南路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "maanshan"
  },
  {
    "id": "maanshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（马鞍山中心商圈）",
    "area": "雨山湖·湖南路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "maanshan"
  },
  {
    "id": "maanshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（马鞍山中心商圈）",
    "area": "雨山湖·湖南路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "maanshan"
  },
  {
    "id": "huaibei_h5",
    "tier": "economy",
    "name": "汉庭酒店（淮北中心商圈）",
    "area": "相山·淮海路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaibei"
  },
  {
    "id": "huaibei_h6",
    "tier": "comfort",
    "name": "全季酒店（淮北中心商圈）",
    "area": "相山·淮海路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaibei"
  },
  {
    "id": "huaibei_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（淮北中心商圈）",
    "area": "相山·淮海路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaibei"
  },
  {
    "id": "huaibei_h8",
    "tier": "luxury",
    "name": "万豪酒店（淮北中心商圈）",
    "area": "相山·淮海路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaibei"
  },
  {
    "id": "tongling_h5",
    "tier": "economy",
    "name": "汉庭酒店（铜陵中心商圈）",
    "area": "天井湖·长江路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongling"
  },
  {
    "id": "tongling_h6",
    "tier": "comfort",
    "name": "全季酒店（铜陵中心商圈）",
    "area": "天井湖·长江路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongling"
  },
  {
    "id": "tongling_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（铜陵中心商圈）",
    "area": "天井湖·长江路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongling"
  },
  {
    "id": "tongling_h8",
    "tier": "luxury",
    "name": "万豪酒店（铜陵中心商圈）",
    "area": "天井湖·长江路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongling"
  },
  {
    "id": "anqing_h5",
    "tier": "economy",
    "name": "汉庭酒店（安庆中心商圈）",
    "area": "迎江寺·倒扒狮街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anqing"
  },
  {
    "id": "anqing_h6",
    "tier": "comfort",
    "name": "全季酒店（安庆中心商圈）",
    "area": "迎江寺·倒扒狮街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anqing"
  },
  {
    "id": "anqing_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（安庆中心商圈）",
    "area": "迎江寺·倒扒狮街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anqing"
  },
  {
    "id": "anqing_h8",
    "tier": "luxury",
    "name": "万豪酒店（安庆中心商圈）",
    "area": "迎江寺·倒扒狮街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anqing"
  },
  {
    "id": "huangshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（黄山中心商圈）",
    "area": "屯溪老街·黎阳in巷片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangshan"
  },
  {
    "id": "huangshan_h6",
    "tier": "comfort",
    "name": "全季酒店（黄山中心商圈）",
    "area": "屯溪老街·黎阳in巷片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangshan"
  },
  {
    "id": "huangshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（黄山中心商圈）",
    "area": "屯溪老街·黎阳in巷片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangshan"
  },
  {
    "id": "huangshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（黄山中心商圈）",
    "area": "屯溪老街·黎阳in巷片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangshan"
  },
  {
    "id": "chuzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（滁州中心商圈）",
    "area": "琅琊山·南湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chuzhou"
  },
  {
    "id": "chuzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（滁州中心商圈）",
    "area": "琅琊山·南湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chuzhou"
  },
  {
    "id": "chuzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（滁州中心商圈）",
    "area": "琅琊山·南湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chuzhou"
  },
  {
    "id": "chuzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（滁州中心商圈）",
    "area": "琅琊山·南湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chuzhou"
  },
  {
    "id": "fuyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（阜阳中心商圈）",
    "area": "颍州西湖·清河路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuyang"
  },
  {
    "id": "fuyang_h6",
    "tier": "comfort",
    "name": "全季酒店（阜阳中心商圈）",
    "area": "颍州西湖·清河路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuyang"
  },
  {
    "id": "fuyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阜阳中心商圈）",
    "area": "颍州西湖·清河路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuyang"
  },
  {
    "id": "fuyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（阜阳中心商圈）",
    "area": "颍州西湖·清河路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuyang"
  },
  {
    "id": "suzhou_ah_h5",
    "tier": "economy",
    "name": "汉庭酒店（宿州中心商圈）",
    "area": "汴河·三角洲片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suzhou_ah"
  },
  {
    "id": "suzhou_ah_h6",
    "tier": "comfort",
    "name": "全季酒店（宿州中心商圈）",
    "area": "汴河·三角洲片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suzhou_ah"
  },
  {
    "id": "suzhou_ah_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宿州中心商圈）",
    "area": "汴河·三角洲片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suzhou_ah"
  },
  {
    "id": "suzhou_ah_h8",
    "tier": "luxury",
    "name": "万豪酒店（宿州中心商圈）",
    "area": "汴河·三角洲片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suzhou_ah"
  },
  {
    "id": "luan_h5",
    "tier": "economy",
    "name": "汉庭酒店（六安中心商圈）",
    "area": "淠河·解放路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luan"
  },
  {
    "id": "luan_h6",
    "tier": "comfort",
    "name": "全季酒店（六安中心商圈）",
    "area": "淠河·解放路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luan"
  },
  {
    "id": "luan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（六安中心商圈）",
    "area": "淠河·解放路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luan"
  },
  {
    "id": "luan_h8",
    "tier": "luxury",
    "name": "万豪酒店（六安中心商圈）",
    "area": "淠河·解放路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luan"
  },
  {
    "id": "bozhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（亳州中心商圈）",
    "area": "花戏楼·北关历史街区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bozhou"
  },
  {
    "id": "bozhou_h6",
    "tier": "comfort",
    "name": "全季酒店（亳州中心商圈）",
    "area": "花戏楼·北关历史街区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bozhou"
  },
  {
    "id": "bozhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（亳州中心商圈）",
    "area": "花戏楼·北关历史街区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bozhou"
  },
  {
    "id": "bozhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（亳州中心商圈）",
    "area": "花戏楼·北关历史街区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bozhou"
  },
  {
    "id": "chizhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（池州中心商圈）",
    "area": "杏花村·平天湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chizhou"
  },
  {
    "id": "chizhou_h6",
    "tier": "comfort",
    "name": "全季酒店（池州中心商圈）",
    "area": "杏花村·平天湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chizhou"
  },
  {
    "id": "chizhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（池州中心商圈）",
    "area": "杏花村·平天湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chizhou"
  },
  {
    "id": "chizhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（池州中心商圈）",
    "area": "杏花村·平天湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chizhou"
  },
  {
    "id": "xuancheng_h5",
    "tier": "economy",
    "name": "汉庭酒店（宣城中心商圈）",
    "area": "敬亭山·府山广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuancheng"
  },
  {
    "id": "xuancheng_h6",
    "tier": "comfort",
    "name": "全季酒店（宣城中心商圈）",
    "area": "敬亭山·府山广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuancheng"
  },
  {
    "id": "xuancheng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宣城中心商圈）",
    "area": "敬亭山·府山广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuancheng"
  },
  {
    "id": "xuancheng_h8",
    "tier": "luxury",
    "name": "万豪酒店（宣城中心商圈）",
    "area": "敬亭山·府山广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuancheng"
  },
  {
    "id": "fuzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（福州中心商圈）",
    "area": "三坊七巷-东街口片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuzhou"
  },
  {
    "id": "fuzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（福州中心商圈）",
    "area": "三坊七巷-东街口片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuzhou"
  },
  {
    "id": "fuzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（福州中心商圈）",
    "area": "三坊七巷-东街口片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuzhou"
  },
  {
    "id": "fuzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（福州中心商圈）",
    "area": "三坊七巷-东街口片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuzhou"
  },
  {
    "id": "xiamen_h5",
    "tier": "economy",
    "name": "汉庭酒店（厦门中心商圈）",
    "area": "中山路-轮渡片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiamen"
  },
  {
    "id": "xiamen_h6",
    "tier": "comfort",
    "name": "全季酒店（厦门中心商圈）",
    "area": "中山路-轮渡片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiamen"
  },
  {
    "id": "xiamen_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（厦门中心商圈）",
    "area": "中山路-轮渡片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiamen"
  },
  {
    "id": "xiamen_h8",
    "tier": "luxury",
    "name": "万豪酒店（厦门中心商圈）",
    "area": "中山路-轮渡片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiamen"
  },
  {
    "id": "putian_h5",
    "tier": "economy",
    "name": "汉庭酒店（莆田中心商圈）",
    "area": "城厢-文献路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "putian"
  },
  {
    "id": "putian_h6",
    "tier": "comfort",
    "name": "全季酒店（莆田中心商圈）",
    "area": "城厢-文献路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "putian"
  },
  {
    "id": "putian_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（莆田中心商圈）",
    "area": "城厢-文献路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "putian"
  },
  {
    "id": "putian_h8",
    "tier": "luxury",
    "name": "万豪酒店（莆田中心商圈）",
    "area": "城厢-文献路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "putian"
  },
  {
    "id": "sanming_h5",
    "tier": "economy",
    "name": "汉庭酒店（三明中心商圈）",
    "area": "三元-列东片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanming"
  },
  {
    "id": "sanming_h6",
    "tier": "comfort",
    "name": "全季酒店（三明中心商圈）",
    "area": "三元-列东片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanming"
  },
  {
    "id": "sanming_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（三明中心商圈）",
    "area": "三元-列东片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanming"
  },
  {
    "id": "sanming_h8",
    "tier": "luxury",
    "name": "万豪酒店（三明中心商圈）",
    "area": "三元-列东片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanming"
  },
  {
    "id": "quanzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（泉州中心商圈）",
    "area": "西街-开元寺片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "quanzhou"
  },
  {
    "id": "quanzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（泉州中心商圈）",
    "area": "西街-开元寺片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "quanzhou"
  },
  {
    "id": "quanzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（泉州中心商圈）",
    "area": "西街-开元寺片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "quanzhou"
  },
  {
    "id": "quanzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（泉州中心商圈）",
    "area": "西街-开元寺片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "quanzhou"
  },
  {
    "id": "zhangzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（漳州中心商圈）",
    "area": "漳州古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangzhou"
  },
  {
    "id": "zhangzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（漳州中心商圈）",
    "area": "漳州古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangzhou"
  },
  {
    "id": "zhangzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（漳州中心商圈）",
    "area": "漳州古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangzhou"
  },
  {
    "id": "zhangzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（漳州中心商圈）",
    "area": "漳州古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangzhou"
  },
  {
    "id": "nanping_h5",
    "tier": "economy",
    "name": "汉庭酒店（南平中心商圈）",
    "area": "武夷山度假区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanping"
  },
  {
    "id": "nanping_h6",
    "tier": "comfort",
    "name": "全季酒店（南平中心商圈）",
    "area": "武夷山度假区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanping"
  },
  {
    "id": "nanping_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南平中心商圈）",
    "area": "武夷山度假区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanping"
  },
  {
    "id": "nanping_h8",
    "tier": "luxury",
    "name": "万豪酒店（南平中心商圈）",
    "area": "武夷山度假区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanping"
  },
  {
    "id": "longyan_h5",
    "tier": "economy",
    "name": "汉庭酒店（龙岩中心商圈）",
    "area": "新罗-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "longyan"
  },
  {
    "id": "longyan_h6",
    "tier": "comfort",
    "name": "全季酒店（龙岩中心商圈）",
    "area": "新罗-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "longyan"
  },
  {
    "id": "longyan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（龙岩中心商圈）",
    "area": "新罗-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "longyan"
  },
  {
    "id": "longyan_h8",
    "tier": "luxury",
    "name": "万豪酒店（龙岩中心商圈）",
    "area": "新罗-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "longyan"
  },
  {
    "id": "ningde_h5",
    "tier": "economy",
    "name": "汉庭酒店（宁德中心商圈）",
    "area": "蕉城-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ningde"
  },
  {
    "id": "ningde_h6",
    "tier": "comfort",
    "name": "全季酒店（宁德中心商圈）",
    "area": "蕉城-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ningde"
  },
  {
    "id": "ningde_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宁德中心商圈）",
    "area": "蕉城-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ningde"
  },
  {
    "id": "ningde_h8",
    "tier": "luxury",
    "name": "万豪酒店（宁德中心商圈）",
    "area": "蕉城-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ningde"
  },
  {
    "id": "nanchang_h5",
    "tier": "economy",
    "name": "汉庭酒店（南昌中心商圈）",
    "area": "八一广场-滕王阁片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanchang"
  },
  {
    "id": "nanchang_h6",
    "tier": "comfort",
    "name": "全季酒店（南昌中心商圈）",
    "area": "八一广场-滕王阁片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanchang"
  },
  {
    "id": "nanchang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南昌中心商圈）",
    "area": "八一广场-滕王阁片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanchang"
  },
  {
    "id": "nanchang_h8",
    "tier": "luxury",
    "name": "万豪酒店（南昌中心商圈）",
    "area": "八一广场-滕王阁片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanchang"
  },
  {
    "id": "jingdezhen_h5",
    "tier": "economy",
    "name": "汉庭酒店（景德镇中心商圈）",
    "area": "陶溪川-人民广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingdezhen"
  },
  {
    "id": "jingdezhen_h6",
    "tier": "comfort",
    "name": "全季酒店（景德镇中心商圈）",
    "area": "陶溪川-人民广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingdezhen"
  },
  {
    "id": "jingdezhen_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（景德镇中心商圈）",
    "area": "陶溪川-人民广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingdezhen"
  },
  {
    "id": "jingdezhen_h8",
    "tier": "luxury",
    "name": "万豪酒店（景德镇中心商圈）",
    "area": "陶溪川-人民广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingdezhen"
  },
  {
    "id": "pingxiang_h5",
    "tier": "economy",
    "name": "汉庭酒店（萍乡中心商圈）",
    "area": "安源-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingxiang"
  },
  {
    "id": "pingxiang_h6",
    "tier": "comfort",
    "name": "全季酒店（萍乡中心商圈）",
    "area": "安源-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingxiang"
  },
  {
    "id": "pingxiang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（萍乡中心商圈）",
    "area": "安源-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingxiang"
  },
  {
    "id": "pingxiang_h8",
    "tier": "luxury",
    "name": "万豪酒店（萍乡中心商圈）",
    "area": "安源-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingxiang"
  },
  {
    "id": "jiujiang_h5",
    "tier": "economy",
    "name": "汉庭酒店（九江中心商圈）",
    "area": "浔阳-浔阳楼片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiujiang"
  },
  {
    "id": "jiujiang_h6",
    "tier": "comfort",
    "name": "全季酒店（九江中心商圈）",
    "area": "浔阳-浔阳楼片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiujiang"
  },
  {
    "id": "jiujiang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（九江中心商圈）",
    "area": "浔阳-浔阳楼片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiujiang"
  },
  {
    "id": "jiujiang_h8",
    "tier": "luxury",
    "name": "万豪酒店（九江中心商圈）",
    "area": "浔阳-浔阳楼片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiujiang"
  },
  {
    "id": "xinyu_h5",
    "tier": "economy",
    "name": "汉庭酒店（新余中心商圈）",
    "area": "渝水-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinyu"
  },
  {
    "id": "xinyu_h6",
    "tier": "comfort",
    "name": "全季酒店（新余中心商圈）",
    "area": "渝水-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinyu"
  },
  {
    "id": "xinyu_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（新余中心商圈）",
    "area": "渝水-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinyu"
  },
  {
    "id": "xinyu_h8",
    "tier": "luxury",
    "name": "万豪酒店（新余中心商圈）",
    "area": "渝水-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinyu"
  },
  {
    "id": "yingtan_h5",
    "tier": "economy",
    "name": "汉庭酒店（鹰潭中心商圈）",
    "area": "月湖-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yingtan"
  },
  {
    "id": "yingtan_h6",
    "tier": "comfort",
    "name": "全季酒店（鹰潭中心商圈）",
    "area": "月湖-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yingtan"
  },
  {
    "id": "yingtan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（鹰潭中心商圈）",
    "area": "月湖-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yingtan"
  },
  {
    "id": "yingtan_h8",
    "tier": "luxury",
    "name": "万豪酒店（鹰潭中心商圈）",
    "area": "月湖-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yingtan"
  },
  {
    "id": "ganzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（赣州中心商圈）",
    "area": "江南宋城-郁孤台片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ganzhou"
  },
  {
    "id": "ganzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（赣州中心商圈）",
    "area": "江南宋城-郁孤台片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ganzhou"
  },
  {
    "id": "ganzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（赣州中心商圈）",
    "area": "江南宋城-郁孤台片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ganzhou"
  },
  {
    "id": "ganzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（赣州中心商圈）",
    "area": "江南宋城-郁孤台片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ganzhou"
  },
  {
    "id": "jian_h5",
    "tier": "economy",
    "name": "汉庭酒店（吉安中心商圈）",
    "area": "吉州-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jian"
  },
  {
    "id": "jian_h6",
    "tier": "comfort",
    "name": "全季酒店（吉安中心商圈）",
    "area": "吉州-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jian"
  },
  {
    "id": "jian_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（吉安中心商圈）",
    "area": "吉州-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jian"
  },
  {
    "id": "jian_h8",
    "tier": "luxury",
    "name": "万豪酒店（吉安中心商圈）",
    "area": "吉州-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jian"
  },
  {
    "id": "yichun_jx_h5",
    "tier": "economy",
    "name": "汉庭酒店（宜春中心商圈）",
    "area": "袁州-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichun_jx"
  },
  {
    "id": "yichun_jx_h6",
    "tier": "comfort",
    "name": "全季酒店（宜春中心商圈）",
    "area": "袁州-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichun_jx"
  },
  {
    "id": "yichun_jx_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宜春中心商圈）",
    "area": "袁州-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichun_jx"
  },
  {
    "id": "yichun_jx_h8",
    "tier": "luxury",
    "name": "万豪酒店（宜春中心商圈）",
    "area": "袁州-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichun_jx"
  },
  {
    "id": "fuzhou_jx_h5",
    "tier": "economy",
    "name": "汉庭酒店（抚州中心商圈）",
    "area": "临川-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuzhou_jx"
  },
  {
    "id": "fuzhou_jx_h6",
    "tier": "comfort",
    "name": "全季酒店（抚州中心商圈）",
    "area": "临川-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuzhou_jx"
  },
  {
    "id": "fuzhou_jx_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（抚州中心商圈）",
    "area": "临川-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuzhou_jx"
  },
  {
    "id": "fuzhou_jx_h8",
    "tier": "luxury",
    "name": "万豪酒店（抚州中心商圈）",
    "area": "临川-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fuzhou_jx"
  },
  {
    "id": "shangrao_h5",
    "tier": "economy",
    "name": "汉庭酒店（上饶中心商圈）",
    "area": "信州-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangrao"
  },
  {
    "id": "shangrao_h6",
    "tier": "comfort",
    "name": "全季酒店（上饶中心商圈）",
    "area": "信州-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangrao"
  },
  {
    "id": "shangrao_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（上饶中心商圈）",
    "area": "信州-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangrao"
  },
  {
    "id": "shangrao_h8",
    "tier": "luxury",
    "name": "万豪酒店（上饶中心商圈）",
    "area": "信州-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangrao"
  },
  {
    "id": "jinan_h5",
    "tier": "economy",
    "name": "汉庭酒店（济南中心商圈）",
    "area": "泉城广场-趵突泉片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinan"
  },
  {
    "id": "jinan_h6",
    "tier": "comfort",
    "name": "全季酒店（济南中心商圈）",
    "area": "泉城广场-趵突泉片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinan"
  },
  {
    "id": "jinan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（济南中心商圈）",
    "area": "泉城广场-趵突泉片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinan"
  },
  {
    "id": "jinan_h8",
    "tier": "luxury",
    "name": "万豪酒店（济南中心商圈）",
    "area": "泉城广场-趵突泉片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jinan"
  },
  {
    "id": "qingdao_h5",
    "tier": "economy",
    "name": "汉庭酒店（青岛中心商圈）",
    "area": "中山路-栈桥片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingdao"
  },
  {
    "id": "qingdao_h6",
    "tier": "comfort",
    "name": "全季酒店（青岛中心商圈）",
    "area": "中山路-栈桥片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingdao"
  },
  {
    "id": "qingdao_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（青岛中心商圈）",
    "area": "中山路-栈桥片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingdao"
  },
  {
    "id": "qingdao_h8",
    "tier": "luxury",
    "name": "万豪酒店（青岛中心商圈）",
    "area": "中山路-栈桥片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingdao"
  },
  {
    "id": "zibo_h5",
    "tier": "economy",
    "name": "汉庭酒店（淄博中心商圈）",
    "area": "张店-市中心片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zibo"
  },
  {
    "id": "zibo_h6",
    "tier": "comfort",
    "name": "全季酒店（淄博中心商圈）",
    "area": "张店-市中心片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zibo"
  },
  {
    "id": "zibo_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（淄博中心商圈）",
    "area": "张店-市中心片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zibo"
  },
  {
    "id": "zibo_h8",
    "tier": "luxury",
    "name": "万豪酒店（淄博中心商圈）",
    "area": "张店-市中心片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zibo"
  },
  {
    "id": "zaozhuang_h5",
    "tier": "economy",
    "name": "汉庭酒店（枣庄中心商圈）",
    "area": "市中-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zaozhuang"
  },
  {
    "id": "zaozhuang_h6",
    "tier": "comfort",
    "name": "全季酒店（枣庄中心商圈）",
    "area": "市中-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zaozhuang"
  },
  {
    "id": "zaozhuang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（枣庄中心商圈）",
    "area": "市中-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zaozhuang"
  },
  {
    "id": "zaozhuang_h8",
    "tier": "luxury",
    "name": "万豪酒店（枣庄中心商圈）",
    "area": "市中-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zaozhuang"
  },
  {
    "id": "dongying_h5",
    "tier": "economy",
    "name": "汉庭酒店（东营中心商圈）",
    "area": "东营-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dongying"
  },
  {
    "id": "dongying_h6",
    "tier": "comfort",
    "name": "全季酒店（东营中心商圈）",
    "area": "东营-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dongying"
  },
  {
    "id": "dongying_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（东营中心商圈）",
    "area": "东营-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dongying"
  },
  {
    "id": "dongying_h8",
    "tier": "luxury",
    "name": "万豪酒店（东营中心商圈）",
    "area": "东营-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dongying"
  },
  {
    "id": "yantai_h5",
    "tier": "economy",
    "name": "汉庭酒店（烟台中心商圈）",
    "area": "芝罘-烟台山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yantai"
  },
  {
    "id": "yantai_h6",
    "tier": "comfort",
    "name": "全季酒店（烟台中心商圈）",
    "area": "芝罘-烟台山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yantai"
  },
  {
    "id": "yantai_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（烟台中心商圈）",
    "area": "芝罘-烟台山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yantai"
  },
  {
    "id": "yantai_h8",
    "tier": "luxury",
    "name": "万豪酒店（烟台中心商圈）",
    "area": "芝罘-烟台山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yantai"
  },
  {
    "id": "weifang_h5",
    "tier": "economy",
    "name": "汉庭酒店（潍坊中心商圈）",
    "area": "奎文-市中心片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weifang"
  },
  {
    "id": "weifang_h6",
    "tier": "comfort",
    "name": "全季酒店（潍坊中心商圈）",
    "area": "奎文-市中心片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weifang"
  },
  {
    "id": "weifang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（潍坊中心商圈）",
    "area": "奎文-市中心片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weifang"
  },
  {
    "id": "weifang_h8",
    "tier": "luxury",
    "name": "万豪酒店（潍坊中心商圈）",
    "area": "奎文-市中心片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weifang"
  },
  {
    "id": "jining_h5",
    "tier": "economy",
    "name": "汉庭酒店（济宁中心商圈）",
    "area": "任城-市中心片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jining"
  },
  {
    "id": "jining_h6",
    "tier": "comfort",
    "name": "全季酒店（济宁中心商圈）",
    "area": "任城-市中心片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jining"
  },
  {
    "id": "jining_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（济宁中心商圈）",
    "area": "任城-市中心片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jining"
  },
  {
    "id": "jining_h8",
    "tier": "luxury",
    "name": "万豪酒店（济宁中心商圈）",
    "area": "任城-市中心片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jining"
  },
  {
    "id": "taian_h5",
    "tier": "economy",
    "name": "汉庭酒店（泰安中心商圈）",
    "area": "泰山-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taian"
  },
  {
    "id": "taian_h6",
    "tier": "comfort",
    "name": "全季酒店（泰安中心商圈）",
    "area": "泰山-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taian"
  },
  {
    "id": "taian_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（泰安中心商圈）",
    "area": "泰山-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taian"
  },
  {
    "id": "taian_h8",
    "tier": "luxury",
    "name": "万豪酒店（泰安中心商圈）",
    "area": "泰山-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "taian"
  },
  {
    "id": "weihai_h5",
    "tier": "economy",
    "name": "汉庭酒店（威海中心商圈）",
    "area": "环翠-市中心片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weihai"
  },
  {
    "id": "weihai_h6",
    "tier": "comfort",
    "name": "全季酒店（威海中心商圈）",
    "area": "环翠-市中心片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weihai"
  },
  {
    "id": "weihai_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（威海中心商圈）",
    "area": "环翠-市中心片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weihai"
  },
  {
    "id": "weihai_h8",
    "tier": "luxury",
    "name": "万豪酒店（威海中心商圈）",
    "area": "环翠-市中心片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weihai"
  },
  {
    "id": "rizhao_h5",
    "tier": "economy",
    "name": "汉庭酒店（日照中心商圈）",
    "area": "东港-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "rizhao"
  },
  {
    "id": "rizhao_h6",
    "tier": "comfort",
    "name": "全季酒店（日照中心商圈）",
    "area": "东港-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "rizhao"
  },
  {
    "id": "rizhao_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（日照中心商圈）",
    "area": "东港-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "rizhao"
  },
  {
    "id": "rizhao_h8",
    "tier": "luxury",
    "name": "万豪酒店（日照中心商圈）",
    "area": "东港-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "rizhao"
  },
  {
    "id": "linyi_h5",
    "tier": "economy",
    "name": "汉庭酒店（临沂中心商圈）",
    "area": "兰山-市中心片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linyi"
  },
  {
    "id": "linyi_h6",
    "tier": "comfort",
    "name": "全季酒店（临沂中心商圈）",
    "area": "兰山-市中心片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linyi"
  },
  {
    "id": "linyi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（临沂中心商圈）",
    "area": "兰山-市中心片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linyi"
  },
  {
    "id": "linyi_h8",
    "tier": "luxury",
    "name": "万豪酒店（临沂中心商圈）",
    "area": "兰山-市中心片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linyi"
  },
  {
    "id": "dezhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（德州中心商圈）",
    "area": "德城-市中心片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dezhou"
  },
  {
    "id": "dezhou_h6",
    "tier": "comfort",
    "name": "全季酒店（德州中心商圈）",
    "area": "德城-市中心片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dezhou"
  },
  {
    "id": "dezhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（德州中心商圈）",
    "area": "德城-市中心片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dezhou"
  },
  {
    "id": "dezhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（德州中心商圈）",
    "area": "德城-市中心片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dezhou"
  },
  {
    "id": "liaocheng_h5",
    "tier": "economy",
    "name": "汉庭酒店（聊城中心商圈）",
    "area": "东昌府-东昌湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaocheng"
  },
  {
    "id": "liaocheng_h6",
    "tier": "comfort",
    "name": "全季酒店（聊城中心商圈）",
    "area": "东昌府-东昌湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaocheng"
  },
  {
    "id": "liaocheng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（聊城中心商圈）",
    "area": "东昌府-东昌湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaocheng"
  },
  {
    "id": "liaocheng_h8",
    "tier": "luxury",
    "name": "万豪酒店（聊城中心商圈）",
    "area": "东昌府-东昌湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liaocheng"
  },
  {
    "id": "binzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（滨州中心商圈）",
    "area": "滨城-市中心片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "binzhou"
  },
  {
    "id": "binzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（滨州中心商圈）",
    "area": "滨城-市中心片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "binzhou"
  },
  {
    "id": "binzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（滨州中心商圈）",
    "area": "滨城-市中心片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "binzhou"
  },
  {
    "id": "binzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（滨州中心商圈）",
    "area": "滨城-市中心片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "binzhou"
  },
  {
    "id": "heze_h5",
    "tier": "economy",
    "name": "汉庭酒店（菏泽中心商圈）",
    "area": "牡丹-市中心片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heze"
  },
  {
    "id": "heze_h6",
    "tier": "comfort",
    "name": "全季酒店（菏泽中心商圈）",
    "area": "牡丹-市中心片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heze"
  },
  {
    "id": "heze_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（菏泽中心商圈）",
    "area": "牡丹-市中心片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heze"
  },
  {
    "id": "heze_h8",
    "tier": "luxury",
    "name": "万豪酒店（菏泽中心商圈）",
    "area": "牡丹-市中心片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heze"
  },
  {
    "id": "zhengzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（郑州中心商圈）",
    "area": "二七广场-德化街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhengzhou"
  },
  {
    "id": "zhengzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（郑州中心商圈）",
    "area": "二七广场-德化街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhengzhou"
  },
  {
    "id": "zhengzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（郑州中心商圈）",
    "area": "二七广场-德化街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhengzhou"
  },
  {
    "id": "zhengzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（郑州中心商圈）",
    "area": "二七广场-德化街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhengzhou"
  },
  {
    "id": "kaifeng_h5",
    "tier": "economy",
    "name": "汉庭酒店（开封中心商圈）",
    "area": "鼓楼-书店街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kaifeng"
  },
  {
    "id": "kaifeng_h6",
    "tier": "comfort",
    "name": "全季酒店（开封中心商圈）",
    "area": "鼓楼-书店街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kaifeng"
  },
  {
    "id": "kaifeng_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（开封中心商圈）",
    "area": "鼓楼-书店街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kaifeng"
  },
  {
    "id": "kaifeng_h8",
    "tier": "luxury",
    "name": "万豪酒店（开封中心商圈）",
    "area": "鼓楼-书店街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kaifeng"
  },
  {
    "id": "luoyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（洛阳中心商圈）",
    "area": "老城十字街-洛邑古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luoyang"
  },
  {
    "id": "luoyang_h6",
    "tier": "comfort",
    "name": "全季酒店（洛阳中心商圈）",
    "area": "老城十字街-洛邑古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luoyang"
  },
  {
    "id": "luoyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（洛阳中心商圈）",
    "area": "老城十字街-洛邑古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luoyang"
  },
  {
    "id": "luoyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（洛阳中心商圈）",
    "area": "老城十字街-洛邑古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luoyang"
  },
  {
    "id": "pingdingshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（平顶山中心商圈）",
    "area": "矿工路-开源路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingdingshan"
  },
  {
    "id": "pingdingshan_h6",
    "tier": "comfort",
    "name": "全季酒店（平顶山中心商圈）",
    "area": "矿工路-开源路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingdingshan"
  },
  {
    "id": "pingdingshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（平顶山中心商圈）",
    "area": "矿工路-开源路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingdingshan"
  },
  {
    "id": "pingdingshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（平顶山中心商圈）",
    "area": "矿工路-开源路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "pingdingshan"
  },
  {
    "id": "anyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（安阳中心商圈）",
    "area": "文峰大道-北大街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anyang"
  },
  {
    "id": "anyang_h6",
    "tier": "comfort",
    "name": "全季酒店（安阳中心商圈）",
    "area": "文峰大道-北大街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anyang"
  },
  {
    "id": "anyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（安阳中心商圈）",
    "area": "文峰大道-北大街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anyang"
  },
  {
    "id": "anyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（安阳中心商圈）",
    "area": "文峰大道-北大街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anyang"
  },
  {
    "id": "hebi_h3",
    "tier": "economy",
    "name": "汉庭酒店（鹤壁中心商圈）",
    "area": "淇滨区九州路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hebi"
  },
  {
    "id": "hebi_h4",
    "tier": "comfort",
    "name": "全季酒店（鹤壁中心商圈）",
    "area": "淇滨区九州路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hebi"
  },
  {
    "id": "hebi_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（鹤壁中心商圈）",
    "area": "淇滨区九州路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hebi"
  },
  {
    "id": "hebi_h6",
    "tier": "upscale",
    "name": "亚朵酒店（鹤壁中心商圈）",
    "area": "淇滨区九州路片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hebi"
  },
  {
    "id": "hebi_h7",
    "tier": "luxury",
    "name": "万豪酒店（鹤壁中心商圈）",
    "area": "淇滨区九州路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hebi"
  },
  {
    "id": "hebi_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（鹤壁中心商圈）",
    "area": "淇滨区九州路片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hebi"
  },
  {
    "id": "xinxiang_h5",
    "tier": "economy",
    "name": "汉庭酒店（新乡中心商圈）",
    "area": "平原路-火车站片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinxiang"
  },
  {
    "id": "xinxiang_h6",
    "tier": "comfort",
    "name": "全季酒店（新乡中心商圈）",
    "area": "平原路-火车站片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinxiang"
  },
  {
    "id": "xinxiang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（新乡中心商圈）",
    "area": "平原路-火车站片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinxiang"
  },
  {
    "id": "xinxiang_h8",
    "tier": "luxury",
    "name": "万豪酒店（新乡中心商圈）",
    "area": "平原路-火车站片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinxiang"
  },
  {
    "id": "jiaozuo_h5",
    "tier": "economy",
    "name": "汉庭酒店（焦作中心商圈）",
    "area": "解放路-民主路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiaozuo"
  },
  {
    "id": "jiaozuo_h6",
    "tier": "comfort",
    "name": "全季酒店（焦作中心商圈）",
    "area": "解放路-民主路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiaozuo"
  },
  {
    "id": "jiaozuo_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（焦作中心商圈）",
    "area": "解放路-民主路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiaozuo"
  },
  {
    "id": "jiaozuo_h8",
    "tier": "luxury",
    "name": "万豪酒店（焦作中心商圈）",
    "area": "解放路-民主路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiaozuo"
  },
  {
    "id": "puyang_h3",
    "tier": "economy",
    "name": "汉庭酒店（濮阳中心商圈）",
    "area": "华龙区中原路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puyang"
  },
  {
    "id": "puyang_h4",
    "tier": "comfort",
    "name": "全季酒店（濮阳中心商圈）",
    "area": "华龙区中原路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puyang"
  },
  {
    "id": "puyang_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（濮阳中心商圈）",
    "area": "华龙区中原路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puyang"
  },
  {
    "id": "puyang_h6",
    "tier": "upscale",
    "name": "亚朵酒店（濮阳中心商圈）",
    "area": "华龙区中原路片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puyang"
  },
  {
    "id": "puyang_h7",
    "tier": "luxury",
    "name": "万豪酒店（濮阳中心商圈）",
    "area": "华龙区中原路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puyang"
  },
  {
    "id": "puyang_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（濮阳中心商圈）",
    "area": "华龙区中原路片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puyang"
  },
  {
    "id": "xuchang_h5",
    "tier": "economy",
    "name": "汉庭酒店（许昌中心商圈）",
    "area": "曹魏古城-春秋广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuchang"
  },
  {
    "id": "xuchang_h6",
    "tier": "comfort",
    "name": "全季酒店（许昌中心商圈）",
    "area": "曹魏古城-春秋广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuchang"
  },
  {
    "id": "xuchang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（许昌中心商圈）",
    "area": "曹魏古城-春秋广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuchang"
  },
  {
    "id": "xuchang_h8",
    "tier": "luxury",
    "name": "万豪酒店（许昌中心商圈）",
    "area": "曹魏古城-春秋广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xuchang"
  },
  {
    "id": "luohe_h3",
    "tier": "economy",
    "name": "汉庭酒店（漯河中心商圈）",
    "area": "沙澧河-交通路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luohe"
  },
  {
    "id": "luohe_h4",
    "tier": "comfort",
    "name": "全季酒店（漯河中心商圈）",
    "area": "沙澧河-交通路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luohe"
  },
  {
    "id": "luohe_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（漯河中心商圈）",
    "area": "沙澧河-交通路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luohe"
  },
  {
    "id": "luohe_h6",
    "tier": "upscale",
    "name": "亚朵酒店（漯河中心商圈）",
    "area": "沙澧河-交通路片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luohe"
  },
  {
    "id": "luohe_h7",
    "tier": "luxury",
    "name": "万豪酒店（漯河中心商圈）",
    "area": "沙澧河-交通路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luohe"
  },
  {
    "id": "luohe_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（漯河中心商圈）",
    "area": "沙澧河-交通路片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luohe"
  },
  {
    "id": "sanmenxia_h5",
    "tier": "economy",
    "name": "汉庭酒店（三门峡中心商圈）",
    "area": "天鹅湖-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanmenxia"
  },
  {
    "id": "sanmenxia_h6",
    "tier": "comfort",
    "name": "全季酒店（三门峡中心商圈）",
    "area": "天鹅湖-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanmenxia"
  },
  {
    "id": "sanmenxia_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（三门峡中心商圈）",
    "area": "天鹅湖-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanmenxia"
  },
  {
    "id": "sanmenxia_h8",
    "tier": "luxury",
    "name": "万豪酒店（三门峡中心商圈）",
    "area": "天鹅湖-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanmenxia"
  },
  {
    "id": "nanyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（南阳中心商圈）",
    "area": "医圣祠-白河片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanyang"
  },
  {
    "id": "nanyang_h6",
    "tier": "comfort",
    "name": "全季酒店（南阳中心商圈）",
    "area": "医圣祠-白河片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanyang"
  },
  {
    "id": "nanyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南阳中心商圈）",
    "area": "医圣祠-白河片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanyang"
  },
  {
    "id": "nanyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（南阳中心商圈）",
    "area": "医圣祠-白河片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanyang"
  },
  {
    "id": "shangqiu_h5",
    "tier": "economy",
    "name": "汉庭酒店（商丘中心商圈）",
    "area": "商丘古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangqiu"
  },
  {
    "id": "shangqiu_h6",
    "tier": "comfort",
    "name": "全季酒店（商丘中心商圈）",
    "area": "商丘古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangqiu"
  },
  {
    "id": "shangqiu_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（商丘中心商圈）",
    "area": "商丘古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangqiu"
  },
  {
    "id": "shangqiu_h8",
    "tier": "luxury",
    "name": "万豪酒店（商丘中心商圈）",
    "area": "商丘古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangqiu"
  },
  {
    "id": "xinyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（信阳中心商圈）",
    "area": "南湾湖-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinyang"
  },
  {
    "id": "xinyang_h6",
    "tier": "comfort",
    "name": "全季酒店（信阳中心商圈）",
    "area": "南湾湖-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinyang"
  },
  {
    "id": "xinyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（信阳中心商圈）",
    "area": "南湾湖-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinyang"
  },
  {
    "id": "xinyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（信阳中心商圈）",
    "area": "南湾湖-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xinyang"
  },
  {
    "id": "zhoukou_h3",
    "tier": "economy",
    "name": "汉庭酒店（周口中心商圈）",
    "area": "沙颍河-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoukou"
  },
  {
    "id": "zhoukou_h4",
    "tier": "comfort",
    "name": "全季酒店（周口中心商圈）",
    "area": "沙颍河-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoukou"
  },
  {
    "id": "zhoukou_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（周口中心商圈）",
    "area": "沙颍河-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoukou"
  },
  {
    "id": "zhoukou_h6",
    "tier": "upscale",
    "name": "亚朵酒店（周口中心商圈）",
    "area": "沙颍河-市区片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoukou"
  },
  {
    "id": "zhoukou_h7",
    "tier": "luxury",
    "name": "万豪酒店（周口中心商圈）",
    "area": "沙颍河-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoukou"
  },
  {
    "id": "zhoukou_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（周口中心商圈）",
    "area": "沙颍河-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhoukou"
  },
  {
    "id": "zhumadian_h3",
    "tier": "economy",
    "name": "汉庭酒店（驻马店中心商圈）",
    "area": "市区-天中片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhumadian"
  },
  {
    "id": "zhumadian_h4",
    "tier": "comfort",
    "name": "全季酒店（驻马店中心商圈）",
    "area": "市区-天中片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhumadian"
  },
  {
    "id": "zhumadian_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（驻马店中心商圈）",
    "area": "市区-天中片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhumadian"
  },
  {
    "id": "zhumadian_h6",
    "tier": "upscale",
    "name": "亚朵酒店（驻马店中心商圈）",
    "area": "市区-天中片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhumadian"
  },
  {
    "id": "zhumadian_h7",
    "tier": "luxury",
    "name": "万豪酒店（驻马店中心商圈）",
    "area": "市区-天中片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhumadian"
  },
  {
    "id": "zhumadian_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（驻马店中心商圈）",
    "area": "市区-天中片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhumadian"
  },
  {
    "id": "jiyuan_h3",
    "tier": "economy",
    "name": "汉庭酒店（济源中心商圈）",
    "area": "市区-沁园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiyuan"
  },
  {
    "id": "jiyuan_h4",
    "tier": "comfort",
    "name": "全季酒店（济源中心商圈）",
    "area": "市区-沁园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiyuan"
  },
  {
    "id": "jiyuan_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（济源中心商圈）",
    "area": "市区-沁园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiyuan"
  },
  {
    "id": "jiyuan_h6",
    "tier": "upscale",
    "name": "亚朵酒店（济源中心商圈）",
    "area": "市区-沁园片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiyuan"
  },
  {
    "id": "jiyuan_h7",
    "tier": "luxury",
    "name": "万豪酒店（济源中心商圈）",
    "area": "市区-沁园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiyuan"
  },
  {
    "id": "jiyuan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（济源中心商圈）",
    "area": "市区-沁园片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiyuan"
  },
  {
    "id": "wuhan_h5",
    "tier": "economy",
    "name": "汉庭酒店（武汉中心商圈）",
    "area": "汉口江汉路-江滩片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhan"
  },
  {
    "id": "wuhan_h6",
    "tier": "comfort",
    "name": "全季酒店（武汉中心商圈）",
    "area": "汉口江汉路-江滩片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhan"
  },
  {
    "id": "wuhan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（武汉中心商圈）",
    "area": "汉口江汉路-江滩片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhan"
  },
  {
    "id": "wuhan_h8",
    "tier": "luxury",
    "name": "万豪酒店（武汉中心商圈）",
    "area": "汉口江汉路-江滩片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuhan"
  },
  {
    "id": "yichang_h5",
    "tier": "economy",
    "name": "汉庭酒店（宜昌中心商圈）",
    "area": "市区-滨江片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichang"
  },
  {
    "id": "yichang_h6",
    "tier": "comfort",
    "name": "全季酒店（宜昌中心商圈）",
    "area": "市区-滨江片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichang"
  },
  {
    "id": "yichang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宜昌中心商圈）",
    "area": "市区-滨江片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichang"
  },
  {
    "id": "yichang_h8",
    "tier": "luxury",
    "name": "万豪酒店（宜昌中心商圈）",
    "area": "市区-滨江片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yichang"
  },
  {
    "id": "xiangyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（襄阳中心商圈）",
    "area": "襄阳古城-北街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangyang"
  },
  {
    "id": "xiangyang_h6",
    "tier": "comfort",
    "name": "全季酒店（襄阳中心商圈）",
    "area": "襄阳古城-北街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangyang"
  },
  {
    "id": "xiangyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（襄阳中心商圈）",
    "area": "襄阳古城-北街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangyang"
  },
  {
    "id": "xiangyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（襄阳中心商圈）",
    "area": "襄阳古城-北街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangyang"
  },
  {
    "id": "huangshi_h5",
    "tier": "economy",
    "name": "汉庭酒店（黄石中心商圈）",
    "area": "市区-磁湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangshi"
  },
  {
    "id": "huangshi_h6",
    "tier": "comfort",
    "name": "全季酒店（黄石中心商圈）",
    "area": "市区-磁湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangshi"
  },
  {
    "id": "huangshi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（黄石中心商圈）",
    "area": "市区-磁湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangshi"
  },
  {
    "id": "huangshi_h8",
    "tier": "luxury",
    "name": "万豪酒店（黄石中心商圈）",
    "area": "市区-磁湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huangshi"
  },
  {
    "id": "shiyan_h5",
    "tier": "economy",
    "name": "汉庭酒店（十堰中心商圈）",
    "area": "市区-张湾片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shiyan"
  },
  {
    "id": "shiyan_h6",
    "tier": "comfort",
    "name": "全季酒店（十堰中心商圈）",
    "area": "市区-张湾片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shiyan"
  },
  {
    "id": "shiyan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（十堰中心商圈）",
    "area": "市区-张湾片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shiyan"
  },
  {
    "id": "shiyan_h8",
    "tier": "luxury",
    "name": "万豪酒店（十堰中心商圈）",
    "area": "市区-张湾片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shiyan"
  },
  {
    "id": "jingzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（荆州中心商圈）",
    "area": "荆州古城-东门片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingzhou"
  },
  {
    "id": "jingzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（荆州中心商圈）",
    "area": "荆州古城-东门片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingzhou"
  },
  {
    "id": "jingzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（荆州中心商圈）",
    "area": "荆州古城-东门片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingzhou"
  },
  {
    "id": "jingzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（荆州中心商圈）",
    "area": "荆州古城-东门片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingzhou"
  },
  {
    "id": "jingmen_h3",
    "tier": "economy",
    "name": "汉庭酒店（荆门中心商圈）",
    "area": "市区-象山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingmen"
  },
  {
    "id": "jingmen_h4",
    "tier": "comfort",
    "name": "全季酒店（荆门中心商圈）",
    "area": "市区-象山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingmen"
  },
  {
    "id": "jingmen_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（荆门中心商圈）",
    "area": "市区-象山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingmen"
  },
  {
    "id": "jingmen_h6",
    "tier": "upscale",
    "name": "亚朵酒店（荆门中心商圈）",
    "area": "市区-象山片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingmen"
  },
  {
    "id": "jingmen_h7",
    "tier": "luxury",
    "name": "万豪酒店（荆门中心商圈）",
    "area": "市区-象山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingmen"
  },
  {
    "id": "jingmen_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（荆门中心商圈）",
    "area": "市区-象山片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jingmen"
  },
  {
    "id": "ezhou_h3",
    "tier": "economy",
    "name": "汉庭酒店（鄂州中心商圈）",
    "area": "市区-西山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ezhou"
  },
  {
    "id": "ezhou_h4",
    "tier": "comfort",
    "name": "全季酒店（鄂州中心商圈）",
    "area": "市区-西山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ezhou"
  },
  {
    "id": "ezhou_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（鄂州中心商圈）",
    "area": "市区-西山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ezhou"
  },
  {
    "id": "ezhou_h6",
    "tier": "upscale",
    "name": "亚朵酒店（鄂州中心商圈）",
    "area": "市区-西山片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ezhou"
  },
  {
    "id": "ezhou_h7",
    "tier": "luxury",
    "name": "万豪酒店（鄂州中心商圈）",
    "area": "市区-西山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ezhou"
  },
  {
    "id": "ezhou_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（鄂州中心商圈）",
    "area": "市区-西山片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ezhou"
  },
  {
    "id": "xiaogan_h3",
    "tier": "economy",
    "name": "汉庭酒店（孝感中心商圈）",
    "area": "市区-槐荫片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiaogan"
  },
  {
    "id": "xiaogan_h4",
    "tier": "comfort",
    "name": "全季酒店（孝感中心商圈）",
    "area": "市区-槐荫片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiaogan"
  },
  {
    "id": "xiaogan_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（孝感中心商圈）",
    "area": "市区-槐荫片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiaogan"
  },
  {
    "id": "xiaogan_h6",
    "tier": "upscale",
    "name": "亚朵酒店（孝感中心商圈）",
    "area": "市区-槐荫片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiaogan"
  },
  {
    "id": "xiaogan_h7",
    "tier": "luxury",
    "name": "万豪酒店（孝感中心商圈）",
    "area": "市区-槐荫片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiaogan"
  },
  {
    "id": "xiaogan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（孝感中心商圈）",
    "area": "市区-槐荫片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiaogan"
  },
  {
    "id": "huanggang_h3",
    "tier": "economy",
    "name": "汉庭酒店（黄冈中心商圈）",
    "area": "黄州-东坡赤壁片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huanggang"
  },
  {
    "id": "huanggang_h4",
    "tier": "comfort",
    "name": "全季酒店（黄冈中心商圈）",
    "area": "黄州-东坡赤壁片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huanggang"
  },
  {
    "id": "huanggang_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（黄冈中心商圈）",
    "area": "黄州-东坡赤壁片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huanggang"
  },
  {
    "id": "huanggang_h6",
    "tier": "upscale",
    "name": "亚朵酒店（黄冈中心商圈）",
    "area": "黄州-东坡赤壁片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huanggang"
  },
  {
    "id": "huanggang_h7",
    "tier": "luxury",
    "name": "万豪酒店（黄冈中心商圈）",
    "area": "黄州-东坡赤壁片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huanggang"
  },
  {
    "id": "huanggang_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（黄冈中心商圈）",
    "area": "黄州-东坡赤壁片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huanggang"
  },
  {
    "id": "xianning_h5",
    "tier": "economy",
    "name": "汉庭酒店（咸宁中心商圈）",
    "area": "市区-潜山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xianning"
  },
  {
    "id": "xianning_h6",
    "tier": "comfort",
    "name": "全季酒店（咸宁中心商圈）",
    "area": "市区-潜山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xianning"
  },
  {
    "id": "xianning_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（咸宁中心商圈）",
    "area": "市区-潜山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xianning"
  },
  {
    "id": "xianning_h8",
    "tier": "luxury",
    "name": "万豪酒店（咸宁中心商圈）",
    "area": "市区-潜山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xianning"
  },
  {
    "id": "suizhou_h3",
    "tier": "economy",
    "name": "汉庭酒店（随州中心商圈）",
    "area": "市区-白云湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suizhou"
  },
  {
    "id": "suizhou_h4",
    "tier": "comfort",
    "name": "全季酒店（随州中心商圈）",
    "area": "市区-白云湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suizhou"
  },
  {
    "id": "suizhou_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（随州中心商圈）",
    "area": "市区-白云湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suizhou"
  },
  {
    "id": "suizhou_h6",
    "tier": "upscale",
    "name": "亚朵酒店（随州中心商圈）",
    "area": "市区-白云湖片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suizhou"
  },
  {
    "id": "suizhou_h7",
    "tier": "luxury",
    "name": "万豪酒店（随州中心商圈）",
    "area": "市区-白云湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suizhou"
  },
  {
    "id": "suizhou_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（随州中心商圈）",
    "area": "市区-白云湖片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suizhou"
  },
  {
    "id": "enshi_h5",
    "tier": "economy",
    "name": "汉庭酒店（恩施州中心商圈）",
    "area": "恩施市-清江片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "enshi"
  },
  {
    "id": "enshi_h6",
    "tier": "comfort",
    "name": "全季酒店（恩施州中心商圈）",
    "area": "恩施市-清江片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "enshi"
  },
  {
    "id": "enshi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（恩施州中心商圈）",
    "area": "恩施市-清江片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "enshi"
  },
  {
    "id": "enshi_h8",
    "tier": "luxury",
    "name": "万豪酒店（恩施州中心商圈）",
    "area": "恩施市-清江片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "enshi"
  },
  {
    "id": "zhuzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（株洲中心商圈）",
    "area": "神农城-天元区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhuzhou"
  },
  {
    "id": "zhuzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（株洲中心商圈）",
    "area": "神农城-天元区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhuzhou"
  },
  {
    "id": "zhuzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（株洲中心商圈）",
    "area": "神农城-天元区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhuzhou"
  },
  {
    "id": "zhuzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（株洲中心商圈）",
    "area": "神农城-天元区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhuzhou"
  },
  {
    "id": "xiangtan_h5",
    "tier": "economy",
    "name": "汉庭酒店（湘潭中心商圈）",
    "area": "雨湖-建设路口片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangtan"
  },
  {
    "id": "xiangtan_h6",
    "tier": "comfort",
    "name": "全季酒店（湘潭中心商圈）",
    "area": "雨湖-建设路口片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangtan"
  },
  {
    "id": "xiangtan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（湘潭中心商圈）",
    "area": "雨湖-建设路口片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangtan"
  },
  {
    "id": "xiangtan_h8",
    "tier": "luxury",
    "name": "万豪酒店（湘潭中心商圈）",
    "area": "雨湖-建设路口片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangtan"
  },
  {
    "id": "hengyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（衡阳中心商圈）",
    "area": "解放路-石鼓区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hengyang"
  },
  {
    "id": "hengyang_h6",
    "tier": "comfort",
    "name": "全季酒店（衡阳中心商圈）",
    "area": "解放路-石鼓区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hengyang"
  },
  {
    "id": "hengyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（衡阳中心商圈）",
    "area": "解放路-石鼓区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hengyang"
  },
  {
    "id": "hengyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（衡阳中心商圈）",
    "area": "解放路-石鼓区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hengyang"
  },
  {
    "id": "shaoyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（邵阳中心商圈）",
    "area": "大祥区-红旗路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoyang"
  },
  {
    "id": "shaoyang_h6",
    "tier": "comfort",
    "name": "全季酒店（邵阳中心商圈）",
    "area": "大祥区-红旗路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoyang"
  },
  {
    "id": "shaoyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（邵阳中心商圈）",
    "area": "大祥区-红旗路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoyang"
  },
  {
    "id": "shaoyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（邵阳中心商圈）",
    "area": "大祥区-红旗路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoyang"
  },
  {
    "id": "yueyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（岳阳中心商圈）",
    "area": "岳阳楼-洞庭南路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yueyang"
  },
  {
    "id": "yueyang_h6",
    "tier": "comfort",
    "name": "全季酒店（岳阳中心商圈）",
    "area": "岳阳楼-洞庭南路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yueyang"
  },
  {
    "id": "yueyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（岳阳中心商圈）",
    "area": "岳阳楼-洞庭南路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yueyang"
  },
  {
    "id": "yueyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（岳阳中心商圈）",
    "area": "岳阳楼-洞庭南路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yueyang"
  },
  {
    "id": "changde_h5",
    "tier": "economy",
    "name": "汉庭酒店（常德中心商圈）",
    "area": "武陵区-柳叶湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changde"
  },
  {
    "id": "changde_h6",
    "tier": "comfort",
    "name": "全季酒店（常德中心商圈）",
    "area": "武陵区-柳叶湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changde"
  },
  {
    "id": "changde_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（常德中心商圈）",
    "area": "武陵区-柳叶湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changde"
  },
  {
    "id": "changde_h8",
    "tier": "luxury",
    "name": "万豪酒店（常德中心商圈）",
    "area": "武陵区-柳叶湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changde"
  },
  {
    "id": "zhangjiajie_h5",
    "tier": "economy",
    "name": "汉庭酒店（张家界中心商圈）",
    "area": "永定区-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangjiajie"
  },
  {
    "id": "zhangjiajie_h6",
    "tier": "comfort",
    "name": "全季酒店（张家界中心商圈）",
    "area": "永定区-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangjiajie"
  },
  {
    "id": "zhangjiajie_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（张家界中心商圈）",
    "area": "永定区-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangjiajie"
  },
  {
    "id": "zhangjiajie_h8",
    "tier": "luxury",
    "name": "万豪酒店（张家界中心商圈）",
    "area": "永定区-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhangjiajie"
  },
  {
    "id": "yiyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（益阳中心商圈）",
    "area": "赫山区-桃花仑片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yiyang"
  },
  {
    "id": "yiyang_h6",
    "tier": "comfort",
    "name": "全季酒店（益阳中心商圈）",
    "area": "赫山区-桃花仑片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yiyang"
  },
  {
    "id": "yiyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（益阳中心商圈）",
    "area": "赫山区-桃花仑片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yiyang"
  },
  {
    "id": "yiyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（益阳中心商圈）",
    "area": "赫山区-桃花仑片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yiyang"
  },
  {
    "id": "chenzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（郴州中心商圈）",
    "area": "北湖区-五岭广场片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chenzhou"
  },
  {
    "id": "chenzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（郴州中心商圈）",
    "area": "北湖区-五岭广场片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chenzhou"
  },
  {
    "id": "chenzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（郴州中心商圈）",
    "area": "北湖区-五岭广场片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chenzhou"
  },
  {
    "id": "chenzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（郴州中心商圈）",
    "area": "北湖区-五岭广场片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chenzhou"
  },
  {
    "id": "yongzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（永州中心商圈）",
    "area": "零陵区-古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yongzhou"
  },
  {
    "id": "yongzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（永州中心商圈）",
    "area": "零陵区-古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yongzhou"
  },
  {
    "id": "yongzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（永州中心商圈）",
    "area": "零陵区-古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yongzhou"
  },
  {
    "id": "yongzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（永州中心商圈）",
    "area": "零陵区-古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yongzhou"
  },
  {
    "id": "huaihua_h5",
    "tier": "economy",
    "name": "汉庭酒店（怀化中心商圈）",
    "area": "鹤城区-迎丰路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaihua"
  },
  {
    "id": "huaihua_h6",
    "tier": "comfort",
    "name": "全季酒店（怀化中心商圈）",
    "area": "鹤城区-迎丰路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaihua"
  },
  {
    "id": "huaihua_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（怀化中心商圈）",
    "area": "鹤城区-迎丰路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaihua"
  },
  {
    "id": "huaihua_h8",
    "tier": "luxury",
    "name": "万豪酒店（怀化中心商圈）",
    "area": "鹤城区-迎丰路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huaihua"
  },
  {
    "id": "loudi_h5",
    "tier": "economy",
    "name": "汉庭酒店（娄底中心商圈）",
    "area": "娄星区-长青街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "loudi"
  },
  {
    "id": "loudi_h6",
    "tier": "comfort",
    "name": "全季酒店（娄底中心商圈）",
    "area": "娄星区-长青街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "loudi"
  },
  {
    "id": "loudi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（娄底中心商圈）",
    "area": "娄星区-长青街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "loudi"
  },
  {
    "id": "loudi_h8",
    "tier": "luxury",
    "name": "万豪酒店（娄底中心商圈）",
    "area": "娄星区-长青街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "loudi"
  },
  {
    "id": "xiangxi_h5",
    "tier": "economy",
    "name": "汉庭酒店（湘西州中心商圈）",
    "area": "吉首-乾州古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangxi"
  },
  {
    "id": "xiangxi_h6",
    "tier": "comfort",
    "name": "全季酒店（湘西州中心商圈）",
    "area": "吉首-乾州古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangxi"
  },
  {
    "id": "xiangxi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（湘西州中心商圈）",
    "area": "吉首-乾州古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangxi"
  },
  {
    "id": "xiangxi_h8",
    "tier": "luxury",
    "name": "万豪酒店（湘西州中心商圈）",
    "area": "吉首-乾州古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xiangxi"
  },
  {
    "id": "shenzhen_h5",
    "tier": "economy",
    "name": "汉庭酒店（深圳中心商圈）",
    "area": "福田-市民中心片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shenzhen"
  },
  {
    "id": "shenzhen_h6",
    "tier": "comfort",
    "name": "全季酒店（深圳中心商圈）",
    "area": "福田-市民中心片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shenzhen"
  },
  {
    "id": "shenzhen_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（深圳中心商圈）",
    "area": "福田-市民中心片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shenzhen"
  },
  {
    "id": "shenzhen_h8",
    "tier": "luxury",
    "name": "万豪酒店（深圳中心商圈）",
    "area": "福田-市民中心片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shenzhen"
  },
  {
    "id": "zhuhai_h5",
    "tier": "economy",
    "name": "汉庭酒店（珠海中心商圈）",
    "area": "香洲-情侣路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhuhai"
  },
  {
    "id": "zhuhai_h6",
    "tier": "comfort",
    "name": "全季酒店（珠海中心商圈）",
    "area": "香洲-情侣路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhuhai"
  },
  {
    "id": "zhuhai_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（珠海中心商圈）",
    "area": "香洲-情侣路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhuhai"
  },
  {
    "id": "zhuhai_h8",
    "tier": "luxury",
    "name": "万豪酒店（珠海中心商圈）",
    "area": "香洲-情侣路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhuhai"
  },
  {
    "id": "shantou_h5",
    "tier": "economy",
    "name": "汉庭酒店（汕头中心商圈）",
    "area": "金平区-小公园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shantou"
  },
  {
    "id": "shantou_h6",
    "tier": "comfort",
    "name": "全季酒店（汕头中心商圈）",
    "area": "金平区-小公园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shantou"
  },
  {
    "id": "shantou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（汕头中心商圈）",
    "area": "金平区-小公园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shantou"
  },
  {
    "id": "shantou_h8",
    "tier": "luxury",
    "name": "万豪酒店（汕头中心商圈）",
    "area": "金平区-小公园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shantou"
  },
  {
    "id": "foshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（佛山中心商圈）",
    "area": "禅城-祖庙片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "foshan"
  },
  {
    "id": "foshan_h6",
    "tier": "comfort",
    "name": "全季酒店（佛山中心商圈）",
    "area": "禅城-祖庙片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "foshan"
  },
  {
    "id": "foshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（佛山中心商圈）",
    "area": "禅城-祖庙片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "foshan"
  },
  {
    "id": "foshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（佛山中心商圈）",
    "area": "禅城-祖庙片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "foshan"
  },
  {
    "id": "shaoguan_h5",
    "tier": "economy",
    "name": "汉庭酒店（韶关中心商圈）",
    "area": "浈江-风采楼片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoguan"
  },
  {
    "id": "shaoguan_h6",
    "tier": "comfort",
    "name": "全季酒店（韶关中心商圈）",
    "area": "浈江-风采楼片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoguan"
  },
  {
    "id": "shaoguan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（韶关中心商圈）",
    "area": "浈江-风采楼片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoguan"
  },
  {
    "id": "shaoguan_h8",
    "tier": "luxury",
    "name": "万豪酒店（韶关中心商圈）",
    "area": "浈江-风采楼片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shaoguan"
  },
  {
    "id": "zhanjiang_h5",
    "tier": "economy",
    "name": "汉庭酒店（湛江中心商圈）",
    "area": "赤坎-老街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhanjiang"
  },
  {
    "id": "zhanjiang_h6",
    "tier": "comfort",
    "name": "全季酒店（湛江中心商圈）",
    "area": "赤坎-老街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhanjiang"
  },
  {
    "id": "zhanjiang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（湛江中心商圈）",
    "area": "赤坎-老街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhanjiang"
  },
  {
    "id": "zhanjiang_h8",
    "tier": "luxury",
    "name": "万豪酒店（湛江中心商圈）",
    "area": "赤坎-老街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhanjiang"
  },
  {
    "id": "zhaoqing_h5",
    "tier": "economy",
    "name": "汉庭酒店（肇庆中心商圈）",
    "area": "端州-宋城墙片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhaoqing"
  },
  {
    "id": "zhaoqing_h6",
    "tier": "comfort",
    "name": "全季酒店（肇庆中心商圈）",
    "area": "端州-宋城墙片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhaoqing"
  },
  {
    "id": "zhaoqing_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（肇庆中心商圈）",
    "area": "端州-宋城墙片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhaoqing"
  },
  {
    "id": "zhaoqing_h8",
    "tier": "luxury",
    "name": "万豪酒店（肇庆中心商圈）",
    "area": "端州-宋城墙片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhaoqing"
  },
  {
    "id": "jiangmen_h5",
    "tier": "economy",
    "name": "汉庭酒店（江门中心商圈）",
    "area": "蓬江-长堤片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiangmen"
  },
  {
    "id": "jiangmen_h6",
    "tier": "comfort",
    "name": "全季酒店（江门中心商圈）",
    "area": "蓬江-长堤片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiangmen"
  },
  {
    "id": "jiangmen_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（江门中心商圈）",
    "area": "蓬江-长堤片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiangmen"
  },
  {
    "id": "jiangmen_h8",
    "tier": "luxury",
    "name": "万豪酒店（江门中心商圈）",
    "area": "蓬江-长堤片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jiangmen"
  },
  {
    "id": "maoming_h5",
    "tier": "economy",
    "name": "汉庭酒店（茂名中心商圈）",
    "area": "茂南-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "maoming"
  },
  {
    "id": "maoming_h6",
    "tier": "comfort",
    "name": "全季酒店（茂名中心商圈）",
    "area": "茂南-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "maoming"
  },
  {
    "id": "maoming_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（茂名中心商圈）",
    "area": "茂南-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "maoming"
  },
  {
    "id": "maoming_h8",
    "tier": "luxury",
    "name": "万豪酒店（茂名中心商圈）",
    "area": "茂南-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "maoming"
  },
  {
    "id": "huizhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（惠州中心商圈）",
    "area": "惠城-西湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huizhou"
  },
  {
    "id": "huizhou_h6",
    "tier": "comfort",
    "name": "全季酒店（惠州中心商圈）",
    "area": "惠城-西湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huizhou"
  },
  {
    "id": "huizhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（惠州中心商圈）",
    "area": "惠城-西湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huizhou"
  },
  {
    "id": "huizhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（惠州中心商圈）",
    "area": "惠城-西湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "huizhou"
  },
  {
    "id": "meizhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（梅州中心商圈）",
    "area": "梅江-江南片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "meizhou"
  },
  {
    "id": "meizhou_h6",
    "tier": "comfort",
    "name": "全季酒店（梅州中心商圈）",
    "area": "梅江-江南片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "meizhou"
  },
  {
    "id": "meizhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（梅州中心商圈）",
    "area": "梅江-江南片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "meizhou"
  },
  {
    "id": "meizhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（梅州中心商圈）",
    "area": "梅江-江南片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "meizhou"
  },
  {
    "id": "shanwei_h5",
    "tier": "economy",
    "name": "汉庭酒店（汕尾中心商圈）",
    "area": "城区-二马路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shanwei"
  },
  {
    "id": "shanwei_h6",
    "tier": "comfort",
    "name": "全季酒店（汕尾中心商圈）",
    "area": "城区-二马路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shanwei"
  },
  {
    "id": "shanwei_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（汕尾中心商圈）",
    "area": "城区-二马路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shanwei"
  },
  {
    "id": "shanwei_h8",
    "tier": "luxury",
    "name": "万豪酒店（汕尾中心商圈）",
    "area": "城区-二马路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shanwei"
  },
  {
    "id": "heyuan_h5",
    "tier": "economy",
    "name": "汉庭酒店（河源中心商圈）",
    "area": "源城-太平古街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heyuan"
  },
  {
    "id": "heyuan_h6",
    "tier": "comfort",
    "name": "全季酒店（河源中心商圈）",
    "area": "源城-太平古街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heyuan"
  },
  {
    "id": "heyuan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（河源中心商圈）",
    "area": "源城-太平古街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heyuan"
  },
  {
    "id": "heyuan_h8",
    "tier": "luxury",
    "name": "万豪酒店（河源中心商圈）",
    "area": "源城-太平古街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "heyuan"
  },
  {
    "id": "yangjiang_h5",
    "tier": "economy",
    "name": "汉庭酒店（阳江中心商圈）",
    "area": "江城-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangjiang"
  },
  {
    "id": "yangjiang_h6",
    "tier": "comfort",
    "name": "全季酒店（阳江中心商圈）",
    "area": "江城-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangjiang"
  },
  {
    "id": "yangjiang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阳江中心商圈）",
    "area": "江城-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangjiang"
  },
  {
    "id": "yangjiang_h8",
    "tier": "luxury",
    "name": "万豪酒店（阳江中心商圈）",
    "area": "江城-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yangjiang"
  },
  {
    "id": "qingyuan_h5",
    "tier": "economy",
    "name": "汉庭酒店（清远中心商圈）",
    "area": "清城-北江片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingyuan"
  },
  {
    "id": "qingyuan_h6",
    "tier": "comfort",
    "name": "全季酒店（清远中心商圈）",
    "area": "清城-北江片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingyuan"
  },
  {
    "id": "qingyuan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（清远中心商圈）",
    "area": "清城-北江片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingyuan"
  },
  {
    "id": "qingyuan_h8",
    "tier": "luxury",
    "name": "万豪酒店（清远中心商圈）",
    "area": "清城-北江片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qingyuan"
  },
  {
    "id": "dongguan_h5",
    "tier": "economy",
    "name": "汉庭酒店（东莞中心商圈）",
    "area": "南城-鸿福路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dongguan"
  },
  {
    "id": "dongguan_h6",
    "tier": "comfort",
    "name": "全季酒店（东莞中心商圈）",
    "area": "南城-鸿福路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dongguan"
  },
  {
    "id": "dongguan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（东莞中心商圈）",
    "area": "南城-鸿福路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dongguan"
  },
  {
    "id": "dongguan_h8",
    "tier": "luxury",
    "name": "万豪酒店（东莞中心商圈）",
    "area": "南城-鸿福路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dongguan"
  },
  {
    "id": "zhongshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（中山中心商圈）",
    "area": "石岐-孙文西路片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhongshan"
  },
  {
    "id": "zhongshan_h6",
    "tier": "comfort",
    "name": "全季酒店（中山中心商圈）",
    "area": "石岐-孙文西路片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhongshan"
  },
  {
    "id": "zhongshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（中山中心商圈）",
    "area": "石岐-孙文西路片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhongshan"
  },
  {
    "id": "zhongshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（中山中心商圈）",
    "area": "石岐-孙文西路片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhongshan"
  },
  {
    "id": "chaozhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（潮州中心商圈）",
    "area": "湘桥-牌坊街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chaozhou"
  },
  {
    "id": "chaozhou_h6",
    "tier": "comfort",
    "name": "全季酒店（潮州中心商圈）",
    "area": "湘桥-牌坊街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chaozhou"
  },
  {
    "id": "chaozhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（潮州中心商圈）",
    "area": "湘桥-牌坊街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chaozhou"
  },
  {
    "id": "chaozhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（潮州中心商圈）",
    "area": "湘桥-牌坊街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chaozhou"
  },
  {
    "id": "jieyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（揭阳中心商圈）",
    "area": "榕城-进贤门片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jieyang"
  },
  {
    "id": "jieyang_h6",
    "tier": "comfort",
    "name": "全季酒店（揭阳中心商圈）",
    "area": "榕城-进贤门片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jieyang"
  },
  {
    "id": "jieyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（揭阳中心商圈）",
    "area": "榕城-进贤门片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jieyang"
  },
  {
    "id": "jieyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（揭阳中心商圈）",
    "area": "榕城-进贤门片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "jieyang"
  },
  {
    "id": "yunfu_h5",
    "tier": "economy",
    "name": "汉庭酒店（云浮中心商圈）",
    "area": "云城-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yunfu"
  },
  {
    "id": "yunfu_h6",
    "tier": "comfort",
    "name": "全季酒店（云浮中心商圈）",
    "area": "云城-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yunfu"
  },
  {
    "id": "yunfu_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（云浮中心商圈）",
    "area": "云城-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yunfu"
  },
  {
    "id": "yunfu_h8",
    "tier": "luxury",
    "name": "万豪酒店（云浮中心商圈）",
    "area": "云城-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yunfu"
  },
  {
    "id": "nanning_h5",
    "tier": "economy",
    "name": "汉庭酒店（南宁中心商圈）",
    "area": "朝阳广场-三街两巷片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanning"
  },
  {
    "id": "nanning_h6",
    "tier": "comfort",
    "name": "全季酒店（南宁中心商圈）",
    "area": "朝阳广场-三街两巷片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanning"
  },
  {
    "id": "nanning_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南宁中心商圈）",
    "area": "朝阳广场-三街两巷片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanning"
  },
  {
    "id": "nanning_h8",
    "tier": "luxury",
    "name": "万豪酒店（南宁中心商圈）",
    "area": "朝阳广场-三街两巷片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanning"
  },
  {
    "id": "liuzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（柳州中心商圈）",
    "area": "五星街-柳江片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liuzhou"
  },
  {
    "id": "liuzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（柳州中心商圈）",
    "area": "五星街-柳江片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liuzhou"
  },
  {
    "id": "liuzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（柳州中心商圈）",
    "area": "五星街-柳江片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liuzhou"
  },
  {
    "id": "liuzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（柳州中心商圈）",
    "area": "五星街-柳江片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liuzhou"
  },
  {
    "id": "guilin_h5",
    "tier": "economy",
    "name": "汉庭酒店（桂林中心商圈）",
    "area": "两江四湖-象鼻山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guilin"
  },
  {
    "id": "guilin_h6",
    "tier": "comfort",
    "name": "全季酒店（桂林中心商圈）",
    "area": "两江四湖-象鼻山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guilin"
  },
  {
    "id": "guilin_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（桂林中心商圈）",
    "area": "两江四湖-象鼻山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guilin"
  },
  {
    "id": "guilin_h8",
    "tier": "luxury",
    "name": "万豪酒店（桂林中心商圈）",
    "area": "两江四湖-象鼻山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guilin"
  },
  {
    "id": "wuzhou_h4",
    "tier": "economy",
    "name": "汉庭酒店（梧州中心商圈）",
    "area": "骑楼城-西江片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhou"
  },
  {
    "id": "wuzhou_h5",
    "tier": "comfort",
    "name": "全季酒店（梧州中心商圈）",
    "area": "骑楼城-西江片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhou"
  },
  {
    "id": "wuzhou_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（梧州中心商圈）",
    "area": "骑楼城-西江片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhou"
  },
  {
    "id": "wuzhou_h7",
    "tier": "luxury",
    "name": "万豪酒店（梧州中心商圈）",
    "area": "骑楼城-西江片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhou"
  },
  {
    "id": "wuzhou_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（梧州中心商圈）",
    "area": "骑楼城-西江片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhou"
  },
  {
    "id": "beihai_h5",
    "tier": "economy",
    "name": "汉庭酒店（北海中心商圈）",
    "area": "北海老街-侨港片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "beihai"
  },
  {
    "id": "beihai_h6",
    "tier": "comfort",
    "name": "全季酒店（北海中心商圈）",
    "area": "北海老街-侨港片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "beihai"
  },
  {
    "id": "beihai_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（北海中心商圈）",
    "area": "北海老街-侨港片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "beihai"
  },
  {
    "id": "beihai_h8",
    "tier": "luxury",
    "name": "万豪酒店（北海中心商圈）",
    "area": "北海老街-侨港片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "beihai"
  },
  {
    "id": "fangchenggang_h4",
    "tier": "economy",
    "name": "汉庭酒店（防城港中心商圈）",
    "area": "京岛-东兴片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fangchenggang"
  },
  {
    "id": "fangchenggang_h5",
    "tier": "comfort",
    "name": "全季酒店（防城港中心商圈）",
    "area": "京岛-东兴片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fangchenggang"
  },
  {
    "id": "fangchenggang_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（防城港中心商圈）",
    "area": "京岛-东兴片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fangchenggang"
  },
  {
    "id": "fangchenggang_h7",
    "tier": "luxury",
    "name": "万豪酒店（防城港中心商圈）",
    "area": "京岛-东兴片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fangchenggang"
  },
  {
    "id": "fangchenggang_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（防城港中心商圈）",
    "area": "京岛-东兴片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "fangchenggang"
  },
  {
    "id": "qinzhou_h4",
    "tier": "economy",
    "name": "汉庭酒店（钦州中心商圈）",
    "area": "钦州老街-坭兴陶片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qinzhou"
  },
  {
    "id": "qinzhou_h5",
    "tier": "comfort",
    "name": "全季酒店（钦州中心商圈）",
    "area": "钦州老街-坭兴陶片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qinzhou"
  },
  {
    "id": "qinzhou_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（钦州中心商圈）",
    "area": "钦州老街-坭兴陶片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qinzhou"
  },
  {
    "id": "qinzhou_h7",
    "tier": "luxury",
    "name": "万豪酒店（钦州中心商圈）",
    "area": "钦州老街-坭兴陶片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qinzhou"
  },
  {
    "id": "qinzhou_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（钦州中心商圈）",
    "area": "钦州老街-坭兴陶片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qinzhou"
  },
  {
    "id": "guigang_h4",
    "tier": "economy",
    "name": "汉庭酒店（贵港中心商圈）",
    "area": "东湖-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guigang"
  },
  {
    "id": "guigang_h5",
    "tier": "comfort",
    "name": "全季酒店（贵港中心商圈）",
    "area": "东湖-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guigang"
  },
  {
    "id": "guigang_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（贵港中心商圈）",
    "area": "东湖-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guigang"
  },
  {
    "id": "guigang_h7",
    "tier": "luxury",
    "name": "万豪酒店（贵港中心商圈）",
    "area": "东湖-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guigang"
  },
  {
    "id": "guigang_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（贵港中心商圈）",
    "area": "东湖-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guigang"
  },
  {
    "id": "yulin_gx_h4",
    "tier": "economy",
    "name": "汉庭酒店（玉林中心商圈）",
    "area": "云天文化城-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yulin_gx"
  },
  {
    "id": "yulin_gx_h5",
    "tier": "comfort",
    "name": "全季酒店（玉林中心商圈）",
    "area": "云天文化城-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yulin_gx"
  },
  {
    "id": "yulin_gx_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（玉林中心商圈）",
    "area": "云天文化城-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yulin_gx"
  },
  {
    "id": "yulin_gx_h7",
    "tier": "luxury",
    "name": "万豪酒店（玉林中心商圈）",
    "area": "云天文化城-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yulin_gx"
  },
  {
    "id": "yulin_gx_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（玉林中心商圈）",
    "area": "云天文化城-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yulin_gx"
  },
  {
    "id": "baise_h4",
    "tier": "economy",
    "name": "汉庭酒店（百色中心商圈）",
    "area": "百色起义纪念园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baise"
  },
  {
    "id": "baise_h5",
    "tier": "comfort",
    "name": "全季酒店（百色中心商圈）",
    "area": "百色起义纪念园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baise"
  },
  {
    "id": "baise_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（百色中心商圈）",
    "area": "百色起义纪念园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baise"
  },
  {
    "id": "baise_h7",
    "tier": "luxury",
    "name": "万豪酒店（百色中心商圈）",
    "area": "百色起义纪念园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baise"
  },
  {
    "id": "baise_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（百色中心商圈）",
    "area": "百色起义纪念园片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baise"
  },
  {
    "id": "hezhou_h4",
    "tier": "economy",
    "name": "汉庭酒店（贺州中心商圈）",
    "area": "黄姚古镇-姑婆山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hezhou"
  },
  {
    "id": "hezhou_h5",
    "tier": "comfort",
    "name": "全季酒店（贺州中心商圈）",
    "area": "黄姚古镇-姑婆山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hezhou"
  },
  {
    "id": "hezhou_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（贺州中心商圈）",
    "area": "黄姚古镇-姑婆山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hezhou"
  },
  {
    "id": "hezhou_h7",
    "tier": "luxury",
    "name": "万豪酒店（贺州中心商圈）",
    "area": "黄姚古镇-姑婆山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hezhou"
  },
  {
    "id": "hezhou_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（贺州中心商圈）",
    "area": "黄姚古镇-姑婆山片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hezhou"
  },
  {
    "id": "hechi_h4",
    "tier": "economy",
    "name": "汉庭酒店（河池中心商圈）",
    "area": "宜州-巴马片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hechi"
  },
  {
    "id": "hechi_h5",
    "tier": "comfort",
    "name": "全季酒店（河池中心商圈）",
    "area": "宜州-巴马片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hechi"
  },
  {
    "id": "hechi_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（河池中心商圈）",
    "area": "宜州-巴马片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hechi"
  },
  {
    "id": "hechi_h7",
    "tier": "luxury",
    "name": "万豪酒店（河池中心商圈）",
    "area": "宜州-巴马片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hechi"
  },
  {
    "id": "hechi_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（河池中心商圈）",
    "area": "宜州-巴马片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hechi"
  },
  {
    "id": "laibin_h4",
    "tier": "economy",
    "name": "汉庭酒店（来宾中心商圈）",
    "area": "金秀圣堂山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "laibin"
  },
  {
    "id": "laibin_h5",
    "tier": "comfort",
    "name": "全季酒店（来宾中心商圈）",
    "area": "金秀圣堂山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "laibin"
  },
  {
    "id": "laibin_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（来宾中心商圈）",
    "area": "金秀圣堂山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "laibin"
  },
  {
    "id": "laibin_h7",
    "tier": "luxury",
    "name": "万豪酒店（来宾中心商圈）",
    "area": "金秀圣堂山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "laibin"
  },
  {
    "id": "laibin_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（来宾中心商圈）",
    "area": "金秀圣堂山片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "laibin"
  },
  {
    "id": "chongzuo_h4",
    "tier": "economy",
    "name": "汉庭酒店（崇左中心商圈）",
    "area": "德天瀑布-明仕田园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chongzuo"
  },
  {
    "id": "chongzuo_h5",
    "tier": "comfort",
    "name": "全季酒店（崇左中心商圈）",
    "area": "德天瀑布-明仕田园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chongzuo"
  },
  {
    "id": "chongzuo_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（崇左中心商圈）",
    "area": "德天瀑布-明仕田园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chongzuo"
  },
  {
    "id": "chongzuo_h7",
    "tier": "luxury",
    "name": "万豪酒店（崇左中心商圈）",
    "area": "德天瀑布-明仕田园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chongzuo"
  },
  {
    "id": "chongzuo_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（崇左中心商圈）",
    "area": "德天瀑布-明仕田园片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chongzuo"
  },
  {
    "id": "haikou_h5",
    "tier": "economy",
    "name": "汉庭酒店（海口中心商圈）",
    "area": "骑楼老街-得胜沙片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haikou"
  },
  {
    "id": "haikou_h6",
    "tier": "comfort",
    "name": "全季酒店（海口中心商圈）",
    "area": "骑楼老街-得胜沙片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haikou"
  },
  {
    "id": "haikou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（海口中心商圈）",
    "area": "骑楼老街-得胜沙片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haikou"
  },
  {
    "id": "haikou_h8",
    "tier": "luxury",
    "name": "万豪酒店（海口中心商圈）",
    "area": "骑楼老街-得胜沙片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "haikou"
  },
  {
    "id": "sanya_h5",
    "tier": "economy",
    "name": "汉庭酒店（三亚中心商圈）",
    "area": "三亚湾-大东海片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanya"
  },
  {
    "id": "sanya_h6",
    "tier": "comfort",
    "name": "全季酒店（三亚中心商圈）",
    "area": "三亚湾-大东海片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanya"
  },
  {
    "id": "sanya_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（三亚中心商圈）",
    "area": "三亚湾-大东海片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanya"
  },
  {
    "id": "sanya_h8",
    "tier": "luxury",
    "name": "万豪酒店（三亚中心商圈）",
    "area": "三亚湾-大东海片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sanya"
  },
  {
    "id": "sansha_h2",
    "tier": "economy",
    "name": "汉庭酒店（三沙中心商圈）",
    "area": "永兴岛片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sansha"
  },
  {
    "id": "sansha_h3",
    "tier": "comfort",
    "name": "全季酒店（三沙中心商圈）",
    "area": "永兴岛片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sansha"
  },
  {
    "id": "sansha_h4",
    "tier": "comfort",
    "name": "桔子酒店（三沙中心商圈）",
    "area": "永兴岛片区",
    "price": "约300-460元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sansha"
  },
  {
    "id": "sansha_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（三沙中心商圈）",
    "area": "永兴岛片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sansha"
  },
  {
    "id": "sansha_h6",
    "tier": "upscale",
    "name": "亚朵酒店（三沙中心商圈）",
    "area": "永兴岛片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sansha"
  },
  {
    "id": "sansha_h7",
    "tier": "luxury",
    "name": "万豪酒店（三沙中心商圈）",
    "area": "永兴岛片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sansha"
  },
  {
    "id": "sansha_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（三沙中心商圈）",
    "area": "永兴岛片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "sansha"
  },
  {
    "id": "danzhou_h4",
    "tier": "economy",
    "name": "汉庭酒店（儋州中心商圈）",
    "area": "那大镇-东坡书院片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "danzhou"
  },
  {
    "id": "danzhou_h5",
    "tier": "comfort",
    "name": "全季酒店（儋州中心商圈）",
    "area": "那大镇-东坡书院片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "danzhou"
  },
  {
    "id": "danzhou_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（儋州中心商圈）",
    "area": "那大镇-东坡书院片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "danzhou"
  },
  {
    "id": "danzhou_h7",
    "tier": "luxury",
    "name": "万豪酒店（儋州中心商圈）",
    "area": "那大镇-东坡书院片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "danzhou"
  },
  {
    "id": "danzhou_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（儋州中心商圈）",
    "area": "那大镇-东坡书院片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "danzhou"
  },
  {
    "id": "guiyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（贵阳中心商圈）",
    "area": "喷水池-甲秀楼片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guiyang"
  },
  {
    "id": "guiyang_h6",
    "tier": "comfort",
    "name": "全季酒店（贵阳中心商圈）",
    "area": "喷水池-甲秀楼片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guiyang"
  },
  {
    "id": "guiyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（贵阳中心商圈）",
    "area": "喷水池-甲秀楼片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guiyang"
  },
  {
    "id": "guiyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（贵阳中心商圈）",
    "area": "喷水池-甲秀楼片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guiyang"
  },
  {
    "id": "liupanshui_h4",
    "tier": "economy",
    "name": "汉庭酒店（六盘水中心商圈）",
    "area": "钟山区-明湖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liupanshui"
  },
  {
    "id": "liupanshui_h5",
    "tier": "comfort",
    "name": "全季酒店（六盘水中心商圈）",
    "area": "钟山区-明湖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liupanshui"
  },
  {
    "id": "liupanshui_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（六盘水中心商圈）",
    "area": "钟山区-明湖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liupanshui"
  },
  {
    "id": "liupanshui_h7",
    "tier": "luxury",
    "name": "万豪酒店（六盘水中心商圈）",
    "area": "钟山区-明湖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liupanshui"
  },
  {
    "id": "liupanshui_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（六盘水中心商圈）",
    "area": "钟山区-明湖片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liupanshui"
  },
  {
    "id": "zunyi_h5",
    "tier": "economy",
    "name": "汉庭酒店（遵义中心商圈）",
    "area": "遵义会议会址-老城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zunyi"
  },
  {
    "id": "zunyi_h6",
    "tier": "comfort",
    "name": "全季酒店（遵义中心商圈）",
    "area": "遵义会议会址-老城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zunyi"
  },
  {
    "id": "zunyi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（遵义中心商圈）",
    "area": "遵义会议会址-老城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zunyi"
  },
  {
    "id": "zunyi_h8",
    "tier": "luxury",
    "name": "万豪酒店（遵义中心商圈）",
    "area": "遵义会议会址-老城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zunyi"
  },
  {
    "id": "anshun_h4",
    "tier": "economy",
    "name": "汉庭酒店（安顺中心商圈）",
    "area": "黄果树-龙宫片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anshun"
  },
  {
    "id": "anshun_h5",
    "tier": "comfort",
    "name": "全季酒店（安顺中心商圈）",
    "area": "黄果树-龙宫片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anshun"
  },
  {
    "id": "anshun_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（安顺中心商圈）",
    "area": "黄果树-龙宫片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anshun"
  },
  {
    "id": "anshun_h7",
    "tier": "luxury",
    "name": "万豪酒店（安顺中心商圈）",
    "area": "黄果树-龙宫片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anshun"
  },
  {
    "id": "anshun_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（安顺中心商圈）",
    "area": "黄果树-龙宫片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "anshun"
  },
  {
    "id": "bijie_h4",
    "tier": "economy",
    "name": "汉庭酒店（毕节中心商圈）",
    "area": "七星关区市区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bijie"
  },
  {
    "id": "bijie_h5",
    "tier": "comfort",
    "name": "全季酒店（毕节中心商圈）",
    "area": "七星关区市区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bijie"
  },
  {
    "id": "bijie_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（毕节中心商圈）",
    "area": "七星关区市区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bijie"
  },
  {
    "id": "bijie_h7",
    "tier": "luxury",
    "name": "万豪酒店（毕节中心商圈）",
    "area": "七星关区市区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bijie"
  },
  {
    "id": "bijie_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（毕节中心商圈）",
    "area": "七星关区市区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bijie"
  },
  {
    "id": "tongren_h4",
    "tier": "economy",
    "name": "汉庭酒店（铜仁中心商圈）",
    "area": "梵净山-江口片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongren"
  },
  {
    "id": "tongren_h5",
    "tier": "comfort",
    "name": "全季酒店（铜仁中心商圈）",
    "area": "梵净山-江口片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongren"
  },
  {
    "id": "tongren_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（铜仁中心商圈）",
    "area": "梵净山-江口片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongren"
  },
  {
    "id": "tongren_h7",
    "tier": "luxury",
    "name": "万豪酒店（铜仁中心商圈）",
    "area": "梵净山-江口片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongren"
  },
  {
    "id": "tongren_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（铜仁中心商圈）",
    "area": "梵净山-江口片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongren"
  },
  {
    "id": "qianxinan_h4",
    "tier": "economy",
    "name": "汉庭酒店（黔西南州中心商圈）",
    "area": "兴义市区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qianxinan"
  },
  {
    "id": "qianxinan_h5",
    "tier": "comfort",
    "name": "全季酒店（黔西南州中心商圈）",
    "area": "兴义市区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qianxinan"
  },
  {
    "id": "qianxinan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（黔西南州中心商圈）",
    "area": "兴义市区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qianxinan"
  },
  {
    "id": "qianxinan_h7",
    "tier": "luxury",
    "name": "万豪酒店（黔西南州中心商圈）",
    "area": "兴义市区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qianxinan"
  },
  {
    "id": "qianxinan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（黔西南州中心商圈）",
    "area": "兴义市区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qianxinan"
  },
  {
    "id": "qiandongnan_h4",
    "tier": "economy",
    "name": "汉庭酒店（黔东南州中心商圈）",
    "area": "凯里市区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiandongnan"
  },
  {
    "id": "qiandongnan_h5",
    "tier": "comfort",
    "name": "全季酒店（黔东南州中心商圈）",
    "area": "凯里市区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiandongnan"
  },
  {
    "id": "qiandongnan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（黔东南州中心商圈）",
    "area": "凯里市区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiandongnan"
  },
  {
    "id": "qiandongnan_h7",
    "tier": "luxury",
    "name": "万豪酒店（黔东南州中心商圈）",
    "area": "凯里市区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiandongnan"
  },
  {
    "id": "qiandongnan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（黔东南州中心商圈）",
    "area": "凯里市区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiandongnan"
  },
  {
    "id": "qiannan_h4",
    "tier": "economy",
    "name": "汉庭酒店（黔南州中心商圈）",
    "area": "都匀市区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiannan"
  },
  {
    "id": "qiannan_h5",
    "tier": "comfort",
    "name": "全季酒店（黔南州中心商圈）",
    "area": "都匀市区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiannan"
  },
  {
    "id": "qiannan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（黔南州中心商圈）",
    "area": "都匀市区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiannan"
  },
  {
    "id": "qiannan_h7",
    "tier": "luxury",
    "name": "万豪酒店（黔南州中心商圈）",
    "area": "都匀市区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiannan"
  },
  {
    "id": "qiannan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（黔南州中心商圈）",
    "area": "都匀市区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qiannan"
  },
  {
    "id": "zigong_h5",
    "tier": "economy",
    "name": "汉庭酒店（自贡中心商圈）",
    "area": "自流井-恐龙博物馆片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zigong"
  },
  {
    "id": "zigong_h6",
    "tier": "comfort",
    "name": "全季酒店（自贡中心商圈）",
    "area": "自流井-恐龙博物馆片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zigong"
  },
  {
    "id": "zigong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（自贡中心商圈）",
    "area": "自流井-恐龙博物馆片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zigong"
  },
  {
    "id": "zigong_h8",
    "tier": "luxury",
    "name": "万豪酒店（自贡中心商圈）",
    "area": "自流井-恐龙博物馆片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zigong"
  },
  {
    "id": "panzhihua_h5",
    "tier": "economy",
    "name": "汉庭酒店（攀枝花中心商圈）",
    "area": "东区-炳草岗片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "panzhihua"
  },
  {
    "id": "panzhihua_h6",
    "tier": "comfort",
    "name": "全季酒店（攀枝花中心商圈）",
    "area": "东区-炳草岗片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "panzhihua"
  },
  {
    "id": "panzhihua_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（攀枝花中心商圈）",
    "area": "东区-炳草岗片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "panzhihua"
  },
  {
    "id": "panzhihua_h8",
    "tier": "luxury",
    "name": "万豪酒店（攀枝花中心商圈）",
    "area": "东区-炳草岗片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "panzhihua"
  },
  {
    "id": "luzhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（泸州中心商圈）",
    "area": "江阳区-泸州老窖片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luzhou"
  },
  {
    "id": "luzhou_h6",
    "tier": "comfort",
    "name": "全季酒店（泸州中心商圈）",
    "area": "江阳区-泸州老窖片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luzhou"
  },
  {
    "id": "luzhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（泸州中心商圈）",
    "area": "江阳区-泸州老窖片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luzhou"
  },
  {
    "id": "luzhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（泸州中心商圈）",
    "area": "江阳区-泸州老窖片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "luzhou"
  },
  {
    "id": "deyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（德阳中心商圈）",
    "area": "旌阳-德阳文庙片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "deyang"
  },
  {
    "id": "deyang_h6",
    "tier": "comfort",
    "name": "全季酒店（德阳中心商圈）",
    "area": "旌阳-德阳文庙片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "deyang"
  },
  {
    "id": "deyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（德阳中心商圈）",
    "area": "旌阳-德阳文庙片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "deyang"
  },
  {
    "id": "deyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（德阳中心商圈）",
    "area": "旌阳-德阳文庙片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "deyang"
  },
  {
    "id": "mianyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（绵阳中心商圈）",
    "area": "涪城-越王楼片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "mianyang"
  },
  {
    "id": "mianyang_h6",
    "tier": "comfort",
    "name": "全季酒店（绵阳中心商圈）",
    "area": "涪城-越王楼片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "mianyang"
  },
  {
    "id": "mianyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（绵阳中心商圈）",
    "area": "涪城-越王楼片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "mianyang"
  },
  {
    "id": "mianyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（绵阳中心商圈）",
    "area": "涪城-越王楼片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "mianyang"
  },
  {
    "id": "guangyuan_h5",
    "tier": "economy",
    "name": "汉庭酒店（广元中心商圈）",
    "area": "利州-皇泽寺片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangyuan"
  },
  {
    "id": "guangyuan_h6",
    "tier": "comfort",
    "name": "全季酒店（广元中心商圈）",
    "area": "利州-皇泽寺片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangyuan"
  },
  {
    "id": "guangyuan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（广元中心商圈）",
    "area": "利州-皇泽寺片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangyuan"
  },
  {
    "id": "guangyuan_h8",
    "tier": "luxury",
    "name": "万豪酒店（广元中心商圈）",
    "area": "利州-皇泽寺片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangyuan"
  },
  {
    "id": "suining_h5",
    "tier": "economy",
    "name": "汉庭酒店（遂宁中心商圈）",
    "area": "船山-广德寺片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suining"
  },
  {
    "id": "suining_h6",
    "tier": "comfort",
    "name": "全季酒店（遂宁中心商圈）",
    "area": "船山-广德寺片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suining"
  },
  {
    "id": "suining_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（遂宁中心商圈）",
    "area": "船山-广德寺片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suining"
  },
  {
    "id": "suining_h8",
    "tier": "luxury",
    "name": "万豪酒店（遂宁中心商圈）",
    "area": "船山-广德寺片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "suining"
  },
  {
    "id": "neijiang_h5",
    "tier": "economy",
    "name": "汉庭酒店（内江中心商圈）",
    "area": "市中区-大千园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "neijiang"
  },
  {
    "id": "neijiang_h6",
    "tier": "comfort",
    "name": "全季酒店（内江中心商圈）",
    "area": "市中区-大千园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "neijiang"
  },
  {
    "id": "neijiang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（内江中心商圈）",
    "area": "市中区-大千园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "neijiang"
  },
  {
    "id": "neijiang_h8",
    "tier": "luxury",
    "name": "万豪酒店（内江中心商圈）",
    "area": "市中区-大千园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "neijiang"
  },
  {
    "id": "leshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（乐山中心商圈）",
    "area": "市中区-乐山大佛片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "leshan"
  },
  {
    "id": "leshan_h6",
    "tier": "comfort",
    "name": "全季酒店（乐山中心商圈）",
    "area": "市中区-乐山大佛片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "leshan"
  },
  {
    "id": "leshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（乐山中心商圈）",
    "area": "市中区-乐山大佛片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "leshan"
  },
  {
    "id": "leshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（乐山中心商圈）",
    "area": "市中区-乐山大佛片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "leshan"
  },
  {
    "id": "nanchong_h5",
    "tier": "economy",
    "name": "汉庭酒店（南充中心商圈）",
    "area": "顺庆-西山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanchong"
  },
  {
    "id": "nanchong_h6",
    "tier": "comfort",
    "name": "全季酒店（南充中心商圈）",
    "area": "顺庆-西山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanchong"
  },
  {
    "id": "nanchong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（南充中心商圈）",
    "area": "顺庆-西山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanchong"
  },
  {
    "id": "nanchong_h8",
    "tier": "luxury",
    "name": "万豪酒店（南充中心商圈）",
    "area": "顺庆-西山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nanchong"
  },
  {
    "id": "meishan_h5",
    "tier": "economy",
    "name": "汉庭酒店（眉山中心商圈）",
    "area": "东坡区-三苏祠片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "meishan"
  },
  {
    "id": "meishan_h6",
    "tier": "comfort",
    "name": "全季酒店（眉山中心商圈）",
    "area": "东坡区-三苏祠片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "meishan"
  },
  {
    "id": "meishan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（眉山中心商圈）",
    "area": "东坡区-三苏祠片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "meishan"
  },
  {
    "id": "meishan_h8",
    "tier": "luxury",
    "name": "万豪酒店（眉山中心商圈）",
    "area": "东坡区-三苏祠片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "meishan"
  },
  {
    "id": "yibin_h5",
    "tier": "economy",
    "name": "汉庭酒店（宜宾中心商圈）",
    "area": "翠屏-合江门片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yibin"
  },
  {
    "id": "yibin_h6",
    "tier": "comfort",
    "name": "全季酒店（宜宾中心商圈）",
    "area": "翠屏-合江门片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yibin"
  },
  {
    "id": "yibin_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宜宾中心商圈）",
    "area": "翠屏-合江门片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yibin"
  },
  {
    "id": "yibin_h8",
    "tier": "luxury",
    "name": "万豪酒店（宜宾中心商圈）",
    "area": "翠屏-合江门片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yibin"
  },
  {
    "id": "guangan_h5",
    "tier": "economy",
    "name": "汉庭酒店（广安中心商圈）",
    "area": "广安区-邓小平故里片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangan"
  },
  {
    "id": "guangan_h6",
    "tier": "comfort",
    "name": "全季酒店（广安中心商圈）",
    "area": "广安区-邓小平故里片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangan"
  },
  {
    "id": "guangan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（广安中心商圈）",
    "area": "广安区-邓小平故里片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangan"
  },
  {
    "id": "guangan_h8",
    "tier": "luxury",
    "name": "万豪酒店（广安中心商圈）",
    "area": "广安区-邓小平故里片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guangan"
  },
  {
    "id": "dazhou_h5",
    "tier": "economy",
    "name": "汉庭酒店（达州中心商圈）",
    "area": "通川-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dazhou"
  },
  {
    "id": "dazhou_h6",
    "tier": "comfort",
    "name": "全季酒店（达州中心商圈）",
    "area": "通川-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dazhou"
  },
  {
    "id": "dazhou_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（达州中心商圈）",
    "area": "通川-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dazhou"
  },
  {
    "id": "dazhou_h8",
    "tier": "luxury",
    "name": "万豪酒店（达州中心商圈）",
    "area": "通川-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dazhou"
  },
  {
    "id": "yaan_h5",
    "tier": "economy",
    "name": "汉庭酒店（雅安中心商圈）",
    "area": "雨城-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yaan"
  },
  {
    "id": "yaan_h6",
    "tier": "comfort",
    "name": "全季酒店（雅安中心商圈）",
    "area": "雨城-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yaan"
  },
  {
    "id": "yaan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（雅安中心商圈）",
    "area": "雨城-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yaan"
  },
  {
    "id": "yaan_h8",
    "tier": "luxury",
    "name": "万豪酒店（雅安中心商圈）",
    "area": "雨城-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yaan"
  },
  {
    "id": "bazhong_h5",
    "tier": "economy",
    "name": "汉庭酒店（巴中中心商圈）",
    "area": "巴州-恩阳古镇片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bazhong"
  },
  {
    "id": "bazhong_h6",
    "tier": "comfort",
    "name": "全季酒店（巴中中心商圈）",
    "area": "巴州-恩阳古镇片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bazhong"
  },
  {
    "id": "bazhong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（巴中中心商圈）",
    "area": "巴州-恩阳古镇片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bazhong"
  },
  {
    "id": "bazhong_h8",
    "tier": "luxury",
    "name": "万豪酒店（巴中中心商圈）",
    "area": "巴州-恩阳古镇片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "bazhong"
  },
  {
    "id": "ziyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（资阳中心商圈）",
    "area": "雁江-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ziyang"
  },
  {
    "id": "ziyang_h6",
    "tier": "comfort",
    "name": "全季酒店（资阳中心商圈）",
    "area": "雁江-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ziyang"
  },
  {
    "id": "ziyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（资阳中心商圈）",
    "area": "雁江-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ziyang"
  },
  {
    "id": "ziyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（资阳中心商圈）",
    "area": "雁江-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ziyang"
  },
  {
    "id": "aba_h4",
    "tier": "economy",
    "name": "汉庭酒店（阿坝州中心商圈）",
    "area": "九寨沟-黄龙片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "aba"
  },
  {
    "id": "aba_h5",
    "tier": "comfort",
    "name": "全季酒店（阿坝州中心商圈）",
    "area": "九寨沟-黄龙片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "aba"
  },
  {
    "id": "aba_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阿坝州中心商圈）",
    "area": "九寨沟-黄龙片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "aba"
  },
  {
    "id": "aba_h7",
    "tier": "luxury",
    "name": "万豪酒店（阿坝州中心商圈）",
    "area": "九寨沟-黄龙片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "aba"
  },
  {
    "id": "aba_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（阿坝州中心商圈）",
    "area": "九寨沟-黄龙片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "aba"
  },
  {
    "id": "ganzi_h4",
    "tier": "economy",
    "name": "汉庭酒店（甘孜州中心商圈）",
    "area": "稻城亚丁片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ganzi"
  },
  {
    "id": "ganzi_h5",
    "tier": "comfort",
    "name": "全季酒店（甘孜州中心商圈）",
    "area": "稻城亚丁片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ganzi"
  },
  {
    "id": "ganzi_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（甘孜州中心商圈）",
    "area": "稻城亚丁片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ganzi"
  },
  {
    "id": "ganzi_h7",
    "tier": "luxury",
    "name": "万豪酒店（甘孜州中心商圈）",
    "area": "稻城亚丁片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ganzi"
  },
  {
    "id": "ganzi_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（甘孜州中心商圈）",
    "area": "稻城亚丁片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ganzi"
  },
  {
    "id": "liangshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（凉山州中心商圈）",
    "area": "西昌-邛海泸山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liangshan"
  },
  {
    "id": "liangshan_h6",
    "tier": "comfort",
    "name": "全季酒店（凉山州中心商圈）",
    "area": "西昌-邛海泸山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liangshan"
  },
  {
    "id": "liangshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（凉山州中心商圈）",
    "area": "西昌-邛海泸山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liangshan"
  },
  {
    "id": "liangshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（凉山州中心商圈）",
    "area": "西昌-邛海泸山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "liangshan"
  },
  {
    "id": "kunming_h5",
    "tier": "economy",
    "name": "汉庭酒店（昆明中心商圈）",
    "area": "翠湖-南屏街片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kunming"
  },
  {
    "id": "kunming_h6",
    "tier": "comfort",
    "name": "全季酒店（昆明中心商圈）",
    "area": "翠湖-南屏街片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kunming"
  },
  {
    "id": "kunming_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（昆明中心商圈）",
    "area": "翠湖-南屏街片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kunming"
  },
  {
    "id": "kunming_h8",
    "tier": "luxury",
    "name": "万豪酒店（昆明中心商圈）",
    "area": "翠湖-南屏街片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "kunming"
  },
  {
    "id": "qujing_h5",
    "tier": "economy",
    "name": "汉庭酒店（曲靖中心商圈）",
    "area": "麒麟-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qujing"
  },
  {
    "id": "qujing_h6",
    "tier": "comfort",
    "name": "全季酒店（曲靖中心商圈）",
    "area": "麒麟-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qujing"
  },
  {
    "id": "qujing_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（曲靖中心商圈）",
    "area": "麒麟-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qujing"
  },
  {
    "id": "qujing_h8",
    "tier": "luxury",
    "name": "万豪酒店（曲靖中心商圈）",
    "area": "麒麟-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "qujing"
  },
  {
    "id": "yuxi_h5",
    "tier": "economy",
    "name": "汉庭酒店（玉溪中心商圈）",
    "area": "红塔-聂耳故居片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yuxi"
  },
  {
    "id": "yuxi_h6",
    "tier": "comfort",
    "name": "全季酒店（玉溪中心商圈）",
    "area": "红塔-聂耳故居片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yuxi"
  },
  {
    "id": "yuxi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（玉溪中心商圈）",
    "area": "红塔-聂耳故居片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yuxi"
  },
  {
    "id": "yuxi_h8",
    "tier": "luxury",
    "name": "万豪酒店（玉溪中心商圈）",
    "area": "红塔-聂耳故居片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yuxi"
  },
  {
    "id": "baoshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（保山中心商圈）",
    "area": "隆阳-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoshan"
  },
  {
    "id": "baoshan_h6",
    "tier": "comfort",
    "name": "全季酒店（保山中心商圈）",
    "area": "隆阳-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoshan"
  },
  {
    "id": "baoshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（保山中心商圈）",
    "area": "隆阳-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoshan"
  },
  {
    "id": "baoshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（保山中心商圈）",
    "area": "隆阳-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoshan"
  },
  {
    "id": "zhaotong_h5",
    "tier": "economy",
    "name": "汉庭酒店（昭通中心商圈）",
    "area": "昭阳-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhaotong"
  },
  {
    "id": "zhaotong_h6",
    "tier": "comfort",
    "name": "全季酒店（昭通中心商圈）",
    "area": "昭阳-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhaotong"
  },
  {
    "id": "zhaotong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（昭通中心商圈）",
    "area": "昭阳-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhaotong"
  },
  {
    "id": "zhaotong_h8",
    "tier": "luxury",
    "name": "万豪酒店（昭通中心商圈）",
    "area": "昭阳-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhaotong"
  },
  {
    "id": "lijiang_h5",
    "tier": "economy",
    "name": "汉庭酒店（丽江中心商圈）",
    "area": "大研古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lijiang"
  },
  {
    "id": "lijiang_h6",
    "tier": "comfort",
    "name": "全季酒店（丽江中心商圈）",
    "area": "大研古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lijiang"
  },
  {
    "id": "lijiang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（丽江中心商圈）",
    "area": "大研古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lijiang"
  },
  {
    "id": "lijiang_h8",
    "tier": "luxury",
    "name": "万豪酒店（丽江中心商圈）",
    "area": "大研古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lijiang"
  },
  {
    "id": "puer_h5",
    "tier": "economy",
    "name": "汉庭酒店（普洱中心商圈）",
    "area": "思茅-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puer"
  },
  {
    "id": "puer_h6",
    "tier": "comfort",
    "name": "全季酒店（普洱中心商圈）",
    "area": "思茅-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puer"
  },
  {
    "id": "puer_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（普洱中心商圈）",
    "area": "思茅-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puer"
  },
  {
    "id": "puer_h8",
    "tier": "luxury",
    "name": "万豪酒店（普洱中心商圈）",
    "area": "思茅-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "puer"
  },
  {
    "id": "lincang_h4",
    "tier": "economy",
    "name": "汉庭酒店（临沧中心商圈）",
    "area": "临翔-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lincang"
  },
  {
    "id": "lincang_h5",
    "tier": "comfort",
    "name": "全季酒店（临沧中心商圈）",
    "area": "临翔-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lincang"
  },
  {
    "id": "lincang_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（临沧中心商圈）",
    "area": "临翔-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lincang"
  },
  {
    "id": "lincang_h7",
    "tier": "luxury",
    "name": "万豪酒店（临沧中心商圈）",
    "area": "临翔-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lincang"
  },
  {
    "id": "lincang_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（临沧中心商圈）",
    "area": "临翔-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lincang"
  },
  {
    "id": "chuxiong_h5",
    "tier": "economy",
    "name": "汉庭酒店（楚雄州中心商圈）",
    "area": "楚雄-彝人古镇片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chuxiong"
  },
  {
    "id": "chuxiong_h6",
    "tier": "comfort",
    "name": "全季酒店（楚雄州中心商圈）",
    "area": "楚雄-彝人古镇片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chuxiong"
  },
  {
    "id": "chuxiong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（楚雄州中心商圈）",
    "area": "楚雄-彝人古镇片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chuxiong"
  },
  {
    "id": "chuxiong_h8",
    "tier": "luxury",
    "name": "万豪酒店（楚雄州中心商圈）",
    "area": "楚雄-彝人古镇片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "chuxiong"
  },
  {
    "id": "honghe_h5",
    "tier": "economy",
    "name": "汉庭酒店（红河州中心商圈）",
    "area": "蒙自-建水片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "honghe"
  },
  {
    "id": "honghe_h6",
    "tier": "comfort",
    "name": "全季酒店（红河州中心商圈）",
    "area": "蒙自-建水片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "honghe"
  },
  {
    "id": "honghe_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（红河州中心商圈）",
    "area": "蒙自-建水片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "honghe"
  },
  {
    "id": "honghe_h8",
    "tier": "luxury",
    "name": "万豪酒店（红河州中心商圈）",
    "area": "蒙自-建水片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "honghe"
  },
  {
    "id": "wenshan_h5",
    "tier": "economy",
    "name": "汉庭酒店（文山州中心商圈）",
    "area": "文山-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wenshan"
  },
  {
    "id": "wenshan_h6",
    "tier": "comfort",
    "name": "全季酒店（文山州中心商圈）",
    "area": "文山-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wenshan"
  },
  {
    "id": "wenshan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（文山州中心商圈）",
    "area": "文山-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wenshan"
  },
  {
    "id": "wenshan_h8",
    "tier": "luxury",
    "name": "万豪酒店（文山州中心商圈）",
    "area": "文山-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wenshan"
  },
  {
    "id": "xishuangbanna_h5",
    "tier": "economy",
    "name": "汉庭酒店（西双版纳州中心商圈）",
    "area": "景洪-告庄西双景片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xishuangbanna"
  },
  {
    "id": "xishuangbanna_h6",
    "tier": "comfort",
    "name": "全季酒店（西双版纳州中心商圈）",
    "area": "景洪-告庄西双景片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xishuangbanna"
  },
  {
    "id": "xishuangbanna_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（西双版纳州中心商圈）",
    "area": "景洪-告庄西双景片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xishuangbanna"
  },
  {
    "id": "xishuangbanna_h8",
    "tier": "luxury",
    "name": "万豪酒店（西双版纳州中心商圈）",
    "area": "景洪-告庄西双景片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xishuangbanna"
  },
  {
    "id": "dali_h5",
    "tier": "economy",
    "name": "汉庭酒店（大理州中心商圈）",
    "area": "大理古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dali"
  },
  {
    "id": "dali_h6",
    "tier": "comfort",
    "name": "全季酒店（大理州中心商圈）",
    "area": "大理古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dali"
  },
  {
    "id": "dali_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（大理州中心商圈）",
    "area": "大理古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dali"
  },
  {
    "id": "dali_h8",
    "tier": "luxury",
    "name": "万豪酒店（大理州中心商圈）",
    "area": "大理古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dali"
  },
  {
    "id": "dehong_h4",
    "tier": "economy",
    "name": "汉庭酒店（德宏州中心商圈）",
    "area": "芒市-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dehong"
  },
  {
    "id": "dehong_h5",
    "tier": "comfort",
    "name": "全季酒店（德宏州中心商圈）",
    "area": "芒市-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dehong"
  },
  {
    "id": "dehong_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（德宏州中心商圈）",
    "area": "芒市-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dehong"
  },
  {
    "id": "dehong_h7",
    "tier": "luxury",
    "name": "万豪酒店（德宏州中心商圈）",
    "area": "芒市-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dehong"
  },
  {
    "id": "dehong_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（德宏州中心商圈）",
    "area": "芒市-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "dehong"
  },
  {
    "id": "nujiang_h3",
    "tier": "economy",
    "name": "汉庭酒店（怒江州中心商圈）",
    "area": "丙中洛-怒江大峡谷片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nujiang"
  },
  {
    "id": "nujiang_h4",
    "tier": "comfort",
    "name": "全季酒店（怒江州中心商圈）",
    "area": "丙中洛-怒江大峡谷片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nujiang"
  },
  {
    "id": "nujiang_h5",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（怒江州中心商圈）",
    "area": "丙中洛-怒江大峡谷片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nujiang"
  },
  {
    "id": "nujiang_h6",
    "tier": "upscale",
    "name": "亚朵酒店（怒江州中心商圈）",
    "area": "丙中洛-怒江大峡谷片区",
    "price": "约400-650元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nujiang"
  },
  {
    "id": "nujiang_h7",
    "tier": "luxury",
    "name": "万豪酒店（怒江州中心商圈）",
    "area": "丙中洛-怒江大峡谷片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nujiang"
  },
  {
    "id": "nujiang_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（怒江州中心商圈）",
    "area": "丙中洛-怒江大峡谷片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "nujiang"
  },
  {
    "id": "diqing_h4",
    "tier": "economy",
    "name": "汉庭酒店（迪庆州中心商圈）",
    "area": "香格里拉-普达措片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "diqing"
  },
  {
    "id": "diqing_h5",
    "tier": "comfort",
    "name": "全季酒店（迪庆州中心商圈）",
    "area": "香格里拉-普达措片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "diqing"
  },
  {
    "id": "diqing_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（迪庆州中心商圈）",
    "area": "香格里拉-普达措片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "diqing"
  },
  {
    "id": "diqing_h7",
    "tier": "luxury",
    "name": "万豪酒店（迪庆州中心商圈）",
    "area": "香格里拉-普达措片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "diqing"
  },
  {
    "id": "diqing_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（迪庆州中心商圈）",
    "area": "香格里拉-普达措片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "diqing"
  },
  {
    "id": "lasa_h5",
    "tier": "economy",
    "name": "汉庭酒店（拉萨中心商圈）",
    "area": "八廓街-布达拉宫片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lasa"
  },
  {
    "id": "lasa_h6",
    "tier": "comfort",
    "name": "全季酒店（拉萨中心商圈）",
    "area": "八廓街-布达拉宫片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lasa"
  },
  {
    "id": "lasa_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（拉萨中心商圈）",
    "area": "八廓街-布达拉宫片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lasa"
  },
  {
    "id": "lasa_h8",
    "tier": "luxury",
    "name": "万豪酒店（拉萨中心商圈）",
    "area": "八廓街-布达拉宫片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "lasa"
  },
  {
    "id": "rikaze_h5",
    "tier": "economy",
    "name": "汉庭酒店（日喀则中心商圈）",
    "area": "扎什伦布寺-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "rikaze"
  },
  {
    "id": "rikaze_h6",
    "tier": "comfort",
    "name": "全季酒店（日喀则中心商圈）",
    "area": "扎什伦布寺-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "rikaze"
  },
  {
    "id": "rikaze_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（日喀则中心商圈）",
    "area": "扎什伦布寺-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "rikaze"
  },
  {
    "id": "rikaze_h8",
    "tier": "luxury",
    "name": "万豪酒店（日喀则中心商圈）",
    "area": "扎什伦布寺-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "rikaze"
  },
  {
    "id": "changdu_h4",
    "tier": "economy",
    "name": "汉庭酒店（昌都中心商圈）",
    "area": "昌都镇-强巴林寺片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changdu"
  },
  {
    "id": "changdu_h5",
    "tier": "comfort",
    "name": "全季酒店（昌都中心商圈）",
    "area": "昌都镇-强巴林寺片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changdu"
  },
  {
    "id": "changdu_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（昌都中心商圈）",
    "area": "昌都镇-强巴林寺片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changdu"
  },
  {
    "id": "changdu_h7",
    "tier": "luxury",
    "name": "万豪酒店（昌都中心商圈）",
    "area": "昌都镇-强巴林寺片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changdu"
  },
  {
    "id": "changdu_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（昌都中心商圈）",
    "area": "昌都镇-强巴林寺片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "changdu"
  },
  {
    "id": "linzhi_h5",
    "tier": "economy",
    "name": "汉庭酒店（林芝中心商圈）",
    "area": "巴宜区-八一镇片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linzhi"
  },
  {
    "id": "linzhi_h6",
    "tier": "comfort",
    "name": "全季酒店（林芝中心商圈）",
    "area": "巴宜区-八一镇片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linzhi"
  },
  {
    "id": "linzhi_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（林芝中心商圈）",
    "area": "巴宜区-八一镇片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linzhi"
  },
  {
    "id": "linzhi_h8",
    "tier": "luxury",
    "name": "万豪酒店（林芝中心商圈）",
    "area": "巴宜区-八一镇片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "linzhi"
  },
  {
    "id": "shannan_h4",
    "tier": "economy",
    "name": "汉庭酒店（山南中心商圈）",
    "area": "泽当镇-市区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shannan"
  },
  {
    "id": "shannan_h5",
    "tier": "comfort",
    "name": "全季酒店（山南中心商圈）",
    "area": "泽当镇-市区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shannan"
  },
  {
    "id": "shannan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（山南中心商圈）",
    "area": "泽当镇-市区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shannan"
  },
  {
    "id": "shannan_h7",
    "tier": "luxury",
    "name": "万豪酒店（山南中心商圈）",
    "area": "泽当镇-市区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shannan"
  },
  {
    "id": "shannan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（山南中心商圈）",
    "area": "泽当镇-市区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shannan"
  },
  {
    "id": "naqu_h4",
    "tier": "economy",
    "name": "汉庭酒店（那曲中心商圈）",
    "area": "那曲镇-色尼区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "naqu"
  },
  {
    "id": "naqu_h5",
    "tier": "comfort",
    "name": "全季酒店（那曲中心商圈）",
    "area": "那曲镇-色尼区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "naqu"
  },
  {
    "id": "naqu_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（那曲中心商圈）",
    "area": "那曲镇-色尼区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "naqu"
  },
  {
    "id": "naqu_h7",
    "tier": "luxury",
    "name": "万豪酒店（那曲中心商圈）",
    "area": "那曲镇-色尼区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "naqu"
  },
  {
    "id": "naqu_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（那曲中心商圈）",
    "area": "那曲镇-色尼区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "naqu"
  },
  {
    "id": "ali_h4",
    "tier": "economy",
    "name": "汉庭酒店（阿里地区中心商圈）",
    "area": "狮泉河镇-噶尔县片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ali"
  },
  {
    "id": "ali_h5",
    "tier": "comfort",
    "name": "全季酒店（阿里地区中心商圈）",
    "area": "狮泉河镇-噶尔县片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ali"
  },
  {
    "id": "ali_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（阿里地区中心商圈）",
    "area": "狮泉河镇-噶尔县片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ali"
  },
  {
    "id": "ali_h7",
    "tier": "luxury",
    "name": "万豪酒店（阿里地区中心商圈）",
    "area": "狮泉河镇-噶尔县片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ali"
  },
  {
    "id": "ali_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（阿里地区中心商圈）",
    "area": "狮泉河镇-噶尔县片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ali"
  },
  {
    "id": "tongchuan_h4",
    "tier": "economy",
    "name": "汉庭酒店（铜川中心商圈）",
    "area": "耀州-药王山片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongchuan"
  },
  {
    "id": "tongchuan_h5",
    "tier": "comfort",
    "name": "全季酒店（铜川中心商圈）",
    "area": "耀州-药王山片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongchuan"
  },
  {
    "id": "tongchuan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（铜川中心商圈）",
    "area": "耀州-药王山片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongchuan"
  },
  {
    "id": "tongchuan_h7",
    "tier": "luxury",
    "name": "万豪酒店（铜川中心商圈）",
    "area": "耀州-药王山片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongchuan"
  },
  {
    "id": "tongchuan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（铜川中心商圈）",
    "area": "耀州-药王山片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tongchuan"
  },
  {
    "id": "baoji_h5",
    "tier": "economy",
    "name": "汉庭酒店（宝鸡中心商圈）",
    "area": "渭滨-金台城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoji"
  },
  {
    "id": "baoji_h6",
    "tier": "comfort",
    "name": "全季酒店（宝鸡中心商圈）",
    "area": "渭滨-金台城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoji"
  },
  {
    "id": "baoji_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（宝鸡中心商圈）",
    "area": "渭滨-金台城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoji"
  },
  {
    "id": "baoji_h8",
    "tier": "luxury",
    "name": "万豪酒店（宝鸡中心商圈）",
    "area": "渭滨-金台城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "baoji"
  },
  {
    "id": "xianyang_h5",
    "tier": "economy",
    "name": "汉庭酒店（咸阳中心商圈）",
    "area": "秦都-渭城城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xianyang"
  },
  {
    "id": "xianyang_h6",
    "tier": "comfort",
    "name": "全季酒店（咸阳中心商圈）",
    "area": "秦都-渭城城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xianyang"
  },
  {
    "id": "xianyang_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（咸阳中心商圈）",
    "area": "秦都-渭城城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xianyang"
  },
  {
    "id": "xianyang_h8",
    "tier": "luxury",
    "name": "万豪酒店（咸阳中心商圈）",
    "area": "秦都-渭城城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "xianyang"
  },
  {
    "id": "weinan_h5",
    "tier": "economy",
    "name": "汉庭酒店（渭南中心商圈）",
    "area": "临渭城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weinan"
  },
  {
    "id": "weinan_h6",
    "tier": "comfort",
    "name": "全季酒店（渭南中心商圈）",
    "area": "临渭城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weinan"
  },
  {
    "id": "weinan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（渭南中心商圈）",
    "area": "临渭城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weinan"
  },
  {
    "id": "weinan_h8",
    "tier": "luxury",
    "name": "万豪酒店（渭南中心商圈）",
    "area": "临渭城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "weinan"
  },
  {
    "id": "yanan_h5",
    "tier": "economy",
    "name": "汉庭酒店（延安中心商圈）",
    "area": "宝塔-枣园片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yanan"
  },
  {
    "id": "yanan_h6",
    "tier": "comfort",
    "name": "全季酒店（延安中心商圈）",
    "area": "宝塔-枣园片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yanan"
  },
  {
    "id": "yanan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（延安中心商圈）",
    "area": "宝塔-枣园片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yanan"
  },
  {
    "id": "yanan_h8",
    "tier": "luxury",
    "name": "万豪酒店（延安中心商圈）",
    "area": "宝塔-枣园片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yanan"
  },
  {
    "id": "hanzhong_h5",
    "tier": "economy",
    "name": "汉庭酒店（汉中中心商圈）",
    "area": "汉台城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hanzhong"
  },
  {
    "id": "hanzhong_h6",
    "tier": "comfort",
    "name": "全季酒店（汉中中心商圈）",
    "area": "汉台城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hanzhong"
  },
  {
    "id": "hanzhong_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（汉中中心商圈）",
    "area": "汉台城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hanzhong"
  },
  {
    "id": "hanzhong_h8",
    "tier": "luxury",
    "name": "万豪酒店（汉中中心商圈）",
    "area": "汉台城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "hanzhong"
  },
  {
    "id": "yulin_sn_h5",
    "tier": "economy",
    "name": "汉庭酒店（榆林中心商圈）",
    "area": "榆阳古城片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yulin_sn"
  },
  {
    "id": "yulin_sn_h6",
    "tier": "comfort",
    "name": "全季酒店（榆林中心商圈）",
    "area": "榆阳古城片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yulin_sn"
  },
  {
    "id": "yulin_sn_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（榆林中心商圈）",
    "area": "榆阳古城片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yulin_sn"
  },
  {
    "id": "yulin_sn_h8",
    "tier": "luxury",
    "name": "万豪酒店（榆林中心商圈）",
    "area": "榆阳古城片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yulin_sn"
  },
  {
    "id": "ankang_h4",
    "tier": "economy",
    "name": "汉庭酒店（安康中心商圈）",
    "area": "汉滨城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ankang"
  },
  {
    "id": "ankang_h5",
    "tier": "comfort",
    "name": "全季酒店（安康中心商圈）",
    "area": "汉滨城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ankang"
  },
  {
    "id": "ankang_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（安康中心商圈）",
    "area": "汉滨城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ankang"
  },
  {
    "id": "ankang_h7",
    "tier": "luxury",
    "name": "万豪酒店（安康中心商圈）",
    "area": "汉滨城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ankang"
  },
  {
    "id": "ankang_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（安康中心商圈）",
    "area": "汉滨城区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "ankang"
  },
  {
    "id": "shangluo_h4",
    "tier": "economy",
    "name": "汉庭酒店（商洛中心商圈）",
    "area": "商州城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangluo"
  },
  {
    "id": "shangluo_h5",
    "tier": "comfort",
    "name": "全季酒店（商洛中心商圈）",
    "area": "商州城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangluo"
  },
  {
    "id": "shangluo_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（商洛中心商圈）",
    "area": "商州城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangluo"
  },
  {
    "id": "shangluo_h7",
    "tier": "luxury",
    "name": "万豪酒店（商洛中心商圈）",
    "area": "商州城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangluo"
  },
  {
    "id": "shangluo_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（商洛中心商圈）",
    "area": "商州城区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shangluo"
  },
  {
    "id": "yinchuan_h5",
    "tier": "economy",
    "name": "汉庭酒店（银川中心商圈）",
    "area": "兴庆-金凤城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yinchuan"
  },
  {
    "id": "yinchuan_h6",
    "tier": "comfort",
    "name": "全季酒店（银川中心商圈）",
    "area": "兴庆-金凤城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yinchuan"
  },
  {
    "id": "yinchuan_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（银川中心商圈）",
    "area": "兴庆-金凤城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yinchuan"
  },
  {
    "id": "yinchuan_h8",
    "tier": "luxury",
    "name": "万豪酒店（银川中心商圈）",
    "area": "兴庆-金凤城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "yinchuan"
  },
  {
    "id": "shizuishan_h4",
    "tier": "economy",
    "name": "汉庭酒店（石嘴山中心商圈）",
    "area": "大武口城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shizuishan"
  },
  {
    "id": "shizuishan_h5",
    "tier": "comfort",
    "name": "全季酒店（石嘴山中心商圈）",
    "area": "大武口城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shizuishan"
  },
  {
    "id": "shizuishan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（石嘴山中心商圈）",
    "area": "大武口城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shizuishan"
  },
  {
    "id": "shizuishan_h7",
    "tier": "luxury",
    "name": "万豪酒店（石嘴山中心商圈）",
    "area": "大武口城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shizuishan"
  },
  {
    "id": "shizuishan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（石嘴山中心商圈）",
    "area": "大武口城区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "shizuishan"
  },
  {
    "id": "wuzhong_h4",
    "tier": "economy",
    "name": "汉庭酒店（吴忠中心商圈）",
    "area": "利通城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhong"
  },
  {
    "id": "wuzhong_h5",
    "tier": "comfort",
    "name": "全季酒店（吴忠中心商圈）",
    "area": "利通城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhong"
  },
  {
    "id": "wuzhong_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（吴忠中心商圈）",
    "area": "利通城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhong"
  },
  {
    "id": "wuzhong_h7",
    "tier": "luxury",
    "name": "万豪酒店（吴忠中心商圈）",
    "area": "利通城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhong"
  },
  {
    "id": "wuzhong_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（吴忠中心商圈）",
    "area": "利通城区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "wuzhong"
  },
  {
    "id": "guyuan_h4",
    "tier": "economy",
    "name": "汉庭酒店（固原中心商圈）",
    "area": "原州城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guyuan"
  },
  {
    "id": "guyuan_h5",
    "tier": "comfort",
    "name": "全季酒店（固原中心商圈）",
    "area": "原州城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guyuan"
  },
  {
    "id": "guyuan_h6",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（固原中心商圈）",
    "area": "原州城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guyuan"
  },
  {
    "id": "guyuan_h7",
    "tier": "luxury",
    "name": "万豪酒店（固原中心商圈）",
    "area": "原州城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guyuan"
  },
  {
    "id": "guyuan_h8",
    "tier": "luxury",
    "name": "希尔顿酒店（固原中心商圈）",
    "area": "原州城区片区",
    "price": "约700-1400元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "guyuan"
  },
  {
    "id": "zhongwei_h5",
    "tier": "economy",
    "name": "汉庭酒店（中卫中心商圈）",
    "area": "沙坡头城区片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhongwei"
  },
  {
    "id": "zhongwei_h6",
    "tier": "comfort",
    "name": "全季酒店（中卫中心商圈）",
    "area": "沙坡头城区片区",
    "price": "约260-420元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhongwei"
  },
  {
    "id": "zhongwei_h7",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（中卫中心商圈）",
    "area": "沙坡头城区片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhongwei"
  },
  {
    "id": "zhongwei_h8",
    "tier": "luxury",
    "name": "万豪酒店（中卫中心商圈）",
    "area": "沙坡头城区片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "zhongwei"
  },
  {
    "id": "tianjin_h1",
    "tier": "economy",
    "name": "汉庭酒店（天津中心商圈）",
    "area": "五大道-小白楼片区",
    "price": "约140-240元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tianjin"
  },
  {
    "id": "tianjin_h2",
    "tier": "upscale",
    "name": "希尔顿欢朋酒店（天津中心商圈）",
    "area": "五大道-小白楼片区",
    "price": "约420-680元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tianjin"
  },
  {
    "id": "tianjin_h3",
    "tier": "luxury",
    "name": "万豪酒店（天津中心商圈）",
    "area": "五大道-小白楼片区",
    "price": "约750-1500元/晚",
    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
    "tags": [
      "连锁品牌参考",
      "参考价"
    ],
    "cityId": "tianjin"
  }
];
})();
