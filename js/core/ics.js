/* ICS 日历导出：VTIMEZONE Asia/Shanghai，每活动一 VEVENT，TEXT 转义 + 75 字节 UTF-8 折行。 */
(function () {
  window.App = window.App || {};
  var U = App.utils;

  function escText(s) {
    return String(s == null ? "" : s)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }
  function utf8Len(cp) { return cp < 0x80 ? 1 : cp < 0x800 ? 2 : cp < 0x10000 ? 3 : 4; }
  // RFC5545 折行：首行 ≤75 字节，续行以空格开头（空格计入 75 字节），不拆分多字节字符
  function fold(line) {
    var parts = [], cur = "", bytes = 0, limit = 75;
    for (var i = 0; i < line.length;) {
      var cp = line.codePointAt(i);
      var ch = String.fromCodePoint(cp);
      i += ch.length;
      var b = utf8Len(cp);
      if (bytes + b > limit) { parts.push(cur); cur = ch; bytes = b; limit = 74; }
      else { cur += ch; bytes += b; }
    }
    parts.push(cur);
    return parts.join("\r\n ");
  }
  function compact(dateStr, timeStr) { return dateStr.replace(/-/g, "") + "T" + timeStr.replace(":", "") + "00"; }
  function utcStamp(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }

  function build(itin) {
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Xunwei Yunyou//Itinerary Planner//CN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:" + escText("寻味云游 · " + itin.city.name + itin.params.days + "日攻略"),
      "X-WR-TIMEZONE:Asia/Shanghai",
      "BEGIN:VTIMEZONE",
      "TZID:Asia/Shanghai",
      "BEGIN:STANDARD",
      "DTSTART:19700101T000000",
      "TZOFFSETFROM:+0800",
      "TZOFFSETTO:+0800",
      "TZNAME:CST",
      "END:STANDARD",
      "END:VTIMEZONE"
    ];
    var stamp = utcStamp(new Date());
    itin.days.forEach(function (day, di) {
      day.items.forEach(function (item, ii) {
        var desc = [item.note, item.basis ? "判断依据：" + item.basis : ""].filter(Boolean).join("\n");
        lines.push(
          "BEGIN:VEVENT",
          "UID:" + itin.id + "_d" + di + "_i" + ii + "@xunwei-yunyou.local",
          "DTSTAMP:" + stamp,
          "DTSTART;TZID=Asia/Shanghai:" + compact(day.date, item.timeStart),
          "DTEND;TZID=Asia/Shanghai:" + compact(day.date, item.timeEnd || item.timeStart),
          "SUMMARY:" + escText("[" + itin.city.name + " D" + (di + 1) + "] " + item.title),
          "LOCATION:" + escText(item.location || ""),
          "DESCRIPTION:" + escText(desc),
          "END:VEVENT"
        );
      });
    });
    lines.push("END:VCALENDAR");
    return lines.map(fold).join("\r\n") + "\r\n";
  }

  function download(itin) {
    var name = "寻味云游_" + itin.city.name + "_" + itin.params.startDate + "_" + itin.params.days + "天.ics";
    U.download(name, build(itin), "text/calendar");
  }

  App.ics = { build: build, download: download };
})();