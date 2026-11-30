/* 通用工具：DOM、日期、转义、防抖、下载。 */
(function () {
  window.App = window.App || {};
  var WEEK = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function debounce(fn, ms) {
    var t;
    return function () {
      var args = arguments, ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, ms);
    };
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function parseDate(str) {
    var p = String(str).split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function fmtDate(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function todayStr() { return fmtDate(new Date()); }
  function addDays(str, n) {
    var d = parseDate(str);
    d.setDate(d.getDate() + n);
    return fmtDate(d);
  }
  function weekday(str) { return WEEK[parseDate(str).getDay()]; }
  function weekdayNum(str) { return parseDate(str).getDay(); } // 0=周日,1=周一
  function download(filename, content, mime) {
    var blob = new Blob([content], { type: (mime || "text/plain") + ";charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 100);
  }
  // 创建元素：h("div", {class:"x", onclick:fn}, [children|string])
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") el.className = attrs[k];
      else if (k === "html") el.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on" && typeof attrs[k] === "function") el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] != null) el.setAttribute(k, attrs[k]);
    });
    if (children != null) {
      (Array.isArray(children) ? children : [children]).forEach(function (c) {
        if (c == null) return;
        el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    }
    return el;
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function fmtPop(n) { return n >= 10000 ? (n / 10000).toFixed(1) + "万" : String(n); }

  /* 交通预订外链：高铁/火车 → 12306 + 携程火车票；飞机 → 携程机票 + 对应航司官网。
     所有班次均为参考，链接供用户查询实时班次与购票。 */
  var AIRLINES = {
    CA: { name: "中国国航", url: "https://www.airchina.com.cn/" },
    MU: { name: "东方航空", url: "https://www.ceair.com/" },
    CZ: { name: "南方航空", url: "https://www.csair.com/" },
    HU: { name: "海南航空", url: "https://www.hainanairlines.com/" },
    "3U": { name: "四川航空", url: "https://www.sichuanair.com/" },
    ZH: { name: "深圳航空", url: "https://www.shenzhenair.com/" },
    MF: { name: "厦门航空", url: "https://www.xiamenair.com/" },
    SC: { name: "山东航空", url: "https://www.shandongair.com.cn/" },
    FM: { name: "上海航空", url: "https://www.shanghai-air.com/" },
    KN: { name: "中国联航", url: "https://www.flycua.com/" },
    GJ: { name: "长龙航空", url: "https://www.loongair.cn/" },
    "9C": { name: "春秋航空", url: "https://www.spring-airlines.com/" },
    HO: { name: "吉祥航空", url: "https://www.juneyaoair.com/" }
  };
  function isAirMode(mode, no) {
    if (/飞机|航班|航空|邮轮/.test(mode || "")) return true;
    return /^[A-Z0-9]{2}\d{3,4}$/.test(String(no || "").trim());
  }
  function bookingLinks(mode, no) {
    var links = [];
    if (isAirMode(mode, no)) {
      links.push({ text: "携程机票", url: "https://flights.ctrip.com/" });
      var code = String(no || "").trim().match(/^([A-Z0-9]{2})\d/);
      var al = code && AIRLINES[code[1]];
      if (al) links.push({ text: al.name + "官网", url: al.url });
    } else if (/汽车|客运|大巴/.test(mode || "")) {
      links.push({ text: "携程汽车票", url: "https://bus.ctrip.com/" });
    } else {
      links.push({ text: "12306", url: "https://www.12306.cn/index/" });
      links.push({ text: "携程火车票", url: "https://trains.ctrip.com/" });
    }
    return links;
  }

  App.utils = {
    esc: esc, debounce: debounce, h: h, download: download, clamp: clamp, fmtPop: fmtPop,
    parseDate: parseDate, fmtDate: fmtDate, todayStr: todayStr, addDays: addDays,
    weekday: weekday, weekdayNum: weekdayNum, bookingLinks: bookingLinks, isAirMode: isAirMode
  };
})();
