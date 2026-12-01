/* 入口：hash 路由、Toast、设置弹窗、动态数据载入、模块初始化。 */
(function () {
  window.App = window.App || {};
  var VIEWS = ["home", "city", "planner", "cloud", "admin"];
  var toastTimer;
  var dataReady = false;
  var loadedVersion = null;
  var updateCheckInFlight = false;

  App.toast = function (msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  };

  function currentView() {
    /* 兼容 #planner?from=... 这类分享链接：先去掉查询串再匹配视图 */
    var hash = (location.hash || "#home").replace("#", "").split("?")[0];
    return VIEWS.indexOf(hash) >= 0 ? hash : "home";
  }
  function showView(name) {
    VIEWS.forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (el) el.hidden = (v !== name);
    });
    document.querySelectorAll(".tab").forEach(function (tab) {
      tab.classList.toggle("active", tab.dataset.view === name);
    });
    if (name === "cloud" && dataReady && App.cloud) App.cloud.render();
    if (name === "admin" && dataReady && App.admin) App.admin.render();
    if (name === "home" && dataReady && App.home) App.home.onShow();
    window.scrollTo(0, 0);
  }

  // 设置弹窗
  var PRESETS = {
    deepseek: { baseURL: "https://api.deepseek.com/v1", model: "deepseek-chat" },
    kimi: { baseURL: "https://api.moonshot.cn/v1", model: "moonshot-v1-8k" },
    zhipu: { baseURL: "https://open.bigmodel.cn/api/paas/v4", model: "glm-4-flash" },
    tongyi: { baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1", model: "qwen-plus" },
    openai: { baseURL: "https://api.openai.com/v1", model: "gpt-4o-mini" }
  };
  function openModal() {
    var cfg = App.store.getLLM();
    document.getElementById("llm-enabled").checked = !!cfg.enabled;
    document.getElementById("llm-baseurl").value = cfg.baseURL || "";
    document.getElementById("llm-apikey").value = cfg.apiKey || "";
    document.getElementById("llm-model").value = cfg.model || "";
    var preset = "";
    Object.keys(PRESETS).forEach(function (k) {
      if (PRESETS[k].baseURL === (cfg.baseURL || "").replace(/\/+$/, "")) preset = k;
    });
    document.getElementById("llm-preset").value = preset;
    document.getElementById("llm-test-status").textContent = "";
    document.getElementById("remote-base").value = App.loader.getRemoteBase();
    document.getElementById("remote-test-status").textContent = "";
    document.getElementById("llm-modal").hidden = false;
  }
  function applyPreset() {
    var p = PRESETS[document.getElementById("llm-preset").value];
    if (!p) return;
    document.getElementById("llm-baseurl").value = p.baseURL;
    document.getElementById("llm-model").value = p.model;
  }
  function testLLM() {
    var status = document.getElementById("llm-test-status");
    var btn = document.getElementById("llm-test");
    var baseURL = document.getElementById("llm-baseurl").value.trim().replace(/\/+$/, "");
    var apiKey = document.getElementById("llm-apikey").value.trim();
    var model = document.getElementById("llm-model").value.trim();
    if (!baseURL || !apiKey || !model) { status.textContent = "请先填写 Base URL、API Key 与模型"; return; }
    btn.disabled = true;
    status.textContent = "连接中…";
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 20000);
    fetch(baseURL + "/chat/completions", {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + apiKey },
      body: JSON.stringify({ model: model, messages: [{ role: "user", content: "你好，请回复：连接成功" }], max_tokens: 16, stream: false })
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    }).then(function (data) {
      var c = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      status.textContent = "✓ 连接成功" + (c ? "：" + String(c).slice(0, 30) : "");
    }).catch(function (err) {
      var msg = err && err.name === "AbortError" ? "超时（20秒）" : (err && err.message) || "未知错误";
      if (location.protocol === "file:") msg += "（file:// 可能拦截跨域，建议部署后测试）";
      status.textContent = "✗ 失败：" + msg;
    }).finally(function () { clearTimeout(timer); btn.disabled = false; });
  }
  /* 测试远程 JSON 源头：拉 version.json 验证可达 */
  function testRemote() {
    var base = (document.getElementById("remote-base").value || "data/").trim() || "data/";
    var status = document.getElementById("remote-test-status");
    status.textContent = "测试中…";
    App.loader.fetchRaw((base.replace(/\/$/, "") || "data") + "/version.json").then(function (j) {
      status.textContent = "✓ 可达 version " + (j.version || "?") + "，更新于 " + (j.updatedAt || "?");
    }).catch(function (err) {
      var msg = err && err.message ? err.message : String(err);
      status.textContent = "✗ 不可达：" + msg;
    });
  }
  function closeModal() { document.getElementById("llm-modal").hidden = true; }
  function saveModal() {
    App.store.setLLM({
      enabled: document.getElementById("llm-enabled").checked,
      baseURL: document.getElementById("llm-baseurl").value.trim() || "https://api.deepseek.com/v1",
      apiKey: document.getElementById("llm-apikey").value.trim(),
      model: document.getElementById("llm-model").value.trim() || "deepseek-chat"
    });
    var remoteBase = document.getElementById("remote-base").value.trim();
    App.loader.setRemoteBase(remoteBase);
    closeModal();
    App.toast("设置已保存，刷新数据生效");
  }

  /* 人类可读时间差：2 分钟前 / 3 小时前 / 昨天 / 3 天前 / 2026-11-20 */
  function humanAgo(iso) {
    if (!iso) return null;
    var t = new Date(iso).getTime();
    if (isNaN(t)) return iso;
    var diff = (Date.now() - t) / 1000;
    if (diff < 60) return Math.max(1, Math.floor(diff)) + " 秒前";
    if (diff < 3600) return Math.floor(diff / 60) + " 分钟前";
    if (diff < 86400) return Math.floor(diff / 3600) + " 小时前";
    if (diff < 86400 * 7) return Math.floor(diff / 86400) + " 天前";
    return iso.slice(0, 10);
  }
  /* 页脚：版本 + 数据源来源 + 每集合上次拉取时间 + 刷新按钮。 */
  function renderFooter() {
    var v = window.DATA.version || {};
    var src = window.DATA.source || "embedded";
    var label = { remote: "远程", embedded: "内嵌", draft: "草稿" }[src] || src;
    var el = document.getElementById("data-version");
    if (el) el.textContent = "数据 v" + (v.version || "?") + " · " + label + (v.updatedAt ? " · " + v.updatedAt : "");

    var row = document.getElementById("data-row");
    if (!row) return;
    row.hidden = false;

    var chips = {
      source: "源头", pois: "POI", hotels: "酒店", schedules: "班次", exhibitions: "云展"
    };
    var fetched = window.DATA._fetchedAt || {};
    var errors = window.DATA._fetchErrors || {};
    var setMap = { pois: "pois", hotels: "hotels", schedules: "schedules", exhibitions: "exhibitions" };
    Object.keys(chips).forEach(function (k) {
      var chip = document.getElementById("dc-" + k);
      if (!chip) return;
      if (k === "source") {
        var base = window.DATA.remoteBase || "data/";
        chip.textContent = label + (base && base !== "data/" ? " @ " + base : "") || label;
        chip.className = "data-chip data-chip-" + (src === "remote" ? "ok" : src === "draft" ? "warn" : "info");
        return;
      }
      var isKey = setMap[k];
      var err = errors[isKey];
      var ago = humanAgo(fetched[isKey]);
      if (err) {
        chip.textContent = k + " · 拉取失败（" + err + "）";
        chip.className = "data-chip data-chip-err";
        chip.title = "内嵌基线 + 错误信息：" + err;
      } else if (ago) {
        chip.textContent = k + " · " + ago;
        chip.className = "data-chip data-chip-ok";
        chip.title = "上次拉取：" + fetched[isKey];
      } else {
        chip.textContent = k + " · 基线";
        chip.className = "data-chip data-chip-info";
        chip.title = "内嵌基线数据";
      }
    });
  }
  App.renderFooter = renderFooter;

  /* 自动更新：仅接受更高版本，避免 jsDelivr 主分支缓存导致重复刷新或版本回退。 */
  function isNewerVersion(next, current) {
    if (!next) return false;
    if (!current) return true;
    var a = String(next).match(/\d+/g) || [];
    var b = String(current).match(/\d+/g) || [];
    for (var i = 0; i < Math.max(a.length, b.length); i++) {
      var diff = (parseInt(a[i], 10) || 0) - (parseInt(b[i], 10) || 0);
      if (diff) return diff > 0;
    }
    return false;
  }
  function refreshDataViews() {
    if (App.city && App.city.refresh) App.city.refresh();
    if (App.planner && App.planner.refresh) App.planner.refresh();
    if (App.cloud) App.cloud.render();
    if (currentView() === "home" && App.home) App.home.onShow();
    renderFooter();
  }
  function checkForUpdates() {
    if (location.protocol === "file:" || updateCheckInFlight) return;
    updateCheckInFlight = true;
    var base = App.loader.getRemoteBase().replace(/\/+$/, "");
    var url = (base ? base + "/" : "") + "version.json?t=" + Date.now();
    App.loader.fetchRaw(url, 10000).then(function (remote) {
      var next = remote && remote.version;
      if (!isNewerVersion(next, loadedVersion)) return null;
      return App.loader.load({ timestamp: Date.now() }).then(function () {
        var errors = window.DATA._fetchErrors || {};
        var failed = Object.keys(errors).some(function (k) { return !!errors[k]; });
        if (failed || !window.DATA.version || window.DATA.version.version !== next) return;
        loadedVersion = next;
        refreshDataViews();
        App.toast("内容已更新到 v" + next);
      });
    }).catch(function () { /* 网络或数据失败时保持现状并静默 */ }).finally(function () {
      updateCheckInFlight = false;
    });
  }
  function startAutoUpdate() {
    if (location.protocol === "file:") return;
    setInterval(checkForUpdates, 5 * 60 * 1000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) checkForUpdates();
    });
  }

  function init() {
    // 键盘可访问性：role=button 卡片支持 Enter/Space 激活；Esc 关闭顶层模态
    document.addEventListener("keydown", function (e) {
      var t = e.target;
      if (t && t.closest && t.closest("input, textarea, select")) return;
      if (e.key === "Escape") {
        var ov = document.querySelector('.modal-overlay:not([hidden])');
        if (ov) { ov.hidden = true; e.preventDefault(); }
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        var btn = t && t.closest && t.closest('[role="button"]:not(button):not(a)');
        if (btn) { e.preventDefault(); btn.click(); }
      }
    });
    window.addEventListener("hashchange", function () { showView(currentView()); });

    // 设置弹窗
    document.getElementById("settings-btn").addEventListener("click", openModal);
    document.getElementById("llm-close").addEventListener("click", closeModal);
    document.getElementById("llm-save").addEventListener("click", saveModal);
    document.getElementById("llm-clear").addEventListener("click", function () {
      App.store.clearLLM();
      openModal();
      App.toast("密钥已清除");
    });
    document.getElementById("llm-modal").addEventListener("click", function (e) {
      if (e.target === this) closeModal();
    });
    document.getElementById("llm-preset").addEventListener("change", applyPreset);
    document.getElementById("llm-test").addEventListener("click", testLLM);
    document.getElementById("remote-test").addEventListener("click", testRemote);
    // 刷新按钮
    document.getElementById("refresh-btn").addEventListener("click", function () {
      App.toast("正在刷新…");
      App.loader.forceReload();
    });

    // 数据载入
    App.loader.load().then(function () {
      dataReady = true;
      loadedVersion = window.DATA.version && window.DATA.version.version;
      if (App.city) App.city.init();
      if (App.planner) App.planner.init();
      if (App.cloud) App.cloud.init();
      if (App.home) App.home.init();
      if (App.admin) App.admin.init();
      if (App.search) App.search.init();
      if (App.favorites) App.favorites.init();
      showView(currentView());
      renderFooter();
      startAutoUpdate();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();