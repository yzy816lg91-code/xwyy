/* 城市对交通矩阵（编辑整理，出行前以实时信息为准）。 */
(function () {
  window.DATA = window.DATA || {};
  window.DATA.transport = {
  "map": {
    "beijing|tianjin": [
      {
        "mode": "高铁",
        "no": "C2001",
        "depart": "07:00",
        "arrive": "07:35",
        "station": "北京南—天津",
        "duration": "约35分钟",
        "cost": "二等座约55元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "高铁",
        "no": "C2015",
        "depart": "08:00",
        "arrive": "08:33",
        "station": "北京南—天津",
        "duration": "约35分钟",
        "cost": "二等座约55元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "shanghai|tianjin": [
      {
        "mode": "飞机",
        "no": "MU5137",
        "depart": "08:00",
        "arrive": "10:10",
        "station": "虹桥T2—滨海T2",
        "duration": "约2小时10分",
        "cost": "经济舱约500-900元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "高铁",
        "no": "G120",
        "depart": "07:00",
        "arrive": "12:10",
        "station": "上海虹桥—天津西",
        "duration": "约5小时10分",
        "cost": "二等座约470元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "guangzhou|tianjin": [
      {
        "mode": "飞机",
        "no": "CZ3301",
        "depart": "08:30",
        "arrive": "11:50",
        "station": "白云T2—滨海T2",
        "duration": "约3小时20分",
        "cost": "经济舱约800-1500元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "beijing|shanghai": [
      {
        "mode": "高铁",
        "no": "G1",
        "depart": "07:00",
        "arrive": "11:29",
        "station": "北京南—上海虹桥",
        "duration": "约4.5小时",
        "cost": "二等座约553元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "高铁",
        "no": "G3",
        "depart": "08:00",
        "arrive": "12:32",
        "station": "北京南—上海虹桥",
        "duration": "约4.5小时",
        "cost": "二等座约553元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "飞机",
        "no": "CA1501",
        "depart": "07:30",
        "arrive": "09:40",
        "station": "首都T3—虹桥T2",
        "duration": "约2小时10分",
        "cost": "经济舱约600-1200元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "beijing|chengdu": [
      {
        "mode": "高铁",
        "no": "G89",
        "depart": "07:00",
        "arrive": "14:41",
        "station": "北京西—成都东",
        "duration": "约7.7小时",
        "cost": "二等座约778元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "飞机",
        "no": "CA4101",
        "depart": "07:30",
        "arrive": "10:40",
        "station": "首都T3—天府T1",
        "duration": "约3小时10分",
        "cost": "经济舱约700-1500元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "beijing|chongqing": [
      {
        "mode": "飞机",
        "duration": "约2.8小时",
        "cost": "经济舱浮动",
        "note": "首都/大兴—江北"
      },
      {
        "mode": "高铁",
        "duration": "约6.8小时",
        "cost": "二等座约700元",
        "note": "北京西—重庆北"
      }
    ],
    "beijing|xian": [
      {
        "mode": "高铁",
        "no": "G87",
        "depart": "07:00",
        "arrive": "11:21",
        "station": "北京西—西安北",
        "duration": "约4.3小时",
        "cost": "二等座约515元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "飞机",
        "no": "CA1201",
        "depart": "07:30",
        "arrive": "09:40",
        "station": "首都T3—咸阳T2",
        "duration": "约2小时10分",
        "cost": "经济舱约500-1100元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "beijing|hangzhou": [
      {
        "mode": "高铁",
        "no": "G19",
        "depart": "07:00",
        "arrive": "11:30",
        "station": "北京南—杭州东",
        "duration": "约4.5小时",
        "cost": "二等座约538元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "飞机",
        "no": "CA1701",
        "depart": "07:30",
        "arrive": "09:40",
        "station": "首都T3—萧山T3",
        "duration": "约2小时10分",
        "cost": "经济舱约550-1200元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "beijing|nanjing": [
      {
        "mode": "高铁",
        "duration": "约3.5小时",
        "cost": "二等座约443元",
        "note": "北京南—南京南，G字头直达"
      }
    ],
    "beijing|changsha": [
      {
        "mode": "高铁",
        "duration": "约5.5小时",
        "cost": "二等座约650元",
        "note": "北京西—长沙南"
      },
      {
        "mode": "飞机",
        "duration": "约2.5小时",
        "cost": "经济舱浮动",
        "note": "首都/大兴—黄花"
      }
    ],
    "beijing|guangzhou": [
      {
        "mode": "高铁",
        "no": "G79",
        "depart": "08:00",
        "arrive": "16:12",
        "station": "北京西—广州南",
        "duration": "约8小时",
        "cost": "二等座约862元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "飞机",
        "no": "CA1301",
        "depart": "08:00",
        "arrive": "11:10",
        "station": "首都T3—白云T1",
        "duration": "约3小时10分",
        "cost": "经济舱约700-1500元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "beijing|suzhou": [
      {
        "mode": "高铁",
        "duration": "约4.5小时",
        "cost": "二等座约523元",
        "note": "北京南—苏州北"
      }
    ],
    "chengdu|shanghai": [
      {
        "mode": "高铁",
        "no": "G1974",
        "depart": "07:16",
        "arrive": "19:40",
        "station": "成都东—上海虹桥",
        "duration": "约12.4小时",
        "cost": "二等座约952元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "飞机",
        "no": "MU5401",
        "depart": "08:00",
        "arrive": "11:10",
        "station": "天府T1—虹桥T2",
        "duration": "约3小时10分",
        "cost": "经济舱约700-1500元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "chongqing|shanghai": [
      {
        "mode": "飞机",
        "duration": "约2.8小时",
        "cost": "经济舱浮动",
        "note": "虹桥/浦东—江北"
      }
    ],
    "shanghai|xian": [
      {
        "mode": "高铁",
        "no": "G1920",
        "depart": "08:00",
        "arrive": "14:30",
        "station": "上海虹桥—西安北",
        "duration": "约6.5小时",
        "cost": "二等座约669元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "飞机",
        "no": "MU2152",
        "depart": "08:30",
        "arrive": "11:00",
        "station": "虹桥T2—咸阳T2",
        "duration": "约2.5小时",
        "cost": "经济舱约600-1300元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "hangzhou|shanghai": [
      {
        "mode": "高铁",
        "no": "G7501",
        "depart": "07:00",
        "arrive": "07:45",
        "station": "杭州东—上海虹桥",
        "duration": "约45分钟",
        "cost": "二等座约73元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "高铁",
        "no": "G7503",
        "depart": "08:00",
        "arrive": "08:45",
        "station": "杭州东—上海虹桥",
        "duration": "约45分钟",
        "cost": "二等座约73元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "nanjing|shanghai": [
      {
        "mode": "高铁",
        "no": "G7001",
        "depart": "07:00",
        "arrive": "08:12",
        "station": "南京南—上海虹桥",
        "duration": "约1.2小时",
        "cost": "二等座约135元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "高铁",
        "no": "G7003",
        "depart": "08:00",
        "arrive": "09:15",
        "station": "南京南—上海虹桥",
        "duration": "约1.2小时",
        "cost": "二等座约135元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "changsha|shanghai": [
      {
        "mode": "高铁",
        "duration": "约5小时",
        "cost": "二等座约478元",
        "note": "上海虹桥—长沙南"
      },
      {
        "mode": "飞机",
        "duration": "约2小时",
        "cost": "经济舱浮动",
        "note": "虹桥/浦东—黄花"
      }
    ],
    "guangzhou|shanghai": [
      {
        "mode": "飞机",
        "duration": "约2.5小时",
        "cost": "经济舱浮动",
        "note": "虹桥/浦东—白云"
      },
      {
        "mode": "高铁",
        "duration": "约7小时",
        "cost": "二等座约793元",
        "note": "上海虹桥—广州南"
      }
    ],
    "shanghai|suzhou": [
      {
        "mode": "高铁",
        "duration": "约0.5小时",
        "cost": "二等座约40元",
        "note": "上海—苏州，同城化通勤"
      }
    ],
    "chengdu|chongqing": [
      {
        "mode": "高铁",
        "no": "G8601",
        "depart": "07:00",
        "arrive": "08:32",
        "station": "成都东—重庆北",
        "duration": "约1.5小时",
        "cost": "二等座约154元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "高铁",
        "no": "G8603",
        "depart": "08:00",
        "arrive": "09:35",
        "station": "成都东—重庆北",
        "duration": "约1.5小时",
        "cost": "二等座约154元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "chengdu|xian": [
      {
        "mode": "高铁",
        "no": "G1831",
        "depart": "07:00",
        "arrive": "11:20",
        "station": "成都东—西安北",
        "duration": "约4.3小时",
        "cost": "二等座约263元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "高铁",
        "no": "G1835",
        "depart": "08:00",
        "arrive": "12:10",
        "station": "成都东—西安北",
        "duration": "约4.2小时",
        "cost": "二等座约263元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "chengdu|hangzhou": [
      {
        "mode": "飞机",
        "duration": "约2.8小时",
        "cost": "经济舱浮动",
        "note": "天府/双流—萧山"
      }
    ],
    "chengdu|nanjing": [
      {
        "mode": "飞机",
        "duration": "约2.5小时",
        "cost": "经济舱浮动",
        "note": "天府/双流—禄口"
      },
      {
        "mode": "高铁",
        "duration": "约9小时",
        "cost": "二等座约700元",
        "note": "耗时较长，优先飞机"
      }
    ],
    "changsha|chengdu": [
      {
        "mode": "飞机",
        "duration": "约2小时",
        "cost": "经济舱浮动",
        "note": "天府/双流—黄花"
      }
    ],
    "chengdu|guangzhou": [
      {
        "mode": "飞机",
        "duration": "约2.5小时",
        "cost": "经济舱浮动",
        "note": "天府/双流—白云"
      },
      {
        "mode": "高铁",
        "duration": "约8小时",
        "cost": "二等座约650元",
        "note": "成都东—广州南"
      }
    ],
    "chengdu|suzhou": [
      {
        "mode": "飞机+高铁",
        "duration": "约4小时",
        "cost": "经济舱+高铁浮动",
        "note": "飞无锡硕放或上海虹桥后转高铁至苏州"
      }
    ],
    "chongqing|xian": [
      {
        "mode": "高铁",
        "duration": "约5小时",
        "cost": "二等座约400元",
        "note": "重庆北—西安北"
      },
      {
        "mode": "飞机",
        "duration": "约1.5小时",
        "cost": "经济舱浮动",
        "note": "江北—咸阳"
      }
    ],
    "chongqing|hangzhou": [
      {
        "mode": "飞机",
        "duration": "约2.5小时",
        "cost": "经济舱浮动",
        "note": "江北—萧山"
      }
    ],
    "chongqing|nanjing": [
      {
        "mode": "飞机",
        "duration": "约2.3小时",
        "cost": "经济舱浮动",
        "note": "江北—禄口"
      }
    ],
    "changsha|chongqing": [
      {
        "mode": "高铁",
        "duration": "约5.5小时",
        "cost": "二等座约450元",
        "note": "重庆西—长沙南"
      },
      {
        "mode": "飞机",
        "duration": "约1.5小时",
        "cost": "经济舱浮动",
        "note": "江北—黄花"
      }
    ],
    "chongqing|guangzhou": [
      {
        "mode": "高铁",
        "duration": "约6小时",
        "cost": "二等座约500元",
        "note": "重庆西—广州南"
      },
      {
        "mode": "飞机",
        "duration": "约2小时",
        "cost": "经济舱浮动",
        "note": "江北—白云"
      }
    ],
    "chongqing|suzhou": [
      {
        "mode": "飞机+高铁",
        "duration": "约4小时",
        "cost": "经济舱+高铁浮动",
        "note": "飞无锡硕放或上海虹桥后转高铁至苏州"
      }
    ],
    "hangzhou|xian": [
      {
        "mode": "飞机",
        "duration": "约2.3小时",
        "cost": "经济舱浮动",
        "note": "咸阳—萧山"
      },
      {
        "mode": "高铁",
        "duration": "约6小时",
        "cost": "二等座约600元",
        "note": "西安北—杭州东"
      }
    ],
    "nanjing|xian": [
      {
        "mode": "高铁",
        "duration": "约5小时",
        "cost": "二等座约500元",
        "note": "西安北—南京南"
      },
      {
        "mode": "飞机",
        "duration": "约2小时",
        "cost": "经济舱浮动",
        "note": "咸阳—禄口"
      }
    ],
    "changsha|xian": [
      {
        "mode": "飞机",
        "duration": "约2小时",
        "cost": "经济舱浮动",
        "note": "咸阳—黄花"
      },
      {
        "mode": "高铁",
        "duration": "约6小时",
        "cost": "二等座约550元",
        "note": "西安北—长沙南"
      }
    ],
    "guangzhou|xian": [
      {
        "mode": "飞机",
        "duration": "约2.8小时",
        "cost": "经济舱浮动",
        "note": "咸阳—白云"
      },
      {
        "mode": "高铁",
        "duration": "约8小时",
        "cost": "二等座约800元",
        "note": "西安北—广州南"
      }
    ],
    "suzhou|xian": [
      {
        "mode": "飞机+高铁",
        "duration": "约4小时",
        "cost": "经济舱+高铁浮动",
        "note": "飞无锡硕放或上海虹桥后转高铁至苏州"
      }
    ],
    "hangzhou|nanjing": [
      {
        "mode": "高铁",
        "duration": "约1.5小时",
        "cost": "二等座约120元",
        "note": "杭州东—南京南，班次密集"
      }
    ],
    "changsha|hangzhou": [
      {
        "mode": "高铁",
        "duration": "约4小时",
        "cost": "二等座约400元",
        "note": "杭州东—长沙南"
      }
    ],
    "guangzhou|hangzhou": [
      {
        "mode": "飞机",
        "duration": "约2小时",
        "cost": "经济舱浮动",
        "note": "萧山—白云"
      },
      {
        "mode": "高铁",
        "duration": "约6小时",
        "cost": "二等座约700元",
        "note": "杭州东—广州南"
      }
    ],
    "hangzhou|suzhou": [
      {
        "mode": "高铁",
        "duration": "约1.5小时",
        "cost": "二等座约110元",
        "note": "杭州东—苏州"
      }
    ],
    "changsha|nanjing": [
      {
        "mode": "高铁",
        "duration": "约4.5小时",
        "cost": "二等座约450元",
        "note": "南京南—长沙南"
      },
      {
        "mode": "飞机",
        "duration": "约1.8小时",
        "cost": "经济舱浮动",
        "note": "禄口—黄花"
      }
    ],
    "guangzhou|nanjing": [
      {
        "mode": "飞机",
        "duration": "约2.2小时",
        "cost": "经济舱浮动",
        "note": "禄口—白云"
      },
      {
        "mode": "高铁",
        "duration": "约7小时",
        "cost": "二等座约700元",
        "note": "南京南—广州南"
      }
    ],
    "nanjing|suzhou": [
      {
        "mode": "高铁",
        "duration": "约1小时",
        "cost": "二等座约100元",
        "note": "南京—苏州，班次极密"
      }
    ],
    "changsha|guangzhou": [
      {
        "mode": "高铁",
        "no": "G6001",
        "depart": "07:00",
        "arrive": "09:30",
        "station": "长沙南—广州南",
        "duration": "约2.5小时",
        "cost": "二等座约314元",
        "note": "参考班次，以 12306 / 航司实时为准"
      },
      {
        "mode": "高铁",
        "no": "G6003",
        "depart": "08:00",
        "arrive": "10:35",
        "station": "长沙南—广州南",
        "duration": "约2.5小时",
        "cost": "二等座约314元",
        "note": "参考班次，以 12306 / 航司实时为准"
      }
    ],
    "changsha|suzhou": [
      {
        "mode": "高铁",
        "duration": "约5小时",
        "cost": "二等座约500元",
        "note": "长沙南—苏州北"
      },
      {
        "mode": "飞机+高铁",
        "duration": "约4小时",
        "cost": "经济舱+高铁浮动",
        "note": "飞无锡硕放后转高铁"
      }
    ],
    "guangzhou|suzhou": [
      {
        "mode": "飞机+高铁",
        "duration": "约4小时",
        "cost": "经济舱+高铁浮动",
        "note": "飞无锡硕放或上海虹桥后转高铁至苏州"
      }
    ],
    "hongkong|shenzhen": [
      {
        "mode": "高铁",
        "station": "深圳北—香港西九龙",
        "duration": "约18-25分钟",
        "cost": "二等座约75元人民币",
        "note": "多班次；出入境手续与时刻以12306及口岸公告为准"
      }
    ],
    "guangzhou|hongkong": [
      {
        "mode": "高铁",
        "station": "广州南—香港西九龙",
        "duration": "约1小时",
        "cost": "二等座约215元人民币",
        "note": "多班次；出入境手续与时刻以12306及口岸公告为准"
      }
    ],
    "macau|zhuhai": [
      {
        "mode": "口岸接驳",
        "station": "珠海拱北口岸—澳门关闸",
        "duration": "过关时间视客流而定",
        "cost": "步行过关，市内交通另计",
        "note": "携带有效证件，以口岸实时开放安排为准"
      }
    ],
    "hongkong|macau": [
      {
        "mode": "高速客轮",
        "station": "香港港澳码头—澳门外港或氹仔客运码头",
        "duration": "约1小时",
        "cost": "普通舱约175-220港币",
        "note": "船班、码头及票价以船公司实时公告为准"
      }
    ],
    "shanghai|taipei": [
      {
        "mode": "飞机",
        "station": "上海浦东—台湾桃园",
        "duration": "约2小时",
        "cost": "经济舱价格浮动",
        "note": "航线与出入境要求以航司及主管机关公告为准"
      }
    ],
    "kaohsiung|taipei": [
      {
        "mode": "高铁",
        "station": "左营—台北",
        "duration": "约1小时45分至2小时",
        "cost": "标准车厢约1490新台币",
        "note": "以台湾高铁实时班次与票价为准"
      },
      {
        "mode": "高铁",
        "station": "台北—左营",
        "duration": "约1小时45分至2小时",
        "cost": "标准车厢约1490新台币",
        "note": "以台湾高铁实时班次与票价为准"
      }
    ],
    "taichung|taipei": [
      {
        "mode": "高铁",
        "station": "台北—台中",
        "duration": "约1小时",
        "cost": "标准车厢约700新台币",
        "note": "以台湾高铁实时班次与票价为准"
      }
    ],
    "kaohsiung|taichung": [
      {
        "mode": "高铁",
        "station": "左营—台中",
        "duration": "约45-60分钟",
        "cost": "标准车厢约790新台币",
        "note": "以台湾高铁实时班次与票价为准"
      },
      {
        "mode": "高铁",
        "station": "台中—左营",
        "duration": "约45-60分钟",
        "cost": "标准车厢约790新台币",
        "note": "以台湾高铁实时班次与票价为准"
      }
    ],
    "tainan|taipei": [
      {
        "mode": "高铁",
        "station": "台北—台南",
        "duration": "约1小时45分",
        "cost": "标准车厢约1350新台币",
        "note": "高铁台南站距市区较远，需转乘台铁或接驳车"
      }
    ],
    "kaohsiung|tainan": [
      {
        "mode": "台铁",
        "station": "高雄—台南",
        "duration": "约30-50分钟",
        "cost": "约100-140新台币",
        "note": "车型与时刻以台铁实时信息为准"
      }
    ]
  },
  "fallback": [
    {
      "mode": "高铁 / 飞机",
      "duration": "以实时查询为准",
      "cost": "以实时票价为准",
      "note": "建议出行前在 12306 或航司 App 查询实时班次与票价"
    }
  ]
};
})();
