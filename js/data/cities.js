/* 城市元信息与片区定义（含港澳台，共 344 城）。 */
(function () {
  window.DATA = window.DATA || {};
  window.DATA.cities = [
  {
    "id": "beijing",
    "name": "北京",
    "province": "北京",
    "aliases": [
      "北京",
      "帝都",
      "bj",
      "beijing"
    ],
    "tagline": "千年古都的京味儿烟火，胡同深处藏着最地道的吃食",
    "heroImageKey": "city_beijing",
    "bestSeason": "4-5月、9-10月",
    "hub": "北京首都国际机场 / 大兴国际机场 / 北京南站·北京西站",
    "areas": [
      {
        "id": "dongcheng",
        "name": "故宫-王府井-前门片区",
        "hint": "地铁1/2号线前门站、5号线磁器口站，景点集中适合步行"
      },
      {
        "id": "xicheng",
        "name": "什刹海-牛街-西单片区",
        "hint": "地铁4号线菜市口站、2号线长椿街站，胡同美食步行可达"
      },
      {
        "id": "haidian",
        "name": "颐和园-圆明园片区",
        "hint": "地铁4号线北宫门站，距市中心约40分钟"
      },
      {
        "id": "chaoyang",
        "name": "三里屯-798-CBD片区",
        "hint": "地铁10/14号线，艺术区与商圈适合下午晚间"
      },
      {
        "id": "tongzhou",
        "name": "通州·大运河片区",
        "hint": "地铁6号线北运河东站，北京艺术中心距市中心约50分钟"
      },
      {
        "id": "shijingshan",
        "name": "石景山·模式口片区",
        "hint": "地铁11号线模式口站，京西历史街区适合半日"
      }
    ]
  },
  {
    "id": "shanghai",
    "name": "上海",
    "province": "上海",
    "aliases": [
      "上海",
      "魔都",
      "sh",
      "shanghai"
    ],
    "tagline": "梧桐区的小马路与外滩夜色，本帮浓油赤酱配精品咖啡",
    "heroImageKey": "city_shanghai",
    "bestSeason": "3-5月、9-11月",
    "hub": "上海虹桥国际机场 / 浦东国际机场 / 上海虹桥站",
    "areas": [
      {
        "id": "huangpu",
        "name": "外滩-豫园-南京路片区",
        "hint": "地铁2/10号线南京东路站、10号线豫园站，步行串联"
      },
      {
        "id": "xuhui",
        "name": "武康路-衡复风貌区",
        "hint": "地铁10/11号线交通大学站，小马路适合漫步"
      },
      {
        "id": "jingan",
        "name": "静安寺-张园-南京西路",
        "hint": "地铁2/12/13号线南京西路站，商圈与咖啡聚集"
      },
      {
        "id": "pudong",
        "name": "陆家嘴-迪士尼片区",
        "hint": "地铁2号线陆家嘴站、11号线迪士尼站，迪士尼需单独一整天"
      }
    ]
  },
  {
    "id": "chengdu",
    "name": "成都",
    "province": "四川",
    "aliases": [
      "成都",
      "蓉城",
      "cd",
      "chengdu"
    ],
    "tagline": "雪山下的公园城市，烟火里的美食之都，慢生活从一杯盖碗茶开始",
    "heroImageKey": "city_chengdu",
    "bestSeason": "3-6月、9-11月",
    "hub": "成都天府国际机场 / 双流国际机场 / 成都东站",
    "areas": [
      {
        "id": "center",
        "name": "春熙路-太古里-骡马市片区",
        "hint": "地铁2/3号线春熙路站，商圈美食步行可达"
      },
      {
        "id": "kuanzhai",
        "name": "宽窄巷子-人民公园片区",
        "hint": "地铁2号线人民公园站、4号线宽窄巷子站"
      },
      {
        "id": "north",
        "name": "熊猫基地-天府艺术公园片区",
        "hint": "地铁3号线熊猫大道站转景区摆渡车，建议一早前往；天府美术馆在金牛区"
      },
      {
        "id": "south",
        "name": "武侯祠-锦里片区",
        "hint": "地铁3号线高升桥站，夜景与小吃集中"
      },
      {
        "id": "west",
        "name": "都江堰-青城山片区",
        "hint": "城际高铁离堆公园站，需单独一整天"
      },
      {
        "id": "tianfu",
        "name": "天府新区·麓湖片区",
        "hint": "地铁1号线南段转打车，距市中心约40分钟"
      }
    ]
  },
  {
    "id": "chongqing",
    "name": "重庆",
    "province": "重庆",
    "aliases": [
      "重庆",
      "山城",
      "cq",
      "chongqing"
    ],
    "tagline": "8D魔幻山城，火锅江湖与两江夜景，导航都会迷路的地方",
    "heroImageKey": "city_chongqing",
    "bestSeason": "3-5月、9-11月",
    "hub": "重庆江北国际机场 / 重庆北站·重庆西站",
    "areas": [
      {
        "id": "yuzhong",
        "name": "解放碑-洪崖洞-长江索道片区",
        "hint": "地铁1/2号线较场口站、6号线小什字站，步行+扶梯"
      },
      {
        "id": "shapingba",
        "name": "磁器口-李子坝-黄桷坪片区",
        "hint": "地铁1号线磁器口站、2号线李子坝站"
      },
      {
        "id": "nanan",
        "name": "南滨路-龙门浩片区",
        "hint": "地铁6号线上新街站，南山夜景需打车"
      },
      {
        "id": "jiangbei",
        "name": "观音桥-大剧院片区",
        "hint": "地铁3/9号线观音桥站，商圈与江景"
      }
    ]
  },
  {
    "id": "xian",
    "name": "西安",
    "province": "陕西",
    "aliases": [
      "西安",
      "长安",
      "xa",
      "xian"
    ],
    "tagline": "十三朝古都，碳水之都，一夜梦回大唐",
    "heroImageKey": "city_xian",
    "bestSeason": "3-5月、9-11月",
    "hub": "西安咸阳国际机场 / 西安北站",
    "areas": [
      {
        "id": "center",
        "name": "城墙-钟鼓楼-回民街片区",
        "hint": "地铁2号线钟楼站，城墙内步行串联"
      },
      {
        "id": "south",
        "name": "大雁塔-大唐不夜城-曲江片区",
        "hint": "地铁3/4号线大雁塔站，夜景最佳"
      },
      {
        "id": "east",
        "name": "兵马俑-临潼片区",
        "hint": "地铁9号线华清池站转公交，距市区约1小时，需半天以上"
      }
    ]
  },
  {
    "id": "hangzhou",
    "name": "杭州",
    "province": "浙江",
    "aliases": [
      "杭州",
      "临安",
      "hz",
      "hangzhou"
    ],
    "tagline": "西湖烟雨与龙井茶香，江南味道的精致表达",
    "heroImageKey": "city_hangzhou",
    "bestSeason": "3-5月、9-11月",
    "hub": "杭州萧山国际机场 / 杭州东站",
    "areas": [
      {
        "id": "westlake",
        "name": "西湖环湖片区",
        "hint": "地铁1号线龙翔桥站，环湖步行或骑行"
      },
      {
        "id": "lingyin",
        "name": "灵隐-龙井片区",
        "hint": "地铁3号线黄龙洞站转公交，山林清幽"
      },
      {
        "id": "hefang",
        "name": "河坊街-南宋御街片区",
        "hint": "地铁1号线定安路站，老街小吃集中"
      },
      {
        "id": "xixi",
        "name": "西溪湿地片区",
        "hint": "地铁3号线西溪湿地南站，需半天"
      },
      {
        "id": "liangzhu",
        "name": "良渚古城片区",
        "hint": "地铁2号线良渚站转公交，世界遗产需半天"
      }
    ]
  },
  {
    "id": "nanjing",
    "name": "南京",
    "province": "江苏",
    "aliases": [
      "南京",
      "金陵",
      "nj",
      "nanjing"
    ],
    "tagline": "六朝古都的梧桐大道，秦淮夜色与鸭都风味",
    "heroImageKey": "city_nanjing",
    "bestSeason": "3-5月、9-11月",
    "hub": "南京禄口国际机场 / 南京南站",
    "areas": [
      {
        "id": "zhongshan",
        "name": "中山陵-明孝陵-南博片区",
        "hint": "地铁2号线苜蓿园站、明故宫站，景区集中"
      },
      {
        "id": "fuzimiao",
        "name": "夫子庙-秦淮河片区",
        "hint": "地铁1号线三山街站、3号线夫子庙站，夜景最佳"
      },
      {
        "id": "xinjiekou",
        "name": "新街口-总统府片区",
        "hint": "地铁1/2号线新街口站、2/3号线大行宫站"
      },
      {
        "id": "xuanwu",
        "name": "玄武湖-鸡鸣寺片区",
        "hint": "地铁1号线玄武门站、3/4号线鸡鸣寺站"
      }
    ]
  },
  {
    "id": "changsha",
    "name": "长沙",
    "province": "湖南",
    "aliases": [
      "长沙",
      "星城",
      "cs",
      "changsha"
    ],
    "tagline": "网红星城的不夜烟火，一杯茶颜悦色配一份小炒黄牛肉",
    "heroImageKey": "city_changsha",
    "bestSeason": "3-5月、9-11月",
    "hub": "长沙黄花国际机场 / 长沙南站",
    "areas": [
      {
        "id": "wuyi",
        "name": "五一广场-太平老街片区",
        "hint": "地铁1/2号线五一广场站，美食茶饮步行密集"
      },
      {
        "id": "yuelu",
        "name": "岳麓山-大学城片区",
        "hint": "地铁4号线湖南大学站，登山需半天"
      },
      {
        "id": "juzizhou",
        "name": "橘子洲景区",
        "hint": "地铁2号线橘子洲站，景区小火车代步"
      },
      {
        "id": "kaifu",
        "name": "湖南博物院片区",
        "hint": "地铁1号线培元桥站转公交，马王堆需预约"
      }
    ]
  },
  {
    "id": "guangzhou",
    "name": "广州",
    "province": "广东",
    "aliases": [
      "广州",
      "羊城",
      "gz",
      "guangzhou"
    ],
    "tagline": "食在广州，一盅两件的老广早茶与珠江夜色",
    "heroImageKey": "city_guangzhou",
    "bestSeason": "10-12月、3-4月",
    "hub": "广州白云国际机场 / 广州南站",
    "areas": [
      {
        "id": "liwan",
        "name": "上下九-沙面-永庆坊片区",
        "hint": "地铁1号线长寿路站、6号线黄沙站，西关美食步行"
      },
      {
        "id": "yuexiu",
        "name": "北京路-越秀公园-陈家祠片区",
        "hint": "地铁1/2号线公园前站、1号线陈家祠站"
      },
      {
        "id": "tianhe",
        "name": "珠江新城-广州塔片区",
        "hint": "地铁3号线珠江新城站、APM线，夜景最佳"
      },
      {
        "id": "panyu",
        "name": "长隆度假区",
        "hint": "地铁3/7号线汉溪长隆站，需单独一整天"
      }
    ]
  },
  {
    "id": "suzhou",
    "name": "苏州",
    "province": "江苏",
    "aliases": [
      "苏州",
      "姑苏",
      "sz",
      "suzhou"
    ],
    "tagline": "园林之城的水墨江南，一碗三虾面尽显时令讲究",
    "heroImageKey": "city_suzhou",
    "bestSeason": "3-5月、9-11月",
    "hub": "苏州无民航机场，可飞无锡硕放/上海虹桥转高铁 / 苏州站·苏州北站",
    "areas": [
      {
        "id": "gusu",
        "name": "拙政园-苏博-平江路片区",
        "hint": "地铁4号线北寺塔站，古城步行串联"
      },
      {
        "id": "guanqian",
        "name": "观前街-学士街片区",
        "hint": "地铁1/4号线乐桥站，老字号美食集中"
      },
      {
        "id": "jinji",
        "name": "金鸡湖-东方之门片区",
        "hint": "地铁1/3号线东方之门站，现代湖景夜景"
      },
      {
        "id": "zhouzhuang",
        "name": "周庄古镇片区",
        "hint": "苏州站转旅游专线，水乡古镇需单独一整天"
      },
      {
        "id": "gaoxin",
        "name": "高新区·苏博西馆片区",
        "hint": "地铁1号线狮子山站转打车约10分钟，距古城约30分钟"
      }
    ]
  },
  {
    "id": "shijiazhuang",
    "name": "石家庄",
    "province": "河北",
    "aliases": [
      "石家庄",
      "石门",
      "sjz"
    ],
    "tagline": "太行门户，正定古韵，摇滚之城",
    "heroImageKey": "city_shijiazhuang",
    "bestSeason": "4-5月、9-10月",
    "hub": "石家庄正定国际机场 / 石家庄站",
    "areas": [
      {
        "id": "center",
        "name": "中山路-北国商城片区",
        "hint": "地铁1/2号线北国商城站，商圈集中，餐饮购物便利"
      },
      {
        "id": "oldtown",
        "name": "正定古城片区",
        "hint": "市区打车约30分钟或公交直达，古城内步行游览"
      }
    ]
  },
  {
    "id": "tangshan",
    "name": "唐山",
    "province": "河北",
    "aliases": [
      "唐山",
      "凤凰城",
      "ts"
    ],
    "tagline": "近代工业摇篮，清东陵与渤海湾之间",
    "heroImageKey": "city_tangshan",
    "bestSeason": "5-6月、9-10月",
    "hub": "唐山三女河机场 / 唐山站",
    "areas": [
      {
        "id": "center",
        "name": "新华道-万达片区",
        "hint": "市中心商圈，餐饮购物集中，打车便利"
      },
      {
        "id": "scenic",
        "name": "南湖-开滦片区",
        "hint": "南湖景区与开滦国家矿山公园相邻，适合半日游"
      }
    ]
  },
  {
    "id": "qinhuangdao",
    "name": "秦皇岛",
    "province": "河北",
    "aliases": [
      "秦皇岛",
      "港城",
      "qhd"
    ],
    "tagline": "长城入海处，北戴河避暑胜地",
    "heroImageKey": "city_qinhuangdao",
    "bestSeason": "6-9月",
    "hub": "秦皇岛北戴河机场 / 秦皇岛站、北戴河站",
    "areas": [
      {
        "id": "center",
        "name": "海港区-太阳城片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "北戴河-山海关片区",
        "hint": "海滨与长城景区分散，建议打车或公交串联"
      }
    ]
  },
  {
    "id": "handan",
    "name": "邯郸",
    "province": "河北",
    "aliases": [
      "邯郸",
      "成语之都",
      "hd"
    ],
    "tagline": "三千年未改名的成语典故之都",
    "heroImageKey": "city_handan",
    "bestSeason": "4-5月、9-10月",
    "hub": "邯郸机场 / 邯郸站、邯郸东站",
    "areas": [
      {
        "id": "center",
        "name": "丛台-新世纪片区",
        "hint": "市中心商圈，丛台公园步行可达"
      },
      {
        "id": "scenic",
        "name": "永年广府古城片区",
        "hint": "市区打车约40分钟，古城与湿地相连"
      }
    ]
  },
  {
    "id": "xingtai",
    "name": "邢台",
    "province": "河北",
    "aliases": [
      "邢台",
      "邢襄",
      "xt"
    ],
    "tagline": "五朝古都，太行泉城",
    "heroImageKey": "city_xingtai",
    "bestSeason": "4-5月、9-10月",
    "hub": "邢台褡裢机场 / 邢台站、邢台东站",
    "areas": [
      {
        "id": "center",
        "name": "中兴大街-天一城片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "太行山-大峡谷片区",
        "hint": "西部山区景区距市区约1小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "baoding",
    "name": "保定",
    "province": "河北",
    "aliases": [
      "保定",
      "保府",
      "bd"
    ],
    "tagline": "直隶首府，驴肉火烧与白石山之城",
    "heroImageKey": "city_baoding",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近石家庄正定国际机场 / 保定站、保定东站",
    "areas": [
      {
        "id": "center",
        "name": "裕华路-直隶总督署片区",
        "hint": "市中心商圈，总督署与古莲花池步行可达"
      },
      {
        "id": "scenic",
        "name": "涞源白石山片区",
        "hint": "白石山距市区约2小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "zhangjiakou",
    "name": "张家口",
    "province": "河北",
    "aliases": [
      "张家口",
      "张垣",
      "zjk"
    ],
    "tagline": "冬奥雪都，草原天路与大境门",
    "heroImageKey": "city_zhangjiakou",
    "bestSeason": "6-9月、12-2月（滑雪）",
    "hub": "张家口宁远机场 / 张家口站",
    "areas": [
      {
        "id": "center",
        "name": "桥西-大境门片区",
        "hint": "市中心商圈，大境门景区步行可达"
      },
      {
        "id": "scenic",
        "name": "崇礼-草原天路片区",
        "hint": "崇礼滑雪场与草原天路距市区约1小时车程，建议自驾"
      }
    ]
  },
  {
    "id": "chengde",
    "name": "承德",
    "province": "河北",
    "aliases": [
      "承德",
      "热河",
      "cd"
    ],
    "tagline": "避暑山庄，清代皇家夏都",
    "heroImageKey": "city_chengde",
    "bestSeason": "6-9月",
    "hub": "承德普宁机场 / 承德站、承德南站",
    "areas": [
      {
        "id": "center",
        "name": "南营子大街-避暑山庄片区",
        "hint": "市中心商圈，避暑山庄步行可达"
      },
      {
        "id": "scenic",
        "name": "外八庙-磬锤峰片区",
        "hint": "外八庙环绕山庄，建议打车或公交串联"
      }
    ]
  },
  {
    "id": "cangzhou",
    "name": "沧州",
    "province": "河北",
    "aliases": [
      "沧州",
      "狮城",
      "cz"
    ],
    "tagline": "武术之乡，铁狮子与运河之城",
    "heroImageKey": "city_cangzhou",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近天津滨海国际机场 / 沧州站、沧州西站",
    "areas": [
      {
        "id": "center",
        "name": "新华路-运河片区",
        "hint": "市中心商圈，南川老街与运河步行可达"
      },
      {
        "id": "scenic",
        "name": "铁狮子-吴桥杂技片区",
        "hint": "铁狮子在旧州镇，吴桥杂技大世界距市区约1小时车程"
      }
    ]
  },
  {
    "id": "langfang",
    "name": "廊坊",
    "province": "河北",
    "aliases": [
      "廊坊",
      "京津走廊",
      "lf"
    ],
    "tagline": "京津走廊上的戏剧幻城",
    "heroImageKey": "city_langfang",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近北京大兴国际机场 / 廊坊站",
    "areas": [
      {
        "id": "center",
        "name": "广阳道-万达片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "只有红楼梦·戏剧幻城片区",
        "hint": "位于市区，打车或公交可达"
      }
    ]
  },
  {
    "id": "hengshui",
    "name": "衡水",
    "province": "河北",
    "aliases": [
      "衡水",
      "湖城",
      "hs"
    ],
    "tagline": "衡水湖畔，老白干与内画之乡",
    "heroImageKey": "city_hengshui",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近石家庄正定国际机场 / 衡水站、衡水北站",
    "areas": [
      {
        "id": "center",
        "name": "人民路-百货大楼片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "衡水湖片区",
        "hint": "衡水湖距市区约20分钟车程，湿地观鸟佳处"
      }
    ]
  },
  {
    "id": "taiyuan",
    "name": "太原",
    "province": "山西",
    "aliases": [
      "太原",
      "并州",
      "ty"
    ],
    "tagline": "晋阳古都，面食之都，汾河穿城",
    "heroImageKey": "city_taiyuan",
    "bestSeason": "4-5月、9-10月",
    "hub": "太原武宿国际机场 / 太原站、太原南站",
    "areas": [
      {
        "id": "center",
        "name": "柳巷-迎泽大街片区",
        "hint": "市中心商圈，餐饮购物集中，地铁可达"
      },
      {
        "id": "scenic",
        "name": "晋祠-天龙山片区",
        "hint": "晋祠距市区约40分钟车程，建议打车或公交"
      }
    ]
  },
  {
    "id": "datong",
    "name": "大同",
    "province": "山西",
    "aliases": [
      "大同",
      "平城",
      "dt"
    ],
    "tagline": "北魏京华，云冈石窟与悬空寺",
    "heroImageKey": "city_datong",
    "bestSeason": "5-10月",
    "hub": "大同云冈机场 / 大同站、大同南站",
    "areas": [
      {
        "id": "center",
        "name": "古城-鼓楼片区",
        "hint": "大同古城内步行游览，华严寺善化寺集中"
      },
      {
        "id": "scenic",
        "name": "云冈石窟-恒山片区",
        "hint": "云冈石窟距市区约40分钟，恒山悬空寺约1.5小时车程"
      }
    ]
  },
  {
    "id": "yangquan",
    "name": "阳泉",
    "province": "山西",
    "aliases": [
      "阳泉",
      "漾泉",
      "yq"
    ],
    "tagline": "太行山城，娘子关与煤铁文化",
    "heroImageKey": "city_yangquan",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近太原武宿国际机场 / 阳泉站、阳泉北站",
    "areas": [
      {
        "id": "center",
        "name": "南大街-滨海片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "娘子关-藏山片区",
        "hint": "娘子关距市区约1小时，藏山约1.5小时车程"
      }
    ]
  },
  {
    "id": "changzhi",
    "name": "长治",
    "province": "山西",
    "aliases": [
      "长治",
      "上党",
      "cz"
    ],
    "tagline": "上党古地，太行大峡谷与炎帝文化",
    "heroImageKey": "city_changzhi",
    "bestSeason": "5-10月",
    "hub": "长治王村机场 / 长治站、长治东站",
    "areas": [
      {
        "id": "center",
        "name": "英雄路-八一广场片区",
        "hint": "市中心商圈，上党门步行可达"
      },
      {
        "id": "scenic",
        "name": "太行山大峡谷-壶关片区",
        "hint": "壶关大峡谷距市区约1小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "jincheng",
    "name": "晋城",
    "province": "山西",
    "aliases": [
      "晋城",
      "泽州",
      "jc"
    ],
    "tagline": "太行明珠，皇城相府与古堡之城",
    "heroImageKey": "city_jincheng",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 晋城站、晋城东站",
    "areas": [
      {
        "id": "center",
        "name": "凤台街-人民广场片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "皇城相府-王莽岭片区",
        "hint": "皇城相府距市区约1小时，王莽岭约1.5小时车程"
      }
    ]
  },
  {
    "id": "shuozhou",
    "name": "朔州",
    "province": "山西",
    "aliases": [
      "朔州",
      "马邑",
      "sz"
    ],
    "tagline": "塞外绿洲，应县木塔与崇福寺",
    "heroImageKey": "city_shuozhou",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近大同云冈机场 / 朔州站、朔州东站",
    "areas": [
      {
        "id": "center",
        "name": "开发路-市政府片区",
        "hint": "市中心商圈，崇福寺步行可达"
      },
      {
        "id": "scenic",
        "name": "应县木塔-右玉片区",
        "hint": "应县木塔距市区约1小时，右玉约1.5小时车程"
      }
    ]
  },
  {
    "id": "jinzhong",
    "name": "晋中",
    "province": "山西",
    "aliases": [
      "晋中",
      "榆次",
      "jz"
    ],
    "tagline": "晋商故里，平遥古城与乔家大院",
    "heroImageKey": "city_jinzhong",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近太原武宿国际机场 / 晋中站",
    "areas": [
      {
        "id": "center",
        "name": "榆次老城-顺城街片区",
        "hint": "市中心商圈，榆次老城步行可达"
      },
      {
        "id": "scenic",
        "name": "平遥古城-乔家大院片区",
        "hint": "平遥古城距市区约1小时，乔家大院约40分钟车程"
      }
    ]
  },
  {
    "id": "yuncheng",
    "name": "运城",
    "province": "山西",
    "aliases": [
      "运城",
      "河东",
      "yc"
    ],
    "tagline": "关公故里，盐湖与鹳雀楼之城",
    "heroImageKey": "city_yuncheng",
    "bestSeason": "4-5月、9-10月",
    "hub": "运城张孝机场 / 运城站、运城北站",
    "areas": [
      {
        "id": "center",
        "name": "河东街-南风广场片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "解州关帝庙-盐湖片区",
        "hint": "解州关帝庙距市区约30分钟，盐湖紧邻市区"
      }
    ]
  },
  {
    "id": "xinzhou",
    "name": "忻州",
    "province": "山西",
    "aliases": [
      "忻州",
      "秀容",
      "xz"
    ],
    "tagline": "五台山佛国，雁门雄关与摔跤之乡",
    "heroImageKey": "city_xinzhou",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近太原武宿国际机场 / 忻州站、忻州西站",
    "areas": [
      {
        "id": "center",
        "name": "长征街-七一北路片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "五台山-雁门关片区",
        "hint": "五台山距市区约2小时，雁门关约1.5小时车程"
      }
    ]
  },
  {
    "id": "linfen",
    "name": "临汾",
    "province": "山西",
    "aliases": [
      "临汾",
      "平阳",
      "lf"
    ],
    "tagline": "华夏第一都，壶口瀑布与大槐树",
    "heroImageKey": "city_linfen",
    "bestSeason": "4-5月、9-10月",
    "hub": "临汾乔李机场 / 临汾站、临汾西站",
    "areas": [
      {
        "id": "center",
        "name": "鼓楼-平阳广场片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "壶口瀑布-洪洞大槐树片区",
        "hint": "壶口瀑布距市区约2小时，洪洞大槐树约40分钟车程"
      }
    ]
  },
  {
    "id": "lvliang",
    "name": "吕梁",
    "province": "山西",
    "aliases": [
      "吕梁",
      "吕梁山",
      "ll"
    ],
    "tagline": "吕梁山区，杏花村汾酒与碛口古镇",
    "heroImageKey": "city_lvliang",
    "bestSeason": "5-10月",
    "hub": "吕梁大武机场 / 吕梁站",
    "areas": [
      {
        "id": "center",
        "name": "离石-永宁路片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "杏花村-碛口古镇片区",
        "hint": "杏花村距市区约1小时，碛口古镇约1.5小时车程"
      }
    ]
  },
  {
    "id": "huhehaote",
    "name": "呼和浩特",
    "province": "内蒙古",
    "aliases": [
      "呼和浩特",
      "青城",
      "hhht"
    ],
    "tagline": "青城草原都市，烧麦与博物院",
    "heroImageKey": "city_huhehaote",
    "bestSeason": "6-9月",
    "hub": "呼和浩特白塔国际机场 / 呼和浩特站、呼和浩特东站",
    "areas": [
      {
        "id": "center",
        "name": "中山路-大召片区",
        "hint": "市中心商圈，地铁1/2号线可达，大召寺步行游览"
      },
      {
        "id": "scenic",
        "name": "大青山前坡生态区",
        "hint": "大青山距市区约30分钟车程，建议打车或自驾"
      }
    ]
  },
  {
    "id": "baotou",
    "name": "包头",
    "province": "内蒙古",
    "aliases": [
      "包头",
      "鹿城",
      "bt"
    ],
    "tagline": "草原钢城，城中草原与五当召",
    "heroImageKey": "city_baotou",
    "bestSeason": "6-9月",
    "hub": "包头东河机场 / 包头站、包头东站",
    "areas": [
      {
        "id": "center",
        "name": "钢铁大街-昆都仑片区",
        "hint": "市中心商圈，餐饮购物集中，公交可达"
      },
      {
        "id": "scenic",
        "name": "五当召-赛汗塔拉片区",
        "hint": "五当召距市区约1小时车程，赛汗塔拉城中草原市区可达"
      }
    ]
  },
  {
    "id": "wuhai",
    "name": "乌海",
    "province": "内蒙古",
    "aliases": [
      "乌海",
      "葡萄城",
      "wh"
    ],
    "tagline": "黄河明珠，沙漠葡萄与乌海湖",
    "heroImageKey": "city_wuhai",
    "bestSeason": "5-10月",
    "hub": "乌海机场 / 乌海站、乌海西站",
    "areas": [
      {
        "id": "center",
        "name": "海勃湾-人民路片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "乌海湖-金沙湾片区",
        "hint": "乌海湖、金沙湾距市区约30分钟车程，建议打车或自驾"
      }
    ]
  },
  {
    "id": "chifeng",
    "name": "赤峰",
    "province": "内蒙古",
    "aliases": [
      "赤峰",
      "红山",
      "cf"
    ],
    "tagline": "红山文化发祥地，草原石林",
    "heroImageKey": "city_chifeng",
    "bestSeason": "6-9月",
    "hub": "赤峰玉龙机场 / 赤峰站、赤峰西站",
    "areas": [
      {
        "id": "center",
        "name": "红山-哈达街片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "克什克腾-乌兰布统片区",
        "hint": "克什克腾旗、乌兰布统距市区约2-3小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "tongliao",
    "name": "通辽",
    "province": "内蒙古",
    "aliases": [
      "通辽",
      "科尔沁",
      "tl"
    ],
    "tagline": "科尔沁草原腹地，牛肉干之乡",
    "heroImageKey": "city_tongliao",
    "bestSeason": "6-9月",
    "hub": "通辽机场 / 通辽站",
    "areas": [
      {
        "id": "center",
        "name": "科尔沁-明仁大街片区",
        "hint": "市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "大青沟-孝庄园片区",
        "hint": "大青沟距市区约1.5小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "eerduosi",
    "name": "鄂尔多斯",
    "province": "内蒙古",
    "aliases": [
      "鄂尔多斯",
      "伊克昭",
      "eeds"
    ],
    "tagline": "暖城鄂尔多斯，成陵与响沙",
    "heroImageKey": "city_eerduosi",
    "bestSeason": "5-10月",
    "hub": "鄂尔多斯伊金霍洛机场 / 鄂尔多斯站、东胜西站",
    "areas": [
      {
        "id": "center",
        "name": "东胜-康巴什片区",
        "hint": "康巴什新区城市景观现代，东胜老城餐饮集中"
      },
      {
        "id": "scenic",
        "name": "成陵-响沙湾片区",
        "hint": "成吉思汗陵、响沙湾距市区约1小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "hulunbeier",
    "name": "呼伦贝尔",
    "province": "内蒙古",
    "aliases": [
      "呼伦贝尔",
      "海拉尔",
      "hlbe"
    ],
    "tagline": "世界四大草原之一，满洲里风情",
    "heroImageKey": "city_hulunbeier",
    "bestSeason": "6-9月",
    "hub": "呼伦贝尔海拉尔机场 / 海拉尔站",
    "areas": [
      {
        "id": "center",
        "name": "海拉尔-中央街片区",
        "hint": "海拉尔市区商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "草原-满洲里片区",
        "hint": "莫日格勒河、满洲里距海拉尔约1-3小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "bayannaoer",
    "name": "巴彦淖尔",
    "province": "内蒙古",
    "aliases": [
      "巴彦淖尔",
      "河套",
      "byne"
    ],
    "tagline": "塞上粮仓，河套平原与乌梁素海",
    "heroImageKey": "city_bayannaoer",
    "bestSeason": "5-10月",
    "hub": "巴彦淖尔天吉泰机场 / 临河站",
    "areas": [
      {
        "id": "center",
        "name": "临河-新华街片区",
        "hint": "临河区市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "乌梁素海-纳林湖片区",
        "hint": "乌梁素海、纳林湖距临河约1小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "wulanchabu",
    "name": "乌兰察布",
    "province": "内蒙古",
    "aliases": [
      "乌兰察布",
      "集宁",
      "wlcb"
    ],
    "tagline": "草原避暑之都，莜面与火山",
    "heroImageKey": "city_wulanchabu",
    "bestSeason": "6-9月",
    "hub": "乌兰察布集宁机场 / 乌兰察布站、集宁南站",
    "areas": [
      {
        "id": "center",
        "name": "集宁-恩和路片区",
        "hint": "集宁区市中心商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "辉腾锡勒-岱海片区",
        "hint": "辉腾锡勒草原、岱海距市区约1-1.5小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "xingan",
    "name": "兴安盟",
    "province": "内蒙古",
    "aliases": [
      "兴安盟",
      "乌兰浩特",
      "xam"
    ],
    "tagline": "阿尔山火山温泉，兴安岭秘境",
    "heroImageKey": "city_xingan",
    "bestSeason": "6-9月、12-2月",
    "hub": "乌兰浩特机场 / 乌兰浩特站、阿尔山站",
    "areas": [
      {
        "id": "center",
        "name": "乌兰浩特-兴安路片区",
        "hint": "乌兰浩特市区商圈，成吉思汗庙位于市区北山"
      },
      {
        "id": "scenic",
        "name": "阿尔山国家森林公园片区",
        "hint": "阿尔山距乌兰浩特约3小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "xilingol",
    "name": "锡林郭勒盟",
    "province": "内蒙古",
    "aliases": [
      "锡林郭勒",
      "锡林浩特",
      "xlgl"
    ],
    "tagline": "中国马都，锡林郭勒大草原",
    "heroImageKey": "city_xilingol",
    "bestSeason": "6-9月",
    "hub": "锡林浩特机场 / 锡林浩特站",
    "areas": [
      {
        "id": "center",
        "name": "锡林浩特-贝子庙片区",
        "hint": "锡林浩特市区商圈，贝子庙位于市区北部"
      },
      {
        "id": "scenic",
        "name": "乌拉盖草原片区",
        "hint": "乌拉盖草原距锡林浩特约3小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "alxa",
    "name": "阿拉善盟",
    "province": "内蒙古",
    "aliases": [
      "阿拉善",
      "巴彦浩特",
      "als"
    ],
    "tagline": "大漠胡杨，巴丹吉林与额济纳",
    "heroImageKey": "city_alxa",
    "bestSeason": "9-10月",
    "hub": "阿拉善左旗巴彦浩特机场 / 无铁路客运站，最近银川站",
    "areas": [
      {
        "id": "center",
        "name": "巴彦浩特-新华街片区",
        "hint": "阿拉善左旗巴彦浩特镇商圈，餐饮购物集中"
      },
      {
        "id": "scenic",
        "name": "额济纳-巴丹吉林片区",
        "hint": "额济纳旗、巴丹吉林沙漠距巴彦浩特较远，建议自驾或包车并预留多日"
      }
    ]
  },
  {
    "id": "lanzhou",
    "name": "兰州",
    "province": "甘肃",
    "aliases": [
      "兰州",
      "金城",
      "lz"
    ],
    "tagline": "黄河穿城而过的牛肉面之都",
    "heroImageKey": "city_lanzhou",
    "bestSeason": "5-10月",
    "hub": "兰州中川国际机场 / 兰州西站",
    "areas": [
      {
        "id": "center",
        "name": "西关十字-张掖路片区",
        "hint": "地铁1号线西关站，近中山桥与正宁路夜市"
      },
      {
        "id": "scenic",
        "name": "黄河风情线",
        "hint": "沿南滨河路步行或骑行，串联中山桥、白塔山、水车园"
      }
    ]
  },
  {
    "id": "jiayuguan",
    "name": "嘉峪关",
    "province": "甘肃",
    "aliases": [
      "嘉峪关",
      "雄关",
      "jyg"
    ],
    "tagline": "天下第一雄关·长城西端起点",
    "heroImageKey": "city_jiayuguan",
    "bestSeason": "5-10月",
    "hub": "嘉峪关酒泉机场 / 嘉峪关南站",
    "areas": [
      {
        "id": "center",
        "name": "新华路-雄关广场片区",
        "hint": "市区公交便利，近大唐美食街"
      },
      {
        "id": "scenic",
        "name": "嘉峪关关城景区",
        "hint": "距市区约6公里，打车或公交可达"
      }
    ]
  },
  {
    "id": "jinchang",
    "name": "金昌",
    "province": "甘肃",
    "aliases": [
      "金昌",
      "镍都",
      "jc"
    ],
    "tagline": "祖国镍都·工业与骊靬文化之城",
    "heroImageKey": "city_jinchang",
    "bestSeason": "5-10月",
    "hub": "金昌金川机场 / 金昌站",
    "areas": [
      {
        "id": "center",
        "name": "金川区市中心",
        "hint": "市区公交便利，近金川国家矿山公园"
      },
      {
        "id": "scenic",
        "name": "永昌骊靬片区",
        "hint": "永昌县距市区约40公里，建议自驾或包车"
      }
    ]
  },
  {
    "id": "baiyin",
    "name": "白银",
    "province": "甘肃",
    "aliases": [
      "白银",
      "铜城",
      "by"
    ],
    "tagline": "黄河石林与红色会师之城",
    "heroImageKey": "city_baiyin",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近兰州中川机场 / 白银南站",
    "areas": [
      {
        "id": "center",
        "name": "白银区市中心",
        "hint": "市区公交便利，近金鱼公园"
      },
      {
        "id": "scenic",
        "name": "景泰黄河石林片区",
        "hint": "景泰县距市区约70公里，建议自驾或包车"
      }
    ]
  },
  {
    "id": "tianshui",
    "name": "天水",
    "province": "甘肃",
    "aliases": [
      "天水",
      "龙城",
      "ts"
    ],
    "tagline": "羲皇故里·麦积山石窟与麻辣烫之城",
    "heroImageKey": "city_tianshui",
    "bestSeason": "4-10月",
    "hub": "天水麦积山机场 / 天水南站",
    "areas": [
      {
        "id": "center",
        "name": "秦州古城片区",
        "hint": "秦州区市中心，近伏羲庙与天水古城"
      },
      {
        "id": "scenic",
        "name": "麦积山片区",
        "hint": "麦积区距市区约35公里，公交或打车可达"
      }
    ]
  },
  {
    "id": "wuwei",
    "name": "武威",
    "province": "甘肃",
    "aliases": [
      "武威",
      "凉州",
      "ww"
    ],
    "tagline": "马踏飞燕出土地·凉州古都",
    "heroImageKey": "city_wuwei",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近兰州中川机场 / 武威东站",
    "areas": [
      {
        "id": "center",
        "name": "凉州古城片区",
        "hint": "凉州区市中心，近雷台汉墓与文庙"
      },
      {
        "id": "scenic",
        "name": "天梯山片区",
        "hint": "天梯山石窟距市区约50公里，建议自驾"
      }
    ]
  },
  {
    "id": "zhangye",
    "name": "张掖",
    "province": "甘肃",
    "aliases": [
      "张掖",
      "甘州",
      "zy"
    ],
    "tagline": "七彩丹霞·塞上江南甘州",
    "heroImageKey": "city_zhangye",
    "bestSeason": "6-9月",
    "hub": "张掖甘州机场 / 张掖西站",
    "areas": [
      {
        "id": "center",
        "name": "甘州古城片区",
        "hint": "甘州区市中心，近大佛寺与木塔"
      },
      {
        "id": "scenic",
        "name": "七彩丹霞片区",
        "hint": "临泽县距市区约40公里，景区直通车或自驾"
      }
    ]
  },
  {
    "id": "pingliang",
    "name": "平凉",
    "province": "甘肃",
    "aliases": [
      "平凉",
      "崆峒",
      "pl"
    ],
    "tagline": "崆峒山道教名山·陇东旱码头",
    "heroImageKey": "city_pingliang",
    "bestSeason": "4-10月",
    "hub": "无民航机场，最近兰州中川机场 / 平凉站",
    "areas": [
      {
        "id": "center",
        "name": "崆峒区市中心",
        "hint": "市区公交便利，近柳湖公园"
      },
      {
        "id": "scenic",
        "name": "崆峒山片区",
        "hint": "崆峒山距市区约12公里，公交或打车可达"
      }
    ]
  },
  {
    "id": "jiuquan",
    "name": "酒泉",
    "province": "甘肃",
    "aliases": [
      "酒泉",
      "肃州",
      "jq"
    ],
    "tagline": "敦煌莫高窟·丝路飞天故乡",
    "heroImageKey": "city_jiuquan",
    "bestSeason": "5-10月",
    "hub": "敦煌莫高国际机场 / 酒泉站（敦煌站）",
    "areas": [
      {
        "id": "center",
        "name": "肃州区市中心",
        "hint": "酒泉市区，近钟鼓楼与西汉酒泉胜迹"
      },
      {
        "id": "scenic",
        "name": "敦煌片区",
        "hint": "敦煌市距酒泉市区约380公里，建议飞机或动车直达敦煌"
      }
    ]
  },
  {
    "id": "qingyang",
    "name": "庆阳",
    "province": "甘肃",
    "aliases": [
      "庆阳",
      "陇东",
      "qy"
    ],
    "tagline": "周祖农耕之源·陇东红色圣地",
    "heroImageKey": "city_qingyang",
    "bestSeason": "4-10月",
    "hub": "庆阳西峰机场 / 庆阳站",
    "areas": [
      {
        "id": "center",
        "name": "西峰区市中心",
        "hint": "市区公交便利，近东湖公园"
      },
      {
        "id": "scenic",
        "name": "北石窟寺片区",
        "hint": "北石窟寺距市区约25公里，建议自驾或打车"
      }
    ]
  },
  {
    "id": "dingxi",
    "name": "定西",
    "province": "甘肃",
    "aliases": [
      "定西",
      "陇中",
      "dx"
    ],
    "tagline": "中国薯都·渭河之源",
    "heroImageKey": "city_dingxi",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近兰州中川机场 / 定西北站",
    "areas": [
      {
        "id": "center",
        "name": "安定区市中心",
        "hint": "市区公交便利，近玉湖公园"
      },
      {
        "id": "scenic",
        "name": "渭源-漳县片区",
        "hint": "渭河源、遮阳山距市区约60-90公里，建议自驾"
      }
    ]
  },
  {
    "id": "longnan",
    "name": "陇南",
    "province": "甘肃",
    "aliases": [
      "陇南",
      "武都",
      "ln"
    ],
    "tagline": "陇上江南·官鹅沟山水秘境",
    "heroImageKey": "city_longnan",
    "bestSeason": "4-10月",
    "hub": "陇南成州机场 / 陇南站",
    "areas": [
      {
        "id": "center",
        "name": "武都区市中心",
        "hint": "市区公交便利，近白龙江畔"
      },
      {
        "id": "scenic",
        "name": "宕昌官鹅沟片区",
        "hint": "宕昌县距市区约100公里，建议自驾或班车"
      }
    ]
  },
  {
    "id": "linxia",
    "name": "临夏州",
    "province": "甘肃",
    "aliases": [
      "临夏",
      "河州",
      "lx"
    ],
    "tagline": "中国小麦加·炳灵寺与八坊风情",
    "heroImageKey": "city_linxia",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近兰州中川机场 / 无铁路，兰州汽车南站班车",
    "areas": [
      {
        "id": "center",
        "name": "临夏市八坊片区",
        "hint": "市区公交便利，近八坊十三巷"
      },
      {
        "id": "scenic",
        "name": "永靖炳灵寺片区",
        "hint": "永靖县距市区约60公里，建议自驾或包车"
      }
    ]
  },
  {
    "id": "gannan",
    "name": "甘南州",
    "province": "甘肃",
    "aliases": [
      "甘南",
      "合作",
      "gn"
    ],
    "tagline": "藏地秘境·拉卜楞寺与扎尕那",
    "heroImageKey": "city_gannan",
    "bestSeason": "6-9月",
    "hub": "甘南夏河机场 / 无铁路，兰州汽车南站班车",
    "areas": [
      {
        "id": "center",
        "name": "夏河县城片区",
        "hint": "夏河县近拉卜楞寺，县城步行可达"
      },
      {
        "id": "scenic",
        "name": "迭部扎尕那片区",
        "hint": "迭部县距夏河约200公里，建议自驾或包车"
      }
    ]
  },
  {
    "id": "xining",
    "name": "西宁",
    "province": "青海",
    "aliases": [
      "西宁",
      "夏都",
      "xn"
    ],
    "tagline": "青藏高原门户·塔尔寺与青海湖",
    "heroImageKey": "city_xining",
    "bestSeason": "6-9月",
    "hub": "西宁曹家堡国际机场 / 西宁站",
    "areas": [
      {
        "id": "center",
        "name": "城中-东关片区",
        "hint": "市中心公交便利，近东关清真大寺与莫家街"
      },
      {
        "id": "scenic",
        "name": "湟中塔尔寺片区",
        "hint": "塔尔寺距市区约25公里，公交或打车可达"
      }
    ]
  },
  {
    "id": "haidong",
    "name": "海东",
    "province": "青海",
    "aliases": [
      "海东",
      "河湟",
      "hd"
    ],
    "tagline": "河湟文化摇篮·土族撒拉族风情",
    "heroImageKey": "city_haidong",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近西宁曹家堡机场 / 海东西站",
    "areas": [
      {
        "id": "center",
        "name": "乐都-平安片区",
        "hint": "市区公交便利，近瞿昙寺"
      },
      {
        "id": "scenic",
        "name": "互助土族片区",
        "hint": "互助县距市区约40公里，建议自驾或班车"
      }
    ]
  },
  {
    "id": "haibei",
    "name": "海北州",
    "province": "青海",
    "aliases": [
      "海北",
      "海晏",
      "hb"
    ],
    "tagline": "原子城记忆·金银滩与门源花海",
    "heroImageKey": "city_haibei",
    "bestSeason": "6-8月",
    "hub": "无民航机场，最近西宁曹家堡机场 / 海晏站",
    "areas": [
      {
        "id": "center",
        "name": "海晏西海镇片区",
        "hint": "州府西海镇，近原子城纪念馆"
      },
      {
        "id": "scenic",
        "name": "门源花海片区",
        "hint": "门源县距西海镇约100公里，建议自驾或班车"
      }
    ]
  },
  {
    "id": "huangnan",
    "name": "黄南州",
    "province": "青海",
    "aliases": [
      "黄南",
      "同仁",
      "hn"
    ],
    "tagline": "热贡艺术之乡·坎布拉丹霞",
    "heroImageKey": "city_huangnan",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近西宁曹家堡机场 / 无铁路，西宁汽车站班车",
    "areas": [
      {
        "id": "center",
        "name": "同仁隆务片区",
        "hint": "州府同仁市，近隆务寺与热贡艺术村"
      },
      {
        "id": "scenic",
        "name": "尖扎坎布拉片区",
        "hint": "尖扎县距同仁约80公里，建议自驾或包车"
      }
    ]
  },
  {
    "id": "hainanzhou",
    "name": "海南州",
    "province": "青海",
    "aliases": [
      "海南州",
      "共和",
      "hnz"
    ],
    "tagline": "青海湖南岸·龙羊峡与贵德丹霞",
    "heroImageKey": "city_hainanzhou",
    "bestSeason": "6-9月",
    "hub": "无民航机场，最近西宁曹家堡机场 / 无铁路，西宁汽车站班车",
    "areas": [
      {
        "id": "center",
        "name": "共和县片区",
        "hint": "州府共和县，近青海湖南岸"
      },
      {
        "id": "scenic",
        "name": "贵德片区",
        "hint": "贵德县距共和约80公里，建议自驾或班车"
      }
    ]
  },
  {
    "id": "guoluo",
    "name": "果洛州",
    "province": "青海",
    "aliases": [
      "果洛",
      "玛沁",
      "gl"
    ],
    "tagline": "阿尼玛卿雪山·格萨尔文化腹地",
    "heroImageKey": "city_guoluo",
    "bestSeason": "6-9月",
    "hub": "果洛玛沁机场 / 无铁路，西宁汽车站班车",
    "areas": [
      {
        "id": "center",
        "name": "玛沁大武镇片区",
        "hint": "州府玛沁县大武镇，高原小城"
      }
    ]
  },
  {
    "id": "yushu",
    "name": "玉树州",
    "province": "青海",
    "aliases": [
      "玉树",
      "结古",
      "ys"
    ],
    "tagline": "三江之源·嘛呢石经城与康巴风情",
    "heroImageKey": "city_yushu",
    "bestSeason": "6-9月",
    "hub": "玉树巴塘机场 / 无铁路，西宁汽车站班车",
    "areas": [
      {
        "id": "center",
        "name": "玉树结古镇片区",
        "hint": "州府玉树市结古镇，近新寨嘛呢石经城"
      }
    ]
  },
  {
    "id": "haixi",
    "name": "海西州",
    "province": "青海",
    "aliases": [
      "海西",
      "德令哈",
      "hx"
    ],
    "tagline": "天空之镜茶卡·察尔汗盐湖",
    "heroImageKey": "city_haixi",
    "bestSeason": "6-9月",
    "hub": "格尔木机场 / 德令哈站（格尔木站）",
    "areas": [
      {
        "id": "center",
        "name": "德令哈-格尔木片区",
        "hint": "州府德令哈，格尔木为交通枢纽"
      },
      {
        "id": "scenic",
        "name": "乌兰茶卡片区",
        "hint": "茶卡盐湖距德令哈约200公里，建议自驾或班车"
      }
    ]
  },
  {
    "id": "urumqi",
    "name": "乌鲁木齐",
    "province": "新疆",
    "aliases": [
      "乌鲁木齐",
      "乌市",
      "wlmq"
    ],
    "tagline": "丝路枢纽·大巴扎与新疆博物馆",
    "heroImageKey": "city_urumqi",
    "bestSeason": "5-10月",
    "hub": "乌鲁木齐地窝堡国际机场 / 乌鲁木齐站",
    "areas": [
      {
        "id": "center",
        "name": "天山-沙依巴克片区",
        "hint": "市中心地铁1号线，近新疆博物馆与红山"
      },
      {
        "id": "oldtown",
        "name": "国际大巴扎片区",
        "hint": "天山区解放南路，地铁1号线二道桥站"
      }
    ]
  },
  {
    "id": "kelamayi",
    "name": "克拉玛依",
    "province": "新疆",
    "aliases": [
      "克拉玛依",
      "油城",
      "klmy"
    ],
    "tagline": "戈壁油城·黑油山与魔鬼城",
    "heroImageKey": "city_kelamayi",
    "bestSeason": "5-10月",
    "hub": "克拉玛依古海机场 / 克拉玛依站",
    "areas": [
      {
        "id": "center",
        "name": "克拉玛依区市中心",
        "hint": "市区公交便利，近黑油山与友谊路"
      },
      {
        "id": "scenic",
        "name": "乌尔禾魔鬼城片区",
        "hint": "乌尔禾区距市区约100公里，建议自驾或包车"
      }
    ]
  },
  {
    "id": "tulufan",
    "name": "吐鲁番",
    "province": "新疆",
    "aliases": [
      "吐鲁番",
      "火洲",
      "tlf"
    ],
    "tagline": "火洲葡萄乡·交河故城与火焰山",
    "heroImageKey": "city_tulufan",
    "bestSeason": "4-6月、9-10月",
    "hub": "吐鲁番交河机场 / 吐鲁番北站",
    "areas": [
      {
        "id": "center",
        "name": "高昌区市中心",
        "hint": "市区公交便利，近葡萄沟"
      },
      {
        "id": "scenic",
        "name": "交河故城片区",
        "hint": "交河故城距市区约10公里，打车可达"
      }
    ]
  },
  {
    "id": "hami",
    "name": "哈密",
    "province": "新疆",
    "aliases": [
      "哈密",
      "伊州",
      "hm"
    ],
    "tagline": "新疆东大门·哈密瓜与回王府",
    "heroImageKey": "city_hami",
    "bestSeason": "5-10月",
    "hub": "哈密伊州机场 / 哈密站",
    "areas": [
      {
        "id": "center",
        "name": "伊州区市中心",
        "hint": "市区公交便利，近哈密回王府"
      },
      {
        "id": "scenic",
        "name": "巴里坤片区",
        "hint": "巴里坤县距市区约130公里，建议自驾或班车"
      }
    ]
  },
  {
    "id": "akesu",
    "name": "阿克苏地区",
    "province": "新疆",
    "aliases": [
      "阿克苏",
      "龟兹",
      "aks"
    ],
    "tagline": "龟兹故地·克孜尔石窟与天山峡谷",
    "heroImageKey": "city_akesu",
    "bestSeason": "5-10月",
    "hub": "阿克苏红旗坡机场 / 阿克苏站",
    "areas": [
      {
        "id": "center",
        "name": "阿克苏市市中心",
        "hint": "市区公交便利，近多浪河"
      },
      {
        "id": "scenic",
        "name": "库车-拜城片区",
        "hint": "库车距阿克苏市约250公里，建议自驾或班车"
      }
    ]
  },
  {
    "id": "kashi",
    "name": "喀什地区",
    "province": "新疆",
    "aliases": [
      "喀什",
      "喀什噶尔",
      "ks"
    ],
    "tagline": "丝路明珠·喀什古城与艾提尕尔",
    "heroImageKey": "city_kashi",
    "bestSeason": "5-10月",
    "hub": "喀什徕宁国际机场 / 喀什站",
    "areas": [
      {
        "id": "oldtown",
        "name": "喀什古城片区",
        "hint": "古城内步行游览，近艾提尕尔清真寺"
      },
      {
        "id": "center",
        "name": "喀什市中心片区",
        "hint": "市区公交便利，近香妃园"
      }
    ]
  },
  {
    "id": "hetian",
    "name": "和田地区",
    "province": "新疆",
    "aliases": [
      "和田",
      "于阗",
      "ht"
    ],
    "tagline": "玉石之都·约特干故城与玫瑰",
    "heroImageKey": "city_hetian",
    "bestSeason": "5-10月",
    "hub": "和田昆冈机场 / 和田站",
    "areas": [
      {
        "id": "center",
        "name": "和田市市中心",
        "hint": "市区公交便利，近约特干故城与玉石巴扎"
      }
    ]
  },
  {
    "id": "tacheng",
    "name": "塔城地区",
    "province": "新疆",
    "aliases": [
      "塔城",
      "塔尔巴哈台",
      "tc"
    ],
    "tagline": "边境风情·红楼与巴克图口岸",
    "heroImageKey": "city_tacheng",
    "bestSeason": "5-10月",
    "hub": "塔城千泉机场 / 塔城站",
    "areas": [
      {
        "id": "center",
        "name": "塔城市市中心",
        "hint": "市区公交便利，近红楼博物馆与双塔公园"
      },
      {
        "id": "scenic",
        "name": "巴克图口岸片区",
        "hint": "巴克图口岸距市区约15公里，打车可达"
      }
    ]
  },
  {
    "id": "aletai",
    "name": "阿勒泰地区",
    "province": "新疆",
    "aliases": [
      "阿勒泰",
      "金山",
      "alt"
    ],
    "tagline": "人类滑雪起源地·喀纳斯与可可托海",
    "heroImageKey": "city_aletai",
    "bestSeason": "6-9月、12-2月",
    "hub": "阿勒泰雪都机场 / 阿勒泰站",
    "areas": [
      {
        "id": "center",
        "name": "阿勒泰市市中心",
        "hint": "市区公交便利，近桦林公园"
      },
      {
        "id": "scenic",
        "name": "布尔津喀纳斯片区",
        "hint": "喀纳斯距阿勒泰市约200公里，建议自驾或景区直通车"
      }
    ]
  },
  {
    "id": "changji",
    "name": "昌吉州",
    "province": "新疆",
    "aliases": [
      "昌吉",
      "庭州",
      "cj"
    ],
    "tagline": "天山天池·北庭故城与回族美食",
    "heroImageKey": "city_changji",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近乌鲁木齐地窝堡机场 / 昌吉站",
    "areas": [
      {
        "id": "center",
        "name": "昌吉市市中心",
        "hint": "市区公交便利，近昌吉小吃街"
      },
      {
        "id": "scenic",
        "name": "阜康天池片区",
        "hint": "天山天池距昌吉市约80公里，建议自驾或景区直通车"
      }
    ]
  },
  {
    "id": "boertala",
    "name": "博尔塔拉州",
    "province": "新疆",
    "aliases": [
      "博尔塔拉",
      "博乐",
      "betl"
    ],
    "tagline": "大西洋最后一滴眼泪·赛里木湖",
    "heroImageKey": "city_boertala",
    "bestSeason": "6-9月",
    "hub": "博乐阿拉山口机场 / 博乐站",
    "areas": [
      {
        "id": "center",
        "name": "博乐市市中心",
        "hint": "州府博乐市，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "赛里木湖片区",
        "hint": "赛里木湖距博乐市约90公里，建议自驾或景区直通车"
      }
    ]
  },
  {
    "id": "bayinguoleng",
    "name": "巴音郭楞州",
    "province": "新疆",
    "aliases": [
      "巴音郭楞",
      "库尔勒",
      "bygl"
    ],
    "tagline": "华夏第一州·博斯腾湖与巴音布鲁克",
    "heroImageKey": "city_bayinguoleng",
    "bestSeason": "5-10月",
    "hub": "库尔勒梨城机场 / 库尔勒站",
    "areas": [
      {
        "id": "center",
        "name": "库尔勒市市中心",
        "hint": "州府库尔勒市，近孔雀河与梨城广场"
      },
      {
        "id": "scenic",
        "name": "和静巴音布鲁克片区",
        "hint": "巴音布鲁克距库尔勒约300公里，建议自驾或包车"
      }
    ]
  },
  {
    "id": "kezilesu",
    "name": "克孜勒苏州",
    "province": "新疆",
    "aliases": [
      "克孜勒苏",
      "阿图什",
      "kzls"
    ],
    "tagline": "万山之州·慕士塔格与喀拉库勒湖",
    "heroImageKey": "city_kezilesu",
    "bestSeason": "6-9月",
    "hub": "无民航机场，最近喀什徕宁机场 / 无铁路，喀什转汽车",
    "areas": [
      {
        "id": "center",
        "name": "阿图什市市中心",
        "hint": "州府阿图什市，近喀什（约40公里）"
      },
      {
        "id": "scenic",
        "name": "阿克陶帕米尔片区",
        "hint": "喀拉库勒湖距阿图什约200公里，建议自驾或包车"
      }
    ]
  },
  {
    "id": "yili",
    "name": "伊犁州",
    "province": "新疆",
    "aliases": [
      "伊犁",
      "伊宁",
      "yl"
    ],
    "tagline": "塞外江南·那拉提与喀拉峻草原",
    "heroImageKey": "city_yili",
    "bestSeason": "6-9月",
    "hub": "伊宁机场 / 伊宁站",
    "areas": [
      {
        "id": "center",
        "name": "伊宁市市中心",
        "hint": "州府伊宁市，近六星街与喀赞其民俗区"
      },
      {
        "id": "scenic",
        "name": "新源那拉提片区",
        "hint": "那拉提距伊宁市约250公里，建议自驾或班车"
      }
    ]
  },
  {
    "id": "shenyang",
    "name": "沈阳",
    "province": "辽宁",
    "aliases": [
      "沈阳",
      "盛京",
      "sy"
    ],
    "tagline": "一朝发祥地，两代帝王都，盛京故宫与工业记忆",
    "heroImageKey": "city_shenyang",
    "bestSeason": "4-5月、9-10月",
    "hub": "沈阳桃仙国际机场 / 沈阳站、沈阳北站",
    "areas": [
      {
        "id": "center",
        "name": "中街-沈阳故宫片区",
        "hint": "地铁1号线中街站，步行可达故宫、张氏帅府"
      },
      {
        "id": "hunnan",
        "name": "浑南-奥体片区",
        "hint": "地铁2号线奥体中心站，辽宁省博物馆在此"
      }
    ]
  },
  {
    "id": "dalian",
    "name": "大连",
    "province": "辽宁",
    "aliases": [
      "大连",
      "滨城",
      "dl"
    ],
    "tagline": "浪漫之都，海滨广场与百年电车交织的北方明珠",
    "heroImageKey": "city_dalian",
    "bestSeason": "5-10月",
    "hub": "大连周水子国际机场 / 大连站、大连北站",
    "areas": [
      {
        "id": "center",
        "name": "中山广场-东港片区",
        "hint": "地铁2号线中山广场站，百年欧式建筑群"
      },
      {
        "id": "scenic",
        "name": "星海-金石滩片区",
        "hint": "地铁1号线星海广场站，金石滩可乘快轨3号线"
      }
    ]
  },
  {
    "id": "anshan",
    "name": "鞍山",
    "province": "辽宁",
    "aliases": [
      "鞍山",
      "钢都",
      "as"
    ],
    "tagline": "共和国钢都，千山佛道与玉佛之光",
    "heroImageKey": "city_anshan",
    "bestSeason": "4-10月",
    "hub": "鞍山腾鳌机场 / 鞍山站、鞍山西站",
    "areas": [
      {
        "id": "center",
        "name": "站前-二一九公园片区",
        "hint": "鞍山站前商圈，二一九公园步行可达"
      },
      {
        "id": "scenic",
        "name": "千山片区",
        "hint": "市区乘公交/打车约40分钟达千山风景区"
      }
    ]
  },
  {
    "id": "fushun",
    "name": "抚顺",
    "province": "辽宁",
    "aliases": [
      "抚顺",
      "煤都",
      "fs"
    ],
    "tagline": "雷锋之城，清前史迹与满族风情",
    "heroImageKey": "city_fushun",
    "bestSeason": "4-10月",
    "hub": "无民航机场，最近沈阳桃仙机场 / 抚顺站、抚顺北站",
    "areas": [
      {
        "id": "center",
        "name": "新抚-中央大街片区",
        "hint": "市中心商圈，雷锋纪念馆可乘公交到达"
      },
      {
        "id": "scenic",
        "name": "新宾-赫图阿拉片区",
        "hint": "新宾满族自治县，市区打车/客运约1.5小时"
      }
    ]
  },
  {
    "id": "benxi",
    "name": "本溪",
    "province": "辽宁",
    "aliases": [
      "本溪",
      "枫叶之都",
      "bx"
    ],
    "tagline": "燕东胜境，水洞奇观与关门山红叶",
    "heroImageKey": "city_benxi",
    "bestSeason": "4-10月（9-10月赏枫）",
    "hub": "无民航机场，最近沈阳桃仙机场 / 本溪站、本溪新城站",
    "areas": [
      {
        "id": "center",
        "name": "平山-望溪公园片区",
        "hint": "市中心商圈，望溪公园步行可达"
      },
      {
        "id": "scenic",
        "name": "本溪水洞-关门山片区",
        "hint": "市区乘客运/打车约40分钟达水洞"
      }
    ]
  },
  {
    "id": "dandong",
    "name": "丹东",
    "province": "辽宁",
    "aliases": [
      "丹东",
      "江城",
      "dd"
    ],
    "tagline": "中国最大边境城市，鸭绿江断桥与黄海海鲜",
    "heroImageKey": "city_dandong",
    "bestSeason": "5-10月",
    "hub": "丹东浪头机场 / 丹东站、丹东西站",
    "areas": [
      {
        "id": "center",
        "name": "鸭绿江-断桥片区",
        "hint": "丹东站步行可达鸭绿江断桥与江畔"
      },
      {
        "id": "scenic",
        "name": "虎山-凤凰山片区",
        "hint": "虎山长城距市区约20分钟车程"
      }
    ]
  },
  {
    "id": "jinzhou",
    "name": "锦州",
    "province": "辽宁",
    "aliases": [
      "锦州",
      "锦绣之州",
      "jz"
    ],
    "tagline": "英雄城市，辽沈战役纪念地与烧烤之都",
    "heroImageKey": "city_jinzhou",
    "bestSeason": "4-10月",
    "hub": "锦州湾机场 / 锦州站、锦州南站",
    "areas": [
      {
        "id": "center",
        "name": "中央大街-辽沈战役纪念馆片区",
        "hint": "市中心商圈，纪念馆可乘公交到达"
      },
      {
        "id": "scenic",
        "name": "笔架山片区",
        "hint": "市区打车约40分钟达笔架山，注意潮汐"
      }
    ]
  },
  {
    "id": "yingkou",
    "name": "营口",
    "province": "辽宁",
    "aliases": [
      "营口",
      "河海之城",
      "yk"
    ],
    "tagline": "百年港城，辽河老街与海蜇之乡",
    "heroImageKey": "city_yingkou",
    "bestSeason": "5-10月",
    "hub": "营口兰旗机场 / 营口站、营口东站",
    "areas": [
      {
        "id": "oldtown",
        "name": "辽河老街片区",
        "hint": "西市区辽河老街，近代港口建筑群"
      },
      {
        "id": "scenic",
        "name": "山海广场-望儿山片区",
        "hint": "鲅鱼圈区，市区打车约40分钟"
      }
    ]
  },
  {
    "id": "fuxin",
    "name": "阜新",
    "province": "辽宁",
    "aliases": [
      "阜新",
      "煤电之城",
      "fx"
    ],
    "tagline": "玉龙故乡，海棠山摩崖与蒙古贞风情",
    "heroImageKey": "city_fuxin",
    "bestSeason": "4-10月",
    "hub": "无民航机场，最近沈阳桃仙机场 / 阜新站、阜新南站",
    "areas": [
      {
        "id": "center",
        "name": "海州-解放广场片区",
        "hint": "市中心商圈，海州露天矿国家矿山公园可乘公交"
      },
      {
        "id": "scenic",
        "name": "海棠山片区",
        "hint": "阜新蒙古族自治县，市区打车约40分钟"
      }
    ]
  },
  {
    "id": "liaoyang",
    "name": "辽阳",
    "province": "辽宁",
    "aliases": [
      "辽阳",
      "襄平",
      "ly"
    ],
    "tagline": "东北第一城，千年白塔与汉魏壁画",
    "heroImageKey": "city_liaoyang",
    "bestSeason": "4-10月",
    "hub": "无民航机场，最近沈阳桃仙机场 / 辽阳站",
    "areas": [
      {
        "id": "oldtown",
        "name": "白塔-中华广场片区",
        "hint": "白塔区市中心，辽阳白塔步行可达"
      },
      {
        "id": "scenic",
        "name": "东京城-壁画墓片区",
        "hint": "太子河区，汉魏壁画墓需打车前往"
      }
    ]
  },
  {
    "id": "panjin",
    "name": "盘锦",
    "province": "辽宁",
    "aliases": [
      "盘锦",
      "鹤乡",
      "pj"
    ],
    "tagline": "湿地之都，红海滩与河蟹稻香",
    "heroImageKey": "city_panjin",
    "bestSeason": "5-10月（9-10月红海滩最艳）",
    "hub": "无民航机场，最近沈阳桃仙机场 / 盘锦站、盘锦北站",
    "areas": [
      {
        "id": "center",
        "name": "兴隆台-市府片区",
        "hint": "市中心商圈，配套成熟"
      },
      {
        "id": "scenic",
        "name": "红海滩片区",
        "hint": "大洼区红海滩风景廊道，市区打车约40分钟"
      }
    ]
  },
  {
    "id": "tieling",
    "name": "铁岭",
    "province": "辽宁",
    "aliases": [
      "铁岭",
      "小品之乡",
      "tl"
    ],
    "tagline": "快乐之都，象牙山乡村爱情与火勺香",
    "heroImageKey": "city_tieling",
    "bestSeason": "4-10月",
    "hub": "无民航机场，最近沈阳桃仙机场 / 铁岭站、铁岭西站",
    "areas": [
      {
        "id": "center",
        "name": "银州-银冈书院片区",
        "hint": "银州区市中心，银冈书院步行可达"
      },
      {
        "id": "scenic",
        "name": "象牙山片区",
        "hint": "开原市象牙山，市区打车约1小时"
      }
    ]
  },
  {
    "id": "chaoyang",
    "name": "朝阳",
    "province": "辽宁",
    "aliases": [
      "朝阳",
      "龙城",
      "cy"
    ],
    "tagline": "三燕古都，红山文化曙光与北塔佛光",
    "heroImageKey": "city_chaoyang",
    "bestSeason": "4-10月",
    "hub": "朝阳机场 / 朝阳站、辽宁朝阳站",
    "areas": [
      {
        "id": "center",
        "name": "双塔-北塔片区",
        "hint": "双塔区市中心，朝阳北塔步行可达"
      },
      {
        "id": "scenic",
        "name": "牛河梁片区",
        "hint": "凌源市牛河梁遗址，市区打车约1小时"
      }
    ]
  },
  {
    "id": "huludao",
    "name": "葫芦岛",
    "province": "辽宁",
    "aliases": [
      "葫芦岛",
      "关外第一市",
      "hld"
    ],
    "tagline": "关外第一市，兴城古城与龙湾海滨",
    "heroImageKey": "city_huludao",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近锦州湾机场 / 葫芦岛站、葫芦岛北站",
    "areas": [
      {
        "id": "scenic",
        "name": "龙湾海滨片区",
        "hint": "龙港区龙湾海滨，市区打车约20分钟"
      },
      {
        "id": "oldtown",
        "name": "兴城古城片区",
        "hint": "兴城市，市区乘客运/打车约40分钟"
      }
    ]
  },
  {
    "id": "changchun",
    "name": "长春",
    "province": "吉林",
    "aliases": [
      "长春",
      "北国春城",
      "cc"
    ],
    "tagline": "汽车之城与电影摇篮，伪满遗迹与净月林海",
    "heroImageKey": "city_changchun",
    "bestSeason": "5-10月",
    "hub": "长春龙嘉国际机场 / 长春站、长春西站",
    "areas": [
      {
        "id": "center",
        "name": "人民广场-红旗街片区",
        "hint": "地铁1号线人民广场站，红旗街这有山可乘公交"
      },
      {
        "id": "scenic",
        "name": "净月潭片区",
        "hint": "地铁3号线净月潭站，市区东南"
      }
    ]
  },
  {
    "id": "jilin",
    "name": "吉林",
    "province": "吉林",
    "aliases": [
      "吉林",
      "江城",
      "jl"
    ],
    "tagline": "雾凇之都，松花江畔的北国江城",
    "heroImageKey": "city_jilin",
    "bestSeason": "12-2月（雾凇）、6-9月",
    "hub": "无民航机场，最近长春龙嘉机场 / 吉林站",
    "areas": [
      {
        "id": "center",
        "name": "松江中路-北山片区",
        "hint": "船营区市中心，松花江畔步行可达"
      },
      {
        "id": "scenic",
        "name": "松花湖-雾凇岛片区",
        "hint": "雾凇岛在乌拉街，市区打车约1小时"
      }
    ]
  },
  {
    "id": "siping",
    "name": "四平",
    "province": "吉林",
    "aliases": [
      "四平",
      "英雄城",
      "sp"
    ],
    "tagline": "英雄之城，四战四平纪念地与熏肉大饼之乡",
    "heroImageKey": "city_siping",
    "bestSeason": "4-10月",
    "hub": "无民航机场，最近长春龙嘉机场 / 四平站、四平东站",
    "areas": [
      {
        "id": "center",
        "name": "铁西-英雄广场片区",
        "hint": "市中心商圈，四平战役纪念馆可乘公交"
      },
      {
        "id": "scenic",
        "name": "叶赫片区",
        "hint": "叶赫那拉城在铁东区叶赫镇，市区打车约1小时"
      }
    ]
  },
  {
    "id": "liaoyuan",
    "name": "辽源",
    "province": "吉林",
    "aliases": [
      "辽源",
      "鹿乡",
      "ly"
    ],
    "tagline": "中国梅花鹿之乡，龙首山与东丰鹿韵",
    "heroImageKey": "city_liaoyuan",
    "bestSeason": "4-10月",
    "hub": "无民航机场，最近长春龙嘉机场 / 辽源站",
    "areas": [
      {
        "id": "center",
        "name": "龙山-龙首山片区",
        "hint": "龙山区市中心，龙首山步行可达"
      },
      {
        "id": "scenic",
        "name": "东丰-鴜鹭湖片区",
        "hint": "东丰县梅花鹿之乡，市区打车约40分钟"
      }
    ]
  },
  {
    "id": "tonghua",
    "name": "通化",
    "province": "吉林",
    "aliases": [
      "通化",
      "山城",
      "th"
    ],
    "tagline": "长白山门户，高句丽世遗与山葡萄酒之乡",
    "heroImageKey": "city_tonghua",
    "bestSeason": "5-10月",
    "hub": "通化三源浦机场 / 通化站、通化西站",
    "areas": [
      {
        "id": "center",
        "name": "东昌-浑江片区",
        "hint": "东昌区市中心，浑江畔步行可达"
      },
      {
        "id": "scenic",
        "name": "集安片区",
        "hint": "集安市高句丽遗址，市区乘客运约1.5小时"
      }
    ]
  },
  {
    "id": "baishan",
    "name": "白山",
    "province": "吉林",
    "aliases": [
      "白山",
      "长白山之城",
      "bs"
    ],
    "tagline": "长白山西坡门户，林海雪原与矿泉之城",
    "heroImageKey": "city_baishan",
    "bestSeason": "6-9月、12-2月",
    "hub": "长白山机场 / 白山站、松江河站",
    "areas": [
      {
        "id": "center",
        "name": "浑江-市区片区",
        "hint": "浑江区市中心，配套成熟"
      },
      {
        "id": "scenic",
        "name": "长白山西坡-抚松片区",
        "hint": "抚松县松江河镇，长白山西坡集散地"
      }
    ]
  },
  {
    "id": "songyuan",
    "name": "松原",
    "province": "吉林",
    "aliases": [
      "松原",
      "查干湖之城",
      "sy"
    ],
    "tagline": "查干湖冬捕之乡，郭尔罗斯草原与全鱼宴",
    "heroImageKey": "city_songyuan",
    "bestSeason": "6-9月、12-1月（冬捕）",
    "hub": "松原查干湖机场 / 松原站",
    "areas": [
      {
        "id": "center",
        "name": "宁江-松花江片区",
        "hint": "宁江区市中心，松花江畔步行可达"
      },
      {
        "id": "scenic",
        "name": "查干湖片区",
        "hint": "前郭尔罗斯蒙古族自治县查干湖，市区打车约40分钟"
      }
    ]
  },
  {
    "id": "baicheng",
    "name": "白城",
    "province": "吉林",
    "aliases": [
      "白城",
      "鹤乡",
      "bc"
    ],
    "tagline": "向海湿地鹤舞，绿豆之乡与草原风光",
    "heroImageKey": "city_baicheng",
    "bestSeason": "5-10月",
    "hub": "白城长安机场 / 白城站",
    "areas": [
      {
        "id": "center",
        "name": "洮北-市区片区",
        "hint": "洮北区市中心，配套成熟"
      },
      {
        "id": "scenic",
        "name": "向海-莫莫格片区",
        "hint": "通榆县向海、镇赉县莫莫格，市区打车约1小时"
      }
    ]
  },
  {
    "id": "yanbian",
    "name": "延边州",
    "province": "吉林",
    "aliases": [
      "延边",
      "延吉",
      "yb"
    ],
    "tagline": "朝鲜族风情之都，长白山北坡与延吉冷面",
    "heroImageKey": "city_yanbian",
    "bestSeason": "6-9月、12-2月",
    "hub": "延吉朝阳川国际机场 / 延吉站、延吉西站",
    "areas": [
      {
        "id": "center",
        "name": "延吉-布尔哈通河片区",
        "hint": "延吉市中心，朝鲜族民俗园可乘公交"
      },
      {
        "id": "scenic",
        "name": "长白山北坡-安图片区",
        "hint": "安图县二道白河镇，长白山北坡集散地"
      }
    ]
  },
  {
    "id": "harbin",
    "name": "哈尔滨",
    "province": "黑龙江",
    "aliases": [
      "哈尔滨",
      "冰城",
      "heb"
    ],
    "tagline": "东方莫斯科，冰雪大世界与中央大街欧陆风情",
    "heroImageKey": "city_harbin",
    "bestSeason": "12-2月（冰雪）、6-8月",
    "hub": "哈尔滨太平国际机场 / 哈尔滨站、哈尔滨西站",
    "areas": [
      {
        "id": "center",
        "name": "中央大街-索菲亚片区",
        "hint": "道里区中央大街步行街，索菲亚教堂步行可达"
      },
      {
        "id": "scenic",
        "name": "太阳岛-冰雪大世界片区",
        "hint": "松北区，地铁2号线太阳岛站"
      }
    ]
  },
  {
    "id": "qiqihar",
    "name": "齐齐哈尔",
    "province": "黑龙江",
    "aliases": [
      "齐齐哈尔",
      "鹤城",
      "qqhe"
    ],
    "tagline": "丹顶鹤故乡，扎龙湿地与烤肉之城",
    "heroImageKey": "city_qiqihar",
    "bestSeason": "5-10月",
    "hub": "齐齐哈尔三家子机场 / 齐齐哈尔站、齐齐哈尔南站",
    "areas": [
      {
        "id": "center",
        "name": "龙沙-中环片区",
        "hint": "龙沙区市中心，龙沙公园步行可达"
      },
      {
        "id": "scenic",
        "name": "扎龙片区",
        "hint": "扎龙自然保护区，市区打车约40分钟"
      }
    ]
  },
  {
    "id": "jixi",
    "name": "鸡西",
    "province": "黑龙江",
    "aliases": [
      "鸡西",
      "煤城",
      "jx"
    ],
    "tagline": "兴凯湖畔，大白鱼之乡与虎头要塞",
    "heroImageKey": "city_jixi",
    "bestSeason": "5-10月",
    "hub": "鸡西兴凯湖机场 / 鸡西站、鸡西西站",
    "areas": [
      {
        "id": "center",
        "name": "鸡冠-市区片区",
        "hint": "鸡冠区市中心，配套成熟"
      },
      {
        "id": "scenic",
        "name": "兴凯湖-虎林片区",
        "hint": "密山兴凯湖、虎林虎头，市区乘客运约1.5小时"
      }
    ]
  },
  {
    "id": "hegang",
    "name": "鹤岗",
    "province": "黑龙江",
    "aliases": [
      "鹤岗",
      "煤城",
      "hg"
    ],
    "tagline": "黑龙江畔煤城，矿山记忆与界江风光",
    "heroImageKey": "city_hegang",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近佳木斯东郊机场 / 鹤岗站",
    "areas": [
      {
        "id": "center",
        "name": "向阳-市区片区",
        "hint": "向阳区市中心，配套成熟"
      },
      {
        "id": "scenic",
        "name": "名山-黑龙江片区",
        "hint": "萝北县名山镇，黑龙江畔，市区打车约1小时"
      }
    ]
  },
  {
    "id": "shuangyashan",
    "name": "双鸭山",
    "province": "黑龙江",
    "aliases": [
      "双鸭山",
      "煤城",
      "sys"
    ],
    "tagline": "安邦河畔，湿地煤城与北大荒粮仓",
    "heroImageKey": "city_shuangyashan",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近佳木斯东郊机场 / 双鸭山站",
    "areas": [
      {
        "id": "center",
        "name": "尖山-市区片区",
        "hint": "尖山区市中心，配套成熟"
      },
      {
        "id": "scenic",
        "name": "安邦河片区",
        "hint": "集贤县安邦河湿地，市区打车约40分钟"
      }
    ]
  },
  {
    "id": "daqing",
    "name": "大庆",
    "province": "黑龙江",
    "aliases": [
      "大庆",
      "油城",
      "dq"
    ],
    "tagline": "石油之城，铁人精神与百湖湿地",
    "heroImageKey": "city_daqing",
    "bestSeason": "5-10月",
    "hub": "大庆萨尔图机场 / 大庆站、大庆西站、大庆东站",
    "areas": [
      {
        "id": "center",
        "name": "萨尔图-万达片区",
        "hint": "萨尔图区市中心，铁人纪念馆可乘公交"
      },
      {
        "id": "scenic",
        "name": "连环湖-当奈片区",
        "hint": "杜尔伯特蒙古族自治县连环湖，市区打车约1小时"
      }
    ]
  },
  {
    "id": "yichun_hlj",
    "name": "伊春",
    "province": "黑龙江",
    "aliases": [
      "伊春",
      "林都",
      "yc"
    ],
    "tagline": "祖国林都，小兴安岭红松故乡与蓝莓之乡",
    "heroImageKey": "city_yichun_hlj",
    "bestSeason": "6-9月、9-10月（秋色）",
    "hub": "伊春林都机场 / 伊春站",
    "areas": [
      {
        "id": "center",
        "name": "伊美-市区片区",
        "hint": "伊美区市中心，配套成熟"
      },
      {
        "id": "scenic",
        "name": "汤旺河-五营片区",
        "hint": "汤旺河林海奇石、五营国家森林公园，市区打车约1小时"
      }
    ]
  },
  {
    "id": "jiamusi",
    "name": "佳木斯",
    "province": "黑龙江",
    "aliases": [
      "佳木斯",
      "三江之城",
      "jms"
    ],
    "tagline": "三江平原腹地，黑瞎子岛与抚远鲟鳇鱼",
    "heroImageKey": "city_jiamusi",
    "bestSeason": "5-10月",
    "hub": "佳木斯东郊机场 / 佳木斯站",
    "areas": [
      {
        "id": "center",
        "name": "向阳-松花江片区",
        "hint": "向阳区市中心，松花江畔步行可达"
      },
      {
        "id": "scenic",
        "name": "抚远-同江片区",
        "hint": "抚远黑瞎子岛、同江三江口，市区乘客运约2小时"
      }
    ]
  },
  {
    "id": "qitaihe",
    "name": "七台河",
    "province": "黑龙江",
    "aliases": [
      "七台河",
      "煤城",
      "qth"
    ],
    "tagline": "冬奥冠军之城，桃山湖与焦煤之都",
    "heroImageKey": "city_qitaihe",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近鸡西兴凯湖机场 / 七台河站、七台河西站",
    "areas": [
      {
        "id": "center",
        "name": "桃山-市区片区",
        "hint": "桃山区市中心，桃山湖步行可达"
      },
      {
        "id": "scenic",
        "name": "西大圈片区",
        "hint": "勃利县西大圈，市区打车约1小时"
      }
    ]
  },
  {
    "id": "mudanjiang",
    "name": "牡丹江",
    "province": "黑龙江",
    "aliases": [
      "牡丹江",
      "雪城",
      "mdj"
    ],
    "tagline": "镜泊湖与雪乡，林海雪原的北国雪城",
    "heroImageKey": "city_mudanjiang",
    "bestSeason": "6-9月、12-2月（雪乡）",
    "hub": "牡丹江海浪国际机场 / 牡丹江站",
    "areas": [
      {
        "id": "center",
        "name": "东安-市区片区",
        "hint": "东安区市中心，配套成熟"
      },
      {
        "id": "scenic",
        "name": "镜泊湖-雪乡片区",
        "hint": "宁安镜泊湖、海林雪乡，市区乘客运约1.5小时"
      }
    ]
  },
  {
    "id": "heihe",
    "name": "黑河",
    "province": "黑龙江",
    "aliases": [
      "黑河",
      "中俄双子城",
      "hh"
    ],
    "tagline": "中俄边境双子城，五大连池与瑷珲历史",
    "heroImageKey": "city_heihe",
    "bestSeason": "5-10月",
    "hub": "黑河瑷珲机场 / 黑河站",
    "areas": [
      {
        "id": "center",
        "name": "爱辉-黑龙江畔片区",
        "hint": "爱辉区市中心，黑龙江畔可眺望俄罗斯"
      },
      {
        "id": "scenic",
        "name": "五大连池片区",
        "hint": "五大连池市，市区乘客运约1.5小时"
      }
    ]
  },
  {
    "id": "suihua",
    "name": "绥化",
    "province": "黑龙江",
    "aliases": [
      "绥化",
      "北林",
      "sh"
    ],
    "tagline": "寒地黑土粮仓，庆安大米与鲜食玉米之乡",
    "heroImageKey": "city_suihua",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近哈尔滨太平机场 / 绥化站",
    "areas": [
      {
        "id": "center",
        "name": "北林-市区片区",
        "hint": "北林区市中心，配套成熟"
      },
      {
        "id": "scenic",
        "name": "望奎-庆安片区",
        "hint": "望奎林枫故居、庆安绿色稻田，市区打车约40分钟"
      }
    ]
  },
  {
    "id": "daxinganling",
    "name": "大兴安岭地区",
    "province": "黑龙江",
    "aliases": [
      "大兴安岭",
      "加格达奇",
      "dxal"
    ],
    "tagline": "神州北极，漠河北极村与林海雪原",
    "heroImageKey": "city_daxinganling",
    "bestSeason": "6-8月、12-2月（极光冰雪）",
    "hub": "加格达奇嘎仙机场 / 加格达奇站、漠河古莲机场",
    "areas": [
      {
        "id": "center",
        "name": "加格达奇-市区片区",
        "hint": "地区行署驻地加格达奇，配套成熟"
      },
      {
        "id": "scenic",
        "name": "漠河-北极村片区",
        "hint": "漠河市北极村，加格达奇乘客运/火车约4小时"
      }
    ]
  },
  {
    "id": "wuxi",
    "name": "无锡",
    "province": "江苏",
    "aliases": [
      "无锡",
      "梁溪",
      "wx"
    ],
    "tagline": "太湖佳绝处，运河水乡的甜鲜江南",
    "heroImageKey": "city_wuxi",
    "bestSeason": "3-5月、9-11月",
    "hub": "苏南硕放国际机场 / 无锡站",
    "areas": [
      {
        "id": "center",
        "name": "崇安寺·南长街片区",
        "hint": "地铁1/2号线三阳广场站，南长街·清名桥古运河步行可达"
      },
      {
        "id": "scenic",
        "name": "鼋头渚·太湖片区",
        "hint": "滨湖区，鼋头渚距市区约30分钟车程，春季有赏樱专线"
      }
    ]
  },
  {
    "id": "xuzhou",
    "name": "徐州",
    "province": "江苏",
    "aliases": [
      "徐州",
      "彭城",
      "xz"
    ],
    "tagline": "两汉文化发源地，云龙湖畔的豪迈彭城",
    "heroImageKey": "city_xuzhou",
    "bestSeason": "4-5月、9-10月",
    "hub": "徐州观音国际机场 / 徐州东站",
    "areas": [
      {
        "id": "center",
        "name": "彭城广场·户部山片区",
        "hint": "地铁1/2号线彭城广场站，户部山古民居步行可达"
      },
      {
        "id": "scenic",
        "name": "云龙湖片区",
        "hint": "泉山区，云龙湖风景区环湖步道，距市中心约15分钟车程"
      }
    ]
  },
  {
    "id": "changzhou",
    "name": "常州",
    "province": "江苏",
    "aliases": [
      "常州",
      "龙城",
      "cz"
    ],
    "tagline": "恐龙主题乐园之都，江南智造名城",
    "heroImageKey": "city_changzhou",
    "bestSeason": "4-5月、9-10月",
    "hub": "常州奔牛国际机场 / 常州站",
    "areas": [
      {
        "id": "center",
        "name": "南大街·文化宫片区",
        "hint": "地铁1/2号线文化宫站，南大街商圈步行可达"
      },
      {
        "id": "scenic",
        "name": "环球恐龙城片区",
        "hint": "新北区，中华恐龙园距市中心约20分钟车程"
      }
    ]
  },
  {
    "id": "nantong",
    "name": "南通",
    "province": "江苏",
    "aliases": [
      "南通",
      "静海",
      "nt"
    ],
    "tagline": "中国近代第一城，濠河环绕的江海门户",
    "heroImageKey": "city_nantong",
    "bestSeason": "4-5月、9-10月",
    "hub": "南通兴东国际机场 / 南通站",
    "areas": [
      {
        "id": "center",
        "name": "南大街·环西文化广场片区",
        "hint": "公交/打车至南大街商圈，濠河风景区环抱市中心"
      },
      {
        "id": "scenic",
        "name": "狼山片区",
        "hint": "崇川区，狼山风景区距市中心约20分钟车程"
      }
    ]
  },
  {
    "id": "lianyungang",
    "name": "连云港",
    "province": "江苏",
    "aliases": [
      "连云港",
      "海州",
      "lyg"
    ],
    "tagline": "孙悟空老家花果山，黄海之滨的山海港城",
    "heroImageKey": "city_lianyungang",
    "bestSeason": "5-10月",
    "hub": "连云港花果山国际机场 / 连云港站",
    "areas": [
      {
        "id": "center",
        "name": "民主路老街·苏宁广场片区",
        "hint": "海州区，民主路老街步行可达，公交/打车至苏宁广场"
      },
      {
        "id": "scenic",
        "name": "花果山·连岛片区",
        "hint": "花果山距市区约30分钟车程，连岛海滨需打车约40分钟"
      }
    ]
  },
  {
    "id": "huaian",
    "name": "淮安",
    "province": "江苏",
    "aliases": [
      "淮安",
      "淮阴",
      "ha"
    ],
    "tagline": "运河之都淮扬菜之乡，伟人故里",
    "heroImageKey": "city_huaian",
    "bestSeason": "4-5月、9-10月",
    "hub": "淮安涟水国际机场 / 淮安东站",
    "areas": [
      {
        "id": "center",
        "name": "淮海广场·里运河片区",
        "hint": "淮安区/清江浦区，里运河文化长廊夜景步行可达"
      },
      {
        "id": "oldtown",
        "name": "河下古镇片区",
        "hint": "淮安区河下古镇，距市中心约20分钟车程"
      }
    ]
  },
  {
    "id": "yancheng",
    "name": "盐城",
    "province": "江苏",
    "aliases": [
      "盐城",
      "盐渎",
      "yc"
    ],
    "tagline": "东方湿地之都，麋鹿丹顶鹤的家园",
    "heroImageKey": "city_yancheng",
    "bestSeason": "4-5月、9-11月",
    "hub": "盐城南洋国际机场 / 盐城站",
    "areas": [
      {
        "id": "center",
        "name": "建军路·聚龙湖片区",
        "hint": "亭湖区/盐都区，建军路商圈与聚龙湖公园步行可达"
      },
      {
        "id": "scenic",
        "name": "大丰麋鹿·荷兰花海片区",
        "hint": "大丰区，中华麋鹿园与荷兰花海距市区约40分钟车程"
      }
    ]
  },
  {
    "id": "yangzhou",
    "name": "扬州",
    "province": "江苏",
    "aliases": [
      "扬州",
      "广陵",
      "yz"
    ],
    "tagline": "烟花三月下扬州，瘦西湖与早茶之都",
    "heroImageKey": "city_yangzhou",
    "bestSeason": "3-5月、9-10月",
    "hub": "扬州泰州国际机场 / 扬州东站",
    "areas": [
      {
        "id": "center",
        "name": "东关街·个园片区",
        "hint": "广陵区，东关街历史街区步行可达，个园坐落其间"
      },
      {
        "id": "scenic",
        "name": "瘦西湖片区",
        "hint": "邗江区，瘦西湖风景区距市中心约15分钟车程"
      }
    ]
  },
  {
    "id": "zhenjiang",
    "name": "镇江",
    "province": "江苏",
    "aliases": [
      "镇江",
      "京口",
      "zj"
    ],
    "tagline": "城市山林，醋香与三国传说交织",
    "heroImageKey": "city_zhenjiang",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近南京禄口机场 / 镇江站",
    "areas": [
      {
        "id": "center",
        "name": "大市口·西津渡片区",
        "hint": "京口区/润州区，西津渡历史街区步行可达"
      },
      {
        "id": "scenic",
        "name": "金山·焦山片区",
        "hint": "金山风景区距市中心约15分钟车程，焦山需打车约25分钟"
      }
    ]
  },
  {
    "id": "taizhou_js",
    "name": "泰州",
    "province": "江苏",
    "aliases": [
      "泰州",
      "海陵",
      "tz"
    ],
    "tagline": "水城慢生活，早茶与溱湖湿地",
    "heroImageKey": "city_taizhou_js",
    "bestSeason": "4-5月、9-10月",
    "hub": "扬州泰州国际机场 / 泰州站",
    "areas": [
      {
        "id": "center",
        "name": "凤城河·坡子街片区",
        "hint": "海陵区，凤城河风景区与坡子街商圈步行可达"
      },
      {
        "id": "scenic",
        "name": "溱湖片区",
        "hint": "姜堰区，溱湖国家湿地公园距市区约30分钟车程"
      }
    ]
  },
  {
    "id": "suqian",
    "name": "宿迁",
    "province": "江苏",
    "aliases": [
      "宿迁",
      "下相",
      "sq"
    ],
    "tagline": "西楚霸王故里，酒都与骆马湖",
    "heroImageKey": "city_suqian",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近徐州观音机场 / 宿迁站",
    "areas": [
      {
        "id": "center",
        "name": "项王故里·宝龙广场片区",
        "hint": "宿城区，项王故里景区与宝龙广场步行可达"
      },
      {
        "id": "scenic",
        "name": "三台山·骆马湖片区",
        "hint": "三台山国家森林公园距市中心约20分钟车程"
      }
    ]
  },
  {
    "id": "ningbo",
    "name": "宁波",
    "province": "浙江",
    "aliases": [
      "宁波",
      "甬城",
      "nb"
    ],
    "tagline": "书藏古今港通天下，海鲜与汤圆的甬城",
    "heroImageKey": "city_ningbo",
    "bestSeason": "4-5月、9-11月",
    "hub": "宁波栎社国际机场 / 宁波站",
    "areas": [
      {
        "id": "center",
        "name": "天一阁·月湖·老外滩片区",
        "hint": "地铁1/2号线鼓楼站，天一阁·月湖步行可达，老外滩夜景宜傍晚"
      },
      {
        "id": "scenic",
        "name": "溪口雪窦山·东钱湖片区",
        "hint": "奉化溪口距市区约40分钟车程，东钱湖环湖适合骑行"
      }
    ]
  },
  {
    "id": "wenzhou",
    "name": "温州",
    "province": "浙江",
    "aliases": [
      "温州",
      "鹿城",
      "wz"
    ],
    "tagline": "东南山水甲天下，雁荡奇峰与瓯越鲜味",
    "heroImageKey": "city_wenzhou",
    "bestSeason": "4-5月、9-11月",
    "hub": "温州龙湾国际机场 / 温州南站",
    "areas": [
      {
        "id": "center",
        "name": "五马街·禅街片区",
        "hint": "鹿城区老城核心，五马街步行街，江心屿需轮渡约10分钟"
      },
      {
        "id": "scenic",
        "name": "雁荡山片区",
        "hint": "乐清市雁荡镇，距市区约1小时车程，灵峰夜景不可错过"
      }
    ]
  },
  {
    "id": "jiaxing",
    "name": "嘉兴",
    "province": "浙江",
    "aliases": [
      "嘉兴",
      "禾城",
      "jx"
    ],
    "tagline": "红船起航地，水乡古镇与粽香嘉兴",
    "heroImageKey": "city_jiaxing",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近杭州萧山国际机场 / 嘉兴南站",
    "areas": [
      {
        "id": "center",
        "name": "南湖·月河历史街区片区",
        "hint": "南湖区核心，南湖革命纪念馆免费，月河老街夜游宜傍晚"
      },
      {
        "id": "scenic",
        "name": "乌镇·西塘古镇片区",
        "hint": "桐乡乌镇/嘉善西塘距市区约40-60分钟车程，建议住西栅看夜景"
      }
    ]
  },
  {
    "id": "huzhou",
    "name": "湖州",
    "province": "浙江",
    "aliases": [
      "湖州",
      "吴兴",
      "huz"
    ],
    "tagline": "太湖之滨笔墨江南，南浔丝韵与莫干山色",
    "heroImageKey": "city_huzhou",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近杭州萧山国际机场 / 湖州站",
    "areas": [
      {
        "id": "center",
        "name": "衣裳街·小西街片区",
        "hint": "吴兴区老城核心，衣裳街历史文化街区步行可达，太湖月亮酒店在度假区"
      },
      {
        "id": "scenic",
        "name": "南浔古镇·莫干山片区",
        "hint": "南浔距市区约40分钟，德清莫干山约1小时车程，民宿群宜住一晚"
      }
    ]
  },
  {
    "id": "shaoxing",
    "name": "绍兴",
    "province": "浙江",
    "aliases": [
      "绍兴",
      "越州",
      "sx"
    ],
    "tagline": "鲁迅故里黄酒飘香，鉴湖越水的名士之乡",
    "heroImageKey": "city_shaoxing",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近杭州萧山国际机场 / 绍兴北站",
    "areas": [
      {
        "id": "center",
        "name": "鲁迅故里·仓桥直街片区",
        "hint": "越城区老城核心，鲁迅故里免费，仓桥直街夜游宜傍晚"
      },
      {
        "id": "scenic",
        "name": "东湖·兰亭片区",
        "hint": "东湖距市区约20分钟车程，乌篷船体验最佳，兰亭在西南郊"
      }
    ]
  },
  {
    "id": "jinhua",
    "name": "金华",
    "province": "浙江",
    "aliases": [
      "金华",
      "婺州",
      "jh"
    ],
    "tagline": "婺州古韵火腿飘香，横店光影的浙中之心",
    "heroImageKey": "city_jinhua",
    "bestSeason": "4-5月、9-11月",
    "hub": "义乌机场 / 金华站",
    "areas": [
      {
        "id": "center",
        "name": "古子城·八咏楼片区",
        "hint": "婺城区老城核心，古子城历史街区步行可达，八咏楼李清照题诗处"
      },
      {
        "id": "scenic",
        "name": "横店影视城·双龙洞片区",
        "hint": "东阳横店距市区约1小时，双龙洞在北郊约30分钟车程"
      }
    ]
  },
  {
    "id": "quzhou",
    "name": "衢州",
    "province": "浙江",
    "aliases": [
      "衢州",
      "柯城",
      "qz"
    ],
    "tagline": "南孔圣地江郎奇峰，三头一掌的辣味衢州",
    "heroImageKey": "city_quzhou",
    "bestSeason": "4-5月、9-11月",
    "hub": "衢州机场 / 衢州站",
    "areas": [
      {
        "id": "center",
        "name": "水亭门·孔庙片区",
        "hint": "柯城区老城核心，水亭门历史街区与孔氏南宗家庙步行可达"
      },
      {
        "id": "scenic",
        "name": "江郎山·根宫佛国片区",
        "hint": "江山江郎山距市区约1小时，开化根宫佛国约1.5小时车程"
      }
    ]
  },
  {
    "id": "zhoushan",
    "name": "舟山",
    "province": "浙江",
    "aliases": [
      "舟山",
      "定海",
      "zs"
    ],
    "tagline": "海天佛国渔港海鲜，千岛之城的观音道场",
    "heroImageKey": "city_zhoushan",
    "bestSeason": "5-10月",
    "hub": "舟山普陀山机场 / 无铁路，最近宁波站",
    "areas": [
      {
        "id": "center",
        "name": "定海古城·沈家门渔港片区",
        "hint": "定海老城区与沈家门夜排档，沈家门滨港路海鲜夜市宜傍晚"
      },
      {
        "id": "scenic",
        "name": "普陀山·朱家尖片区",
        "hint": "普陀山需从朱家尖蜈蚣峙码头乘船约15分钟，建议早班船上岛"
      }
    ]
  },
  {
    "id": "taizhou_zj",
    "name": "台州",
    "province": "浙江",
    "aliases": [
      "台州",
      "椒江",
      "tz"
    ],
    "tagline": "山海台州，天台山佛宗道源神仙居仙境",
    "heroImageKey": "city_taizhou_zj",
    "bestSeason": "4-5月、9-11月",
    "hub": "台州路桥机场 / 台州站",
    "areas": [
      {
        "id": "center",
        "name": "椒江·海门老街片区",
        "hint": "椒江区核心，海门老街历史街区步行可达，临海紫阳街在西北郊"
      },
      {
        "id": "scenic",
        "name": "天台山·神仙居片区",
        "hint": "天台县天台山距市区约1小时，仙居神仙居约1.5小时车程"
      }
    ]
  },
  {
    "id": "lishui",
    "name": "丽水",
    "province": "浙江",
    "aliases": [
      "丽水",
      "莲都",
      "ls"
    ],
    "tagline": "秀山丽水浙江绿谷，仙都奇峰与瓯江帆影",
    "heroImageKey": "city_lishui",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近温州龙湾国际机场 / 丽水站",
    "areas": [
      {
        "id": "center",
        "name": "莲都·瓯江片区",
        "hint": "莲都区核心，瓯江畔漫步，古堰画乡在西南郊约30分钟车程"
      },
      {
        "id": "scenic",
        "name": "缙云仙都·云和梯田片区",
        "hint": "缙云仙都距市区约40分钟，云和梯田约1.5小时车程，宜清晨看云海"
      }
    ]
  },
  {
    "id": "hefei",
    "name": "合肥",
    "province": "安徽",
    "aliases": [
      "合肥",
      "庐州",
      "hf"
    ],
    "tagline": "三国故地包公家乡，科创名城的庐州风味",
    "heroImageKey": "city_hefei",
    "bestSeason": "4-5月、9-11月",
    "hub": "合肥新桥国际机场 / 合肥南站",
    "areas": [
      {
        "id": "center",
        "name": "淮河路步行街·包公园片区",
        "hint": "地铁1/2号线大东门站，淮河路步行街与包公园步行可达"
      },
      {
        "id": "scenic",
        "name": "三河古镇片区",
        "hint": "肥西三河古镇距市区约1小时车程，水乡古镇宜半日游"
      }
    ]
  },
  {
    "id": "wuhu",
    "name": "芜湖",
    "province": "安徽",
    "aliases": [
      "芜湖",
      "江城",
      "wh"
    ],
    "tagline": "长江巨埠皖之中坚，方特欢乐与虾籽面",
    "heroImageKey": "city_wuhu",
    "bestSeason": "4-5月、9-11月",
    "hub": "芜湖宣州机场 / 芜湖站",
    "areas": [
      {
        "id": "center",
        "name": "中山路步行街·镜湖片区",
        "hint": "镜湖区核心，中山路步行街与镜湖公园步行可达"
      },
      {
        "id": "scenic",
        "name": "方特旅游区片区",
        "hint": "鸠江区方特距市中心约30分钟车程，主题乐园宜全天"
      }
    ]
  },
  {
    "id": "bengbu",
    "name": "蚌埠",
    "province": "安徽",
    "aliases": [
      "蚌埠",
      "珠城",
      "bb"
    ],
    "tagline": "淮河明珠火车拉来的城市，龙子湖光",
    "heroImageKey": "city_bengbu",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近合肥新桥国际机场 / 蚌埠南站",
    "areas": [
      {
        "id": "center",
        "name": "淮河路·百货大楼片区",
        "hint": "蚌山区核心，淮河路商圈，蚂虾街夜市宜傍晚"
      },
      {
        "id": "scenic",
        "name": "龙子湖片区",
        "hint": "龙子湖风景区环湖步道，南北分界线标志在湖畔"
      }
    ]
  },
  {
    "id": "huainan",
    "name": "淮南",
    "province": "安徽",
    "aliases": [
      "淮南",
      "舜耕",
      "hn"
    ],
    "tagline": "豆腐故里能源之城，八公山与牛肉汤",
    "heroImageKey": "city_huainan",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近合肥新桥国际机场 / 淮南南站",
    "areas": [
      {
        "id": "center",
        "name": "田家庵·商贸文化广场片区",
        "hint": "田家庵区核心，商贸文化广场商圈，牛肉汤店遍布街巷"
      },
      {
        "id": "scenic",
        "name": "八公山·寿县古城片区",
        "hint": "八公山距市区约30分钟，寿县古城约40分钟车程"
      }
    ]
  },
  {
    "id": "maanshan",
    "name": "马鞍山",
    "province": "安徽",
    "aliases": [
      "马鞍山",
      "钢城",
      "mas"
    ],
    "tagline": "诗仙终老之地，采石矶与长江钢城",
    "heroImageKey": "city_maanshan",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近南京禄口国际机场 / 马鞍山东站",
    "areas": [
      {
        "id": "center",
        "name": "雨山湖·湖南路片区",
        "hint": "花山区核心，雨山湖公园环湖步道，湖南路商圈步行可达"
      },
      {
        "id": "scenic",
        "name": "采石矶片区",
        "hint": "采石矶距市区约20分钟车程，长江三矶之首，太白楼在景区内"
      }
    ]
  },
  {
    "id": "huaibei",
    "name": "淮北",
    "province": "安徽",
    "aliases": [
      "淮北",
      "相城",
      "hb"
    ],
    "tagline": "运河故里能源之城，相山与隋唐运河",
    "heroImageKey": "city_huaibei",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近徐州观音国际机场 / 淮北站",
    "areas": [
      {
        "id": "center",
        "name": "相山·淮海路片区",
        "hint": "相山区核心，相山公园与淮海路商圈步行可达"
      },
      {
        "id": "scenic",
        "name": "隋唐运河古镇·临涣片区",
        "hint": "隋唐运河古镇在市区南郊，濉溪临涣古镇约40分钟车程"
      }
    ]
  },
  {
    "id": "tongling",
    "name": "铜陵",
    "province": "安徽",
    "aliases": [
      "铜陵",
      "铜都",
      "tl"
    ],
    "tagline": "中国古铜都，天井湖与长江工矿名城",
    "heroImageKey": "city_tongling",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近池州九华山机场 / 铜陵站",
    "areas": [
      {
        "id": "center",
        "name": "天井湖·长江路片区",
        "hint": "铜官区核心，天井湖公园环湖步道，长江路商圈步行可达"
      },
      {
        "id": "scenic",
        "name": "大通古镇片区",
        "hint": "郊区大通古镇距市区约30分钟车程，和悦洲需轮渡"
      }
    ]
  },
  {
    "id": "anqing",
    "name": "安庆",
    "province": "安徽",
    "aliases": [
      "安庆",
      "宜城",
      "aq"
    ],
    "tagline": "黄梅戏之乡，天柱山与长江古城",
    "heroImageKey": "city_anqing",
    "bestSeason": "4-5月、9-11月",
    "hub": "安庆天柱山机场 / 安庆站",
    "areas": [
      {
        "id": "center",
        "name": "迎江寺·倒扒狮街片区",
        "hint": "迎江区核心，倒扒狮历史文化街区，振风塔在长江畔"
      },
      {
        "id": "scenic",
        "name": "天柱山片区",
        "hint": "潜山天柱山距市区约1小时车程，世界地质公园宜全天"
      }
    ]
  },
  {
    "id": "huangshan",
    "name": "黄山",
    "province": "安徽",
    "aliases": [
      "黄山",
      "徽州",
      "hs"
    ],
    "tagline": "黄山归来不看岳，徽文化与臭鳜鱼毛豆腐",
    "heroImageKey": "city_huangshan",
    "bestSeason": "4-5月、9-11月",
    "hub": "黄山屯溪国际机场 / 黄山北站",
    "areas": [
      {
        "id": "center",
        "name": "屯溪老街·黎阳in巷片区",
        "hint": "屯溪区核心，屯溪老街与黎阳in巷隔江相望，夜游宜傍晚"
      },
      {
        "id": "scenic",
        "name": "黄山风景区·西递宏村片区",
        "hint": "黄山风景区距市区约1小时，黟县西递宏村约1.5小时车程"
      }
    ]
  },
  {
    "id": "chuzhou",
    "name": "滁州",
    "province": "安徽",
    "aliases": [
      "滁州",
      "涂中",
      "cz"
    ],
    "tagline": "醉翁亭记琅琊山，亭城与儒林外史",
    "heroImageKey": "city_chuzhou",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近南京禄口国际机场 / 滁州站",
    "areas": [
      {
        "id": "center",
        "name": "琅琊山·南湖片区",
        "hint": "琅琊区核心，琅琊山距市中心约15分钟车程，南湖公园漫步"
      },
      {
        "id": "scenic",
        "name": "凤阳小岗村片区",
        "hint": "凤阳小岗村距市区约1小时车程，大包干发源地"
      }
    ]
  },
  {
    "id": "fuyang",
    "name": "阜阳",
    "province": "安徽",
    "aliases": [
      "阜阳",
      "颍州",
      "fy"
    ],
    "tagline": "颍淮善郡，八里河与格拉条太和板面",
    "heroImageKey": "city_fuyang",
    "bestSeason": "4-5月、9-11月",
    "hub": "阜阳西关机场 / 阜阳西站",
    "areas": [
      {
        "id": "center",
        "name": "颍州西湖·清河路片区",
        "hint": "颍州区核心，清河路商圈，颍州西湖在城西"
      },
      {
        "id": "scenic",
        "name": "八里河片区",
        "hint": "颍上八里河距市区约1小时车程，水乡风景区宜全天"
      }
    ]
  },
  {
    "id": "suzhou_ah",
    "name": "宿州",
    "province": "安徽",
    "aliases": [
      "宿州",
      "埇桥",
      "sz"
    ],
    "tagline": "符离集烧鸡之乡，运河古城与奇石",
    "heroImageKey": "city_suzhou_ah",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近徐州观音国际机场 / 宿州东站",
    "areas": [
      {
        "id": "center",
        "name": "汴河·三角洲片区",
        "hint": "埇桥区核心，三角洲生态公园与新汴河景观带漫步"
      },
      {
        "id": "scenic",
        "name": "皇藏峪·灵璧片区",
        "hint": "萧县皇藏峪距市区约1小时，灵璧虞姬文化园约1小时车程"
      }
    ]
  },
  {
    "id": "luan",
    "name": "六安",
    "province": "安徽",
    "aliases": [
      "六安",
      "皋城",
      "la"
    ],
    "tagline": "大别山门户，天堂寨万佛湖与瓜片茶",
    "heroImageKey": "city_luan",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近合肥新桥国际机场 / 六安站",
    "areas": [
      {
        "id": "center",
        "name": "淠河·解放路片区",
        "hint": "金安区核心，解放路商圈，淠河景观带漫步"
      },
      {
        "id": "scenic",
        "name": "天堂寨·万佛湖片区",
        "hint": "金寨天堂寨距市区约2小时，舒城万佛湖约1.5小时车程"
      }
    ]
  },
  {
    "id": "bozhou",
    "name": "亳州",
    "province": "安徽",
    "aliases": [
      "亳州",
      "谯城",
      "bz"
    ],
    "tagline": "中华药都曹操故里，花戏楼与白酒",
    "heroImageKey": "city_bozhou",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近阜阳西关机场 / 亳州南站",
    "areas": [
      {
        "id": "center",
        "name": "花戏楼·北关历史街区片区",
        "hint": "谯城区核心，北关历史街区与花戏楼步行可达"
      },
      {
        "id": "scenic",
        "name": "曹操运兵道片区",
        "hint": "曹操地下运兵道在市区，华祖庵与药材市场在城郊"
      }
    ]
  },
  {
    "id": "chizhou",
    "name": "池州",
    "province": "安徽",
    "aliases": [
      "池州",
      "贵池",
      "cz"
    ],
    "tagline": "九华佛国，杏花村与秋浦河诗河",
    "heroImageKey": "city_chizhou",
    "bestSeason": "4-5月、9-11月",
    "hub": "池州九华山机场 / 池州站",
    "areas": [
      {
        "id": "center",
        "name": "杏花村·平天湖片区",
        "hint": "贵池区核心，杏花村与平天湖漫步，秋浦河在城郊"
      },
      {
        "id": "scenic",
        "name": "九华山片区",
        "hint": "青阳九华山距市区约1小时车程，佛教名山宜全天或住山上"
      }
    ]
  },
  {
    "id": "xuancheng",
    "name": "宣城",
    "province": "安徽",
    "aliases": [
      "宣城",
      "宣州",
      "xc"
    ],
    "tagline": "宣纸之乡，绩溪龙川与敬亭山诗山",
    "heroImageKey": "city_xuancheng",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近芜湖宣州机场 / 宣城站",
    "areas": [
      {
        "id": "center",
        "name": "敬亭山·府山广场片区",
        "hint": "宣州区核心，府山广场商圈，敬亭山距市中心约20分钟车程"
      },
      {
        "id": "scenic",
        "name": "绩溪龙川片区",
        "hint": "绩溪龙川距市区约1.5小时车程，徽文化古村落"
      }
    ]
  },
  {
    "id": "fuzhou",
    "name": "福州",
    "province": "福建",
    "aliases": [
      "福州",
      "榕城",
      "fz"
    ],
    "tagline": "三坊七巷半部近代史，榕城温泉与茉莉茶香",
    "heroImageKey": "city_fuzhou",
    "bestSeason": "3-5月、10-11月",
    "hub": "福州长乐国际机场 / 福州站、福州南站",
    "areas": [
      {
        "id": "center",
        "name": "三坊七巷-东街口片区",
        "hint": "地铁1号线东街口站，步行即达三坊七巷"
      },
      {
        "id": "scenic",
        "name": "鼓山-闽江片区",
        "hint": "地铁2号线鼓山站，鼓山缆车可登山俯瞰闽江"
      }
    ]
  },
  {
    "id": "xiamen",
    "name": "厦门",
    "province": "福建",
    "aliases": [
      "厦门",
      "鹭岛",
      "xm"
    ],
    "tagline": "鼓浪屿琴声与海滨骑楼，闽南慢生活之城",
    "heroImageKey": "city_xiamen",
    "bestSeason": "3-5月、9-11月",
    "hub": "厦门高崎国际机场 / 厦门站、厦门北站",
    "areas": [
      {
        "id": "oldtown",
        "name": "中山路-轮渡片区",
        "hint": "地铁1号线镇海路站，轮渡码头乘船赴鼓浪屿"
      },
      {
        "id": "scenic",
        "name": "环岛路-曾厝垵片区",
        "hint": "公交/打车沿环岛路，骑行看海最佳"
      }
    ]
  },
  {
    "id": "putian",
    "name": "莆田",
    "province": "福建",
    "aliases": [
      "莆田",
      "荔城",
      "pt"
    ],
    "tagline": "妈祖故里湄洲岛，兴化府卤面与荔枝之城",
    "heroImageKey": "city_putian",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近福州长乐机场 / 莆田站",
    "areas": [
      {
        "id": "center",
        "name": "城厢-文献路片区",
        "hint": "莆田站打车约20分钟进市区，公交可达广化寺"
      },
      {
        "id": "scenic",
        "name": "湄洲岛片区",
        "hint": "文甲码头乘轮渡约20分钟上岛，岛内电瓶车代步"
      }
    ]
  },
  {
    "id": "sanming",
    "name": "三明",
    "province": "福建",
    "aliases": [
      "三明",
      "sm"
    ],
    "tagline": "泰宁丹霞世遗与沙县小吃之乡，闽西北绿都",
    "heroImageKey": "city_sanming",
    "bestSeason": "4-6月、9-11月",
    "hub": "三明沙县机场 / 三明站、三明北站",
    "areas": [
      {
        "id": "center",
        "name": "三元-列东片区",
        "hint": "三明站打车约15分钟进市区，沙县小吃城在沙县区"
      },
      {
        "id": "scenic",
        "name": "泰宁-将乐片区",
        "hint": "泰宁县城距市区约1.5小时车程，大金湖需乘船游览"
      }
    ]
  },
  {
    "id": "quanzhou",
    "name": "泉州",
    "province": "福建",
    "aliases": [
      "泉州",
      "刺桐城",
      "qz"
    ],
    "tagline": "宋元中国世界海洋商贸中心，半城烟火半城仙",
    "heroImageKey": "city_quanzhou",
    "bestSeason": "3-5月、10-12月",
    "hub": "泉州晋江国际机场 / 泉州站、泉州东站",
    "areas": [
      {
        "id": "oldtown",
        "name": "西街-开元寺片区",
        "hint": "古城步行或小白公交，西街串联开元寺与钟楼"
      },
      {
        "id": "scenic",
        "name": "清源山-洛阳桥片区",
        "hint": "清源山距市区约20分钟车程，洛阳桥在台商投资区"
      }
    ]
  },
  {
    "id": "zhangzhou",
    "name": "漳州",
    "province": "福建",
    "aliases": [
      "漳州",
      "zz"
    ],
    "tagline": "南靖土楼世遗与闽南古城，花果之乡慢生活",
    "heroImageKey": "city_zhangzhou",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近厦门高崎机场 / 漳州站",
    "areas": [
      {
        "id": "oldtown",
        "name": "漳州古城片区",
        "hint": "漳州站打车约20分钟，古城步行串联文庙与石牌坊"
      },
      {
        "id": "scenic",
        "name": "南靖土楼片区",
        "hint": "南靖县城距市区约1小时车程，田螺坑云水谣需包车或景区交通"
      }
    ]
  },
  {
    "id": "nanping",
    "name": "南平",
    "province": "福建",
    "aliases": [
      "南平",
      "np"
    ],
    "tagline": "武夷山双世遗与岩茶大红袍，闽北山水茶都",
    "heroImageKey": "city_nanping",
    "bestSeason": "4-6月、9-11月",
    "hub": "武夷山机场 / 南平市站、武夷山北站",
    "areas": [
      {
        "id": "scenic",
        "name": "武夷山度假区",
        "hint": "武夷山北站打车约20分钟到度假区，景区有观光车"
      },
      {
        "id": "center",
        "name": "延平-建瓯片区",
        "hint": "南平市站在延平区，建瓯古城需打车约40分钟"
      }
    ]
  },
  {
    "id": "longyan",
    "name": "龙岩",
    "province": "福建",
    "aliases": [
      "龙岩",
      "ly"
    ],
    "tagline": "永定土楼世遗与古田红色圣地，客家祖地山城",
    "heroImageKey": "city_longyan",
    "bestSeason": "3-5月、9-11月",
    "hub": "龙岩冠豸山机场 / 龙岩站",
    "areas": [
      {
        "id": "center",
        "name": "新罗-市区片区",
        "hint": "龙岩站打车约15分钟进市区，公交可达博物馆"
      },
      {
        "id": "scenic",
        "name": "永定土楼-古田片区",
        "hint": "永定土楼距市区约1.5小时车程，古田会址在上杭县"
      }
    ]
  },
  {
    "id": "ningde",
    "name": "宁德",
    "province": "福建",
    "aliases": [
      "宁德",
      "nd"
    ],
    "tagline": "太姥山山海奇观与白水洋亲水，福鼎白茶之乡",
    "heroImageKey": "city_ningde",
    "bestSeason": "4-6月、9-11月",
    "hub": "无民航机场，最近福州长乐机场 / 宁德站",
    "areas": [
      {
        "id": "center",
        "name": "蕉城-市区片区",
        "hint": "宁德站打车约15分钟进市区，公交可达镜台山"
      },
      {
        "id": "scenic",
        "name": "福鼎-屏南片区",
        "hint": "太姥山在福鼎市，白水洋在屏南县，均需动车或包车前往"
      }
    ]
  },
  {
    "id": "nanchang",
    "name": "南昌",
    "province": "江西",
    "aliases": [
      "南昌",
      "洪城",
      "nc"
    ],
    "tagline": "滕王阁序传千古，英雄城拌粉瓦罐汤飘香",
    "heroImageKey": "city_nanchang",
    "bestSeason": "3-5月、9-11月",
    "hub": "南昌昌北国际机场 / 南昌站、南昌西站",
    "areas": [
      {
        "id": "center",
        "name": "八一广场-滕王阁片区",
        "hint": "地铁1号线滕王阁站/八一广场站，步行可达"
      },
      {
        "id": "oldtown",
        "name": "万寿宫历史文化街区",
        "hint": "地铁1号线万寿宫站，夜游街区最热闹"
      }
    ]
  },
  {
    "id": "jingdezhen",
    "name": "景德镇",
    "province": "江西",
    "aliases": [
      "景德镇",
      "瓷都",
      "jdz"
    ],
    "tagline": "千年瓷都窑火不熄，陶溪川夜市与古窑匠心",
    "heroImageKey": "city_jingdezhen",
    "bestSeason": "4-5月、9-11月",
    "hub": "景德镇罗家机场 / 景德镇北站",
    "areas": [
      {
        "id": "center",
        "name": "陶溪川-人民广场片区",
        "hint": "景德镇北站打车约20分钟，陶溪川夜市周五至周日最热闹"
      },
      {
        "id": "oldtown",
        "name": "古窑-御窑厂片区",
        "hint": "古窑民俗博览区与御窑厂遗址相距不远，可步行串联"
      }
    ]
  },
  {
    "id": "pingxiang",
    "name": "萍乡",
    "province": "江西",
    "aliases": [
      "萍乡",
      "px"
    ],
    "tagline": "武功山云海草甸徒步天堂，赣西辣都烟火气",
    "heroImageKey": "city_pingxiang",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近长沙黄花机场 / 萍乡北站",
    "areas": [
      {
        "id": "center",
        "name": "安源-市区片区",
        "hint": "萍乡北站打车约20分钟进市区，公交可达安源纪念馆"
      },
      {
        "id": "scenic",
        "name": "武功山片区",
        "hint": "武功山游客中心距市区约1小时车程，登山需索道或徒步"
      }
    ]
  },
  {
    "id": "jiujiang",
    "name": "九江",
    "province": "江西",
    "aliases": [
      "九江",
      "浔阳",
      "jj"
    ],
    "tagline": "庐山天下悠，浔阳江头夜色与云雾茶香",
    "heroImageKey": "city_jiujiang",
    "bestSeason": "4-6月、9-11月",
    "hub": "九江庐山机场 / 九江站、庐山站",
    "areas": [
      {
        "id": "center",
        "name": "浔阳-浔阳楼片区",
        "hint": "九江站打车约15分钟，浔阳楼锁江楼沿长江分布"
      },
      {
        "id": "scenic",
        "name": "庐山牯岭片区",
        "hint": "庐山北门换乘景区观光车上山，牯岭镇为山上住宿中心"
      }
    ]
  },
  {
    "id": "xinyu",
    "name": "新余",
    "province": "江西",
    "aliases": [
      "新余",
      "xy"
    ],
    "tagline": "仙女湖爱情圣地，赣西钢城与电厂螺丝烟火",
    "heroImageKey": "city_xinyu",
    "bestSeason": "4-6月、9-11月",
    "hub": "无民航机场，最近南昌昌北机场 / 新余北站",
    "areas": [
      {
        "id": "center",
        "name": "渝水-市区片区",
        "hint": "新余北站打车约20分钟进市区，公交可达抱石公园"
      },
      {
        "id": "scenic",
        "name": "仙女湖片区",
        "hint": "仙女湖游客中心距市区约30分钟车程，游湖需乘船"
      }
    ]
  },
  {
    "id": "yingtan",
    "name": "鹰潭",
    "province": "江西",
    "aliases": [
      "鹰潭",
      "yt"
    ],
    "tagline": "龙虎山丹霞道都，泸溪河竹筏与上清豆腐",
    "heroImageKey": "city_yingtan",
    "bestSeason": "4-6月、9-11月",
    "hub": "无民航机场，最近南昌昌北机场 / 鹰潭北站",
    "areas": [
      {
        "id": "center",
        "name": "月湖-市区片区",
        "hint": "鹰潭北站打车约20分钟进市区，公交可达龙虎山"
      },
      {
        "id": "scenic",
        "name": "龙虎山-上清片区",
        "hint": "龙虎山游客中心距市区约30分钟车程，上清古镇在景区南端"
      }
    ]
  },
  {
    "id": "ganzhou",
    "name": "赣州",
    "province": "江西",
    "aliases": [
      "赣州",
      "虔城",
      "gz"
    ],
    "tagline": "江南宋城千年府城，客家摇篮与脐橙之乡",
    "heroImageKey": "city_ganzhou",
    "bestSeason": "3-5月、9-12月",
    "hub": "赣州黄金机场 / 赣州西站",
    "areas": [
      {
        "id": "oldtown",
        "name": "江南宋城-郁孤台片区",
        "hint": "赣州西站打车约25分钟，古城墙郁孤台灶儿巷步行串联"
      },
      {
        "id": "center",
        "name": "章贡-市中心片区",
        "hint": "市中心公交便利，通天岩距市区约30分钟车程"
      }
    ]
  },
  {
    "id": "jian",
    "name": "吉安",
    "province": "江西",
    "aliases": [
      "吉安",
      "庐陵",
      "ja"
    ],
    "tagline": "井冈山红色摇篮，庐陵文化与狗牯脑茶香",
    "heroImageKey": "city_jian",
    "bestSeason": "4-6月、9-11月",
    "hub": "井冈山机场 / 吉安西站",
    "areas": [
      {
        "id": "center",
        "name": "吉州-市区片区",
        "hint": "吉安西站打车约20分钟进市区，公交可达白鹭洲书院"
      },
      {
        "id": "scenic",
        "name": "井冈山茨坪片区",
        "hint": "井冈山茨坪距市区约1.5小时车程，景区有观光车"
      }
    ]
  },
  {
    "id": "yichun_jx",
    "name": "宜春",
    "province": "江西",
    "aliases": [
      "宜春",
      "yc"
    ],
    "tagline": "明月山硒温泉养生之都，月亮文化与扎粉辣香",
    "heroImageKey": "city_yichun_jx",
    "bestSeason": "4-6月、9-12月",
    "hub": "宜春明月山机场 / 宜春站",
    "areas": [
      {
        "id": "center",
        "name": "袁州-市区片区",
        "hint": "宜春站打车约15分钟进市区，公交可达鼓楼步行街"
      },
      {
        "id": "scenic",
        "name": "明月山-温汤片区",
        "hint": "温汤镇距市区约30分钟车程，明月山索道登山"
      }
    ]
  },
  {
    "id": "fuzhou_jx",
    "name": "抚州",
    "province": "江西",
    "aliases": [
      "抚州",
      "临川",
      "fz_jx"
    ],
    "tagline": "才子之乡临川文化，大觉山漂流与泡粉清晨",
    "heroImageKey": "city_fuzhou_jx",
    "bestSeason": "4-6月、9-11月",
    "hub": "无民航机场，最近南昌昌北机场 / 抚州东站",
    "areas": [
      {
        "id": "center",
        "name": "临川-市区片区",
        "hint": "抚州东站打车约20分钟进市区，公交可达王安石纪念馆"
      },
      {
        "id": "scenic",
        "name": "资溪大觉山片区",
        "hint": "资溪县距市区约1小时车程，大觉山漂流需夏季前往"
      }
    ]
  },
  {
    "id": "shangrao",
    "name": "上饶",
    "province": "江西",
    "aliases": [
      "上饶",
      "sr"
    ],
    "tagline": "三清山云海奇峰，婺源晒秋与高铁枢纽之城",
    "heroImageKey": "city_shangrao",
    "bestSeason": "3-5月、9-11月",
    "hub": "上饶三清山机场 / 上饶站",
    "areas": [
      {
        "id": "center",
        "name": "信州-市区片区",
        "hint": "上饶站为沪昆与合福高铁交汇枢纽，打车约15分钟进市区"
      },
      {
        "id": "scenic",
        "name": "三清山-婺源片区",
        "hint": "三清山距市区约1.5小时车程，婺源篁岭需高铁至婺源站再转车"
      }
    ]
  },
  {
    "id": "jinan",
    "name": "济南",
    "province": "山东",
    "aliases": [
      "济南",
      "泉城",
      "jn"
    ],
    "tagline": "四面荷花三面柳，趵突泉涌与甜沫清晨",
    "heroImageKey": "city_jinan",
    "bestSeason": "4-5月、9-11月",
    "hub": "济南遥墙国际机场 / 济南站、济南西站",
    "areas": [
      {
        "id": "center",
        "name": "泉城广场-趵突泉片区",
        "hint": "公交/打车至泉城广场，趵突泉大明湖步行串联"
      },
      {
        "id": "oldtown",
        "name": "芙蓉街-曲水亭街片区",
        "hint": "芙蓉街小吃街与曲水亭街家家泉水，步行可达"
      }
    ]
  },
  {
    "id": "qingdao",
    "name": "青岛",
    "province": "山东",
    "aliases": [
      "青岛",
      "岛城",
      "qd"
    ],
    "tagline": "红瓦绿树碧海蓝天，啤酒海鲜与崂山山海",
    "heroImageKey": "city_qingdao",
    "bestSeason": "5-10月",
    "hub": "青岛胶东国际机场 / 青岛站、青岛北站",
    "areas": [
      {
        "id": "oldtown",
        "name": "中山路-栈桥片区",
        "hint": "地铁3号线青岛站，栈桥天主教堂步行串联"
      },
      {
        "id": "center",
        "name": "五四广场-奥帆中心片区",
        "hint": "地铁2/3号线五四广场站，海滨夜景最佳"
      }
    ]
  },
  {
    "id": "zibo",
    "name": "淄博",
    "province": "山东",
    "aliases": [
      "淄博",
      "齐国故都",
      "zb"
    ],
    "tagline": "齐国故都陶瓷琉璃，小饼卷烧烤烟火人间",
    "heroImageKey": "city_zibo",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近济南遥墙机场 / 淄博站、淄博北站",
    "areas": [
      {
        "id": "center",
        "name": "张店-市中心片区",
        "hint": "淄博站打车约15分钟进市区，烧烤店遍布张店"
      },
      {
        "id": "oldtown",
        "name": "周村古商城片区",
        "hint": "周村古商城距市区约30分钟车程，古街步行游览"
      }
    ]
  },
  {
    "id": "zaozhuang",
    "name": "枣庄",
    "province": "山东",
    "aliases": [
      "枣庄",
      "zz"
    ],
    "tagline": "台儿庄运河古城，辣子鸡与菜煎饼的鲁南烟火",
    "heroImageKey": "city_zaozhuang",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近徐州观音机场 / 枣庄站",
    "areas": [
      {
        "id": "center",
        "name": "市中-市区片区",
        "hint": "枣庄站打车约20分钟进市区，公交可达东湖"
      },
      {
        "id": "scenic",
        "name": "台儿庄古城片区",
        "hint": "台儿庄古城距市区约1小时车程，古城内步行或乘船"
      }
    ]
  },
  {
    "id": "dongying",
    "name": "东营",
    "province": "山东",
    "aliases": [
      "东营",
      "dy"
    ],
    "tagline": "黄河入海口的湿地奇观，石油之城与河鲜盛宴",
    "heroImageKey": "city_dongying",
    "bestSeason": "5-10月",
    "hub": "东营胜利机场 / 东营站",
    "areas": [
      {
        "id": "center",
        "name": "东营-市区片区",
        "hint": "东营站打车约15分钟进市区，公交可达新世纪广场"
      },
      {
        "id": "scenic",
        "name": "黄河口片区",
        "hint": "黄河口生态旅游区距市区约1小时车程，需自驾或包车"
      }
    ]
  },
  {
    "id": "yantai",
    "name": "烟台",
    "province": "山东",
    "aliases": [
      "烟台",
      "港城",
      "yt"
    ],
    "tagline": "蓬莱仙境海岸葡香，焖子小面与张裕百年酒韵",
    "heroImageKey": "city_yantai",
    "bestSeason": "5-10月",
    "hub": "烟台蓬莱国际机场 / 烟台站、烟台南站",
    "areas": [
      {
        "id": "center",
        "name": "芝罘-烟台山片区",
        "hint": "烟台站打车约15分钟，烟台山朝阳街步行串联"
      },
      {
        "id": "scenic",
        "name": "蓬莱片区",
        "hint": "蓬莱阁距市区约1小时车程，蓬莱港可乘船赴长岛"
      }
    ]
  },
  {
    "id": "weifang",
    "name": "潍坊",
    "province": "山东",
    "aliases": [
      "潍坊",
      "鸢都",
      "wf"
    ],
    "tagline": "世界风筝都，肉火烧朝天锅与十笏园园林",
    "heroImageKey": "city_weifang",
    "bestSeason": "4-5月、9-11月",
    "hub": "潍坊南苑机场 / 潍坊站、潍坊北站",
    "areas": [
      {
        "id": "center",
        "name": "奎文-市中心片区",
        "hint": "潍坊站打车约15分钟进市区，公交可达风筝广场"
      },
      {
        "id": "oldtown",
        "name": "十笏园-潍城片区",
        "hint": "十笏园文化街区在潍城区，步行游览园林与老街"
      }
    ]
  },
  {
    "id": "jining",
    "name": "济宁",
    "province": "山东",
    "aliases": [
      "济宁",
      "孔孟之乡",
      "jining"
    ],
    "tagline": "孔孟之乡运河之都，三孔世遗与甏肉干饭",
    "heroImageKey": "city_jining",
    "bestSeason": "4-5月、9-11月",
    "hub": "济宁曲阜机场 / 济宁站、曲阜东站",
    "areas": [
      {
        "id": "center",
        "name": "任城-市中心片区",
        "hint": "济宁站打车约15分钟进市区，公交可达太白楼"
      },
      {
        "id": "scenic",
        "name": "曲阜三孔片区",
        "hint": "曲阜东站打车约20分钟到三孔景区，孔庙孔府孔林步行串联"
      }
    ]
  },
  {
    "id": "taian",
    "name": "泰安",
    "province": "山东",
    "aliases": [
      "泰安",
      "ta"
    ],
    "tagline": "五岳独尊泰山日出，煎饼豆腐宴与女儿茶香",
    "heroImageKey": "city_taian",
    "bestSeason": "4-6月、9-11月",
    "hub": "无民航机场，最近济南遥墙机场 / 泰安站、泰山站",
    "areas": [
      {
        "id": "center",
        "name": "泰山-市区片区",
        "hint": "泰安站打车约20分钟进市区，公交可达岱庙"
      },
      {
        "id": "scenic",
        "name": "泰山景区",
        "hint": "红门或天外村入口登山，索道可中天门至南天门"
      }
    ]
  },
  {
    "id": "weihai",
    "name": "威海",
    "province": "山东",
    "aliases": [
      "威海",
      "wh"
    ],
    "tagline": "最宜居海滨之城，刘公岛甲午记忆与鲅鱼水饺",
    "heroImageKey": "city_weihai",
    "bestSeason": "5-10月",
    "hub": "威海大水泊机场 / 威海站、威海北站",
    "areas": [
      {
        "id": "center",
        "name": "环翠-市中心片区",
        "hint": "威海站打车约15分钟进市区，公交可达幸福门"
      },
      {
        "id": "scenic",
        "name": "刘公岛-成山头片区",
        "hint": "刘公岛需旅游码头乘船，成山头在荣成市距市区约1.5小时车程"
      }
    ]
  },
  {
    "id": "rizhao",
    "name": "日照",
    "province": "山东",
    "aliases": [
      "日照",
      "rz"
    ],
    "tagline": "日出初光先照，万平口金沙与绿茶海鲜",
    "heroImageKey": "city_rizhao",
    "bestSeason": "5-10月",
    "hub": "日照山字河机场 / 日照站、日照西站",
    "areas": [
      {
        "id": "center",
        "name": "东港-市区片区",
        "hint": "日照站打车约15分钟进市区，公交可达灯塔广场"
      },
      {
        "id": "scenic",
        "name": "万平口-海滨森林公园片区",
        "hint": "万平口与海滨森林公园沿海岸分布，公交或打车可达"
      }
    ]
  },
  {
    "id": "linyi",
    "name": "临沂",
    "province": "山东",
    "aliases": [
      "临沂",
      "琅琊",
      "ly"
    ],
    "tagline": "沂蒙山水红色热土，糁汤清晨与琅琊书圣",
    "heroImageKey": "city_linyi",
    "bestSeason": "4-6月、9-11月",
    "hub": "临沂启阳机场 / 临沂站、临沂北站",
    "areas": [
      {
        "id": "center",
        "name": "兰山-市中心片区",
        "hint": "临沂站打车约15分钟进市区，公交可达王羲之故居"
      },
      {
        "id": "scenic",
        "name": "沂蒙山片区",
        "hint": "沂蒙山旅游区距市区约1.5小时车程，龟蒙云蒙景区需自驾或包车"
      }
    ]
  },
  {
    "id": "dezhou",
    "name": "德州",
    "province": "山东",
    "aliases": [
      "德州",
      "dz"
    ],
    "tagline": "九达天衢运河名城，扒鸡飘香与苏禄王墓",
    "heroImageKey": "city_dezhou",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近济南遥墙机场 / 德州站、德州东站",
    "areas": [
      {
        "id": "center",
        "name": "德城-市中心片区",
        "hint": "德州站打车约15分钟进市区，公交可达新湖风景区"
      },
      {
        "id": "scenic",
        "name": "苏禄王墓-董子园片区",
        "hint": "苏禄王墓与董子园在市区北部，公交或打车可达"
      }
    ]
  },
  {
    "id": "liaocheng",
    "name": "聊城",
    "province": "山东",
    "aliases": [
      "聊城",
      "江北水城",
      "lc"
    ],
    "tagline": "江北水城运河古都，东昌湖光与呱嗒熏鸡",
    "heroImageKey": "city_liaocheng",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近济南遥墙机场 / 聊城站",
    "areas": [
      {
        "id": "center",
        "name": "东昌府-东昌湖片区",
        "hint": "聊城站打车约15分钟，东昌湖环湖公交或骑行"
      },
      {
        "id": "oldtown",
        "name": "山陕会馆-光岳楼片区",
        "hint": "光岳楼与山陕会馆在古城内，步行串联运河古迹"
      }
    ]
  },
  {
    "id": "binzhou",
    "name": "滨州",
    "province": "山东",
    "aliases": [
      "滨州",
      "bz"
    ],
    "tagline": "孙子故里兵法之城，魏氏庄园与锅子饼冬枣",
    "heroImageKey": "city_binzhou",
    "bestSeason": "4-5月、9-11月",
    "hub": "无民航机场，最近济南遥墙机场 / 滨州站",
    "areas": [
      {
        "id": "center",
        "name": "滨城-市中心片区",
        "hint": "滨州站打车约15分钟进市区，公交可达中海风景区"
      },
      {
        "id": "scenic",
        "name": "惠民-魏氏庄园片区",
        "hint": "惠民县距市区约1小时车程，魏氏庄园孙子兵法城步行串联"
      }
    ]
  },
  {
    "id": "heze",
    "name": "菏泽",
    "province": "山东",
    "aliases": [
      "菏泽",
      "曹州",
      "hz"
    ],
    "tagline": "中国牡丹之都，水浒好汉城与单县羊肉汤",
    "heroImageKey": "city_heze",
    "bestSeason": "4-5月、9-11月",
    "hub": "菏泽牡丹机场 / 菏泽站、菏泽东站",
    "areas": [
      {
        "id": "center",
        "name": "牡丹-市中心片区",
        "hint": "菏泽站打车约15分钟进市区，公交可达曹州牡丹园"
      },
      {
        "id": "scenic",
        "name": "郓城水浒好汉城片区",
        "hint": "水浒好汉城在郓城县距市区约1小时车程，需自驾或包车"
      }
    ]
  },
  {
    "id": "zhengzhou",
    "name": "郑州",
    "province": "河南",
    "aliases": [
      "郑州",
      "绿城",
      "zz"
    ],
    "tagline": "天地之中，少林功夫与胡辣汤的中原都会",
    "heroImageKey": "city_zhengzhou",
    "bestSeason": "4-5月、9-10月",
    "hub": "郑州新郑国际机场 / 郑州站、郑州东站",
    "areas": [
      {
        "id": "center",
        "name": "二七广场-德化街片区",
        "hint": "地铁1/3号线二七广场站，步行可达德化街与顺城街美食"
      },
      {
        "id": "dengfeng",
        "name": "登封少林片区",
        "hint": "郑州中心站乘少林专线大巴约1.5小时，或自驾郑少洛高速"
      }
    ]
  },
  {
    "id": "kaifeng",
    "name": "开封",
    "province": "河南",
    "aliases": [
      "开封",
      "汴梁",
      "kf"
    ],
    "tagline": "八朝古都，清明上河园与鼓楼夜市的宋韵",
    "heroImageKey": "city_kaifeng",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 开封站、宋城路站、开封北站",
    "areas": [
      {
        "id": "center",
        "name": "鼓楼-书店街片区",
        "hint": "鼓楼夜市与书店街步行可达，市区景点集中适合步行"
      },
      {
        "id": "oldtown",
        "name": "龙亭-清明上河园片区",
        "hint": "龙亭湖两岸景区集中，打车或公交串联"
      }
    ]
  },
  {
    "id": "luoyang",
    "name": "洛阳",
    "province": "河南",
    "aliases": [
      "洛阳",
      "神都",
      "ly"
    ],
    "tagline": "十三朝古都，龙门石窟与牡丹水席",
    "heroImageKey": "city_luoyang",
    "bestSeason": "4月牡丹花会、9-10月",
    "hub": "洛阳北郊机场 / 洛阳站、洛阳龙门站",
    "areas": [
      {
        "id": "center",
        "name": "老城十字街-洛邑古城片区",
        "hint": "老城美食集中，洛邑古城夜景适合汉服夜游"
      },
      {
        "id": "scenic",
        "name": "龙门石窟片区",
        "hint": "市区乘公交或打车约30分钟，伊河两岸石窟群"
      }
    ]
  },
  {
    "id": "pingdingshan",
    "name": "平顶山",
    "province": "河南",
    "aliases": [
      "平顶山",
      "鹰城",
      "pds"
    ],
    "tagline": "尧山中原大佛与三苏长眠的鹰城",
    "heroImageKey": "city_pingdingshan",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 平顶山站、平顶山西站",
    "areas": [
      {
        "id": "center",
        "name": "矿工路-开源路片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "scenic",
        "name": "尧山-中原大佛片区（鲁山县）",
        "hint": "市区自驾或班车约1.5小时，尧山与大佛相邻"
      }
    ]
  },
  {
    "id": "anyang",
    "name": "安阳",
    "province": "河南",
    "aliases": [
      "安阳",
      "殷",
      "ay"
    ],
    "tagline": "殷墟甲骨文与文字之都的三千年",
    "heroImageKey": "city_anyang",
    "bestSeason": "4-5月、9-10月",
    "hub": "安阳红旗渠机场 / 安阳站、安阳东站",
    "areas": [
      {
        "id": "center",
        "name": "文峰大道-北大街片区",
        "hint": "市区商圈与老城小吃集中"
      },
      {
        "id": "oldtown",
        "name": "殷墟-中国文字博物馆片区",
        "hint": "殷墟与文字博物馆相距不远，打车或公交串联"
      }
    ]
  },
  {
    "id": "hebi",
    "name": "鹤壁",
    "province": "河南",
    "aliases": [
      "鹤壁",
      "hb"
    ],
    "tagline": "淇河诗经与浚县古城的豫北小城",
    "heroImageKey": "city_hebi",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 鹤壁站、鹤壁东站",
    "areas": [
      {
        "id": "center",
        "name": "淇滨区九州路片区",
        "hint": "新区行政商业中心，公交打车便利"
      },
      {
        "id": "oldtown",
        "name": "浚县古城片区",
        "hint": "浚县古城与大伾山相邻，市区班车约40分钟"
      }
    ]
  },
  {
    "id": "xinxiang",
    "name": "新乡",
    "province": "河南",
    "aliases": [
      "新乡",
      "牧野",
      "xx"
    ],
    "tagline": "南太行山水与牧野古战场",
    "heroImageKey": "city_xinxiang",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 新乡站、新乡东站",
    "areas": [
      {
        "id": "center",
        "name": "平原路-火车站片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "scenic",
        "name": "南太行（辉县）片区",
        "hint": "市区班车或自驾约1-1.5小时，八里沟宝泉相邻"
      }
    ]
  },
  {
    "id": "jiaozuo",
    "name": "焦作",
    "province": "河南",
    "aliases": [
      "焦作",
      "山阳",
      "jz"
    ],
    "tagline": "云台山世界地质公园与太极故里",
    "heroImageKey": "city_jiaozuo",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 焦作站、焦作西站",
    "areas": [
      {
        "id": "center",
        "name": "解放路-民主路片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "scenic",
        "name": "云台山（修武）片区",
        "hint": "市区班车或自驾约1小时，景区内需景交车"
      }
    ]
  },
  {
    "id": "puyang",
    "name": "濮阳",
    "province": "河南",
    "aliases": [
      "濮阳",
      "龙乡",
      "py"
    ],
    "tagline": "中华龙乡与杂技之乡",
    "heroImageKey": "city_puyang",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 濮阳站、濮阳东站",
    "areas": [
      {
        "id": "center",
        "name": "华龙区中原路片区",
        "hint": "市区商圈集中，公交打车便利"
      }
    ]
  },
  {
    "id": "xuchang",
    "name": "许昌",
    "province": "河南",
    "aliases": [
      "许昌",
      "魏都",
      "xc"
    ],
    "tagline": "曹魏故都与钧瓷花都",
    "heroImageKey": "city_xuchang",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 许昌站、许昌东站",
    "areas": [
      {
        "id": "center",
        "name": "曹魏古城-春秋广场片区",
        "hint": "曹魏古城夜景与春秋楼相邻，步行可达"
      },
      {
        "id": "scenic",
        "name": "禹州钧瓷片区",
        "hint": "市区班车或自驾约1小时，神垕古镇钧瓷作坊集中"
      }
    ]
  },
  {
    "id": "luohe",
    "name": "漯河",
    "province": "河南",
    "aliases": [
      "漯河",
      "lh"
    ],
    "tagline": "沙澧河交汇的食品名城",
    "heroImageKey": "city_luohe",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 漯河站、漯河西站",
    "areas": [
      {
        "id": "center",
        "name": "沙澧河-交通路片区",
        "hint": "沙澧河风景区沿河步道，市区商圈集中"
      }
    ]
  },
  {
    "id": "sanmenxia",
    "name": "三门峡",
    "province": "河南",
    "aliases": [
      "三门峡",
      "天鹅之城",
      "smx"
    ],
    "tagline": "黄河天鹅与函谷关的老子著经地",
    "heroImageKey": "city_sanmenxia",
    "bestSeason": "11-3月观天鹅、4-5月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 三门峡站、三门峡南站",
    "areas": [
      {
        "id": "center",
        "name": "天鹅湖-市区片区",
        "hint": "天鹅湖湿地公园近市区，冬季观天鹅最佳"
      },
      {
        "id": "scenic",
        "name": "函谷关（灵宝）片区",
        "hint": "市区班车或自驾约1小时，函谷关与黄河相邻"
      }
    ]
  },
  {
    "id": "nanyang",
    "name": "南阳",
    "province": "河南",
    "aliases": [
      "南阳",
      "宛",
      "ny"
    ],
    "tagline": "医圣故里与伏牛山恐龙之乡",
    "heroImageKey": "city_nanyang",
    "bestSeason": "4-5月、9-10月",
    "hub": "南阳姜营机场 / 南阳站、南阳东站",
    "areas": [
      {
        "id": "center",
        "name": "医圣祠-白河片区",
        "hint": "市区医圣祠与白河湿地公园相邻"
      },
      {
        "id": "scenic",
        "name": "西峡伏牛山片区",
        "hint": "市区班车或自驾约2小时，恐龙遗迹园与老界岭相邻"
      }
    ]
  },
  {
    "id": "shangqiu",
    "name": "商丘",
    "province": "河南",
    "aliases": [
      "商丘",
      "归德",
      "sq"
    ],
    "tagline": "殷商之源与芒砀山汉梁王陵",
    "heroImageKey": "city_shangqiu",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 商丘站、商丘南站",
    "areas": [
      {
        "id": "center",
        "name": "商丘古城片区",
        "hint": "明代归德府城保存完整，城湖环绕"
      },
      {
        "id": "scenic",
        "name": "芒砀山（永城）片区",
        "hint": "市区班车或自驾约1.5小时，汉梁王陵群集中"
      }
    ]
  },
  {
    "id": "xinyang",
    "name": "信阳",
    "province": "河南",
    "aliases": [
      "信阳",
      "申城",
      "xy"
    ],
    "tagline": "信阳毛尖与鸡公山的豫南茶乡",
    "heroImageKey": "city_xinyang",
    "bestSeason": "4-5月采茶、9-10月",
    "hub": "信阳明港机场 / 信阳站、信阳东站",
    "areas": [
      {
        "id": "center",
        "name": "南湾湖-市区片区",
        "hint": "南湾湖近市区，茶山与湖景相邻"
      },
      {
        "id": "scenic",
        "name": "鸡公山片区",
        "hint": "市区班车或自驾约40分钟，避暑胜地"
      }
    ]
  },
  {
    "id": "zhoukou",
    "name": "周口",
    "province": "河南",
    "aliases": [
      "周口",
      "zk"
    ],
    "tagline": "伏羲故都与老子故里的沙颍河畔",
    "heroImageKey": "city_zhoukou",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 周口站、周口东站",
    "areas": [
      {
        "id": "center",
        "name": "沙颍河-市区片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "oldtown",
        "name": "淮阳太昊陵片区",
        "hint": "市区班车或自驾约40分钟，太昊陵与龙湖相邻"
      }
    ]
  },
  {
    "id": "zhumadian",
    "name": "驻马店",
    "province": "河南",
    "aliases": [
      "驻马店",
      "驿城",
      "zmd"
    ],
    "tagline": "嵖岈山奇石与梁祝故里的豫南驿站",
    "heroImageKey": "city_zhumadian",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 驻马店站、驻马店西站",
    "areas": [
      {
        "id": "center",
        "name": "市区-天中片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "scenic",
        "name": "嵖岈山（遂平）片区",
        "hint": "市区班车或自驾约40分钟，西游记取景地"
      }
    ]
  },
  {
    "id": "jiyuan",
    "name": "济源",
    "province": "河南",
    "aliases": [
      "济源",
      "jy"
    ],
    "tagline": "愚公移山故里与王屋山道教名山",
    "heroImageKey": "city_jiyuan",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近郑州新郑国际机场 / 济源站",
    "areas": [
      {
        "id": "center",
        "name": "市区-沁园片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "scenic",
        "name": "王屋山片区",
        "hint": "市区班车或自驾约40分钟，愚公移山故事发源地"
      }
    ]
  },
  {
    "id": "wuhan",
    "name": "武汉",
    "province": "湖北",
    "aliases": [
      "武汉",
      "江城",
      "wh"
    ],
    "tagline": "大江大湖，黄鹤楼与热干面的九省通衢",
    "heroImageKey": "city_wuhan",
    "bestSeason": "3-4月樱花、9-10月",
    "hub": "武汉天河国际机场 / 武汉站、汉口站、武昌站",
    "areas": [
      {
        "id": "center",
        "name": "汉口江汉路-江滩片区",
        "hint": "地铁2/6号线江汉路站，江滩夜景与租界建筑步行可达"
      },
      {
        "id": "oldtown",
        "name": "武昌黄鹤楼-户部巷片区",
        "hint": "黄鹤楼与户部巷相邻，长江大桥可步行过江"
      }
    ]
  },
  {
    "id": "yichang",
    "name": "宜昌",
    "province": "湖北",
    "aliases": [
      "宜昌",
      "峡江",
      "yc"
    ],
    "tagline": "三峡门户，大坝与峡江人家",
    "heroImageKey": "city_yichang",
    "bestSeason": "4-5月、9-10月",
    "hub": "宜昌三峡机场 / 宜昌站、宜昌东站",
    "areas": [
      {
        "id": "center",
        "name": "市区-滨江片区",
        "hint": "滨江公园与长江岸线，市区商圈集中"
      },
      {
        "id": "scenic",
        "name": "三峡大坝-三峡人家片区",
        "hint": "市区班车或自驾约1小时，大坝与三峡人家相邻"
      }
    ]
  },
  {
    "id": "xiangyang",
    "name": "襄阳",
    "province": "湖北",
    "aliases": [
      "襄阳",
      "襄樊",
      "xy"
    ],
    "tagline": "铁打襄阳，古隆中与牛肉面的汉水古城",
    "heroImageKey": "city_xiangyang",
    "bestSeason": "4-5月、9-10月",
    "hub": "襄阳刘集机场 / 襄阳站、襄阳东站",
    "areas": [
      {
        "id": "center",
        "name": "襄阳古城-北街片区",
        "hint": "古城墙与北街相邻，汉江岸线步行可达"
      },
      {
        "id": "scenic",
        "name": "古隆中片区",
        "hint": "市区班车或自驾约30分钟，诸葛亮隐居地"
      }
    ]
  },
  {
    "id": "huangshi",
    "name": "黄石",
    "province": "湖北",
    "aliases": [
      "黄石",
      "hs"
    ],
    "tagline": "矿冶之都与磁湖山水",
    "heroImageKey": "city_huangshi",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近武汉天河国际机场 / 黄石站、黄石北站",
    "areas": [
      {
        "id": "center",
        "name": "市区-磁湖片区",
        "hint": "磁湖环湖步道，市区商圈集中"
      },
      {
        "id": "scenic",
        "name": "黄石国家矿山公园片区",
        "hint": "市区班车或自驾约30分钟，亚洲第一天坑"
      }
    ]
  },
  {
    "id": "shiyan",
    "name": "十堰",
    "province": "湖北",
    "aliases": [
      "十堰",
      "车城",
      "sy"
    ],
    "tagline": "武当仙山与南水北调源头",
    "heroImageKey": "city_shiyan",
    "bestSeason": "4-5月、9-10月",
    "hub": "十堰武当山机场 / 十堰站、十堰东站",
    "areas": [
      {
        "id": "center",
        "name": "市区-张湾片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "scenic",
        "name": "武当山片区",
        "hint": "市区班车或自驾约40分钟，景区内需景交车"
      }
    ]
  },
  {
    "id": "jingzhou",
    "name": "荆州",
    "province": "湖北",
    "aliases": [
      "荆州",
      "江陵",
      "jz"
    ],
    "tagline": "禹划九州，楚文化与三国古城",
    "heroImageKey": "city_jingzhou",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近武汉天河国际机场 / 荆州站",
    "areas": [
      {
        "id": "center",
        "name": "荆州古城-东门片区",
        "hint": "古城墙环绕，东门与荆州博物馆相邻"
      }
    ]
  },
  {
    "id": "jingmen",
    "name": "荆门",
    "province": "湖北",
    "aliases": [
      "荆门",
      "jm"
    ],
    "tagline": "明显陵与屈家岭的荆楚门户",
    "heroImageKey": "city_jingmen",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近武汉天河国际机场 / 荆门站",
    "areas": [
      {
        "id": "center",
        "name": "市区-象山片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "scenic",
        "name": "明显陵（钟祥）片区",
        "hint": "市区班车或自驾约1小时，世界文化遗产"
      }
    ]
  },
  {
    "id": "ezhou",
    "name": "鄂州",
    "province": "湖北",
    "aliases": [
      "鄂州",
      "ez"
    ],
    "tagline": "武昌鱼故乡与梁子湖山水",
    "heroImageKey": "city_ezhou",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近武汉天河国际机场 / 鄂州站",
    "areas": [
      {
        "id": "center",
        "name": "市区-西山片区",
        "hint": "西山风景区近市区，梁子湖班车可达"
      }
    ]
  },
  {
    "id": "xiaogan",
    "name": "孝感",
    "province": "湖北",
    "aliases": [
      "孝感",
      "xg"
    ],
    "tagline": "董永故里与麻糖米酒的孝文化之城",
    "heroImageKey": "city_xiaogan",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近武汉天河国际机场 / 孝感站、孝感东站",
    "areas": [
      {
        "id": "center",
        "name": "市区-槐荫片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "scenic",
        "name": "双峰山-汤池温泉片区",
        "hint": "市区班车或自驾约1小时，双峰山与汤池温泉相邻"
      }
    ]
  },
  {
    "id": "huanggang",
    "name": "黄冈",
    "province": "湖北",
    "aliases": [
      "黄冈",
      "黄州",
      "hg"
    ],
    "tagline": "东坡赤壁与大别山红色热土",
    "heroImageKey": "city_huanggang",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近武汉天河国际机场 / 黄冈站、黄冈东站",
    "areas": [
      {
        "id": "center",
        "name": "黄州-东坡赤壁片区",
        "hint": "东坡赤壁近市区，长江岸线步行可达"
      },
      {
        "id": "scenic",
        "name": "罗田天堂寨片区",
        "hint": "市区班车或自驾约2小时，大别山主峰"
      }
    ]
  },
  {
    "id": "xianning",
    "name": "咸宁",
    "province": "湖北",
    "aliases": [
      "咸宁",
      "xn"
    ],
    "tagline": "温泉之都与赤壁古战场",
    "heroImageKey": "city_xianning",
    "bestSeason": "4-5月、9-10月、冬季温泉",
    "hub": "无民航机场，最近武汉天河国际机场 / 咸宁站、咸宁北站",
    "areas": [
      {
        "id": "center",
        "name": "市区-潜山片区",
        "hint": "潜山国家森林公园近市区，温泉区集中"
      },
      {
        "id": "scenic",
        "name": "九宫山-赤壁古战场片区",
        "hint": "市区班车或自驾约1-1.5小时，九宫山与赤壁相邻"
      }
    ]
  },
  {
    "id": "suizhou",
    "name": "随州",
    "province": "湖北",
    "aliases": [
      "随州",
      "sz"
    ],
    "tagline": "炎帝神农故里与编钟之乡",
    "heroImageKey": "city_suizhou",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近武汉天河国际机场 / 随州站、随州南站",
    "areas": [
      {
        "id": "center",
        "name": "市区-白云湖片区",
        "hint": "市区商圈集中，公交打车便利"
      },
      {
        "id": "scenic",
        "name": "炎帝神农故里片区",
        "hint": "市区班车或自驾约30分钟，厉山镇"
      }
    ]
  },
  {
    "id": "enshi",
    "name": "恩施州",
    "province": "湖北",
    "aliases": [
      "恩施",
      "恩施州",
      "es"
    ],
    "tagline": "恩施大峡谷与土家玉露的武陵秘境",
    "heroImageKey": "city_enshi",
    "bestSeason": "4-5月、9-10月",
    "hub": "恩施许家坪机场 / 恩施站",
    "areas": [
      {
        "id": "center",
        "name": "恩施市-清江片区",
        "hint": "清江穿城，土司城与女儿城近市区"
      },
      {
        "id": "scenic",
        "name": "恩施大峡谷片区",
        "hint": "市区班车或自驾约1.5小时，景区内需景交车"
      }
    ]
  },
  {
    "id": "zhuzhou",
    "name": "株洲",
    "province": "湖南",
    "aliases": [
      "株洲",
      "建宁",
      "zz"
    ],
    "tagline": "神农福地，炎帝陵与动力之都",
    "heroImageKey": "city_zhuzhou",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近长沙黄花机场 / 株洲站、株洲西站",
    "areas": [
      {
        "id": "center",
        "name": "神农城-天元区片区",
        "hint": "株洲站/智轨可达，神农城免费开放"
      },
      {
        "id": "scenic",
        "name": "炎帝陵-炎陵县片区",
        "hint": "炎帝陵距市区约1.5小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "xiangtan",
    "name": "湘潭",
    "province": "湖南",
    "aliases": [
      "湘潭",
      "莲城",
      "xt"
    ],
    "tagline": "伟人故里，红色韶山与湘莲之乡",
    "heroImageKey": "city_xiangtan",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近长沙黄花机场 / 湘潭站、湘潭北站",
    "areas": [
      {
        "id": "center",
        "name": "雨湖-建设路口片区",
        "hint": "湘潭站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "韶山-毛泽东故居片区",
        "hint": "韶山距市区约40分钟车程，景区需换乘环保车"
      }
    ]
  },
  {
    "id": "hengyang",
    "name": "衡阳",
    "province": "湖南",
    "aliases": [
      "衡阳",
      "雁城",
      "hy"
    ],
    "tagline": "南岳衡山，五岳独秀与雁城烟火",
    "heroImageKey": "city_hengyang",
    "bestSeason": "4-5月、9-11月",
    "hub": "衡阳南岳机场 / 衡阳站、衡阳东站",
    "areas": [
      {
        "id": "center",
        "name": "解放路-石鼓区片区",
        "hint": "衡阳站可达，石鼓书院近湘江蒸水汇合处"
      },
      {
        "id": "scenic",
        "name": "南岳衡山片区",
        "hint": "南岳区距市区约40分钟车程，登山可乘景区环保车/索道"
      }
    ]
  },
  {
    "id": "shaoyang",
    "name": "邵阳",
    "province": "湖南",
    "aliases": [
      "邵阳",
      "宝庆",
      "sy"
    ],
    "tagline": "宝庆古城，崀山丹霞与湘中风情",
    "heroImageKey": "city_shaoyang",
    "bestSeason": "4-6月、9-11月",
    "hub": "邵阳武冈机场 / 邵阳站、邵阳北站",
    "areas": [
      {
        "id": "center",
        "name": "大祥区-红旗路片区",
        "hint": "邵阳站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "崀山-新宁县片区",
        "hint": "崀山距市区约1.5小时车程，建议自驾或包车"
      }
    ]
  },
  {
    "id": "yueyang",
    "name": "岳阳",
    "province": "湖南",
    "aliases": [
      "岳阳",
      "巴陵",
      "yy"
    ],
    "tagline": "洞庭天下水，岳阳天下楼",
    "heroImageKey": "city_yueyang",
    "bestSeason": "4-5月、9-11月",
    "hub": "岳阳三荷机场 / 岳阳站、岳阳东站",
    "areas": [
      {
        "id": "center",
        "name": "岳阳楼-洞庭南路片区",
        "hint": "岳阳站可达，岳阳楼紧邻洞庭湖"
      },
      {
        "id": "scenic",
        "name": "君山岛-洞庭湖片区",
        "hint": "君山岛需乘船或经洞庭湖大桥前往"
      }
    ]
  },
  {
    "id": "changde",
    "name": "常德",
    "province": "湖南",
    "aliases": [
      "常德",
      "武陵",
      "cd"
    ],
    "tagline": "桃花源里的城市，柳叶湖与常德米粉",
    "heroImageKey": "city_changde",
    "bestSeason": "3-5月、9-11月",
    "hub": "常德桃花源机场 / 常德站",
    "areas": [
      {
        "id": "center",
        "name": "武陵区-柳叶湖片区",
        "hint": "常德站可达，柳叶湖环湖绿道适合骑行"
      },
      {
        "id": "scenic",
        "name": "桃花源-桃源县片区",
        "hint": "桃花源距市区约40分钟车程"
      }
    ]
  },
  {
    "id": "zhangjiajie",
    "name": "张家界",
    "province": "湖南",
    "aliases": [
      "张家界",
      "大庸",
      "zjj"
    ],
    "tagline": "奇峰三千，武陵源世界自然遗产",
    "heroImageKey": "city_zhangjiajie",
    "bestSeason": "4-6月、9-11月",
    "hub": "张家界荷花国际机场 / 张家界站、张家界西站",
    "areas": [
      {
        "id": "center",
        "name": "永定区-市区片区",
        "hint": "张家界站/荷花机场可达，天门山索道站就在市区"
      },
      {
        "id": "scenic",
        "name": "武陵源-森林公园片区",
        "hint": "武陵源距市区约40分钟车程，景区内需乘环保车"
      }
    ]
  },
  {
    "id": "yiyang",
    "name": "益阳",
    "province": "湖南",
    "aliases": [
      "益阳",
      "银城",
      "yy"
    ],
    "tagline": "黑茶之乡，安化茶马古道与竹海",
    "heroImageKey": "city_yiyang",
    "bestSeason": "4-6月、9-11月",
    "hub": "无民航机场，最近长沙黄花机场 / 益阳站、益阳南站",
    "areas": [
      {
        "id": "center",
        "name": "赫山区-桃花仑片区",
        "hint": "益阳站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "安化-茶马古道片区",
        "hint": "安化距市区约1.5小时车程，建议自驾"
      }
    ]
  },
  {
    "id": "chenzhou",
    "name": "郴州",
    "province": "湖南",
    "aliases": [
      "郴州",
      "林城",
      "cz"
    ],
    "tagline": "雾漫小东江，东江湖与湘南山水",
    "heroImageKey": "city_chenzhou",
    "bestSeason": "4-10月",
    "hub": "郴州北湖机场 / 郴州站、郴州西站",
    "areas": [
      {
        "id": "center",
        "name": "北湖区-五岭广场片区",
        "hint": "郴州站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "东江湖-资兴片区",
        "hint": "东江湖距市区约40分钟车程，观雾需清晨前往"
      }
    ]
  },
  {
    "id": "yongzhou",
    "name": "永州",
    "province": "湖南",
    "aliases": [
      "永州",
      "零陵",
      "yz"
    ],
    "tagline": "潇湘之源，柳宗元与永州八记",
    "heroImageKey": "city_yongzhou",
    "bestSeason": "4-6月、9-11月",
    "hub": "永州零陵机场 / 永州站、永州东站",
    "areas": [
      {
        "id": "center",
        "name": "零陵区-古城片区",
        "hint": "零陵古城近柳子庙，市区公交可达"
      },
      {
        "id": "scenic",
        "name": "九嶷山-宁远片区",
        "hint": "九嶷山距市区约1.5小时车程"
      }
    ]
  },
  {
    "id": "huaihua",
    "name": "怀化",
    "province": "湖南",
    "aliases": [
      "怀化",
      "鹤城",
      "hh"
    ],
    "tagline": "火车拖来的城市，洪江古商城与侗乡",
    "heroImageKey": "city_huaihua",
    "bestSeason": "4-6月、9-11月",
    "hub": "怀化芷江机场 / 怀化站、怀化南站",
    "areas": [
      {
        "id": "center",
        "name": "鹤城区-迎丰路片区",
        "hint": "怀化站/怀化南站可达，铁路枢纽"
      },
      {
        "id": "scenic",
        "name": "洪江古商城-洪江区片区",
        "hint": "洪江古商城距市区约1小时车程"
      }
    ]
  },
  {
    "id": "loudi",
    "name": "娄底",
    "province": "湖南",
    "aliases": [
      "娄底",
      "湘中",
      "ld"
    ],
    "tagline": "湘中明珠，紫鹊界梯田与梅山文化",
    "heroImageKey": "city_loudi",
    "bestSeason": "4-6月、9-11月",
    "hub": "无民航机场，最近长沙黄花机场 / 娄底站、娄底南站",
    "areas": [
      {
        "id": "center",
        "name": "娄星区-长青街片区",
        "hint": "娄底站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "紫鹊界-新化片区",
        "hint": "紫鹊界距市区约1.5小时车程，建议自驾"
      }
    ]
  },
  {
    "id": "xiangxi",
    "name": "湘西州",
    "province": "湖南",
    "aliases": [
      "湘西州",
      "湘西",
      "xiangxi"
    ],
    "tagline": "凤凰古城与芙蓉镇，神秘湘西",
    "heroImageKey": "city_xiangxi",
    "bestSeason": "4-6月、9-11月",
    "hub": "湘西边城机场 / 吉首站、吉首东站、凤凰古城站",
    "areas": [
      {
        "id": "center",
        "name": "吉首-乾州古城片区",
        "hint": "吉首站可达，乾州古城免费开放"
      },
      {
        "id": "scenic",
        "name": "凤凰古城-沱江片区",
        "hint": "凤凰古城站（张吉怀高铁）可达，古城内步行游览"
      }
    ]
  },
  {
    "id": "shenzhen",
    "name": "深圳",
    "province": "广东",
    "aliases": [
      "深圳",
      "鹏城",
      "sz"
    ],
    "tagline": "改革开放窗口，山海连城的设计之都",
    "heroImageKey": "city_shenzhen",
    "bestSeason": "10-12月、3-4月",
    "hub": "深圳宝安国际机场 / 深圳站、深圳北站",
    "areas": [
      {
        "id": "center",
        "name": "福田-市民中心片区",
        "hint": "地铁1/2/4号线市民中心站，CBD核心"
      },
      {
        "id": "scenic",
        "name": "大梅沙-盐田海滨片区",
        "hint": "地铁8号线盐田方向，海滨栈道适合骑行"
      }
    ]
  },
  {
    "id": "zhuhai",
    "name": "珠海",
    "province": "广东",
    "aliases": [
      "珠海",
      "百岛之市",
      "zh"
    ],
    "tagline": "百岛之市，情侣路与浪漫海滨",
    "heroImageKey": "city_zhuhai",
    "bestSeason": "10-12月、3-4月",
    "hub": "珠海金湾机场 / 珠海站、珠海北站",
    "areas": [
      {
        "id": "center",
        "name": "香洲-情侣路片区",
        "hint": "珠海站可达，情侣路沿海适合漫步骑行"
      },
      {
        "id": "scenic",
        "name": "横琴-长隆片区",
        "hint": "横琴长隆度假区，可乘城轨/打车前往"
      }
    ]
  },
  {
    "id": "shantou",
    "name": "汕头",
    "province": "广东",
    "aliases": [
      "汕头",
      "鮀城",
      "st"
    ],
    "tagline": "潮汕美食之都，牛肉火锅与老市区",
    "heroImageKey": "city_shantou",
    "bestSeason": "10-12月、3-4月",
    "hub": "揭阳潮汕国际机场 / 汕头站、汕头南站",
    "areas": [
      {
        "id": "center",
        "name": "金平区-小公园片区",
        "hint": "汕头站可达，小公园开埠区适合步行"
      },
      {
        "id": "scenic",
        "name": "南澳岛片区",
        "hint": "南澳岛经南澳大桥上岛，建议自驾或包车"
      }
    ]
  },
  {
    "id": "foshan",
    "name": "佛山",
    "province": "广东",
    "aliases": [
      "佛山",
      "禅城",
      "fs"
    ],
    "tagline": "武术之乡，岭南文化与美食之都",
    "heroImageKey": "city_foshan",
    "bestSeason": "10-12月、3-4月",
    "hub": "佛山沙堤机场 / 佛山站、佛山西站",
    "areas": [
      {
        "id": "center",
        "name": "禅城-祖庙片区",
        "hint": "广佛地铁祖庙站，步行即达祖庙"
      },
      {
        "id": "scenic",
        "name": "顺德-大良片区",
        "hint": "顺德大良美食集中，可乘地铁/打车前往"
      }
    ]
  },
  {
    "id": "shaoguan",
    "name": "韶关",
    "province": "广东",
    "aliases": [
      "韶关",
      "韶州",
      "sg"
    ],
    "tagline": "丹霞山世界遗产，禅宗南华寺",
    "heroImageKey": "city_shaoguan",
    "bestSeason": "4-6月、9-11月",
    "hub": "韶关丹霞机场 / 韶关站、韶关东站",
    "areas": [
      {
        "id": "center",
        "name": "浈江-风采楼片区",
        "hint": "韶关站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "丹霞山-仁化片区",
        "hint": "丹霞山距市区约40分钟车程"
      }
    ]
  },
  {
    "id": "zhanjiang",
    "name": "湛江",
    "province": "广东",
    "aliases": [
      "湛江",
      "港城",
      "zj"
    ],
    "tagline": "中国大陆最南端，海鲜与法式风情",
    "heroImageKey": "city_zhanjiang",
    "bestSeason": "10-12月、3-4月",
    "hub": "湛江吴川机场 / 湛江站、湛江西站",
    "areas": [
      {
        "id": "center",
        "name": "赤坎-老街片区",
        "hint": "赤坎老街适合步行，广州湾历史建筑集中"
      },
      {
        "id": "scenic",
        "name": "湖光岩-麻章片区",
        "hint": "湖光岩距市区约30分钟车程"
      }
    ]
  },
  {
    "id": "zhaoqing",
    "name": "肇庆",
    "province": "广东",
    "aliases": [
      "肇庆",
      "端州",
      "zq"
    ],
    "tagline": "岭南名郡，七星岩与鼎湖山",
    "heroImageKey": "city_zhaoqing",
    "bestSeason": "10-12月、3-4月",
    "hub": "无民航机场，最近广州白云机场 / 肇庆站、肇庆东站",
    "areas": [
      {
        "id": "center",
        "name": "端州-宋城墙片区",
        "hint": "肇庆站可达，宋城墙与披云楼适合步行"
      },
      {
        "id": "scenic",
        "name": "七星岩-鼎湖山片区",
        "hint": "七星岩近市区，鼎湖山距市区约30分钟车程"
      }
    ]
  },
  {
    "id": "jiangmen",
    "name": "江门",
    "province": "广东",
    "aliases": [
      "江门",
      "五邑",
      "jm"
    ],
    "tagline": "中国侨都，开平碉楼与小鸟天堂",
    "heroImageKey": "city_jiangmen",
    "bestSeason": "10-12月、3-4月",
    "hub": "无民航机场，最近广州白云机场 / 江门站、江门东站",
    "areas": [
      {
        "id": "center",
        "name": "蓬江-长堤片区",
        "hint": "江门站可达，长堤风貌街适合步行"
      },
      {
        "id": "scenic",
        "name": "开平碉楼片区",
        "hint": "开平碉楼距市区约1小时车程，建议自驾"
      }
    ]
  },
  {
    "id": "maoming",
    "name": "茂名",
    "province": "广东",
    "aliases": [
      "茂名",
      "油城",
      "mm"
    ],
    "tagline": "南方油城，滨海浪漫与荔枝之乡",
    "heroImageKey": "city_maoming",
    "bestSeason": "10-12月、3-5月",
    "hub": "无民航机场，最近湛江吴川机场 / 茂名站、茂名西站",
    "areas": [
      {
        "id": "center",
        "name": "茂南-市区片区",
        "hint": "茂名站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "中国第一滩-电白片区",
        "hint": "中国第一滩距市区约30分钟车程"
      }
    ]
  },
  {
    "id": "huizhou",
    "name": "惠州",
    "province": "广东",
    "aliases": [
      "惠州",
      "鹅城",
      "hz"
    ],
    "tagline": "半城山色半城湖，罗浮山与巽寮湾",
    "heroImageKey": "city_huizhou",
    "bestSeason": "10-12月、3-5月",
    "hub": "惠州平潭机场 / 惠州站、惠州北站、惠州南站",
    "areas": [
      {
        "id": "center",
        "name": "惠城-西湖片区",
        "hint": "惠州西湖近市区，适合步行环湖"
      },
      {
        "id": "scenic",
        "name": "巽寮湾-惠东片区",
        "hint": "巽寮湾距市区约1小时车程，海滨度假"
      }
    ]
  },
  {
    "id": "meizhou",
    "name": "梅州",
    "province": "广东",
    "aliases": [
      "梅州",
      "客都",
      "mz"
    ],
    "tagline": "世界客都，客家围龙屋与慢生活",
    "heroImageKey": "city_meizhou",
    "bestSeason": "10-12月、3-4月",
    "hub": "梅州梅县机场 / 梅州站、梅州西站",
    "areas": [
      {
        "id": "center",
        "name": "梅江-江南片区",
        "hint": "梅州站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "雁南飞-梅县片区",
        "hint": "雁南飞距市区约40分钟车程"
      }
    ]
  },
  {
    "id": "shanwei",
    "name": "汕尾",
    "province": "广东",
    "aliases": [
      "汕尾",
      "海陆丰",
      "sw"
    ],
    "tagline": "海陆丰红色热土，红海湾与海鲜",
    "heroImageKey": "city_shanwei",
    "bestSeason": "10-12月、4-5月",
    "hub": "无民航机场，最近揭阳潮汕机场 / 汕尾站",
    "areas": [
      {
        "id": "center",
        "name": "城区-二马路片区",
        "hint": "汕尾站可达，二马路美食街适合步行"
      },
      {
        "id": "scenic",
        "name": "红海湾片区",
        "hint": "红海湾距市区约30分钟车程"
      }
    ]
  },
  {
    "id": "heyuan",
    "name": "河源",
    "province": "广东",
    "aliases": [
      "河源",
      "槎城",
      "hy"
    ],
    "tagline": "客家古邑，万绿湖与恐龙之乡",
    "heroImageKey": "city_heyuan",
    "bestSeason": "10-12月、3-5月",
    "hub": "无民航机场，最近广州白云机场 / 河源站、河源东站",
    "areas": [
      {
        "id": "center",
        "name": "源城-太平古街片区",
        "hint": "河源站可达，太平古街适合步行"
      },
      {
        "id": "scenic",
        "name": "万绿湖片区",
        "hint": "万绿湖距市区约20分钟车程"
      }
    ]
  },
  {
    "id": "yangjiang",
    "name": "阳江",
    "province": "广东",
    "aliases": [
      "阳江",
      "鼍城",
      "yj"
    ],
    "tagline": "海陵岛与刀剪之都，南海渔港",
    "heroImageKey": "city_yangjiang",
    "bestSeason": "10-12月、4-5月",
    "hub": "无民航机场，最近珠海金湾机场 / 阳江站",
    "areas": [
      {
        "id": "center",
        "name": "江城-市区片区",
        "hint": "阳江站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "海陵岛片区",
        "hint": "海陵岛距市区约30分钟车程，经海陵大堤上岛"
      }
    ]
  },
  {
    "id": "qingyuan",
    "name": "清远",
    "province": "广东",
    "aliases": [
      "清远",
      "凤城",
      "qy"
    ],
    "tagline": "珠三角后花园，英西峰林与温泉",
    "heroImageKey": "city_qingyuan",
    "bestSeason": "10-12月、3-5月",
    "hub": "无民航机场，最近广州白云机场 / 清远站、清城站",
    "areas": [
      {
        "id": "center",
        "name": "清城-北江片区",
        "hint": "清远站可达，北江两岸适合漫步"
      },
      {
        "id": "scenic",
        "name": "英德-英西峰林片区",
        "hint": "英西峰林距市区约1小时车程，建议自驾"
      }
    ]
  },
  {
    "id": "dongguan",
    "name": "东莞",
    "province": "广东",
    "aliases": [
      "东莞",
      "莞城",
      "dg"
    ],
    "tagline": "世界工厂，岭南园林与烧鹅濑粉",
    "heroImageKey": "city_dongguan",
    "bestSeason": "10-12月、3-4月",
    "hub": "无民航机场，最近广州白云机场/深圳宝安机场 / 东莞站、东莞南站、虎门站",
    "areas": [
      {
        "id": "center",
        "name": "南城-鸿福路片区",
        "hint": "地铁2号线鸿福路站，CBD核心"
      },
      {
        "id": "scenic",
        "name": "松山湖片区",
        "hint": "松山湖环湖绿道适合骑行，华为欧洲小镇打卡"
      }
    ]
  },
  {
    "id": "zhongshan",
    "name": "中山",
    "province": "广东",
    "aliases": [
      "中山",
      "香山",
      "zs"
    ],
    "tagline": "伟人故里，石岐乳鸽与岭南水乡",
    "heroImageKey": "city_zhongshan",
    "bestSeason": "10-12月、3-4月",
    "hub": "无民航机场，最近广州白云机场/珠海金湾机场 / 中山站、中山北站",
    "areas": [
      {
        "id": "center",
        "name": "石岐-孙文西路片区",
        "hint": "孙文西路步行街适合步行，骑楼老街"
      },
      {
        "id": "scenic",
        "name": "翠亨-孙中山故里片区",
        "hint": "孙中山故里距市区约30分钟车程"
      }
    ]
  },
  {
    "id": "chaozhou",
    "name": "潮州",
    "province": "广东",
    "aliases": [
      "潮州",
      "凤城",
      "cz"
    ],
    "tagline": "潮汕文化发源地，广济桥与工夫茶",
    "heroImageKey": "city_chaozhou",
    "bestSeason": "10-12月、3-4月",
    "hub": "揭阳潮汕国际机场 / 潮州站、潮汕站",
    "areas": [
      {
        "id": "center",
        "name": "湘桥-牌坊街片区",
        "hint": "牌坊街适合步行，古城景点集中"
      },
      {
        "id": "scenic",
        "name": "广济桥-韩江片区",
        "hint": "广济桥横跨韩江，夜景灯光秀"
      }
    ]
  },
  {
    "id": "jieyang",
    "name": "揭阳",
    "province": "广东",
    "aliases": [
      "揭阳",
      "榕城",
      "jy"
    ],
    "tagline": "潮汕古邑，揭阳楼与青狮文化",
    "heroImageKey": "city_jieyang",
    "bestSeason": "10-12月、3-4月",
    "hub": "揭阳潮汕国际机场 / 揭阳站、揭阳机场站",
    "areas": [
      {
        "id": "center",
        "name": "榕城-进贤门片区",
        "hint": "揭阳站可达，进贤门与揭阳学宫适合步行"
      },
      {
        "id": "scenic",
        "name": "黄岐山片区",
        "hint": "黄岐山近市区，黄满寨瀑布在揭西需乘车"
      }
    ]
  },
  {
    "id": "yunfu",
    "name": "云浮",
    "province": "广东",
    "aliases": [
      "云浮",
      "石都",
      "yf"
    ],
    "tagline": "中国石都，六祖故里与禅意山水",
    "heroImageKey": "city_yunfu",
    "bestSeason": "10-12月、3-5月",
    "hub": "无民航机场，最近广州白云机场 / 云浮站、云浮东站",
    "areas": [
      {
        "id": "center",
        "name": "云城-市区片区",
        "hint": "云浮站可达，市区公交便利"
      },
      {
        "id": "scenic",
        "name": "六祖故里-新兴片区",
        "hint": "六祖故里距市区约40分钟车程"
      }
    ]
  },
  {
    "id": "nanning",
    "name": "南宁",
    "province": "广西",
    "aliases": [
      "南宁",
      "绿城",
      "邕城",
      "nn"
    ],
    "tagline": "半城绿树半城楼，老友粉与邕江夜色",
    "heroImageKey": "city_nanning",
    "bestSeason": "3-5月、9-11月",
    "hub": "南宁吴圩国际机场 / 南宁东站、南宁站",
    "areas": [
      {
        "id": "center",
        "name": "朝阳广场-三街两巷片区",
        "hint": "地铁1/2号线朝阳广场站，步行可达三街两巷与中山路"
      },
      {
        "id": "scenic",
        "name": "青秀山-邕江片区",
        "hint": "地铁3号线青秀山站，景区观光车串联各景点"
      }
    ]
  },
  {
    "id": "liuzhou",
    "name": "柳州",
    "province": "广西",
    "aliases": [
      "柳州",
      "龙城",
      "lz"
    ],
    "tagline": "一碗螺蛳粉带火的工业山水城",
    "heroImageKey": "city_liuzhou",
    "bestSeason": "3-5月、9-11月",
    "hub": "柳州白莲机场 / 柳州站",
    "areas": [
      {
        "id": "center",
        "name": "五星街-柳江片区",
        "hint": "市中心五星步行街，柳江夜景与音乐喷泉步行可达"
      },
      {
        "id": "scenic",
        "name": "龙潭公园-马鞍山片区",
        "hint": "公交/打车可达龙潭公园，马鞍山可登顶俯瞰柳江"
      }
    ]
  },
  {
    "id": "guilin",
    "name": "桂林",
    "province": "广西",
    "aliases": [
      "桂林",
      "山水甲天下",
      "gl"
    ],
    "tagline": "桂林山水甲天下，漓江烟雨入画来",
    "heroImageKey": "city_guilin",
    "bestSeason": "4-10月",
    "hub": "桂林两江国际机场 / 桂林北站、桂林站",
    "areas": [
      {
        "id": "center",
        "name": "两江四湖-象鼻山片区",
        "hint": "市中心步行可达象鼻山与两江四湖，夜游船在文昌桥码头"
      },
      {
        "id": "scenic",
        "name": "漓江-阳朔片区",
        "hint": "漓江游船磨盘山/竹江码头发船，阳朔需乘车约1.5小时"
      }
    ]
  },
  {
    "id": "wuzhou",
    "name": "梧州",
    "province": "广西",
    "aliases": [
      "梧州",
      "百年商埠",
      "wz"
    ],
    "tagline": "百年骑楼商埠，六堡茶与龟苓膏之乡",
    "heroImageKey": "city_wuzhou",
    "bestSeason": "3-5月、9-11月",
    "hub": "梧州西江机场 / 梧州南站",
    "areas": [
      {
        "id": "oldtown",
        "name": "骑楼城-西江片区",
        "hint": "河东骑楼城步行游览，西江夜景可沿江漫步"
      }
    ]
  },
  {
    "id": "beihai",
    "name": "北海",
    "province": "广西",
    "aliases": [
      "北海",
      "珠城",
      "bh"
    ],
    "tagline": "天下第一滩银滩，涠洲岛与老街侨港",
    "heroImageKey": "city_beihai",
    "bestSeason": "4-11月",
    "hub": "北海福成机场 / 北海站",
    "areas": [
      {
        "id": "center",
        "name": "北海老街-侨港片区",
        "hint": "老街步行游览，侨港风情街夜市打车约15分钟"
      },
      {
        "id": "scenic",
        "name": "银滩-涠洲岛片区",
        "hint": "银滩市区公交可达，涠洲岛需在国际客运港乘船约1小时"
      }
    ]
  },
  {
    "id": "fangchenggang",
    "name": "防城港",
    "province": "广西",
    "aliases": [
      "防城港",
      "边海之城",
      "fcg"
    ],
    "tagline": "边海相连，京族三岛与东兴口岸",
    "heroImageKey": "city_fangchenggang",
    "bestSeason": "4-11月",
    "hub": "无民航机场，最近南宁吴圩国际机场 / 防城港北站",
    "areas": [
      {
        "id": "scenic",
        "name": "京岛-东兴片区",
        "hint": "京岛金滩与东兴口岸需乘车，市区至东兴约1小时"
      }
    ]
  },
  {
    "id": "qinzhou",
    "name": "钦州",
    "province": "广西",
    "aliases": [
      "钦州",
      "大蚝之乡",
      "qz"
    ],
    "tagline": "中国大蚝之乡，坭兴陶与三娘湾",
    "heroImageKey": "city_qinzhou",
    "bestSeason": "4-11月",
    "hub": "无民航机场，最近南宁吴圩国际机场 / 钦州东站",
    "areas": [
      {
        "id": "center",
        "name": "钦州老街-坭兴陶片区",
        "hint": "老街与坭兴陶艺术馆市区步行可达"
      },
      {
        "id": "scenic",
        "name": "三娘湾片区",
        "hint": "三娘湾需乘车约40分钟，可观中华白海豚"
      }
    ]
  },
  {
    "id": "guigang",
    "name": "贵港",
    "province": "广西",
    "aliases": [
      "贵港",
      "荷城",
      "gg"
    ],
    "tagline": "荷城荷香，桂平西山与浔江风光",
    "heroImageKey": "city_guigang",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近南宁吴圩国际机场 / 贵港站",
    "areas": [
      {
        "id": "center",
        "name": "东湖-市区片区",
        "hint": "东湖公园市区步行可达"
      },
      {
        "id": "scenic",
        "name": "桂平西山片区",
        "hint": "桂平西山需乘车约1小时"
      }
    ]
  },
  {
    "id": "yulin_gx",
    "name": "玉林",
    "province": "广西",
    "aliases": [
      "玉林",
      "郁林",
      "yl"
    ],
    "tagline": "岭南都会，云天文化城与牛肉巴",
    "heroImageKey": "city_yulin_gx",
    "bestSeason": "3-5月、9-11月",
    "hub": "玉林福绵机场 / 玉林站",
    "areas": [
      {
        "id": "center",
        "name": "云天文化城-市区片区",
        "hint": "云天文化城市区打车可达"
      },
      {
        "id": "scenic",
        "name": "容县都峤山-真武阁片区",
        "hint": "容县景点需乘车约1小时"
      }
    ]
  },
  {
    "id": "baise",
    "name": "百色",
    "province": "广西",
    "aliases": [
      "百色",
      "红色之城",
      "bs"
    ],
    "tagline": "红色起义纪念地，芒果之乡与天坑峡谷",
    "heroImageKey": "city_baise",
    "bestSeason": "3-5月、9-11月",
    "hub": "百色巴马机场 / 百色站",
    "areas": [
      {
        "id": "center",
        "name": "百色起义纪念园片区",
        "hint": "纪念园市区步行/公交可达"
      },
      {
        "id": "scenic",
        "name": "靖西通灵大峡谷片区",
        "hint": "通灵大峡谷需乘车约1.5小时"
      }
    ]
  },
  {
    "id": "hezhou",
    "name": "贺州",
    "province": "广西",
    "aliases": [
      "贺州",
      "黄姚古镇",
      "hz"
    ],
    "tagline": "黄姚古镇梦境家园，姑婆山森林氧吧",
    "heroImageKey": "city_hezhou",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近桂林两江国际机场 / 贺州站",
    "areas": [
      {
        "id": "scenic",
        "name": "黄姚古镇-姑婆山片区",
        "hint": "黄姚古镇需乘车约1小时，姑婆山约40分钟"
      }
    ]
  },
  {
    "id": "hechi",
    "name": "河池",
    "province": "广西",
    "aliases": [
      "河池",
      "长寿之乡",
      "hc"
    ],
    "tagline": "刘三姐故乡，巴马长寿与水晶宫",
    "heroImageKey": "city_hechi",
    "bestSeason": "3-5月、9-11月",
    "hub": "河池金城江机场 / 河池西站",
    "areas": [
      {
        "id": "scenic",
        "name": "宜州-巴马片区",
        "hint": "刘三姐故里在宜州，巴马水晶宫需乘车约2小时"
      }
    ]
  },
  {
    "id": "laibin",
    "name": "来宾",
    "province": "广西",
    "aliases": [
      "来宾",
      "糖都",
      "lb"
    ],
    "tagline": "桂中糖都，金秀圣堂山瑶族风情",
    "heroImageKey": "city_laibin",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近南宁吴圩国际机场 / 来宾北站",
    "areas": [
      {
        "id": "scenic",
        "name": "金秀圣堂山片区",
        "hint": "金秀圣堂山需乘车约2小时"
      }
    ]
  },
  {
    "id": "chongzuo",
    "name": "崇左",
    "province": "广西",
    "aliases": [
      "崇左",
      "德天瀑布",
      "cz"
    ],
    "tagline": "德天跨国瀑布，明仕田园壮乡山水",
    "heroImageKey": "city_chongzuo",
    "bestSeason": "4-11月",
    "hub": "无民航机场，最近南宁吴圩国际机场 / 崇左南站",
    "areas": [
      {
        "id": "scenic",
        "name": "德天瀑布-明仕田园片区",
        "hint": "德天瀑布与明仕田园需乘车约1.5小时"
      }
    ]
  },
  {
    "id": "haikou",
    "name": "海口",
    "province": "海南",
    "aliases": [
      "海口",
      "椰城",
      "hk"
    ],
    "tagline": "骑楼老街与火山地质，椰风海韵老爸茶",
    "heroImageKey": "city_haikou",
    "bestSeason": "10月-次年4月",
    "hub": "海口美兰国际机场 / 海口东站、海口站",
    "areas": [
      {
        "id": "oldtown",
        "name": "骑楼老街-得胜沙片区",
        "hint": "骑楼老街步行游览，得胜沙与博爱路老街相连"
      },
      {
        "id": "scenic",
        "name": "火山口-万绿园片区",
        "hint": "雷琼火山口打车约30分钟，万绿园市区滨海"
      }
    ]
  },
  {
    "id": "sanya",
    "name": "三亚",
    "province": "海南",
    "aliases": [
      "三亚",
      "鹿城",
      "sy"
    ],
    "tagline": "热带度假天堂，亚龙湾海棠湾碧海银沙",
    "heroImageKey": "city_sanya",
    "bestSeason": "10月-次年4月",
    "hub": "三亚凤凰国际机场 / 三亚站",
    "areas": [
      {
        "id": "center",
        "name": "三亚湾-大东海片区",
        "hint": "三亚湾与大东海近市区，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "亚龙湾-海棠湾片区",
        "hint": "亚龙湾海棠湾需打车约30-50分钟，蜈支洲岛在海棠湾乘船"
      }
    ]
  },
  {
    "id": "sansha",
    "name": "三沙",
    "province": "海南",
    "aliases": [
      "三沙",
      "西沙",
      "ss"
    ],
    "tagline": "中国最南端城市，西沙群岛的碧海深蓝",
    "heroImageKey": "city_sansha",
    "bestSeason": "4-6月（以邮轮班期与海况为准）",
    "hub": "无常规铁路/民航，经三亚凤凰岛邮轮码头前往",
    "areas": [
      {
        "id": "scenic",
        "name": "永兴岛片区",
        "hint": "永兴岛为三沙市政府驻地，需乘西沙邮轮或包机前往，受海况与班期限制"
      }
    ]
  },
  {
    "id": "danzhou",
    "name": "儋州",
    "province": "海南",
    "aliases": [
      "儋州",
      "儋耳",
      "dz"
    ],
    "tagline": "东坡书院遗韵，海花岛与热带植物园",
    "heroImageKey": "city_danzhou",
    "bestSeason": "10月-次年4月",
    "hub": "无民航机场，最近海口美兰国际机场 / 儋州站（海南西环高铁）",
    "areas": [
      {
        "id": "center",
        "name": "那大镇-东坡书院片区",
        "hint": "东坡书院在那大镇，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "海花岛片区",
        "hint": "海花岛需打车约20分钟"
      }
    ]
  },
  {
    "id": "guiyang",
    "name": "贵阳",
    "province": "贵州",
    "aliases": [
      "贵阳",
      "林城",
      "gy"
    ],
    "tagline": "山水环抱的林城，酸汤鱼与丝娃娃",
    "heroImageKey": "city_guiyang",
    "bestSeason": "3-5月、9-11月",
    "hub": "贵阳龙洞堡国际机场 / 贵阳北站、贵阳站",
    "areas": [
      {
        "id": "center",
        "name": "喷水池-甲秀楼片区",
        "hint": "地铁1号线喷水池站，甲秀楼步行可达"
      },
      {
        "id": "scenic",
        "name": "黔灵山-花溪片区",
        "hint": "黔灵山近市区步行可达，花溪需乘车约40分钟"
      }
    ]
  },
  {
    "id": "liupanshui",
    "name": "六盘水",
    "province": "贵州",
    "aliases": [
      "六盘水",
      "凉都",
      "lps"
    ],
    "tagline": "19度的夏天凉都，乌蒙草原与烙锅",
    "heroImageKey": "city_liupanshui",
    "bestSeason": "6-9月（避暑）",
    "hub": "六盘水月照机场 / 六盘水站",
    "areas": [
      {
        "id": "center",
        "name": "钟山区-明湖片区",
        "hint": "明湖湿地公园近市区步行可达"
      },
      {
        "id": "scenic",
        "name": "乌蒙大草原片区",
        "hint": "乌蒙大草原需乘车约1.5小时"
      }
    ]
  },
  {
    "id": "zunyi",
    "name": "遵义",
    "province": "贵州",
    "aliases": [
      "遵义",
      "红色之城",
      "zy"
    ],
    "tagline": "遵义会议会址，茅台酒香与赤水丹霞",
    "heroImageKey": "city_zunyi",
    "bestSeason": "3-5月、9-11月",
    "hub": "遵义新舟机场 / 遵义站",
    "areas": [
      {
        "id": "center",
        "name": "遵义会议会址-老城片区",
        "hint": "遵义会议会址市区步行可达"
      },
      {
        "id": "scenic",
        "name": "赤水-茅台片区",
        "hint": "赤水丹霞与茅台镇需乘车约1.5-2小时"
      }
    ]
  },
  {
    "id": "anshun",
    "name": "安顺",
    "province": "贵州",
    "aliases": [
      "安顺",
      "瀑布之乡",
      "as"
    ],
    "tagline": "黄果树瀑布壮景，龙宫喀斯特奇观",
    "heroImageKey": "city_anshun",
    "bestSeason": "6-10月（瀑布丰水期）",
    "hub": "安顺黄果树机场 / 安顺西站",
    "areas": [
      {
        "id": "scenic",
        "name": "黄果树-龙宫片区",
        "hint": "黄果树与龙宫需乘车约40分钟"
      }
    ]
  },
  {
    "id": "bijie",
    "name": "毕节",
    "province": "贵州",
    "aliases": [
      "毕节",
      "杜鹃之城",
      "bj"
    ],
    "tagline": "百里杜鹃地球彩带，草海黑颈鹤",
    "heroImageKey": "city_bijie",
    "bestSeason": "3-5月（杜鹃花期）、11-3月（草海观鹤）",
    "hub": "毕节飞雄机场 / 毕节站",
    "areas": [
      {
        "id": "center",
        "name": "七星关区市区",
        "hint": "市区住宿餐饮集中"
      },
      {
        "id": "scenic",
        "name": "百里杜鹃-威宁草海片区",
        "hint": "百里杜鹃需乘车约1小时，威宁草海约2小时"
      }
    ]
  },
  {
    "id": "tongren",
    "name": "铜仁",
    "province": "贵州",
    "aliases": [
      "铜仁",
      "梵净山",
      "tr"
    ],
    "tagline": "梵净山佛教名山，朱砂古镇与抹茶",
    "heroImageKey": "city_tongren",
    "bestSeason": "4-10月",
    "hub": "铜仁凤凰机场 / 铜仁站",
    "areas": [
      {
        "id": "scenic",
        "name": "梵净山-江口片区",
        "hint": "梵净山需乘车约1小时"
      },
      {
        "id": "center",
        "name": "朱砂古镇-市区片区",
        "hint": "朱砂古镇在万山区，需乘车约40分钟"
      }
    ]
  },
  {
    "id": "qianxinan",
    "name": "黔西南州",
    "province": "贵州",
    "aliases": [
      "黔西南州",
      "兴义",
      "qxn"
    ],
    "tagline": "兴义万峰林喀斯特峰丛，马岭河峡谷",
    "heroImageKey": "city_qianxinan",
    "bestSeason": "3-5月、9-11月",
    "hub": "兴义万峰林机场 / 兴义站",
    "areas": [
      {
        "id": "center",
        "name": "兴义市区",
        "hint": "兴义市中心住宿餐饮集中"
      },
      {
        "id": "scenic",
        "name": "万峰林-马岭河峡谷片区",
        "hint": "万峰林与马岭河峡谷距市区约30分钟车程"
      }
    ]
  },
  {
    "id": "qiandongnan",
    "name": "黔东南州",
    "province": "贵州",
    "aliases": [
      "黔东南州",
      "凯里",
      "qdn"
    ],
    "tagline": "西江千户苗寨灯海，镇远古镇㵲阳河",
    "heroImageKey": "city_qiandongnan",
    "bestSeason": "3-5月、9-11月",
    "hub": "凯里黄平机场 / 凯里南站",
    "areas": [
      {
        "id": "center",
        "name": "凯里市区",
        "hint": "凯里市中心住宿餐饮集中"
      },
      {
        "id": "scenic",
        "name": "西江苗寨-镇远古镇片区",
        "hint": "西江苗寨需乘车约1小时，镇远古镇约1.5小时"
      }
    ]
  },
  {
    "id": "qiannan",
    "name": "黔南州",
    "province": "贵州",
    "aliases": [
      "黔南州",
      "都匀",
      "qn"
    ],
    "tagline": "荔波小七孔碧水，都匀毛尖茶香与中国天眼",
    "heroImageKey": "city_qiannan",
    "bestSeason": "4-10月",
    "hub": "无民航机场（都匀），最近贵阳龙洞堡国际机场；荔波机场 / 都匀东站",
    "areas": [
      {
        "id": "center",
        "name": "都匀市区",
        "hint": "都匀市中心住宿餐饮集中"
      },
      {
        "id": "scenic",
        "name": "荔波小七孔-平塘天眼片区",
        "hint": "荔波小七孔需乘车约2小时，平塘天眼约1.5小时"
      }
    ]
  },
  {
    "id": "zigong",
    "name": "自贡",
    "province": "四川",
    "aliases": [
      "自贡",
      "盐都",
      "zg"
    ],
    "tagline": "千年盐都恐龙之乡，南国灯城彩灯璀璨",
    "heroImageKey": "city_zigong",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近宜宾五粮液机场 / 自贡站（成自宜高铁）",
    "areas": [
      {
        "id": "center",
        "name": "自流井-恐龙博物馆片区",
        "hint": "市区公交/打车可达恐龙博物馆与盐业历史博物馆"
      },
      {
        "id": "scenic",
        "name": "中华彩灯大世界片区",
        "hint": "彩灯大世界在东部新城，灯会期间建议打车前往"
      }
    ]
  },
  {
    "id": "panzhihua",
    "name": "攀枝花",
    "province": "四川",
    "aliases": [
      "攀枝花",
      "钢城",
      "pzh"
    ],
    "tagline": "阳光花城康养胜地，芒果飘香四季如春",
    "heroImageKey": "city_panzhihua",
    "bestSeason": "11月-次年3月",
    "hub": "攀枝花保安营机场 / 攀枝花南站（成昆铁路）",
    "areas": [
      {
        "id": "center",
        "name": "东区-炳草岗片区",
        "hint": "市中心炳草岗，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "二滩-格萨拉片区",
        "hint": "二滩国家森林公园与格萨拉需自驾或包车前往"
      }
    ]
  },
  {
    "id": "luzhou",
    "name": "泸州",
    "province": "四川",
    "aliases": [
      "泸州",
      "酒城",
      "lz"
    ],
    "tagline": "中国酒城泸州老窖，长江之滨窖香四溢",
    "heroImageKey": "city_luzhou",
    "bestSeason": "3-5月、9-11月",
    "hub": "泸州云龙机场 / 泸州站",
    "areas": [
      {
        "id": "center",
        "name": "江阳区-泸州老窖片区",
        "hint": "市中心江阳区，泸州老窖旅游区公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "张坝桂圆林-尧坝古镇片区",
        "hint": "张坝桂圆林近市区，尧坝古镇在合江县需打车约40分钟"
      }
    ]
  },
  {
    "id": "deyang",
    "name": "德阳",
    "province": "四川",
    "aliases": [
      "德阳",
      "旌城",
      "dy"
    ],
    "tagline": "三星堆古蜀文明之源，重装之都文庙悠长",
    "heroImageKey": "city_deyang",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近成都天府国际机场 / 德阳站（西成高铁）",
    "areas": [
      {
        "id": "center",
        "name": "旌阳-德阳文庙片区",
        "hint": "市中心旌阳区，德阳文庙步行可达"
      },
      {
        "id": "scenic",
        "name": "广汉三星堆片区",
        "hint": "三星堆博物馆在广汉市，德阳打车/城际约30分钟"
      }
    ]
  },
  {
    "id": "mianyang",
    "name": "绵阳",
    "province": "四川",
    "aliases": [
      "绵阳",
      "涪城",
      "my"
    ],
    "tagline": "中国科技城李白故里，九皇山药王谷山水清幽",
    "heroImageKey": "city_mianyang",
    "bestSeason": "3-5月、9-11月",
    "hub": "绵阳南郊机场 / 绵阳站（西成高铁）",
    "areas": [
      {
        "id": "center",
        "name": "涪城-越王楼片区",
        "hint": "市中心涪城区，越王楼临涪江，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "九皇山-李白故里片区",
        "hint": "九皇山在北川县、李白故里在江油青莲，需打车或城际前往"
      }
    ]
  },
  {
    "id": "guangyuan",
    "name": "广元",
    "province": "四川",
    "aliases": [
      "广元",
      "利州",
      "gy"
    ],
    "tagline": "剑门蜀道女皇故里，一夫当关万夫莫开",
    "heroImageKey": "city_guangyuan",
    "bestSeason": "4-5月、9-11月",
    "hub": "广元盘龙机场 / 广元站（西成高铁）",
    "areas": [
      {
        "id": "center",
        "name": "利州-皇泽寺片区",
        "hint": "市中心利州区，皇泽寺临嘉陵江，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "剑门关-昭化古城片区",
        "hint": "剑门关在剑阁县，广元打车/高铁约40分钟"
      }
    ]
  },
  {
    "id": "suining",
    "name": "遂宁",
    "province": "四川",
    "aliases": [
      "遂宁",
      "斗城",
      "sn"
    ],
    "tagline": "中国观音故里，中国死海漂浮养生",
    "heroImageKey": "city_suining",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近成都天府国际机场 / 遂宁站（达成铁路）",
    "areas": [
      {
        "id": "center",
        "name": "船山-广德寺片区",
        "hint": "市中心船山区，广德寺、灵泉寺公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "中国死海片区",
        "hint": "中国死海在大英县，遂宁打车约40分钟"
      }
    ]
  },
  {
    "id": "neijiang",
    "name": "内江",
    "province": "四川",
    "aliases": [
      "内江",
      "甜城",
      "nj"
    ],
    "tagline": "大千故里甜城内江，石牌坊群镌刻岁月",
    "heroImageKey": "city_neijiang",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近成都天府国际机场 / 内江北站（成渝高铁）",
    "areas": [
      {
        "id": "center",
        "name": "市中区-大千园片区",
        "hint": "市中心市中区，大千园临沱江，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "隆昌石牌坊片区",
        "hint": "隆昌石牌坊在隆昌市，内江打车/高铁约30分钟"
      }
    ]
  },
  {
    "id": "leshan",
    "name": "乐山",
    "province": "四川",
    "aliases": [
      "乐山",
      "嘉州",
      "ls"
    ],
    "tagline": "乐山大佛峨眉山双遗产，钵钵鸡跷脚牛肉飘香",
    "heroImageKey": "city_leshan",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近成都天府国际机场 / 乐山站（成贵高铁）",
    "areas": [
      {
        "id": "center",
        "name": "市中区-乐山大佛片区",
        "hint": "乐山大佛景区在市中区凌云山，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "峨眉山片区",
        "hint": "峨眉山在峨眉山市，乐山高铁/打车约30分钟"
      }
    ]
  },
  {
    "id": "nanchong",
    "name": "南充",
    "province": "四川",
    "aliases": [
      "南充",
      "果城",
      "nc"
    ],
    "tagline": "阆中古城春节之源，嘉陵江畔绸都悠长",
    "heroImageKey": "city_nanchong",
    "bestSeason": "3-5月、9-11月",
    "hub": "南充高坪机场 / 南充北站（兰渝铁路）",
    "areas": [
      {
        "id": "center",
        "name": "顺庆-西山片区",
        "hint": "市中心顺庆区，西山风景区公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "阆中古城片区",
        "hint": "阆中古城在阆中市，南充高铁/打车约1小时"
      }
    ]
  },
  {
    "id": "meishan",
    "name": "眉山",
    "province": "四川",
    "aliases": [
      "眉山",
      "眉州",
      "ms"
    ],
    "tagline": "三苏故里东坡文化，瓦屋山柳江古镇清幽",
    "heroImageKey": "city_meishan",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近成都天府国际机场 / 眉山东站（成贵高铁）",
    "areas": [
      {
        "id": "center",
        "name": "东坡区-三苏祠片区",
        "hint": "市中心东坡区，三苏祠步行可达"
      },
      {
        "id": "scenic",
        "name": "瓦屋山-柳江古镇片区",
        "hint": "瓦屋山、柳江古镇在洪雅县，眉山打车约1.5小时"
      }
    ]
  },
  {
    "id": "yibin",
    "name": "宜宾",
    "province": "四川",
    "aliases": [
      "宜宾",
      "酒都",
      "yb"
    ],
    "tagline": "万里长江第一城五粮液，蜀南竹海翠浪接天",
    "heroImageKey": "city_yibin",
    "bestSeason": "3-5月、9-11月",
    "hub": "宜宾五粮液机场 / 宜宾西站（成贵高铁）",
    "areas": [
      {
        "id": "center",
        "name": "翠屏-合江门片区",
        "hint": "市中心翠屏区，合江门三江汇流，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "蜀南竹海-李庄片区",
        "hint": "蜀南竹海在长宁县、李庄古镇近市区，需打车前往"
      }
    ]
  },
  {
    "id": "guangan",
    "name": "广安",
    "province": "四川",
    "aliases": [
      "广安",
      "賨城",
      "ga"
    ],
    "tagline": "邓小平故里红色广安，华蓥山雄奇川东",
    "heroImageKey": "city_guangan",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近重庆江北国际机场 / 广安南站",
    "areas": [
      {
        "id": "center",
        "name": "广安区-邓小平故里片区",
        "hint": "邓小平故里在协兴镇，市区公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "华蓥山片区",
        "hint": "华蓥山在华蓥市，广安打车约1小时"
      }
    ]
  },
  {
    "id": "dazhou",
    "name": "达州",
    "province": "四川",
    "aliases": [
      "达州",
      "通州",
      "dz"
    ],
    "tagline": "巴山大峡谷雄奇，灯影牛肉薄如蝉翼",
    "heroImageKey": "city_dazhou",
    "bestSeason": "4-5月、9-11月",
    "hub": "达州金垭机场 / 达州站（襄渝铁路）",
    "areas": [
      {
        "id": "center",
        "name": "通川-市区片区",
        "hint": "市中心通川区，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "巴山大峡谷-八台山片区",
        "hint": "巴山大峡谷在宣汉县、八台山在万源市，需自驾或包车"
      }
    ]
  },
  {
    "id": "yaan",
    "name": "雅安",
    "province": "四川",
    "aliases": [
      "雅安",
      "雨城",
      "ya"
    ],
    "tagline": "熊猫故乡蒙顶山茶，碧峰峡上里古镇清幽",
    "heroImageKey": "city_yaan",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近成都双流国际机场 / 雅安站（成雅铁路）",
    "areas": [
      {
        "id": "center",
        "name": "雨城-市区片区",
        "hint": "市中心雨城区，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "碧峰峡-蒙顶山片区",
        "hint": "碧峰峡近市区、蒙顶山在名山区，打车约30分钟"
      }
    ]
  },
  {
    "id": "bazhong",
    "name": "巴中",
    "province": "四川",
    "aliases": [
      "巴中",
      "巴州",
      "bz"
    ],
    "tagline": "光雾山红叶天下奇，诺水河溶洞恩阳古镇",
    "heroImageKey": "city_bazhong",
    "bestSeason": "10-11月（红叶）、4-5月",
    "hub": "巴中恩阳机场 / 巴中站（汉巴南铁路）",
    "areas": [
      {
        "id": "center",
        "name": "巴州-恩阳古镇片区",
        "hint": "市中心巴州区，恩阳古镇打车约30分钟"
      },
      {
        "id": "scenic",
        "name": "光雾山-诺水河片区",
        "hint": "光雾山在南江县、诺水河在通江县，需自驾或包车"
      }
    ]
  },
  {
    "id": "ziyang",
    "name": "资阳",
    "province": "四川",
    "aliases": [
      "资阳",
      "雁城",
      "zy"
    ],
    "tagline": "安岳石刻东方维纳斯，陈毅故里柠檬之乡",
    "heroImageKey": "city_ziyang",
    "bestSeason": "3-5月、9-11月",
    "hub": "无民航机场，最近成都天府国际机场 / 资阳北站（成渝高铁）",
    "areas": [
      {
        "id": "center",
        "name": "雁江-市区片区",
        "hint": "市中心雁江区，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "安岳石刻-陈毅故里片区",
        "hint": "安岳石刻在安岳县、陈毅故里在乐至县，需打车前往"
      }
    ]
  },
  {
    "id": "aba",
    "name": "阿坝州",
    "province": "四川",
    "aliases": [
      "阿坝州",
      "阿坝",
      "ab"
    ],
    "tagline": "九寨沟黄龙人间瑶池，藏羌风情雪山草原",
    "heroImageKey": "city_aba",
    "bestSeason": "9-10月（秋色）、6-8月",
    "hub": "九寨黄龙机场 / 无铁路，最近成都（川青铁路镇江关站）",
    "areas": [
      {
        "id": "scenic",
        "name": "九寨沟-黄龙片区",
        "hint": "九寨沟、黄龙景区需乘景区观光车，建议预留整天"
      },
      {
        "id": "center",
        "name": "马尔康-汶川片区",
        "hint": "州府马尔康及汶川，自驾/班车前往各景区"
      }
    ]
  },
  {
    "id": "ganzi",
    "name": "甘孜州",
    "province": "四川",
    "aliases": [
      "甘孜州",
      "甘孜",
      "gz"
    ],
    "tagline": "稻城亚丁蓝色星球最后净土，贡嘎雪山康定情歌",
    "heroImageKey": "city_ganzi",
    "bestSeason": "9-10月（秋色）、5-6月",
    "hub": "稻城亚丁机场、康定机场 / 无铁路，最近成都",
    "areas": [
      {
        "id": "scenic",
        "name": "稻城亚丁片区",
        "hint": "稻城亚丁景区需乘观光车+徒步，建议预留整天并注意高反"
      },
      {
        "id": "center",
        "name": "康定-海螺沟片区",
        "hint": "州府康定及泸定海螺沟，自驾/班车前往"
      }
    ]
  },
  {
    "id": "liangshan",
    "name": "凉山州",
    "province": "四川",
    "aliases": [
      "凉山州",
      "凉山",
      "lsz"
    ],
    "tagline": "西昌邛海月城，彝族火把节与卫星发射中心",
    "heroImageKey": "city_liangshan",
    "bestSeason": "11月-次年3月（阳光）、火把节7-8月",
    "hub": "西昌青山机场 / 西昌西站（成昆铁路复线）",
    "areas": [
      {
        "id": "center",
        "name": "西昌-邛海泸山片区",
        "hint": "州府西昌，邛海泸山近市区，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "螺髻山-卫星发射中心片区",
        "hint": "螺髻山在普格县、卫星发射中心在冕宁，需打车或包车"
      }
    ]
  },
  {
    "id": "kunming",
    "name": "昆明",
    "province": "云南",
    "aliases": [
      "昆明",
      "春城",
      "km"
    ],
    "tagline": "春城无处不飞花，石林滇池四季如春",
    "heroImageKey": "city_kunming",
    "bestSeason": "3-10月",
    "hub": "昆明长水国际机场 / 昆明站、昆明南站",
    "areas": [
      {
        "id": "center",
        "name": "翠湖-南屏街片区",
        "hint": "市中心翠湖、南屏街，地铁/公交可达"
      },
      {
        "id": "scenic",
        "name": "滇池-石林片区",
        "hint": "滇池西山近市区，石林在石林县需高铁/打车约1.5小时"
      }
    ]
  },
  {
    "id": "qujing",
    "name": "曲靖",
    "province": "云南",
    "aliases": [
      "曲靖",
      "爨乡",
      "qj"
    ],
    "tagline": "罗平油菜花海金色画卷，珠江源头蒸饵丝飘香",
    "heroImageKey": "city_qujing",
    "bestSeason": "2-3月（油菜花）、6-8月",
    "hub": "无民航机场，最近昆明长水国际机场 / 曲靖北站（沪昆高铁）",
    "areas": [
      {
        "id": "center",
        "name": "麒麟-市区片区",
        "hint": "市中心麒麟区，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "罗平-珠江源片区",
        "hint": "罗平油菜花海在罗平县、珠江源在沾益，需高铁/打车前往"
      }
    ]
  },
  {
    "id": "yuxi",
    "name": "玉溪",
    "province": "云南",
    "aliases": [
      "玉溪",
      "聂耳故乡",
      "yx"
    ],
    "tagline": "抚仙湖琉璃万顷，聂耳故乡凉米线清爽",
    "heroImageKey": "city_yuxi",
    "bestSeason": "3-10月",
    "hub": "无民航机场，最近昆明长水国际机场 / 玉溪站（中老铁路）",
    "areas": [
      {
        "id": "center",
        "name": "红塔-聂耳故居片区",
        "hint": "市中心红塔区，聂耳故居公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "抚仙湖片区",
        "hint": "抚仙湖在澄江市，玉溪打车约1小时"
      }
    ]
  },
  {
    "id": "baoshan",
    "name": "保山",
    "province": "云南",
    "aliases": [
      "保山",
      "兰城",
      "bs"
    ],
    "tagline": "腾冲热海和顺古镇，高黎贡山小粒咖啡飘香",
    "heroImageKey": "city_baoshan",
    "bestSeason": "10月-次年4月",
    "hub": "保山云瑞机场、腾冲驼峰机场 / 保山站（大瑞铁路）",
    "areas": [
      {
        "id": "center",
        "name": "隆阳-市区片区",
        "hint": "市中心隆阳区，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "腾冲热海-和顺片区",
        "hint": "热海、和顺古镇在腾冲市，保山打车约2小时"
      }
    ]
  },
  {
    "id": "zhaotong",
    "name": "昭通",
    "province": "云南",
    "aliases": [
      "昭通",
      "朱提",
      "zt"
    ],
    "tagline": "大山包黑颈鹤之乡，苹果之城小肉串飘香",
    "heroImageKey": "city_zhaotong",
    "bestSeason": "11月-次年3月（观鹤）、6-8月",
    "hub": "昭通机场 / 昭通站（内昆铁路）",
    "areas": [
      {
        "id": "center",
        "name": "昭阳-市区片区",
        "hint": "市中心昭阳区，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "大山包片区",
        "hint": "大山包在昭阳区西部，需自驾或包车约1.5小时"
      }
    ]
  },
  {
    "id": "lijiang",
    "name": "丽江",
    "province": "云南",
    "aliases": [
      "丽江",
      "大研",
      "lj"
    ],
    "tagline": "丽江古城玉龙雪山，纳西风情泸沽湖秘境",
    "heroImageKey": "city_lijiang",
    "bestSeason": "4-5月、9-11月",
    "hub": "丽江三义国际机场 / 丽江站（大丽铁路）",
    "areas": [
      {
        "id": "oldtown",
        "name": "大研古城片区",
        "hint": "丽江古城步行游览，四方街为中心"
      },
      {
        "id": "scenic",
        "name": "玉龙雪山-泸沽湖片区",
        "hint": "玉龙雪山打车约40分钟，泸沽湖需包车约4小时"
      }
    ]
  },
  {
    "id": "puer",
    "name": "普洱",
    "province": "云南",
    "aliases": [
      "普洱",
      "思茅",
      "pe"
    ],
    "tagline": "普洱茶马古道源头，景迈山世界遗产茶香千年",
    "heroImageKey": "city_puer",
    "bestSeason": "10月-次年4月",
    "hub": "普洱思茅机场 / 普洱站（中老铁路）",
    "areas": [
      {
        "id": "center",
        "name": "思茅-市区片区",
        "hint": "市中心思茅区，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "景迈山-太阳河片区",
        "hint": "景迈山在澜沧县、太阳河森林公园近市区，需打车前往"
      }
    ]
  },
  {
    "id": "lincang",
    "name": "临沧",
    "province": "云南",
    "aliases": [
      "临沧",
      "滇红之乡",
      "lc"
    ],
    "tagline": "滇红茶乡佤族秘境，沧源崖画翁丁古寨",
    "heroImageKey": "city_lincang",
    "bestSeason": "10月-次年4月",
    "hub": "临沧机场 / 临沧站（大临铁路）",
    "areas": [
      {
        "id": "center",
        "name": "临翔-市区片区",
        "hint": "市中心临翔区，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "沧源-凤庆片区",
        "hint": "沧源翁丁在沧源县、鲁史古镇在凤庆县，需自驾或包车"
      }
    ]
  },
  {
    "id": "chuxiong",
    "name": "楚雄州",
    "province": "云南",
    "aliases": [
      "楚雄州",
      "楚雄",
      "cx"
    ],
    "tagline": "彝人古镇元谋土林，野生菌火锅恐龙谷",
    "heroImageKey": "city_chuxiong",
    "bestSeason": "6-9月（菌子）、10月-次年3月",
    "hub": "无民航机场，最近昆明长水国际机场 / 楚雄站（成昆铁路）",
    "areas": [
      {
        "id": "center",
        "name": "楚雄-彝人古镇片区",
        "hint": "州府楚雄市，彝人古镇近市区，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "元谋土林-禄丰恐龙谷片区",
        "hint": "元谋土林在元谋县、恐龙谷在禄丰，需高铁/打车前往"
      }
    ]
  },
  {
    "id": "honghe",
    "name": "红河州",
    "province": "云南",
    "aliases": [
      "红河州",
      "红河",
      "hh"
    ],
    "tagline": "元阳哈尼梯田世界遗产，建水古城蒙自过桥米线",
    "heroImageKey": "city_honghe",
    "bestSeason": "11月-次年3月（梯田灌水）、4-5月",
    "hub": "红河蒙自机场 / 蒙自站、建水站（弥蒙高铁）",
    "areas": [
      {
        "id": "center",
        "name": "蒙自-建水片区",
        "hint": "州府蒙自及建水古城，高铁/打车可达"
      },
      {
        "id": "scenic",
        "name": "元阳梯田片区",
        "hint": "元阳哈尼梯田在元阳县，蒙自打车约2.5小时"
      }
    ]
  },
  {
    "id": "wenshan",
    "name": "文山州",
    "province": "云南",
    "aliases": [
      "文山州",
      "文山",
      "ws"
    ],
    "tagline": "普者黑山水田园，坝美世外桃源三七之乡",
    "heroImageKey": "city_wenshan",
    "bestSeason": "6-9月（荷花）、4-5月",
    "hub": "文山普者黑机场 / 普者黑站（云桂高铁）",
    "areas": [
      {
        "id": "center",
        "name": "文山-市区片区",
        "hint": "州府文山市，公交/打车可达市区景点"
      },
      {
        "id": "scenic",
        "name": "普者黑-坝美片区",
        "hint": "普者黑在丘北县、坝美在广南县，需高铁/打车前往"
      }
    ]
  },
  {
    "id": "xishuangbanna",
    "name": "西双版纳州",
    "province": "云南",
    "aliases": [
      "西双版纳州",
      "西双版纳",
      "bn"
    ],
    "tagline": "热带雨林傣族风情，中科院植物园星光夜市",
    "heroImageKey": "city_xishuangbanna",
    "bestSeason": "11月-次年4月",
    "hub": "西双版纳嘎洒国际机场 / 西双版纳站（中老铁路）",
    "areas": [
      {
        "id": "center",
        "name": "景洪-告庄西双景片区",
        "hint": "州府景洪，告庄西双景星光夜市步行可达"
      },
      {
        "id": "scenic",
        "name": "中科院植物园-野象谷片区",
        "hint": "中科院植物园在勐腊、野象谷近市区，需打车前往"
      }
    ]
  },
  {
    "id": "dali",
    "name": "大理州",
    "province": "云南",
    "aliases": [
      "大理州",
      "大理",
      "dl"
    ],
    "tagline": "风花雪月苍山洱海，大理古城白族三道茶",
    "heroImageKey": "city_dali",
    "bestSeason": "3-5月、9-11月",
    "hub": "大理机场 / 大理站（大丽铁路）",
    "areas": [
      {
        "id": "oldtown",
        "name": "大理古城片区",
        "hint": "大理古城步行游览，复兴路为中心"
      },
      {
        "id": "scenic",
        "name": "洱海-崇圣寺片区",
        "hint": "洱海环湖骑行/自驾，崇圣寺三塔近古城"
      }
    ]
  },
  {
    "id": "dehong",
    "name": "德宏州",
    "province": "云南",
    "aliases": [
      "德宏州",
      "德宏",
      "dh"
    ],
    "tagline": "瑞丽边境傣族景颇风情，芒市大金塔泡鲁达",
    "heroImageKey": "city_dehong",
    "bestSeason": "10月-次年4月",
    "hub": "德宏芒市机场 / 无铁路，最近保山站",
    "areas": [
      {
        "id": "center",
        "name": "芒市-市区片区",
        "hint": "州府芒市，勐焕大金塔近市区，公交/打车可达"
      },
      {
        "id": "scenic",
        "name": "瑞丽-畹町片区",
        "hint": "瑞丽一寨两国、莫里雨林在瑞丽市，芒市打车约1.5小时"
      }
    ]
  },
  {
    "id": "nujiang",
    "name": "怒江州",
    "province": "云南",
    "aliases": [
      "怒江州",
      "怒江",
      "nj"
    ],
    "tagline": "怒江大峡谷丙中洛秘境，独龙江傈僳风情",
    "heroImageKey": "city_nujiang",
    "bestSeason": "10月-次年4月",
    "hub": "无民航机场，最近保山云瑞机场 / 无铁路，最近保山站",
    "areas": [
      {
        "id": "scenic",
        "name": "丙中洛-怒江大峡谷片区",
        "hint": "州府六库及丙中洛，沿怒江美丽公路自驾/班车前往"
      }
    ]
  },
  {
    "id": "diqing",
    "name": "迪庆州",
    "province": "云南",
    "aliases": [
      "迪庆州",
      "迪庆",
      "dq"
    ],
    "tagline": "香格里拉普达措，梅里雪山松赞林寺",
    "heroImageKey": "city_diqing",
    "bestSeason": "5-6月、9-10月",
    "hub": "迪庆香格里拉机场 / 香格里拉站（丽香铁路）",
    "areas": [
      {
        "id": "scenic",
        "name": "香格里拉-普达措片区",
        "hint": "州府香格里拉，普达措、松赞林寺近市区，打车可达"
      },
      {
        "id": "center",
        "name": "德钦-梅里雪山片区",
        "hint": "梅里雪山在德钦县，香格里拉自驾约4小时"
      }
    ]
  },
  {
    "id": "lasa",
    "name": "拉萨",
    "province": "西藏",
    "aliases": [
      "拉萨",
      "日光城",
      "ls"
    ],
    "tagline": "日光之城，布达拉宫与八廓街的信仰中心",
    "heroImageKey": "city_lasa",
    "bestSeason": "5-10月",
    "hub": "拉萨贡嘎机场 / 拉萨站",
    "areas": [
      {
        "id": "center",
        "name": "八廓街-布达拉宫片区",
        "hint": "城关区核心，步行可达布达拉宫、大昭寺、八廓街，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "罗布林卡-哲蚌寺片区",
        "hint": "西郊，罗布林卡、哲蚌寺需打车约20分钟"
      }
    ]
  },
  {
    "id": "rikaze",
    "name": "日喀则",
    "province": "西藏",
    "aliases": [
      "日喀则",
      "后藏",
      "rkz"
    ],
    "tagline": "后藏中心，扎什伦布寺与珠峰门户",
    "heroImageKey": "city_rikaze",
    "bestSeason": "5-10月",
    "hub": "日喀则和平机场 / 日喀则站",
    "areas": [
      {
        "id": "center",
        "name": "扎什伦布寺-市区片区",
        "hint": "桑珠孜区核心，扎什伦布寺步行可达，市区打车便利"
      },
      {
        "id": "scenic",
        "name": "珠峰-定日方向",
        "hint": "前往珠峰大本营需经定日县，车程约5-6小时，建议包车"
      }
    ]
  },
  {
    "id": "changdu",
    "name": "昌都",
    "province": "西藏",
    "aliases": [
      "昌都",
      "康巴",
      "cd"
    ],
    "tagline": "康巴腹地，昌都寺与然乌湖的藏东门户",
    "heroImageKey": "city_changdu",
    "bestSeason": "5-10月",
    "hub": "昌都邦达机场 / 无铁路客运站",
    "areas": [
      {
        "id": "center",
        "name": "昌都镇-强巴林寺片区",
        "hint": "卡若区核心，强巴林寺位于市区高处，步行/打车可达"
      },
      {
        "id": "scenic",
        "name": "然乌湖-八宿方向",
        "hint": "然乌湖位于八宿县，沿G318车程约3-4小时，建议包车"
      }
    ]
  },
  {
    "id": "linzhi",
    "name": "林芝",
    "province": "西藏",
    "aliases": [
      "林芝",
      "西藏江南",
      "lz"
    ],
    "tagline": "西藏江南，雅鲁藏布大峡谷与南迦巴瓦",
    "heroImageKey": "city_linzhi",
    "bestSeason": "3-4月（桃花）、9-10月",
    "hub": "林芝米林机场 / 林芝站",
    "areas": [
      {
        "id": "center",
        "name": "巴宜区-八一镇片区",
        "hint": "林芝市区核心，餐饮住宿集中，打车便利"
      },
      {
        "id": "scenic",
        "name": "雅鲁藏布大峡谷-鲁朗方向",
        "hint": "大峡谷距市区约2小时车程，鲁朗约1.5小时，建议包车"
      }
    ]
  },
  {
    "id": "shannan",
    "name": "山南",
    "province": "西藏",
    "aliases": [
      "山南",
      "藏源",
      "sn"
    ],
    "tagline": "藏文化发祥地，雍布拉康与羊卓雍措",
    "heroImageKey": "city_shannan",
    "bestSeason": "5-10月",
    "hub": "拉萨贡嘎机场（境内） / 山南站",
    "areas": [
      {
        "id": "center",
        "name": "泽当镇-市区片区",
        "hint": "乃东区核心，雍布拉康位于市区东南，打车约15分钟"
      },
      {
        "id": "scenic",
        "name": "羊卓雍措-浪卡子方向",
        "hint": "羊湖距泽当约2-3小时车程，建议包车沿湖游览"
      }
    ]
  },
  {
    "id": "naqu",
    "name": "那曲",
    "province": "西藏",
    "aliases": [
      "那曲",
      "羌塘",
      "nq"
    ],
    "tagline": "羌塘草原腹地，纳木错北岸与野生动物天堂",
    "heroImageKey": "city_naqu",
    "bestSeason": "6-9月",
    "hub": "无民航机场，最近拉萨贡嘎机场 / 那曲站（青藏铁路）",
    "areas": [
      {
        "id": "center",
        "name": "那曲镇-色尼区片区",
        "hint": "那曲市区核心，海拔约4500米，注意高反，打车便利"
      },
      {
        "id": "scenic",
        "name": "纳木错北岸-班戈方向",
        "hint": "纳木错北岸位于班戈县，车程约3-4小时，建议包车"
      }
    ]
  },
  {
    "id": "ali",
    "name": "阿里地区",
    "province": "西藏",
    "aliases": [
      "阿里",
      "世界屋脊的屋脊",
      "al"
    ],
    "tagline": "世界屋脊的屋脊，冈仁波齐与古格王朝",
    "heroImageKey": "city_ali",
    "bestSeason": "5-6月、9-10月",
    "hub": "阿里昆莎机场 / 无铁路客运站",
    "areas": [
      {
        "id": "center",
        "name": "狮泉河镇-噶尔县片区",
        "hint": "阿里行政中心，海拔约4300米，注意高反，补给集中"
      },
      {
        "id": "scenic",
        "name": "冈仁波齐-玛旁雍措方向",
        "hint": "位于普兰县，距狮泉河约4-5小时车程，需办边防证，建议包车"
      }
    ]
  },
  {
    "id": "tongchuan",
    "name": "铜川",
    "province": "陕西",
    "aliases": [
      "铜川",
      "同官",
      "tc"
    ],
    "tagline": "药王故里，照金红色热土与耀州窑瓷都",
    "heroImageKey": "city_tongchuan",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近西安咸阳国际机场 / 铜川站",
    "areas": [
      {
        "id": "center",
        "name": "耀州-药王山片区",
        "hint": "耀州区核心，药王山位于城区东，打车约10分钟"
      },
      {
        "id": "scenic",
        "name": "照金-陈炉方向",
        "hint": "照金镇距市区约1小时车程，陈炉古镇约40分钟，建议包车"
      }
    ]
  },
  {
    "id": "baoji",
    "name": "宝鸡",
    "province": "陕西",
    "aliases": [
      "宝鸡",
      "陈仓",
      "bj"
    ],
    "tagline": "青铜器之乡，法门寺佛指舍利与秦岭太白山",
    "heroImageKey": "city_baoji",
    "bestSeason": "4-5月、9-10月",
    "hub": "无民航机场，最近西安咸阳国际机场 / 宝鸡南站（高铁）",
    "areas": [
      {
        "id": "center",
        "name": "渭滨-金台城区片区",
        "hint": "宝鸡市区核心，青铜器博物院位于市区，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "法门寺-太白山方向",
        "hint": "法门寺在扶风县、太白山在眉县，距市区约1小时车程，建议包车"
      }
    ]
  },
  {
    "id": "xianyang",
    "name": "咸阳",
    "province": "陕西",
    "aliases": [
      "咸阳",
      "渭城",
      "xy"
    ],
    "tagline": "大秦故都，乾陵汉阳陵与泾阳茯茶之乡",
    "heroImageKey": "city_xianyang",
    "bestSeason": "4-5月、9-10月",
    "hub": "西安咸阳国际机场 / 咸阳站",
    "areas": [
      {
        "id": "center",
        "name": "秦都-渭城城区片区",
        "hint": "咸阳市区核心，与西安地铁相连，咸阳博物院位于市区"
      },
      {
        "id": "scenic",
        "name": "乾陵-汉阳陵方向",
        "hint": "乾陵在乾县约1小时车程，汉阳陵在渭城区约30分钟，建议包车"
      }
    ]
  },
  {
    "id": "weinan",
    "name": "渭南",
    "province": "陕西",
    "aliases": [
      "渭南",
      "秦东",
      "wn"
    ],
    "tagline": "西岳华山所在地，司马迁故里与关中粮仓",
    "heroImageKey": "city_weinan",
    "bestSeason": "4-5月、9-10月（华山四季皆宜）",
    "hub": "无民航机场，最近西安咸阳国际机场 / 渭南北站（高铁）",
    "areas": [
      {
        "id": "center",
        "name": "临渭城区片区",
        "hint": "渭南市区核心，公交/打车便利，渭南老街位于市区"
      },
      {
        "id": "scenic",
        "name": "华山-韩城方向",
        "hint": "华山在华阴市约1小时车程，司马迁祠在韩城约1.5小时，建议包车"
      }
    ]
  },
  {
    "id": "yanan",
    "name": "延安",
    "province": "陕西",
    "aliases": [
      "延安",
      "肤施",
      "ya"
    ],
    "tagline": "革命圣地，宝塔山下的红色记忆与黄帝陵",
    "heroImageKey": "city_yanan",
    "bestSeason": "5-10月",
    "hub": "延安南泥湾机场 / 延安站",
    "areas": [
      {
        "id": "center",
        "name": "宝塔-枣园片区",
        "hint": "宝塔区核心，宝塔山、延安革命纪念馆、枣园旧址集中，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "黄帝陵-壶口方向",
        "hint": "黄帝陵在黄陵县约1.5小时车程，壶口瀑布在宜川约2小时，建议包车"
      }
    ]
  },
  {
    "id": "hanzhong",
    "name": "汉中",
    "province": "陕西",
    "aliases": [
      "汉中",
      "天汉",
      "hz"
    ],
    "tagline": "汉家发祥地，三国武侯祠与汉中仙毫茶乡",
    "heroImageKey": "city_hanzhong",
    "bestSeason": "3-4月（油菜花）、9-10月",
    "hub": "汉中城固机场 / 汉中站（西成高铁）",
    "areas": [
      {
        "id": "center",
        "name": "汉台城区片区",
        "hint": "汉台区核心，古汉台、拜将坛位于市区，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "武侯祠-青木川方向",
        "hint": "武侯祠在勉县约40分钟车程，青木川在宁强约2小时，建议包车"
      }
    ]
  },
  {
    "id": "yulin_sn",
    "name": "榆林",
    "province": "陕西",
    "aliases": [
      "榆林",
      "驼城",
      "yl"
    ],
    "tagline": "大漠驼城，镇北台长城与红石峡石刻",
    "heroImageKey": "city_yulin_sn",
    "bestSeason": "5-10月",
    "hub": "榆林榆阳机场 / 榆林站",
    "areas": [
      {
        "id": "center",
        "name": "榆阳古城片区",
        "hint": "榆阳区核心，榆林老街、镇北台、红石峡位于市区周边，打车便利"
      },
      {
        "id": "scenic",
        "name": "红碱淖-统万城方向",
        "hint": "红碱淖在神木约1.5小时车程，统万城在靖边约2小时，建议包车"
      }
    ]
  },
  {
    "id": "ankang",
    "name": "安康",
    "province": "陕西",
    "aliases": [
      "安康",
      "金州",
      "ak"
    ],
    "tagline": "秦巴明珠，瀛湖秀水与紫阳富硒茶乡",
    "heroImageKey": "city_ankang",
    "bestSeason": "4-5月、9-10月",
    "hub": "安康富强机场 / 安康站",
    "areas": [
      {
        "id": "center",
        "name": "汉滨城区片区",
        "hint": "汉滨区核心，香溪洞位于市区南，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "瀛湖-南宫山方向",
        "hint": "瀛湖在汉滨区约30分钟车程，南宫山在岚皋约1.5小时，建议包车"
      }
    ]
  },
  {
    "id": "shangluo",
    "name": "商洛",
    "province": "陕西",
    "aliases": [
      "商洛",
      "商州",
      "sl"
    ],
    "tagline": "秦岭最美是商洛，金丝峡与牛背梁生态画廊",
    "heroImageKey": "city_shangluo",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近西安咸阳国际机场 / 商洛站",
    "areas": [
      {
        "id": "center",
        "name": "商州城区片区",
        "hint": "商州区核心，公交/打车便利，商洛市区餐饮住宿集中"
      },
      {
        "id": "scenic",
        "name": "金丝峡-牛背梁方向",
        "hint": "金丝峡在商南约1.5小时车程，牛背梁在柞水约1小时，建议包车"
      }
    ]
  },
  {
    "id": "yinchuan",
    "name": "银川",
    "province": "宁夏",
    "aliases": [
      "银川",
      "凤凰城",
      "yc"
    ],
    "tagline": "塞上湖城，西夏陵与镇北堡影城的回乡风情",
    "heroImageKey": "city_yinchuan",
    "bestSeason": "5-10月",
    "hub": "银川河东国际机场 / 银川站（银西高铁）",
    "areas": [
      {
        "id": "center",
        "name": "兴庆-金凤城区片区",
        "hint": "银川市区核心，承天寺塔、南关清真大寺位于市区，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "西夏陵-镇北堡方向",
        "hint": "西夏陵、镇北堡西部影城在西夏区贺兰山东麓，距市区约40分钟，建议包车"
      }
    ]
  },
  {
    "id": "shizuishan",
    "name": "石嘴山",
    "province": "宁夏",
    "aliases": [
      "石嘴山",
      "szs"
    ],
    "tagline": "沙湖明珠，贺兰山下的工业转型生态城",
    "heroImageKey": "city_shizuishan",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近银川河东国际机场 / 石嘴山站",
    "areas": [
      {
        "id": "center",
        "name": "大武口城区片区",
        "hint": "大武口区核心，星海湖、北武当位于市区周边，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "沙湖-平罗方向",
        "hint": "沙湖在平罗县约40分钟车程，建议包车或景区直通车"
      }
    ]
  },
  {
    "id": "wuzhong",
    "name": "吴忠",
    "province": "宁夏",
    "aliases": [
      "吴忠",
      "wz"
    ],
    "tagline": "中国手抓羊肉之乡，黄河青铜峡与早茶文化",
    "heroImageKey": "city_wuzhong",
    "bestSeason": "5-10月",
    "hub": "无民航机场，最近银川河东国际机场 / 吴忠站（银西高铁）",
    "areas": [
      {
        "id": "center",
        "name": "利通城区片区",
        "hint": "利通区核心，吴忠早茶街位于市区，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "青铜峡-董府方向",
        "hint": "青铜峡黄河大峡谷、董府在青铜峡市约40分钟车程，建议包车"
      }
    ]
  },
  {
    "id": "guyuan",
    "name": "固原",
    "province": "宁夏",
    "aliases": [
      "固原",
      "原州",
      "gy"
    ],
    "tagline": "丝路重镇，须弥山石窟与六盘山红色胜地",
    "heroImageKey": "city_guyuan",
    "bestSeason": "5-10月",
    "hub": "固原六盘山机场 / 固原站",
    "areas": [
      {
        "id": "center",
        "name": "原州城区片区",
        "hint": "原州区核心，固原博物馆位于市区，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "须弥山-六盘山方向",
        "hint": "须弥山石窟在原州区约1小时车程，六盘山在泾源约1.5小时，建议包车"
      }
    ]
  },
  {
    "id": "zhongwei",
    "name": "中卫",
    "province": "宁夏",
    "aliases": [
      "中卫",
      "zw"
    ],
    "tagline": "大漠孤烟直，沙坡头黄河与腾格里沙漠",
    "heroImageKey": "city_zhongwei",
    "bestSeason": "5-10月",
    "hub": "中卫沙坡头机场 / 中卫南站（银兰高铁）",
    "areas": [
      {
        "id": "center",
        "name": "沙坡头城区片区",
        "hint": "沙坡头区核心，中卫高庙位于市区，公交/打车便利"
      },
      {
        "id": "scenic",
        "name": "沙坡头-通湖草原方向",
        "hint": "沙坡头景区距市区约30分钟，通湖草原在腾格里沙漠约1小时，建议包车"
      }
    ]
  },
  {
    "id": "tianjin",
    "name": "天津",
    "province": "天津",
    "aliases": [
      "天津",
      "津门",
      "津沽",
      "tj",
      "tianjin"
    ],
    "tagline": "九河下梢的市井烟火，洋楼与相声里的慢天津",
    "heroImageKey": "city_tianjin",
    "bestSeason": "4-5月、9-10月",
    "hub": "天津滨海国际机场 / 天津站·天津西站",
    "areas": [
      {
        "id": "heping",
        "name": "五大道-小白楼片区",
        "hint": "地铁1号线小白楼站、3号线营口道站，五大道路网适合步行或骑行"
      },
      {
        "id": "guwenhua",
        "name": "古文化街-意风区片区",
        "hint": "地铁2号线东南角站，古文化街与意风区隔河相望，夜景尤佳"
      },
      {
        "id": "hexi",
        "name": "文化中心-天塔片区",
        "hint": "地铁5/6号线天津宾馆站，博物馆与美术馆集中，适合半日"
      },
      {
        "id": "binhai",
        "name": "滨海-国家海洋博物馆方向",
        "hint": "距市区约1小时，建议地铁9号线转打车或自驾"
      }
    ]
  },
  {
    "id": "hongkong",
    "name": "香港",
    "province": "香港",
    "aliases": [
      "香港",
      "香港特别行政区",
      "hk",
      "hongkong",
      "hong kong"
    ],
    "tagline": "维港天际线与山城街巷，茶餐厅烟火连接中西风味",
    "heroImageKey": "city_hongkong",
    "bestSeason": "10-12月、3-4月",
    "hub": "香港国际机场 / 香港西九龙站 / 港珠澳大桥香港口岸",
    "areas": [
      {
        "id": "hongkong_island",
        "name": "中环-铜锣湾-太平山片区",
        "hint": "港岛线、叮叮车与山顶缆车串联"
      },
      {
        "id": "kowloon",
        "name": "尖沙咀-旺角-西九龙片区",
        "hint": "尖沙咀海滨适合傍晚与夜景"
      },
      {
        "id": "lantau",
        "name": "大屿山-迪士尼片区",
        "hint": "迪士尼建议单独安排一天"
      },
      {
        "id": "new_territories",
        "name": "新界人文与自然片区",
        "hint": "远足与郊野行程预留充足交通时间"
      }
    ]
  },
  {
    "id": "macau",
    "name": "澳门",
    "province": "澳门",
    "aliases": [
      "澳门",
      "澳门特别行政区",
      "mo",
      "macau",
      "macao"
    ],
    "tagline": "世界遗产街巷与路氹度假村，粤葡风味在蛋挞香气里相遇",
    "heroImageKey": "city_macau",
    "bestSeason": "10-12月、3-4月",
    "hub": "澳门国际机场 / 港珠澳大桥澳门口岸 / 外港客运码头",
    "areas": [
      {
        "id": "peninsula",
        "name": "澳门半岛历史城区",
        "hint": "大三巴、议事亭前地可步行串联"
      },
      {
        "id": "taipa",
        "name": "氹仔-官也街-路氹城片区",
        "hint": "官也街与度假村之间可乘轻轨或巴士"
      },
      {
        "id": "coloane",
        "name": "路环-黑沙-安德鲁总店片区",
        "hint": "适合半日慢行，巴士往返半岛与氹仔"
      }
    ]
  },
  {
    "id": "taipei",
    "name": "台北",
    "province": "台湾",
    "aliases": [
      "台北",
      "臺北",
      "tp",
      "taipei"
    ],
    "tagline": "台北101与故宫珍藏之外，夜市和豆浆店组成日常风景",
    "heroImageKey": "city_taipei",
    "bestSeason": "10-12月、3-5月",
    "hub": "台湾桃园国际机场 / 台北松山机场 / 台北车站",
    "areas": [
      {
        "id": "xinyi",
        "name": "信义-台北101-象山片区",
        "hint": "捷运淡水信义线串联，象山适合傍晚"
      },
      {
        "id": "shilin",
        "name": "士林-故宫-北投片区",
        "hint": "故宫建议预留半天，士林夜市安排晚间"
      },
      {
        "id": "wanhua",
        "name": "万华-龙山寺-西门町片区",
        "hint": "历史街区与商圈可步行串联"
      },
      {
        "id": "zhongzheng",
        "name": "中正-台北车站-阜杭豆浆片区",
        "hint": "台铁、高铁与捷运换乘方便"
      },
      {
        "id": "daan",
        "name": "大安-鼎泰丰信义店片区",
        "hint": "捷运东门站周边餐饮集中"
      }
    ]
  },
  {
    "id": "taichung",
    "name": "台中",
    "province": "台湾",
    "aliases": [
      "台中",
      "臺中",
      "tc",
      "taichung"
    ],
    "tagline": "歌剧院建筑、高美湿地夕照与珍珠奶茶的城市日常",
    "heroImageKey": "city_taichung",
    "bestSeason": "10-12月、3-5月",
    "hub": "台中国际机场 / 高铁台中站 / 台铁台中车站",
    "areas": [
      {
        "id": "central",
        "name": "中区-宫原眼科-旧城区",
        "hint": "旧火车站周边适合步行"
      },
      {
        "id": "xitun",
        "name": "西屯-歌剧院-逢甲片区",
        "hint": "逢甲夜市安排晚间"
      },
      {
        "id": "nantun",
        "name": "南屯-彩虹眷村片区",
        "hint": "可搭公交或出租车前往"
      },
      {
        "id": "qingshui",
        "name": "清水-高美湿地片区",
        "hint": "湿地风大，日落前预留交通时间"
      },
      {
        "id": "fengyuan",
        "name": "丰原-庙东夜市片区",
        "hint": "台铁丰原车站周边可步行逛夜市"
      },
      {
        "id": "west",
        "name": "西区-春水堂四维店片区",
        "hint": "市区公交或出租车前往"
      }
    ]
  },
  {
    "id": "kaohsiung",
    "name": "高雄",
    "province": "台湾",
    "aliases": [
      "高雄",
      "kh",
      "kaohsiung"
    ],
    "tagline": "港都海风穿过驳二与爱河，奶茶和夜市有南台湾的热情",
    "heroImageKey": "city_kaohsiung",
    "bestSeason": "10月至次年3月",
    "hub": "高雄国际机场 / 高铁左营站 / 高雄车站",
    "areas": [
      {
        "id": "yancheng",
        "name": "盐埕-驳二-爱河片区",
        "hint": "轻轨与步行串联港区景点"
      },
      {
        "id": "xinxing",
        "name": "新兴-六合夜市-美丽岛片区",
        "hint": "捷运红线与橘线交会"
      },
      {
        "id": "qijin",
        "name": "旗津半岛片区",
        "hint": "鼓山轮渡站乘渡轮前往"
      },
      {
        "id": "zuoying",
        "name": "左营-莲池潭片区",
        "hint": "高铁左营站与台铁新左营站共构"
      },
      {
        "id": "lingya",
        "name": "苓雅-白糖粿-城市街区",
        "hint": "可搭捷运或公交前往"
      }
    ]
  },
  {
    "id": "tainan",
    "name": "台南",
    "province": "台湾",
    "aliases": [
      "台南",
      "臺南",
      "tn",
      "tainan"
    ],
    "tagline": "古城庙宇与安平夕照，牛肉汤和冬瓜茶慢调出府城滋味",
    "heroImageKey": "city_tainan",
    "bestSeason": "10月至次年3月",
    "hub": "台南机场 / 高铁台南站 / 台铁台南车站",
    "areas": [
      {
        "id": "westcentral",
        "name": "中西区-赤崁楼-国华街片区",
        "hint": "古蹟与小吃密集，适合步行"
      },
      {
        "id": "anping",
        "name": "安平古堡-安平老街片区",
        "hint": "傍晚可看渔光岛与安平夕照"
      },
      {
        "id": "annan",
        "name": "安南-四草绿色隧道片区",
        "hint": "建议预留半日并留意船班"
      },
      {
        "id": "east",
        "name": "东区-台南车站-成功大学片区",
        "hint": "台铁与市区公交换乘便利"
      }
    ]
  }
];
})();
