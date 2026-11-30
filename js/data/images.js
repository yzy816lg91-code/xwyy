/* 图片 key → 本地文件为主源（assets/img/{key}.jpg），远程生成 URL 仅作 onerror 二级兜底。 */
(function () {
  window.DATA = window.DATA || {};
  var BASE = "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image";
  var STYLE = ", flat vector travel illustration, warm lighting, no text no watermark";
  function img(prompt, size) {
    return BASE + "?prompt=" + encodeURIComponent(prompt + STYLE) + "&image_size=" + size;
  }
  var KEYS = [
    "city_beijing", "city_shanghai", "city_chengdu", "city_chongqing", "city_xian",
    "city_hangzhou", "city_nanjing", "city_changsha", "city_guangzhou", "city_suzhou", "city_tianjin",
    "expo_gugong", "expo_dunhuang", "expo_guobo", "expo_bmy", "expo_shangbo",
    "expo_cangjing", "expo_hunan", "expo_sanxingdui", "expo_nanbo", "expo_henan",
    "expo_today", "expo_mwoods", "expo_long", "expo_aurora", "expo_aranya",
    "expo_sxhm", "expo_hebei", "expo_shandong", "expo_liaoning", "expo_xinjiang",
    "expo_neimeng", "expo_tianjin", "expo_namoc", "expo_yinxu", "expo_sanxia",
    "expo_jinsha", "expo_liangzhu", "expo_suzhou", "expo_anhui", "expo_fujian",
    "expo_jiangxi", "expo_hbmoa", "expo_gdmoa", "expo_zjam", "expo_psa",
    "default_cover"
  ];
  var local = {}, remote = {};
  KEYS.forEach(function (k) { local[k] = "assets/img/" + k + ".jpg"; });
  remote.city_beijing = img("Beijing Forbidden City golden rooftops and hutong streets, red walls, autumn ginkgo trees", "landscape_16_9");
  remote.city_shanghai = img("Shanghai Bund skyline with Oriental Pearl Tower, Huangpu river, French plane trees", "landscape_16_9");
  remote.city_chengdu = img("Chengdu giant panda eating bamboo, traditional teahouse, snowy mountains in background", "landscape_16_9");
  remote.city_chongqing = img("Chongqing Hongyadong stilted houses at night, mountain city, river bridges, neon lights", "landscape_16_9");
  remote.city_xian = img("Xi'an ancient city wall and Big Wild Goose Pagoda at dusk, Tang dynasty lanterns", "landscape_16_9");
  remote.city_hangzhou = img("Hangzhou West Lake with Leifeng pagoda, misty mountains, lotus flowers, traditional boat", "landscape_16_9");
  remote.city_nanjing = img("Nanjing Qinhuai river at night, Confucius temple, red lanterns, plane tree avenue", "landscape_16_9");
  remote.city_changsha = img("Changsha Orange Isle head statue, Xiang river, modern city skyline at dusk", "landscape_16_9");
  remote.city_guangzhou = img("Guangzhou Canton Tower and Pearl River night cruise, dim sum tea house foreground", "landscape_16_9");
  remote.city_tianjin = img("Tianjin Five Great Avenues European villas, Tianjin Eye ferris wheel and Haihe river, plane trees, warm afternoon light", "landscape_16_9");
  remote.city_suzhou = img("Suzhou classical garden with moon gate, canal, white walls black tiles, pingtan stage", "landscape_16_9");
  remote.expo_gugong = img("Forbidden City palace panorama aerial view, golden roofs, vermilion walls, symmetrical courtyards", "landscape_4_3");
  remote.expo_dunhuang = img("Dunhuang Mogao caves murals, flying apsaras, desert cliffs, Buddhist art", "landscape_4_3");
  remote.expo_guobo = img("National Museum of China grand hall, ancient bronze ding vessels exhibition", "landscape_4_3");
  remote.expo_bmy = img("Terracotta warriors army pits, rows of clay soldiers, museum interior lighting", "landscape_4_3");
  remote.expo_shangbo = img("Shanghai Museum bronze and ceramic gallery, elegant display cases, soft lighting", "landscape_4_3");
  remote.expo_cangjing = img("Dunhuang Library Cave digital experience, ancient manuscripts, immersive projection light", "landscape_4_3");
  remote.expo_hunan = img("Hunan Museum Mawangdui Han tomb artifacts, silk banners, lacquerware display", "landscape_4_3");
  remote.expo_sanxingdui = img("Sanxingdui bronze masks and sacred tree, mysterious ancient Shu civilization", "landscape_4_3");
  remote.expo_nanbo = img("Nanjing Museum digital gallery, Republic of China street immersive scene", "landscape_4_3");
  remote.expo_henan = img("Henan Museum bronze ware and jade artifacts, Central Plains civilization display", "landscape_4_3");
  remote.expo_today = img("Today Art Museum virtual 3D gallery, digital panorama exhibition hall, modern white cube space", "landscape_4_3");
  remote.expo_mwoods = img("M WOODS museum Beijing, minimalist contemporary art gallery, video art installation, soft lighting", "landscape_4_3");
  remote.expo_long = img("Long Museum West Bund Shanghai, industrial concrete vault gallery, contemporary Chinese art exhibition, dramatic arches", "landscape_4_3");
  remote.expo_aurora = img("Aurora Museum Shanghai, Buddhist stone sculptures and jade artifacts in elegant display cases, warm gallery lighting", "landscape_4_3");
  remote.expo_aranya = img("Aranya Art Center Qinhuangdao, seaside raw concrete architecture, contemporary solo exhibition, ocean horizon", "landscape_4_3");
  remote.expo_sxhm = img("Shaanxi History Museum Tang dynasty mural gallery, ancient bronze and gold artifacts, grand museum hall", "landscape_4_3");
  remote.expo_hebei = img("Hebei Museum revolutionary history exhibition hall, red theme display, historic artifacts", "landscape_4_3");
  remote.expo_shandong = img("Shandong Museum Confucius culture exhibition, ancient ritual bronze vessels, elegant hall", "landscape_4_3");
  remote.expo_liaoning = img("Liaoning Provincial Museum exhibition hall, traditional Chinese family culture display, calligraphy scrolls", "landscape_4_3");
  remote.expo_xinjiang = img("Xinjiang Museum Silk Road artifacts, ancient textiles and desert relics, museum display cases", "landscape_4_3");
  remote.expo_neimeng = img("Inner Mongolia Museum grassland culture exhibition, Mongolian artifacts, modern museum interior", "landscape_4_3");
  remote.expo_tianjin = img("Tianjin Museum historical exhibition hall, old city maps and porcelain, warm lighting", "landscape_4_3");
  remote.expo_namoc = img("National Art Museum of China grand exhibition hall, Chinese ink landscape paintings on walls", "landscape_4_3");
  remote.expo_yinxu = img("Yinxu Museum bronze ding vessels and oracle bone inscriptions display, Shang dynasty artifacts", "landscape_4_3");
  remote.expo_sanxia = img("Chongqing Three Gorges Museum hall, Yangtze river culture exhibition, stilted house models", "landscape_4_3");
  remote.expo_jinsha = img("Jinsha Site Museum Sun Bird gold ornament, ancient ivory relics, circular exhibition hall", "landscape_4_3");
  remote.expo_liangzhu = img("Liangzhu Museum jade cong artifacts, neolithic civilization exhibition, elegant green lighting", "landscape_4_3");
  remote.expo_suzhou = img("Suzhou Museum modern geometry architecture with white walls and grey tiles, indoor garden pond", "landscape_4_3");
  remote.expo_anhui = img("Anhui Museum Mawangdui Han dynasty silk banners and lacquerware exhibition", "landscape_4_3");
  remote.expo_fujian = img("Fujian Museum lotus culture exhibition hall, elegant lotus art display, serene lighting", "landscape_4_3");
  remote.expo_jiangxi = img("Jiangxi Provincial Museum Haihunhou gold and bronze artifacts, porcelain gallery", "landscape_4_3");
  remote.expo_hbmoa = img("Hubei Museum of Art modern art gallery, colorful contemporary paintings, spacious hall", "landscape_4_3");
  remote.expo_gdmoa = img("Guangdong Museum of Art contemporary sculpture and Lingnan paintings, bright white gallery", "landscape_4_3");
  remote.expo_zjam = img("Zhejiang Art Museum mythical shanhaijing themed contemporary art installation, digital projection", "landscape_4_3");
  remote.expo_psa = img("Power Station of Art Shanghai industrial chimney and contemporary art biennale installation, vast turbine hall", "landscape_4_3");
  remote.default_cover = img("Chinese museum exhibition hall, elegant artifacts display, warm ambient light", "square_hd");
  window.DATA.images = local;
  window.DATA.imagesRemote = remote;
})();