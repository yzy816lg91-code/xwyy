/* 全站搜索：城市 / 店铺景点 / 酒店 / 云游展览统一检索，结果直接跳转到对应页面。
   不新增路由体系，复用 App.city.selectCity 与 App.cloud.focus。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;

  function close() { document.getElementById("search-modal").hidden = true; }

  function item(title, sub, onClick) {
    return U.h("button", { type: "button", class: "search-item", onclick: onClick }, [
      U.h("span", { class: "search-item-title" }, title),
      sub ? U.h("span", { class: "search-item-sub" }, sub) : null
    ]);
  }
  function group(title, items) {
    return U.h("div", { class: "search-group" }, [U.h("h4", null, title)].concat(items));
  }

  function search(q) {
    var box = document.getElementById("global-search-results");
    box.innerHTML = "";
    var query = String(q || "").trim().toLowerCase();
    if (!query) { box.appendChild(U.h("p", { class: "muted" }, "输入关键词开始搜索。")); return; }
    var D = window.DATA || {};
    var has = function (parts) { return parts.join(" ").toLowerCase().indexOf(query) >= 0; };

    var cities = (D.cities || []).filter(function (c) {
      return has([c.name, c.province, c.id].concat(c.aliases || []));
    }).slice(0, 6);
    var pois = (D.pois || []).filter(function (p) {
      return has([p.name, p.address, p.reason].concat(p.tags || []));
    }).slice(0, 8);
    var hotels = (D.hotels || []).filter(function (h) {
      return has([h.name, h.area, h.note]);
    }).slice(0, 4);
    var expos = (D.exhibitions || []).filter(function (e) {
      return has([e.title, e.museum, e.country, e.city, e.description].concat(e.tags || []));
    }).slice(0, 8);

    if (!cities.length && !pois.length && !hotels.length && !expos.length) {
      box.appendChild(U.h("p", { class: "muted" }, "没有找到「" + q + "」相关结果。"));
      return;
    }

    function toCity(cityId) {
      close();
      location.hash = "#city";
      if (App.city && App.city.selectCity) App.city.selectCity(cityId);
      else App.toast("城市数据尚未就绪，请稍后重试");
    }

    if (cities.length) box.appendChild(group("城市", cities.map(function (c) {
      return item(c.name, c.province + " · " + ((c.areas || []).length) + " 个片区", function () { toCity(c.id); });
    })));

    if (pois.length) box.appendChild(group("店铺 · 景点", pois.map(function (p) {
      var city = (D.cities || []).filter(function (c) { return c.id === p.cityId; })[0];
      return item(p.name, (city ? city.name + " · " : "") + (p.category || "") + (p.rating ? " · ★" + p.rating : ""), function () { toCity(p.cityId); });
    })));

    if (hotels.length) box.appendChild(group("住宿", hotels.map(function (h) {
      var city = (D.cities || []).filter(function (c) { return c.id === h.cityId; })[0];
      return item(h.name, (city ? city.name + " · " : "") + (h.area || ""), function () { toCity(h.cityId); });
    })));

    if (expos.length) box.appendChild(group("云游展览", expos.map(function (e) {
      return item(e.title, [e.museum, e.country, e.city].filter(Boolean).join(" · "), function () {
        close();
        if (App.cloud && App.cloud.focus) App.cloud.focus(e.id);
      });
    })));
  }

  function open() {
    document.getElementById("search-modal").hidden = false;
    var input = document.getElementById("global-search-input");
    input.value = "";
    search("");
    setTimeout(function () { input.focus(); }, 30);
  }

  function init() {
    document.getElementById("search-btn").addEventListener("click", open);
    var input = document.getElementById("global-search-input");
    input.addEventListener("input", U.debounce(function () { search(input.value); }, 150));
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = document.querySelector("#global-search-results .search-item");
        if (first) first.click();
      }
    });
    document.querySelectorAll('[data-close="search-modal"]').forEach(function (b) {
      b.addEventListener("click", close);
    });
    document.getElementById("search-modal").addEventListener("click", function (e) {
      if (e.target === this) close();
    });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        open();
      }
    });
  }

  App.search = { init: init, open: open };
})();
