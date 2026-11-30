/* 城市对交通矩阵（编辑整理，出行前以 12306 / 航司实时信息为准）。 */
(function () {
  window.DATA = window.DATA || {};
  var raw = [
    { a:"beijing", b:"shanghai", options:[{mode:"高铁",duration:"约4.5小时",cost:"二等座约553元",note:"北京南—上海虹桥，G字头标杆车最快"},{mode:"飞机",duration:"约2.2小时",cost:"经济舱浮动",note:"首都/大兴—虹桥/浦东"}] },
    { a:"beijing", b:"chengdu", options:[{mode:"飞机",duration:"约3小时",cost:"经济舱浮动",note:"首都/大兴—天府/双流"},{mode:"高铁",duration:"约7.5小时",cost:"二等座约780元",note:"北京西—成都东"}] },
    { a:"beijing", b:"chongqing", options:[{mode:"飞机",duration:"约2.8小时",cost:"经济舱浮动",note:"首都/大兴—江北"},{mode:"高铁",duration:"约6.8小时",cost:"二等座约700元",note:"北京西—重庆北"}] },
    { a:"beijing", b:"xian", options:[{mode:"高铁",duration:"约4.5小时",cost:"二等座约515元",note:"北京西—西安北，G字头直达"}] },
    { a:"beijing", b:"hangzhou", options:[{mode:"高铁",duration:"约4.5小时",cost:"二等座约540元",note:"北京南—杭州东"},{mode:"飞机",duration:"约2.2小时",cost:"经济舱浮动",note:"首都/大兴—萧山"}] },
    { a:"beijing", b:"nanjing", options:[{mode:"高铁",duration:"约3.5小时",cost:"二等座约443元",note:"北京南—南京南，G字头直达"}] },
    { a:"beijing", b:"changsha", options:[{mode:"高铁",duration:"约5.5小时",cost:"二等座约650元",note:"北京西—长沙南"},{mode:"飞机",duration:"约2.5小时",cost:"经济舱浮动",note:"首都/大兴—黄花"}] },
    { a:"beijing", b:"guangzhou", options:[{mode:"飞机",duration:"约3小时",cost:"经济舱浮动",note:"首都/大兴—白云"},{mode:"高铁",duration:"约8小时",cost:"二等座约862元",note:"北京西—广州南"}] },
    { a:"beijing", b:"suzhou", options:[{mode:"高铁",duration:"约4.5小时",cost:"二等座约523元",note:"北京南—苏州北"}] },
    { a:"shanghai", b:"chengdu", options:[{mode:"飞机",duration:"约3小时",cost:"经济舱浮动",note:"虹桥/浦东—天府/双流"},{mode:"高铁",duration:"约11小时",cost:"二等座约900元",note:"耗时较长，优先飞机"}] },
    { a:"shanghai", b:"chongqing", options:[{mode:"飞机",duration:"约2.8小时",cost:"经济舱浮动",note:"虹桥/浦东—江北"}] },
    { a:"shanghai", b:"xian", options:[{mode:"飞机",duration:"约2.5小时",cost:"经济舱浮动",note:"虹桥/浦东—咸阳"},{mode:"高铁",duration:"约6小时",cost:"二等座约670元",note:"上海虹桥—西安北"}] },
    { a:"shanghai", b:"hangzhou", options:[{mode:"高铁",duration:"约1小时",cost:"二等座约73元",note:"上海虹桥—杭州东，班次极密"}] },
    { a:"shanghai", b:"nanjing", options:[{mode:"高铁",duration:"约1.5小时",cost:"二等座约135元",note:"上海—南京南，班次极密"}] },
    { a:"shanghai", b:"changsha", options:[{mode:"高铁",duration:"约5小时",cost:"二等座约478元",note:"上海虹桥—长沙南"},{mode:"飞机",duration:"约2小时",cost:"经济舱浮动",note:"虹桥/浦东—黄花"}] },
    { a:"shanghai", b:"guangzhou", options:[{mode:"飞机",duration:"约2.5小时",cost:"经济舱浮动",note:"虹桥/浦东—白云"},{mode:"高铁",duration:"约7小时",cost:"二等座约793元",note:"上海虹桥—广州南"}] },
    { a:"shanghai", b:"suzhou", options:[{mode:"高铁",duration:"约0.5小时",cost:"二等座约40元",note:"上海—苏州，同城化通勤"}] },
    { a:"chengdu", b:"chongqing", options:[{mode:"高铁",duration:"约1.5小时",cost:"二等座约154元",note:"成都东—重庆北/沙坪坝，成渝高铁"}] },
    { a:"chengdu", b:"xian", options:[{mode:"高铁",duration:"约3小时",cost:"二等座约263元",note:"成都东—西安北，西成高铁"}] },
    { a:"chengdu", b:"hangzhou", options:[{mode:"飞机",duration:"约2.8小时",cost:"经济舱浮动",note:"天府/双流—萧山"}] },
    { a:"chengdu", b:"nanjing", options:[{mode:"飞机",duration:"约2.5小时",cost:"经济舱浮动",note:"天府/双流—禄口"},{mode:"高铁",duration:"约9小时",cost:"二等座约700元",note:"耗时较长，优先飞机"}] },
    { a:"chengdu", b:"changsha", options:[{mode:"飞机",duration:"约2小时",cost:"经济舱浮动",note:"天府/双流—黄花"}] },
    { a:"chengdu", b:"guangzhou", options:[{mode:"飞机",duration:"约2.5小时",cost:"经济舱浮动",note:"天府/双流—白云"},{mode:"高铁",duration:"约8小时",cost:"二等座约650元",note:"成都东—广州南"}] },
    { a:"chengdu", b:"suzhou", options:[{mode:"飞机+高铁",duration:"约4小时",cost:"经济舱+高铁浮动",note:"飞无锡硕放或上海虹桥后转高铁至苏州"}] },
    { a:"chongqing", b:"xian", options:[{mode:"高铁",duration:"约5小时",cost:"二等座约400元",note:"重庆北—西安北"},{mode:"飞机",duration:"约1.5小时",cost:"经济舱浮动",note:"江北—咸阳"}] },
    { a:"chongqing", b:"hangzhou", options:[{mode:"飞机",duration:"约2.5小时",cost:"经济舱浮动",note:"江北—萧山"}] },
    { a:"chongqing", b:"nanjing", options:[{mode:"飞机",duration:"约2.3小时",cost:"经济舱浮动",note:"江北—禄口"}] },
    { a:"chongqing", b:"changsha", options:[{mode:"高铁",duration:"约5.5小时",cost:"二等座约450元",note:"重庆西—长沙南"},{mode:"飞机",duration:"约1.5小时",cost:"经济舱浮动",note:"江北—黄花"}] },
    { a:"chongqing", b:"guangzhou", options:[{mode:"高铁",duration:"约6小时",cost:"二等座约500元",note:"重庆西—广州南"},{mode:"飞机",duration:"约2小时",cost:"经济舱浮动",note:"江北—白云"}] },
    { a:"chongqing", b:"suzhou", options:[{mode:"飞机+高铁",duration:"约4小时",cost:"经济舱+高铁浮动",note:"飞无锡硕放或上海虹桥后转高铁至苏州"}] },
    { a:"xian", b:"hangzhou", options:[{mode:"飞机",duration:"约2.3小时",cost:"经济舱浮动",note:"咸阳—萧山"},{mode:"高铁",duration:"约6小时",cost:"二等座约600元",note:"西安北—杭州东"}] },
    { a:"xian", b:"nanjing", options:[{mode:"高铁",duration:"约5小时",cost:"二等座约500元",note:"西安北—南京南"},{mode:"飞机",duration:"约2小时",cost:"经济舱浮动",note:"咸阳—禄口"}] },
    { a:"xian", b:"changsha", options:[{mode:"飞机",duration:"约2小时",cost:"经济舱浮动",note:"咸阳—黄花"},{mode:"高铁",duration:"约6小时",cost:"二等座约550元",note:"西安北—长沙南"}] },
    { a:"xian", b:"guangzhou", options:[{mode:"飞机",duration:"约2.8小时",cost:"经济舱浮动",note:"咸阳—白云"},{mode:"高铁",duration:"约8小时",cost:"二等座约800元",note:"西安北—广州南"}] },
    { a:"xian", b:"suzhou", options:[{mode:"飞机+高铁",duration:"约4小时",cost:"经济舱+高铁浮动",note:"飞无锡硕放或上海虹桥后转高铁至苏州"}] },
    { a:"hangzhou", b:"nanjing", options:[{mode:"高铁",duration:"约1.5小时",cost:"二等座约120元",note:"杭州东—南京南，班次密集"}] },
    { a:"hangzhou", b:"changsha", options:[{mode:"高铁",duration:"约4小时",cost:"二等座约400元",note:"杭州东—长沙南"}] },
    { a:"hangzhou", b:"guangzhou", options:[{mode:"飞机",duration:"约2小时",cost:"经济舱浮动",note:"萧山—白云"},{mode:"高铁",duration:"约6小时",cost:"二等座约700元",note:"杭州东—广州南"}] },
    { a:"hangzhou", b:"suzhou", options:[{mode:"高铁",duration:"约1.5小时",cost:"二等座约110元",note:"杭州东—苏州"}] },
    { a:"nanjing", b:"changsha", options:[{mode:"高铁",duration:"约4.5小时",cost:"二等座约450元",note:"南京南—长沙南"},{mode:"飞机",duration:"约1.8小时",cost:"经济舱浮动",note:"禄口—黄花"}] },
    { a:"nanjing", b:"guangzhou", options:[{mode:"飞机",duration:"约2.2小时",cost:"经济舱浮动",note:"禄口—白云"},{mode:"高铁",duration:"约7小时",cost:"二等座约700元",note:"南京南—广州南"}] },
    { a:"nanjing", b:"suzhou", options:[{mode:"高铁",duration:"约1小时",cost:"二等座约100元",note:"南京—苏州，班次极密"}] },
    { a:"changsha", b:"guangzhou", options:[{mode:"高铁",duration:"约2.5小时",cost:"二等座约314元",note:"长沙南—广州南，京广高铁"}] },
    { a:"changsha", b:"suzhou", options:[{mode:"高铁",duration:"约5小时",cost:"二等座约500元",note:"长沙南—苏州北"},{mode:"飞机+高铁",duration:"约4小时",cost:"经济舱+高铁浮动",note:"飞无锡硕放后转高铁"}] },
    { a:"guangzhou", b:"suzhou", options:[{mode:"飞机+高铁",duration:"约4小时",cost:"经济舱+高铁浮动",note:"飞无锡硕放或上海虹桥后转高铁至苏州"}] }
    ,
    { a:"beijing", b:"tianjin", options:[{mode:"高铁",no:"C2001",depart:"07:00",arrive:"07:35",station:"北京南—天津",duration:"约35分钟",cost:"二等座约55元",note:"京津城际，班次极密"},{mode:"高铁",no:"C2015",depart:"08:00",arrive:"08:33",station:"北京南—天津",duration:"约35分钟",cost:"二等座约55元",note:"京津城际，班次极密"}] },
    { a:"shanghai", b:"tianjin", options:[{mode:"飞机",no:"MU5137",depart:"08:00",arrive:"10:10",station:"虹桥T2—滨海T2",duration:"约2小时10分",cost:"经济舱浮动",note:"虹桥—滨海"},{mode:"高铁",no:"G120",depart:"07:00",arrive:"12:10",station:"上海虹桥—天津西",duration:"约5小时10分",cost:"二等座约470元",note:"京沪高铁转天津"}] },
    { a:"guangzhou", b:"tianjin", options:[{mode:"飞机",no:"CZ3301",depart:"08:30",arrive:"11:50",station:"白云T2—滨海T2",duration:"约3小时20分",cost:"经济舱浮动",note:"白云—滨海"}] }  ];
  var map = {};
  raw.forEach(function (r) { map[[r.a, r.b].sort().join("|")] = r.options; });
  window.DATA.transport = {
    map: map,
    fallback: [{ mode:"高铁 / 飞机", duration:"以实时查询为准", cost:"以实时票价为准", note:"建议出行前在 12306 或航司 App 查询实时班次与票价" }]
  };
})();
