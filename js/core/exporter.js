/* Markdown 导出与打印。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;
  var TYPE_LABEL = { transport: "交通", breakfast: "早餐", sight: "游览", lunch: "午餐", tea: "下午茶", dinner: "晚餐", night: "夜游" };
  var PACE_LABEL = { standard: "标准", relaxed: "悠闲" };
  var PREF_LABEL = { balanced: "均衡", food: "美食优先", culture: "人文优先" };

  function cell(s) { return String(s == null ? "" : s).replace(/\|/g, "\\|").replace(/\r?\n/g, " "); }

  function toMarkdown(itin) {
    var p = itin.params;
    var fromName = (window.DATA.cities.find(function (c) { return c.id === p.fromCity; }) || {}).name || p.fromCity;
    var md = [];
    md.push("# 寻味云游 · " + itin.city.name + p.days + " 日攻略");
    md.push("");
    md.push("> 出发：" + fromName + " → " + itin.city.name + " ｜ " + p.startDate + " 起 " + p.days + " 天 ｜ 节奏：" + (PACE_LABEL[p.pace] || p.pace) + " ｜ 偏好：" + (PREF_LABEL[p.preference] || p.preference));
    md.push("> 生成方式：" + (p.source === "llm" ? "大模型增强" : "内置行程引擎") + " ｜ 生成时间：" + new Date(itin.createdAt).toLocaleString("zh-CN"));
    md.push("");
    md.push("## 城际交通");
    md.push("");
    if (itin.transport.sameCity) {
      md.push("同城出行，无需城际交通。");
    } else {
      md.push("| 方式 | 时长 | 费用参考 | 备注 |");
      md.push("| --- | --- | --- | --- |");
      itin.transport.options.forEach(function (o) {
        md.push("| " + cell(o.mode) + " | " + cell(o.duration) + " | " + cell(o.cost) + " | " + cell(o.note) + " |");
      });
    }
    md.push("");
    itin.days.forEach(function (day, i) {
      md.push("## 第 " + (i + 1) + " 天 · " + day.date + " " + day.weekday + " · " + day.areaName + " · " + day.theme);
      md.push("");
      md.push("| 时间 | 活动 | 地点 | 说明 | 判断依据 |");
      md.push("| --- | --- | --- | --- | --- |");
      day.items.forEach(function (it) {
        md.push("| " + it.timeStart + "-" + (it.timeEnd || "") + " | 【" + (TYPE_LABEL[it.type] || it.type) + "】" + cell(it.title) + " | " + cell(it.location) + " | " + cell(it.note) + " | " + cell(it.basis) + " |");
      });
      md.push("");
    });
    md.push("## 出行贴士");
    md.push("");
    itin.tips.forEach(function (t) { md.push("- " + t); });
    md.push("");
    if (itin.alternates && itin.alternates.length) {
      md.push("## 备选推荐");
      md.push("");
      itin.alternates.forEach(function (a) {
        md.push("- " + a.name + "（" + (TYPE_LABEL[a.category] || { sight: "景点", food: "美食", drink: "饮品" }[a.category] || a.category) + "）— " + a.basis);
      });
      md.push("");
    }
    md.push("---");
    md.push("榜单信息为编辑整理，出行前请以各平台官方榜单为准。由「寻味云游」生成。");
    return md.join("\n");
  }

  function downloadMarkdown(itin) {
    var name = "寻味云游_" + itin.city.name + "_" + itin.params.startDate + "_" + itin.params.days + "天.md";
    U.download(name, toMarkdown(itin), "text/markdown");
  }

  function print() {
    document.body.classList.add("print-mode");
    var cleanup = function () { document.body.classList.remove("print-mode"); };
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1000);
  }

  App.exporter = { toMarkdown: toMarkdown, downloadMarkdown: downloadMarkdown, print: print };
})();