# -*- coding: utf-8 -*-
"""扩充城市、POI、酒店与交通数据，并同步 JSON 和内嵌 JS。

用法：py scripts/expand_data.py

只新增缺失记录，不修改已有业务数据；重复执行不会重复追加。
"""
from __future__ import print_function

import copy
import io
import json
import os
import re
import sys
import tempfile
from collections import Counter, defaultdict
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")
JS_DIR = os.path.join(ROOT, "js", "data")
TARGET_POIS = {"sight": 4, "food": 4, "drink": 2}
TARGET_HOTELS = {"economy": 2, "comfort": 2, "upscale": 2, "luxury": 2}
CURRENT_YEAR = date.today().year


# 每行：城市 id | 补充景点（分号分隔） | 补充地方风味（分号分隔）。
# 清单刻意避开各城市已有名称；稀疏地区提供三项，保证按分类补足。
GUIDE_TEXT = r"""
# 河北
shijiazhuang|西柏坡;赵州桥|金凤扒鸡;正定缸炉烧饼
tangshan|唐山南湖旅游景区;滦州古城|唐山棋子烧饼;迁西板栗
qinhuangdao|祖山风景区;秦皇岛野生动物园|秦皇岛浑锅;杨肠子火腿
handan|娲皇宫;响堂山石窟|大名二毛烧鸡;武安拉面
xingtai|崆山白云洞;天河山|黑家饺子;内丘挂汁肉
baoding|野三坡;狼牙山|保定牛肉罩饼;定州焖子
zhangjiakou|张北草原天路;暖泉古镇|蔚县黄糕;怀安豆腐皮
chengde|金山岭长城;木兰围场|承德荞面饸饹;承德驴打滚
cangzhou|南大港湿地;河间府署|沧州羊肠汤;泊头老豆腐
langfang|胜芳古镇;大厂民族宫|三河熏鸡;固安炖吊子
hengshui|武强年画博物馆;宝云寺|饶阳豆腐脑;深州蜜桃
# 山西
taiyuan|双塔寺;晋阳古城考古博物馆|太原过油肉;认一力蒸饺
datong|华严寺;大同古城墙|大同羊杂;百花烧麦
yangquan|大汖古村;平定冠山|阳泉压饼;盂县桃仁月饼
changzhi|通天峡;黄崖洞|长子炒饼;沁县干馍
jincheng|珏山;司徒小镇|晋城十大碗;晋城馔面
shuozhou|杀虎口;广武长城|朔州烫面饺;应县凉粉
jinzhong|绵山;王家大院|榆次灌肠;寿阳豆腐干
yuncheng|永乐宫;普救寺|运城大盘鸡;稷山麻花
xinzhou|芦芽山;老牛湾|神池月饼;原平锅魁
linfen|云丘山;尧庙|翼城生炒面;曲沃羊汤
lvliang|北武当山;庞泉沟|临县大烩菜;孝义火烧
# 内蒙古
huhehaote|昭君博物院;将军衙署博物院|托县炖鱼;和林炖羊肉
baotou|北方兵器城;美岱召|固阳莜面;达茂手把肉
wuhai|甘德尔山;当代中国书法艺术馆|乌海葡萄;乌海炖羊肉
chifeng|玉龙沙湖;辽上京遗址|赤峰小米;敖汉拨面
tongliao|库伦三大寺;珠日河草原|库伦荞面;奈曼小米
eerduosi|康巴什旅游区;准格尔黄河大峡谷|准格尔碗托;阿尔巴斯炖羊肉
hulunbeier|额尔古纳湿地;敖鲁古雅使鹿部落|扎兰屯沙果;根河蓝莓
bayannaoer|三盛公水利枢纽;河套文化博物院|五原灯笼红香瓜;杭锦后旗肉焙子
wulanchabu|乌兰哈达火山地质公园;苏木山|卓资山熏鸡;四子王旗手把肉
xingan|成吉思汗庙;乌兰毛都草原;阿尔山五里泉|兴安盟大米;阿尔山野菜;乌兰浩特蒙古馅饼
xilingol|元上都遗址;贝子庙;锡林浩特平顶山|正蓝旗奶豆腐;锡林郭勒石头烤肉;酸马奶
alxa|巴丹吉林沙漠;贺兰山广宗寺;居延海|阿拉善驼肉馅饼;苁蓉炖羊肉;沙葱
# 甘肃
lanzhou|白塔山公园;五泉山公园|兰州灰豆子;兰州甜醅子
jiayuguan|长城第一墩;新城魏晋墓|嘉峪关酿皮;嘉峪关炮仗面
jinchang|紫金花海;永昌钟鼓楼|永昌面皮;金昌灰香豆
baiyin|白银火焰山国家矿山公园;永泰古城|会宁杂粮饭;景泰五佛豆腐
tianshui|仙人崖;南郭寺|天水浆水面;天水杂烩
wuwei|天梯山石窟;鸠摩罗什寺|凉州行面;民勤蜜瓜
zhangye|平山湖大峡谷;马蹄寺|张掖牛肉小饭;张掖炒炮
pingliang|柳湖公园;云崖寺|平凉饸饹面;庄浪暖锅
jiuquan|阳关遗址;玉门关|敦煌臊子面;酒泉糊锅
qingyang|南梁革命纪念馆;庆阳市博物馆|庆阳土暖锅;镇原糖油饼
dingxi|李家龙宫;贵清山|定西宽粉;岷县点心
longnan|西狭颂;文县天池|成县馄饨;宕昌红军锅盔
linxia|松鸣岩;刘家峡水库|临夏酿皮;东乡土豆片
gannan|郎木寺;桑科草原|酥油糌粑;迭部藏香猪
# 青海
xining|青海省博物馆;南山公园|西宁尕面片;西宁甜醅
haidong|柳湾彩陶博物馆;喇家遗址|青海拉面;海东狗浇尿
haibei|金银滩草原;卓尔山|门源奶皮;祁连黄蘑菇
huangnan|热贡艺术博物馆;郭麻日古堡|黄南酸奶;同仁蕨麻米饭
hainanzhou|贵德黄河清国家湿地公园;日月山|贵德软儿梨;共和牦牛酸奶
guoluo|班玛红军沟;玛多黄河源;拉加寺|果洛藏包;果洛蕨麻米饭;果洛牦牛酸奶
yushu|文成公主庙;结古寺;三江源纪念碑|玉树藏包;玉树糌粑;玉树牦牛酸奶
haixi|乌素特水上雅丹;大柴旦翡翠湖|海西炕锅羊肉;德令哈糌粑
# 新疆
urumqi|红山公园;水磨沟风景区|新疆抓饭;米肠子面肺子
kelamayi|独山子大峡谷;克拉玛依河景区|克拉玛依凉皮;乌尔禾抓饭
tulufan|坎儿井民俗园;火焰山|吐鲁番葡萄干;托克逊黑羊肉
hami|巴里坤古城;东天山景区|巴里坤油酥馍;哈密大枣
akesu|温宿大峡谷;刀郎部落|新和卤鸽;拜城油鸡
kashi|香妃园;帕米尔高原旅游区|喀什鸽子汤;莎车烤鸽子
hetian|和田团城;和田博物馆;千里葡萄长廊|和田大枣;和田玫瑰花酱;和田库麦其
tacheng|巴尔鲁克山;小白杨哨所|塔城包尔萨克;乌苏酸菜鸡
aletai|禾木村;白哈巴村|阿勒泰奶疙瘩;富蕴黑加仑
changji|江布拉克;木垒胡杨林|奇台拌面;呼图壁奶皮子
boertala|阿拉山口国门;温泉县圣泉景区|精河枸杞;博乐馕坑肉
bayinguoleng|罗布人村寨;轮台塔里木胡杨林|尉犁烤全羊;焉耆辣皮子拌面
kezilesu|阿图什天门;奥依塔克冰川公园;布伦口白沙湖|阿图什无花果;柯尔克孜馕;克州牦牛酸奶
yili|霍城薰衣草庄园;果子沟大桥|伊犁纳仁;锡伯族大饼
# 辽宁
shenyang|张氏帅府;九一八历史博物馆|沈阳鸡架;西塔大冷面
dalian|星海广场;棒棰岛|大连焖子;海菜包子
anshan|鞍钢博物馆;二一九公园|岫岩羊汤;台安炖大鹅
fushun|萨尔浒风景区;抚顺战犯管理所旧址|清原乱炒;抚顺小香肠
benxi|五女山;铁刹山|本溪烤豆腐皮;桓仁大榛子
dandong|凤凰山;抗美援朝纪念馆|丹东草莓;东港梭子蟹
jinzhou|北普陀山;奉国寺|锦州烀饼;凌海豆腐
yingkou|山海广场;仙人岛|盖州小串;大石桥汤池羊汤
fuxin|查海遗址;海州露天矿国家矿山公园|彰武手把肉;阜新喇嘛糕
liaoyang|东京城遗址;辽阳博物馆|辽阳塔糖;弓长岭羊汤
panjin|辽河碑林;广厦艺术街|盘锦碱地柿子;盘锦蒲笋炒肉
tieling|龙首山;莲花湿地|开原榛子;昌图亮中桥干豆腐
chaoyang|朝阳鸟化石国家地质公园;朝阳凤凰山|凌源烧鸡;建平芝麻香瓜
huludao|九门口长城;觉华岛|绥中白梨;虹螺岘干豆腐
# 吉林
changchun|长影旧址博物馆;这有山|长春炒粉;真不同酱菜
jilin|北山公园;吉林市博物馆|吉林白肉血肠;松花湖鱼宴
siping|伊通满族博物馆;山门风景区|伊通烧鸽子;双辽花生
liaoyuan|辽源矿工墓陈列馆;侵华日军辽源高级战俘营旧址|辽源麻辣面;东辽黑猪
tonghua|靖宇陵园;鸭绿江国境铁路大桥|集安鸭绿江鲤鱼;柳河大米
baishan|讷殷古城;露水河国家森林公园|抚松人参鸡汤;临江江鱼
songyuan|龙华寺;哈达山|前郭尔罗斯馅饼;乾安黄小米
baicheng|白城市博物馆;嫩江湾国家湿地公园|镇赉嫩江鱼;洮南香瓜
yanbian|防川风景区;六鼎山文化旅游区|延吉米肠;龙井辣白菜
# 黑龙江
harbin|中央大街;东北虎林园|哈尔滨锅包肉;得莫利炖鱼
qiqihar|明月岛;黑龙江督军署|泰来大米;讷河马铃薯
jixi|珍宝岛;乌苏里江虎头段|鸡西刀削面;密山烤冷面
hegang|龙江三峡;太平沟古镇;鹤岗市博物馆|鹤岗小串;萝北江鱼;绥滨大米
shuangyashan|七星山国家森林公园;挹娄文化风情园;千鸟湖旅游度假区|宝清红小豆;饶河塔拉哈;双鸭山杀猪菜
daqing|龙凤湿地;大庆博物馆|杜尔伯特手把肉;肇源江鱼
yichun_hlj|金山鹿苑;嘉荫恐龙国家地质公园|铁力炖林蛙;嘉荫江鱼
jiamusi|佳木斯沿江公园;赫哲族民俗村|佳木斯拌面;同江赫哲族鱼宴
qitaihe|西大圈国家森林公园;勃利密塞;七台河市博物馆|勃利热面;勃利蓝靛果;茄子河炖笨鸡
mudanjiang|横道河子俄罗斯风情小镇;威虎山影视城|林口大鹅;宁安响水大米
heihe|黑龙江大桥观光区;黑河知青博物馆|五大连池矿泉鱼;嫩江马肉干
suihua|金龟山庄;兰西黄崖子关东民俗村|肇东小饼;海伦富硒大米
daxinganling|北红村;九曲十八弯;呼玛鹿鼎山|大兴安岭蓝莓;漠河炖江鱼;呼玛河鱼
# 江苏
wuxi|惠山古镇;东林书院|无锡酱排骨;无锡玉兰饼
xuzhou|龟山汉墓;窑湾古镇|徐州地锅鸡;徐州烙馍
changzhou|青果巷;淹城春秋乐园|常州大麻糕;溧阳扎肝
nantong|南通博物苑;水绘园|如皋董糖;海门羊肉
lianyungang|海上云台山;孔望山|灌云豆丹;板浦凉粉
huaian|淮安府署;里运河文化长廊|淮扬狮子头;盱眙龙虾
yancheng|大纵湖;条子泥|盐城八大碗;东台鱼汤面
yangzhou|大明寺;中国大运河博物馆|扬州炒饭;大煮干丝
zhenjiang|北固山;茅山|镇江肴肉;东乡羊肉
taizhou_js|梅兰芳纪念馆;口岸雕花楼|泰州干丝;黄桥烧饼
suqian|骆马湖;皂河龙运城|泗洪大闸蟹;宿迁乾隆贡酥
# 浙江
ningbo|宁波博物院;东钱湖|宁波汤圆;红膏炝蟹
wenzhou|南麂列岛;刘伯温故里|温州鱼丸;温州糯米饭
jiaxing|西塘古镇;月河历史街区|嘉兴粽子;平湖糟蛋
huzhou|太湖龙之梦乐园;下渚湖湿地|安吉百笋宴;长兴干挑面
shaoxing|沈园;柯岩风景区|绍兴臭豆腐;梅干菜扣肉
jinhua|诸葛八卦村;武义牛头山|东阳沃面;义乌东河肉饼
quzhou|孔氏南宗家庙;龙游石窟|衢州三头一掌;开化气糕
zhoushan|东极岛;嵊泗列岛|舟山带鱼;舟山黄鱼鲞
taizhou_zj|国清寺;紫阳古街|临海麦虾;温岭嵌糕
lishui|云和梯田;遂昌金矿国家矿山公园|丽水泡精肉;龙泉香菇
# 安徽
hefei|包公园;渡江战役纪念馆|李鸿章大杂烩;肥西老母鸡汤
wuhu|赭山公园;芜湖市博物馆|芜湖虾籽面;芜湖红皮鸭子
bengbu|蚌埠市博物馆;张公山公园|蚌埠烧饼夹里脊;沱湖螃蟹
huainan|茅仙洞;安徽楚文化博物馆|寿县大救驾;凤台羊肉汤
maanshan|李白文化园;濮塘风景区|采石矶茶干;含山老鹅汤
huaibei|淮北市博物馆;临涣古镇|淮北烫面;濉溪酱包瓜
tongling|浮山;铜陵市博物馆|铜陵白姜;大通茶干
anqing|振风塔;桐城六尺巷|安庆鸡汤泡炒米;山粉圆子烧肉
huangshan|徽州古城;呈坎|黄山臭鳜鱼;黄山毛豆腐
chuzhou|明皇陵;吴敬梓纪念馆|琅琊酥糖;全椒马厂酥笏牌
fuyang|阜阳生态乐园;管仲老街|阜南卤鲫鱼;临泉芥菜
suzhou_ah|宿州博物馆;砀山梨树王风景区|萧县羊肉汤;灵璧霸王别姬
luan|皖西博物馆;独山革命旧址群|霍山石斛炖鸡;金寨红豆腐
bozhou|南京巷钱庄;华祖庵|涡阳干扣面;蒙城油酥烧饼
chizhou|牯牛降;平天湖|东至米饺;石台一品锅
xuancheng|查济古村;桃花潭|水阳三宝;宁国山核桃
# 福建
fuzhou|福建博物院;烟台山历史风貌区|佛跳墙;福州肉燕
xiamen|集美学村;厦门园林植物园|厦门海蛎煎;厦门姜母鸭
putian|莆田南少林寺;九鲤湖|兴化米粉;莆田温汤羊肉
sanming|永安桃源洞;宁化客家祖地|沙县扁肉;沙县拌面
quanzhou|洛阳桥;泉州海外交通史博物馆|泉州姜母鸭;泉州土笋冻
zhangzhou|东山岛;埭美古村|漳州四果汤;漳州猫仔粥
nanping|和平古镇;考亭书院|建瓯光饼;顺昌灌蛋
longyan|长汀古城;冠豸山|连城白鸭;龙岩清汤粉
ningde|三都澳;杨家溪|宁德大黄鱼;穆阳线面
# 江西
nanchang|海昏侯国遗址博物馆;梅岭|藜蒿炒腊肉;南昌米粉肉
jingdezhen|景德镇中国陶瓷博物馆;瑶里古镇|景德镇碱水粑;瓷泥煨鸡
pingxiang|杨岐山孽龙洞;秋收起义广场|萍乡小炒肉;芦溪搓菜
jiujiang|浔阳楼;庐山西海|修水哨子;都昌豆参
xinyu|抱石公园;罗坊会议纪念馆|新余炒粉;新余蜜桔
yingtan|贵溪象山书院;鹰潭公园|天师板栗;贵溪捺菜
ganzhou|郁孤台;八境台|赣南小炒鱼;宁都三杯鸡
jian|渼陂古村;钓源古村|吉安炒粉;永新血鸭
yichun_jx|阁皂山;三爪仑|万载剁肉;丰城冻米糖
fuzhou_jx|文昌里;王安石纪念馆|临川菜梗;南丰水粉
shangrao|龟峰;鄱阳湖国家湿地公园|上饶鸡腿;婺源糊豆腐
# 山东
jinan|大明湖;千佛山|济南油旋;奶汤蒲菜
qingdao|栈桥;八大关|流亭猪蹄;青岛锅贴
zibo|中国陶瓷琉璃馆;潭溪山|博山菜;博山豆腐箱
zaozhuang|铁道游击队纪念园;冠世榴园|滕州大肉手擀面;山亭火樱桃
dongying|孙子文化园;东营市历史博物馆|利津水煎包;孤岛鲜鱼汤
yantai|长岛;养马岛|福山大面;烟台苹果
weifang|青州古城;杨家埠民间艺术大观园|高密炉包;诸城辣丝子
jining|微山湖旅游区;水泊梁山|曲阜熏豆腐;微山湖漂汤鱼丸
taian|新甫山;东平湖|泰山三美;范镇火烧
weihai|华夏城;那香海|乳山牡蛎;文登花饽饽
rizhao|五莲山;浮来山|莒县全羊汤;涛雒羊肉面条
linyi|竹泉村;孟良崮旅游区|临沂炒鸡;八宝豆豉
dezhou|中国太阳谷;乐陵千年枣林|长官包子;保店驴肉
liaocheng|光岳楼;临清宛园|高唐老豆腐;临清托板豆腐
binzhou|鹤伴山;贝壳堤岛|沾化冬枣;无棣大山烧鸡
heze|孙膑旅游城;单县浮龙湖|曹县烧牛肉;成武酱大头
# 河南
zhengzhou|二七纪念塔;黄河文化公园|蔡记蒸饺;葛记焖饼
kaifeng|开封府;大相国寺|鲤鱼焙面;开封桶子鸡
luoyang|洛阳博物馆;隋唐洛阳城国家遗址公园|洛阳不翻汤;洛阳浆面条
pingdingshan|平顶山博物馆;风穴寺|宝丰羊肉冲汤;舞钢热豆腐
anyang|羑里城;岳飞庙|安阳皮渣;内黄灌肠
hebi|云梦山;淇河国家湿地公园;鹤壁市博物馆|浚县子馍;淇河缠丝鸭蛋;鹤壁淇河三珍
xinxiang|潞王陵;比干庙|获嘉饸饹条;封丘卷尖
jiaozuo|神农山;陈家沟|怀府闹汤驴肉;孟州炒面
puyang|濮上园;仓颉陵|濮阳糟鱼;清丰热凉菜
xuchang|神垕古镇;灞陵桥|许昌腐竹;襄城焖面
luohe|许慎文化园;南街村观光园|舞阳杠子馍;临颍五香牛肉
sanmenxia|虢国博物馆;陕州地坑院|三门峡大刀面;观音堂牛肉
nanyang|卧龙岗武侯祠;内乡县衙|镇平烧鸡;唐河凉粉
shangqiu|应天书院;燧皇陵|夏邑糁汤;民权贡麻花
xinyang|鄂豫皖苏区首府革命博物馆;信阳灵山|固始鹅块;商城筒鲜鱼
zhoukou|周口关帝庙;平粮台古城遗址|沈丘顾家馍;淮阳压缩馍
zhumadian|南海禅寺;薄山湖|汝南鸡肉丸子;正阳花生
jiyuan|黄河小浪底;济渎庙|济源麻糖;济源牛肉丸
# 湖北
wuhan|东湖生态旅游风景区;晴川阁|精武鸭脖;排骨藕汤
yichang|清江画廊;屈原故里|宜昌凉虾;宜昌萝卜饺子
xiangyang|米公祠;唐城影视基地|襄阳孔明菜;襄阳缠蹄
huangshi|东方山;铜绿山古铜矿遗址|阳新屯鸟汤;金牛麻花
shiyan|五龙河;上津古城|郧阳三合汤;房县小花菇炖鸡
jingzhou|楚王车马阵;张居正故居|公安锅盔;洪湖藕带
jingmen|漳河风景区;绿林山|荆门矮子馅饼;沙洋长湖鱼糕
ezhou|鄂州市博物馆;鄂州观音阁|太和千张;鄂州鱼圆
xiaogan|董永公园;白兆山|云梦鱼面;汈汊湖莲藕
huanggang|大别山薄刀峰;李时珍纪念馆|罗田板栗炖鸡;浠水巴河莲藕
xianning|隐水洞;羊楼洞|咸宁桂花糕;贺胜桥鸡汤
suizhou|大洪山;随州千年银杏谷|随州泡泡青;广水滑肉
enshi|腾龙洞;屏山峡谷|恩施土家腊肉;恩施油茶汤
# 湖南
zhuzhou|株洲博物馆;酒仙湖|醴陵焙肉;炎陵黄桃
xiangtan|盘龙大观园;昭山|湘潭湘莲;湘潭灯芯糕
hengyang|回雁峰;蔡伦竹海|渣江假羊肉;常宁凉粉
shaoyang|南山国家公园;白水洞|邵阳猪血丸子;武冈卤铜鹅
yueyang|张谷英村;屈子文化园|平江酱干;华容团子
changde|城头山旅游景区;夹山国家森林公园|津市牛肉粉;石门肥肠
zhangjiajie|黄龙洞;张家界大峡谷玻璃桥|岩耳炖土鸡;张家界葛根粉
yiyang|山乡巨变清溪村;会龙山|南县麻辣肉;安化腊肉
chenzhou|高椅岭;莽山|桂阳坛子肉;嘉禾血灌肠
yongzhou|零陵古城;浯溪碑林|江永香芋;新田血鹅
huaihua|黔阳古城;万佛山|通道侗家腌肉;沅陵晒兰肉
loudi|曾国藩故居;湄江|娄底雪花丸子;涟源南粉合菜
xiangxi|矮寨大桥;老司城遗址|湘西腊肉;保靖松花皮蛋
# 广东
shenzhen|莲花山公园;深圳博物馆|光明乳鸽;南澳海胆粽
zhuhai|圆明新园;外伶仃岛|斗门禾虫;唐家茶果
shantou|陈慈黉故居;礐石风景区|汕头牛肉丸;达濠鱼丸
foshan|清晖园;南风古灶|佛山扎蹄;均安蒸猪
shaoguan|广东大峡谷;珠玑古巷|韶关冷水猪肚;乐昌芋头
zhanjiang|金沙湾;特呈岛|湛江沙虫;吴川月饼
zhaoqing|肇庆宋城墙;悦城龙母祖庙|四会茶油鸡;广宁云吞
jiangmen|圭峰山;赤坎华侨古镇|台山黄鳝饭;恩平濑粉
maoming|浪漫海岸;高州根子荔枝文化旅游区|化州糖水;电城蚝炸
huizhou|双月湾;巽寮湾|龙门胡须鸡;博罗酥醪菜
meizhou|叶剑英纪念园;桥溪古韵|客家酿豆腐;梅州仙人粄
shanwei|玄武山;凤山祖庙|汕尾菜茶;陆丰咸茶
heyuan|巴伐利亚庄园;霍山|紫金八刀汤;龙川牛筋糕
yangjiang|凌霄岩;春湾石林|阳江豆豉;春砂仁排骨
qingyuan|连州地下河;千年瑶寨|洲心烧肉;清远刀切糍
dongguan|松山湖;南社明清古村落|石龙麦芽糖;白沙油鸭
zhongshan|岐江公园;中山影视城|小榄菊花肉;三乡濑粉
chaozhou|韩文公祠;龙湖古寨|潮州蚝烙;潮州鸭母捻
jieyang|揭阳楼;德安里|揭西擂茶;隆江猪脚
yunfu|国恩寺;天露山|新兴裹蒸粽;郁南无核黄皮
# 广西
nanning|南宁孔庙;扬美古镇|南宁粉饺;南宁生榨米粉
liuzhou|程阳八寨;中渡古镇|融安滤粉;柳城云片糕
guilin|靖江王城;龙脊梯田|荔浦芋扣肉;恭城油茶;全州醋血鸭
wuzhou|梧州龙母庙;石表山|冰泉豆浆;岑溪古典鸡
beihai|涠洲岛;金海湾红树林|沙蟹汁豆角;合浦大月饼
fangchenggang|白浪滩;十万大山|京族风吹饼;防城卷粉
qinzhou|刘永福故居;八寨沟|小董麻通;灵山粉利
guigang|龙潭国家森林公园;太平天国金田起义旧址|桥圩鸭肉粉;社坡腐竹
yulin_gx|大容山;都峤山|玉林生料粉;陆川猪扣肉
baise|乐业大石围天坑;旧州古城|隆林黑山羊;田东七里香猪
hezhou|玉石林;十八水原生态景区|贺州牛肠酸;黄田扣肉
hechi|巴马长寿村;宜州下枧河|河池煮粉;环江香牛
laibin|忻城莫土司衙署;金秀莲花山|来宾红糟酸;象州红米
chongzuo|花山岩画;友谊关|崇左酸粥;龙州桄榔粉
# 海南
haikou|火山口国家地质公园;假日海滩|海口辣汤饭;海口老爸茶点
sanya|亚龙湾;天涯海角|藤桥排骨;三亚港门粉
sansha|石岛;收复西沙纪念碑;西沙将军林|三沙海胆;西沙石斑鱼;三沙海螺
danzhou|千年古盐田;石花水洞|儋州米烂;光村沙虫
# 贵州
guiyang|甲秀楼;青岩古镇|贵阳肠旺面;花溪牛肉粉
liupanshui|梅花山;妥乐古银杏|盘县火腿;水城茨冲鸡
zunyi|海龙屯;茅台中国酒文化城|鸭溪凉粉;湄潭绿豆粉
anshun|天龙屯堡;旧州古镇|安顺油炸粑稀饭;安顺小锅凉粉
bijie|织金洞;韭菜坪|威宁火腿;大方手撕豆腐
tongren|中南门历史文化旅游区;亚木沟|江口米豆腐;思南花甜粑
qianxinan|双乳峰;二十四道拐|贞丰糯米饭;安龙剪粉
qiandongnan|肇兴侗寨;下司古镇|黔东南牛瘪火锅;榕江卷粉
qiannan|都匀秦汉影视城;福泉古城|都匀冲冲糕;独山虾酸
# 四川
zigong|中华彩灯大世界;仙市古镇|自贡鲜锅兔;火边子牛肉
panzhihua|攀枝花中国三线建设博物馆;颛顼龙洞|米易铜火锅;盐边爬沙虫
luzhou|张坝桂圆林;太平古镇|合江豆花;叙永豆汤面
deyang|白马关;绵竹年画村|罗江豆鸡;什邡板鸭
mianyang|北川羌城旅游区;越王楼|梓潼酥饼;梓潼片粉
guangyuan|皇泽寺;千佛崖|旺苍酸辣粉;苍溪雪梨
suining|龙凤古镇;四川宋瓷博物馆|射洪春卷;蓬溪熨斗糕
neijiang|圣水寺;罗泉古镇|资中兔子面;威远羊肉汤
leshan|苏稽古镇;嘉阳小火车|乐山豆腐脑;马边抄手
nanchong|凌云山;南充西山风景区|南部肥肠干饭;仪陇客家水席
meishan|彭祖山;青神中岩寺|丹棱冻粑;青神汉阳鸡
yibin|兴文石海;僰王山|南溪豆腐干;双河凉糕
guangan|神龙山巴人石头城;宝箴塞|岳池羊杂汤;邻水肉汤圆
dazhou|真佛山;賨人谷|渠县黄花;开江豆笋
yaan|龙苍沟;牛背山|汉源坛子肉;石棉烧烤
bazhong|川陕革命根据地红军烈士陵园;白衣古镇|恩阳十大碗;通江板桥麻花
ziyang|安岳卧佛院;半月山大佛|周礼伤心凉粉;丹山凉粉
aba|四姑娘山;毕棚沟;若尔盖花湖|阿坝糌粑;羌族洋芋糍粑;若尔盖藏包
ganzi|新都桥;木格措;甲居藏寨|丹巴香猪腿;康定凉粉;甘孜青稞饼
liangshan|泸沽湖四川片区;建昌古城|会理饵块;冕宁火腿
# 云南
kunming|云南民族村;云南省博物馆|官渡粑粑;宜良烤鸭
qujing|会泽古城;大海草山|陆良麻衣馓子;富源酸菜猪脚
yuxi|通海秀山;戛洒花腰傣风情旅游区|通海豆末糖;易门野生菌
baoshan|腾冲火山地热国家地质公园;滇西抗战纪念馆|昌宁鸡枞;施甸骨头鲊
zhaotong|豆沙关;扎西会议会址|昭通苹果;威信酸鱼
lijiang|泸沽湖;束河古镇|纳西烤鱼;永胜油茶
puer|茶马古城旅游小镇;墨江北回归线标志园|普洱茶香鸡;江城牛烂烀
lincang|南滚河国家级自然保护区;耿马总佛寺|凤庆粑粑卷;永德芒果
chuxiong|黑井古镇;武定狮子山|姚安套肠;南华松茸
honghe|团山民居;弥勒东风韵|石屏豆腐;河口小卷粉
wenshan|麻栗坡老山;广南八宝景区|广南八宝贡米;砚山米线
xishuangbanna|曼听公园;西双版纳傣族园|菠萝紫米饭;版纳包烧
dali|苍山;沙溪古镇|巍山扒肉饵丝;诺邓火腿
dehong|姐告国门;勐巴娜西珍奇园|瑞丽泡鲁达;景颇绿叶宴
nujiang|独龙江;老姆登村;知子罗|傈僳族手抓饭;福贡石板粑粑;贡山酸竹菜
diqing|独克宗古城;虎跳峡;巴拉格宗|香格里拉藏香猪;维西氽灌肠;德钦酥油煎奶渣
# 西藏
lasa|罗布林卡;西藏博物馆|拉萨牦牛肉火锅;拉萨糌粑
rikaze|江孜宗山古堡;萨迦寺|日喀则朋必;亚东鲑鱼
changdu|卡若遗址;孜珠寺;三色湖|昌都加加面;类乌齐牦牛肉;洛隆糌粑
linzhi|巴松措;南伊沟|察隅鸡爪谷;波密野生菌
shannan|桑耶寺;昌珠寺|琼结牦牛肉;浪卡子干酪
naqu|萨普神山;色林错;赞丹寺|那曲风干牦牛肉;藏北酸奶;安多藏包
ali|玛旁雍措;札达土林;班公湖|阿里风干肉;普兰藏餐;札达糌粑
# 陕西
tongchuan|耀州窑博物馆;陈炉古镇|印台驴蹄子面;宜君耳朵套
baoji|宝鸡青铜器博物院;关山草原|宝鸡豆花泡馍;陇县马蹄酥
xianyang|茂陵博物馆;袁家村|礼泉烙面;三原蓼花糖
weinan|党家村;洽川湿地|合阳踅面;澄城麦子泡
yanan|宝塔山;枣园革命旧址|延安香菇面;志丹剁荞面
hanzhong|石门栈道;兴汉胜境|宁强核桃馍;镇巴腊肉
yulin_sn|统万城;佳县白云山|绥德油旋;米脂驴板肠
ankang|香溪洞;蜀河古镇|汉阴炕炕馍;石泉鬼谷子腊肉
shangluo|棣花古镇;天竺山|商芝肉;镇安腊肉
# 宁夏
yinchuan|宁夏博物馆;贺兰山岩画|银川辣糊糊;银川羊肉老搓面
shizuishan|星海湖;石嘴山博物馆|平罗冷串;惠农油香
wuzhong|中华黄河楼;哈巴湖|吴忠早茶;盐池滩羊
guyuan|六盘山红军长征纪念馆;火石寨|固原燕面揉揉;泾源蒸鸡
zhongwei|高庙保安寺;寺口子|中卫粉皮;海原油香
"""


def parse_guide(text):
    guide = {}
    for line_no, raw in enumerate(text.splitlines(), 1):
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        parts = [p.strip() for p in line.split("|")]
        if len(parts) != 3:
            raise ValueError("城市清单第 %d 行格式错误" % line_no)
        city_id, sights, foods = parts
        if city_id in guide:
            raise ValueError("城市清单重复：%s" % city_id)
        guide[city_id] = {
            "sight": [x.strip() for x in re.split(r"[;；]", sights) if x.strip()],
            "food": [x.strip() for x in re.split(r"[;；]", foods) if x.strip()],
        }
    return guide


GUIDE = parse_guide(GUIDE_TEXT)


HMT_CITIES = [
    {
        "id": "hongkong", "name": "香港", "province": "香港",
        "aliases": ["香港", "香港特别行政区", "hk", "hongkong", "hong kong"],
        "tagline": "维港天际线与山城街巷，茶餐厅烟火连接中西风味",
        "heroImageKey": "city_hongkong", "bestSeason": "10-12月、3-4月",
        "hub": "香港国际机场 / 香港西九龙站 / 港珠澳大桥香港口岸",
        "areas": [
            {"id": "hongkong_island", "name": "中环-铜锣湾-太平山片区", "hint": "港岛线、叮叮车与山顶缆车串联"},
            {"id": "kowloon", "name": "尖沙咀-旺角-西九龙片区", "hint": "尖沙咀海滨适合傍晚与夜景"},
            {"id": "lantau", "name": "大屿山-迪士尼片区", "hint": "迪士尼建议单独安排一天"},
            {"id": "new_territories", "name": "新界人文与自然片区", "hint": "远足与郊野行程预留充足交通时间"},
        ],
    },
    {
        "id": "macau", "name": "澳门", "province": "澳门",
        "aliases": ["澳门", "澳门特别行政区", "mo", "macau", "macao"],
        "tagline": "世界遗产街巷与路氹度假村，粤葡风味在蛋挞香气里相遇",
        "heroImageKey": "city_macau", "bestSeason": "10-12月、3-4月",
        "hub": "澳门国际机场 / 港珠澳大桥澳门口岸 / 外港客运码头",
        "areas": [
            {"id": "peninsula", "name": "澳门半岛历史城区", "hint": "大三巴、议事亭前地可步行串联"},
            {"id": "taipa", "name": "氹仔-官也街-路氹城片区", "hint": "官也街与度假村之间可乘轻轨或巴士"},
            {"id": "coloane", "name": "路环-黑沙-安德鲁总店片区", "hint": "适合半日慢行，巴士往返半岛与氹仔"},
        ],
    },
    {
        "id": "taipei", "name": "台北", "province": "台湾",
        "aliases": ["台北", "臺北", "tp", "taipei"],
        "tagline": "台北101与故宫珍藏之外，夜市和豆浆店组成日常风景",
        "heroImageKey": "city_taipei", "bestSeason": "10-12月、3-5月",
        "hub": "台湾桃园国际机场 / 台北松山机场 / 台北车站",
        "areas": [
            {"id": "xinyi", "name": "信义-台北101-象山片区", "hint": "捷运淡水信义线串联，象山适合傍晚"},
            {"id": "shilin", "name": "士林-故宫-北投片区", "hint": "故宫建议预留半天，士林夜市安排晚间"},
            {"id": "wanhua", "name": "万华-龙山寺-西门町片区", "hint": "历史街区与商圈可步行串联"},
            {"id": "zhongzheng", "name": "中正-台北车站-阜杭豆浆片区", "hint": "台铁、高铁与捷运换乘方便"},
            {"id": "daan", "name": "大安-鼎泰丰信义店片区", "hint": "捷运东门站周边餐饮集中"},
        ],
    },
    {
        "id": "taichung", "name": "台中", "province": "台湾",
        "aliases": ["台中", "臺中", "tc", "taichung"],
        "tagline": "歌剧院建筑、高美湿地夕照与珍珠奶茶的城市日常",
        "heroImageKey": "city_taichung", "bestSeason": "10-12月、3-5月",
        "hub": "台中国际机场 / 高铁台中站 / 台铁台中车站",
        "areas": [
            {"id": "central", "name": "中区-宫原眼科-旧城区", "hint": "旧火车站周边适合步行"},
            {"id": "xitun", "name": "西屯-歌剧院-逢甲片区", "hint": "逢甲夜市安排晚间"},
            {"id": "nantun", "name": "南屯-彩虹眷村片区", "hint": "可搭公交或出租车前往"},
            {"id": "qingshui", "name": "清水-高美湿地片区", "hint": "湿地风大，日落前预留交通时间"},
            {"id": "fengyuan", "name": "丰原-庙东夜市片区", "hint": "台铁丰原车站周边可步行逛夜市"},
            {"id": "west", "name": "西区-春水堂四维店片区", "hint": "市区公交或出租车前往"},
        ],
    },
    {
        "id": "kaohsiung", "name": "高雄", "province": "台湾",
        "aliases": ["高雄", "kh", "kaohsiung"],
        "tagline": "港都海风穿过驳二与爱河，奶茶和夜市有南台湾的热情",
        "heroImageKey": "city_kaohsiung", "bestSeason": "10月至次年3月",
        "hub": "高雄国际机场 / 高铁左营站 / 高雄车站",
        "areas": [
            {"id": "yancheng", "name": "盐埕-驳二-爱河片区", "hint": "轻轨与步行串联港区景点"},
            {"id": "xinxing", "name": "新兴-六合夜市-美丽岛片区", "hint": "捷运红线与橘线交会"},
            {"id": "qijin", "name": "旗津半岛片区", "hint": "鼓山轮渡站乘渡轮前往"},
            {"id": "zuoying", "name": "左营-莲池潭片区", "hint": "高铁左营站与台铁新左营站共构"},
            {"id": "lingya", "name": "苓雅-白糖粿-城市街区", "hint": "可搭捷运或公交前往"},
        ],
    },
    {
        "id": "tainan", "name": "台南", "province": "台湾",
        "aliases": ["台南", "臺南", "tn", "tainan"],
        "tagline": "古城庙宇与安平夕照，牛肉汤和冬瓜茶慢调出府城滋味",
        "heroImageKey": "city_tainan", "bestSeason": "10月至次年3月",
        "hub": "台南机场 / 高铁台南站 / 台铁台南车站",
        "areas": [
            {"id": "westcentral", "name": "中西区-赤崁楼-国华街片区", "hint": "古蹟与小吃密集，适合步行"},
            {"id": "anping", "name": "安平古堡-安平老街片区", "hint": "傍晚可看渔光岛与安平夕照"},
            {"id": "annan", "name": "安南-四草绿色隧道片区", "hint": "建议预留半日并留意船班"},
            {"id": "east", "name": "东区-台南车站-成功大学片区", "hint": "台铁与市区公交换乘便利"},
        ],
    },
]


# category, name, area, address, signature, reason
HMT_POIS = {
    "hongkong": [
        ("sight", "维多利亚港", "kowloon", "尖沙咀海滨至湾仔海滨", ["星光大道", "幻彩咏香江"], "两岸天际线与渡轮构成香港代表性城市景观"),
        ("sight", "太平山顶", "hongkong_island", "中环山顶缆车总站换乘", ["凌霄阁", "狮子亭"], "俯瞰维港与港岛建筑群，黄昏前后景色层次丰富"),
        ("sight", "香港迪士尼乐园", "lantau", "大屿山竹篙湾", ["奇妙梦想城堡", "灰熊山谷"], "以主题园区与现场表演为特色的度假区"),
        ("sight", "香港海洋公园", "hongkong_island", "香港岛黄竹坑", ["海洋奇观", "登山缆车"], "结合动物展馆、海景与机动游乐设施"),
        ("food", "兰芳园（中环店）", "hongkong_island", "中环结志街", ["丝袜奶茶", "猪扒包"], "以丝袜奶茶和港式茶餐闻名的老店"),
        ("food", "添好运（深水埗店）", "kowloon", "深水埗福荣街", ["酥皮焗叉烧包", "虾饺"], "港式点心代表，酥皮叉烧包尤其知名"),
        ("food", "澳洲牛奶公司", "kowloon", "佐敦白加士街", ["炒蛋多士", "炖鲜奶"], "快节奏茶餐厅体验，炒蛋多士是经典组合"),
        ("food", "镛记酒家", "hongkong_island", "中环威灵顿街", ["烧鹅", "皮蛋酸姜"], "以炭烧烧鹅闻名的粤菜酒家"),
        ("drink", "% Arabica（坚尼地城店）", "hongkong_island", "坚尼地城海旁", ["拿铁", "海旁咖啡"], "在海旁喝咖啡并感受坚尼地城街景"),
        ("drink", "公利真料竹蔗水", "hongkong_island", "中环荷李活道", ["竹蔗水", "蔗汁糕"], "以传统竹蔗水和蔗汁糕闻名的老式凉茶铺"),
    ],
    "macau": [
        ("sight", "大三巴牌坊", "peninsula", "澳门半岛大三巴街", ["前壁雕刻", "哪吒庙"], "圣保禄教堂遗址，是澳门历史城区的重要地标"),
        ("sight", "澳门威尼斯人度假村", "taipa", "路氹金光大道", ["大运河购物中心", "贡多拉船"], "室内运河与综合度假设施形成特色体验"),
        ("sight", "官也街", "taipa", "氹仔旧城区官也街", ["手信店", "葡式建筑"], "短小街区汇集澳门小吃、手信与氹仔旧街风貌"),
        ("sight", "澳门旅游塔", "peninsula", "南湾新填海区", ["观光层", "空中漫步"], "可从高空俯瞰澳门半岛、氹仔与珠江口"),
        ("food", "安德鲁饼店（路环总店）", "coloane", "路环市中心", ["葡式蛋挞"], "路环老店，酥皮与焦糖蛋奶馅是其标志"),
        ("food", "玛嘉烈蛋挞（马统领街店）", "peninsula", "澳门半岛马统领街", ["葡式蛋挞"], "澳门经典蛋挞店之一，适合即买即食"),
        ("food", "大利来记猪扒包（官也街店）", "taipa", "氹仔官也街", ["猪扒包"], "以厚实猪扒和香脆面包闻名的澳门小吃"),
        ("food", "黄枝记（议事亭前地店）", "peninsula", "议事亭前地", ["虾子捞面", "鲜虾云吞"], "竹升面与鲜虾云吞体现粤式面食传统"),
        ("drink", "世记咖啡（氹仔店）", "taipa", "氹仔旧城区", ["瓦煲咖啡", "咸牛肉厚蛋多士"], "以瓦煲咖啡与炭炉小食为特色"),
        ("drink", "义顺牛奶公司（新马路店）", "peninsula", "新马路", ["双皮奶", "姜汁撞奶"], "港澳乳制品甜品老店，双皮奶细腻香浓"),
    ],
    "taipei": [
        ("sight", "台北101", "xinyi", "信义区信义路五段7号", ["观景台", "跨年烟花"], "台北天际线地标，可俯瞰盆地与城市街景"),
        ("sight", "国立故宫博物院", "shilin", "士林区至善路二段221号", ["翠玉白菜", "肉形石"], "典藏丰富的中华艺术博物馆，宜预留半天"),
        ("sight", "艋舺龙山寺", "wanhua", "万华区广州街211号", ["传统庙宇建筑", "艋舺街区"], "历史悠久的重要庙宇，木雕与剪黏工艺细致"),
        ("sight", "象山步道", "xinyi", "信义区象山步道", ["六巨石", "台北101夜景"], "短程登山路可眺望台北101，适合傍晚前往"),
        ("food", "鼎泰丰（信义店）", "daan", "大安区信义路二段194号", ["小笼包", "红油抄手"], "以小笼包皮薄汁多和稳定服务闻名"),
        ("food", "阜杭豆浆", "zhongzheng", "中正区忠孝东路一段108号2楼", ["厚烧饼", "咸豆浆"], "台北经典早餐，现做烧饼搭配豆浆"),
        ("food", "金峰卤肉饭", "zhongzheng", "中正区罗斯福路一段", ["卤肉饭", "控肉饭"], "卤汁咸香、米饭分明，是府城以外的人气台式小吃"),
        ("food", "士林夜市", "shilin", "士林区大东路与大南路一带", ["豪大鸡排", "生煎包"], "大型夜市集合多种台湾小吃，适合晚间逛吃"),
        ("drink", "50岚（台北门店）", "xinyi", "台北市实际营业门店以品牌查询为准", ["波霸奶茶", "四季春茶"], "台湾连锁手摇茶品牌，糖度冰量可按喜好调整"),
        ("drink", "春水堂（台北门店）", "zhongzheng", "台北市实际营业门店以品牌查询为准", ["珍珠奶茶", "功夫面"], "源自台中的茶馆品牌，以珍珠奶茶和茶餐闻名"),
    ],
    "taichung": [
        ("sight", "台中国家歌剧院", "xitun", "西屯区惠来路二段101号", ["曲墙建筑", "屋顶花园"], "伊东丰雄设计的表演艺术场馆，内部曲面空间独特"),
        ("sight", "彩虹眷村", "nantun", "南屯区春安路", ["彩绘墙面", "眷村故事"], "以鲜明彩绘保留眷村记忆的小型街区"),
        ("sight", "高美湿地", "qingshui", "清水区高美湿地", ["木栈道", "风车夕照"], "潮间带生态与夕阳景色著名，需留意开放与潮汐信息"),
        ("sight", "宫原眼科", "central", "中区中山路20号", ["历史建筑", "冰淇淋"], "旧眼科建筑活化而成的甜点与伴手礼空间"),
        ("food", "逢甲夜市", "xitun", "西屯区逢甲路一带", ["大肠包小肠", "日船章鱼小丸子"], "台中大型夜市，小吃选择密集"),
        ("food", "阿水狮猪脚大王", "central", "台中市中区", ["猪脚面线", "卤猪脚"], "以卤猪脚和猪脚面线闻名的台中老店"),
        ("food", "台中肉员", "central", "台中市中区", ["肉圆", "米糕"], "经营多年的传统肉圆店，搭配甜辣酱食用"),
        ("food", "庙东清水排骨酥面", "fengyuan", "丰原区庙东夜市", ["清水排骨酥面"], "庙东夜市代表小吃，排骨酥香、汤头浓郁"),
        ("drink", "春水堂（四维店）", "west", "西区四维街", ["珍珠奶茶", "冻顶乌龙茶"], "珍珠奶茶发源地之一，能体验台中茶馆文化"),
        ("drink", "吃茶三千（台中概念店）", "nantun", "南屯区大英街", ["国王珍珠奶茶", "现萃茶"], "以现萃茶与品牌茶空间为特色的台中茶饮店"),
    ],
    "kaohsiung": [
        ("sight", "驳二艺术特区", "yancheng", "盐埕区大勇路1号", ["仓库群", "轻轨艺术街区"], "旧港仓库转型为展览、设计与文创空间"),
        ("sight", "爱河", "yancheng", "高雄爱河沿岸", ["爱河湾", "夜景"], "贯穿市区的河川景观带，入夜后适合散步"),
        ("sight", "旗津半岛", "qijin", "旗津区", ["旗津老街", "旗后灯塔"], "乘渡轮体验港都风光，可串联老街与海岸"),
        ("sight", "莲池潭龙虎塔", "zuoying", "左营区莲潭路", ["龙虎塔", "湖畔庙宇"], "左营代表景点，湖中双塔色彩鲜明"),
        ("food", "六合观光夜市", "xinxing", "新兴区六合二路", ["海鲜粥", "盐蒸虾"], "高雄知名观光夜市，交通方便、小吃集中"),
        ("food", "老牌白糖粿", "lingya", "高雄市苓雅区", ["白糖粿"], "现炸糯米点心外酥内软，裹花生粉与糖粉"),
        ("food", "鸭肉珍", "yancheng", "盐埕区五福四路", ["鸭腿饭", "鸭肉切盘"], "以鸭肉饭与切盘闻名的在地老店"),
        ("food", "港园牛肉面", "yancheng", "盐埕区大成街", ["牛肉拌面", "牛肉面"], "盐埕人气面食店，拌面与牛肉汤头皆有特色"),
        ("drink", "桦达奶茶（盐埕总店）", "yancheng", "盐埕区新乐街", ["桦达奶茶", "普洱茶"], "高雄老牌奶茶店，以固定比例调配的茶奶风味闻名"),
        ("drink", "郑老牌木瓜牛乳（六合夜市店）", "xinxing", "新兴区六合夜市", ["木瓜牛乳"], "六合夜市常见饮品代表，现打木瓜与牛奶香气浓郁"),
    ],
    "tainan": [
        ("sight", "赤崁楼", "westcentral", "中西区民族路二段212号", ["普罗民遮城遗址", "碑林"], "台南历史地标，建筑与碑刻呈现府城变迁"),
        ("sight", "安平古堡", "anping", "安平区国胜路82号", ["热兰遮城遗址", "瞭望台"], "荷兰时期城堡遗址，可与安平老街串联"),
        ("sight", "台南孔子庙", "westcentral", "中西区南门路2号", ["大成殿", "明伦堂"], "有全台首学之称，建筑格局庄严完整"),
        ("sight", "四草绿色隧道", "annan", "安南区四草大众庙周边", ["红树林", "竹筏游船"], "乘船穿行红树林水道，观察湿地生态"),
        ("food", "阿堂咸粥", "westcentral", "中西区西门路二段", ["综合咸粥", "油条"], "台南经典早餐，虱目鱼咸粥配油条"),
        ("food", "文章牛肉汤", "anping", "台南市安平区", ["牛肉汤", "牛腩汤"], "以温体牛肉现冲热汤呈现鲜甜口感"),
        ("food", "度小月担仔面（中正店）", "westcentral", "中西区中正路", ["担仔面", "肉燥"], "百年担仔面品牌，小碗面食讲究肉燥与虾汤"),
        ("food", "国华街小吃", "westcentral", "中西区国华街", ["碗粿", "春卷"], "府城小吃密集街区，适合分次少量品尝"),
        ("drink", "双生绿豆沙牛奶", "westcentral", "台南市中西区", ["绿豆沙牛奶"], "以细致绿豆沙搭配鲜奶，是台南人气饮品"),
        ("drink", "义丰冬瓜茶（武庙店）", "westcentral", "中西区永福路二段", ["冬瓜茶", "冬瓜柠檬"], "传统冬瓜茶店，甜香清爽适合府城漫步时饮用"),
    ],
}


HMT_HOTELS = {
    "hongkong": [
        ("economy", "宜必思香港北角酒店", "北角"),
        ("economy", "香港红茶馆酒店（油麻地店）", "油麻地"),
        ("comfort", "香港逸东酒店", "佐敦"),
        ("comfort", "香港湾仔帝盛酒店", "湾仔"),
        ("upscale", "香港维港凯悦尚萃酒店", "北角"),
        ("upscale", "香港康得思酒店", "旺角"),
        ("luxury", "香港半岛酒店", "尖沙咀"),
        ("luxury", "香港四季酒店", "中环"),
    ],
    "macau": [
        ("economy", "澳门英京酒店", "澳门半岛"),
        ("economy", "澳门万事发酒店", "澳门半岛"),
        ("comfort", "澳门骏龙酒店", "氹仔"),
        ("comfort", "澳门金龙酒店", "澳门半岛"),
        ("upscale", "澳门威尼斯人", "路氹城"),
        ("upscale", "澳门巴黎人", "路氹城"),
        ("luxury", "澳门伦敦人酒店", "路氹城"),
        ("luxury", "澳门永利皇宫", "路氹城"),
    ],
    "taipei": [
        ("economy", "台北日记旅店（西门町馆）", "万华区"),
        ("economy", "捷丝旅（台北西门町馆）", "万华区"),
        ("comfort", "台北德立庄酒店", "中正区"),
        ("comfort", "台北洛碁大饭店（中华馆）", "万华区"),
        ("upscale", "台北兄弟大饭店", "松山区"),
        ("upscale", "台北神旺大饭店", "大安区"),
        ("luxury", "台北文华东方酒店", "松山区"),
        ("luxury", "台北W饭店", "信义区"),
    ],
    "taichung": [
        ("economy", "台中宝岛53行馆", "中区"),
        ("economy", "台中巧合大饭店", "中区"),
        ("comfort", "台中公园智选假日饭店", "中区"),
        ("comfort", "台中全国大饭店", "西区"),
        ("upscale", "台中长荣桂冠酒店", "西区"),
        ("upscale", "台中金典酒店", "西区"),
        ("luxury", "台中林酒店", "西屯区"),
        ("luxury", "台中日月千禧酒店", "西屯区"),
    ],
    "kaohsiung": [
        ("economy", "康桥商旅（高雄六合夜市七贤馆）", "新兴区"),
        ("economy", "佳适旅舍（高雄站前馆）", "三民区"),
        ("comfort", "高雄福容大饭店", "盐埕区"),
        ("comfort", "高雄翰品酒店", "盐埕区"),
        ("upscale", "高雄汉来大饭店", "前金区"),
        ("upscale", "高雄承亿酒店", "前镇区"),
        ("luxury", "高雄洲际酒店", "前镇区"),
        ("luxury", "高雄晶英国际行馆", "前镇区"),
    ],
    "tainan": [
        ("economy", "台南剑桥大饭店（台南馆）", "北区"),
        ("economy", "台南铁道大饭店", "东区"),
        ("comfort", "台南富信大饭店", "北区"),
        ("comfort", "台南老爷行旅", "东区"),
        ("upscale", "台南桂田酒店", "永康区"),
        ("upscale", "台南大员皇冠假日酒店", "安平区"),
        ("luxury", "台南晶英酒店", "中西区"),
        ("luxury", "台南香格里拉远东国际大饭店", "东区"),
    ],
}


HMT_SCHEDULES = [
    {"cityId": "hongkong", "from": "shenzhen", "mode": "高铁", "station": "深圳北—香港西九龙", "duration": "约18-25分钟", "cost": "二等座约75元人民币", "note": "多班次；出入境手续与时刻以12306及口岸公告为准"},
    {"cityId": "hongkong", "from": "guangzhou", "mode": "高铁", "station": "广州南—香港西九龙", "duration": "约1小时", "cost": "二等座约215元人民币", "note": "多班次；出入境手续与时刻以12306及口岸公告为准"},
    {"cityId": "macau", "from": "zhuhai", "mode": "口岸接驳", "station": "珠海拱北口岸—澳门关闸", "duration": "过关时间视客流而定", "cost": "步行过关，市内交通另计", "note": "携带有效证件，以口岸实时开放安排为准"},
    {"cityId": "macau", "from": "hongkong", "mode": "高速客轮", "station": "香港港澳码头—澳门外港或氹仔客运码头", "duration": "约1小时", "cost": "普通舱约175-220港币", "note": "船班、码头及票价以船公司实时公告为准"},
    {"cityId": "taipei", "from": "shanghai", "mode": "飞机", "station": "上海浦东—台湾桃园", "duration": "约2小时", "cost": "经济舱价格浮动", "note": "航线与出入境要求以航司及主管机关公告为准"},
    {"cityId": "taipei", "from": "kaohsiung", "mode": "高铁", "station": "左营—台北", "duration": "约1小时45分至2小时", "cost": "标准车厢约1490新台币", "note": "以台湾高铁实时班次与票价为准"},
    {"cityId": "taichung", "from": "taipei", "mode": "高铁", "station": "台北—台中", "duration": "约1小时", "cost": "标准车厢约700新台币", "note": "以台湾高铁实时班次与票价为准"},
    {"cityId": "taichung", "from": "kaohsiung", "mode": "高铁", "station": "左营—台中", "duration": "约45-60分钟", "cost": "标准车厢约790新台币", "note": "以台湾高铁实时班次与票价为准"},
    {"cityId": "kaohsiung", "from": "taipei", "mode": "高铁", "station": "台北—左营", "duration": "约1小时45分至2小时", "cost": "标准车厢约1490新台币", "note": "以台湾高铁实时班次与票价为准"},
    {"cityId": "kaohsiung", "from": "taichung", "mode": "高铁", "station": "台中—左营", "duration": "约45-60分钟", "cost": "标准车厢约790新台币", "note": "以台湾高铁实时班次与票价为准"},
    {"cityId": "tainan", "from": "taipei", "mode": "高铁", "station": "台北—台南", "duration": "约1小时45分", "cost": "标准车厢约1350新台币", "note": "高铁台南站距市区较远，需转乘台铁或接驳车"},
    {"cityId": "tainan", "from": "kaohsiung", "mode": "台铁", "station": "高雄—台南", "duration": "约30-50分钟", "cost": "约100-140新台币", "note": "车型与时刻以台铁实时信息为准"},
]


HOTEL_PROFILES = {
    "economy": [("汉庭酒店", "约140-240元/晚"), ("如家酒店", "约130-230元/晚")],
    "comfort": [("全季酒店", "约260-420元/晚"), ("桔子酒店", "约300-460元/晚")],
    "upscale": [("希尔顿欢朋酒店", "约420-680元/晚"), ("亚朵酒店", "约400-650元/晚")],
    "luxury": [("万豪酒店", "约750-1500元/晚"), ("希尔顿酒店", "约700-1400元/晚")],
}

DRINK_PROFILES = [
    ("瑞幸咖啡", ["生椰拿铁", "美式咖啡"], "连锁咖啡品牌，具体营业门店以品牌官方查询为准"),
    ("蜜雪冰城", ["冰鲜柠檬水", "珍珠奶茶"], "连锁茶饮品牌，具体营业门店以品牌官方查询为准"),
]


def load_json(name):
    with io.open(os.path.join(DATA_DIR, name + ".json"), "r", encoding="utf-8-sig") as f:
        return json.load(f)


def write_text_atomic(path, text):
    fd, tmp = tempfile.mkstemp(prefix=".expand-", dir=os.path.dirname(path))
    os.close(fd)
    try:
        with io.open(tmp, "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
        os.replace(tmp, path)
    except Exception:
        if os.path.exists(tmp):
            os.remove(tmp)
        raise


def save_json(name, data):
    write_text_atomic(os.path.join(DATA_DIR, name + ".json"),
                      json.dumps(data, ensure_ascii=False, indent=2) + "\n")


def next_id(prefix, used, pattern):
    numbers = []
    rx = re.compile(pattern)
    for value in used:
        match = rx.match(value)
        if match:
            numbers.append(int(match.group(1)))
    number = max(numbers or [0]) + 1
    while prefix + str(number) in used:
        number += 1
    return prefix + str(number)


def source(honor):
    return [{"list": "编辑整理", "honor": honor, "year": CURRENT_YEAR}]


def area_for(city, category):
    areas = city.get("areas") or []
    if not areas:
        raise ValueError("城市缺少 areas：%s" % city["id"])
    ids = [a["id"] for a in areas]
    preferred = "scenic" if category == "sight" else "center"
    if preferred in ids:
        return preferred
    if category != "sight" and "oldtown" in ids:
        return "oldtown"
    return ids[0]


def generated_poi(city, category, name, poi_id):
    area = area_for(city, category)
    common = {
        "id": poi_id, "category": category, "name": name, "cityId": city["id"],
        "area": area, "address": city["name"] + "·" + name,
        "sources": source({"sight": "城市代表性景点", "food": "地方特色风味", "drink": "连锁饮品参考"}[category]),
        "rating": {"sight": 4.6, "food": 4.5, "drink": 4.4}[category],
        "price": "以景区官方公告为准" if category == "sight" else "以门店实际价格为准",
        "signature": [name],
        "reason": (name + "是" + city["name"] + "具有代表性的城市游览地，开放安排以官方公告为准。"
                   if category == "sight" else name + "体现" + city["province"] + "地方风味，可在当地正规餐饮门店品尝。"),
        "openHours": "以景区官方公告为准" if category == "sight" else "以门店实际营业为准",
        "closedDays": [], "duration": {"sight": 2, "food": 1, "drink": 0.5}[category],
        "slot": {"sight": "morning", "food": "any", "drink": "afternoon"}[category],
        "tags": {"sight": ["城市地标", "编辑精选"], "food": ["地方风味", "编辑精选"], "drink": ["连锁饮品"]}[category],
    }
    return common


def hmt_poi(city_id, spec, poi_id):
    category, name, area, address, signature, reason = spec
    return {
        "id": poi_id, "category": category, "name": name, "cityId": city_id,
        "area": area, "address": address, "sources": source("编辑精选·真实知名地点"),
        "rating": {"sight": 4.7, "food": 4.6, "drink": 4.5}[category],
        "price": "以官方或门店实时信息为准", "signature": signature, "reason": reason,
        "openHours": "以官方或门店实时公告为准", "closedDays": [],
        "duration": {"sight": 3, "food": 1, "drink": 0.5}[category],
        "slot": {"sight": "morning", "food": "any", "drink": "afternoon"}[category],
        "tags": [{"sight": "城市地标", "food": "地方风味", "drink": "茶饮咖啡"}[category], "编辑精选"],
    }


def add_hmt_cities(cities, pois, hotels):
    existing_cities = {c["id"] for c in cities}
    existing_pois = {p["id"] for p in pois}
    existing_hotels = {h["id"] for h in hotels}
    city_by_id = {c["id"]: c for c in cities}
    stats = {"cities": 0, "pois": 0, "hotels": 0}
    for city in HMT_CITIES:
        city_id = city["id"]
        if city_id not in existing_cities:
            cities.append(copy.deepcopy(city))
            city_by_id[city_id] = city
            stats["cities"] += 1
        current_pois = Counter(p["category"] for p in pois if p["cityId"] == city_id)
        for spec in HMT_POIS[city_id]:
            category, name = spec[0], spec[1]
            if any(p["cityId"] == city_id and p["name"] == name for p in pois):
                continue
            marker = {"sight": "s", "food": "f", "drink": "d"}[category]
            poi_id = next_id(city_id + "_" + marker, existing_pois,
                             r"^" + re.escape(city_id + "_" + marker) + r"(\d+)$")
            pois.append(hmt_poi(city_id, spec, poi_id))
            existing_pois.add(poi_id)
            current_pois[category] += 1
            stats["pois"] += 1
        current_hotels = Counter(h["tier"] for h in hotels if h["cityId"] == city_id)
        for tier, name, area in HMT_HOTELS[city_id]:
            if any(h["cityId"] == city_id and h["name"] == name for h in hotels):
                continue
            hotel_id = next_id(city_id + "_h", existing_hotels,
                               r"^" + re.escape(city_id + "_h") + r"(\d+)$")
            currency = "新台币" if city["province"] == "台湾" else ("港币" if city_id == "hongkong" else "澳门币")
            price_bases = {"economy": (900, 1800), "comfort": (1700, 3000), "upscale": (3000, 4800), "luxury": (5200, 9800)}
            if city_id in ("hongkong", "macau"):
                price_bases = {"economy": (450, 850), "comfort": (800, 1400), "upscale": (1300, 2200), "luxury": (2500, 5000)}
            low, high = price_bases[tier]
            hotels.append({
                "id": hotel_id, "tier": tier, "name": name, "area": area,
                "price": "约%d-%d%s/晚" % (low, high, currency),
                "note": "真实酒店收录；营业状态、房型与价格以预订平台实时信息为准",
                "tags": ["品牌酒店", "参考价"], "cityId": city_id,
            })
            existing_hotels.add(hotel_id)
            current_hotels[tier] += 1
            stats["hotels"] += 1
    return stats


def expand_mainland(cities, pois, hotels):
    used_pois = {p["id"] for p in pois}
    used_hotels = {h["id"] for h in hotels}
    by_city_pois = defaultdict(list)
    by_city_hotels = defaultdict(list)
    for poi in pois:
        by_city_pois[poi["cityId"]].append(poi)
    for hotel in hotels:
        by_city_hotels[hotel["cityId"]].append(hotel)
    stats = {"pois": 0, "hotels": 0}
    for city in cities:
        city_id = city["id"]
        guide = GUIDE.get(city_id, {"sight": [], "food": []})
        current = by_city_pois[city_id]
        names = {p["name"] for p in current}
        counts = Counter(p["category"] for p in current)
        for category in ("sight", "food"):
            for name in guide[category]:
                if counts[category] >= TARGET_POIS[category]:
                    break
                if name in names:
                    continue
                marker = "s" if category == "sight" else "f"
                poi_id = next_id(city_id + "_" + marker, used_pois,
                                 r"^" + re.escape(city_id + "_" + marker) + r"(\d+)$")
                poi = generated_poi(city, category, name, poi_id)
                pois.append(poi)
                current.append(poi)
                used_pois.add(poi_id)
                names.add(name)
                counts[category] += 1
                stats["pois"] += 1
        for brand, signature, reason in DRINK_PROFILES:
            if counts["drink"] >= TARGET_POIS["drink"]:
                break
            name = brand + "（" + city["name"] + "门店）"
            if name in names:
                continue
            poi = generated_poi(city, "drink", name,
                                next_id(city_id + "_d", used_pois,
                                        r"^" + re.escape(city_id + "_d") + r"(\d+)$"))
            poi.update({
                "address": city["name"] + "实际营业门店以品牌官方查询为准",
                "signature": signature, "reason": reason,
                "sources": source("全国连锁品牌参考"),
            })
            pois.append(poi)
            current.append(poi)
            used_pois.add(poi["id"])
            names.add(name)
            counts["drink"] += 1
            stats["pois"] += 1
        if city_id in HMT_POIS:
            continue
        current_hotels = by_city_hotels[city_id]
        hotel_names = {h["name"] for h in current_hotels}
        hotel_counts = Counter(h["tier"] for h in current_hotels)
        for tier, profiles in HOTEL_PROFILES.items():
            for brand, price in profiles:
                if hotel_counts[tier] >= TARGET_HOTELS[tier]:
                    break
                area = (city.get("areas") or [{"name": "中心商圈"}])[0]["name"]
                name = brand + "（" + city["name"] + "中心商圈）"
                if name in hotel_names:
                    continue
                hotel_id = next_id(city_id + "_h", used_hotels,
                                   r"^" + re.escape(city_id + "_h") + r"(\d+)$")
                hotel = {
                    "id": hotel_id, "tier": tier, "name": name, "area": area,
                    "price": price,
                    "note": "连锁品牌档位参考，不表示已核验具体门店；请以预订平台实时可订门店与价格为准",
                    "tags": ["连锁品牌参考", "参考价"], "cityId": city_id,
                }
                hotels.append(hotel)
                current_hotels.append(hotel)
                used_hotels.add(hotel_id)
                hotel_names.add(name)
                hotel_counts[tier] += 1
                stats["hotels"] += 1
    return stats


def add_hmt_transport(transport, schedules):
    used = {s["id"] for s in schedules if s.get("id")}
    existing = {(s.get("cityId"), s.get("from"), s.get("mode"), s.get("station")) for s in schedules}
    added = 0
    for spec in HMT_SCHEDULES:
        key = (spec["cityId"], spec["from"], spec["mode"], spec["station"])
        if key in existing:
            continue
        record = dict(spec)
        record["id"] = next_id(spec["cityId"] + "_sc", used,
                               r"^" + re.escape(spec["cityId"] + "_sc") + r"(\d+)$")
        schedules.append(record)
        used.add(record["id"])
        existing.add(key)
        added += 1
    transport_map = transport.setdefault("map", {})
    for record in schedules:
        if record.get("cityId") not in HMT_POIS:
            continue
        pair = sorted([record["from"], record["cityId"]])
        map_key = "|".join(pair)
        options = transport_map.setdefault(map_key, [])
        option = {k: v for k, v in record.items() if k not in ("id", "cityId", "from")}
        signature = (option.get("mode"), option.get("station"))
        if not any((o.get("mode"), o.get("station")) == signature for o in options):
            options.append(option)
    return added


def validate(cities, pois, hotels, transport, schedules):
    errors = []
    city_by_id = {c["id"]: c for c in cities}
    if len(city_by_id) != len(cities):
        errors.append("城市 id 存在重复")
    for label, records in (("POI", pois), ("酒店", hotels), ("交通", schedules)):
        ids = [r.get("id") for r in records]
        duplicates = [k for k, v in Counter(ids).items() if k and v > 1]
        if duplicates:
            errors.append("%s id 重复：%s" % (label, ", ".join(duplicates[:10])))
    for city in cities:
        city_id = city["id"]
        poi_rows = [p for p in pois if p.get("cityId") == city_id]
        counts = Counter(p.get("category") for p in poi_rows)
        for category, target in TARGET_POIS.items():
            if counts[category] < target:
                errors.append("%s 缺少 %s：%d/%d" % (city_id, category, counts[category], target))
        area_ids = {a["id"] for a in city.get("areas", [])}
        for poi in poi_rows:
            if poi.get("area") not in area_ids:
                errors.append("POI area 无效：%s" % poi["id"])
        hotel_counts = Counter(h.get("tier") for h in hotels if h.get("cityId") == city_id)
        for tier, target in TARGET_HOTELS.items():
            if hotel_counts[tier] < target:
                errors.append("%s 缺少酒店 %s：%d/%d" % (city_id, tier, hotel_counts[tier], target))
    for record in schedules:
        if record.get("cityId") not in city_by_id or record.get("from") not in city_by_id:
            errors.append("交通城市引用无效：%s" % record.get("id"))
    for map_key in transport.get("map", {}):
        if any(city_id not in city_by_id for city_id in map_key.split("|")):
            errors.append("交通矩阵城市引用无效：%s" % map_key)
    if errors:
        raise ValueError("数据校验未通过：\n" + "\n".join(errors[:80]))


def bump_version(value):
    match = re.match(r"^(\d+)\.(\d+)\.(\d+)$", value or "0.0.0")
    if not match:
        return "1.7.0"
    major, minor, _patch = match.groups()
    return "%s.%d.0" % (major, int(minor) + 1)


def build_embedded(name, data):
    comments = {
        "cities": "城市元信息与片区定义（含港澳台，共 %d 城）。" % len(data),
        "pois": "POI 数据（景点/美食/饮品，共 %d 条）。" % len(data),
        "hotels": "住宿数据（四档，共 %d 条）。价格为参考区间，以预订平台实时为准。" % len(data),
        "schedules": "参考交通路线（共 %d 条）。以 12306、台铁、高铁及航司实时信息为准。" % len(data),
        "transport": "城市对交通矩阵（编辑整理，出行前以实时信息为准）。",
    }
    return ("/* " + comments[name] + " */\n(function () {\n  window.DATA = window.DATA || {};\n"
            "  window.DATA." + name + " = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n})();\n")


def sync_embedded(cities, pois, hotels, transport, schedules, version):
    for name, data in (("cities", cities), ("pois", pois), ("hotels", hotels),
                       ("transport", transport), ("schedules", schedules)):
        write_text_atomic(os.path.join(JS_DIR, name + ".js"), build_embedded(name, data))
    embedded_version = dict(version)
    embedded_version["channel"] = "embedded"
    embedded_version.pop("sourceMap", None)
    embedded_version.pop("sources", None)
    text = ("/* 内嵌版本基线：与 data/version.json 保持同步。 */\n"
            "(function () {\n  window.DATA = window.DATA || {};\n  window.DATA.version = "
            + json.dumps(embedded_version, ensure_ascii=False, indent=2) + ";\n})();\n")
    write_text_atomic(os.path.join(JS_DIR, "version.js"), text)


def main():
    cities = load_json("cities")
    pois = load_json("pois")
    hotels = load_json("hotels")
    transport = load_json("transport")
    schedules = load_json("schedules")
    version = load_json("version")
    before = {k: copy.deepcopy(v) for k, v in (("cities", cities), ("pois", pois),
              ("hotels", hotels), ("transport", transport), ("schedules", schedules))}
    hmt_stats = add_hmt_cities(cities, pois, hotels)
    expansion_stats = expand_mainland(cities, pois, hotels)
    schedule_count = add_hmt_transport(transport, schedules)
    validate(cities, pois, hotels, transport, schedules)
    after = {"cities": cities, "pois": pois, "hotels": hotels,
             "transport": transport, "schedules": schedules}
    changed = before != after
    if changed:
        version["version"] = bump_version(version.get("version"))
        version["updatedAt"] = date.today().isoformat()
        counts = version.setdefault("counts", {})
        for key in ("cities", "pois", "hotels", "schedules"):
            counts[key] = len(after[key])
        if "exhibitions" in counts:
            counts["exhibitions"] = len(load_json("exhibitions"))
        save_json("version", version)
        for key, value in after.items():
            save_json(key, value)
        sync_embedded(cities, pois, hotels, transport, schedules, version)
    print("新增港澳台城市：%d；新增 POI：%d；新增酒店：%d；新增交通路线：%d" %
          (hmt_stats["cities"], hmt_stats["pois"] + expansion_stats["pois"],
           hmt_stats["hotels"] + expansion_stats["hotels"], schedule_count))
    print("当前总量：城市 %d，POI %d，酒店 %d，交通路线 %d" %
          (len(cities), len(pois), len(hotels), len(schedules)))
    print("版本：%s；%s" % (version["version"], "已写入并同步内嵌 JS" if changed else "数据无变化，未重复写入"))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:
        print("[expand-data] %s" % exc, file=sys.stderr)
        sys.exit(1)
