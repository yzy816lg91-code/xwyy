/* 攻略生成模块：表单 → 引擎/大模型 → 渲染时间轴 → 导出（MD/打印/ICS）→ 历史。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;
  var TYPE_LABEL = { transport: "交通", breakfast: "早餐", sight: "游览", lunch: "午餐", tea: "下午茶", dinner: "晚餐", night: "夜游" };
  var TYPE_COLOR = { transport: "#9a8f80", breakfast: "#d9a441", sight: "#1a8a7a", lunch: "#e8632b", tea: "#d9a441", dinner: "#e8632b", night: "#7a5ea8" };
  var PACE_LABEL = { standard: "标准", relaxed: "悠闲" };
  var PREF_LABEL = { balanced: "均衡", food: "美食优先", culture: "人文优先", night: "夜景优先", cafe: "咖啡茶饮", niche: "小众探新" };
  var current = null;

  /* 生成攻略后，把行程中选用的 POI 计入行为学习。 */
  function learnFromItin(itin) {
    var map = {};
    window.DATA.pois.forEach(function (p) { map[p.id] = p; });
    var seen = {};
    itin.days.forEach(function (d) {
      d.items.forEach(function (it) {
        if (it.poiId && map[it.poiId] && !seen[it.poiId]) { seen[it.poiId] = true; App.store.trackPoi(map[it.poiId]); }
      });
    });
  }

  function $(id) { return document.getElementById(id); }
  function cityName(id) { var c = window.DATA.cities.find(function (x) { return x.id === id; }); return c ? c.name : id; }

  function fillCities(chosenFrom, chosenTo) {
    var dl = $("city-suggest");
    if (!dl) return;
    dl.innerHTML = "";
    window.DATA.cities.forEach(function (c) {
      var o = U.h("option", { value: c.id, label: c.name + " · " + c.province });
      dl.appendChild(o);
    });
    /* 出发城市：优先按 id 找，其次按中文名找 */
    var fromInput = $("from-city");
    var toInput = $("to-city");
    if (fromInput && chosenFrom) fromInput.value = resolveCity(chosenFrom);
    if (toInput && chosenTo) toInput.value = resolveCity(chosenTo);
  }

  /* 兼容旧 id、中文名、自由文本：如果在已知列表里匹配到，返回 id；否则原样返回用户输入 */
  function resolveCity(raw) {
    if (!raw) return raw || "";
    if (window.DATA.cities.find(function (c) { return c.id === raw; })) return raw;
    var hit = window.DATA.cities.find(function (c) { return c.name === raw || c.name + " · " + c.province === raw; });
    return hit ? hit.id : raw;
  }

  /* 读表单值：尽量解析成城市 id，实在解析不到保留用户输入（引擎层会处理） */
  function readCity(input) {
    var v = (input.value || "").trim();
    if (!v) return v;
    var hit = window.DATA.cities.find(function (c) { return c.id === v || c.name === v; });
    return hit ? hit.id : v;
  }

  function readParams() {
    return {
      fromCity: readCity($("from-city")),
      toCity: readCity($("to-city")),
      startDate: $("start-date").value || U.todayStr(),
      days: U.clamp(parseInt($("days").value, 10) || 3, 1, 7),
      pace: $("pace").value,
      preference: $("preference").value
    };
  }
  function fillForm(p) {
    $("from-city").value = p.fromCity;
    $("to-city").value = p.toCity;
    $("start-date").value = p.startDate;
    $("days").value = p.days;
    $("pace").value = p.pace;
    $("preference").value = p.preference;
  }

  /* ---------- 分享链接：把生成条件编码进 #planner?...，打开后自动还原 ---------- */
  function hashParams() {
    var h = location.hash || "";
    var i = h.indexOf("?");
    if (i < 0) return null;
    var out = {};
    h.slice(i + 1).split("&").forEach(function (kv) {
      if (!kv) return;
      var p = kv.split("=");
      try { out[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ""); } catch (e) { /* 忽略坏参数 */ }
    });
    return out;
  }
  function shareUrl(p) {
    var q = [
      "from=" + encodeURIComponent(p.fromCity),
      "to=" + encodeURIComponent(p.toCity),
      "date=" + encodeURIComponent(p.startDate),
      "days=" + encodeURIComponent(p.days),
      "pace=" + encodeURIComponent(p.pace),
      "pref=" + encodeURIComponent(p.preference)
    ].join("&");
    return location.origin + location.pathname + "#planner?" + q;
  }
  function copyShare() {
    var p = current && current.params ? current.params : readParams();
    var url = shareUrl(p);
    function done(ok) {
      App.toast(ok ? "攻略链接已复制，发给朋友即可还原条件" : "复制失败，请手动复制地址栏链接");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, function () { legacyCopy(url, done); });
    } else {
      legacyCopy(url, done);
    }
  }
  function legacyCopy(text, done) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      done(ok);
    } catch (e) { done(false); }
  }

  function setStatus(html) {
    var el = $("planner-status");
    if (!html) { el.hidden = true; el.innerHTML = ""; return; }
    el.innerHTML = html;
    el.hidden = false;
  }

  /* ---------- 渲染 ---------- */
  function transportOption(o) {
    var air = U.isAirMode(o.mode, o.no);
    var links = U.bookingLinks(o.mode, o.no);
    var children = [U.h("div", { class: "sc-head" }, [
      U.h("span", { class: "sc-mode " + (air ? "mode-air" : "mode-rail") }, o.mode),
      o.no && o.no !== "—" ? U.h("span", { class: "sc-no" }, o.no) : null,
      o.station ? U.h("span", { class: "sc-route" }, o.station) : null
    ])];
    if (o.depart || o.arrive) {
      children.push(U.h("div", { class: "sc-time" }, [
        U.h("span", { class: "sc-depart" }, o.depart || "—"),
        U.h("span", { class: "sc-arrow" }, "→"),
        U.h("span", { class: "sc-arrive" }, o.arrive || "—"),
        o.duration ? U.h("span", { class: "sc-duration" }, o.duration) : null
      ]));
    }
    var meta = [];
    if (!o.depart && o.duration) meta.push(o.duration);
    if (o.cost) meta.push(o.cost);
    if (o.note) meta.push(o.note);
    if (meta.length) children.push(U.h("div", { class: "sc-meta" }, meta.map(function (t) { return U.h("span", {}, t); })));
    children.push(U.h("div", { class: "sc-links" }, links.map(function (l) {
      return U.h("a", { class: "sc-link", href: l.url, target: "_blank", rel: "noopener" }, l.text + " ↗");
    })));
    return U.h("div", { class: "schedule-card" }, children);
  }
  function renderItem(it) {
    var badge = U.h("span", { class: "tl-type", style: "background:" + (TYPE_COLOR[it.type] || "#9a8f80") }, TYPE_LABEL[it.type] || it.type);
    var title = U.h("div", { class: "tl-title" }, [it.title, badge]);
    var body = [title];
    if (it.location) body.push(U.h("div", { class: "tl-loc" }, it.location));
    if (it.note) body.push(U.h("div", { class: "tl-note" }, it.note));
    if (it.basis) body.push(U.h("div", { class: "tl-basis" }, "依据：" + it.basis));
    return U.h("li", { class: "tl-item" }, [
      U.h("div", { class: "tl-time" }, it.timeStart + "-" + (it.timeEnd || "")),
      U.h("div", { class: "tl-body" }, body)
    ]);
  }

  function render(itin) {
    current = itin;
    var p = itin.params;
    var box = $("itinerary-result");
    box.innerHTML = "";

    var head = U.h("div", { class: "itin-head" }, [
      U.h("h2", null, itin.city.name + " " + p.days + " 日攻略" + (itin.isFallback ? "（通用框架）" : "")),
      U.h("p", { class: "muted" }, cityName(p.fromCity) + " → " + itin.city.name + " ｜ " + p.startDate + " 起 " + p.days + " 天 ｜ " +
        (PACE_LABEL[p.pace] || p.pace) + "节奏 ｜ " + (PREF_LABEL[p.preference] || p.preference)),
      itin.isFallback
        ? U.h("span", { class: "source-badge source-fallback" }, "自由城市 · 通用攻略")
        : U.h("span", { class: "source-badge " + (p.source === "llm" ? "source-llm" : "source-builtin") }, p.source === "llm" ? "大模型增强" : "内置行程引擎"),
      U.h("div", { class: "itin-actions" }, [
        U.h("button", { class: "btn-ghost", onclick: copyShare }, "复制攻略链接"),
        U.h("button", { class: "btn-primary", onclick: function () { App.exporter.downloadMarkdown(itin); App.toast("Markdown 已导出"); } }, "导出 Markdown"),
        U.h("button", { class: "btn-ghost", onclick: function () { App.exporter.print(); } }, "打印 / PDF"),
        U.h("button", { class: "btn-ghost", onclick: function () { App.ics.download(itin); App.toast("日历文件已导出，可导入系统日历"); } }, "导入日历（.ics）")
      ])
    ]);

    if (itin.isFallback) {
      head.appendChild(U.h("div", { class: "fallback-notice" },
        "「" + itin.city.name + "」暂无详细 POI 数据，已生成通用攻略框架。建议尝试已有数据的城市（如北京、成都、上海、广州等），可获得景点、餐厅、交通的完整推荐。"));
    }

    var transport;
    if (itin.transport.sameCity) {
      transport = U.h("div", { class: "itin-transport" }, [U.h("span", null, "同城出行，无需城际交通。")]);
    } else {
      transport = U.h("div", { class: "itin-transport" }, [
        U.h("strong", null, "城际交通：" + itin.transport.from + " → " + itin.transport.to),
        U.h("div", { class: "schedule-list" }, itin.transport.options.map(transportOption)),
        U.h("p", { class: "muted schedule-note" }, "参考班次，具体车次 / 航班与时刻以 12306 / 航司实时查询为准。")
      ]);
    }

    var dayBlocks = itin.days.map(function (day, i) {
      return U.h("div", { class: "day-block" }, [
        U.h("div", { class: "day-title" }, [
          U.h("span", { class: "day-num" }, "第 " + (i + 1) + " 天"),
          U.h("span", { class: "day-date" }, day.date + " " + day.weekday + " · " + day.areaName),
          U.h("span", { class: "day-theme" }, day.theme)
        ]),
        U.h("ul", { class: "timeline" }, day.items.map(renderItem))
      ]);
    });

    var tips = U.h("div", { class: "itin-tips" }, [
      U.h("h3", null, "出行贴士"),
      U.h("ul", null, itin.tips.map(function (t) { return U.h("li", null, t); }))
    ]);

    var alt = null;
    if (itin.alternates && itin.alternates.length) {
      var CAT = { sight: "景点", food: "美食", drink: "饮品" };
      alt = U.h("div", { class: "itin-alt" }, [
        U.h("h3", null, "备选推荐"),
        U.h("div", { class: "alt-list" }, itin.alternates.map(function (a) {
          return U.h("span", { class: "alt-chip", title: a.basis }, a.name + " · " + (CAT[a.category] || a.category));
        }))
      ]);
    }

    box.appendChild(U.h("div", { class: "itinerary" }, [head, transport].concat(dayBlocks, [tips], alt ? [alt] : [])));
  }

  /* ---------- 历史 ---------- */
  function renderHistory() {
    var list = App.store.getHistory();
    var panel = $("planner-history");
    var box = $("history-list");
    box.innerHTML = "";
    panel.hidden = !list.length;
    list.forEach(function (itin) {
      var p = itin.params;
      var item = U.h("div", {
        class: "history-item", role: "button", tabindex: "0",
        onclick: function () { fillForm(p); render(itin); $("itinerary-result").scrollIntoView({ behavior: "smooth" }); }
      }, [
        U.h("div", null, [
          U.h("div", { class: "hi-main" }, cityName(p.fromCity) + " → " + itin.city.name + " · " + p.days + " 天"),
          U.h("div", { class: "hi-sub" }, p.startDate + " 出发 ｜ " + (p.source === "llm" ? "大模型" : "内置引擎") + " ｜ " + new Date(itin.createdAt).toLocaleString("zh-CN"))
        ]),
        U.h("span", { class: "hi-go" }, "查看 →")
      ]);
      box.appendChild(item);
    });
  }

  /* ---------- 生成 ---------- */
  function onSubmit(e) {
    e.preventDefault();
    var params = readParams();
    if (!params.startDate) { App.toast("请选择出发日期"); return; }
    var btn = $("generate-btn");
    btn.disabled = true;
    var llmOn = App.store.getLLM().enabled;
    setStatus('<span class="spinner"></span> ' + (llmOn ? "大模型生成中，最长约 60 秒，失败将自动回退内置引擎…" : "内置引擎生成中…"));
    Promise.resolve().then(function () {
      return App.llm.generate(params);
    }).then(function (itin) {
      render(itin);
      learnFromItin(itin);
      App.store.addHistory(itin);
      renderHistory();
      $("itinerary-result").scrollIntoView({ behavior: "smooth" });
    }).catch(function () {
      var itin;
      try { itin = App.engine.generate(params); }
      catch (e) { App.toast("生成失败，请检查出发/到达城市与日期后重试"); return; }
      render(itin);
      if (!itin.isFallback) { learnFromItin(itin); }
      App.store.addHistory(itin);
      renderHistory();
      if (itin.isFallback) {
        App.toast("「" + itin.city.name + "」暂无 POI 数据，已生成通用攻略框架", 4000);
      } else {
        App.toast("生成异常，已使用内置引擎");
      }
    }).finally(function () {
      btn.disabled = false;
      setStatus("");
    });
  }

  function refresh() {
    fillCities($("from-city") ? $("from-city").value || "beijing" : "beijing", $("to-city") ? $("to-city").value || "chengdu" : "chengdu");
    renderHistory();
  }

  function init() {
    fillCities("beijing", "chengdu");
    var dateInput = $("start-date");
    dateInput.value = U.addDays(U.todayStr(), 7);
    dateInput.min = U.todayStr();
    $("planner-form").addEventListener("submit", onSubmit);
    renderHistory();
    /* 分享链接：还原条件并用内置引擎生成，避免自动触发可能计费的大模型 */
    var hp = hashParams();
    if (hp && hp.to) {
      fillForm({
        fromCity: hp.from || "beijing",
        toCity: hp.to,
        startDate: hp.date || U.addDays(U.todayStr(), 7),
        days: U.clamp(parseInt(hp.days, 10) || 3, 1, 7),
        pace: hp.pace || "standard",
        preference: hp.pref || "balanced"
      });
      try {
        render(App.engine.generate(readParams()));
        App.toast("已按分享链接还原攻略条件");
      } catch (e) { /* 条件异常时保持表单，不打断页面 */ }
    }
  }

  App.planner = { init: init, render: render, refresh: refresh };
})();