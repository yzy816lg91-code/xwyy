/* 云游系列：聚合国内数字展厅与海外官方在线馆藏，支持检索、筛选与收藏。
   排序：发布时间 / 动态热度 / 本机推荐。
   动态热度 = (基础热度 + Σ点击权重×时间衰减) × 新展加成 ÷ (1 + 上线年数)。
   本机推荐只读取本机点击日志，按国家 / 类型 / 标签做有上限的小幅加权，不上传任何行为数据。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;
  var TYPE_LABEL = { museum: "博物馆", private: "私立美术馆" };
  var ACCESS_LABEL = { online: "线上云游", onsite: "线下参观", hybrid: "线上+线下" };
  var SCORE_TIP = "动态热度 = (基础热度 + 近期点击权重) × 新展加成 ÷ (1 + 上线年数)。每次点击计 800 权重并按 30 天常数衰减；上线不足 90 天加成 15%。";

  function favKey(id) { return "expo:" + id; }

  function daysSinceLaunch(expo, now) {
    if (!expo.launchDate) return null;
    var t = new Date(expo.launchDate + "-01T00:00:00").getTime();
    if (isNaN(t)) return null;
    return Math.max(0, (now - t) / 86400000);
  }
  function dynamicScore(expo, log, now) {
    var boost = 0;
    for (var i = 0; i < log.length; i++) {
      if (log[i].id === expo.id) boost += 800 * Math.exp(-((now - log[i].t) / 86400000) / 30);
    }
    var age = daysSinceLaunch(expo, now);
    var ageYears = age == null ? 3 : age / 365;
    var fresh = age != null && age < 90 ? 1.15 : 1;
    return (expo.seedPopularity + boost) * fresh / (1 + ageYears);
  }

  /* 本机偏好画像：按 45 天衰减累计点击过的国家 / 类型 / 标签。 */
  function localAffinity(log, byId) {
    var acc = { country: {}, type: {}, tag: {} }, total = 0, now = Date.now();
    log.forEach(function (x) {
      var e = byId[x.id];
      if (!e) return;
      var w = Math.exp(-((now - x.t) / 86400000) / 45);
      total += w;
      if (e.country) acc.country[e.country] = (acc.country[e.country] || 0) + w;
      acc.type[e.type] = (acc.type[e.type] || 0) + w;
      (e.tags || []).forEach(function (t) { acc.tag[t] = (acc.tag[t] || 0) + w; });
    });
    return { acc: acc, total: total };
  }
  function recommend(expo, aff) {
    if (!aff || aff.total < 0.6) return null;
    var c = aff.acc.country[expo.country] || 0;
    var t = aff.acc.type[expo.type] || 0;
    var tagHit = null, tv = 0;
    (expo.tags || []).forEach(function (x) {
      var v = aff.acc.tag[x] || 0;
      if (v > tv) { tv = v; tagHit = x; }
    });
    var score = c * 2 + t + tv * 1.5;
    if (score <= 0) return null;
    var reason;
    if (tagHit && tv >= Math.max(c, t)) reason = "你常看「" + tagHit + "」类展览";
    else if (c >= t && expo.country) reason = "你常浏览" + expo.country + "馆藏";
    else reason = "你常看" + (TYPE_LABEL[expo.type] || "此类") + "展览";
    return { score: score, reason: reason };
  }

  /* 云游导航弹窗：云游网页在新标签页打开后，本页面保留此弹窗，
     提供明确的"返回云游系列"入口与"重新打开"链接，解决从外部云游网页返回本应用的问题。 */
  var navOverlay = null;
  function closeCloudNav() { if (navOverlay) navOverlay.hidden = true; }
  function showCloudNav(expo) {
    if (!navOverlay) {
      navOverlay = U.h("div", { class: "modal-overlay", id: "cloud-nav-modal", hidden: true });
      navOverlay.addEventListener("click", function (e) { if (e.target === navOverlay) closeCloudNav(); });
      document.body.appendChild(navOverlay);
    }
    var src = window.DATA.images[expo.coverKey] || window.DATA.images.default_cover;
    var remote = (window.DATA.imagesRemote || {})[expo.coverKey];
    var coverImg = U.h("img", { class: "cloud-nav-cover", src: src, alt: expo.title });
    var triedRemote = false;
    coverImg.addEventListener("error", function () {
      if (!triedRemote && remote) { triedRemote = true; coverImg.src = remote; return; }
      coverImg.parentNode.replaceChild(U.h("div", { class: "cloud-nav-cover cloud-nav-cover-fallback" }, expo.museum), coverImg);
    });
    var modal = U.h("div", { class: "modal", role: "dialog", "aria-modal": "true", "aria-label": "云游导航" }, [
      U.h("div", { class: "modal-head" }, [
        U.h("h3", null, expo.access === "onsite" ? "展览导航" : "云游导航"),
        U.h("button", { class: "icon-btn", onclick: closeCloudNav, "aria-label": "关闭" }, "✕")
      ]),
      U.h("div", { class: "modal-body" }, [
        coverImg,
        U.h("h3", { class: "cloud-nav-title" }, expo.title),
        U.h("div", { class: "cloud-museum" }, [expo.museum + " · " + expo.platform, expo.country ? " · " + expo.country : ""]),
        U.h("p", { class: "cloud-nav-note" }, expo.access === "onsite"
          ? "官方展览页已在新标签页打开，本页面已为你保留。返回后可继续浏览其他展览。"
          : "云游网页已在新标签页打开，本页面已为你保留。游览结束后切换回本标签页，点击下方「返回云游系列」即可继续浏览其他云展。")
      ]),
      U.h("div", { class: "modal-foot" }, [
        U.h("a", { class: "btn-ghost", href: expo.url, target: "_blank", rel: "noopener noreferrer" }, "重新打开 ↗"),
        U.h("button", { class: "btn-primary", onclick: closeCloudNav }, "← 返回云游系列")
      ])
    ]);
    navOverlay.innerHTML = "";
    navOverlay.appendChild(modal);
    navOverlay.hidden = false;
  }

  function renderCard(expo, score, aff, smartOn) {
    var clicks = App.store.getExpoClicks();
    var local = clicks[expo.id] || 0;
    var key = favKey(expo.id);
    var favOn = App.store.isFavorite(key);

    var cover = U.h("div", { class: "cloud-cover" });
    var src = window.DATA.images[expo.coverKey] || window.DATA.images.default_cover;
    var img = U.h("img", { src: src, alt: expo.title, loading: "lazy" });
    var triedRemote = false;
    img.addEventListener("error", function () {
      var remote = (window.DATA.imagesRemote || {})[expo.coverKey];
      if (!triedRemote && remote) { triedRemote = true; img.src = remote; return; }
      cover.replaceChild(U.h("div", { class: "cover-fallback" }, expo.museum), img);
    });
    cover.appendChild(img);

    var regionBadge = U.h("span", { class: "cloud-flag" }, expo.region === "overseas"
      ? (expo.country || "海外") : "国内");
    cover.appendChild(regionBadge);

    var popEl = U.h("span", { class: "cloud-pop", title: SCORE_TIP }, "热度 " + U.fmtPop(Math.round(score)));
    var localEl = U.h("span", { class: "cloud-local" }, local ? "本机已游览 " + local + " 次" : "");
    var rec = smartOn ? recommend(expo, aff) : null;

    var meta = [];
    if (expo.endDate) meta.push("展期 " + (expo.launchDate || "?") + " ~ " + expo.endDate);
    else if (expo.launchDate) meta.push("上线 " + expo.launchDate);
    else meta.push("持续在线");
    if (expo.region === "overseas" && expo.city) meta.push(expo.city);
    if ((expo.languages || []).length) meta.push(expo.languages.join(" / ").toUpperCase());
    meta.push(ACCESS_LABEL[expo.access] || "线上云游");

    var btn = U.h("a", {
      class: "btn-cloud",
      href: expo.url,
      target: "_blank",
      rel: "noopener noreferrer",
      onclick: function () {
        var n = App.store.addExpoClick(expo.id);
        var s = dynamicScore(expo, App.store.getExpoLog(), Date.now());
        popEl.textContent = "热度 " + U.fmtPop(Math.round(s));
        localEl.textContent = "本机已游览 " + n + " 次";
        showCloudNav(expo);
      }
    }, expo.access === "onsite" ? "查看官方展览 ↗" : "开始云游 →");

    var favBtn = U.h("button", {
      class: "fav-btn" + (favOn ? " active" : ""),
      title: favOn ? "取消收藏" : "收藏这个展览",
      onclick: function (e) {
        e.preventDefault(); e.stopPropagation();
        var on = App.store.toggleFavorite(key);
        this.classList.toggle("active", on);
        this.textContent = on ? "♥ 已收藏" : "♡ 收藏";
        App.toast(on ? "已收藏：" + expo.title : "已取消收藏：" + expo.title);
        if (App.store.getPrefs().cloudFavOnly) render();
      }
    }, favOn ? "♥ 已收藏" : "♡ 收藏");

    var body = [
      U.h("h3", { class: "cloud-title" }, expo.title),
      U.h("div", { class: "cloud-museum" }, [
        expo.museum + " · " + expo.platform,
        U.h("span", { class: "type-badge" }, TYPE_LABEL[expo.type] || "博物馆")
      ]),
      U.h("p", { class: "cloud-desc" }, expo.description),
      U.h("div", { class: "cloud-meta" }, meta.map(function (t) { return U.h("span", {}, t); })),
      U.h("div", { class: "cloud-meta" }, [popEl, localEl])
    ];
    if (rec) body.push(U.h("div", { class: "cloud-rec" }, "✦ " + rec.reason));
    body.push(U.h("div", { class: "cloud-source" }, [
      U.h("a", { href: expo.sourceUrl || expo.url, target: "_blank", rel: "noopener noreferrer" }, "官方来源：" + (expo.sourceName || expo.platform)),
      expo.verifiedAt ? U.h("span", { class: "cloud-verified" }, "核验 " + expo.verifiedAt) : null
    ]));
    body.push(U.h("div", { class: "card-actions" }, [btn, favBtn]));

    return U.h("article", { class: "card cloud-card" }, [cover, U.h("div", { class: "cloud-body" }, body)]);
  }

  function chip(label, active, onClick) {
    return U.h("button", { class: "chip" + (active ? " active" : ""), onclick: onClick }, label);
  }

  function render() {
    var prefs = App.store.getPrefs();
    var mode = prefs.cloudSort || "pop";
    var type = prefs.cloudType || "all";
    var region = prefs.cloudRegion || "all";
    var country = prefs.cloudCountry || "all";
    var access = prefs.cloudAccess || "all";
    var q = (prefs.cloudQuery || "").trim().toLowerCase();
    var favOnly = !!prefs.cloudFavOnly;
    var smartOn = prefs.cloudSmart !== false;

    document.querySelectorAll("#cloud-sort .seg-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.sort === mode);
    });
    var sortBox = document.getElementById("cloud-sort");
    if (sortBox && !sortBox.querySelector('[data-sort="smart"]')) {
      sortBox.appendChild(U.h("button", { type: "button", class: "seg-btn", "data-sort": "smart" }, "为你推荐"));
      sortBox.lastChild.addEventListener("click", function () {
        App.store.setPrefs({ cloudSort: "smart" }); render();
      });
    }

    var all = window.DATA.exhibitions || [];

    // 类型 chips
    var chipBox = document.getElementById("cloud-type");
    chipBox.innerHTML = "";
    [["all", "全部类型"], ["museum", "博物馆"], ["private", "私立美术馆"]].forEach(function (t) {
      var n = t[0] === "all" ? all.length : all.filter(function (e) { return (e.type || "museum") === t[0]; }).length;
      chipBox.appendChild(chip(t[1] + " " + n, type === t[0], function () {
        App.store.setPrefs({ cloudType: t[0] }); render();
      }));
    });

    // 国内外
    var regionBox = document.getElementById("cloud-region");
    var domN = all.filter(function (e) { return e.region !== "overseas"; }).length;
    var ovN = all.length - domN;
    regionBox.innerHTML = "";
    [["all", "全部地区 " + all.length], ["domestic", "国内 " + domN], ["overseas", "海外 " + ovN]].forEach(function (t) {
      regionBox.appendChild(chip(t[1], region === t[0], function () {
        App.store.setPrefs({ cloudRegion: t[0], cloudCountry: "all" }); render();
      }));
    });

    // 访问方式
    var accBox = document.getElementById("cloud-access");
    accBox.innerHTML = "";
    [["all", "全部方式"], ["online", "线上"], ["onsite", "线下"], ["hybrid", "混合"]].forEach(function (t) {
      var n = t[0] === "all" ? all.length : all.filter(function (e) { return (e.access || "online") === t[0]; }).length;
      accBox.appendChild(chip(t[1] + (t[0] === "all" ? "" : " " + n), access === t[0], function () {
        App.store.setPrefs({ cloudAccess: t[0] }); render();
      }));
    });

    // 国家下拉（仅海外有值）
    var cSel = document.getElementById("cloud-country");
    var countries = {};
    all.forEach(function (e) { if (e.region === "overseas" && e.country) countries[e.country] = (countries[e.country] || 0) + 1; });
    cSel.innerHTML = "";
    cSel.appendChild(U.h("option", { value: "all" }, "全部国家 / 地区"));
    Object.keys(countries).sort(function (a, b) { return a.localeCompare(b, "zh"); }).forEach(function (c) {
      cSel.appendChild(U.h("option", { value: c }, c + "（" + countries[c] + "）"));
    });
    cSel.value = countries[country] ? country : "all";

    // 搜索与收藏开关
    var sInput = document.getElementById("cloud-search");
    if (document.activeElement !== sInput) sInput.value = prefs.cloudQuery || "";
    var favChk = document.getElementById("cloud-fav");
    favChk.checked = favOnly;
    var smartChk = document.getElementById("cloud-smart");
    smartChk.checked = smartOn;

    var now = Date.now();
    var log = App.store.getExpoLog();
    var byId = {};
    all.forEach(function (e) { byId[e.id] = e; });
    var aff = localAffinity(log, byId);

    var list = all.filter(function (e) {
      if (type !== "all" && (e.type || "museum") !== type) return false;
      var isOv = e.region === "overseas";
      if (region === "domestic" && isOv) return false;
      if (region === "overseas" && !isOv) return false;
      if (country !== "all" && e.country !== country) return false;
      if (access !== "all" && (e.access || "online") !== access) return false;
      if (favOnly && !App.store.isFavorite(favKey(e.id))) return false;
      if (q) {
        var hay = [e.title, e.museum, e.platform, e.country, e.city, e.description]
          .concat(e.tags || []).join(" ").toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });

    if (mode === "date") {
      list.sort(function (a, b) {
        if (!a.launchDate && !b.launchDate) return 0;
        if (!a.launchDate) return 1;
        if (!b.launchDate) return -1;
        return a.launchDate < b.launchDate ? 1 : a.launchDate > b.launchDate ? -1 : 0;
      });
    } else if (mode === "smart" && smartOn) {
      list.sort(function (a, b) {
        var ra = recommend(a, aff), rb = recommend(b, aff);
        var sa = (ra ? ra.score : 0) * 1000 + dynamicScore(a, log, now) / 1000;
        var sb = (rb ? rb.score : 0) * 1000 + dynamicScore(b, log, now) / 1000;
        return sb - sa;
      });
    } else {
      list.sort(function (a, b) { return dynamicScore(b, log, now) - dynamicScore(a, log, now); });
    }

    var summary = document.getElementById("cloud-summary");
    var v = window.DATA.version || {};
    summary.textContent = "共 " + list.length + " 个展览" +
      (list.length !== all.length ? "（已筛选，总计 " + all.length + "）" : "") +
      (v.updatedAt ? " · 数据更新于 " + v.updatedAt : "") +
      (smartOn && aff.total >= 0.6 ? " · 已启用本机推荐" : "");

    var grid = document.getElementById("cloud-grid");
    grid.innerHTML = "";
    if (!list.length) {
      grid.appendChild(U.h("div", { class: "empty-state" },
        favOnly ? "还没有收藏的展览，点击卡片右下角 ♡ 即可收藏。" : "没有符合条件的展览，试试清空筛选或换个关键词。"));
      return;
    }
    list.forEach(function (expo) { grid.appendChild(renderCard(expo, dynamicScore(expo, log, now), aff, smartOn)); });
  }

  function init() {
    document.querySelectorAll("#cloud-sort .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        App.store.setPrefs({ cloudSort: b.dataset.sort });
        render();
      });
    });
    var search = document.getElementById("cloud-search");
    if (search) {
      search.addEventListener("input", U.debounce(function () {
        App.store.setPrefs({ cloudQuery: search.value });
        render();
      }, 200));
    }
    document.getElementById("cloud-fav").addEventListener("change", function () {
      App.store.setPrefs({ cloudFavOnly: this.checked }); render();
    });
    document.getElementById("cloud-smart").addEventListener("change", function () {
      App.store.setPrefs({ cloudSmart: this.checked }); render();
    });
    document.getElementById("cloud-country").addEventListener("change", function () {
      App.store.setPrefs({ cloudCountry: this.value }); render();
    });
    render();
  }

  /* 全站搜索跳转：按标题精准定位某个展览 */
  function focus(id) {
    var e = (window.DATA.exhibitions || []).filter(function (x) { return x.id === id; })[0];
    if (!e) return;
    App.store.setPrefs({
      cloudRegion: "all", cloudCountry: "all", cloudType: "all", cloudAccess: "all",
      cloudFavOnly: false, cloudQuery: e.title
    });
    if (location.hash !== "#cloud") location.hash = "#cloud";
    render();
  }

  App.cloud = { init: init, render: render, dynamicScore: dynamicScore, focus: focus };
})();
