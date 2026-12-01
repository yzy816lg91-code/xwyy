/* 内置行程引擎：评分遴选 → 片区分日 → 每日时间轴 → 交通 → 组装 Itinerary。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;

  /* ---------- 评分 ---------- */
  function rankCoef(honor) {
    if (/第1名/.test(honor)) return 1.5;
    if (/第[23]名/.test(honor)) return 1.3;
    var m = honor.match(/第(\d+)名/);
    if (m && +m[1] <= 10) return 1.1;
    return 1.0;
  }
  function listWeight(list, honor) {
    if (list === "黑珍珠餐厅指南") {
      var 钻 = /三钻/.test(honor) ? 3 : /二钻/.test(honor) ? 2 : 1;
      return 钻 * 12;
    }
    if (list === "美团必吃榜" || list === "大众点评必吃榜") return 10;
    if (list === "高德扫街榜") return 9;
    if (list === "携程口碑榜") return 8;
    return 6;
  }
  function honorWeight(poi) {
    return poi.sources.reduce(function (s, x) { return s + listWeight(x.list, x.honor) * rankCoef(x.honor); }, 0);
  }
  function prefBonus(poi, pref) {
    if (pref === "food") return poi.category === "food" ? 8 : poi.category === "drink" ? 3 : 0;
    if (pref === "culture") return (poi.category === "sight" && /博物馆|古迹|世界遗产|园林/.test(poi.tags.join(""))) ? 8 : 0;
    if (pref === "night") return (poi.slot === "night" || poi.tags.indexOf("夜景") >= 0) ? 8 : 0;
    if (pref === "cafe") return poi.category === "drink" ? 8 : 0;
    if (pref === "niche") return (poi.isNew ? 5 : 0) + (poi.isNiche ? 4 : 0);
    return 0;
  }
  function scorePoi(poi, pref) { return poi.rating * 10 + honorWeight(poi) + prefBonus(poi, pref); }

  /* ---------- 工具 ---------- */
  function hm(min) { var h = Math.floor(min / 60), m = min % 60; return (h < 10 ? "0" + h : h) + ":" + (m < 10 ? "0" + m : m); }
  function basisStr(poi) { return poi.sources.map(function (s) { return s.list + "·" + s.honor; }).join("；"); }
  function cityById(id) { return window.DATA.cities.find(function (c) { return c.id === id; }); }
  function areaName(city, id) { var a = city.areas.find(function (x) { return x.id === id; }); return a ? a.name : ""; }
  function areaHint(city, id) { var a = city.areas.find(function (x) { return x.id === id; }); return a ? a.hint : ""; }
  function isClosed(poi, dateStr) { return poi.closedDays && poi.closedDays.indexOf(U.weekdayNum(dateStr)) >= 0; }
  function hasNight(poi) { return poi.slot === "night" || poi.tags.indexOf("夜景") >= 0; }

  /* 交通 lookup：城市对矩阵 → 目的地 schedules（from 匹配）→ fallback。
     schedule 转为统一 option 结构（含车次/航班号与参考时刻）。 */
  function lookupTransport(fromId, toId) {
    var data = window.DATA.transport || {};
    var key = [fromId, toId].sort().join("|");
    var mapped = (data.map || {})[key];
    if (mapped && mapped.length) return mapped;
    var sc = (window.DATA.schedules || []).filter(function (s) { return s.cityId === toId && s.from === fromId; });
    if (sc.length) return sc.map(function (s) {
      return { mode: s.mode, no: s.no, depart: s.depart, arrive: s.arrive, station: s.station,
        duration: s.duration, cost: s.cost, note: "参考班次，以 12306 / 航司实时为准" };
    });
    return data.fallback || [];
  }

  /* 班次时刻解析：把 "07:00" / "约7.7小时" / "约3小时10分" 统一折算成分钟，
     日程时间轴按真实在途时长排布，避免出现「交通尚未结束就该吃午饭」的行程。 */
  function toMin(hhmm) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || "").trim());
    return m ? (+m[1]) * 60 + (+m[2]) : null;
  }
  function parseDurationMin(str) {
    if (!str) return null;
    var h = /([\d.]+)\s*小时/.exec(str);
    var mi = /(\d+)\s*分/.exec(str);
    var total = 0;
    if (h) total += parseFloat(h[1]) * 60;
    if (mi) total += parseInt(mi[1], 10);
    return total > 0 ? Math.round(total) : null;
  }
  function travelInfo(opt) {
    var dep = toMin(opt.depart), arr = toMin(opt.arrive);
    var dur = (dep != null && arr != null) ? ((arr - dep + 1440) % 1440) : parseDurationMin(opt.duration);
    if (!dur) dur = 240;
    if (dep == null) dep = 8 * 60;
    return { dep: dep, arr: dep + dur, dur: dur };
  }
  /* 城市对有多班次时，时间轴按最快的一班排布（其余班次仍在「城际交通」里完整列出）。 */
  function pickTravel(options) {
    var best = options[0], bestDur = Infinity;
    options.forEach(function (o) {
      var d = travelInfo(o).dur;
      if (d < bestDur) { bestDur = d; best = o; }
    });
    return best;
  }
  function travelLabel(opt, isReturn) {
    var no = opt.no && opt.no !== "—" ? opt.no + " " : "";
    var when = opt.depart && opt.arrive ? opt.depart + "→" + opt.arrive + " " : "";
    var tail = isReturn ? "，返程请按实际班次微调" : opt.note || "";
    return opt.mode + " " + no + when + (opt.duration ? "（" + opt.duration + "）" : "") + (tail ? "，" + tail : "");
  }

  function pickFood(pool, used, areaId, mode, avoidId) {
    if (!pool.length) return null;
    var base = avoidId ? pool.filter(function (p) { return p.id !== avoidId; }) : pool;
    if (!base.length) base = pool; /* 同一天不吃两顿同一家（池太小则放开） */
    var avail = base.filter(function (p) { return !used[p.id]; });
    if (!avail.length) avail = base.slice(); // 多日行程池耗尽时允许复选，保证每日有餐
    var inArea = avail.filter(function (p) { return p.area === areaId; });
    var cand = inArea.length ? inArea : avail;
    /* 只营业到上午的早点摊不排午/晚餐；本片区只有早点摊时，宁可跨片区选正餐 */
    if (mode === "lunch" || mode === "dinner") {
      var notMorning = cand.filter(function (p) { return p.slot !== "morning"; });
      if (notMorning.length) cand = notMorning;
      else {
        var cityWide = avail.filter(function (p) { return p.slot !== "morning"; });
        if (!cityWide.length) cityWide = base.filter(function (p) { return p.slot !== "morning"; }); // 正餐池耗尽时允许复选正餐
        if (cityWide.length) cand = cityWide;
        else return null;
      }
    }
    if (mode === "breakfast") {
      var bf = cand.filter(function (p) { return p.slot === "morning" || p.tags.indexOf("早餐") >= 0; });
      if (bf.length) cand = bf;
    } else if (mode === "dinner") {
      var honor = cand.filter(function (p) { return p.sources.some(function (s) { return /必吃榜|黑珍珠/.test(s.list); }); });
      if (honor.length) cand = honor;
      cand = cand.slice().sort(function (a, b) { return honorWeight(b) - honorWeight(a) || scorePoi(b, "balanced") - scorePoi(a, "balanced"); });
      used[cand[0].id] = true; return cand[0];
    }
    cand = cand.slice().sort(function (a, b) { return scorePoi(b, "balanced") - scorePoi(a, "balanced"); });
    used[cand[0].id] = true; return cand[0];
  }
  function pickDrink(pool, used, areaId) {
    if (!pool.length) return null;
    var avail = pool.filter(function (p) { return !used[p.id]; });
    if (!avail.length) avail = pool.slice();
    var inArea = avail.filter(function (p) { return p.area === areaId; });
    var cand = (inArea.length ? inArea : avail).slice().sort(function (a, b) { return scorePoi(b, "balanced") - scorePoi(a, "balanced"); });
    used[cand[0].id] = true; return cand[0];
  }

  function sightItem(poi, startMin, city, durMin) {
    var dur = durMin != null ? durMin : Math.round(poi.duration * 60);
    return { timeStart: hm(startMin), timeEnd: hm(startMin + dur), type: "sight", title: poi.name, poiId: poi.id,
      location: areaName(city, poi.area) + " · " + poi.address, note: poi.reason, basis: basisStr(poi) };
  }
  function mealItem(poi, type, startMin, durMin, city, note) {
    return { timeStart: hm(startMin), timeEnd: hm(startMin + durMin), type: type, title: poi.name, poiId: poi.id,
      location: areaName(city, poi.area) + " · " + poi.address, note: note || ("招牌：" + poi.signature.join("、")), basis: basisStr(poi) };
  }

  /* 城市不存在时构造虚拟城市，让引擎走「自由城市」降级模式 */
  function fallbackCity(raw) {
    var name = raw || "目的地";
    return { id: name, name: name, province: "", areas: [{ id: "_free", name: "市区", hint: "自由探索，建议提前查阅当地攻略" }], hub: name + "市区" };
  }

  /* ---------- 主流程 ---------- */
  function generate(params) {
    var city = cityById(params.toCity) || fallbackCity(params.toCity);
    var from = cityById(params.fromCity) || fallbackCity(params.fromCity);
    var days = U.clamp(params.days || 3, 1, 7);
    var pace = params.pace || "standard";
    var pref = params.preference || "balanced";
    var startDate = params.startDate || U.todayStr();
    var all = window.DATA.pois.filter(function (p) { return p.cityId === city.id; });
    var scored = all.map(function (p) { return { p: p, s: scorePoi(p, pref) }; }).sort(function (a, b) { return b.s - a.s; });
    var byCat = function (c) { return scored.filter(function (x) { return x.p.category === c; }).map(function (x) { return x.p; }); };

    var sights = byCat("sight");
    var foods = byCat("food");
    var drinks = byCat("drink");
    var nightSights = sights.filter(hasNight);
    var fullDay = sights.filter(function (p) { return p.duration >= 5 && !hasNight(p); });
    var daySights = sights.filter(function (p) { return p.duration < 5 && !hasNight(p); });

    // 日期与容量
    var dayMeta = [];
    for (var i = 0; i < days; i++) {
      var date = U.addDays(startDate, i);
      var slots;
      if (days === 1) slots = ["afternoon"];
      else if (i === 0) slots = ["afternoon"];
      else if (i === days - 1) slots = ["morning"];
      else slots = pace === "standard" ? ["morning", "afternoon"] : ["afternoon"];
      dayMeta.push({ date: date, weekday: U.weekday(date), slots: slots, sights: [], fullDay: null, areaId: null });
    }

    // 整日景点优先占中间日
    fullDay.sort(function (a, b) { return scorePoi(b, pref) - scorePoi(a, pref); });
    fullDay.forEach(function (p) {
      var target = dayMeta.find(function (d, idx) { return idx > 0 && idx < days - 1 && !d.fullDay && d.sights.length === 0; })
        || dayMeta.find(function (d) { return !d.fullDay && d.sights.length === 0; });
      if (target) { target.fullDay = p; target.slots = []; target.areaId = p.area; }
    });

    // 片区分日聚类（普通景点）
    var clusters = {};
    daySights.forEach(function (p) { (clusters[p.area] = clusters[p.area] || []).push(p); });
    var clusterList = Object.keys(clusters).map(function (a) {
      var arr = clusters[a].sort(function (x, y) { return scorePoi(y, pref) - scorePoi(x, pref); });
      return { area: a, score: arr.reduce(function (s, p) { return s + scorePoi(p, pref); }, 0), arr: arr };
    }).sort(function (a, b) { return b.score - a.score; });

    var usedSight = {};
    dayMeta.forEach(function (d) {
      if (d.fullDay) { usedSight[d.fullDay.id] = true; return; }
      d.slots.forEach(function () {
        var pick = null;
        // 优先当日片区
        if (d.areaId) {
          var cl = clusterList.find(function (c) { return c.area === d.areaId; });
          if (cl) pick = cl.arr.find(function (p) { return !usedSight[p.id] && !isClosed(p, d.date); });
        }
        if (!pick) {
          for (var ci = 0; ci < clusterList.length && !pick; ci++) {
            pick = clusterList[ci].arr.find(function (p) { return !usedSight[p.id] && !isClosed(p, d.date); });
            if (pick) d.areaId = clusterList[ci].area;
          }
        }
        if (pick) { usedSight[pick.id] = true; d.sights.push(pick); if (!d.areaId) d.areaId = pick.area; }
      });
    });

    // 闭馆修复：与邻日对调或换备选
    dayMeta.forEach(function (d) {
      d.sights = d.sights.map(function (p) {
        if (!isClosed(p, d.date)) return p;
        var repl = daySights.find(function (q) { return !usedSight[q.id] && !isClosed(q, d.date) && q.area === d.areaId; })
          || daySights.find(function (q) { return !usedSight[q.id] && !isClosed(q, d.date); });
        if (repl) { usedSight[repl.id] = true; return repl; }
        return p; // 无备选则保留并加入贴士提醒
      });
    });

    // 夜游景点分配（每日一个，优先片区）
    var usedNight = {};
    dayMeta.forEach(function (d) {
      var n = nightSights.find(function (p) { return !usedNight[p.id] && p.area === d.areaId; })
        || nightSights.find(function (p) { return !usedNight[p.id]; });
      if (n) { usedNight[n.id] = true; d.night = n; }
    });

    // 交通：优先城市对矩阵 → 目的地参考班次（按出发地过滤）→ 通用兜底
    var options = lookupTransport(params.fromCity, params.toCity);
    var transport = { from: from.name, to: city.name, options: options, sameCity: params.fromCity === params.toCity };
    var travelOpt = transport.sameCity ? null : pickTravel(options);
    var travel = travelOpt ? travelInfo(travelOpt) : null;
    var arriveLate = !!travel && travel.arr >= 13 * 60 + 30;  /* 首日抵达偏晚则不再硬塞午餐 */

    // 组装每日时间轴：顺序调度，活动间自动留缓冲，杜绝时间重叠
    var usedMeal = {}, usedDrink = {};
    var GAP = 20;
    function schedule(acts) {
      var cursor = 0, out = [];
      acts.forEach(function (a) {
        var start = Math.max(cursor, a.desired);
        if (a.skipIf && a.skipIf(start)) return;
        out.push(a.item(start, start + a.dur));
        cursor = start + a.dur + GAP;
      });
      return out;
    }
    function act(desired, dur, item, skipIf) { return { desired: desired, dur: dur, item: item, skipIf: skipIf }; }
    function transportAct(title, loc, note, desired, dur) {
      return act(desired, dur, function (s, e) {
        return { timeStart: hm(s), timeEnd: hm(e), type: "transport", title: title, poiId: null, location: loc, note: note, basis: "交通矩阵（编辑整理）" };
      });
    }
    var daysOut = dayMeta.map(function (d, idx) {
      var area = d.areaId || (d.sights[0] && d.sights[0].area) || (d.fullDay && d.fullDay.area) || city.areas[0].id;
      var isFirst = idx === 0, isLast = idx === days - 1;
      var keepEvening = !isLast || transport.sameCity; // 返程日不排晚餐/夜游，保证返程缓冲
      var earlyReturn = isLast && !transport.sameCity && travel && travel.dur > 5 * 60; // 长途返程：当日只留早餐再出发
      var acts = [];
      if (isFirst && !transport.sameCity && travel) {
        acts.push(transportAct(from.name + " → " + city.name, from.hub + " → " + city.hub,
          travelLabel(travelOpt), travel.dep, travel.dur));
      }
      if (earlyReturn) {
        var bfE = pickFood(foods, usedMeal, area, "breakfast");
        if (bfE) acts.push(act(7 * 60, 45, function (s, e) { return mealItem(bfE, "breakfast", s, e - s, city, "早餐 · " + bfE.signature.join("、")); }));
      } else if (d.fullDay) {
        var bfF = pickFood(foods, usedMeal, area, "breakfast");
        if (bfF) acts.push(act(8 * 60, 45, function (s, e) { return mealItem(bfF, "breakfast", s, e - s, city, "早餐 · " + bfF.signature.join("、")); }));
        /* 整日景点拆成「上午段 + 午后继续」，避免一口气排 6 小时把午餐挤到下午 */
        var fullMin = Math.round(d.fullDay.duration * 60);
        var foreMin = Math.min(fullMin, 180);
        acts.push(act(9 * 60, foreMin, function (s) { return sightItem(d.fullDay, s, city, foreMin); }));
        var luF = pickFood(foods, usedMeal, area, "lunch", bfF && bfF.id);
        if (luF) acts.push(act(12 * 60 + 30, 90, function (s, e) { return mealItem(luF, "lunch", s, e - s, city, "景区周边午餐 · " + luF.signature.join("、")); }));
        if (fullMin > foreMin) acts.push(act(14 * 60, fullMin - foreMin, function (s) {
          var it = sightItem(d.fullDay, s, city, fullMin - foreMin);
          it.title = d.fullDay.name + "（续）";
          return it;
        }));
        if (keepEvening) {
          var diF = pickFood(foods, usedMeal, area, "dinner", luF && luF.id);
          if (diF) acts.push(act(17 * 60 + 30, 90, function (s, e) { return mealItem(diF, "dinner", s, e - s, city); }));
        }
      } else {
        var bf = isFirst ? null : pickFood(foods, usedMeal, area, "breakfast");
        if (bf) acts.push(act(8 * 60, 45, function (s, e) { return mealItem(bf, "breakfast", s, e - s, city, "早餐 · " + bf.signature.join("、")); }));
        var morn = d.sights.find(function (p) { return p.slot === "morning"; }) || d.sights[0];
        var aft = d.sights.filter(function (p) { return p !== morn; })[0];
        if (d.slots.indexOf("morning") >= 0 && morn) acts.push(act(9 * 60, Math.round(morn.duration * 60), function (s) { return sightItem(morn, s, city); }));
        var lunch = (isFirst && arriveLate) ? null : pickFood(foods, usedMeal, area, "lunch", bf && bf.id);
        if (lunch) acts.push(act(12 * 60, 90, function (s, e) { return mealItem(lunch, "lunch", s, e - s, city); }));
        if (d.slots.indexOf("afternoon") >= 0) {
          var ap = aft || (d.slots.indexOf("morning") < 0 ? morn : null);
          if (ap) acts.push(act(14 * 60, Math.round(ap.duration * 60), function (s) { return sightItem(ap, s, city); }));
          else acts.push(act(14 * 60, 120, function (s, e) {
            return { timeStart: hm(s), timeEnd: hm(e), type: "sight", title: areaName(city, area) + "漫步 · 自由探索", poiId: null,
              location: areaName(city, area), note: areaHint(city, area), basis: "编辑整理（片区推荐）" };
          }));
          if (keepEvening) {
            var tea = pickDrink(drinks, usedDrink, area);
            if (tea) acts.push(act(15 * 60 + 30, 60, function (s, e) { return mealItem(tea, "tea", s, e - s, city, "下午茶 · " + tea.signature.join("、")); }, function (s) { return s >= 17 * 60; }));
          }
        }
        if (keepEvening) {
          var dinner = pickFood(foods, usedMeal, area, "dinner", lunch && lunch.id);
          if (dinner) acts.push(act(17 * 60 + 30, 90, function (s, e) { return mealItem(dinner, "dinner", s, e - s, city); }));
          if (d.night) acts.push(act(19 * 60 + 30, Math.round(d.night.duration * 60), function (s) { return sightItem(d.night, s, city); }, function (s) { return s >= 21 * 60 + 30; }));
          else { var nd = pickDrink(drinks, usedDrink, area); if (nd) acts.push(act(19 * 60 + 30, 60, function (s, e) { return mealItem(nd, "night", s, e - s, city, "夜饮 · " + nd.signature.join("、")); }, function (s) { return s >= 21 * 60 + 30; })); }
        }
      }
      if (isLast && !transport.sameCity && travel) {
        acts.push(transportAct(city.name + " → " + from.name + "（返程）", city.hub + " → " + from.hub,
          travelLabel(travelOpt, true), earlyReturn ? 9 * 60 : 15 * 60, travel.dur));
      }
      var items = schedule(acts);
      var theme = d.fullDay ? "整日深度游"
        : pref === "food" ? "美食探店"
        : pref === "culture" ? "人文古迹"
        : pref === "night" ? "夜色漫游"
        : pref === "cafe" ? "咖啡茶饮"
        : pref === "niche" ? "小众探新"
        : "山水漫步";
      return { date: d.date, weekday: d.weekday, areaName: areaName(city, area), theme: theme, items: items };
    });

    // 贴士
    var tips = [];
    var needBook = all.filter(function (p) { return (p.tags || []).indexOf("预约") >= 0 || (p.reservation && p.reservation.required); });
    if (needBook.length) {
      tips.push("需提前预约：" + needBook.slice(0, 6).map(function (p) { return p.name; }).join("、") + "。");
      needBook.slice(0, 3).forEach(function (p) {
        if (p.reservation && p.reservation.channel) {
          tips.push(p.name + " 预约方式：" + p.reservation.channel + (p.reservation.advance ? "（" + p.reservation.advance + "）" : ""));
        }
      });
    }
    var closed = all.filter(function (p) { return p.closedDays && p.closedDays.length; });
    if (closed.length) tips.push("周一闭馆场馆较多（如博物馆），行程已尽量规避，出行前请再确认官方公告。");
    if (/chengdu|chongqing|changsha/.test(city.id)) tips.push("川渝湘菜偏辣，肠胃敏感者建议备肠胃药并选择微辣。");
    tips.push("最佳出行季节：" + (city.bestSeason || "春秋两季") + "。");
    tips.push("市内交通参考：" + areaHint(city, dayMeta[0].areaId || city.areas[0].id));
    if (!cityById(params.toCity)) tips.unshift("该城市暂无详细 POI 数据，以下为通用攻略框架，建议提前查阅当地景点与餐厅信息。");

    // 备选
    var usedAll = Object.assign({}, usedSight, usedNight, usedMeal, usedDrink);
    var alternates = scored.filter(function (x) { return !usedAll[x.p.id]; }).slice(0, 8).map(function (x) {
      return { name: x.p.name, category: x.p.category, basis: basisStr(x.p) };
    });

    return {
      id: "itin_" + Date.now(),
      createdAt: new Date().toISOString(),
      params: { fromCity: params.fromCity, toCity: params.toCity, startDate: startDate, days: days, pace: pace, preference: pref, source: "builtin" },
      city: { id: city.id, name: city.name },
      isFallback: !cityById(params.toCity),
      transport: transport,
      days: daysOut,
      tips: tips,
      alternates: alternates
    };
  }

  App.engine = { scorePoi: scorePoi, honorWeight: honorWeight, generate: generate, basisStr: basisStr };
})();
