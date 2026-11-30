/* 云游系列：聚合博物馆与私立美术馆云端展览。
   排序：发布时间 / 动态热度。动态热度 = (基础热度 + Σ点击权重×时间衰减) × 新展加成 ÷ (1 + 上线年数)。
   点击权重每次 800，按 30 天衰减常数指数衰减；上线不足 90 天的新展加成 15%。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;
  var TYPE_LABEL = { museum: "博物馆", private: "私立美术馆" };
  var SCORE_TIP = "动态热度 = (基础热度 + 近期点击权重) × 新展加成 ÷ (1 + 上线年数)。每次点击计 800 权重并按 30 天常数衰减；上线不足 90 天加成 15%。";

  function daysSinceLaunch(expo, now) {
    var t = new Date(expo.launchDate + "-01T00:00:00").getTime();
    return Math.max(0, (now - t) / 86400000);
  }
  function dynamicScore(expo, log, now) {
    var boost = 0;
    for (var i = 0; i < log.length; i++) {
      if (log[i].id === expo.id) boost += 800 * Math.exp(-((now - log[i].t) / 86400000) / 30);
    }
    var age = daysSinceLaunch(expo, now);
    var fresh = age < 90 ? 1.15 : 1;
    return (expo.seedPopularity + boost) * fresh / (1 + age / 365);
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
        U.h("h3", null, "云游导航"),
        U.h("button", { class: "icon-btn", onclick: closeCloudNav, "aria-label": "关闭" }, "✕")
      ]),
      U.h("div", { class: "modal-body" }, [
        coverImg,
        U.h("h3", { class: "cloud-nav-title" }, expo.title),
        U.h("div", { class: "cloud-museum" }, expo.museum + " · " + expo.platform),
        U.h("p", { class: "cloud-nav-note" }, "云游网页已在新标签页打开，本页面已为你保留。游览结束后切换回本标签页，点击下方「返回云游系列」即可继续浏览其他云展。")
      ]),
      U.h("div", { class: "modal-foot" }, [
        U.h("a", { class: "btn-ghost", href: expo.url, target: "_blank", rel: "noopener noreferrer" }, "重新打开云游 ↗"),
        U.h("button", { class: "btn-primary", onclick: closeCloudNav }, "← 返回云游系列")
      ])
    ]);
    navOverlay.innerHTML = "";
    navOverlay.appendChild(modal);
    navOverlay.hidden = false;
  }

  function renderCard(expo, score) {
    var clicks = App.store.getExpoClicks();
    var local = clicks[expo.id] || 0;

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

    var popEl = U.h("span", { class: "cloud-pop", title: SCORE_TIP }, "热度 " + U.fmtPop(Math.round(score)));
    var localEl = U.h("span", { class: "cloud-local" }, local ? "本机已游览 " + local + " 次" : "");

    /* 用真实锚点导航（target=_blank），不会被弹窗拦截，确保点击即跳转到具体云游网页；
       新标签页打开后本页面保留，onclick 同时弹出"云游导航"提供返回入口。 */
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
    }, "开始云游 →");

    return U.h("article", { class: "card cloud-card" }, [
      cover,
      U.h("div", { class: "cloud-body" }, [
        U.h("h3", { class: "cloud-title" }, expo.title),
        U.h("div", { class: "cloud-museum" }, [
          expo.museum + " · " + expo.platform,
          U.h("span", { class: "type-badge" }, TYPE_LABEL[expo.type] || "博物馆")
        ]),
        U.h("p", { class: "cloud-desc" }, expo.description),
        U.h("div", { class: "cloud-meta" }, [
          U.h("span", null, "上线 " + expo.launchDate),
          popEl,
          localEl
        ]),
        btn
      ])
    ]);
  }

  function render() {
    var prefs = App.store.getPrefs();
    var mode = prefs.cloudSort || "pop";
    var type = prefs.cloudType || "all";
    document.querySelectorAll("#cloud-sort .seg-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.sort === mode);
    });

    var all = window.DATA.exhibitions;
    var chipBox = document.getElementById("cloud-type");
    chipBox.innerHTML = "";
    [["all", "全部"], ["museum", "博物馆"], ["private", "私立美术馆"]].forEach(function (t) {
      var n = t[0] === "all" ? all.length : all.filter(function (e) { return (e.type || "museum") === t[0]; }).length;
      chipBox.appendChild(U.h("button", {
        class: "chip" + (type === t[0] ? " active" : ""),
        onclick: function () { App.store.setPrefs({ cloudType: t[0] }); render(); }
      }, t[1] + " " + n));
    });

    var now = Date.now();
    var log = App.store.getExpoLog();
    var list = all.filter(function (e) { return type === "all" || (e.type || "museum") === type; });
    if (mode === "date") {
      list.sort(function (a, b) { return a.launchDate < b.launchDate ? 1 : a.launchDate > b.launchDate ? -1 : 0; });
    } else {
      list.sort(function (a, b) { return dynamicScore(b, log, now) - dynamicScore(a, log, now); });
    }
    var grid = document.getElementById("cloud-grid");
    grid.innerHTML = "";
    list.forEach(function (expo) { grid.appendChild(renderCard(expo, dynamicScore(expo, log, now))); });
  }

  function init() {
    document.querySelectorAll("#cloud-sort .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        App.store.setPrefs({ cloudSort: b.dataset.sort });
        render();
      });
    });
    render();
  }

  App.cloud = { init: init, render: render, dynamicScore: dynamicScore };
})();