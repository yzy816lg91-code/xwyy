/* localStorage 封装，键带 _v1 后缀。file:// 下 localStorage 可用。 */
(function () {
  window.App = window.App || {};
  var KEYS = {
    expo: "chw_expo_clicks_v1",
    expoLog: "chw_expo_log_v1",
    history: "chw_history_v1",
    llm: "chw_llm_v1",
    prefs: "chw_prefs_v1",
    behavior: "chw_behavior_v1",
    favs: "chw_favs_v1"
  };
  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 隐私模式等忽略 */ }
  }
  App.store = {
    getExpoClicks: function () { return read(KEYS.expo, {}); },
    addExpoClick: function (id) {
      var m = read(KEYS.expo, {});
      m[id] = (m[id] || 0) + 1;
      write(KEYS.expo, m);
      var log = read(KEYS.expoLog, []);
      log.push({ id: id, t: Date.now() });
      if (log.length > 500) log = log.slice(-500);
      write(KEYS.expoLog, log);
      return m[id];
    },
    getExpoLog: function () { return read(KEYS.expoLog, []); },
    /* 覆盖写入云展浏览日志：供数据健康中心清理已下架展览的孤立记录。 */
    setExpoLog: function (log) { write(KEYS.expoLog, Array.isArray(log) ? log.slice(-500) : []); },
    getHistory: function () { return read(KEYS.history, []); },
    addHistory: function (item) {
      var list = read(KEYS.history, []);
      list.unshift(item);
      if (list.length > 10) list = list.slice(0, 10);
      write(KEYS.history, list);
      return list;
    },
    getLLM: function () { return read(KEYS.llm, { enabled: false, baseURL: "https://api.deepseek.com/v1", apiKey: "", model: "deepseek-chat" }); },
    setLLM: function (cfg) { write(KEYS.llm, cfg); },
    clearLLM: function () { write(KEYS.llm, { enabled: false, baseURL: "https://api.deepseek.com/v1", apiKey: "", model: "deepseek-chat" }); },
    getPrefs: function () { return read(KEYS.prefs, { cloudSort: "pop" }); },
    setPrefs: function (p) { write(KEYS.prefs, Object.assign(read(KEYS.prefs, {}), p)); },
    /* 行为学习：记录用户点击/生成攻略时浏览的 POI 类别与标签，用于"智能学习"偏好。 */
    getBehavior: function () { return read(KEYS.behavior, { cat: {}, tag: {}, city: {}, niche: 0, night: 0 }); },
    trackPoi: function (poi) {
      if (!poi) return;
      var b = read(KEYS.behavior, { cat: {}, tag: {}, city: {}, niche: 0, night: 0 });
      b.cat[poi.category] = (b.cat[poi.category] || 0) + 1;
      (poi.tags || []).forEach(function (t) { b.tag[t] = (b.tag[t] || 0) + 1; });
      b.city[poi.cityId] = (b.city[poi.cityId] || 0) + 1;
      if (poi.isNew || poi.isNiche) b.niche = (b.niche || 0) + 1;
      if (poi.slot === "night" || (poi.tags || []).indexOf("夜景") >= 0) b.night = (b.night || 0) + 1;
      write(KEYS.behavior, b);
    },
    /* 由行为计数推断主导偏好；样本不足时返回 balanced。 */
    learnedPref: function () {
      var b = read(KEYS.behavior, { cat: {}, tag: {}, niche: 0, night: 0 });
      var t = b.tag || {};
      var scores = {
        food: (b.cat.food || 0) * 2,
        culture: (t["博物馆"] || 0) + (t["古迹"] || 0) + (t["世界遗产"] || 0) + (t["园林"] || 0),
        night: (b.night || 0) * 2,
        cafe: (b.cat.drink || 0) * 2,
        niche: (b.niche || 0) * 2
      };
      var best = "balanced", bv = 0;
      Object.keys(scores).forEach(function (k) { if (scores[k] > bv) { bv = scores[k]; best = k; } });
      return bv >= 3 ? best : "balanced";
    },
    clearBehavior: function () { write(KEYS.behavior, { cat: {}, tag: {}, city: {}, niche: 0, night: 0 }); },
    /* 感兴趣收藏：可添加 / 取消，持久化到本机。 */
    getFavorites: function () { return read(KEYS.favs, {}); },
    isFavorite: function (id) { return !!read(KEYS.favs, {})[id]; },
    toggleFavorite: function (id) {
      var m = read(KEYS.favs, {});
      var on;
      if (m[id]) { delete m[id]; on = false; } else { m[id] = Date.now(); on = true; }
      write(KEYS.favs, m);
      return on;
    },
    /* 整体替换收藏表：用于收藏备份导入与失效项清理，避免逐条 toggle 的副作用。 */
    setFavorites: function (m) { write(KEYS.favs, m && typeof m === "object" ? m : {}); },
    favoriteIds: function () {
      var m = read(KEYS.favs, {});
      return Object.keys(m).sort(function (a, b) { return m[b] - m[a]; });
    }
  };
})();
