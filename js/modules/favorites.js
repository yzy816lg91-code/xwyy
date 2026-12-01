/* 我的收藏：集中管理店铺景点与云游展览的收藏，支持本机备份 / 恢复与失效项清理。
   收藏沿用 App.store 的 chw_favs_v1，云游展览以 expo: 前缀区分，不新增数据源。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;

  function close() { document.getElementById("fav-modal").hidden = true; }

  function collect() {
    var D = window.DATA || {};
    var poiMap = {}, expoMap = {}, cityMap = {};
    (D.pois || []).forEach(function (p) { poiMap[p.id] = p; });
    (D.exhibitions || []).forEach(function (e) { expoMap[e.id] = e; });
    (D.cities || []).forEach(function (c) { cityMap[c.id] = c; });

    return App.store.favoriteIds().map(function (id) {
      if (id.indexOf("expo:") === 0) {
        var e = expoMap[id.slice(5)];
        if (!e) return { kind: "expo", id: id, title: "已下架的展览", sub: id, missing: true };
        return {
          kind: "expo", id: id, title: e.title, ref: e, missing: false,
          sub: [e.museum, e.country, e.city].filter(Boolean).join(" · ")
        };
      }
      var p = poiMap[id];
      if (!p) return { kind: "poi", id: id, title: "已下架的地点", sub: id, missing: true };
      var c = cityMap[p.cityId];
      return {
        kind: "poi", id: id, title: p.name, ref: p, missing: false,
        sub: (c ? c.name + " · " : "") + (p.category || "")
      };
    });
  }

  function removeFav(id) {
    if (App.store.isFavorite(id)) App.store.toggleFavorite(id);
  }

  function render() {
    var list = collect();
    var box = document.getElementById("fav-list");
    var summary = document.getElementById("fav-summary");
    box.innerHTML = "";
    var poiN = list.filter(function (x) { return x.kind === "poi" && !x.missing; }).length;
    var expoN = list.filter(function (x) { return x.kind === "expo" && !x.missing; }).length;
    var missN = list.filter(function (x) { return x.missing; }).length;
    summary.textContent = "共 " + list.length + " 项（地点 " + poiN + " · 展览 " + expoN + (missN ? " · 失效 " + missN : "") + "）";

    if (!list.length) {
      box.appendChild(U.h("p", { class: "muted" }, "还没有收藏。城市页点击「♡ 感兴趣」、云游页点击「♡ 收藏」即可加入。"));
      return;
    }

    list.forEach(function (x) {
      var row = U.h("div", { class: "search-item fav-item" + (x.missing ? " is-missing" : "") }, [
        U.h("button", {
          type: "button", class: "fav-open",
          onclick: function () {
            if (x.missing) return;
            close();
            if (x.kind === "expo") {
              if (App.cloud && App.cloud.focus) App.cloud.focus(x.ref.id);
            } else {
              location.hash = "#city";
              if (App.city && App.city.selectCity) App.city.selectCity(x.ref.cityId);
            }
          }
        }, [
          U.h("span", { class: "search-item-title" }, x.title),
          U.h("span", { class: "search-item-sub" }, (x.kind === "expo" ? "展览 · " : "地点 · ") + (x.sub || ""))
        ]),
        U.h("button", {
          type: "button", class: "btn-ghost btn-sm",
          onclick: function () { removeFav(x.id); render(); App.toast("已移除：" + x.title); }
        }, "移除")
      ]);
      box.appendChild(row);
    });
  }

  function open() {
    document.getElementById("fav-modal").hidden = false;
    render();
  }

  function clearOrphans() {
    var list = collect().filter(function (x) { return x.missing; });
    if (!list.length) { App.toast("没有失效的收藏项"); return; }
    list.forEach(function (x) { removeFav(x.id); });
    render();
    App.toast("已清理 " + list.length + " 个失效收藏");
  }

  function exportFavs() {
    var data = { favorites: App.store.getFavorites(), exportedAt: new Date().toISOString() };
    U.download("xwyy-favorites-" + U.todayStr() + ".json", JSON.stringify(data, null, 2), "application/json");
    App.toast("收藏备份已导出");
  }

  function importFavs(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var obj;
      try { obj = JSON.parse(reader.result); } catch (e) { App.toast("导入失败：不是合法 JSON"); return; }
      var incoming = obj && obj.favorites ? obj.favorites : obj;
      var map = App.store.getFavorites();
      var added = 0;
      if (Array.isArray(incoming)) {
        incoming.forEach(function (id) { if (typeof id === "string" && !map[id]) { map[id] = Date.now(); added++; } });
      } else if (incoming && typeof incoming === "object") {
        Object.keys(incoming).forEach(function (id) {
          if (!map[id]) { map[id] = Number(incoming[id]) || Date.now(); added++; }
        });
      } else { App.toast("导入失败：格式无法识别"); return; }
      App.store.setFavorites(map);
      render();
      App.toast("已导入 " + added + " 项收藏");
    };
    reader.readAsText(file);
  }

  function init() {
    document.getElementById("fav-btn").addEventListener("click", open);
    document.querySelectorAll('[data-close="fav-modal"]').forEach(function (b) {
      b.addEventListener("click", close);
    });
    document.getElementById("fav-modal").addEventListener("click", function (e) {
      if (e.target === this) close();
    });
    document.getElementById("fav-export").addEventListener("click", exportFavs);
    document.getElementById("fav-import").addEventListener("click", function () {
      document.getElementById("fav-file").click();
    });
    document.getElementById("fav-file").addEventListener("change", function () {
      importFavs(this.files[0]);
      this.value = "";
    });
    document.getElementById("fav-clear-orphan").addEventListener("click", clearOrphans);
  }

  App.favorites = { init: init, open: open, render: render, collect: collect };
})();
