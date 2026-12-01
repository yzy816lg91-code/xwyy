/* 内嵌版本基线：与 data/version.json 保持同步（由 scripts/self_optimize.py 校验/重生成）。
   loader 用它判断远程版本是否真的更新，避免旧 CDN 数据把新部署覆盖回旧版本。 */
(function () {
  window.DATA = window.DATA || {};
  window.DATA.version = {
    "version": "1.6.0",
    "updatedAt": "2026-12-01",
    "channel": "embedded",
    "counts": {
      "cities": 338,
      "pois": 1778,
      "hotels": 1273,
      "schedules": 475,
      "exhibitions": 56
    }
  };
})();
