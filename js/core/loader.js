/* 动态数据层（重构版）：
   1. 数据源 URL 可配置（默认 data/ 相对路径；也能指向 GitHub raw / CDN / 自建服务器）
   2. 每次 fetch 自动 ?t=Date.now() 时间戳绕过缓存，显式 cache:no-cache 兜底
   3. 每套集合记录 fetchedAt，用于 UI 展示「XX 天前更新」
   4. Admin 草稿 (chw_admin_draft_v1) 优先级最高；远程成功覆盖内嵌基线；任何失败回退内嵌
   5. file:// 下 fetch 几乎总是被拦截 → 自动回退内嵌，保证离线可用
   参考：列表/卡片需要异步数据的模块应遵循「首屏立即拉取 + 定时刷新兜底」模板。 */
(function () {
  window.App = window.App || {};
  var DRAFT_KEY = "chw_admin_draft_v1";
  var REMOTE_URL_KEY = "chw_remote_url_v1";
  var REFRESH_TS_KEY = "chw_refresh_ts_v1";
  var SETS = ["cities", "pois", "exhibitions", "transport", "hotels", "schedules", "version"];

  function readDraft() {
    try { var r = localStorage.getItem(DRAFT_KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }
  function writeDraft(d) {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch (e) { /* 忽略 */ }
  }
  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) { /* 忽略 */ }
  }
  /* 数据源优先级：本机设置(localStorage) > 站点配置(window.XWYY_CONFIG.remoteBase) > 本地 data/ */
  function getRemoteBase() {
    try {
      var saved = localStorage.getItem(REMOTE_URL_KEY);
      if (saved) return saved;
    } catch (e) { /* 忽略 */ }
    try {
      if (window.XWYY_CONFIG && window.XWYY_CONFIG.remoteBase) return window.XWYY_CONFIG.remoteBase;
    } catch (e) { /* 忽略 */ }
    return "data/";
  }
  function setRemoteBase(u) {
    try { localStorage.setItem(REMOTE_URL_KEY, u); } catch (e) {}
  }
  function ts() { return new Date().toISOString(); }

  /* 构造 URL：相对路径保持相对；绝对 URL 保留；统一追加 ?t= 绕过缓存 */
  function urlFor(base, file, bustTs) {
    var q = bustTs ? ("?t=" + bustTs) : "";
    if (/^https?:\/\//.test(base)) {
      // 绝对远程：保证以 / 结尾
      if (base.slice(-1) !== "/") base += "/";
      return base + file + q;
    }
    return base + file + q;
  }

  /* 单个文件 fetch：带 cache:no-cache、时间戳、12s 超时 */
  function fetchOne(base, file, bustTs) {
    var u = urlFor(base, file, bustTs);
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(new Error("timeout")); }, 12000);
    return fetch(u, { cache: "no-cache", signal: ctrl.signal }).then(function (r) {
      clearTimeout(timer);
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).catch(function (err) {
      clearTimeout(timer);
      err.url = u; err.file = file; throw err;
    });
  }

  /* 叠加管理草稿（仅覆盖草稿中存在的集合）。draft.updatedAt 会覆盖 DATA.draftUpdatedAt。 */
  function applyDraft() {
    var d = readDraft();
    if (!d) return false;
    var DATA = window.DATA;
    var merged = {
      cities: d.cities, pois: d.pois, exhibitions: d.exhibitions,
      transport: d.transport, hotels: d.hotels, schedules: d.schedules, version: d.version
    };
    SETS.forEach(function (k) { if (merged[k] !== undefined) DATA[k] = merged[k]; });
    DATA.source = "draft";
    DATA.draftUpdatedAt = d.updatedAt || null;
    return true;
  }

  /* 主载入：baseURL 可配置；promise.all 并发拉取任何失败会整体回退内嵌，
     但我们记录了每一项的 fetchedAt / error 以便 UI 展示（如「poi.json 拉取超时」）。 */
  function load(opts) {
    opts = opts || {};
    var DATA = window.DATA;
    var base = opts.base || getRemoteBase();
    var bust = opts.timestamp || new Date().getTime();
    if (!DATA.version) DATA.version = { version: "1.1.0", updatedAt: "2026-11-19", channel: "embedded" };
    if (!DATA.hotels) DATA.hotels = [];
    if (!DATA.schedules) DATA.schedules = [];
    DATA._fetchedAt = DATA._fetchedAt || {};
    DATA._fetchErrors = {};  /* 仅记录一次失败原因供 UI 显示，不阻塞整体回退 */

    var files = ["cities.json", "pois.json", "exhibitions.json", "transport.json", "hotels.json", "schedules.json", "version.json"];
    var labels = ["cities", "pois", "exhibitions", "transport", "hotels", "schedules", "version"];

    return Promise.all(files.map(function (f, i) {
      return fetchOne(base, f, bust).then(function (json) {
        DATA[labels[i]] = json;
        DATA._fetchedAt[labels[i]] = ts();
        DATA._fetchErrors[labels[i]] = null;
      }).catch(function (err) {
        DATA._fetchErrors[labels[i]] = err && err.message ? err.message : String(err);
        /* 保留内嵌基线，不抛错，让 Promise.all 继续 */
      });
    })).then(function () {
      /* 判断整体状态：只要有任意一项成功就算 remote；否则回退 embedded */
      var anyOk = SETS.some(function (k) { return DATA._fetchedAt[k]; });
      DATA.source = anyOk ? "remote" : (DATA.source || "embedded");
      DATA.remoteBase = base;
      if (opts.draft !== false) applyDraft();
      /* 元数据：统一写入 updatedAt（远程版本或本地） */
      DATA.lastLoadAt = ts();
      return DATA;
    });
  }

  /* 强制刷新：记下本次刷新时间戳，清掉浏览器缓存标记，reload。
     注意：浏览器 back/forward cache 仍可能复用，用 location.replace 彻底绕过。 */
  function forceReload() {
    try { sessionStorage.setItem(REFRESH_TS_KEY, String(new Date().getTime())); } catch (e) {}
    window.location.replace(window.location.pathname);
  }

  App.loader = {
    load: load,
    forceReload: forceReload,
    applyDraft: applyDraft,
    readDraft: readDraft,
    writeDraft: writeDraft,
    clearDraft: clearDraft,
    getRemoteBase: getRemoteBase,
    setRemoteBase: setRemoteBase,
    DRAFT_KEY: DRAFT_KEY,
    REMOTE_URL_KEY: REMOTE_URL_KEY,
    /* 给 Admin 模块用：直接拉一份远程 JSON（返回原始 JSON，不写入 DATA） */
    fetchRaw: function (url, timeout) {
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, timeout || 15000);
      return fetch(url, { cache: "no-cache", signal: ctrl.signal }).then(function (r) {
        clearTimeout(timer);
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      }).catch(function (err) { clearTimeout(timer); throw err; });
    }
  };
})();