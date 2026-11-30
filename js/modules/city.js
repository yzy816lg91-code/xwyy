/* 城市推荐模块：全国城市导航（省份分组 + 搜索）/ 筛选 / 排序 / 卡片（判断依据 + 预约提醒 + 感兴趣）
   / 住宿分档筛选 / 到达交通班次。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;
  var state = { cityId: null, province: "", category: "all", source: "all", sort: "score", pref: "balanced", favOnly: false, hotelTier: "all" };
  var CAT_LABEL = { sight: "景点", food: "美食", drink: "饮品" };
  var HOT = ["beijing", "shanghai", "chengdu", "chongqing", "xian", "hangzhou", "nanjing", "changsha", "guangzhou", "suzhou"];
  var PREFS = [
    { id: "balanced", label: "均衡" }, { id: "food", label: "美食" }, { id: "culture", label: "人文" },
    { id: "night", label: "夜景" }, { id: "cafe", label: "咖啡茶饮" }, { id: "niche", label: "小众探新" }, { id: "smart", label: "智能学习" }
  ];
  var PREF_LABEL = { balanced: "均衡", food: "美食", culture: "人文", night: "夜景", cafe: "咖啡茶饮", niche: "小众探新", smart: "智能学习" };
  var TIERS = [
    { id: "all", label: "全部" }, { id: "economy", label: "经济" }, { id: "comfort", label: "舒适" },
    { id: "upscale", label: "高档" }, { id: "luxury", label: "豪华" }
  ];
  var TIER_LABEL = { economy: "经济", comfort: "舒适", upscale: "高档", luxury: "豪华" };
  var TIER_ORDER = { economy: 0, comfort: 1, upscale: 2, luxury: 3 };

  function cities() { return window.DATA.cities; }
  function cityById(id) { return cities().find(function (c) { return c.id === id; }); }
  function effectivePref() { return state.pref === "smart" ? App.store.learnedPref() : state.pref; }
  function findCity(q) {
    q = String(q || "").trim().toLowerCase();
    if (!q) return null;
    return cities().find(function (c) {
      return c.name.toLowerCase().indexOf(q) >= 0 ||
        (c.aliases || []).some(function (a) { return a.toLowerCase().indexOf(q) >= 0 || q.indexOf(a.toLowerCase()) >= 0; });
    }) || null;
  }
  function areaName(city, areaId) {
    var a = (city.areas || []).find(function (x) { return x.id === areaId; });
    return a ? a.name : "";
  }
  function provinces() {
    var seen = {}, out = [];
    cities().forEach(function (c) { if (c.province && !seen[c.province]) { seen[c.province] = 1; out.push(c.province); } });
    return out.sort(function (a, b) { return a.localeCompare(b, "zh"); });
  }

  /* ---------- 省份导航 + 城市 chips ---------- */
  function fillProvinces() {
    var sel = document.getElementById("province-filter");
    sel.innerHTML = "";
    sel.appendChild(U.h("option", { value: "" }, "全国 · 热门城市"));
    provinces().forEach(function (p) {
      var n = cities().filter(function (c) { return c.province === p; }).length;
      sel.appendChild(U.h("option", { value: p }, p + "（" + n + "）"));
    });
    sel.value = state.province;
  }
  function renderChips() {
    var box = document.getElementById("city-chips");
    box.innerHTML = "";
    var list;
    if (state.province) list = cities().filter(function (c) { return c.province === state.province; });
    else list = HOT.map(cityById).filter(Boolean);
    list.forEach(function (c) {
      box.appendChild(U.h("button", {
        class: "chip" + (state.cityId === c.id ? " active" : ""),
        onclick: function () { selectCity(c.id); }
      }, c.name));
    });
  }

  /* ---------- 城市头图（无图时直接渐变兜底，避免 404） ---------- */
  function heroFallback(city) {
    return [U.h("div", { class: "hero-fallback" }, city.name), overlay(city)];
  }
  function renderHero(city) {
    var hero = document.getElementById("city-hero");
    hero.hidden = false;
    hero.innerHTML = "";
    var src = window.DATA.images[city.heroImageKey];
    if (!src) { heroFallback(city).forEach(function (n) { hero.appendChild(n); }); return; }
    var img = U.h("img", { src: src, alt: city.name, loading: "lazy" });
    var triedRemote = false;
    img.addEventListener("error", function () {
      var remote = (window.DATA.imagesRemote || {})[city.heroImageKey];
      if (!triedRemote && remote) { triedRemote = true; img.src = remote; return; }
      hero.innerHTML = "";
      heroFallback(city).forEach(function (n) { hero.appendChild(n); });
    });
    hero.appendChild(img);
    hero.appendChild(overlay(city));
  }
  function overlay(city) {
    return U.h("div", { class: "hero-overlay" }, [
      U.h("h2", {}, city.name + " · " + city.province),
      U.h("p", {}, city.tagline),
      U.h("p", { class: "muted", style: "color:#fff;opacity:.85" }, "最佳季节：" + city.bestSeason + " ｜ 枢纽：" + city.hub)
    ]);
  }

  /* ---------- POI 卡片 ---------- */
  function basisNode(poi) {
    var srcMap = (window.DATA.version && window.DATA.version.sourceMap) || {};
    var items = (poi.sources || []).map(function (s) {
      var sm = srcMap[s.list] || {};
      var hasLink = !!sm.url && sm.url.length;
      var chipAttrs = hasLink ?
        { class: "poi-source-chip" + (sm.ext ? " ext" : ""), href: sm.url, target: "_blank", rel: "noopener", title: sm.desc || s.honor } :
        { class: "poi-source-chip", title: s.honor };
      var chip = U.h(hasLink ? "a" : "span", chipAttrs, [s.list + " " + s.year]);
      return U.h("div", { class: "basis-item" }, [
        chip,
        U.h("span", {}, s.honor)
      ]);
    });
    return U.h("div", { class: "basis" }, [U.h("div", { class: "basis-title" }, "判断依据")].concat(items));
  }
  function reservationNode(poi) {
    if (poi.category !== "sight" || !poi.reservation) return null;
    var r = poi.reservation;
    var text = r.channel || "";
    if (r.advance) text += "（" + r.advance + "）";
    return U.h("div", { class: "poi-reservation" + (r.required ? " required" : "") }, [
      U.h("span", { class: "res-badge" }, r.required ? "需预约" : "建议预约"),
      U.h("span", { class: "res-channel" }, text)
    ]);
  }
  function favButton(poi) {
    var on = App.store.isFavorite(poi.id);
    return U.h("button", {
      class: "fav-btn" + (on ? " active" : ""),
      title: on ? "点击取消感兴趣" : "点击加入感兴趣",
      onclick: function (e) {
        e.stopPropagation();
        var now = App.store.toggleFavorite(poi.id);
        this.classList.toggle("active", now);
        this.textContent = now ? "♥ 已感兴趣" : "♡ 感兴趣";
        App.toast(now ? "已加入感兴趣：" + poi.name : "已取消感兴趣：" + poi.name);
        if (state.favOnly) renderResults();
      }
    }, on ? "♥ 已感兴趣" : "♡ 感兴趣");
  }
  function card(poi, city, showCity) {
    var closed = poi.closedDays && poi.closedDays.length
      ? "闭馆：" + poi.closedDays.map(function (d) { return ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][d]; }).join("、")
      : "";
    var areaLine = (showCity ? city.name + " · " : "") + areaName(city, poi.area) + " ｜ " + poi.address;
    return U.h("article", {
      class: "poi-card poi-clickable", role: "button", tabindex: "0",
      title: "点击记录偏好，智能推荐会更懂你",
      onclick: function () {
        App.store.trackPoi(poi);
        App.toast("已记录偏好：" + poi.name);
        if (state.pref === "smart") renderResults();
      }
    }, [
      U.h("div", { class: "poi-top" }, [
        U.h("span", { class: "poi-cat cat-" + poi.category }, CAT_LABEL[poi.category]),
        U.h("h3", { class: "poi-name" }, poi.name),
        poi.isNew ? U.h("span", { class: "poi-badge badge-new" }, "新开" + (poi.openYear ? "·" + poi.openYear : "")) : null,
        poi.isNiche ? U.h("span", { class: "poi-badge badge-niche" }, "小众") : null,
        U.h("span", { class: "poi-rating" }, "★ " + poi.rating.toFixed(1))
      ]),
      U.h("div", { class: "poi-area" }, areaLine),
      U.h("div", { class: "poi-signature" }, (poi.signature || []).map(function (s) { return U.h("span", { class: "sig-tag" }, s); })),
      U.h("p", { class: "poi-reason" }, poi.reason),
      reservationNode(poi),
      U.h("div", { class: "poi-meta" }, [
        U.h("span", {}, poi.price),
        U.h("span", {}, "营业 " + poi.openHours),
        closed ? U.h("span", {}, closed) : null
      ]),
      basisNode(poi),
      U.h("div", { class: "card-actions" }, [favButton(poi)])
    ]);
  }

  /* ---------- 偏好 chips ---------- */
  function renderPrefChips() {
    var box = document.getElementById("city-pref");
    box.innerHTML = "";
    PREFS.forEach(function (p) {
      box.appendChild(U.h("button", {
        class: "chip" + (state.pref === p.id ? " active" : ""),
        onclick: function () {
          state.pref = p.id;
          App.store.setPrefs({ cityPref: p.id });
          renderPrefChips();
          renderResults();
        }
      }, p.label));
    });
    var hint = document.getElementById("pref-hint");
    if (state.pref === "smart") {
      var learned = App.store.learnedPref();
      hint.textContent = learned === "balanced" ? "浏览或生成攻略后自动学习你的偏好" : "已学习：当前按「" + PREF_LABEL[learned] + "」推荐";
    } else {
      hint.textContent = "未选城市时按偏好跨城自动推荐";
    }
  }

  /* ---------- 跨城推荐 ---------- */
  function renderRecommend() {
    var box = document.getElementById("city-results");
    var pref = effectivePref();
    var scored = window.DATA.pois.map(function (p) { return { p: p, s: App.engine.scorePoi(p, pref) }; })
      .sort(function (a, b) { return b.s - a.s; });
    var perCity = {}, top = [];
    for (var i = 0; i < scored.length && top.length < 6; i++) {
      var p = scored[i].p;
      perCity[p.cityId] = perCity[p.cityId] || 0;
      if (perCity[p.cityId] >= 2) continue;
      perCity[p.cityId]++;
      top.push(p);
    }
    box.appendChild(U.h("div", { class: "recommend-head" }, [
      U.h("h3", {}, "为你推荐 · 偏好「" + PREF_LABEL[state.pref] + "」"),
      U.h("p", { class: "muted" }, state.pref === "smart"
        ? "基于你的浏览行为自动学习，跨城遴选。点击卡片可继续训练偏好。"
        : "跨城自动遴选高分推荐，点击卡片记录偏好；选择城市查看完整榜单、住宿与到达交通。")
    ]));
    top.forEach(function (p) { box.appendChild(card(p, cityById(p.cityId), true)); });
  }

  /* ---------- 城市结果 ---------- */
  function renderResults() {
    var box = document.getElementById("city-results");
    var empty = document.getElementById("city-empty");
    var filters = document.getElementById("city-filters");
    box.innerHTML = "";
    if (!state.cityId) {
      empty.hidden = true; filters.hidden = true;
      document.getElementById("city-hero").hidden = true;
      document.getElementById("hotel-section").hidden = true;
      document.getElementById("arrival-section").hidden = true;
      renderRecommend();
      return;
    }
    empty.hidden = true; filters.hidden = false;
    var city = cityById(state.cityId);
    var list = window.DATA.pois.filter(function (p) { return p.cityId === state.cityId; });
    if (state.category !== "all") list = list.filter(function (p) { return p.category === state.category; });
    if (state.source !== "all") list = list.filter(function (p) { return (p.sources || []).some(function (s) { return s.list === state.source; }); });
    if (state.favOnly) list = list.filter(function (p) { return App.store.isFavorite(p.id); });

    var pref = effectivePref();
    var score = function (p) { return App.engine.scorePoi(p, pref); };
    if (state.sort === "rating") list.sort(function (a, b) { return b.rating - a.rating; });
    else if (state.sort === "honor") list.sort(function (a, b) { return App.engine.honorWeight(b) - App.engine.honorWeight(a); });
    else if (state.sort === "newstar") list.sort(function (a, b) {
      var na = (a.isNew ? 2 : 0) + (a.isNiche ? 1 : 0), nb = (b.isNew ? 2 : 0) + (b.isNiche ? 1 : 0);
      return nb - na || score(b) - score(a);
    });
    else list.sort(function (a, b) { return score(b) - score(a); });

    document.getElementById("result-count").textContent = "共 " + list.length + " 条推荐";
    if (!list.length) {
      box.appendChild(U.h("div", { class: "empty-state" }, state.favOnly ? "该城市暂无「感兴趣」收藏，点击卡片右下角♡即可收藏。" : "该筛选条件下暂无推荐，试试切换分类或榜单。"));
    } else {
      list.forEach(function (p) { box.appendChild(card(p, city)); });
    }
    renderHotels(city);
    renderArrival(city);
  }

  /* ---------- 住宿分档 ---------- */
  function hotelCard(h) {
    return U.h("article", { class: "poi-card hotel-card" }, [
      U.h("div", { class: "poi-top" }, [
        U.h("span", { class: "hotel-tier tier-" + h.tier }, TIER_LABEL[h.tier] || h.tier),
        U.h("h3", { class: "poi-name" }, h.name)
      ]),
      U.h("div", { class: "poi-area" }, h.area || ""),
      U.h("div", { class: "hotel-price" }, h.price || ""),
      U.h("p", { class: "poi-reason" }, h.note || ""),
      U.h("div", { class: "poi-signature" }, (h.tags || []).map(function (t) { return U.h("span", { class: "sig-tag" }, t); })),
      U.h("div", { class: "card-actions" }, [
        U.h("a", { class: "btn-ghost btn-sm", href: "https://hotels.ctrip.com/", target: "_blank", rel: "noopener" }, "携程酒店查询 ↗")
      ])
    ]);
  }
  function renderHotels(city) {
    var section = document.getElementById("hotel-section");
    var hotels = (window.DATA.hotels || []).filter(function (h) { return h.cityId === city.id; });
    if (!hotels.length) { section.hidden = true; return; }
    section.hidden = false;
    var tbox = document.getElementById("hotel-tiers");
    tbox.innerHTML = "";
    TIERS.forEach(function (t) {
      var n = t.id === "all" ? hotels.length : hotels.filter(function (h) { return h.tier === t.id; }).length;
      if (t.id !== "all" && !n) return;
      tbox.appendChild(U.h("button", {
        class: "chip" + (state.hotelTier === t.id ? " active" : ""),
        onclick: function () { state.hotelTier = t.id; renderHotels(city); }
      }, t.label + (t.id === "all" ? "" : "·" + n)));
    });
    var list = state.hotelTier === "all" ? hotels : hotels.filter(function (h) { return h.tier === state.hotelTier; });
    list = list.slice().sort(function (a, b) { return (TIER_ORDER[a.tier] || 0) - (TIER_ORDER[b.tier] || 0); });
    var box = document.getElementById("hotel-results");
    box.innerHTML = "";
    if (!list.length) { box.appendChild(U.h("div", { class: "empty-state" }, "该档位暂无住宿参考。")); return; }
    list.forEach(function (h) { box.appendChild(hotelCard(h)); });
  }

  /* ---------- 到达交通班次 ---------- */
  function scheduleCard(s, destCity) {
    var fromCity = cityById(s.from);
    var fromName = fromCity ? fromCity.name : s.from;
    var air = U.isAirMode(s.mode, s.no);
    var links = U.bookingLinks(s.mode, s.no);
    return U.h("div", { class: "schedule-card" }, [
      U.h("div", { class: "sc-head" }, [
        U.h("span", { class: "sc-mode " + (air ? "mode-air" : "mode-rail") }, s.mode),
        s.no && s.no !== "—" ? U.h("span", { class: "sc-no" }, s.no) : null,
        U.h("span", { class: "sc-route" }, fromName + " → " + destCity.name)
      ]),
      U.h("div", { class: "sc-time" }, [
        U.h("span", { class: "sc-depart" }, s.depart || "—"),
        U.h("span", { class: "sc-arrow" }, "→"),
        U.h("span", { class: "sc-arrive" }, s.arrive || "—"),
        s.duration ? U.h("span", { class: "sc-duration" }, s.duration) : null
      ]),
      U.h("div", { class: "sc-meta" }, [
        s.station ? U.h("span", {}, s.station) : null,
        s.cost ? U.h("span", {}, s.cost) : null
      ]),
      U.h("div", { class: "sc-links" }, links.map(function (l) {
        return U.h("a", { class: "sc-link", href: l.url, target: "_blank", rel: "noopener" }, l.text + " ↗");
      }))
    ]);
  }
  function renderArrival(city) {
    var section = document.getElementById("arrival-section");
    document.getElementById("arrival-hub").textContent = "枢纽：" + city.hub;
    var sc = (window.DATA.schedules || []).filter(function (s) { return s.cityId === city.id; });
    if (!sc.length) { section.hidden = true; return; }
    section.hidden = false;
    var box = document.getElementById("arrival-results");
    box.innerHTML = "";
    sc.forEach(function (s) { box.appendChild(scheduleCard(s, city)); });
  }

  /* ---------- 选择城市 ---------- */
  function selectCity(id) {
    var city = cityById(id);
    if (!city) return;
    state.cityId = id;
    state.province = city.province || "";
    document.getElementById("province-filter").value = state.province;
    document.getElementById("city-search").value = city.name;
    renderChips();
    renderHero(city);
    renderResults();
  }

  function refresh() {
    var selected = cityById(state.cityId);
    if (state.cityId && !selected) {
      state.cityId = null; state.province = "";
      document.getElementById("city-search").value = "";
    }
    fillProvinces();
    renderChips();
    renderPrefChips();
    if (selected) renderHero(selected);
    renderResults();
  }

  App.city = {
    init: function () {
      state.pref = App.store.getPrefs().cityPref || "balanced";
      fillProvinces();
      renderChips();
      renderPrefChips();
      var search = document.getElementById("city-search");
      search.addEventListener("input", U.debounce(function () {
        var c = findCity(search.value);
        if (c) selectCity(c.id);
        else if (!search.value.trim()) {
          state.cityId = null; state.province = "";
          document.getElementById("province-filter").value = "";
          renderChips(); renderResults();
          document.getElementById("city-hero").hidden = true;
        }
      }, 200));
      search.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { var c = findCity(search.value); if (c) selectCity(c.id); else App.toast("未找到该城市，请尝试其他名称或别名"); }
      });
      document.getElementById("province-filter").addEventListener("change", function () {
        state.province = this.value; renderChips();
      });
      document.getElementById("filter-category").addEventListener("change", function () { state.category = this.value; renderResults(); });
      document.getElementById("filter-source").addEventListener("change", function () { state.source = this.value; renderResults(); });
      document.getElementById("filter-sort").addEventListener("change", function () { state.sort = this.value; renderResults(); });
      document.getElementById("filter-fav").addEventListener("change", function () { state.favOnly = this.checked; renderResults(); });
      renderResults();
    },
    selectCity: selectCity,
    refresh: refresh
  };
})();