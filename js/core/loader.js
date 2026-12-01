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

  /* 最近一次校验通过的云展快照：远程推送异常或拉取失败时用它兜底，
     避免展馆列表瞬间变空。快照仅存本机，不上传。 */
  var EXPO_SNAP_KEY = "chw_expo_snapshot_v1";
  function saveExpoSnapshot(list) {
    try {
      localStorage.setItem(EXPO_SNAP_KEY, JSON.stringify({ at: ts(), list: list.slice(0, 400) }));
    } catch (e) { /* 配额不足时忽略 */ }
  }
  function readExpoSnapshot() {
    try {
      var s = JSON.parse(localStorage.getItem(EXPO_SNAP_KEY) || "null");
      return s && Array.isArray(s.list) && s.list.length ? s : null;
    } catch (e) { return null; }
  }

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

  /* 数据清洗：热更新可能推入缺字段/类型错的脏记录，这里统一纠偏，
     避免下游 poi.rating.toFixed / 引擎打分崩溃导致页面空白。 */
  function sNum(v, d) { var n = parseFloat(v); return isFinite(n) ? n : d; }
  function sArr(v) { return Array.isArray(v) ? v : []; }
  function sStr(v) { return v == null ? "" : String(v); }
  function monthOk(v) { return /^\d{4}-(0[1-9]|1[0-2])$/.test(sStr(v)); }
  function safeUrl(u) {
    var s = sStr(u).trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : "";
  }
  function normUrl(u) {
    return sStr(u).trim().toLowerCase().replace(/^http:\/\//, "https://").replace(/\/+$/, "");
  }

  /* 云展清洗：补齐国内外 / 访问方式 / 官方来源字段，校验外链与月份，
     按 id 与「规范化 URL + 标题」去重。远程脏数据只丢弃单条并记录，不清空整个展馆。 */
  function sanitizeExhibitions(list) {
    var issues = { dropped: 0, fixed: 0, duplicates: 0 };
    var seenId = {}, seenKey = {}, out = [];
    list.forEach(function (e) {
      if (!e || typeof e !== "object") { issues.dropped++; return; }
      var id = sStr(e.id).trim(), title = sStr(e.title).trim(), museum = sStr(e.museum).trim();
      var url = safeUrl(e.url);
      if (!id || !title || !museum || !url) { issues.dropped++; return; }
      if (seenId[id]) { issues.duplicates++; return; }
      var key = normUrl(url) + "|" + title.toLowerCase();
      if (seenKey[key]) { issues.duplicates++; return; }
      seenId[id] = true; seenKey[key] = true;

      var overseas = e.region === "overseas";
      var access = ["online", "onsite", "hybrid"].indexOf(e.access) >= 0 ? e.access : "online";
      var launch = monthOk(e.launchDate) ? sStr(e.launchDate) : "";
      if (!launch) {
        if (monthOk(e.startDate)) launch = sStr(e.startDate);
        else if (!overseas) { launch = "2020-01"; issues.fixed++; }
        /* 海外在线馆藏通常没有上线月份：保持为空，界面显示「持续在线」，不编造日期 */
      }
      var languages = sArr(e.languages).map(function (x) { return sStr(x).trim(); }).filter(Boolean).slice(0, 6);
      if (!languages.length) languages = overseas ? ["en"] : ["zh"];
      var rec = {
        id: id,
        type: e.type === "private" ? "private" : "museum",
        title: title,
        museum: museum,
        platform: sStr(e.platform).trim() || (overseas ? "官方线上馆藏" : "官方数字展厅"),
        launchDate: launch,
        description: sStr(e.description).trim(),
        coverKey: sStr(e.coverKey).trim() || id,
        url: url,
        seedPopularity: Math.max(0, Math.round(sNum(e.seedPopularity, 10000))),
        region: overseas ? "overseas" : "domestic",
        country: sStr(e.country).trim() || (overseas ? "" : "中国"),
        countryCode: sStr(e.countryCode).trim().toUpperCase().slice(0, 2) || (overseas ? "" : "CN"),
        city: sStr(e.city).trim(),
        access: access,
        languages: languages,
        tags: sArr(e.tags).map(function (x) { return sStr(x).trim(); }).filter(Boolean).slice(0, 8),
        sourceName: sStr(e.sourceName).trim(),
        sourceUrl: safeUrl(e.sourceUrl) || url,
        verifiedAt: sStr(e.verifiedAt).trim(),
        endDate: monthOk(e.endDate) ? sStr(e.endDate) : ""
      };
      /* 国外记录缺国家时标记待补，而不是伪装成国内 */
      if (overseas && !rec.country) { rec.country = "海外"; issues.fixed++; }
      out.push(rec);
    });
    return { list: out, issues: issues };
  }

  var lastGoodExhibitions = null;
  function sanitize() {
    var D = window.DATA;
    if (!D) return;
    if (Array.isArray(D.cities)) {
      D.cities = D.cities.filter(function (c) { return c && c.id && c.name; }).map(function (c) {
        c.population = sNum(c.population, 0);
        c.areas = sArr(c.areas).filter(function (a) { return a && a.id && a.name; });
        c.tags = sArr(c.tags); return c;
      });
    }
    if (Array.isArray(D.pois)) {
      D.pois = D.pois.filter(function (p) { return p && p.id && p.name && p.cityId; }).map(function (p) {
        p.rating = sNum(p.rating, 0); p.duration = sNum(p.duration, 1);
        p.category = sStr(p.category) || "sight"; p.area = sStr(p.area);
        p.address = sStr(p.address); p.reason = sStr(p.reason);
        p.price = sStr(p.price); p.openHours = sStr(p.openHours); p.slot = sStr(p.slot);
        p.signature = sArr(p.signature); p.sources = sArr(p.sources); p.tags = sArr(p.tags);
        p.closedDays = sArr(p.closedDays).map(function (d) { return sNum(d, -1); }).filter(function (d) { return d >= 0 && d <= 6; });
        return p;
      });
    }
    ["hotels", "schedules"].forEach(function (k) {
      if (Array.isArray(D[k])) D[k] = D[k].filter(function (x) { return x && typeof x === "object"; });
    });
    if (Array.isArray(D.exhibitions)) {
      var r = sanitizeExhibitions(D.exhibitions);
      D.exhibitions = r.list;
      D._expoIssues = r.issues;
      if (!r.list.length && lastGoodExhibitions && lastGoodExhibitions.length) {
        D.exhibitions = lastGoodExhibitions.slice();
        D._expoIssues.restored = true;
      } else if (r.list.length) {
        lastGoodExhibitions = r.list.slice();
      }
    }
  }

  /* 版本比较：只有远程版本严格高于内嵌基线时才采用远程数据，
     避免旧 CDN（如尚未更新的 jsDelivr）把已部署的新数据覆盖回旧版本。 */
  function semverParts(v) {
    var p = String(v || "").split(".").map(function (x) { return parseInt(x, 10) || 0; });
    while (p.length < 3) p.push(0);
    return p;
  }
  function semverGt(a, b) {
    var x = semverParts(a), y = semverParts(b);
    for (var i = 0; i < 3; i++) { if (x[i] !== y[i]) return x[i] > y[i]; }
    return false;
  }

  /* 主载入：先取 version.json 判断是否需要拉取其余集合。
     远程不比内嵌新时直接使用内嵌基线，省流量且防止旧 CDN 回退。
     单集合失败只记录原因并保留现有数据，不阻断整体。 */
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
    DATA._remoteStale = false;

    var embeddedVersion = DATA.version && DATA.version.version;
    var rest = ["cities.json", "pois.json", "exhibitions.json", "transport.json", "hotels.json", "schedules.json"];
    var labels = ["cities", "pois", "exhibitions", "transport", "hotels", "schedules"];
    /* 记录现有可用云展，供清洗异常时兜底 */
    lastGoodExhibitions = Array.isArray(DATA.exhibitions) && DATA.exhibitions.length ? DATA.exhibitions.slice() : null;

    return fetchOne(base, "version.json", bust).then(function (remoteVer) {
      DATA._fetchedAt.version = ts();
      DATA._fetchErrors.version = null;
      var remoteV = remoteVer && remoteVer.version;
      if (!remoteV || (embeddedVersion && !semverGt(remoteV, embeddedVersion))) {
        DATA._remoteStale = !!(remoteV && embeddedVersion);
        return false;
      }
      DATA.version = remoteVer;
      return Promise.all(rest.map(function (f, i) {
        return fetchOne(base, f, bust).then(function (json) {
          DATA[labels[i]] = json;
          DATA._fetchedAt[labels[i]] = ts();
          DATA._fetchErrors[labels[i]] = null;
        }).catch(function (err) {
          DATA._fetchErrors[labels[i]] = err && err.message ? err.message : String(err);
          /* 云展拉取失败：优先用本机最近有效快照，其次保留内嵌基线 */
          if (labels[i] === "exhibitions") {
            var snap = readExpoSnapshot();
            if (snap) {
              DATA.exhibitions = snap.list;
              DATA._fetchErrors.exhibitions += "（已用 " + String(snap.at).slice(0, 10) + " 本机快照）";
            }
          }
        });
      })).then(function () { return true; });
    }).catch(function (err) {
      DATA._fetchErrors.version = err && err.message ? err.message : String(err);
      return false;
    }).then(function (applied) {
      sanitize();
      if (applied && Array.isArray(DATA.exhibitions) && DATA.exhibitions.length &&
        DATA._fetchedAt.exhibitions) saveExpoSnapshot(DATA.exhibitions);
      DATA.source = applied ? "remote" : "embedded";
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