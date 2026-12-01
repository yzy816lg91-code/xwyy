/* 数据管理面板：城市 / 店铺·景点 / 云展 的增删改查。
   修改写入本机草稿 chw_admin_draft_v1（loader 以最高优先级应用），
   支持导出 / 导入 JSON 与一键重置；保存 / 导入 / 重置后刷新页面重新初始化。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;
  var esc = U.esc;
  var CATS = { sight: "景点", food: "美食", drink: "饮品" };
  var WEEK = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  var LISTS = ["高德扫街榜", "美团必吃榜", "大众点评必吃榜", "黑珍珠餐厅指南", "携程口碑榜", "新星榜"];
  var TABS = [
    { key: "cities", label: "城市" },
    { key: "pois", label: "店铺·景点" },
    { key: "hotels", label: "住宿" },
    { key: "schedules", label: "交通班次" },
    { key: "exhibitions", label: "云展" },
    { key: "remote", label: "远程合入" },
    { key: "gap", label: "覆盖度" },
    { key: "health", label: "健康" }
  ];
  var GROUP_LABEL = { cities: "城市", pois: "店铺·景点", hotels: "住宿", schedules: "交通班次", exhibitions: "云展" };
  var TIERS = [["economy", "经济"], ["comfort", "舒适"], ["upscale", "高档"], ["luxury", "豪华"]];
  var TIER_LABEL = { economy: "经济", comfort: "舒适", upscale: "高档", luxury: "豪华" };
  var MODES = [["高铁", "高铁"], ["动车", "动车"], ["飞机", "飞机"], ["普速", "普速"], ["汽车", "汽车"]];
  var state = { tab: "pois", q: "", editing: null };

  function cityById(id) {
    return window.DATA.cities.find(function (c) { return c.id === id; });
  }
  function nowISO() { return new Date().toISOString(); }
  function genId(prefix, list) {
    var id = prefix + "_" + Date.now().toString(36), i = 1;
    while (list.some(function (x) { return x.id === id; })) {
      id = prefix + "_" + Date.now().toString(36) + "_" + i; i++;
    }
    return id;
  }
  function splitList(s) {
    return String(s || "").split(/[,，、]/).map(function (x) { return x.trim(); }).filter(Boolean);
  }

  /* 将当前 DATA[group] 写入草稿（与草稿中已有其它组合并），随后刷新页面生效。 */
  function saveGroup(group) {
    var d = App.loader.readDraft() || {};
    d[group] = window.DATA[group];
    d.updatedAt = nowISO();
    App.loader.writeDraft(d);
    location.reload();
  }

  /* ---------- 表单控件 ---------- */
  function f(label, inner, wide) {
    return '<div class="af-field' + (wide ? ' af-wide' : '') + '"><span>' + label + '</span>' + inner + '</div>';
  }
  function inp(id, val, type, extra) {
    return '<input id="' + id + '" type="' + (type || "text") + '" value="' + esc(val == null ? "" : val) + '"' + (extra || "") + " />";
  }
  function optsHtml(options, val) {
    return options.map(function (o) {
      var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o;
      return '<option value="' + esc(v) + '"' + (String(v) === String(val) ? " selected" : "") + ">" + esc(t) + "</option>";
    }).join("");
  }
  function sel(id, options, val) {
    return '<select id="' + id + '">' + optsHtml(options, val) + "</select>";
  }
  function areaOptions(cityId, val) {
    var c = cityById(cityId);
    var opts = (c ? c.areas : []).map(function (a) { return [a.id, a.name]; });
    if (val && !opts.some(function (o) { return o[0] === val; })) opts.unshift([val, val]);
    if (!opts.length) opts = [["", "（该城市暂无片区）"]];
    return opts;
  }
  /* 城市下拉（按省份分组，支持全国 338 城）。 */
  function citySel(id, val) {
    var byProv = {};
    window.DATA.cities.forEach(function (c) { (byProv[c.province] = byProv[c.province] || []).push(c); });
    var html = '<select id="' + id + '">';
    Object.keys(byProv).sort(function (a, b) { return a.localeCompare(b, "zh"); }).forEach(function (prov) {
      html += '<optgroup label="' + esc(prov) + '">';
      byProv[prov].forEach(function (c) {
        html += '<option value="' + esc(c.id) + '"' + (c.id === val ? " selected" : "") + ">" + esc(c.name) + "</option>";
      });
      html += "</optgroup>";
    });
    return html + "</select>";
  }

  /* ---------- POI 表单 ---------- */
  function formPoi(it) {
    var p = it || {
      cityId: window.DATA.cities[0].id, category: "food", rating: 4.5,
      duration: 1, slot: "any", sources: [], closedDays: [], signature: [], tags: []
    };
    var s0 = (p.sources && p.sources[0]) || { list: "高德扫街榜", honor: "", year: new Date().getFullYear() };
    var html = '<div class="af-grid">';
    html += f("名称 *", inp("af-name", p.name));
    html += f("城市", citySel("af-city", p.cityId));
    html += f("分类", sel("af-cat", [["sight", "景点"], ["food", "美食"], ["drink", "饮品"]], p.category));
    html += f("片区", sel("af-area", areaOptions(p.cityId, p.area), p.area));
    html += f("地址", inp("af-address", p.address));
    html += f("评分（0-5）", inp("af-rating", p.rating, "number", ' step="0.1" min="0" max="5"'));
    html += f("价格说明", inp("af-price", p.price, "text", ' placeholder="人均80元 / 门票60元 / 免费"'));
    html += f("建议时长（小时）", inp("af-duration", p.duration, "number", ' step="0.25" min="0.25"'));
    html += f("适合时段", sel("af-slot", [["morning", "上午"], ["afternoon", "下午"], ["night", "夜间"], ["any", "全天"]], p.slot));
    html += f("招牌（逗号分隔）", inp("af-signature", (p.signature || []).join("，")));
    html += f("标签（逗号分隔）", inp("af-tags", (p.tags || []).join("，")));
    html += f("榜单来源", sel("af-list", LISTS.map(function (l) { return [l, l]; }).concat([["", "（无榜单）"]]), s0.list));
    html += f("名次 / 荣誉", inp("af-honor", s0.honor, "text", ' placeholder="如：北京烤鸭榜第2名 / 2023新开文化地标"'));
    html += f("榜单年份", inp("af-year", s0.year, "number"));
    html += f("开放年份（新开标记用）", inp("af-openyear", p.openYear || "", "number"));
    html += f("开放时间", inp("af-hours", p.openHours, "text", ' placeholder="如 09:00-17:00 / 全天"'));
    var cd = '<div class="af-checks">' + [1, 2, 3, 4, 5, 6, 0].map(function (d) {
      return '<label class="af-check"><input type="checkbox" name="af-closed" value="' + d + '"' +
        ((p.closedDays || []).indexOf(d) >= 0 ? " checked" : "") + " /> " + WEEK[d] + "</label>";
    }).join("") + "</div>";
    html += f("闭馆日", cd, true);
    html += f("推荐理由 *", '<textarea id="af-reason" rows="2">' + esc(p.reason || "") + "</textarea>", true);
    var flags = '<div class="af-checks">' +
      '<label class="af-check"><input type="checkbox" id="af-isnew"' + (p.isNew ? " checked" : "") + " /> 新开（isNew）</label>" +
      '<label class="af-check"><input type="checkbox" id="af-isniche"' + (p.isNiche ? " checked" : "") + " /> 小众（isNiche）</label></div>";
    html += f("新星榜标记", flags, true);
    var r = p.reservation || {};
    html += f("预约（仅景点生效）", '<label class="af-check"><input type="checkbox" id="af-resreq"' + (r.required ? " checked" : "") + " /> 需实名预约（required）</label>", true);
    html += f("预约渠道", '<textarea id="af-reschannel" rows="2" placeholder="官方公众号 / 官网 / 预约平台，如「故宫博物院」微信小程序">' + esc(r.channel || "") + "</textarea>", true);
    html += f("预约提前量", inp("af-resadvance", r.advance || "", "text", ' placeholder="如 建议提前7天"'));
    html += "</div>";
    return html;
  }
  function collectPoi(orig) {
    var g = function (id) { return document.getElementById(id); };
    var name = g("af-name").value.trim();
    if (!name) { App.toast("请填写名称"); return null; }
    var reason = g("af-reason").value.trim();
    if (!reason) { App.toast("请填写推荐理由"); return null; }
    var list = g("af-list").value, honor = g("af-honor").value.trim();
    var year = parseInt(g("af-year").value, 10) || new Date().getFullYear();
    var sources = list ? [{ list: list, honor: honor, year: year }] : [];
    if (orig && orig.sources && orig.sources.length > 1) sources = sources.concat(orig.sources.slice(1));
    var closed = Array.prototype.slice.call(document.querySelectorAll('input[name="af-closed"]:checked'))
      .map(function (x) { return +x.value; });
    var openYear = parseInt(g("af-openyear").value, 10);
    var p = {
      id: orig ? orig.id : genId("poi", window.DATA.pois),
      cityId: g("af-city").value,
      category: g("af-cat").value,
      name: name,
      area: g("af-area").value,
      address: g("af-address").value.trim(),
      sources: sources,
      rating: U.clamp(parseFloat(g("af-rating").value) || 0, 0, 5),
      price: g("af-price").value.trim(),
      signature: splitList(g("af-signature").value),
      reason: reason,
      openHours: g("af-hours").value.trim(),
      closedDays: closed,
      duration: Math.max(0.25, parseFloat(g("af-duration").value) || 1),
      slot: g("af-slot").value,
      tags: splitList(g("af-tags").value)
    };
    if (g("af-isnew").checked) p.isNew = true;
    if (g("af-isniche").checked) p.isNiche = true;
    if (openYear) p.openYear = openYear;
    var resChannel = g("af-reschannel").value.trim(), resAdvance = g("af-resadvance").value.trim();
    if (p.category === "sight" && (g("af-resreq").checked || resChannel)) {
      p.reservation = { required: g("af-resreq").checked, channel: resChannel };
      if (resAdvance) p.reservation.advance = resAdvance;
    }
    return p;
  }

  /* ---------- 住宿表单 ---------- */
  function formHotel(it) {
    var h = it || { tier: "comfort", tags: [] };
    var html = '<div class="af-grid">';
    html += f("酒店名称 *", inp("af-name", h.name));
    html += f("城市", citySel("af-city", h.cityId || window.DATA.cities[0].id));
    html += f("档位", sel("af-tier", TIERS, h.tier));
    html += f("商圈 / 位置", inp("af-harea", h.area));
    html += f("价格区间", inp("af-price", h.price, "text", ' placeholder="约260-380元/晚"'));
    html += f("标签（逗号分隔）", inp("af-tags", (h.tags || []).join("，")));
    html += f("说明", '<textarea id="af-note" rows="2" placeholder="品牌档位参考，具体门店与价格以预订平台实时为准">' + esc(h.note || "") + "</textarea>", true);
    html += "</div>";
    return html;
  }
  function collectHotel(orig) {
    var g = function (id) { return document.getElementById(id); };
    var name = g("af-name").value.trim();
    if (!name) { App.toast("请填写酒店名称"); return null; }
    return {
      id: orig ? orig.id : genId("hotel", window.DATA.hotels),
      cityId: g("af-city").value, tier: g("af-tier").value, name: name,
      area: g("af-harea").value.trim(), price: g("af-price").value.trim(),
      note: g("af-note").value.trim(), tags: splitList(g("af-tags").value)
    };
  }

  /* ---------- 交通班次表单 ---------- */
  function formSchedule(it) {
    var s = it || { mode: "高铁" };
    var html = '<div class="af-grid">';
    html += f("目的城市", citySel("af-city", s.cityId || window.DATA.cities[0].id));
    html += f("出发城市", citySel("af-from", s.from || "beijing"));
    html += f("方式", sel("af-mode", MODES, s.mode));
    html += f("车次 / 航班号", inp("af-no", s.no, "text", ' placeholder="G1 / CA1501"'));
    html += f("出发时刻", inp("af-depart", s.depart, "text", ' placeholder="07:00"'));
    html += f("到达时刻", inp("af-arrive", s.arrive, "text", ' placeholder="11:29"'));
    html += f("车站 / 机场", inp("af-station", s.station, "text", ' placeholder="北京南—上海虹桥"'));
    html += f("历时", inp("af-duration", s.duration, "text", ' placeholder="约4.5小时"'));
    html += f("费用", inp("af-cost", s.cost, "text", ' placeholder="二等座约553元"'));
    html += "</div>";
    return html;
  }
  function collectSchedule(orig) {
    var g = function (id) { return document.getElementById(id); };
    return {
      id: orig ? orig.id : genId("sc", window.DATA.schedules),
      cityId: g("af-city").value, from: g("af-from").value, mode: g("af-mode").value,
      no: g("af-no").value.trim(), depart: g("af-depart").value.trim(), arrive: g("af-arrive").value.trim(),
      station: g("af-station").value.trim(), duration: g("af-duration").value.trim(), cost: g("af-cost").value.trim()
    };
  }

  /* ---------- 城市表单 ---------- */
  function formCity(it) {
    var c = it || {};
    var areasText = (c.areas || []).map(function (a) {
      return a.id + "|" + a.name + "|" + (a.hint || "");
    }).join("\n");
    var html = '<div class="af-grid">';
    html += f("城市名称 *", inp("af-name", c.name));
    html += f("省份", inp("af-province", c.province));
    html += f("ID（英文小写）", inp("af-id", c.id || "", "text", c.id ? " readonly" : ' placeholder="如 chengdu，留空自动生成"'));
    html += f("别名（逗号分隔）", inp("af-aliases", (c.aliases || []).join("，")));
    html += f("最佳季节", inp("af-season", c.bestSeason));
    html += f("头图 key", inp("af-hero", c.heroImageKey || "", "text", ' placeholder="city_xxx，对应 images.js"'));
    html += f("一句话定位", inp("af-tagline", c.tagline), true);
    html += f("交通枢纽", inp("af-hub", c.hub), true);
    html += f("片区（每行一个：id|名称|提示）", '<textarea id="af-areas" rows="5">' + esc(areasText) + "</textarea>", true);
    html += "</div>";
    return html;
  }
  function collectCity(orig) {
    var g = function (id) { return document.getElementById(id); };
    var name = g("af-name").value.trim();
    if (!name) { App.toast("请填写城市名称"); return null; }
    var id = orig ? orig.id : g("af-id").value.trim();
    if (!orig) {
      if (id && !/^[a-z][a-z0-9_]*$/i.test(id)) { App.toast("城市 ID 需为英文字母开头的字母/数字/下划线"); return null; }
      if (id && cityById(id)) { App.toast("城市 ID 已存在"); return null; }
      if (!id) id = genId("city", window.DATA.cities);
    }
    var areas = [];
    var lines = g("af-areas").value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
    for (var i = 0; i < lines.length; i++) {
      var parts = lines[i].split("|").map(function (x) { return x.trim(); });
      if (parts.length < 2 || !parts[0] || !parts[1]) { App.toast("片区格式应为 id|名称|提示（第" + (i + 1) + "行）"); return null; }
      areas.push({ id: parts[0], name: parts[1], hint: parts[2] || "" });
    }
    var aliases = splitList(g("af-aliases").value);
    if (aliases.indexOf(name) < 0) aliases.unshift(name);
    return {
      id: id, name: name, province: g("af-province").value.trim(),
      aliases: aliases, tagline: g("af-tagline").value.trim(),
      heroImageKey: g("af-hero").value.trim() || ("city_" + id),
      bestSeason: g("af-season").value.trim(), hub: g("af-hub").value.trim(),
      areas: areas
    };
  }

  /* ---------- 云展表单 ---------- */
  function formExpo(it) {
    var e = it || { type: "museum", region: "domestic", access: "online", launchDate: "", seedPopularity: 10000 };
    var html = '<div class="af-grid">';
    html += f("展览标题 *", inp("af-title", e.title));
    html += f("类型", sel("af-type", [["museum", "博物馆"], ["private", "私立美术馆"]], e.type));
    html += f("地区", sel("af-region", [["domestic", "国内"], ["overseas", "海外"]], e.region || "domestic"));
    html += f("访问方式", sel("af-access", [["online", "线上云游"], ["onsite", "线下参观"], ["hybrid", "线上+线下"]], e.access || "online"));
    html += f("机构名称 *", inp("af-museum", e.museum));
    html += f("平台", inp("af-platform", e.platform));
    html += f("国家 / 地区", inp("af-country", e.country));
    html += f("城市", inp("af-city", e.city));
    html += f("上线月份（海外可留空）", inp("af-launch", e.launchDate, "month"));
    html += f("基础热度", inp("af-pop", e.seedPopularity, "number", ' min="0" step="1000"'));
    html += f("展览链接 *", inp("af-url", e.url, "url", ' placeholder="https://…"'), true);
    html += f("封面 key", inp("af-cover", e.coverKey || "", "text", ' placeholder="留空则用展览 id，对应 images.js"'));
    html += f("标签（逗号分隔）", inp("af-tags", (e.tags || []).join("，"), "text", ' placeholder="如 艺术，绘画"'));
    html += f("官方来源名称", inp("af-srcname", e.sourceName));
    html += f("官方来源链接", inp("af-srcurl", e.sourceUrl, "url", ' placeholder="https://…"'), true);
    html += f("核验日期", inp("af-verified", e.verifiedAt, "date"));
    html += f("简介", '<textarea id="af-desc" rows="3">' + esc(e.description || "") + "</textarea>", true);
    html += "</div>";
    return html;
  }
  function collectExpo(orig) {
    var g = function (id) { return document.getElementById(id); };
    var title = g("af-title").value.trim(), museum = g("af-museum").value.trim();
    var url = g("af-url").value.trim(), launch = g("af-launch").value;
    var region = g("af-region").value;
    if (!title || !museum) { App.toast("请填写展览标题与机构名称"); return null; }
    if (!/^https?:\/\//.test(url)) { App.toast("展览链接需以 http:// 或 https:// 开头"); return null; }
    if (launch && !/^\d{4}-\d{2}$/.test(launch)) { App.toast("上线月份格式应为 YYYY-MM，或留空"); return null; }
    if (!launch && region !== "overseas") { App.toast("国内展览请选择上线月份"); return null; }
    var srcUrl = g("af-srcurl").value.trim();
    if (srcUrl && !/^https?:\/\//.test(srcUrl)) { App.toast("官方来源链接需以 http:// 或 https:// 开头"); return null; }
    var id = orig ? orig.id : genId("expo", window.DATA.exhibitions);
    var country = g("af-country").value.trim() || (region === "overseas" ? "" : "中国");
    return {
      id: id, type: g("af-type").value, title: title, museum: museum,
      platform: g("af-platform").value.trim(), launchDate: launch,
      description: g("af-desc").value.trim(),
      coverKey: g("af-cover").value.trim() || id,
      url: url,
      seedPopularity: Math.max(0, parseInt(g("af-pop").value, 10) || 0),
      region: region,
      access: g("af-access").value,
      country: country,
      countryCode: (orig && orig.countryCode) || (region === "overseas" ? "" : "CN"),
      city: g("af-city").value.trim(),
      languages: (orig && orig.languages) || (region === "overseas" ? ["en"] : ["zh"]),
      tags: splitList(g("af-tags").value),
      sourceName: g("af-srcname").value.trim() || g("af-platform").value.trim(),
      sourceUrl: srcUrl || url,
      verifiedAt: g("af-verified").value || ""
    };
  }

  /* ---------- 表格 ---------- */
  function match(group, x, q) {
    if (!q) return true;
    var hay = group === "cities" ? [x.name, x.province, x.id].concat(x.aliases || [])
      : group === "pois" ? [x.name, x.address, (cityById(x.cityId) || {}).name]
      : group === "hotels" ? [x.name, x.area, (cityById(x.cityId) || {}).name, TIER_LABEL[x.tier] || x.tier]
      : group === "schedules" ? [x.no, x.station, (cityById(x.cityId) || {}).name, (cityById(x.from) || {}).name, x.mode]
      : [x.title, x.museum, x.platform];
    return hay.join(" ").toLowerCase().indexOf(q) >= 0;
  }
  function opBtns(id) {
    return '<button class="admin-op" data-action="edit" data-id="' + esc(id) + '">编辑</button>' +
      '<button class="admin-op danger" data-action="del" data-id="' + esc(id) + '">删除</button>';
  }
  function tableHtml(group, items) {
    if (!items.length) return '<p class="muted admin-empty">没有匹配的记录。</p>';
    var head, rows;
    if (group === "cities") {
      head = "<tr><th>城市</th><th>省份</th><th>片区</th><th>别名</th><th>操作</th></tr>";
      rows = items.map(function (c) {
        return "<tr><td><strong>" + esc(c.name) + '</strong><div class="muted">' + esc(c.id) + "</div></td><td>" +
          esc(c.province || "") + "</td><td>" + (c.areas || []).length + '</td><td class="muted">' +
          esc((c.aliases || []).join("、")) + "</td><td>" + opBtns(c.id) + "</td></tr>";
      }).join("");
    } else if (group === "pois") {
      head = "<tr><th>名称</th><th>城市</th><th>分类</th><th>评分</th><th>榜单来源</th><th>标记</th><th>操作</th></tr>";
      rows = items.map(function (p) {
        var badges = (p.isNew ? '<span class="poi-badge badge-new">新</span> ' : "") +
          (p.isNiche ? '<span class="poi-badge badge-niche">小众</span>' : "");
        return "<tr><td><strong>" + esc(p.name) + '</strong><div class="muted">' + esc(p.address || "") +
          "</div></td><td>" + esc((cityById(p.cityId) || {}).name || p.cityId) + "</td><td>" +
          (CATS[p.category] || p.category) + "</td><td>" + esc(p.rating) + '</td><td class="muted">' +
          esc((p.sources || []).map(function (s) { return s.list; }).join("、") || "—") + "</td><td>" +
          (badges || "—") + "</td><td>" + opBtns(p.id) + "</td></tr>";
      }).join("");
    } else if (group === "hotels") {
      head = "<tr><th>酒店</th><th>城市</th><th>档位</th><th>商圈</th><th>价格</th><th>操作</th></tr>";
      rows = items.map(function (h) {
        return "<tr><td><strong>" + esc(h.name) + "</strong></td><td>" + esc((cityById(h.cityId) || {}).name || h.cityId) +
          "</td><td>" + esc(TIER_LABEL[h.tier] || h.tier) + '</td><td class="muted">' + esc(h.area || "") +
          '</td><td class="muted">' + esc(h.price || "") + "</td><td>" + opBtns(h.id) + "</td></tr>";
      }).join("");
    } else if (group === "schedules") {
      head = "<tr><th>车次/航班</th><th>出发→目的</th><th>方式</th><th>时刻</th><th>历时</th><th>操作</th></tr>";
      rows = items.map(function (s) {
        var to = cityById(s.cityId), fr = cityById(s.from);
        return "<tr><td><strong>" + esc(s.no || "—") + "</strong></td><td>" + esc(fr ? fr.name : s.from) + " → " +
          esc(to ? to.name : s.cityId) + "</td><td>" + esc(s.mode) + '</td><td class="muted">' +
          esc(s.depart || "—") + "→" + esc(s.arrive || "—") + '</td><td class="muted">' + esc(s.duration || "") +
          "</td><td>" + opBtns(s.id) + "</td></tr>";
      }).join("");
    } else {
      head = "<tr><th>标题</th><th>机构</th><th>类型</th><th>上线</th><th>基础热度</th><th>操作</th></tr>";
      rows = items.map(function (e) {
        return "<tr><td><strong>" + esc(e.title) + "</strong></td><td>" + esc(e.museum) + "</td><td>" +
          (e.type === "private" ? "私立美术馆" : "博物馆") + "</td><td>" + esc(e.launchDate) + "</td><td>" +
          U.fmtPop(e.seedPopularity || 0) + "</td><td>" + opBtns(e.id) + "</td></tr>";
      }).join("");
    }
    return '<table class="admin-table"><thead>' + head + "</thead><tbody>" + rows + "</tbody></table>";
  }
  function renderTable() {
    var box = document.getElementById("admin-table");
    if (!box) return;
    var q = state.q.trim().toLowerCase();
    var items = window.DATA[state.tab].filter(function (x) { return match(state.tab, x, q); });
    box.innerHTML = tableHtml(state.tab, items);
  }

  /* ---------- 导入导出 ---------- */
  function exportJSON() {
    var D = window.DATA;
    U.download("chw-data-" + U.todayStr() + ".json", JSON.stringify({
      cities: D.cities, pois: D.pois, hotels: D.hotels, schedules: D.schedules,
      exhibitions: D.exhibitions, transport: D.transport, exportedAt: nowISO()
    }, null, 2), "application/json");
    App.toast("已导出当前数据 JSON");
  }
  function validateImport(obj) {
    if (!obj || typeof obj !== "object") return "文件内容不是对象";
    if (!obj.cities && !obj.pois && !obj.hotels && !obj.schedules && !obj.exhibitions && !obj.transport) return "未包含 cities / pois / hotels / schedules / exhibitions 数据";
    var cities = obj.cities || window.DATA.cities;
    var cityIds = {};
    cities.forEach(function (c) { cityIds[c.id] = true; });
    if (obj.cities) {
      if (!Array.isArray(obj.cities)) return "cities 应为数组";
      for (var i = 0; i < obj.cities.length; i++) {
        if (!obj.cities[i].id || !obj.cities[i].name) return "第" + (i + 1) + "个城市缺少 id 或 name";
      }
    }
    if (obj.pois) {
      if (!Array.isArray(obj.pois)) return "pois 应为数组";
      for (var j = 0; j < obj.pois.length; j++) {
        var p = obj.pois[j];
        if (!p.id || !p.name || !p.cityId) return "第" + (j + 1) + "个 POI 缺少 id / name / cityId";
        if (!CATS[p.category]) return "POI「" + p.name + "」分类无效";
        if (!cityIds[p.cityId]) return "POI「" + p.name + "」的 cityId 不存在";
      }
    }
    if (obj.hotels) {
      if (!Array.isArray(obj.hotels)) return "hotels 应为数组";
      for (var m = 0; m < obj.hotels.length; m++) {
        var h = obj.hotels[m];
        if (!h.id || !h.name || !h.cityId) return "第" + (m + 1) + "个酒店缺少 id / name / cityId";
        if (!TIER_LABEL[h.tier]) return "酒店「" + h.name + "」档位无效";
        if (!cityIds[h.cityId]) return "酒店「" + h.name + "」的 cityId 不存在";
      }
    }
    if (obj.schedules) {
      if (!Array.isArray(obj.schedules)) return "schedules 应为数组";
      for (var n = 0; n < obj.schedules.length; n++) {
        var s = obj.schedules[n];
        if (!s.id || !s.cityId || !s.from) return "第" + (n + 1) + "个班次缺少 id / cityId / from";
        if (!cityIds[s.cityId]) return "班次「" + (s.no || s.id) + "」的目的 cityId 不存在";
      }
    }
    if (obj.exhibitions) {
      if (!Array.isArray(obj.exhibitions)) return "exhibitions 应为数组";
      for (var k = 0; k < obj.exhibitions.length; k++) {
        var e = obj.exhibitions[k];
        if (!e.id || !e.title || !e.url) return "第" + (k + 1) + "个云展缺少 id / title / url";
      }
    }
    return null;
  }
  function handleImport(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var obj;
      try { obj = JSON.parse(reader.result); } catch (e) { App.toast("导入失败：不是合法 JSON"); return; }
      var err = validateImport(obj);
      if (err) { App.toast("导入失败：" + err); return; }
      var d = App.loader.readDraft() || {};
      ["cities", "pois", "hotels", "schedules", "exhibitions", "transport"].forEach(function (k) { if (obj[k]) d[k] = obj[k]; });
      d.updatedAt = nowISO();
      App.loader.writeDraft(d);
      location.reload();
    };
    reader.readAsText(file);
  }

  /* ---------- 渲染与事件 ---------- */
  function formPanel() {
    var ed = state.editing;
    var item = ed.id ? window.DATA[ed.group].find(function (x) { return x.id === ed.id; }) : null;
    var body = ed.group === "cities" ? formCity(item) : ed.group === "pois" ? formPoi(item)
      : ed.group === "hotels" ? formHotel(item) : ed.group === "schedules" ? formSchedule(item) : formExpo(item);
    return '<form class="admin-form" id="admin-form"><h3>' + (ed.id ? "编辑" : "新增") + GROUP_LABEL[ed.group] +
      (item ? "：" + esc(item.name || item.title) : "") + "</h3>" + body +
      '<div class="af-foot"><button type="button" class="btn-ghost" data-action="cancel">取消</button>' +
      '<button type="submit" class="btn-primary">保存并生效</button></div></form>';
  }
  function render() {
    var root = document.getElementById("admin-root");
    if (!root) return;
    if (state.editing && state.editing.id &&
      !window.DATA[state.editing.group].some(function (x) { return x.id === state.editing.id; })) {
      state.editing = null;
    }
    var D = window.DATA;
    var srcLabel = { remote: "远程数据", embedded: "内嵌数据", draft: "本机草稿" }[D.source] || D.source;
    var draft = App.loader.readDraft();
    var tabLabel = GROUP_LABEL[state.tab];
    var html = '<div class="admin-head"><div><h2>数据管理</h2><p class="muted">当前来源：' + esc(srcLabel) +
      " · 版本 " + esc((D.version || {}).version || "") +
      (draft && draft.updatedAt ? " · 草稿更新于 " + esc(String(draft.updatedAt).slice(0, 16).replace("T", " ")) : "") +
      '</p></div><div class="admin-actions">' +
      '<button class="btn-ghost" data-action="export">导出 JSON</button>' +
      '<button class="btn-ghost" data-action="import">导入 JSON</button>' +
      '<button class="btn-ghost" data-action="reset">重置为线上数据</button>' +
      '<input type="file" id="admin-file" accept=".json,application/json" hidden /></div></div>';
    html += '<p class="admin-note">增删改保存在本机浏览器草稿（优先级最高，保存后自动刷新生效）。「导出 JSON」可交给维护者替换服务器 data/*.json，实现全站动态更新；「重置」清除本机草稿恢复线上数据。</p>';
    html += '<div class="city-chips admin-tabs">' + TABS.map(function (t) {
      var special = t.key === "remote" || t.key === "gap" || t.key === "health";
      var countHtml = special ? "" : "（" + D[t.key].length + "）";
      return '<button class="chip' + (state.tab === t.key ? " active" : "") + '" data-action="tab" data-tab="' + t.key + '">' +
        t.label + countHtml + '</button>';
    }).join("") + "</div>";
    if (state.tab === "remote") {
      html += renderRemoteBlock();
    } else if (state.tab === "gap") {
      html += renderGapBlock();
    } else if (state.tab === "health") {
      html += renderHealthBlock();
    } else {
      html += '<div class="admin-toolbar"><input type="search" id="admin-search" placeholder="搜索名称 / 机构 / 城市…" value="' +
        esc(state.q) + '" /><button class="btn-primary" data-action="new">＋ 新增' + tabLabel + "</button></div>";
      if (state.editing) html += formPanel();
      html += '<div class="admin-table-wrap" id="admin-table"></div>';
    }
    root.innerHTML = html;
    if (state.tab !== "remote" && state.tab !== "gap" && state.tab !== "health") renderTable();
  }

  /* ---------- 远程合入（从远程 JSON URL 抓取，按集合合入草稿） ---------- */
  function renderRemoteBlock() {
    var base = App.loader.getRemoteBase() || "data/";
    return '<div class="admin-remote">' +
      '<h3>远程合入 JSON</h3>' +
      '<p class="muted">粘贴一个 JSON 文件的 URL（含 cities / pois / hotels 等集合），抓取后合并进本机草稿。' +
      '文件需是标准数组 JSON。合入规则：按 id 去重，新 id 追加，已有 id 用远程覆盖。</p>' +
      '<p class="muted">当前远程源头：<code>' + esc(base) + '</code></p>' +
      '<label>远程 JSON URL<input id="merge-url" type="text" placeholder="如 https://cdn.example.com/updates/pois.json" /></label>' +
      '<label>选择合入集合<select id="merge-set">' +
      '<option value="cities">cities · 城市</option>' +
      '<option value="pois" selected>pois · POI</option>' +
      '<option value="hotels">hotels · 酒店</option>' +
      '<option value="schedules">schedules · 班次</option>' +
      '<option value="exhibitions">exhibitions · 云展</option>' +
      '</select></label>' +
      '<div class="llm-test-row"><button class="btn-primary" data-action="merge-remote">抓取并合入</button><span id="merge-status"></span></div>' +
      '</div>';
  }
  function mergeRemote() {
    var url = document.getElementById("merge-url").value.trim();
    var set = document.getElementById("merge-set").value;
    var status = document.getElementById("merge-status");
    if (!url) { status.textContent = "请先填写 URL"; return; }
    status.textContent = "抓取中…";
    App.loader.fetchRaw(url, 20000).then(function (arr) {
      if (!Array.isArray(arr)) throw new Error("JSON 顶层必须是数组");
      var cur = window.DATA[set] || [];
      var byId = {}; cur.forEach(function (x) { byId[x.id] = x; });
      var added = 0, updated = 0;
      arr.forEach(function (item) {
        if (!item || !item.id) return;
        if (byId[item.id]) { byId[item.id] = item; updated++; }
        else { byId[item.id] = item; added++; }
      });
      var merged = Object.keys(byId).map(function (k) { return byId[k]; });
      var d = App.loader.readDraft() || {};
      d[set] = merged;
      d.updatedAt = nowISO();
      App.loader.writeDraft(d);
      status.textContent = "✓ 成功：新增 " + added + " 条，更新 " + updated + " 条，总计 " + merged.length + " 条";
      App.toast("远程合入完成，即将刷新");
      setTimeout(function () { location.reload(); }, 800);
    }).catch(function (err) {
      status.textContent = "✗ 失败：" + (err && err.message ? err.message : String(err));
    });
  }

  /* ---------- 覆盖度缺口（哪些省 / 市 POI / 酒店 / 班次缺失） ---------- */
  function renderGapBlock() {
    var D = window.DATA;
    var byProv = {};
    D.cities.forEach(function (c) {
      var key = c.province;
      (byProv[key] = byProv[key] || []).push(c);
    });
    var poiByCity = {}, hotelByCity = {}, schedByCity = {};
    (D.pois || []).forEach(function (p) { poiByCity[p.cityId] = (poiByCity[p.cityId] || 0) + 1; });
    (D.hotels || []).forEach(function (h) { hotelByCity[h.cityId] = (hotelByCity[h.cityId] || 0) + 1; });
    (D.schedules || []).forEach(function (s) { schedByCity[s.cityId] = (schedByCity[s.cityId] || 0) + 1; });

    var provRows = Object.keys(byProv).sort(function (a, b) { return a.localeCompare(b, "zh"); });
    var html = '<div class="admin-gap"><h3>覆盖度缺口</h3>' +
      '<p class="muted">按省显示每城 POI / 酒店 / 班次数量，红底表示为 0，绿底表示充足。</p>' +
      '<table class="gap-table"><thead><tr><th>省</th><th>城市</th><th>POI</th><th>酒店</th><th>班次</th></tr></thead><tbody>';
    provRows.forEach(function (prov) {
      var cities = byProv[prov];
      cities.forEach(function (c, i) {
        var p = poiByCity[c.id] || 0, h = hotelByCity[c.id] || 0, s = schedByCity[c.id] || 0;
        function cell(v) {
          if (!v) return '<td class="g-zero">0</td>';
          if (v < 5) return '<td class="g-low">' + v + '</td>';
          return '<td class="g-ok">' + v + '</td>';
        }
        html += '<tr><td>' + (i === 0 ? esc(prov) : "") + '</td><td>' + esc(c.name) + '</td>' + cell(p) + cell(h) + cell(s) + '</tr>';
      });
    });
    html += '</tbody></table>';
    /* 汇总条 */
    var gapPoi = D.cities.filter(function (c) { return !poiByCity[c.id]; }).length;
    var gapHotel = D.cities.filter(function (c) { return !hotelByCity[c.id]; }).length;
    var gapSched = D.cities.filter(function (c) { return !schedByCity[c.id]; }).length;
    html += '<div class="gap-summary">' +
      '<span class="gap-chip">' + gapPoi + ' 城缺 POI</span>' +
      '<span class="gap-chip">' + gapHotel + ' 城缺 酒店</span>' +
      '<span class="gap-chip">' + gapSched + ' 城缺 班次</span>' +
      '</div>';
    html += '</div>';
    return html;
  }

  /* ---------- 数据健康：来源 / 更新时间 / 校验问题 / 缺失封面 / 待核验 / 本机记录 ---------- */
  function renderHealthBlock() {
    var D = window.DATA;
    var v = D.version || {};
    var fetched = D._fetchedAt || {};
    var errors = D._fetchErrors || {};
    var sets = [
      ["cities", "城市"], ["pois", "店铺·景点"], ["hotels", "住宿"],
      ["schedules", "交通班次"], ["exhibitions", "云展"], ["transport", "交通"], ["version", "版本"]
    ];
    var srcLabel = { remote: "远程", embedded: "内嵌", draft: "本机草稿" }[D.source] || D.source || "?";
    var html = '<div class="admin-health"><h3>数据健康</h3>';
    html += '<p class="muted">版本 ' + esc(v.version || "?") + " · 更新于 " + esc(v.updatedAt || "?") +
      " · 当前来源 " + esc(srcLabel) +
      (D.lastLoadAt ? " · 本次载入 " + esc(String(D.lastLoadAt).slice(0, 19).replace("T", " ")) : "") + "</p>";

    html += '<table class="gap-table"><thead><tr><th>集合</th><th>条数</th><th>状态</th><th>最近拉取</th></tr></thead><tbody>';
    sets.forEach(function (s) {
      var k = s[0], arr = D[k];
      var n = Array.isArray(arr) ? arr.length : (k === "version" && arr ? 1 : 0);
      var err = errors[k];
      html += "<tr><td>" + esc(s[1]) + "</td><td>" + n + "</td><td>" +
        (err ? '<span class="h-err">' + esc(err) + "</span>" : '<span class="h-ok">正常</span>') +
        "</td><td>" + esc(fetched[k] ? String(fetched[k]).slice(0, 19).replace("T", " ") : "—") + "</td></tr>";
    });
    html += "</tbody></table>";

    var iss = D._expoIssues || {};
    html += '<h4 class="settings-sub">云展校验</h4><div class="gap-summary">' +
      '<span class="gap-chip">有效 ' + ((D.exhibitions || []).length) + " 个</span>" +
      '<span class="gap-chip">剔除脏数据 ' + (iss.dropped || 0) + " 条</span>" +
      '<span class="gap-chip">自动修正 ' + (iss.fixed || 0) + " 条</span>" +
      '<span class="gap-chip">重复合并 ' + (iss.duplicates || 0) + " 条</span>" +
      (iss.restored ? '<span class="gap-chip">已回退最近快照</span>' : "") + "</div>";

    var noCover = [], stale = [], badUrl = [], today = Date.now();
    (D.exhibitions || []).forEach(function (e) {
      if (!(window.DATA.images || {})[e.coverKey]) noCover.push(e.title);
      if (!/^https?:\/\//.test(e.url)) badUrl.push(e.title);
      if (e.region === "overseas") {
        var t = e.verifiedAt ? new Date(e.verifiedAt + "T00:00:00").getTime() : NaN;
        if (!isFinite(t) || (today - t) / 86400000 > 180) stale.push(e.title);
      }
    });
    function brief(arr) {
      if (!arr.length) return "无";
      return esc(arr.slice(0, 8).join("、")) + (arr.length > 8 ? " 等 " + arr.length + " 个" : "");
    }
    html += '<h4 class="settings-sub">待处理</h4>';
    html += '<p class="muted">缺少封面（自动回退默认图）：' + brief(noCover) + "</p>";
    html += '<p class="muted">海外展待人工核验（无核验日期或超过 180 天）：' + brief(stale) + "</p>";
    html += '<p class="muted">外链格式异常：' + brief(badUrl) + "</p>";

    var poiIds = {}, expoIds = {}, logIds = {};
    (D.pois || []).forEach(function (p) { poiIds[p.id] = 1; });
    (D.exhibitions || []).forEach(function (e) { expoIds["expo:" + e.id] = 1; logIds[e.id] = 1; });
    var favs = App.store.favoriteIds();
    var orphanFav = favs.filter(function (id) { return !poiIds[id] && !expoIds[id]; });
    var orphanLog = App.store.getExpoLog().filter(function (x) { return !logIds[x.id]; }).length;
    html += '<h4 class="settings-sub">本机记录</h4><div class="gap-summary">' +
      '<span class="gap-chip">收藏 ' + favs.length + " 项</span>" +
      '<span class="gap-chip">失效收藏 ' + orphanFav.length + " 项</span>" +
      '<span class="gap-chip">失效浏览日志 ' + orphanLog + " 条</span>" +
      '<button class="btn-ghost btn-sm" data-action="clean-orphan">清理失效本机记录</button></div>';
    html += "</div>";
    return html;
  }

  function cleanOrphan() {
    var D = window.DATA;
    var poiIds = {}, expoIds = {}, logIds = {};
    (D.pois || []).forEach(function (p) { poiIds[p.id] = 1; });
    (D.exhibitions || []).forEach(function (e) { expoIds["expo:" + e.id] = 1; logIds[e.id] = 1; });
    var favs = App.store.getFavorites();
    var removedFav = 0;
    Object.keys(favs).forEach(function (id) {
      if (!poiIds[id] && !expoIds[id]) { delete favs[id]; removedFav++; }
    });
    App.store.setFavorites(favs);
    var log = App.store.getExpoLog();
    var kept = log.filter(function (x) { return logIds[x.id]; });
    var removedLog = log.length - kept.length;
    App.store.setExpoLog(kept);
    render();
    App.toast("已清理 " + removedFav + " 项失效收藏、" + removedLog + " 条失效浏览日志");
  }

  function saveForm() {
    var ed = state.editing;
    if (!ed) return;
    var arr = window.DATA[ed.group];
    var orig = ed.id ? arr.find(function (x) { return x.id === ed.id; }) : null;
    var item = ed.group === "cities" ? collectCity(orig) : ed.group === "pois" ? collectPoi(orig)
      : ed.group === "hotels" ? collectHotel(orig) : ed.group === "schedules" ? collectSchedule(orig) : collectExpo(orig);
    if (!item) return;
    if (orig) arr[arr.indexOf(orig)] = item; else arr.push(item);
    saveGroup(ed.group);
  }
  function delItem(id) {
    var arr = window.DATA[state.tab];
    var item = arr.find(function (x) { return x.id === id; });
    if (!item) return;
    var tip = state.tab === "cities" ? "（其名下店铺数据不会自动删除）" : "";
    if (!confirm("确定删除「" + (item.name || item.title) + "」？" + tip + "此操作写入本机草稿。")) return;
    arr.splice(arr.indexOf(item), 1);
    saveGroup(state.tab);
  }

  function init() {
    var root = document.getElementById("admin-root");
    if (!root || root.dataset.bound) return;
    root.dataset.bound = "1";

    root.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-action]");
      if (!btn) return;
      var act = btn.dataset.action;
      if (act === "tab") { state.tab = btn.dataset.tab; state.editing = null; render(); }
      else if (act === "new") { state.editing = { group: state.tab, id: null }; render(); }
      else if (act === "edit") { state.editing = { group: state.tab, id: btn.dataset.id }; render(); }
      else if (act === "del") { delItem(btn.dataset.id); }
      else if (act === "cancel") { state.editing = null; render(); }
      else if (act === "export") { exportJSON(); }
      else if (act === "import") { document.getElementById("admin-file").click(); }
      else if (act === "reset") {
        if (confirm("确定清除本机草稿，恢复为线上 / 内嵌数据？")) { App.loader.clearDraft(); location.reload(); }
      }
      else if (act === "merge-remote") { mergeRemote(); }
      else if (act === "clean-orphan") { cleanOrphan(); }
    });

    root.addEventListener("input", function (e) {
      if (e.target.id === "admin-search") { state.q = e.target.value; renderTable(); }
    });

    root.addEventListener("change", function (e) {
      if (e.target.id === "admin-file") { handleImport(e.target.files[0]); }
      else if (e.target.id === "af-city") {
        var areaSel = document.getElementById("af-area");
        if (areaSel) areaSel.innerHTML = optsHtml(areaOptions(e.target.value, areaSel.value), areaSel.value);
      }
    });

    root.addEventListener("submit", function (e) {
      if (e.target.id === "admin-form") { e.preventDefault(); saveForm(); }
    });
  }

  App.admin = { init: init, render: render };
})();
