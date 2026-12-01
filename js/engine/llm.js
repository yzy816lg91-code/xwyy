/* 大模型增强（可选）：OpenAI 兼容接口。未启用/失败/超时/校验不过 → 回退内置引擎。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;
  var TYPES = ["transport", "breakfast", "sight", "lunch", "tea", "dinner", "night"];
  var CAT_LABEL = { sight: "景点", food: "美食", drink: "饮品" };
  var WEEK = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

  function poiDigest(cityId) {
    var pois = window.DATA.pois.filter(function (p) { return p.cityId === cityId; })
      .map(function (p) { return { p: p, s: App.engine.scorePoi(p, "balanced") }; })
      .sort(function (a, b) { return b.s - a.s; })
      .slice(0, 40);
    return pois.map(function (x) {
      var p = x.p;
      var closed = (p.closedDays || []).map(function (d) { return WEEK[d]; }).join("、") || "无";
      return [p.id, CAT_LABEL[p.category], p.name, p.area, "评分" + p.rating,
        p.sources.map(function (s) { return s.list + "·" + s.honor; }).join(";"),
        "招牌:" + p.signature.join("、"), "建议" + p.duration + "小时", "时段" + p.slot, "闭馆:" + closed].join(" | ");
    }).join("\n");
  }

  function buildMessages(params) {
    var city = window.DATA.cities.find(function (c) { return c.id === params.toCity; });
    var from = window.DATA.cities.find(function (c) { return c.id === params.fromCity; });
    var dates = [];
    for (var i = 0; i < params.days; i++) {
      var d = U.addDays(params.startDate, i);
      dates.push(d + "（" + U.weekday(d) + "）");
    }
    var system = "你是旅行攻略规划引擎。只输出一个 JSON 对象，不要输出任何其他文字或 Markdown 代码块。\n" +
      'JSON 结构：{"days":[{"date":"YYYY-MM-DD","weekday":"周X","areaName":"片区名","theme":"主题","items":[{"timeStart":"HH:MM","timeEnd":"HH:MM","type":"transport|breakfast|sight|lunch|tea|dinner|night","title":"名称","poiId":"POI的id或null","location":"地点","note":"说明","basis":"判断依据"}]}]}\n' +
      "硬性约束：\n" +
      "1. days 长度必须等于游玩天数，date 必须与给定日期序列完全一致。\n" +
      "2. 除 transport 外，每个活动必须从给定 POI 列表选取：poiId 必须是列表中的 id，title 与 POI 名称一致，basis 填该 POI 的榜单来源。\n" +
      "3. 每天按时间顺序：早餐(可选)、上午景点、午餐、下午景点或下午茶、晚餐、夜游(可选)；时间不重叠，相邻活动预留缓冲。\n" +
      "4. POI 的闭馆日不得安排在对应星期（如周一闭馆的博物馆避开周一）。\n" +
      "5. 每天尽量集中同一片区，减少跨区移动；整日景点（建议≥5小时）单独占一天。\n" +
      "6. 跨城时首日安排出发交通、末日安排返程交通（type=transport，poiId=null）。\n" +
      "7. 全部使用简体中文。";
    var user = "出发城市：" + from.name + "\n游玩城市：" + city.name + "\n日期序列：" + dates.join("、") +
      "\n游玩天数：" + params.days + "\n节奏：" + (params.pace === "relaxed" ? "悠闲（每天1个景点）" : "标准（每天2个景点）") +
      "\n偏好：" + ({ balanced: "均衡", food: "美食优先", culture: "人文优先", night: "夜景优先", cafe: "咖啡茶饮", niche: "小众探新（优先新开/小众景点）" }[params.preference] || "均衡") +
      "\n\n可选 POI 列表（格式：id | 类别 | 名称 | 片区 | 评分 | 榜单来源 | 招牌 | 建议时长 | 时段 | 闭馆）：\n" + poiDigest(city.id);
    return [{ role: "system", content: system }, { role: "user", content: user }];
  }

  function extractJSON(content) {
    var text = String(content || "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
    try { return JSON.parse(text); } catch (e) { /* 继续尝试截取 */ }
    var a = text.indexOf("{"), b = text.lastIndexOf("}");
    if (a >= 0 && b > a) return JSON.parse(text.slice(a, b + 1));
    throw new Error("响应不是合法 JSON");
  }

  function validate(obj, params, poiMap) {
    if (!obj || !Array.isArray(obj.days) || obj.days.length !== params.days) return false;
    for (var i = 0; i < obj.days.length; i++) {
      var day = obj.days[i];
      if (!day || day.date !== U.addDays(params.startDate, i)) return false;
      if (!Array.isArray(day.items) || !day.items.length) return false;
      for (var j = 0; j < day.items.length; j++) {
        var it = day.items[j];
        if (!it || !/^\d{2}:\d{2}$/.test(it.timeStart || "") || typeof it.title !== "string" || !it.title) return false;
        if (TYPES.indexOf(it.type) < 0) return false;
        if (it.type !== "transport" && !poiMap[it.poiId]) return false;
      }
    }
    return true;
  }

  function normalize(obj, params, poiMap, city) {
    return obj.days.map(function (day) {
      var items = day.items.map(function (it) {
        var poi = poiMap[it.poiId];
        var start = it.timeStart;
        var end = it.timeEnd;
        if (!end || end <= start) {
          var mins = (+start.slice(0, 2)) * 60 + (+start.slice(3, 5)) + Math.round((poi ? poi.duration : 1) * 60);
          end = ("0" + Math.floor(mins / 60)).slice(-2) + ":" + ("0" + mins % 60).slice(-2);
        }
        var areaName = "";
        if (poi) { var a = city.areas.find(function (x) { return x.id === poi.area; }); areaName = a ? a.name : ""; }
        return {
          timeStart: start, timeEnd: end, type: it.type, title: it.title,
          poiId: poi ? poi.id : null,
          location: it.location || (poi ? areaName + " · " + poi.address : ""),
          note: it.note || (poi ? poi.reason : ""),
          basis: it.basis || (poi ? App.engine.basisStr(poi) : "交通矩阵（编辑整理）")
        };
      });
      var firstPoi = poiMap[items.find(function (x) { return x.poiId; }) && items.find(function (x) { return x.poiId; }).poiId];
      var areaName = day.areaName;
      if (!areaName && firstPoi) { var a = city.areas.find(function (x) { return x.id === firstPoi.area; }); areaName = a ? a.name : ""; }
      return { date: day.date, weekday: U.weekday(day.date), areaName: areaName || city.name, theme: day.theme || "智能规划", items: items };
    });
  }

  function generate(params) {
    var base;
    try { base = App.engine.generate(params); }
    catch (err) { return Promise.reject(err); }
    var cfg = App.store.getLLM();
    if (!cfg.enabled || !cfg.apiKey) return Promise.resolve(base);

    var city = window.DATA.cities.find(function (c) { return c.id === params.toCity; });
    var poiMap = {};
    window.DATA.pois.forEach(function (p) { if (p.cityId === city.id) poiMap[p.id] = p; });

    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 60000);
    var url = cfg.baseURL.replace(/\/+$/, "") + "/chat/completions";

    return fetch(url, {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + cfg.apiKey },
      body: JSON.stringify({ model: cfg.model, messages: buildMessages(params), stream: false, temperature: 0.4 })
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    }).then(function (data) {
      var content = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      var obj = extractJSON(content);
      if (!validate(obj, params, poiMap)) throw new Error("输出未通过校验");
      base.days = normalize(obj, params, poiMap, city);
      base.params.source = "llm";
      base.id = "itin_" + Date.now();
      base.createdAt = new Date().toISOString();
      return base;
    }).catch(function (err) {
      var msg = err && err.name === "AbortError" ? "超时（60秒）" : (err && err.message) || "未知错误";
      if (location.protocol === "file:" && /fetch|network|load/i.test(msg)) msg += "；file:// 下浏览器可能拦截跨域请求，建议用本地服务器打开";
      App.toast("大模型调用失败（" + msg + "），已回退内置引擎");
      return base;
    }).finally(function () { clearTimeout(timer); });
  }

  App.llm = { generate: generate };
})();