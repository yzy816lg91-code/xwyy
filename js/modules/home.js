/* 首页入口：两大模块 + 可点击中国地图。
   参考 ECharts / DataV / Mapbox / AntV L7 下钻动效，实现：
   - rAF 驱动 flyTo 缓动（非 CSS transition），省 → 省可串联飞行，省 → 全国 flyBack
   - 点击 ripple（SVG 圆圈从小扩散）
   - 省界描边 trace（stroke-dashoffset 动画，像 DataV 边框描绘）
   - 两阶段下钻：flyTo 落地后再淡入市界；复位前市界先淡出再 flyBack
   省份轮廓来自 DATA.chinaMap，市界来自 DATA.chinaCitiesMap。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;
  var SVGNS = "http://www.w3.org/2000/svg";
  var state = { province: null, built: false, scale: 1, transform: { tx: 0, ty: 0, s: 1 }, rafId: 0 };
  var root = null, cityLayer = null, svgElMap = null;
  var LABEL_OFFSET = { "北京": [9, -7], "天津": [11, 9], "上海": [13, 3], "海南": [0, 5], "宁夏": [0, 0] };
  var LABEL_HIDE = {};
  var LABEL_SMALL = { "北京": 1, "天津": 1, "上海": 1, "宁夏": 1, "海南": 1, "重庆": 1, "香港": 1, "澳门": 1, "台湾": 1 };

  /* ---------- 缓动（参考 Mapbox flyTo ease） ---------- */
  var E = {
    outExpo: function (t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); },
    inOutCubic: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    outBack: function (t) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  };

  function cities() { return window.DATA.cities || []; }
  function citiesOf(key) { return cities().filter(function (c) { return c.province === key; }); }
  function md() { return window.DATA.chinaMap; }
  function cityMap() { return window.DATA.chinaCitiesMap || {}; }
  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVGNS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) el.setAttribute(k, attrs[k]); });
    return el;
  }

  /* ---------- 省级底图 ---------- */
  function buildPaths(svg, interactive) {
    svgElMap = svg;
    var m = md();
    svg.setAttribute("viewBox", m.viewBox);
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    /* fx-ripple / fx-trace 必须放在 map-root 内，才能和省份 path 处在同一坐标体系 */
    var g = svgEl("g", { class: "map-root" });
    g.appendChild(svgEl("g", { class: "fx-trace" }));
    g.appendChild(svgEl("g", { class: "fx-ripple" }));
    m.provinces.forEach(function (p) {
      var path = svgEl("path", {
        d: p.d, class: "province", "data-key": p.key, "fill-rule": "evenodd",
        tabindex: interactive ? "0" : null, role: interactive ? "button" : null,
        "aria-label": interactive ? p.name : null
      });
      if (interactive) {
        path.addEventListener("click", function (e) {
          showRipple(e); selectProvince(p.key);
        });
        path.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectProvince(p.key); }
        });
        path.addEventListener("mouseenter", function (e) { showTip(p.name, citiesOf(p.key).length ? citiesOf(p.key).length + " 城 · 点击展开" : "点击查看", e); });
        path.addEventListener("mousemove", moveTip);
        path.addEventListener("mouseleave", hideTip);
      }
      g.appendChild(path);
      var tiny = p.key === "香港" || p.key === "澳门";  /* 港澳 path 仅 1~2px，需补热区+可点标签 */
      if (interactive && tiny) {
        var hit = svgEl("circle", { cx: p.cx, cy: p.cy, r: p.key === "澳门" ? 11 : 9, class: "province-hit" });
        hit.addEventListener("click", function (e) { showRipple(e); selectProvince(p.key); });
        hit.addEventListener("mouseenter", function (e) { showTip(p.name, "点击进入攻略", e); });
        hit.addEventListener("mousemove", moveTip);
        hit.addEventListener("mouseleave", hideTip);
        g.appendChild(hit);
      }
      if (interactive && !LABEL_HIDE[p.key]) {
        var off = LABEL_OFFSET[p.key] || [0, 0];
        var label = svgEl("text", {
          x: p.cx + off[0], y: p.cy + off[1],
          class: "province-label" + (LABEL_SMALL[p.key] ? " label-small" : "") + (tiny ? " label-clickable" : ""), "data-key": p.key
        });
        label.textContent = p.key;
        if (tiny) { label.addEventListener("click", function (e) { showRipple(e); selectProvince(p.key); }); }
        g.appendChild(label);
      }
    });
    svg.appendChild(g);
    if (interactive) buildInset(svg, m);
    return g;
  }
  function buildInset(svg, m) {
    var nh = m.nanhai;
    var g = svgEl("g", { class: "nanhai", transform: "translate(" + (m.width - 104) + "," + (m.height - 128) + ")" });
    g.appendChild(svgEl("rect", { x: -8, y: -8, width: nh.w + 16, height: nh.h + 26, class: "nanhai-box", rx: 6 }));
    g.appendChild(svgEl("path", { d: nh.d, class: "nanhai-path", "fill-rule": "evenodd" }));
    var t = svgEl("text", { x: nh.w / 2, y: nh.h + 12, class: "nanhai-label" });
    t.textContent = "南海诸岛";
    g.appendChild(t);
    svg.appendChild(g);
  }

  /* ---------- 悬浮提示 ---------- */
  function showTip(title, sub, e) {
    var tip = document.getElementById("map-tip");
    tip.innerHTML = "";
    tip.appendChild(U.h("strong", {}, title));
    tip.appendChild(U.h("span", {}, " · " + sub));
    tip.hidden = false;
    moveTip(e);
  }
  function moveTip(e) {
    var tip = document.getElementById("map-tip");
    if (tip.hidden) return;
    var r = document.getElementById("map-stage").getBoundingClientRect();
    tip.style.left = U.clamp(e.clientX - r.left, 60, r.width - 60) + "px";
    tip.style.top = (e.clientY - r.top) + "px";
  }
  function hideTip() { document.getElementById("map-tip").hidden = true; }

  /* ---------- 点击 ripple（SVG 坐标圆圈从小扩散；ripple 在 map-root 内，path 也在 map-root 内所以坐标一致） ---------- */
  function showRipple(e) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!svgElMap) return;
    var pt = svgElMap.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    var loc = pt.matrixTransform(svgElMap.getScreenCTM().inverse());
    var r = svgEl("circle", { cx: loc.x, cy: loc.y, r: 2, class: "fx-circle" });
    var layer = root.querySelector(".fx-ripple");
    if (!layer) return;
    layer.appendChild(r);
    var dur = 520, start = performance.now();
    function tick(now) {
      var t = Math.min(1, (now - start) / dur);
      var k = E.outExpo(t);
      r.setAttribute("r", (2 + 72 * k).toFixed(1));
      r.setAttribute("opacity", (0.55 * (1 - t)).toFixed(3));
      if (t < 1) requestAnimationFrame(tick); else r.remove();
    }
    requestAnimationFrame(tick);
  }

  /* ---------- 省界描边 trace（stroke-dashoffset 动画，DataV 风格；trace 在 map-root 内与 path 同坐标） ---------- */
  function startTrace(pathEl, duration) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var layer = root.querySelector(".fx-trace");
    if (!layer) return;
    var clone = svgEl("path", {
      d: pathEl.getAttribute("d"), class: "fx-trace-path", "fill-rule": "evenodd"
    });
    layer.appendChild(clone);
    var len = Math.max(pathEl.getTotalLength(), 200);
    clone.style.strokeDasharray = len;
    clone.style.strokeDashoffset = len;
    var start = performance.now();
    function tick(now) {
      var t = Math.min(1, (now - start) / duration);
      var k = E.inOutCubic(t);
      clone.style.strokeDashoffset = (len * (1 - k)).toFixed(1);
      clone.style.opacity = (0.95 * (1 - t * .35)).toFixed(3);
      if (t < 1) requestAnimationFrame(tick); else { setTimeout(function () { clone.remove(); }, 240); }
    }
    requestAnimationFrame(tick);
  }

  /* ---------- rAF 驱动 flyTo（Mapbox easeOutExpo，省 → 省可串联） ---------- */
  function computeTarget(pathEl) {
    var m = md(), bb = pathEl.getBBox();
    var cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
    var s = U.clamp(0.85 * Math.min(m.width / bb.width, m.height / bb.height), 1.6, 7);
    var tx = m.width / 2 - s * cx, ty = m.height / 2 - s * cy;
    return { tx: tx, ty: ty, s: s };
  }
  function applyTransform(t) {
    state.transform = t;
    root.style.transform = "translate(" + t.tx.toFixed(2) + "px," + t.ty.toFixed(2) + "px) scale(" + t.s.toFixed(3) + ")";
  }
  function flyTo(target, opts) {
    opts = opts || {};
    var from = state.transform, dur = opts.duration || 780, done = opts.done;
    startFly(dur);
    var startT = performance.now();
    function tick(now) {
      var t = Math.min(1, (now - startT) / dur);
      var k = opts.easing || E.outExpo(t);
      applyTransform({
        tx: from.tx + (target.tx - from.tx) * k,
        ty: from.ty + (target.ty - from.ty) * k,
        s: from.s + (target.s - from.s) * k
      });
      if (t < 1) state.rafId = requestAnimationFrame(tick);
      else { state.rafId = 0; state.scale = target.s; stopFly(); if (done) done(); }
    }
    state.rafId = requestAnimationFrame(tick);
  }
  function flyBack(done) {
    flyTo({ tx: 0, ty: 0, s: 1 }, { duration: 620, easing: E.outExpo, done: done });
  }
  function startFly(dur) {
    if (state.rafId) cancelAnimationFrame(state.rafId); state.rafId = 0;
    root.style.transition = "none";  /* 完全交给 rAF，禁用 CSS 过渡 */
    root.classList.add("zooming");
    if (dur > 500) root.classList.add("long-fly");
    document.querySelectorAll(".province-label, .city-label").forEach(function (n) {
      n.style.transitionDuration = "0ms";  /* 临时禁用标签 CSS 过渡，避免和 fly 打架 */
    });
  }
  function stopFly() {
    root.classList.remove("zooming", "long-fly");
    document.querySelectorAll(".province-label, .city-label").forEach(function (n) {
      n.style.transitionDuration = "";
    });
  }

  /* ---------- 选中态 ---------- */
  function markActive(key) {
    root.querySelectorAll(".province").forEach(function (el) {
      el.classList.toggle("active", el.getAttribute("data-key") === key);
      el.classList.remove("subdivided");
    });
    root.querySelectorAll(".province-label").forEach(function (el) {
      el.classList.toggle("active", el.getAttribute("data-key") === key);
      el.classList.remove("subdivided");
    });
  }

  /* ---------- 市界区块层 ---------- */
  function clearCityLayer(immediate) {
    if (!cityLayer) return;
    var cl = cityLayer; cityLayer = null;
    if (immediate) { cl.remove(); return; }
    cl.classList.add("leaving");
    setTimeout(function () { cl.remove(); }, 320);
  }
  function renderCityLayer(key) {
    clearCityLayer(true);  /* 上一个 cityLayer 已在 fly 途中淡出 */
    var regions = cityMap()[key];
    if (!regions || !regions.length) return false;
    cityLayer = svgEl("g", { class: "city-layer" });
    var labels = [];
    regions.forEach(function (r, i) {
      var path = svgEl("path", {
        d: r.d, class: "city-region", "fill-rule": "evenodd",
        tabindex: "0", role: "button", "aria-label": r.name,
        style: "animation-delay:" + (i * 18) + "ms"
      });
      path.addEventListener("click", function (e) { showRipple(e); clickCity(r); });
      path.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); clickCity(r); }
      });
      path.addEventListener("mouseenter", function (e) {
        showTip(r.name, r.cityId ? "点击进入攻略" : "攻略整理中", e);
      });
      path.addEventListener("mousemove", moveTip);
      path.addEventListener("mouseleave", hideTip);
      cityLayer.appendChild(path);
      var label = svgEl("text", { x: r.cx, y: r.cy, class: "city-label" });
      label.textContent = r.label;
      cityLayer.appendChild(label);
      labels.push({ path: path, label: label });
    });
    cityLayer.classList.add("pop-in");
    root.appendChild(cityLayer);
    requestAnimationFrame(function () { fitCityLabels(labels); });
    return true;
  }
  function fitCityLabels(labels) {
    var s = state.scale || 1;
    labels.forEach(function (o) {
      var bb = o.path.getBBox();
      var wr = bb.width * s, hr = bb.height * s;
      var len = (o.label.textContent || "").length || 1;
      var f = Math.min(11, (wr - 6) / len);
      if (f < 7 || hr < f + 4) { o.label.style.display = "none"; }
      else { o.label.style.display = ""; o.label.style.fontSize = (f / s).toFixed(2) + "px"; }
    });
  }
  function clickCity(r) {
    var pathEl = root.querySelector('.city-region[aria-label="' + r.name + '"]');
    if (pathEl) {
      pathEl.classList.add("city-clicked");
      setTimeout(function () {
        if (r.cityId) { goCity(r.cityId); }
        else { App.toast("「" + r.name + "」的城市攻略正在整理中，敬请期待"); pathEl.classList.remove("city-clicked"); }
      }, 280);
    } else {
      if (r.cityId) { goCity(r.cityId); }
      else { App.toast("「" + r.name + "」的城市攻略正在整理中，敬请期待"); }
    }
  }

  /* ---------- 选省（支持省 → 省串联飞行；flyTo 途中上一批市界先淡出；落地后省界 trace → 市界淡入） ---------- */
  function selectProvince(key) {
    var m = md();
    var p = m.provinces.find(function (x) { return x.key === key; });
    if (!p) return;
    var list = citiesOf(key);
    if (list.length === 1 && key !== "台湾") { goCity(list[0].id); return; }  /* 单城直达攻略（含港澳；台湾有市界需展开） */
    hideTip();
    if (state.province === key) { resetMap(); return; }  /* 同省二次点击 = 取消 */

    /* 上一批市界层先淡出（在 fly 途中执行，不阻塞） */
    clearCityLayer(false);

    state.province = key;
    markActive(key);
    var pathEl = root.querySelector('.province[data-key="' + key + '"]');
    pathEl.classList.add("clicked");
    setTimeout(function () { pathEl.classList.remove("clicked"); }, 420);

    document.getElementById("map-reset").hidden = false;
    document.getElementById("map-crumb").hidden = false;
    document.getElementById("crumb-prov").textContent = p.name;
    renderPanel(p, list, false);

    var target = computeTarget(pathEl);
    var dur = state.province && false ? 900 : 780;  /* 留作 chain 过渡扩展 */
    root.classList.add("has-active");
    startTrace(pathEl, dur + 120);  /* 省界描边 trace，在 flyTo 期间同步完成 */

    /* 两阶段：flyTo 落地 → 省界 trace 还在跑的末尾 → 市界 pop-in */
    flyTo(target, { duration: dur, done: function () {
      state.scale = target.s;
      var hasCities = renderCityLayer(key);
      if (hasCities) {
        pathEl.classList.add("subdivided");
        var lb = root.querySelector('.province-label[data-key="' + key + '"]');
        if (lb) lb.classList.add("subdivided");
      }
      renderPanel(p, list, !!hasCities);
    }});
  }

  function renderPanel(p, list, hasCities) {
    var panel = document.getElementById("province-panel");
    document.getElementById("pp-name").textContent = p.name;
    var box = document.getElementById("pp-cities");
    box.innerHTML = "";
    if (hasCities) {
      document.getElementById("pp-count").textContent = "下辖 " + list.length + " 城 · 直接点击地图上的城市区块进入攻略";
      box.hidden = true;
    } else if (!list.length) {
      document.getElementById("pp-count").textContent = "城市攻略整理中";
      box.hidden = false;
      box.appendChild(U.h("div", { class: "empty-state pp-empty" }, [
        U.h("p", {}, "「" + p.name + "」的城市攻略正在整理中，敬请期待。"),
        U.h("a", { class: "btn-ghost btn-sm", href: "#city" }, "先去逛逛其他城市 →")
      ]));
    } else {
      document.getElementById("pp-count").textContent = "下辖 " + list.length + " 个城市 · 点击城市进入旅行攻略";
      box.hidden = false;
      list.forEach(function (c, i) {
        var n = (window.DATA.pois || []).filter(function (x) { return x.cityId === c.id; }).length;
        box.appendChild(U.h("button", {
          type: "button", class: "city-card", style: "animation-delay:" + (i * 35) + "ms",
          onclick: function () { goCity(c.id); }
        }, [
          U.h("span", { class: "cc-name" }, c.name),
          U.h("span", { class: "cc-tag" }, c.tagline || ""),
          U.h("span", { class: "cc-meta" }, (n ? n + " 条推荐" : "攻略待完善") + (c.hub ? " · " + c.hub : ""))
        ]));
      });
    }
    panel.hidden = false;
    panel.classList.remove("show"); void panel.offsetWidth; panel.classList.add("show");
  }
  function goCity(id) {
    if (state.rafId) cancelAnimationFrame(state.rafId); state.rafId = 0;
    if (App.city) App.city.selectCity(id);
    location.hash = "#city";
  }

  /* ---------- 复位：市界淡出 → flyBack 全国（对称） ---------- */
  function resetMap() {
    if (state.rafId) cancelAnimationFrame(state.rafId); state.rafId = 0;
    state.province = null;
    state.scale = 1;
    var panel = document.getElementById("province-panel");
    panel.classList.remove("show"); panel.hidden = true;
    document.getElementById("map-reset").hidden = true;
    document.getElementById("map-crumb").hidden = true;
    markActive(null);
    clearCityLayer(false);
    setTimeout(function () {
      root.classList.remove("has-active");
      flyBack(function () { applyTransform({ tx: 0, ty: 0, s: 1 }); state.transform = { tx: 0, ty: 0, s: 1 }; });
    }, 260);
  }

  /* ---------- 模块入口 ---------- */
  function bindModules() {
    document.getElementById("module-travel").addEventListener("click", function () {
      var panel = document.getElementById("map-panel");
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
      panel.classList.remove("pulse"); void panel.offsetWidth; panel.classList.add("pulse");
    });
    document.getElementById("module-cloud").addEventListener("click", function () { location.hash = "#cloud"; });
    document.getElementById("map-reset").addEventListener("click", resetMap);
    document.getElementById("crumb-country").addEventListener("click", resetMap);
    document.getElementById("blindbox-btn").addEventListener("click", function () {
      var all = cities();
      if (!all.length) return;
      var pick = all[Math.floor(Math.random() * all.length)];
      App.toast("🎲 盲盒开启：" + pick.name + "（" + pick.province + "）", 2500);
      setTimeout(function () {
        location.hash = "#city";
        if (App.city && App.city.selectCity) App.city.selectCity(pick.id);
      }, 600);
    });

    /* 缩放控制 */
    function zoomTo(s) {
      var m = md();
      var cur = state.transform;
      var target = { tx: m.width / 2 - s * (m.width / 2 - cur.tx) / cur.s, ty: m.height / 2 - s * (m.height / 2 - cur.ty) / cur.s, s: s };
      flyTo(target, { duration: 350 });
    }
    document.getElementById("map-zoom-in").addEventListener("click", function () {
      zoomTo(Math.min(state.transform.s * 1.5, 12));
    });
    document.getElementById("map-zoom-out").addEventListener("click", function () {
      zoomTo(Math.max(state.transform.s / 1.5, 1));
    });
    document.getElementById("map-zoom-reset").addEventListener("click", function () {
      resetMap();
    });
    /* 滚轮缩放 */
    document.getElementById("map-stage").addEventListener("wheel", function (e) {
      e.preventDefault();
      var delta = e.deltaY > 0 ? 0.9 : 1.1;
      zoomTo(U.clamp(state.transform.s * delta, 1, 12));
    }, { passive: false });
  }
  function build() {
    if (state.built || !md()) return;
    root = buildPaths(document.getElementById("china-svg"), true);
    buildPaths(document.getElementById("hero-map"), false);
    state.built = true;
  }

  App.home = {
    init: function () { build(); bindModules(); },
    onShow: function () { build(); if (!state.province) { applyTransform({ tx: 0, ty: 0, s: 1 }); state.transform = { tx: 0, ty: 0, s: 1 }; } },
    reset: resetMap
  };
})();