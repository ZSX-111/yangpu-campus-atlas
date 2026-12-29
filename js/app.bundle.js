/*! 一园洋浦 · 昆明学院校园交互志 — built from js/app.js; see README.md and SOURCES_AND_ASSUMPTIONS.md */
(()=>{var hi="2026-12-25",Tt={school:{label:"昆明学院官网 · 学校简介",url:"https://new.kmu.edu.cn/xxgk/xxjj.htm",note:"学校概况、办学数据与校史的主要依据。"},leaders:{label:"昆明学院官网 · 现任领导",url:"https://new.kmu.edu.cn/xxgk/xrld.htm",note:"现任领导名单以核对当日页面为准。"},identity:{label:"昆明学院官网 · 学校标识",url:"https://new.kmu.edu.cn/content.jsp?urltype=news.NewsContentUrl&wbtreeid=1032&wbnewsid=7086",note:"校标图形、设计释义。"},map:{label:"昆明学院 · 数字孪生地图 v1.0.25",url:"https://bkzs.kmu.edu.cn/map/",note:"楼宇、湖泊、运动场、道路与绿化的位置、体量与名称；标注版本日期 2026-12-16。"},scenery:{label:"昆明学院官网 · 校园风光",url:"https://new.kmu.edu.cn/xxgk/xyfg.htm",note:"「听心湖畔」等 11 幅校园实景图及图题。"},location:{label:"昆明学院官网 · 校园位置",url:"https://new.kmu.edu.cn/xxgk/xywz.htm",note:"学校地址与各交通枢纽到校路线。"},organizations:{label:"昆明学院官网 · 教学机构",url:"https://new.kmu.edu.cn/zzjg/jxjg.htm",note:"20 个教学单位的名称与排序。"},construction:{label:"昆明学院基建处 · 洋浦校区改扩建",url:"https://jjc.kmu.edu.cn/info/1127/1337.htm",note:"一期、二期整体工期与项目建筑面积清单。"},sports:{label:"昆明学院后勤管理中心 · 场馆管理服务部",url:"https://hq.kmu.edu.cn/bmst/cgglfwb.htm",note:"体育中心由综合馆、篮（排）球馆、网球馆、游泳馆、羽毛球及多功能训练馆通过连廊组成。"},"col-jingguan":{label:"学院巡礼 · 经济管理学院（自贸学院）",url:"https://new.kmu.edu.cn/info/1036/14097.htm",date:"2024-10-31",type:"college"},"col-jiaoshi":{label:"学院巡礼 · 教师教育学院",url:"https://new.kmu.edu.cn/info/1036/14075.htm",date:"2024-10-27",type:"college"},"col-xueqian":{label:"学院巡礼 · 学前与特殊教育学院",url:"https://new.kmu.edu.cn/info/1036/14129.htm",date:"2024-11-01",type:"college"},"col-tiyu":{label:"学院巡礼 · 体育学院",url:"https://new.kmu.edu.cn/info/1036/14092.htm",date:"2024-10-29",type:"college"},"col-renwen":{label:"学院巡礼 · 人文学院",url:"https://new.kmu.edu.cn/info/1036/14100.htm",date:"2024-11-01",type:"college"},"col-waiguoyu":{label:"学院巡礼 · 外国语学院",url:"https://new.kmu.edu.cn/info/1036/14098.htm",date:"2024-10-31",type:"college"},"col-yinyue":{label:"学院巡礼 · 音乐舞蹈学院",url:"https://new.kmu.edu.cn/info/1036/14063.htm",date:"2024-10-23",type:"college"},"col-meishu":{label:"学院巡礼 · 美术与艺术设计学院",url:"https://new.kmu.edu.cn/info/1036/14058.htm",date:"2024-10-21",type:"college"},"col-xinxi":{label:"学院巡礼 · 信息工程学院",url:"https://new.kmu.edu.cn/info/1036/14179.htm",date:"2024-11-25",type:"college"},"col-jidian":{label:"学院巡礼 · 机电工程学院",url:"https://new.kmu.edu.cn/info/1036/14099.htm",date:"2024-11-01",type:"college"},"col-jianzhu":{label:"学院巡礼 · 建筑工程学院",url:"https://new.kmu.edu.cn/info/1036/14074.htm",date:"2024-10-25",type:"college"},"col-nongxue":{label:"学院巡礼 · 农学与生命科学学院",url:"https://new.kmu.edu.cn/info/1036/14082.htm",date:"2024-10-29",type:"college"},"col-yixue":{label:"昆明学院医学院 · 医学院简介",url:"https://yxy.kmu.edu.cn/info/1035/1374.htm",date:"页面标注 2025 年 5 月更新",type:"college"},"col-lvyou":{label:"昆明学院旅游学院 · 学院简介",url:"https://lyxy.kmu.edu.cn/xygk/xyjj.htm",date:"页面标注数据更新至 2024-10-31",type:"college"},"col-shuxue":{label:"学院巡礼 · 数学学院",url:"https://new.kmu.edu.cn/info/1036/14096.htm",date:"2024-10-28",type:"college"},"col-wuli":{label:"学院巡礼 · 物理科学与技术学院",url:"https://new.kmu.edu.cn/info/1036/14059.htm",date:"2024-10-21",type:"college"},"col-huaxue":{label:"学院巡礼 · 化学化工学院",url:"https://new.kmu.edu.cn/info/1036/14062.htm",date:"2024-10-22",type:"college"},"col-makesi":{label:"学院巡礼 · 马克思主义学院",url:"https://new.kmu.edu.cn/info/1036/14083.htm",date:"2024-10-29",type:"college"},"col-guoji":{label:"昆明学院国际学院 · 学院简介",url:"https://gjxy.kmu.edu.cn/xygk/xyjj.htm",date:"2024-10-31",type:"college"},"col-jixu":{label:"昆明学院继续教育学院 · 学院简介",url:"https://jxjy.kmu.edu.cn/info/1036/1420.htm",date:"2024-10-30",type:"college"}},Bt={name:"昆明学院",campus:"洋浦校区",english:"KUNMING UNIVERSITY · YANGPU CAMPUS",motto:"明德至善 · 知行利物",address:"云南省昆明市昆明经济技术开发区浦新路2号",postal:"650214",mapLink:"https://bkzs.kmu.edu.cn/map/",lead:"昆明学院地处中国（云南）自由贸易试验区昆明片区，是 2004 年 5 月经教育部批准，在原昆明大学和昆明师范高等专科学校基础上、整合昆明市优质教育资源组建而成的全日制公办普通本科高校。",body:"学校总占地面积 2439.18 亩，现有 20 个教学单位、65 个本科专业，涵盖经济学、教育学、文学、历史学、理学、工学、农学、医学、管理学、艺术学等 11 个学科门类。办学历史可追溯至 1903 年云南高等学堂；1927 至 1930 年，人民音乐家聂耳就读于云南省立第一师范学校。",stats:[{value:"2004",suffix:"年",label:"经教育部批准组建"},{value:"2439.18",suffix:"亩",label:"学校总占地面积"},{value:"20",suffix:"个",label:"教学单位"},{value:"65",suffix:"个",label:"本科专业"}],facts:[["教职工","1547 人"],["专任教师","1115 人"],["全日制在校生","20000 余人"],["硕士学位授权点","16 个"],["国家级一流本科专业建设点","5 个"],["校区地址","昆明经开区浦新路 2 号"]],timeline:[{year:"1903",title:"办学渊源",text:"学校办学历史可追溯到 1903 年云南高等学堂；1906 年增设师范部。"},{year:"2004",title:"昆明学院组建",text:"5 月，经教育部批准，在原昆明大学与昆明师范高等专科学校基础上组建。"},{year:"2018",title:"新增硕士学位授予单位",text:"同年通过教育部本科教学审核评估。"},{year:"2021",title:"博士单位立项建设",text:"入选云南省立项建设博士学位授予单位。"},{year:"2025",title:"全国文明校园",text:"荣获第三届全国文明校园称号。"}],leaders:[{role:"党委书记",names:["胡国云"]},{role:"校长",names:["丁文丽"]},{role:"党委副书记",names:["丁文丽","李莉"]},{role:"副校长",names:["彭志远","李剀","邓瑶","夏体渊"]},{role:"纪委书记",names:["罗荣辉"]}],identity:{image:"./assets/photos/identity-logo.jpg",alt:"昆明学院校标",paragraphs:["校标以昆明学院英文译名 Kunming University 的开头字母“KU”为主体构成元素。字母 K 的右半部分像一本展开的书，体现学校的功能特性。","两条圆弧表示昆明学院由两校合并组成，同时也构成字母“U”。标识以蓝色为主色调，寓意宽广、胸怀与知识的海洋。"]},travel:[{from:"昆明站",text:"乘地铁 1 号线至珥季路站，换乘 Z58 路至昆明学院博文楼站；或乘 140 路至羊甫车场站后步行至西门。"},{from:"昆明南站",text:"乘地铁 1 号线至珥季路站 B1 口，步行至大都购物中心站换乘 Z58 路。"},{from:"长水国际机场",text:"官网列出机场大巴 919 路 D 线至织布营站换乘 Z58 路；出租车参考价 100–120 元。"},{from:"市内公交",text:"可导航至“昆明学院洋浦校区（南门）”或“昆明学院博文楼站”。"}],travelNote:"交通信息摘自官网《校园位置》页面，公交线路、票价与运营时间可能调整；出行前请以地图软件与现场信息为准。"},ui=[{src:"./assets/photos/scenery-01.jpg",title:"听心湖畔",alt:"从高处俯瞰秋日湖面与彩林"},{src:"./assets/photos/scenery-02.jpg",title:"晨曦初遇",alt:"晨光中的校园广场与楼群"},{src:"./assets/photos/scenery-03.jpg",title:"秋之惬意",alt:"金色水杉下的校园草坪"},{src:"./assets/photos/scenery-04.jpg",title:"斑斓一角",alt:"夜晚灯光映照下的校园建筑与水面"},{src:"./assets/photos/scenery-05.jpg",title:"湖光掠影",alt:"蓝天与湖面倒影"},{src:"./assets/photos/scenery-06.jpg",title:"辉光叶华",alt:"阳光穿过秋叶照亮校园"},{src:"./assets/photos/scenery-07.jpg",title:"观物远眺",alt:"观物山石台与远处的校园楼群"},{src:"./assets/photos/scenery-08.jpg",title:"春日写意",alt:"春日花树与石墙前休息的学生"},{src:"./assets/photos/scenery-09.jpg",title:"素衣君子照",alt:"冬春之交的湖岸树木与倒影"},{src:"./assets/photos/scenery-10.jpg",title:"秋日私语",alt:"秋色中的林荫大道"},{src:"./assets/photos/scenery-11.jpg",title:"海棠清影",alt:"盛放的海棠花与教学楼"}],Ds={jingguan:{label:"经世",full:"经世 · 商学",color:"#9e783d"},shifan:{label:"师范",full:"师范 · 育人",color:"#2e7672"},renwen:{label:"人文",full:"人文 · 思辨",color:"#496b87"},yishu:{label:"艺术",full:"艺术 · 审美",color:"#ad5b47"},ligong:{label:"理工",full:"理工 · 格物",color:"#53735a"},nongyi:{label:"农医",full:"农医 · 生民",color:"#73803c"},guoji:{label:"融通",full:"国际 · 继续",color:"#735e8a"}},Jt={academic:"教学科研",culture:"文化地标",sports:"体育场馆",living:"生活服务",service:"行政保障",landmark:"景观地标"},ra={verified:{label:"官网可核",tone:"verified",help:"可在所列官方来源中直接核对。"},"verified-map":{label:"官方地图标注",tone:"verified",help:"名称、位置或功能对应来自校方数字孪生地图的公开标签。"},partial:{label:"部分可核 · 细节待确认",tone:"partial",help:"有官方资料支撑部分内容，未公开的细节不作确定表述。"},inferred:{label:"示意推断 · 待确认",tone:"inferred",help:"依据楼名、用途常识或体量做的原型判断，须经校方确认。"},unknown:{label:"暂无公开 · 待确认",tone:"unknown",help:"当前官网资料未披露，本页不以猜测填补。"}},ln=[{id:"jingguan",no:"01",name:"经济管理学院",alias:"与自贸学院一体化管理",motif:"经",group:"jingguan",buildingId:"weixing-1",source:"col-jingguan",summary:"学院成立于 1984 年（原昆明大学经济系），2021 年与自贸学院一体化管理，形成“本—硕”和留学生教育多层次培养体系。",history:[{year:"1984",title:"办学起点",text:"前身为原昆明大学经济系。"},{year:"2004",title:"首届本科",text:"开办昆明学院第一届本科专业——国际经济与贸易。"},{year:"2010",title:"设立经济学院",text:"在原有基础上设立经济学院。"},{year:"2018",title:"更名",text:"更名为经济管理学院。"},{year:"2020",title:"硕士授权",text:"获批国际商务专业硕士学位点，并于 2021 年开始招生。"},{year:"2021",title:"自贸学院",text:"新建现代产业学院——自贸学院，与经济管理学院一体化管理。"},{year:"2024",title:"创新团队",text:"获批云南省哲学社会科学“面向南亚东南亚跨境数字经济”创新团队。"}],faculty:{lead:"现有教职工 75 人，博士、硕士占比超过 90%，高级职称比例 41%。",stats:[{value:"75",unit:"人",label:"教职工"},{value:">90",unit:"%",label:"博硕占比"},{value:"41",unit:"%",label:"高级职称"},{value:"30",unit:"人",label:"双师型教师"}],details:["30 名教师具有美国注册管理会计师、注册国际商务师、中高级会计师、中高级经济师等资格证书，被认定为“双师型教师”；12 名教师具有行业、企业一线工作经历。","入选“云岭学者”“省学科带头人”“兴滇英才支持计划”“省级最美班主任”各 1 人，“三区人才”2 人。"]},programs:["国际经济与贸易","财务管理","工商管理","会计学"],degrees:["国际商务专业硕士（2021 年起招生）"],highlights:["财务管理专业：2019 年列为云南省首批一流本科建设专业","国际经济与贸易：云南省本科教学特色专业","2022 年设国际经济与贸易“自贸班”"]},{id:"jiaoshi",no:"02",name:"教师教育学院",alias:"",motif:"师",group:"shifan",buildingId:"weixing-5",source:"col-jiaoshi",summary:"小学教育专业源于 1906 年云南高等学堂师范部，百年师范脉络延续至今。学院设小学教育、教育技术学两个本科专业，并承担教育硕士培养。",history:[{year:"1906",title:"百年师范根脉",text:"小学教育专业办学历史可追溯至 1906 年云南高等学堂师范部，后历经云南省立第一师范学校、昆明师范学校、昆明师范高等专科学校等时期。"},{year:"1993 · 1998",title:"专科阶段",text:"昆明师范高等专科学校时期，1993 年招收三二分段小教专科，1998 年招收初等教育专科。"},{year:"2009",title:"教育学本科招生",text:"昆明学院成立后，2009 年教育学本科专业招生；2017 年起招收云南省小学全科公费师范生。"},{year:"2018",title:"小学教育本科",text:"小学教育本科专业招生，继续承担云南省小学全科公费师范生培养。"},{year:"2020 · 2021",title:"硕士与一流专业",text:"先后获批教育硕士专业学位授权点、国家“双万计划”省级一流专业建设点。"},{year:"2023",title:"首届教育硕士",text:"开始招收首届教育硕士（小学教育）专业学位研究生。"}],faculty:{lead:"专任教师 38 人，高级职称、博士学位与双师双能型教师均占有较高比例；另有稳定的小学一线兼职高级教师 14 人。",stats:[{value:"38",unit:"人",label:"专任教师"},{value:"44.7",unit:"%",label:"高级职称占比"},{value:"42.1",unit:"%",label:"博士学位占比"},{value:"47.4",unit:"%",label:"双师双能型占比"}],details:["45 岁以下青年教师占 63.15%。","教师队伍中有省级教学团队、校级科研团队各 1 个，省级、校级教学名师各 1 人，兴滇人才 2 人。"]},programs:["小学教育","教育技术学"],degrees:["教育硕士（2020 年获批，2023 年首届招生）"],highlights:["小学教育：省级一流专业建设点、云南省小学全科公费师范生培养","教师教育实训中心约 1900 平方米","两项教学改革项目获云南省教学成果一等奖"]},{id:"xueqian",no:"03",name:"学前与特殊教育学院",alias:"",motif:"幼",group:"shifan",buildingId:"bouxue",source:"col-xueqian",summary:"聚焦学前教育与特殊教育，形成“本—硕”培养体系；学前教育专业源于 1980 年建立的昆明幼儿师范学校，特殊教育专业开办于 2013 年。",history:[{year:"1980",title:"学前源头",text:"学前教育专业源于 1980 年建立的昆明幼儿师范学校；40 余年来培养学前教育工作者上万名。"},{year:"2013",title:"特殊教育本科",text:"开办特殊教育专业，是云南省高校第一个特教本科专业。"},{year:"2021",title:"硕士授权与专业认证",text:"获批教育专业硕士学位授权点；学前教育专业在全省同类专业中第一家通过教育部师范专业二级认证。"},{year:"2023",title:"特教认证",text:"特殊教育专业通过师范专业二级认证；学院获“云南省教育工作先进集体”称号。"},{year:"截至 2024",title:"融合教育实践",text:"学院与附属幼儿园的融合教育实践持续开展，与 55 家优质幼儿园、小学、特殊教育学校签订合作协议。"}],faculty:{lead:"教职员工 52 人，其中专任教师 46 人；高层次人才领衔、中青年教学科研骨干为主。",stats:[{value:"52",unit:"人",label:"教职员工"},{value:"46",unit:"人",label:"专任教师"},{value:"40.3",unit:"%",label:"高级职称占比"},{value:"15",unit:"人",label:"博士（另有 5 人在读）"}],details:["专任教师中有教授 6 人、副教授 15 人；博士 15 人、在读博士 5 人，博士占比 28.8%。","有云岭学者 1 人、省级教学名师 1 人、文化名家 1 人、兴滇人才 3 人、春城青年人才 2 人。"]},programs:["学前教育","特殊教育"],degrees:["教育硕士（2021 年获批）"],highlights:["学前教育：首批“双万计划”国家级一流本科专业建设点","特殊教育：云南省高校首个特教本科专业、省级一流本科专业建设点","云南省特殊教育资源中心等省级平台"]},{id:"tiyu",no:"04",name:"体育学院",alias:"",motif:"体",group:"shifan",buildingId:"gym-main",source:"col-tiyu",summary:"体育教育专业始于 1987 年，是云南省第二所开办体育教育专业的高等院校。学院在校园足球、校园跳绳、运动戒毒等领域形成特色。",history:[{year:"1987",title:"体育教育专科",text:"开始招收体育教育专科，成为云南省第二所开办体育教育专业的高等院校。"},{year:"2008",title:"本科招生",text:"开始招收体育教育专业本科。"},{year:"2020",title:"省级一流专业",text:"体育教育专业获省级一流本科专业建设点。"},{year:"2021",title:"体育硕士授权",text:"获教育部体育专业硕士学位授权点。"},{year:"2022",title:"师范专业认证",text:"通过教育部师范专业二级认证。"},{year:"2023",title:"赛场突破",text:"2021 级学生汪生艳在杭州亚运会攀岩项目女子组团体速度接力赛夺金；学院在省第十六届运动会获 39 金、30 银、20 铜。"}],faculty:{lead:"现有教授 7 人、副教授 14 人，博士 5 人、硕士 12 人，双师双能型教师 17 人，另有银龄教授 1 人。",stats:[{value:"7",unit:"人",label:"教授"},{value:"14",unit:"人",label:"副教授"},{value:"17",unit:"人",label:"双师双能型教师"},{value:"5",unit:"人",label:"博士"}],details:["建有“叶燎昆春城教学名师工作室”。","建有全国跳绳推广委员会理事单位、云南省校园足球文化教育培训基地、云南省一级社会体育指导员培训基地等平台。"]},programs:["体育教育"],degrees:["体育专业硕士（2021 年获批）"],highlights:["省级一流本科专业建设点（体育教育）","全国跳绳推广委员会理事单位","近三年获国际、国家、省部厅级比赛一等奖 60 余项"]},{id:"renwen",no:"05",name:"人文学院",alias:"",motif:"文",group:"renwen",buildingId:"humanities-college",source:"col-renwen",summary:"2011 年由原文传系与历史系合并组建，拥有中国语言文学、中国史两个一级学科硕士点，2024 年增设数字人文本科专业。",history:[{year:"2004 · 2007",title:"本科起步",text:"汉语言文学、历史学分别于 2004 年、2007 年开办本科，是学校首批、第二批办本科的师范专业。"},{year:"2011",title:"合并建院",text:"由原文学与新闻传播系、历史系合并组建人文学院。"},{year:"2018",title:"公费师范培养",text:"获批省级公费师范生培养基地，招收中文兼历史、历史兼中文等一专多能学生。"},{year:"2022",title:"国家一流专业",text:"汉语言文学获批国家一流专业建设点，并通过教育部师范专业二级认证。"},{year:"2023",title:"历史学认证",text:"历史学通过教育部师范专业二级认证。"},{year:"2024",title:"硕士点与数字人文",text:"中国史一级学科硕士点获批；数字人文专业获批，成为全国第二批、云南首个获批单位，同年 9 月首批 50 名学生报到。"}],faculty:{lead:"现有专任教师 67 名，其中教授 10 名、副教授 24 名、博士 33 名，硕士生导师 30 余名。",stats:[{value:"67",unit:"人",label:"专任教师"},{value:"10",unit:"人",label:"教授"},{value:"24",unit:"人",label:"副教授"},{value:"33",unit:"人",label:"博士"}],details:["有省市级“教学名师”4 名、省市级有突出贡献教师 4 名。","省级“高层次人才引进计划”“高层次人才培养支持计划”人才 8 名；双师双能型教师 19 人。"]},programs:["汉语言文学","历史学","数字人文"],degrees:["中国语言文学一级学科硕士点","中国史一级学科硕士点"],highlights:["汉语言文学：国家一流本科专业建设点（2022）","中国语言文学、中国史两个一级学科硕士点","2024 年获批数字人文新专业，云南首个"]},{id:"waiguoyu",no:"06",name:"外国语学院",alias:"",motif:"语",group:"renwen",buildingId:"bowen-1",source:"col-waiguoyu",summary:"设英语（师范类）与泰语两个本科专业，着力培养英语教师和泰英双语复合型人才；2024 年获批翻译专业硕士学位点。",history:[{year:"40 余年",title:"英语师范传承",text:"英语专业传承原昆明高等师范专科学校外语系 40 余年的办学历史。"},{year:"近 20 年",title:"泰语专业积累",text:"泰语专业依托原昆明大学旅游系泰语导游专业近 20 年的办学经验。"},{year:"2017",title:"一本批次招生",text:"英语专业自 2017 年起按一本批次招生。"},{year:"2023",title:"师范专业认证",text:"英语专业通过教育部师范专业二级认证。"},{year:"2024",title:"翻译硕士",text:"翻译专业硕士学位点获批并启动招生，聚焦地方文化外译。"}],faculty:{lead:"现有教职工 78 人，其中专任教师 70 人，高级职称占比 40.8%，并长期聘请外籍教师任教。",stats:[{value:"78",unit:"人",label:"教职工"},{value:"70",unit:"人",label:"专任教师"},{value:"40.8",unit:"%",label:"高级职称占比"},{value:"10",unit:"%",label:"博士占比（另有 3 人在读）"}],details:["现有在校生 934 人。","学院与校外 43 家单位签订教育实习实践基地协议。"]},programs:["英语（师范类）","泰语"],degrees:["翻译专业硕士（2024 年获批）"],highlights:["英语专业通过教育部师范专业二级认证（2023）","泰语专业：泰英双语复合型人才培养","省级一流课程 1 项、校级一流课程 11 项"]},{id:"yinyue",no:"07",name:"音乐舞蹈学院",alias:"2021 年新增聂耳音乐学院",motif:"乐",group:"yishu",buildingId:"music",source:"col-yinyue",summary:"赓续聂耳精神，2019 年更名为音乐舞蹈学院，2021 年新增聂耳音乐学院；音乐学为国家级一流本科专业建设点，2024 年新增音乐专业硕士点。",history:[{year:"发展沿革",title:"从音乐组到音乐学院",text:"历经昆明师范学校音乐组、昆明师范高等专科学校音乐教育系、昆明学院音乐系和昆明学院音乐学院等发展阶段。"},{year:"2019",title:"更名",text:"2019 年 3 月更名为音乐舞蹈学院。"},{year:"2021",title:"聂耳音乐学院",text:"为继承和发扬聂耳精神，联合国内外大师团队新增聂耳音乐学院；舞蹈学入选云南省一流本科专业建设点。"},{year:"2022",title:"国家一流专业",text:"音乐学入选国家一流本科专业建设点，并通过教育部师范类专业第二级认证。"},{year:"2023",title:"舞蹈学认证",text:"舞蹈学通过教育部师范类专业第二级认证。"},{year:"2024",title:"音乐硕士",text:"新增音乐专业硕士点，分设声乐表演、器乐表演和音乐教育三个方向。"}],faculty:{lead:"现有教职工 58 人，其中正高 8 人（含一级演员 2 人）、副高 16 人（含二级演员 1 人），硕士生导师 12 人。",stats:[{value:"58",unit:"人",label:"教职工"},{value:"8",unit:"人",label:"正高（含一级演员 2 人）"},{value:"16",unit:"人",label:"副高"},{value:"10",unit:"人",label:"博士（另有 4 人在读）"}],details:["现有硕士生导师 12 人，在读博士 4 人。","学院建有云南跨境少数民族歌舞乐数字化保护与传承基地、云南美育素质教育研究院等平台。"]},programs:["音乐学","音乐表演","作曲与作曲技术理论","舞蹈学","舞蹈学（体育舞蹈方向）"],degrees:["音乐专业硕士（2024 年新增）"],highlights:["音乐学：国家级一流本科专业建设点","舞蹈学：云南省一流本科专业建设点","全国民族团结进步模范集体"]},{id:"meishu",no:"08",name:"美术与艺术设计学院",alias:"",motif:"美",group:"yishu",buildingId:"art",source:"col-meishu",summary:"2008 年整合建院，形成美术学与设计学多专业并行的办学格局。视觉传达设计、环境设计为云南省首批一流本科专业建设点。",history:[{year:"2008",title:"整合建院",text:"10 月，由原昆明师范高等专科学校美术学专业与昆明大学艺术设计专业整合建院；同年艺术设计专业环境设计、平面设计方向招生。"},{year:"2009 · 2010",title:"专业拓展",text:"2009 年艺术设计专业数字媒体方向招生，2010 年产品设计专业招生。"},{year:"2012 · 2014",title:"美术学与服装设计",text:"2012 年美术学专业（师范类）招生，2014 年服装与服饰设计专业招生。"},{year:"2019",title:"省级一流专业",text:"视觉传达设计、环境设计获批云南省首批“双万计划”一流本科专业建设点。"},{year:"2023",title:"现代艺术创新产业学院",text:"依托设计学相关专业建设昆明学院现代艺术创新产业学院，2024 年开始招生。"}],faculty:{lead:"教职工合计 77 人，其中在编在岗教师 66 人；现有教授 10 人、副教授 19 人、博士 14 人（含在读 3 人）。",stats:[{value:"77",unit:"人",label:"教职工"},{value:"10",unit:"人",label:"教授"},{value:"19",unit:"人",label:"副教授"},{value:"21",unit:"人",label:"双师双能型教师"}],details:["另有柔性引进人才 1 人、银龄教师 2 人、准聘教师 4 人、科研助理 3 人。","现有在校学生 1443 人；建有实习实训实践基地 20 余个、专业研究所 2 个。"]},programs:["美术学","视觉传达设计","环境设计","产品设计","服装与服饰设计"],degrees:[],highlights:["视觉传达设计、环境设计：云南省首批一流本科专业建设点","“一空间、两机构、五基地”实践教学平台","连续多年参与中国国际大学生时装周"]},{id:"xinxi",no:"09",name:"信息工程学院",alias:"",motif:"信",group:"ligong",buildingId:"weishi-1",source:"col-xinxi",summary:"源于原昆明师范高等专科学校计算机系与昆明大学计算机教研室，2019 年更名为信息工程学院；2021 年获电子信息专业硕士授权点。",history:[{year:"2008",title:"整合与本科招生",text:"两校计算机专业办学资源整合为计算机与网络技术系，开始招收第一届计算机科学与技术专业本科生。"},{year:"2011",title:"组建信息技术学院",text:"2011 年 3 月组建信息技术学院。"},{year:"2019",title:"更名",text:"2019 年 4 月更名为信息工程学院。"},{year:"2021",title:"硕士授权点",text:"获电子信息专业硕士授权点，形成“本—硕”培养层次。"},{year:"2023",title:"产业学院",text:"获批工信部大数据应用“专精特新”产业学院，推进计算机应用型专业群建设。"}],faculty:{lead:"现有教职工 55 人，其中正高级职称 7 人、副高级职称 21 人，高级职称占比 50.9%；博士 18 人，占比 32.72%。",stats:[{value:"55",unit:"人",label:"教职工"},{value:"50.9",unit:"%",label:"高级职称占比"},{value:"18",unit:"人",label:"博士"},{value:"32.72",unit:"%",label:"博士占比"}],details:["有云南省政府特殊津贴专家 1 人，云南省中青年学术和技术带头人 1 人，云南省技术创新人才 1 人。","拥有云南省智能物流装备与系统重点实验室等平台及团队 10 余个。"]},programs:["计算机科学与技术","物联网工程","软件工程","数据科学与大数据技术"],degrees:["电子信息专业硕士"],highlights:["物联网工程：云南省级一流专业建设点","国家级新工科研究与实践项目","工信部大数据应用“专精特新”产业学院"]},{id:"jidian",no:"10",name:"机电工程学院",alias:"",motif:"机",group:"ligong",buildingId:"mechatronics",source:"col-jidian",summary:"始建于 1984 年，累计培养应用型人才 9400 余人；设机械硕士专业学位授权点，面向智能制造与先进制造培养应用型人才。",history:[{year:"1984",title:"办学起点",text:"学院始建于 1984 年，至今已有 40 余年办学历史，累计培养应用型人才 9400 余人。"},{year:"专业拓展",title:"新工科布局",text:"现开设机械设计制造及其自动化、电气工程及其自动化、智能制造工程 3 个本科专业，并设机械硕士专业学位授权点。"},{year:"平台建设",title:"实验与科研",text:"拥有云南省先进制造技术实验教学示范中心、云南省智能物流装备与系统重点实验室、云南（昆明）沈卫明智能制造技术院士工作站。"},{year:"产教融合",title:"协同育人",text:"与昆船智能、云内动力等 20 余家先进制造企业共建实践基地；共建智能制造产业学院与西南地区首个 CSWA 考试中心。"}],faculty:{lead:"现有教职工 49 人，教授、副教授高级职称教师 21 人，高级工程师 1 人、高级实验师 2 人；博士 15 人，在读博士 3 人。",stats:[{value:"49",unit:"人",label:"教职工"},{value:"21",unit:"人",label:"教授、副教授"},{value:"15",unit:"人",label:"博士"},{value:"22",unit:"人",label:"双师双能型教师"}],details:["双师双能型教师 22 人，占专任教师 52%。","聘请国内一流高校教授 12 人、企业技术专家 30 余人参与专业建设，柔性引进云南省首席技师 2 人。"]},programs:["机械设计制造及其自动化","电气工程及其自动化","智能制造工程"],degrees:["机械硕士专业学位授权点"],highlights:["机械设计制造及其自动化：云南省特色专业、卓越工程师培养计划建设点","智能制造工程：云南省一流本科专业建设点","云南省智能物流装备与系统重点实验室"]},{id:"jianzhu",no:"11",name:"建筑工程学院",alias:"",motif:"筑",group:"ligong",buildingId:"arch-eng-college",source:"col-jianzhu",summary:"前身为原昆明大学建工系，已有 40 余年高等教育办学历史；土木工程、水利水电工程、工程造价为省级一流本科专业建设点。",history:[{year:"40 余年",title:"建工传承",text:"学院前身为原昆明大学建工系，已有 40 余年的高等教育办学历史。"},{year:"专业格局",title:"四专业并行",text:"现设土木工程、水利水电工程、工程造价、建筑学 4 个本科专业，并设土木水利硕士专业学位授权点。"},{year:"平台建设",title:"实验条件",text:"实验室面积 10000 余平方米，为云南省土木工程实验教学示范中心；有专业实验室 22 个。"},{year:"产教融合",title:"实践育人",text:"与 20 多家知名企业共建实践教学基地；截至文章发布，学生获省部级以上奖项 210 余项。"}],faculty:{lead:"现有教职工 62 人，其中教授、副教授 25 人，具有博士学位的教师 20 人；70% 的专任教师为学校认定的“双师双能型”教师。",stats:[{value:"62",unit:"人",label:"教职工"},{value:"25",unit:"人",label:"教授、副教授"},{value:"20",unit:"人",label:"博士学位教师"},{value:"70",unit:"%",label:"专任教师为双师双能型"}],details:["专任教师中有云南省有突出贡献优秀专业技术人才、云南省优秀教师、工程抗震审查专家等。","4 名教师受聘为云南省教育厅相关专业教学指导委员会委员或副主任委员。"]},programs:["土木工程","水利水电工程","工程造价","建筑学"],degrees:["土木水利硕士专业学位授权点"],highlights:["土木工程、水利水电工程、工程造价：省级一流本科专业建设点","云南省土木工程实验教学示范中心","实验室面积 10000 余平方米"]},{id:"nongxue",no:"12",name:"农学与生命科学学院",alias:"",motif:"农",group:"nongyi",buildingId:"agriculture",source:"col-nongxue",summary:"2019 年由原农学院与原生命科学与技术系合并组建；现设 5 个本科专业和农业专业硕士点，聚焦都市农业与生命科学应用型人才培养。",history:[{year:"2007 · 2010",title:"专业积累",text:"生物科学（2007）、园艺（2010）先后开始本科招生。"},{year:"2016 · 2017",title:"专业拓展",text:"动物医学（2016）、植物保护（2017）开始招生。"},{year:"2019",title:"合并组建",text:"原农学院与原生命科学与技术系合并组建农学与生命科学学院；现设农业专业硕士点。"},{year:"2021",title:"博士培育",text:"获校级博士学位培育建设单位。"},{year:"2023",title:"智慧农业",text:"智慧农业本科专业首届招生；动物医学专业学制变更为五年制。"}],faculty:{lead:"在职教职工 112 人，其中专任教师 86 人、博士 72 人；正高级职称 22 人、副高级职称 38 人，双师型教师 52 人。",stats:[{value:"112",unit:"人",label:"在职教职工"},{value:"86",unit:"人",label:"专任教师"},{value:"72",unit:"人",label:"博士"},{value:"52",unit:"人",label:"双师型教师"}],details:["正高级职称 22 人、副高级职称 38 人，讲师 45 人。","组成 21 个教学团队和 12 个重点建设科研团队；有云南省“兴滇英才”青年人才 9 人等。"]},programs:["园艺","植物保护","智慧农业","动物医学","生物科学（师范类）"],degrees:["农业专业硕士"],highlights:["5 个本科专业：园艺、植物保护、智慧农业、动物医学、生物科学","农业专业硕士点、校级博士学位培育建设单位","近五年承担科研项目 400 余项、经费 6000 余万元"]},{id:"yixue",no:"13",name:"医学院",alias:"",motif:"医",group:"nongyi",buildingId:"med-college",source:"col-yixue",summary:"办学渊源可追溯至 1953 年成立的昆明市卫生学校，2010 年成立医学院；现形成医、药、护、技协同发展的专业格局。",history:[{year:"1953",title:"办学渊源",text:"办学历史可追溯至 1953 年成立的昆明市卫生学校。"},{year:"2009",title:"整体并入",text:"7 月，昆明市卫生学校整体并入昆明学院，改为医学中专部。"},{year:"2010",title:"成立医学院",text:"4 月成立医学院，同年护理学本科专业等多个专业开始招生。"},{year:"2015—2020",title:"专业拓展",text:"药学（2015）、医学检验技术（2016）、临床医学（2018）、康复治疗学（2020）本科专业陆续开设。"},{year:"2021 · 2023",title:"硕士培养",text:"2021 年获批“生物与医药”专业硕士学位授权点，2023 年起招生。"}],faculty:{lead:"截至 2024 年末，在职教职工 75 人，其中专任教师 72 名；教授 7 名、副教授 24 名，博士学位教师 28 名，硕士学位教师 35 名。",stats:[{value:"75",unit:"人",label:"在职教职工"},{value:"72",unit:"人",label:"专任教师"},{value:"28",unit:"人",label:"博士学位教师"},{value:"55.56",unit:"%",label:"双师双能型教师占比"}],details:["40 名教师具备执业医师等相关资格。","有国务院政府特殊津贴获得者 1 名、云南省“兴滇英才支持计划”青年人才 4 名等。"]},programs:["护理学","药学","医学检验技术","临床医学","康复治疗学"],degrees:["生物与医药专业硕士（2023 年起招生）"],highlights:["护理学：云南省一流专业","直属附属医院 1 所、非直属附属医院 4 所、教学医院 23 所","114 间实验室，建筑面积 1.83 万平方米"]},{id:"lvyou",no:"14",name:"旅游学院",alias:"现代旅游餐饮产业学院",motif:"旅",group:"jingguan",buildingId:"weixing-4",source:"col-lvyou",summary:"始建于 1986 年，是我国西南地区高等院校中创办最早的旅游院系；酒店管理为国家级一流本科专业建设点，2023 年开始招收旅游管理专业硕士（MTA）。",history:[{year:"1986",title:"办学起点",text:"学院始建于 1986 年，是我国西南地区高等院校中创办最早的旅游院系。"},{year:"专业建设",title:"三专业格局",text:"现设旅游管理、酒店管理、烹饪与营养教育 3 个本科专业；酒店管理为国家级一流本科专业建设点。"},{year:"2021",title:"现代旅游餐饮产业学院",text:"现代旅游餐饮产业学院成立。"},{year:"2023",title:"MTA 与省级产业学院",text:"开始招收旅游管理专业硕士（MTA）；8 月获省级现代产业学院立项。"},{year:"2024",title:"专业认可",text:"软科 2024 中国大学专业排名中，烹饪与营养教育、酒店管理为 B+，旅游管理为 B。"}],faculty:{lead:"现有在编教职工 57 名，其中教授 6 名、副教授 13 名，19 名教师拥有博士学位，双师双能型教师 23 人。",stats:[{value:"57",unit:"人",label:"在编教职工"},{value:"6",unit:"人",label:"教授"},{value:"13",unit:"人",label:"副教授"},{value:"19",unit:"人",label:"博士学位教师"}],details:["有兴滇英才教学名师 1 名、云岭技师 2 名；双师双能型教师 23 人。","多名教师具有美国、加拿大、瑞士、德国、法国、澳大利亚、韩国、泰国等国家留学经历。"]},programs:["旅游管理","酒店管理","烹饪与营养教育"],degrees:["旅游管理专业硕士（MTA，2023 年起招生）"],highlights:["酒店管理：国家级一流本科专业建设点","旅游管理、烹饪与营养教育：省级一流专业建设点","与瑞士 SEG 教育集团合作引入 8 门国际课程"]},{id:"shuxue",no:"15",name:"数学学院",alias:"",motif:"数",group:"ligong",buildingId:"weizhen-2",source:"col-shuxue",summary:"办学肇始于 1978 年昆明师范专科数学系，历经四十年发展。数学与应用数学是昆明学院 2004 年首批四个本科专业之一。",history:[{year:"1978",title:"办学肇始",text:"昆明师范专科数学系；此后历经昆明师范（高等）专科学校数学系等阶段。"},{year:"2004",title:"首批本科",text:"数学与应用数学专业成为昆明学院首批招生的四个本科专业之一。"},{year:"2014",title:"应用统计学",text:"获准设置应用统计学专业，同年招收本科生。"},{year:"2019",title:"更名数学学院",text:"由数学系更名为数学学院。"},{year:"2021",title:"省级一流专业",text:"应用统计学入选云南省一流本科专业建设点；数学与应用数学 2019 年为省级一流专业建设点。"},{year:"2024",title:"卓越师范生基地",text:"与云南师范大学实验学校签署协议，共建“卓越师范生培养基地”。"}],faculty:{lead:"现有教职工 46 人，其中专任教师 41 人；教授 4 人、副教授 16 人，博士 15 人、硕士 20 人。",stats:[{value:"46",unit:"人",label:"教职工"},{value:"41",unit:"人",label:"专任教师"},{value:"4",unit:"人",label:"教授"},{value:"16",unit:"人",label:"副教授"}],details:["有云南省“高层次人才引进计划”青年人才 1 人、云南省“兴滇英才支持计划”青年人才 1 人。","昆明市中青年学术技术带头人（或后备人选）3 人，“西部之光”访问学者 1 人。"]},programs:["数学与应用数学","应用统计学"],degrees:[],highlights:["数学与应用数学：省级一流本科专业建设点（2019）","应用统计学：省级一流本科专业建设点（2021）","2022 年通过师范专业认证"]},{id:"wuli",no:"16",name:"物理科学与技术学院",alias:"",motif:"物",group:"ligong",buildingId:"weizhen-1",source:"col-wuli",summary:"始建于 1978 年，设物理学（师范类）本科专业与物理学一级学科硕士点。物理学为国家级一流本科专业建设点。",history:[{year:"1978",title:"办学起点",text:"学院始建于 1978 年，迄今已有 40 余年办学积淀。"},{year:"2016",title:"省一流学科",text:"物理学被评为云南省高校一流学科（B 类高原学科）。"},{year:"2018 · 2019",title:"硕士授权与招生",text:"2018 年获批物理学一级学科硕士学位授权点，2019 年正式招生。"},{year:"2019 · 2020",title:"国家一流专业",text:"2019 年入选首批省级一流本科专业建设点，2020 年入选国家级一流本科专业建设点。"},{year:"2021",title:"博士点培育",text:"获批物理学博士学位授权点培育立项建设。"},{year:"2022",title:"师范专业认证",text:"通过师范专业第二级认证；云南省本科专业综合评价为 C+。"}],faculty:{lead:"现有教职工 34 人，其中全职聘用南京大学二级教授 1 人，正高级职称 5 人、副高级职称 11 人，具有博士学位的教师 21 人。",stats:[{value:"34",unit:"人",label:"教职工"},{value:"5",unit:"人",label:"正高级职称"},{value:"11",unit:"人",label:"副高级职称"},{value:"21",unit:"人",label:"博士学位教师"}],details:["有省委联系专家 1 人、云南省中青年学术技术带头人 1 人、“兴滇英才”青年拔尖人才 7 人。","物理学硕士点现有硕士生导师 26 人。"]},programs:["物理学（师范类）"],degrees:["物理学一级学科硕士点","物理学博士学位授权点培育建设项目"],highlights:["物理学：国家级一流本科专业建设点（2020）","云南省高校人工微结构科技创新团队","实验室总面积约 5000 平方米，仪器设备总值 1800 余万元"]},{id:"huaxue",no:"17",name:"化学化工学院",alias:"",motif:"化",group:"ligong",buildingId:"weizhen-3",source:"col-huaxue",summary:"前身为原昆明师范高等专科学校化学系，2019 年改为化学化工学院；设化学、化学工程与工艺两个本科专业和材料与化工专业硕士点。",history:[{year:"前身",title:"化学系源流",text:"前身为原昆明师范高等专科学校化学系。"},{year:"2008",title:"本科起步",text:"昆明学院组建后更名为化学科学与技术系，开始建设第一个本科专业。"},{year:"2019",title:"更名化学化工学院",text:"2019 年改为化学化工学院。"},{year:"2021",title:"省级教师团队",text:"获化学化工学科建设云南省黄大年式教师团队荣誉称号。"},{year:"2023",title:"培养成效",text:"2023 年毕业生考研升学率达 32%；化学专业为云南省应用型示范专业、省级一流专业建设点。"}],faculty:{lead:"现有教职工 56 人，其中教授及研究员 11 人、副高职称 22 人，高级职称占 58.9%；博士 48 人，占比 85.7%。",stats:[{value:"56",unit:"人",label:"教职工"},{value:"48",unit:"人",label:"博士"},{value:"85.7",unit:"%",label:"博士占比"},{value:"58.9",unit:"%",label:"高级职称占比"}],details:["有云南省“兴滇英才计划”青年人才 5 人、青年拔尖人才 3 人，云南省中青年学术与技术后备人才 3 人。","在校学生 827 人；2021—2023 级约有 54% 的本科生进入导师科研实验室。"]},programs:["化学","化学工程与工艺"],degrees:["材料与化工专业学位硕士点"],highlights:["化学：云南省应用型示范专业、省级一流专业建设点","云南省金属有机分子材料与器件重点实验室","近五年承担 15 项国家自然科学基金"]},{id:"makesi",no:"18",name:"马克思主义学院",alias:"",motif:"思",group:"renwen",buildingId:"weixing-3",source:"col-makesi",summary:"2016 年成立，承担全校思想政治理论课教学任务；思想政治教育专业为省级一流本科专业建设点，2024 年通过教育部师范专业二级认证。",history:[{year:"1978 · 1984",title:"源流",text:"前身为 1978 年成立的昆明师范高等专科学校德育教研室和 1984 年成立的昆明大学基础部。"},{year:"2008",title:"两校合并",text:"两校合并为昆明学院思想政治理论课教学科研部。"},{year:"2016",title:"成立学院",text:"昆明学院马克思主义学院成立。"},{year:"2021",title:"一流专业与硕士点建设",text:"获批省级马克思主义理论一级学科硕士点建设单位；思想政治教育专业获批省级一流专业建设点。"},{year:"2024",title:"师范专业认证",text:"10 月，思想政治教育专业正式通过教育部师范专业二级认证；2023 级新生按一本第一批次录取。"}],faculty:{lead:"现有专任教师 62 人，其中教授 6 人、副教授 24 人，高级职称人员占比 48.39%；硕博士占 83.87%。",stats:[{value:"62",unit:"人",label:"专任教师"},{value:"6",unit:"人",label:"教授"},{value:"24",unit:"人",label:"副教授"},{value:"13",unit:"人",label:"博士"}],details:["专任教师中有博士 13 人，“春城计划”青年拔尖人才 3 人。","承担全校思想政治理论课教学任务；在校生 352 人。"]},programs:["思想政治教育"],degrees:["省级马克思主义理论一级学科硕士点建设单位（2021）"],highlights:["思想政治教育：省级一流本科专业建设点","2024 年 10 月通过教育部师范专业二级认证","与昆明市多所中学共建协同育人基地"]},{id:"guoji",no:"19",name:"国际学院",alias:"",motif:"国",group:"guoji",buildingId:"boshi-3",source:"col-guoji",summary:"成立于 2018 年 11 月，是学校国际化进程的窗口和平台，统筹留学生招生、学籍、日常管理与通识教育，并开展长短期国际合作项目。",history:[{year:"2018.11",title:"学院成立",text:"国际学院成立，成为昆明学院国际化进程的窗口和平台。"},{year:"职能",title:"留学生教育",text:"统筹留学生招生、学籍、日常管理、外事管理与通识教育，开展长短期国际合作项目。"},{year:"项目",title:"多层次培养",text:"现有中文授课本科项目 60 余个、硕士项目及汉语预科项目，涵盖 11 个学科门类。"},{year:"文化体验",title:"中华文化和职业技能培训",text:"开设中国书画、中国烹饪、茶艺、云南陶艺、扎染、咖啡师、调酒师等培训项目。"}],faculty:{lead:"现有教师 6 人，其中教授 1 人、博士 2 人；多数教师曾赴美国、西班牙、芬兰、英国、泰国、缅甸等国进修。",stats:[{value:"6",unit:"人",label:"教师"},{value:"1",unit:"人",label:"教授"},{value:"2",unit:"人",label:"博士"},{value:"94",unit:"名",label:"全日制留学生"}],details:["教师队伍之外，学院还有一支校内外教学经验丰富的兼职教师队伍。","官网简介同时说明，学院开展针对留学生的中华文化和职业技能培训项目。"]},programs:["汉语预科","中文授课本科项目（全校 60 余个）","中文授课硕士项目"],degrees:[],highlights:["统筹全校留学生教育与国际合作项目","涵盖经济学、法学、教育学、文学、历史学、理学、工学、农学、医学、管理学、艺术学等 11 个学科门类","面向 29 个国家开展留学生教育（学校简介口径）"]},{id:"jixu",no:"20",name:"继续教育学院",alias:"",motif:"继",group:"guoji",buildingId:null,source:"col-jixu",summary:"2012 年 3 月组建，承担高等学历继续教育、教师培训与职业技能培训鉴定；履行三个省市级教师培训中心的职责。",history:[{year:"2012.03",title:"组建成立",text:"在原成人教育处和职业技术教育中心的基础上组建继续教育学院。"},{year:"培训体系",title:"三个教师培训中心",text:"履行云南省中小学（含幼儿园）教师发展中心、云南省幼儿教师培训中心、昆明市中小学教师继续教育中心职责。"},{year:"学历教育",title:"12 个继续教育本科专业",text:"设有教育学、学前教育、汉语言文学、烹饪与营养教育、护理学等 12 个本科专业；至 2024 年有 4 个校外教学点、在籍学生 11000 余人。"},{year:"2022",title:"教学成果",text:"《农村中小学骨干教师“三段式双驱动”培训创新实践》获云南省优秀教学成果一等奖。"}],faculty:{lead:"官网当前简介未披露专任教师总数与职称结构，需向学院核实；以下为公开的办学队伍与平台信息。",stats:[],details:["学院内设办公室、教师培训部、职成教部。","每年培训各级各类教师 5000 余人；累计培训鉴定人数上万人。","承担昆明市职业技术教育中心、昆明学院职业培训站、云南省第 116 职业技能鉴定所等职能。"]},programs:["教育学","学前教育","汉语言文学","烹饪与营养教育","护理学","另有 7 个继续教育本科专业"],degrees:[],programsNote:"以上为高等学历继续教育专业口径，非全日制普通本科招生专业。",highlights:["三个省市级教师培训中心","在籍继续教育学生 11000 余人（截至 2024 年）","每年培训各级各类教师 5000 余人"]}],Xh={gable:"双坡屋顶",flat:"平屋顶",diag:"四坡屋顶"},ol={phase1:{label:"2009.08 开工 — 2013.06 整体完工",state:"partial",note:"官方《洋浦校区改扩建》列出的是一期工程整体工期；不是该栋单栋的开工、竣工日期。一期实际占用土地 1521.7 亩，批复建筑面积 17.5 万㎡，实际竣工约 17.98 万㎡。",sources:["construction"]},phase2:{label:"2012 年初起 — 至 2024 年底陆续竣工",state:"partial",note:"官方《洋浦校区改扩建》给出的是二期整体区间；单栋开工、封顶、竣工日期未公开。二期位于洋浦校区以北，用地 270 余亩，至 2024 年底实际竣工约 11 万㎡。",sources:["construction"]},unknown:{label:"公开资料暂未载明单栋建造年份",state:"unknown",note:"未在校方公开资料中找到该栋的建造时间，需向校方确认。本页不填入未经核实的年份。",sources:[]}},$h={boya:{function:"官方数字地图称其为洋浦校区的标志性主教学楼，也是校园内最具辨识度的建筑之一。“博雅”之名源自《后汉书·杜林传》“博雅多通，称为任职相”，寓意品行端正、博学多识。具体教室、学院与办公用房分配未见公开。",functionState:"verified",structure:"官方实景图显示：长条形主楼两翼展开，中央有贯穿式门洞，屋面为双坡顶。本页用两翼加顶部连廊的三段式体量近似这一外观特征。",structureState:"partial",structureNote:"外观特征据官方实景图；内部层数、隔墙与结构形式未公开。一期公示建筑面积 35,052.81㎡。",image:"./assets/photos/borrowed.jpg",imageCaption:"博雅楼 · 官方数字孪生地图提供实景照片",sources:["map","construction"]},library:{function:"官方数字地图称其为学校标志性建筑之一，坐落于校园中心，依山傍水，与聂耳广场交相辉映。具体楼层借阅、自习与办公分区未公开。",functionState:"verified",structure:"总建筑面积 40,093㎡；主体建筑 8 层。官方数字地图给出其蓝灰色坡屋顶的平面体量。本页的立面与窗格为示意，不是实测施工图。",structureState:"partial",structureNote:"面积、层数由校方数字地图简介披露；内部隔墙、阅览座位数与结构形式待馆方确认。",image:"./assets/photos/library.jpg",imageCaption:"图书馆 · 官方数字孪生地图提供实景照片",sources:["map"]},music:{function:"官方数字地图标注为音乐舞蹈学院所在楼。学院官网介绍，音乐楼内设琴房、专业音乐教室、排练与艺术实践空间。",functionState:"verified-map",structure:"学院官网列出的音乐楼设施包括：琴房 188 间、多媒体专业音乐教室 6 间、专业录音制作室 1 间、MIDI 教室 1 间、数码钢琴教室 2 间、艺术实践剧场 1 间、舞蹈教室 5 间、专业阅览室 1 间等。一期公示建筑面积 7,297.72㎡。",structureState:"verified",structureNote:"设施清单与一期面积均有官方来源；内部平面与结构形式仍未公开。",sources:["map","construction","col-yinyue"]},"gym-main":{function:"官方数字地图标注为体育学院所在楼。后勤管理中心介绍，体育中心由综合馆、篮（排）球馆、网球馆、游泳馆、羽毛球及多功能训练馆通过上下连廊连接成整体馆群。",functionState:"verified",structure:"综合馆是体育中心馆群的一员，承担体育教学、运动训练与大型活动。后勤官网称体育中心总建筑面积 18,275㎡；基建处一期清单另列“体育馆”19,511.33㎡，两个口径的统计范围可能不同。",structureState:"partial",structureNote:"大跨度屋盖与比赛厅为常见场馆做法，但本栋结构形式未公开；二期/一期逐栋对应关系待校方确认。",areaNote:"一期项目清单中的“体育馆”可能包含本馆群，尚待逐栋确认。",sources:["map","sports","construction"]},"gym-basketball":{function:"室内篮球教学与训练场馆。后勤官网将馆群内的场馆称为“篮（排）球馆”，公开开放安排中亦以“篮排球馆”列出。",functionState:"verified",structure:"官方数字地图给出矩形大跨度场馆体量，屋顶为四坡形式。推测内部为比赛/训练厅加辅助用房；屋盖结构、看台与层数未公开。",structureState:"inferred",sources:["map","sports"]},"gym-swimming":{function:"室内游泳教学与训练场馆（据官方地图名称与体育中心馆群说明）。",functionState:"verified",structure:"官方数字地图给出矩形大跨度场馆体量，四坡屋顶。推测内部为泳池大厅、更衣淋浴及设备辅助空间；池道数量与结构形式待确认。",structureState:"inferred",sources:["map","sports"]},"gym-tennis":{function:"室内网球馆，体育中心馆群之一（据官方地图名称与后勤官网馆群说明）。",functionState:"verified",structure:"官方数字地图给出矩形场馆体量。推测为网球厅加辅助空间；具体场地片数、层数和屋盖形式未公开。",structureState:"inferred",sources:["map","sports"]},"gym-tennis-south":{function:"官方数字地图在南侧另标一处“网球馆”。其具体教学归属与开放安排待校方确认。",functionState:"verified-map",structure:"官方数字地图给出矩形场馆体量（平屋顶）；内部场地片数、结构与用途细节均未见公开。",structureState:"inferred",sources:["map"]},"gym-badminton":{function:"室内羽毛球及多功能训练馆，体育中心馆群之一（据官方地图名称与后勤官网馆群说明）。",functionState:"verified",structure:"官方数字地图给出矩形大跨度体量。推测内部为羽毛球场地及多功能训练空间；场地片数与结构形式待确认。",structureState:"inferred",sources:["map","sports"]},auditorium:{function:"学生会堂：集会、文艺演出等大型活动空间（据名称与校园用途推断）。一期公示建筑面积 5,044.86㎡。",functionState:"inferred",structure:"官方数字地图显示为双坡屋顶的大体量建筑，约 46m × 72m。推测内部为观众厅、舞台与辅助用房；座席、层数及结构形式未公开。",structureState:"inferred",sources:["map","construction"]},admin:{function:"学校行政办公楼。基建处一期清单中列有“行政办公楼”，与本栋可能对应。",functionState:"partial",structure:"官方数字地图给出约 72.8m × 15m 的条形平面、平屋顶体量。推测为办公室、会议室及服务窗口组成的行政办公布局；一期公示建筑面积 16,636.49㎡。",structureState:"inferred",sources:["map","construction"]},medical:{function:"医学教学与实验楼（据楼名与相邻医学院标注推断）。医学院官网显示，学院实验室共 114 间、建筑面积 1.83 万㎡，含全院用房，并非本栋单栋数据。",functionState:"inferred",structure:"官方数字地图给出条形平面、平屋顶体量。推测为医学基础实验室、教室与实训空间；一期清单“医学楼”公示建筑面积 18,506.80㎡。",structureState:"inferred",sources:["map","construction","col-yixue"]},"med-college":{function:"官方数字地图把“医学院”标签标在这栋未命名单体上。相邻另有名为“医学楼”的单体；学院实际房间分配与楼名对应应以校方为准。",functionState:"verified-map",structure:"官方数字地图给出约 78.9m × 18.5m 的条形平面、平屋顶体量。学院资料显示其实验室共 114 间，但本栋内部构造未公开。",structureState:"inferred",sources:["map","col-yixue"]},agriculture:{function:"官方数字地图标注为农学与生命科学学院所在楼。一期清单“农学楼”公示建筑面积 18,873.92㎡。",functionState:"verified-map",structure:"官方数字地图给出条形平面、平屋顶体量。推测为教室、实验室及教师办公；具体楼层和实验平台分布未公开。",structureState:"inferred",sources:["map","construction","col-nongxue"]},art:{function:"官方数字地图标注为美术与艺术设计学院所在楼。一期清单“美术楼”公示建筑面积 6,765.56㎡。",functionState:"verified-map",structure:"官方数字地图给出条形平面、平屋顶体量。推测内部为画室、设计工作室、展厅与办公空间；层数与内部隔断待确认。",structureState:"inferred",sources:["map","construction","col-meishu"]},culinary:{function:"烹饪实训与餐饮教学空间（据楼名及旅游学院烹饪与营养教育专业设置推断）。官方地图未给它标注学院标签。",functionState:"inferred",structure:"官方数字地图给出约 13.6m × 33m 的体量。基建处一期清单有“烹饪实验楼”3,377.52㎡，可能即本栋；内部推测为示范厨房、实训操作间与排烟管井，待确认。",structureState:"inferred",areaNote:"一期清单称“烹饪实验楼”，与本栋“烹饪实训大楼”的名称对应需校方确认。",sources:["map","construction","col-lvyou"]},mechatronics:{function:"官方数字地图标注为机电工程学院。校方资料显示学院建有云南省先进制造技术实验教学示范中心、智能物流装备与系统重点实验室等平台。",functionState:"verified-map",structure:"官方数字地图给出约 99m × 25m 的大体量平屋顶建筑。推测为机电实训车间、实验室与教师办公；具体楼层分配及各平台所在位置未公开。",structureState:"inferred",sources:["map","col-jidian"]},"history-hall":{function:"校史馆：校史陈列与文化展示空间（据名称推断）。",functionState:"inferred",structure:"官方数字地图标注为圆形/椭圆平面、平屋顶体量，约 38m × 28m。具体入口方向、展厅布局和结构形式待确认。",structureState:"inferred",sources:["map"]},kindergarten:{function:"校内的幼儿园；学前与特殊教育学院官网提到学校附属幼儿园作为学前教育与融合教育实训基地。",functionState:"partial",structure:"官方数字地图给出约 65.4m × 18.5m 的条形平屋顶体量；二期清单有“幼儿园”8,818.33㎡，可能即本栋。幼儿活动单元、寝室与辅助用房的内部划分未公开。",structureState:"inferred",sources:["map","construction","col-xueqian"]},clinic:{function:"校医院：校园医疗卫生与健康服务（据名称推断）。",functionState:"inferred",structure:"官方数字地图给出方形平屋顶体量。推测为门诊、处置、药房等基本医疗空间；科室与开放时间需以校方信息为准。",structureState:"inferred",sources:["map"]},"student-apartment":{function:"学生公寓。二期项目清单列有“高层学生公寓”22,344.26㎡，可能对应本栋；对应关系待校方确认。",functionState:"partial",structure:"官方数字地图给出的建筑体量高度约 50m，明显高于其他宿舍，推测为高层学生公寓。内部为宿舍单元、公共活动空间和竖向交通；层数与构造未公开。",structureState:"inferred",sources:["map","construction"]},"xiangyuan-canteen":{function:"飨园食堂：师生餐饮服务（据名称推断）。",functionState:"inferred",structure:"官方数字地图给出约 38m × 28m 的体量。推测为就餐大厅、售饭档口与后厨；具体层数、座位数和结构形式未公开。",structureState:"inferred",sources:["map"]},"fuyuan-canteen":{function:"馥园餐厅：师生餐饮服务（据名称推断）。",functionState:"inferred",structure:"官方数字地图给出约 68m × 43m 的体量。二期清单列有“食堂扩建项目”12,514.01㎡，是否对应本栋待校方确认。",structureState:"inferred",sources:["map","construction"]},mingxuan:{function:"官方数字地图仅标注“明轩”，未说明具体用途；本页不将其功能写成确定事实。",functionState:"unknown",structure:"官方数字地图给出约 13.6m × 28m 的体量。内部用途与构造均未见公开资料。",structureState:"unknown",sources:["map"]},"youth-center":{function:"青年中心：学生活动与青年服务空间（据名称推断）。",functionState:"inferred",structure:"官方数字地图给出矩形平屋顶体量。推测为活动室、社团空间与办公用房；实际功能与结构待确认。",structureState:"inferred",sources:["map"]}};function qh(i){return i.dep?{text:`官方数字地图将本栋标注为“${i.dep}”所在楼。具体楼层、房间与当前使用单位以校方最新安排为准。`,state:"verified-map"}:/^chengming-|^runze-/.test(i.id)?{text:"学生宿舍（据官方楼名与校园总平面推断）。",state:"inferred"}:/^steps-/.test(i.id)?{text:"阶梯教室：公共课与合班授课空间（据官方名称）。",state:"inferred"}:/hall$/.test(i.id)?{text:"报告、讲座与会议场地（据官方名称推断）。",state:"inferred"}:{text:"官方数字地图仅给出楼名，未公开逐栋用途。本页按楼名与校园位置作示意判断，待校方确认。",state:"inferred"}}function Yh(i){let e=Xh[i.roofType]||"屋顶形式未明",t=`${Math.round(i.w)}m × ${Math.round(i.d)}m`,n;return/^chengming-|^runze-/.test(i.id)?n="推测为内廊式宿舍：走廊两侧为宿舍单元，楼梯间及公共用房靠近端部。":i.category==="sports"?n="推测为大跨度训练厅与辅助用房；屋盖结构形式待确认。":i.category==="living"?n="推测为就餐/服务大厅加后厨或辅助空间。":i.category==="service"?n="推测为办公、服务及辅助空间组成的平面布局。":i.id==="boshi-1"||i.id==="boshi-2"||i.id==="bowen-1"||i.id==="bowen-2"||/^weishi-|^weizhen-|^weixing-|^boshi-/.test(i.id)?n="推测为内廊式教学/学院楼：教室、实验室、教研室与办公沿走廊布置，楼梯间位于端部或中部。":/lab$|^forging$|^training-lab$|^structures$/.test(i.id)?n="推测为实训、实验或试验空间；设备布置与结构形式未公开。":n="推测为教室、办公及辅助空间组成的内廊式布局。",{text:`官方数字地图给出的平面体量约 ${t}、体量高度约 ${Math.round(i.h)}m，${e}。内部构造未公开：${n}`,state:"inferred",note:"本页的楼层分格与窗格仅用于视觉表现，不代表真实层数。"}}function ll(i){let e=$h[i.id]||{},t=e.function?{text:e.function,state:e.functionState||"inferred"}:qh(i),n=e.structure?{text:e.structure,state:e.structureState||"inferred",note:e.structureNote||""}:Yh(i),s=ol[i.phase]||ol.unknown,r=s.state,a=s.label,o=s.note,l=[...s.sources];if(i.id==="gym-main")a="一期整体：2009.08 开工 — 2013.06 整体完工",r="partial",o="基建处一期清单列有“体育馆 19,511.33㎡”，可能对应现在的体育中心馆群；后勤中心另称体育中心总建筑面积 18,275㎡。逐栋对应与各自日期待校方确认。",l=["construction","sports"];else if(i.id==="student-apartment")a="二期整体：2012 年初起 — 至 2024 年底陆续竣工",r="partial",o="二期清单列有“高层学生公寓项目 22,344.26㎡”；本栋高约 50m，可能为该高层公寓，但对应关系与单栋日期待确认。",l=["construction"];else if(i.phaseConfidence==="possible"){let h=i.id==="admin"?"行政办公楼 16,636.49㎡":"烹饪实验楼 3,377.52㎡";a=i.phase==="phase1"?"一期整体：2009.08–2013.06（可能对应本栋）":"二期整体：2012 年初起—2024 年底（可能对应本栋）",r="partial",o=`基建处项目清单列有“${h}”，与本栋名称或功能相近，可能对应；逐栋对应关系与单栋日期待校方确认。${s.note}`,l=["construction"]}let c="";return i.area&&(i.areaGroup?c=`${i.areaGroup}（含本栋）公示建筑面积 ${i.area.toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2})}㎡`:i.id==="gym-main"?c="一期清单“体育馆”公示面积 19,511.33㎡（可能为馆群口径）":i.id==="student-apartment"?c="二期清单“高层学生公寓项目”22,344.26㎡（可能对应本栋）":i.phase==="phase2"?c=`二期清单公示建筑面积 ${i.area.toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2})}㎡（项目级口径）`:c=`一期改扩建公示建筑面积 ${i.area.toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2})}㎡（项目级口径）`),e.areaNote&&(c=c?`${c}。${e.areaNote}`:e.areaNote),{fn:t,st:n,year:{label:a,state:r,note:o,sources:l},areaText:c,image:e.image||null,imageCaption:e.imageCaption||"",nameNote:i.labelOverride?"官方数字地图未给这栋楼单独命名，只用学院名作了标注；本页用学院名称呼它。":i.name.includes("未命名单体")?"官方数字地图未给这栋楼单独命名；本页以院名代称。":"",sourceIds:[...new Set(["map",...e.sources||[],...l])]}}var Ki={"basketball-courts":{name:"室外篮球场",category:"sports",kicker:"运动场 · 官方地图设施",lead:"官方数字地图共标注 21 片室外篮球场，分布在北苑与南苑多个场地组团。本页按官方坐标逐片重绘位置与朝向；各片场地的具体名称未逐一公开。",blocks:[{label:"场地形态",text:"每片场地为矩形硬地，官方地图给出约 32m × 19m 的尺寸与朝向。本页绘有篮球场标线、篮架与场地色块，均为示意。",state:"partial"},{label:"建造与开放",text:"公开资料未见逐片建造年份；开放时间及是否需要预约，请以学校场馆管理部门最新通知为准。",state:"unknown"}],sourceIds:["map","sports"]},"tennis-courts":{name:"室外网球场",category:"sports",kicker:"运动场 · 官方地图设施",lead:"官方数字地图在北苑标注 6 片室外网球场。三片一组、两排布置，场地朝向与位置均来自地图公开数据。",blocks:[{label:"场地形态",text:"每片场地由官方地图给出约 24m × 11m 的矩形轮廓。本页以红土色示意面层，真实材质与围网形式待现场确认。",state:"partial"},{label:"开放信息",text:"开放时段、预约方式未在本页资料中载明。",state:"unknown"}],sourceIds:["map","sports"]},"volleyball-courts":{name:"排球场（位置示意）",category:"sports",kicker:"运动场 · 待校方确认位置",lead:"校方公开场馆资料与多份校园导览均提到学校有室外排球场。官方数字孪生地图的室外球场图层未单独标出“排球”，因此本页只作 4 片位置示意的排球场，不代表真实片数或精确位置。",blocks:[{label:"场地形态",text:"按常见室外排球场 18m × 9m 比例放大示意，统一画成带球网与中线的青绿色场地；四片分别位于北苑与南苑篮/网球场地相邻区域。",state:"inferred"},{label:"待确认事项",text:"需要校方确认：室外排球场准确位置、片数、朝向、面层，以及是否与篮球场复合使用。请勿将本页示意位置当作测绘图。",state:"inferred"}],sourceIds:["map","sports"]},"stadium-main":{name:"田径运动场",category:"sports",kicker:"运动场 · 官方地图设施",lead:"官方数字地图标注的主田径运动场，位于校园中部偏南、体育中心馆群的西北侧。地图给出的外形尺寸约 182m × 107m。",blocks:[{label:"场地形态",text:"红色环形跑道围绕绿色足球场，是典型的田径场布局。本页跑道道数、草纹和标线为视觉示意，不是运动场地测绘或施工图。",state:"partial"},{label:"主要用途",text:"学校拥有标准塑胶田径场与足球场等室外场地；本场地承担田径教学、训练和大型体育活动。",state:"verified"},{label:"年代与开放",text:"逐场建造年份未见公开；开放安排以场馆管理部门通知为准。",state:"unknown"}],sourceIds:["map","sports"]},"stadium-south":{name:"田径运动场（南侧）",category:"sports",kicker:"运动场 · 待确认名称",lead:"官方数字地图在校园南部还标出第二处田径场，但没有给它单列名称。本页按相对方位暂称“南侧田径运动场”。",blocks:[{label:"场地形态",text:"官方地图给出约 142m × 94m 的椭圆田径场轮廓，同样由跑道与内场组成；本页以相同的示意方式绘制。",state:"partial"},{label:"资料说明",text:"官方地图只有设施轮廓，未给出名称、年代或具体开放安排。名称与用途均待校方确认。",state:"inferred"}],sourceIds:["map"]},"nie-ear-square":{name:"聂耳广场",category:"culture",kicker:"校园客厅 · 中心广场",lead:"官方数字地图把校园中心的开敞广场与聂耳雕像标在相邻位置；官方案例资料和校园导游资料称此处为聂耳广场。广场是集会、文化活动与日常通行的校园公共空间。",blocks:[{label:"空间形态",text:"以铺装广场为主体，轴线通向图书馆一侧；本页的环形纹样与铺装分格是设计化的示意，不代表实际铺装。",state:"inferred"},{label:"文化地标",text:"聂耳广场以杰出校友聂耳命名，是校园红色文化与纪念活动的重要场所。",state:"partial"}],sourceIds:["map","scenery"]},statue:{name:"聂耳雕像",category:"culture",kicker:"校园地标 · 已核落成时间",lead:"雕像位于洋浦校区聂耳广场，由中国美术馆馆长、著名雕塑家吴为山创作，于 2021 年 6 月落成揭幕，以纪念杰出校友聂耳。",blocks:[{label:"落成时间",text:"2021 年 6 月落成揭幕（官方数字地图简介）。",state:"verified"},{label:"人物背景",text:"1927 至 1930 年，中华人民共和国国歌《义勇军进行曲》作曲者、人民音乐家聂耳就读于云南省立第一师范学校。",state:"verified"}],image:"./assets/photos/statue.jpg",imageCaption:"聂耳雕像 · 官方数字孪生地图提供实景照片",sourceIds:["map","school"]},"lake-tingxin":{name:"听心湖",category:"landmark",kicker:"校园水系 · 官方地图标注",lead:"校园中心偏东的景观湖，官方数字孪生地图以“听心湖”标注，并给出完整的岸线轮廓。官网校园风光中的《听心湖畔》《湖光掠影》记录了周边景色。",blocks:[{label:"形态与景观",text:"湖岸为曲折的自然式轮廓，周边配植乔木。本页水面效果、岸线宽度与水生植物均为视觉示意，湖体面积未公开。",state:"partial"},{label:"文化意象",text:"“听心”取静听内心、暂得休憩之意；校园道路中亦有以它命名的环湖路段（路名对应待核）。",state:"partial"}],sourceIds:["map","scenery"]},"lake-runxin":{name:"润心湖",category:"landmark",kicker:"校园水系 · 官方地图标注",lead:"位于校园西部的景观湖，官方数字孪生地图以“润心湖”标注并给出岸线轮廓。它与教学楼、宿舍组团相邻，是校园西侧重要的开敞水景。",blocks:[{label:"形态与水系",text:"官方地图显示为不规则岸线的水面，与周边绿地、道路共同构成景观节点。面积、水深与补水方式未公开。",state:"partial"},{label:"示意说明",text:"本页以动态青绿色水面表现，水色、波纹与岸线细节为设计化表现，不是实测。",state:"inferred"}],sourceIds:["map"]},"gate-south":{name:"南门",category:"landmark",kicker:"校园门户 · 官方地图标注",lead:"官方数字地图标出的南侧主入口，位于博雅楼以南。本页以简化门构与石铭示意，不作为实际门体测绘。",blocks:[{label:"位置",text:"位于校园南端、浦新路一侧（据校园地图与地址资料）。",state:"partial"},{label:"形态",text:"校门具体尺寸、门楼形式与建造年代未公开。",state:"inferred"}],sourceIds:["map","location"]},"gate-west":{name:"西门",category:"landmark",kicker:"校园门户 · 官方地图标注",lead:"官方数字地图标出的西侧入口，面向校园西侧道路。本页以简化门构示意。",blocks:[{label:"位置",text:"位于校园最西侧，与校内东西向道路相接。",state:"verified-map"},{label:"形态",text:"校门具体尺寸、门楼形式与建造年代未公开。",state:"inferred"}],sourceIds:["map"]},"gate-north":{name:"北门",category:"landmark",kicker:"校园门户 · 官方地图标注",lead:"官方数字地图标出的北侧入口，位于校园北部、二期改扩建区域附近。本页以简化门构示意。",blocks:[{label:"位置",text:"位于校园北端，与北侧道路相接。",state:"verified-map"},{label:"形态",text:"校门具体尺寸、门楼形式与建造年代未公开。",state:"inferred"}],sourceIds:["map"]},hill:{name:"观物山",category:"landmark",kicker:"校园山体 · 官方地图标注",lead:"官方数字地图标出的校园山体地标，官网校园风光中收录了《观物远眺》。本页用层叠的草坡与置石示意这一观景高地。",blocks:[{label:"地貌与景观",text:"山体范围、高程、步道与观景平台位置未公开；本页土丘形态、置石和树木均为示意，不代表实际地形。",state:"inferred"},{label:"名称",text:"名称“观物山”与位置坐标来自官方数字地图标签。",state:"verified-map"}],sourceIds:["map","scenery"]}},cl=[{id:"nie-ear-square",name:"聂耳广场"},{id:"statue",name:"聂耳雕像"},{id:"stadium-main",name:"田径运动场"},{id:"stadium-south",name:"南侧田径场"},{id:"basketball-courts",name:"室外篮球场"},{id:"volleyball-courts",name:"排球场（位置示意）"},{id:"tennis-courts",name:"室外网球场"},{id:"lake-tingxin",name:"听心湖"},{id:"lake-runxin",name:"润心湖"},{id:"hill",name:"观物山"},{id:"gate-south",name:"南门"},{id:"gate-west",name:"西门"},{id:"gate-north",name:"北门"}],En={verified:[{title:"学校概况与办学数据",text:"2004 年组建、2439.18 亩、20 个教学单位、65 个本科专业、教职工 1547 人等，来自官网《学校简介》。",source:"school"},{title:"20 个教学单位名单",text:"名称与排列顺序照录官网《教学机构》页面，未自行增减。",source:"organizations"},{title:"各学院师资与办学历史",text:"取自学校官网“本科教育教学学院巡礼”系列及医学院、旅游学院、国际学院、继续教育学院官网简介；各页原文日期已逐项标注。",source:"organizations"},{title:"校园楼宇、湖泊、运动场、道路的位置与相对体量",text:"来源于官方“数字孪生地图 v1.0.25”公开发布的楼名、坐标、长宽高、朝向、岸线、球场和道路几何；本页做了筛选与简化重绘。",source:"map"},{title:"一期 / 二期整体工期与项目面积",text:"2009.08 开工、2013.06 整体完工；二期 2012 年初启动、至 2024 年底陆续竣工，以及各项目面积，来自基建处《洋浦校区改扩建》。",source:"construction"},{title:"图书馆、博雅楼、聂耳雕像与音乐楼的已核细节",text:"图书馆 40,093㎡ / 主体 8 层；博雅楼命名出处；聂耳雕像 2021 年 6 月由吴为山创作揭幕；音乐楼琴房等设施，均有官方来源。",source:"map"},{title:"校标、现任领导、地址与校园风光",text:"取自官网对应栏目；校标图片与 11 张风光照片为本地保存的官方图片，仅用于本原型展示并注明来源。",source:"identity"}],inferred:[{title:"整个 3D 场景的美术与建模",text:"建筑立面、窗格、屋顶轮廓、垂直体量约 1.4 倍夸张、地面材质、树木造型、水面效果、标识标牌和道路铺装均为本原型设计，并非校方数字孪生地图或实测模型。位置与平面外廓来自公开地图参数；无 WebGL 时的 2D 兼容图也是同源数据的简化示意。"},{title:"绝大多数建筑的内部构造、楼层数与结构形式",text:"官方只给出部分外部体量、层数或面积。除图书馆（8 层）、音乐楼（功能用房清单）等有明确来源外，本页的“内廊式布置”“宿舍单元”“比赛厅+辅助用房”等均为依据用途的示意判断，均带“待确认”标记，不能当作施工或导览依据。"},{title:"逐栋建造年份",text:"官方只公开一期、二期整体区间和部分项目楼名。本页把名称明确对应的楼栋标为“项目级已核”，把综合馆、学生公寓楼、办公楼、烹饪实训大楼等按名称/功能推定的对应项标为“可能对应”，其余明确写“暂无公开”。未把任何网络流传年份写成事实。"},{title:"室外排球场的位置、片数与朝向",text:"公开校园资料显示北苑、南苑均有排球场，但官方数字地图只标了 21 片篮球场与 6 片网球场。本页增加的 4 片排球场是位置示意，位于篮球场相邻区域，绝不代表真实排球场数量与坐标。"},{title:"道路名称与道路等级",text:"道路走向与宽度来自官方地图。3D 场景只区分主路、支路与步道，不强行给每段路配路名；“立德路、心湖路、正德路”等名称在公开资料中出现过，但本页尚未能逐段对应，故未写进模型。"},{title:"部分楼宇的当前用途与学院对应",text:"带“官方地图标注”的学院/楼栋对应来自地图标签，但可能与最新行政用房调整有差异。带“示意推断”的用途仅据楼名或一般经验判断。请以校方最新安排为准。"},{title:"部分景观细节与命名",text:"广场铺装纹样、观物山的具体山形、亭桥位置、路牌、门构、南侧田径场名称（本页暂称）、未命名水景等均为设计化表达。官方只确认了部分名称与位置。页头、封面的 KMU 圆标与“KMU 1903—2026”圆章是自制装饰，不是学校官方标识；官方 KU 校标与释义见“学校标识”栏。"},{title:"学院导航分组",text:"“经世、师范、人文、艺术、理工、农医、融通”7 个分组是本页为了浏览方便所做的编排，不是学校官方学科分类。名单按官网《教学机构》列出的 20 个单位呈现；自贸学院、现代旅游餐饮产业学院、聂耳音乐学院作为别名或平台标注，是否另设独立教学单位以校方为准。"}],todo:["楼栋建造年份：请校方提供各栋开工、封顶、竣工时间；优先确认图书馆、博识 / 惟实 / 惟真 / 惟行系列楼宇及体育中心馆群。","内部构造：请提供各教学楼标准层平面、楼层数、教室/实验室/办公室分布与无障碍设施信息。","室外排球场：请确认准确位置、片数、朝向、面层以及是否与篮球场复用。","道路名称：请提供校园道路命名图，以便把“立德路、心湖路”等准确对应到路段。","学院与楼栋对应：请核对 2026 年最新办公与教学用房安排，以及未命名单体的正式名称。","未收录内容：官方数字地图中还有大量未命名附属构筑物、树木与花境点位，本原型未逐一建模。"]},aa=Object.fromEntries(ln.map(i=>[i.id,i]));var ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zh=0,hl=1,Jh=2;var Xc=1,Do=2,_n=3,On=0,Ft=1,at=2;var Dn=0,zi=1,ul=2,dl=3,fl=4,jh=5,qn=100,Kh=101,Qh=102,pl=103,ml=104,eu=200,tu=201,nu=202,iu=203,Ha=204,Ga=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,du=214,fu=0,pu=1,mu=2,lr=3,gu=4,xu=5,yu=6,_u=7,$c=0,vu=1,bu=2,zn=0,Mu=1,Su=2,wu=3,zo=4,Eu=5,Tu=6;var qc=300,Oi=301,Fi=302,Va=303,Wa=304,Xr=306,ki=1e3,tn=1001,Xa=1002,zt=1003,gl=1004;var oa=1005;var Nt=1006,Au=1007;var Kn=1008;var Un=1009,Ru=1010,Cu=1011,Uo=1012,Yc=1013,Ln=1014,In=1015,us=1016,Zc=1017,Jc=1018,Zn=1020,Pu=1021,nn=1023,Lu=1024,Iu=1025,Jn=1026,Bi=1027,Du=1028,jc=1029,zu=1030,Kc=1031,Qc=1033,la=33776,ca=33777,ha=33778,ua=33779,xl=35840,yl=35841,_l=35842,vl=35843,eh=36196,bl=37492,Ml=37496,Sl=37808,wl=37809,El=37810,Tl=37811,Al=37812,Rl=37813,Cl=37814,Pl=37815,Ll=37816,Il=37817,Dl=37818,zl=37819,Ul=37820,Nl=37821,da=36492,Ol=36494,Fl=36495,Uu=36283,kl=36284,Bl=36285,Hl=36286;var cr=2300,hr=2301,fa=2302,Gl=2400,Vl=2401,Wl=2402;var th=3e3,jn=3001,Nu=3200,Ou=3201,nh=0,Fu=1,qt="",mt="srgb",bn="srgb-linear",No="display-p3",$r="display-p3-linear",ur="linear",st="srgb",dr="rec709",fr="p3";var di=7680;var Xl=519,ku=512,Bu=513,Hu=514,ih=515,Gu=516,Vu=517,Wu=518,Xu=519,$l=35044;var ql="300 es",$a=1035,vn=2e3,pr=2001,hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yl=1234567,rs=Math.PI/180,ds=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Oo(i,e){return(i%e+e)%e}function $u(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qu(i,e,t){return i!==e?(t-i)/(e-i):0}function as(i,e,t){return(1-t)*i+t*e}function Yu(i,e,t,n){return as(i,e,1-Math.exp(-t*n))}function Zu(i,e=1){return e-Math.abs(Oo(i,e*2)-e)}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ku(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qu(i,e){return i+Math.random()*(e-i)}function ed(i){return i*(.5-Math.random())}function td(i){i!==void 0&&(Yl=i);let e=Yl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nd(i){return i*rs}function id(i){return i*ds}function qa(i){return(i&i-1)===0&&i!==0}function sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var sh={DEG2RAD:rs,RAD2DEG:ds,generateUUID:oi,clamp:St,euclideanModulo:Oo,mapLinear:$u,inverseLerp:qu,lerp:as,damp:Yu,pingpong:Zu,smoothstep:Ju,smootherstep:ju,randInt:Ku,randFloat:Qu,randFloatSpread:ed,seededRandom:td,degToRad:nd,radToDeg:id,isPowerOfTwo:qa,ceilPowerOfTwo:sd,floorPowerOfTwo:mr,setQuaternionFromProperEuler:rd,normalize:It,denormalize:Ci},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],_=s[1],y=s[4],S=s[7],R=s[2],T=s[5],A=s[8];return r[0]=a*x+o*_+l*R,r[3]=a*m+o*y+l*T,r[6]=a*f+o*S+l*A,r[1]=c*x+h*_+u*R,r[4]=c*m+h*y+u*T,r[7]=c*f+h*S+u*A,r[2]=d*x+p*_+g*R,r[5]=d*m+p*y+g*T,r[8]=d*f+p*S+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pa.makeScale(e,t)),this}rotate(e){return this.premultiply(pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pa=new Je;function rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){let i=gr("canvas");return i.style.display="block",i}var Zl={};function os(i){i in Zl||(Zl[i]=!0,console.warn(i))}var Jl=new Je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jl=new Je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),zs={[bn]:{transfer:ur,primaries:dr,toReference:i=>i,fromReference:i=>i},[mt]:{transfer:st,primaries:dr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[$r]:{transfer:ur,primaries:fr,toReference:i=>i.applyMatrix3(jl),fromReference:i=>i.applyMatrix3(Jl)},[No]:{transfer:st,primaries:fr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(jl),fromReference:i=>i.applyMatrix3(Jl).convertLinearToSRGB()}},od=new Set([bn,$r]),nt={enabled:!0,_workingColorSpace:bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!od.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=zs[e].toReference,s=zs[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return zs[i].primaries},getTransfer:function(i){return i===qt?ur:zs[i].transfer}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fi,xr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fi===void 0&&(fi=gr("canvas")),fi.width=e.width,fi.height=e.height;let n=fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=oi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ga(s[a].image)):r.push(ga(s[a]))}else r=ga(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ga(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cd=0,Yt=class i extends hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=tn,s=tn,r=Nt,a=Kn,o=nn,l=Un,c=i.DEFAULT_ANISOTROPY,h=qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=oi(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(os("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===jn?mt:qt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case tn:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case tn:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return os("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===mt?jn:th}set encoding(e){os("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===jn?mt:qt}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=qc;Yt.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(p+1)/2,R=(f+1)/2,T=(h+d)/4,A=(u+x)/4,z=(g+m)/4;return y>S&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=z/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=z/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends hn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(os("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===jn?mt:qt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Yt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new yr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Za=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*x,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let R=Math.sqrt(y),T=Math.atan2(R,f*_);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let S=o*_;if(l=l*m+d*S,c=c*m+p*S,h=h*m+g*S,u=u*m+x*S,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xa.copy(this).projectOnVector(e),this.sub(xa)}reflect(e){return this.sub(xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xa=new C,Kl=new sn,Sn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jt):jt.fromBufferAttribute(r,a),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Us.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(e.matrixWorld),this.union(Us)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qi),Ns.subVectors(this.max,Qi),pi.subVectors(e.a,Qi),mi.subVectors(e.b,Qi),gi.subVectors(e.c,Qi),Tn.subVectors(mi,pi),An.subVectors(gi,mi),Gn.subVectors(pi,gi);let t=[0,-Tn.z,Tn.y,0,-An.z,An.y,0,-Gn.z,Gn.y,Tn.z,0,-Tn.x,An.z,0,-An.x,Gn.z,0,-Gn.x,-Tn.y,Tn.x,0,-An.y,An.x,0,-Gn.y,Gn.x,0];return!ya(t,pi,mi,gi,Ns)||(t=[1,0,0,0,1,0,0,0,1],!ya(t,pi,mi,gi,Ns))?!1:(Os.crossVectors(Tn,An),t=[Os.x,Os.y,Os.z],ya(t,pi,mi,gi,Ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pn=[new C,new C,new C,new C,new C,new C,new C,new C],jt=new C,Us=new Sn,pi=new C,mi=new C,gi=new C,Tn=new C,An=new C,Gn=new C,Qi=new C,Ns=new C,Os=new C,Vn=new C;function ya(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vn.fromArray(i,r);let o=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),l=e.dot(Vn),c=t.dot(Vn),h=n.dot(Vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var hd=new Sn,es=new C,_a=new C,Fn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);let t=es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(_a)),this.expandByPoint(es.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mn=new C,va=new C,Fs=new C,Rn=new C,ba=new C,ks=new C,Ma=new C,Qn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){va.copy(e).add(t).multiplyScalar(.5),Fs.copy(t).sub(e).normalize(),Rn.copy(this.origin).sub(va);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fs),o=Rn.dot(this.direction),l=-Rn.dot(Fs),c=Rn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(va).addScaledVector(Fs,d),p}intersectSphere(e,t){mn.subVectors(e.center,this.origin);let n=mn.dot(this.direction),s=mn.dot(mn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,s,r){ba.subVectors(t,e),ks.subVectors(n,e),Ma.crossVectors(ba,ks);let a=this.direction.dot(Ma),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,e);let l=o*this.direction.dot(ks.crossVectors(Rn,ks));if(l<0)return null;let c=o*this.direction.dot(ba.cross(Rn));if(c<0||l+c>a)return null;let h=-o*Rn.dot(Ma);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/xi.setFromMatrixColumn(e,0).length(),r=1/xi.setFromMatrixColumn(e,1).length(),a=1/xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,dd)}lookAt(e,t,n){let s=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Cn.crossVectors(n,Ht),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Cn.crossVectors(n,Ht)),Cn.normalize(),Bs.crossVectors(Ht,Cn),s[0]=Cn.x,s[4]=Bs.x,s[8]=Ht.x,s[1]=Cn.y,s[5]=Bs.y,s[9]=Ht.y,s[2]=Cn.z,s[6]=Bs.z,s[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],_=n[3],y=n[7],S=n[11],R=n[15],T=s[0],A=s[4],z=s[8],b=s[12],M=s[1],U=s[5],k=s[9],$=s[13],I=s[2],N=s[6],H=s[10],K=s[14],j=s[3],X=s[7],se=s[11],ae=s[15];return r[0]=a*T+o*M+l*I+c*j,r[4]=a*A+o*U+l*N+c*X,r[8]=a*z+o*k+l*H+c*se,r[12]=a*b+o*$+l*K+c*ae,r[1]=h*T+u*M+d*I+p*j,r[5]=h*A+u*U+d*N+p*X,r[9]=h*z+u*k+d*H+p*se,r[13]=h*b+u*$+d*K+p*ae,r[2]=g*T+x*M+m*I+f*j,r[6]=g*A+x*U+m*N+f*X,r[10]=g*z+x*k+m*H+f*se,r[14]=g*b+x*$+m*K+f*ae,r[3]=_*T+y*M+S*I+R*j,r[7]=_*A+y*U+S*N+R*X,r[11]=_*z+y*k+S*H+R*se,r[15]=_*b+y*$+S*K+R*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+x*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],_=u*m*c-x*d*c+x*l*p-o*m*p-u*l*f+o*d*f,y=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,S=h*x*c-g*u*c+g*o*p-a*x*p-h*o*f+a*u*f,R=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,T=t*_+n*y+s*S+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=_*A,e[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*A,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*f+n*l*f)*A,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*A,e[4]=y*A,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*A,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*A,e[8]=S*A,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*A,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*f+t*o*f)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=R*A,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*A,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*A,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,_=l*c,y=l*h,S=l*u,R=n.x,T=n.y,A=n.z;return s[0]=(1-(x+f))*R,s[1]=(p+S)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(p-S)*T,s[5]=(1-(d+f))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+y)*A,s[9]=(m-_)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=xi.set(s[0],s[1],s[2]).length(),a=xi.set(s[4],s[5],s[6]).length(),o=xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kt.copy(this);let c=1/r,h=1/a,u=1/o;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=h,Kt.elements[5]*=h,Kt.elements[6]*=h,Kt.elements[8]*=u,Kt.elements[9]*=u,Kt.elements[10]*=u,t.setFromRotationMatrix(Kt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=vn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===vn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===pr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,g,x;if(o===vn)g=(a+r)*u,x=-2*u;else if(o===pr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xi=new C,Kt=new ct,ud=new C(0,0,0),dd=new C(1,1,1),Cn=new C,Bs=new C,Ht=new C,Ql=new ct,ec=new sn,vr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ec.setFromEuler(this),this.setFromQuaternion(ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,tc=new C,yi=new sn,gn=new ct,Hs=new C,ts=new C,pd=new C,md=new sn,nc=new C(1,0,0),ic=new C(0,1,0),sc=new C(0,0,1),gd={type:"added"},xd={type:"removed"},gt=class i extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new vr,n=new sn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Je}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(nc,e)}rotateY(e){return this.rotateOnAxis(ic,e)}rotateZ(e){return this.rotateOnAxis(sc,e)}translateOnAxis(e,t){return tc.copy(e).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nc,e)}translateY(e){return this.translateOnAxis(ic,e)}translateZ(e){return this.translateOnAxis(sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hs.copy(e):Hs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(ts,Hs,this.up):gn.lookAt(Hs,ts,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(gn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(gd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gt.DEFAULT_UP=new C(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=new C,xn=new C,Sa=new C,yn=new C,_i=new C,vi=new C,rc=new C,wa=new C,Ea=new C,Ta=new C,Gs=!1,Pi=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qt.subVectors(e,t),s.cross(Qt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qt.subVectors(s,t),xn.subVectors(n,t),Sa.subVectors(e,t);let a=Qt.dot(Qt),o=Qt.dot(xn),l=Qt.dot(Sa),c=xn.dot(xn),h=xn.dot(Sa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getUV(e,t,n,s,r,a,o,l){return Gs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gs=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static isFrontFacing(e,t,n,s){return Qt.subVectors(n,t),xn.subVectors(e,t),Qt.cross(xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),Qt.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Gs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gs=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_i.subVectors(s,n),vi.subVectors(r,n),wa.subVectors(e,n);let l=_i.dot(wa),c=vi.dot(wa);if(l<=0&&c<=0)return t.copy(n);Ea.subVectors(e,s);let h=_i.dot(Ea),u=vi.dot(Ea);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(_i,a);Ta.subVectors(e,r);let p=_i.dot(Ta),g=vi.dot(Ta);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(vi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return rc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(rc,o);let f=1/(m+x+d);return a=x*f,o=d*f,t.copy(n).addScaledVector(_i,a).addScaledVector(vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function Aa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Oo(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Aa(a,r,e+1/3),this.g=Aa(a,r,e),this.b=Aa(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return nt.fromWorkingColorSpace(Ct.copy(this),e),Math.round(St(Ct.r*255,0,255))*65536+Math.round(St(Ct.g*255,0,255))*256+Math.round(St(Ct.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Ct.copy(this),t);let n=Ct.r,s=Ct.g,r=Ct.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=mt){nt.fromWorkingColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,s=Ct.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Vs);let n=as(Pn.h,Vs.h,t),s=as(Pn.s,Vs.s,t),r=as(Pn.l,Vs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new Be;Be.NAMES=ah;var yd=0,wn=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=zi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Ga,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},un=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new C,Ws=new le,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$l,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}};var br=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}};var _d=0,$t=new ct,Ra=new gt,bi=new C,Gt=new Sn,ns=new Sn,Mt=new C,ht=class i extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rh(e)?Mr:br)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return Ra.lookAt(e),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ke(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Gt.min,ns.min),Gt.expandByPoint(Mt),Mt.addVectors(Gt.max,ns.max),Gt.expandByPoint(Mt)):(Gt.expandByPoint(ns.min),Gt.expandByPoint(ns.max))}Gt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mt.fromBufferAttribute(o,c),l&&(bi.fromBufferAttribute(e,c),Mt.add(bi)),s=Math.max(s,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<o;M++)c[M]=new C,h[M]=new C;let u=new C,d=new C,p=new C,g=new le,x=new le,m=new le,f=new C,_=new C;function y(M,U,k){u.fromArray(s,M*3),d.fromArray(s,U*3),p.fromArray(s,k*3),g.fromArray(a,M*2),x.fromArray(a,U*2),m.fromArray(a,k*2),d.sub(u),p.sub(u),x.sub(g),m.sub(g);let $=1/(x.x*m.y-m.x*x.y);isFinite($)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar($),_.copy(p).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar($),c[M].add(f),c[U].add(f),c[k].add(f),h[M].add(_),h[U].add(_),h[k].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let M=0,U=S.length;M<U;++M){let k=S[M],$=k.start,I=k.count;for(let N=$,H=$+I;N<H;N+=3)y(n[N+0],n[N+1],n[N+2])}let R=new C,T=new C,A=new C,z=new C;function b(M){A.fromArray(r,M*3),z.copy(A);let U=c[M];R.copy(U),R.sub(A.multiplyScalar(A.dot(U))).normalize(),T.crossVectors(z,U);let $=T.dot(h[M])<0?-1:1;l[M*4]=R.x,l[M*4+1]=R.y,l[M*4+2]=R.z,l[M*4+3]=$}for(let M=0,U=S.length;M<U;++M){let k=S[M],$=k.start,I=k.count;for(let N=$,H=$+I;N<H;N+=3)b(n[N+0]),b(n[N+1]),b(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ac=new ct,Wn=new Qn,Xs=new Fn,oc=new C,Mi=new C,Si=new C,wi=new C,Ca=new C,$s=new C,qs=new le,Ys=new le,Zs=new le,lc=new C,cc=new C,hc=new C,Js=new C,js=new C,Ae=class extends gt{constructor(e=new ht,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){$s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ca.fromBufferAttribute(u,e),a?$s.addScaledVector(Ca,h):$s.addScaledVector(Ca.sub(t),h))}t.add($s)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),Wn.copy(e.ray).recast(e.near),!(Xs.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(Xs,oc)===null||Wn.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(r).invert(),Wn.copy(e.ray).applyMatrix4(ac),!(n.boundingBox!==null&&Wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=_,R=y;S<R;S+=3){let T=o.getX(S),A=o.getX(S+1),z=o.getX(S+2);s=Ks(this,f,e,n,c,h,u,T,A,z),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let _=o.getX(m),y=o.getX(m+1),S=o.getX(m+2);s=Ks(this,a,e,n,c,h,u,_,y,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=_,R=y;S<R;S+=3){let T=S,A=S+1,z=S+2;s=Ks(this,f,e,n,c,h,u,T,A,z),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let _=m,y=m+1,S=m+2;s=Ks(this,a,e,n,c,h,u,_,y,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function vd(i,e,t,n,s,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===On,o),l===null)return null;js.copy(o),js.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(js);return c<t.near||c>t.far?null:{distance:c,point:js.clone(),object:i}}function Ks(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Mi),i.getVertexPosition(l,Si),i.getVertexPosition(c,wi);let h=vd(i,e,t,n,Mi,Si,wi,Js);if(h){s&&(qs.fromBufferAttribute(s,o),Ys.fromBufferAttribute(s,l),Zs.fromBufferAttribute(s,c),h.uv=Pi.getInterpolation(Js,Mi,Si,wi,qs,Ys,Zs,new le)),r&&(qs.fromBufferAttribute(r,o),Ys.fromBufferAttribute(r,l),Zs.fromBufferAttribute(r,c),h.uv1=Pi.getInterpolation(Js,Mi,Si,wi,qs,Ys,Zs,new le),h.uv2=h.uv1),a&&(lc.fromBufferAttribute(a,o),cc.fromBufferAttribute(a,l),hc.fromBufferAttribute(a,c),h.normal=Pi.getInterpolation(Js,Mi,Si,wi,lc,cc,hc,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};Pi.getNormal(Mi,Si,wi,u.normal),h.face=u}return h}var xt=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function g(x,m,f,_,y,S,R,T,A,z,b){let M=S/A,U=R/z,k=S/2,$=R/2,I=T/2,N=A+1,H=z+1,K=0,j=0,X=new C;for(let se=0;se<H;se++){let ae=se*U-$;for(let ye=0;ye<N;ye++){let W=ye*M-k;X[x]=W*_,X[m]=ae*y,X[f]=I,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[f]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(ye/A),u.push(1-se/z),K+=1}}for(let se=0;se<z;se++)for(let ae=0;ae<A;ae++){let ye=d+ae+N*se,W=d+ae+N*(se+1),re=d+(ae+1)+N*(se+1),_e=d+(ae+1)+N*se;l.push(ye,W,_e),l.push(W,re,_e),j+=6}o.addGroup(p,j,b),p+=j,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dt(i){let e={};for(let t=0;t<i.length;t++){let n=Hi(i[t]);for(let s in n)e[s]=n[s]}return e}function bd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){return i.getRenderTarget()===null?i.outputColorSpace:nt.workingColorSpace}var Md={clone:Hi,merge:Dt},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sr=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=vn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vt=class extends Sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ei=-90,Ti=1,Ja=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Ei,Ti,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Ei,Ti,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Ei,Ti,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Ei,Ti,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Ei,Ti,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Ei,Ti,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wr=class extends Yt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Oi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(os("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===jn?mt:qt),this.texture=new wr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xt(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Dn});r.uniforms.tEquirect.value=t;let a=new Ae(s,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Nt),new Ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Pa=new C,Ed=new C,Td=new Je,en=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pa.subVectors(n,t).cross(Ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Td.getNormalMatrix(e),s=this.coplanarPoint(Pa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xn=new Fn,Qs=new C,ps=class{constructor(e=new en,t=new en,n=new en,s=new en,r=new en,a=new en){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],_=s[13],y=s[14],S=s[15];if(n[0].setComponents(l-r,d-c,m-p,S-f).normalize(),n[1].setComponents(l+r,d+c,m+p,S+f).normalize(),n[2].setComponents(l+a,d+h,m+g,S+_).normalize(),n[3].setComponents(l-a,d-h,m-g,S-_).normalize(),n[4].setComponents(l-o,d-u,m-x,S-y).normalize(),t===vn)n[5].setComponents(l+o,d+u,m+x,S+y).normalize();else if(t===pr)n[5].setComponents(o,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(e){return Xn.center.set(0,0,0),Xn.radius=.7071067811865476,Xn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qs.x=s.normal.x>0?e.max.x:e.min.x,Qs.y=s.normal.y>0?e.max.y:e.min.y,Qs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ad(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),p.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let f=g[x];t?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var kn=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let _=f*d-a;for(let y=0;y<c;y++){let S=y*u-r;g.push(S,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let y=_+c*f,S=_+c*(f+1),R=_+1+c*(f+1),T=_+1+c*f;p.push(y,S,T),p.push(S,R,T)}this.setIndex(p),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,jd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Mf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Af=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Uf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,$f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Up=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Np=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Op=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$p=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Qp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,im=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,am=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,om=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:Rd,alphahash_pars_fragment:Cd,alphamap_fragment:Pd,alphamap_pars_fragment:Ld,alphatest_fragment:Id,alphatest_pars_fragment:Dd,aomap_fragment:zd,aomap_pars_fragment:Ud,batching_pars_vertex:Nd,batching_vertex:Od,begin_vertex:Fd,beginnormal_vertex:kd,bsdfs:Bd,iridescence_fragment:Hd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Wd,clipping_planes_pars_vertex:Xd,clipping_planes_vertex:$d,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:Zd,color_vertex:Jd,common:jd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:Qd,displacementmap_pars_vertex:ef,displacementmap_vertex:tf,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:rf,colorspace_pars_fragment:af,envmap_fragment:of,envmap_common_pars_fragment:lf,envmap_pars_fragment:cf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:Mf,envmap_vertex:uf,fog_vertex:df,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_fragment:xf,lightmap_pars_fragment:yf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:vf,lights_pars_begin:bf,lights_toon_fragment:Sf,lights_toon_pars_fragment:wf,lights_phong_fragment:Ef,lights_phong_pars_fragment:Tf,lights_physical_fragment:Af,lights_physical_pars_fragment:Rf,lights_fragment_begin:Cf,lights_fragment_maps:Pf,lights_fragment_end:Lf,logdepthbuf_fragment:If,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:Uf,map_fragment:Nf,map_pars_fragment:Of,map_particle_fragment:Ff,map_particle_pars_fragment:kf,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:Hf,morphcolor_vertex:Gf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Wf,morphtarget_vertex:Xf,normal_fragment_begin:$f,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:Zf,normal_vertex:Jf,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:ap,dithering_pars_fragment:op,roughnessmap_fragment:lp,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:up,shadowmap_vertex:dp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:xp,specularmap_fragment:yp,specularmap_pars_fragment:_p,tonemapping_fragment:vp,tonemapping_pars_fragment:bp,transmission_fragment:Mp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:Ep,uv_vertex:Tp,worldpos_vertex:Ap,background_vert:Rp,background_frag:Cp,backgroundCube_vert:Pp,backgroundCube_frag:Lp,cube_vert:Ip,cube_frag:Dp,depth_vert:zp,depth_frag:Up,distanceRGBA_vert:Np,distanceRGBA_frag:Op,equirect_vert:Fp,equirect_frag:kp,linedashed_vert:Bp,linedashed_frag:Hp,meshbasic_vert:Gp,meshbasic_frag:Vp,meshlambert_vert:Wp,meshlambert_frag:Xp,meshmatcap_vert:$p,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:Zp,meshphong_vert:Jp,meshphong_frag:jp,meshphysical_vert:Kp,meshphysical_frag:Qp,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:am,sprite_frag:om},ge={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},cn={basic:{uniforms:Dt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Dt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Be(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Dt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Dt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Dt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Be(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Dt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Dt([ge.points,ge.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Dt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Dt([ge.common,ge.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Dt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Dt([ge.sprite,ge.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Dt([ge.common,ge.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Dt([ge.lights,ge.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};cn.physical={uniforms:Dt([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var er={r:0,b:0,g:0};function lm(i,e,t,n,s,r,a){let o=new Be(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(m,f){let _=!1,y=f.isScene===!0?f.background:null;y&&y.isTexture&&(y=(f.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Xr)?(h===void 0&&(h=new Ae(new xt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Hi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=nt.getTransfer(y.colorSpace)!==st,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ae(new kn(2,2),new rn({name:"BackgroundMaterial",uniforms:Hi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=nt.getTransfer(y.colorSpace)!==st,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,f){m.getRGB(er,oh(i)),n.buffers.color.setClear(er.r,er.g,er.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),l=f,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function cm(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(I,N,H,K,j){let X=!1;if(a){let se=x(K,H,N);c!==se&&(c=se,p(c.object)),X=f(I,K,H,j),X&&_(I,K,H,j)}else{let se=N.wireframe===!0;(c.geometry!==K.id||c.program!==H.id||c.wireframe!==se)&&(c.geometry=K.id,c.program=H.id,c.wireframe=se,X=!0)}j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,z(I,N,H,K),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,N,H){let K=H.wireframe===!0,j=o[I.id];j===void 0&&(j={},o[I.id]=j);let X=j[N.id];X===void 0&&(X={},j[N.id]=X);let se=X[K];return se===void 0&&(se=m(d()),X[K]=se),se}function m(I){let N=[],H=[],K=[];for(let j=0;j<s;j++)N[j]=0,H[j]=0,K[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:K,object:I,attributes:{},index:null}}function f(I,N,H,K){let j=c.attributes,X=N.attributes,se=0,ae=H.getAttributes();for(let ye in ae)if(ae[ye].location>=0){let re=j[ye],_e=X[ye];if(_e===void 0&&(ye==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),ye==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor)),re===void 0||re.attribute!==_e||_e&&re.data!==_e.data)return!0;se++}return c.attributesNum!==se||c.index!==K}function _(I,N,H,K){let j={},X=N.attributes,se=0,ae=H.getAttributes();for(let ye in ae)if(ae[ye].location>=0){let re=X[ye];re===void 0&&(ye==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),ye==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));let _e={};_e.attribute=re,re&&re.data&&(_e.data=re.data),j[ye]=_e,se++}c.attributes=j,c.attributesNum=se,c.index=K}function y(){let I=c.newAttributes;for(let N=0,H=I.length;N<H;N++)I[N]=0}function S(I){R(I,0)}function R(I,N){let H=c.newAttributes,K=c.enabledAttributes,j=c.attributeDivisors;H[I]=1,K[I]===0&&(i.enableVertexAttribArray(I),K[I]=1),j[I]!==N&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,N),j[I]=N)}function T(){let I=c.newAttributes,N=c.enabledAttributes;for(let H=0,K=N.length;H<K;H++)N[H]!==I[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function A(I,N,H,K,j,X,se){se===!0?i.vertexAttribIPointer(I,N,H,j,X):i.vertexAttribPointer(I,N,H,K,j,X)}function z(I,N,H,K){if(n.isWebGL2===!1&&(I.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let j=K.attributes,X=H.getAttributes(),se=N.defaultAttributeValues;for(let ae in X){let ye=X[ae];if(ye.location>=0){let W=j[ae];if(W===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let re=W.normalized,_e=W.itemSize,Te=t.get(W);if(Te===void 0)continue;let Se=Te.buffer,ze=Te.type,Oe=Te.bytesPerElement,Ee=n.isWebGL2===!0&&(ze===i.INT||ze===i.UNSIGNED_INT||W.gpuType===Yc);if(W.isInterleavedBufferAttribute){let Fe=W.data,L=Fe.stride,ue=W.offset;if(Fe.isInstancedInterleavedBuffer){for(let q=0;q<ye.locationSize;q++)R(ye.location+q,Fe.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let q=0;q<ye.locationSize;q++)S(ye.location+q);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let q=0;q<ye.locationSize;q++)A(ye.location+q,_e/ye.locationSize,ze,re,L*Oe,(ue+_e/ye.locationSize*q)*Oe,Ee)}else{if(W.isInstancedBufferAttribute){for(let Fe=0;Fe<ye.locationSize;Fe++)R(ye.location+Fe,W.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Fe=0;Fe<ye.locationSize;Fe++)S(ye.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let Fe=0;Fe<ye.locationSize;Fe++)A(ye.location+Fe,_e/ye.locationSize,ze,re,_e*Oe,_e/ye.locationSize*Fe*Oe,Ee)}}else if(se!==void 0){let re=se[ae];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(ye.location,re);break;case 3:i.vertexAttrib3fv(ye.location,re);break;case 4:i.vertexAttrib4fv(ye.location,re);break;default:i.vertexAttrib1fv(ye.location,re)}}}}T()}function b(){k();for(let I in o){let N=o[I];for(let H in N){let K=N[H];for(let j in K)g(K[j].object),delete K[j];delete N[H]}delete o[I]}}function M(I){if(o[I.id]===void 0)return;let N=o[I.id];for(let H in N){let K=N[H];for(let j in K)g(K[j].object),delete K[j];delete N[H]}delete o[I.id]}function U(I){for(let N in o){let H=o[N];if(H[I.id]===void 0)continue;let K=H[I.id];for(let j in K)g(K[j].object),delete K[j];delete H[I.id]}}function k(){$(),h=!0,c!==l&&(c=l,p(c.object))}function $(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:k,resetDefaultState:$,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:S,disableUnusedAttributes:T}}function hm(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function um(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,S=a||e.has("OES_texture_float"),R=y&&S,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:S,floatVertexTextures:R,maxSamples:T}}function dm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new en,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,S=f.clippingState||null;l.value=S,S=h(g,d,y,p);for(let R=0;R!==y;++R)S[R]=t[R];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,S=p;y!==x;++y,S+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function fm(i){let e=new WeakMap;function t(a,o){return o===Va?a.mapping=Oi:o===Wa&&(a.mapping=Fi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Va||o===Wa)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ja(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gi=class extends Sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Li=4,uc=[.125,.215,.35,.446,.526,.582],Yn=20,La=new Gi,dc=new Be,Ia=null,Da=0,za=0,$n=(1+Math.sqrt(5))/2,Ai=1/$n,fc=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,$n,Ai),new C(0,$n,-Ai),new C(Ai,0,$n),new C(-Ai,0,$n),new C($n,Ai,0),new C(-$n,Ai,0)],Er=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ia=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ia,Da,za),e.scissorTest=!1,tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oi||e.mapping===Fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ia=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:us,format:nn,colorSpace:bn,depthBuffer:!1},s=pc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pm(r)),this._blurMaterial=mm(r,e,t)}return s}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,n,s){let o=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(dc),h.toneMapping=zn,h.autoClear=!1;let p=new un({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new Ae(new xt,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(dc),x=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):_===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let y=this._cubeSize;tr(s,_*y,f>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Oi||e.mapping===Fi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;tr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,La)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fc[(s-1)%fc.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Yn;m>Yn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yn}`);let f=[],_=0;for(let A=0;A<Yn;++A){let z=A/x,b=Math.exp(-z*z/2);f.push(b),A===0?_+=b:A<m&&(_+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let S=this._sizeLods[s],R=3*S*(s>y-Li?s-y+Li:0),T=4*(this._cubeSize-S);tr(t,R,T,3*S,2*S),l.setRenderTarget(t),l.render(u,La)}};function pm(i){let e=[],t=[],n=[],s=i,r=i-Li+1+uc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Li?l=uc[a-i+Li-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,_=new Float32Array(x*g*p),y=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,z=T>2?0:-1,b=[A,z,0,A+2/3,z,0,A+2/3,z+1,0,A,z,0,A+2/3,z+1,0,A,z+1,0];_.set(b,x*g*T),y.set(d,m*g*T);let M=[T,T,T,T,T,T];S.set(M,f*g*T)}let R=new ht;R.setAttribute("position",new Ut(_,x)),R.setAttribute("uv",new Ut(y,m)),R.setAttribute("faceIndex",new Ut(S,f)),e.push(R),s>Li&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pc(i,e,t){let n=new Mn(i,e,t);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mm(i,e,t){let n=new Float32Array(Yn),s=new C(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Yn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function mc(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function gc(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Fo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Va||l===Wa,h=l===Oi||l===Fi;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Er(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Er(i));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function xm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ym(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,S=_.length;y<S;y+=3){let R=_[y+0],T=_[y+1],A=_[y+2];d.push(R,T,T,A,A,R)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,S=_.length/3-1;y<S;y+=3){let R=y+0,T=y+1,A=y+2;d.push(R,T,T,A,A,R)}}else return;let m=new(rh(d)?Mr:br)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function _m(i,e,t,n){let s=n.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,g){i.drawElements(r,g,o,p*l),t.update(g,r,1)}function u(p,g,x){if(x===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,o,p*l,x),t.update(g,r,x)}function d(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<x;f++)this.render(p[f]/l,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let f=0;for(let _=0;_<x;_++)f+=g[_];t.update(f,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function vm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,e){return i[0]-e[0]}function Mm(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Sm(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new wt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let I=function(){k.dispose(),r.delete(h),h.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],z=0;_===!0&&(z=1),y===!0&&(z=2),S===!0&&(z=3);let b=h.attributes.position.count*z,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let U=new Float32Array(b*M*4*g),k=new _r(U,b,M,g);k.type=In,k.needsUpdate=!0;let $=z*4;for(let N=0;N<g;N++){let H=R[N],K=T[N],j=A[N],X=b*M*4*N;for(let se=0;se<H.count;se++){let ae=se*$;_===!0&&(a.fromBufferAttribute(H,se),U[X+ae+0]=a.x,U[X+ae+1]=a.y,U[X+ae+2]=a.z,U[X+ae+3]=0),y===!0&&(a.fromBufferAttribute(K,se),U[X+ae+4]=a.x,U[X+ae+5]=a.y,U[X+ae+6]=a.z,U[X+ae+7]=0),S===!0&&(a.fromBufferAttribute(j,se),U[X+ae+8]=a.x,U[X+ae+9]=a.y,U[X+ae+10]=a.z,U[X+ae+11]=j.itemSize===4?a.w:1)}}x={count:g,texture:k,size:new le(b,M)},r.set(h,x),h.addEventListener("dispose",I)}let m=0;for(let _=0;_<d.length;_++)m+=d[_];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<p;y++){let S=g[y];S[0]=y,S[1]=d[y]}g.sort(Mm);for(let y=0;y<8;y++)y<p&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(bm);let x=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let y=0;y<8;y++){let S=o[y],R=S[0],T=S[1];R!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+y)!==x[R]&&h.setAttribute("morphTarget"+y,x[R]),m&&h.getAttribute("morphNormal"+y)!==m[R]&&h.setAttribute("morphNormal"+y,m[R]),s[y]=T,f+=T):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let _=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function wm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Tr=class extends Yt{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Jn,h!==Jn&&h!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Jn&&(n=Ln),n===void 0&&h===Bi&&(n=Zn),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zt,this.minFilter=l!==void 0?l:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ch=new Yt,hh=new Tr(1,1);hh.compareFunction=ih;var uh=new _r,dh=new Za,fh=new wr,xc=[],yc=[],_c=new Float32Array(16),vc=new Float32Array(9),bc=new Float32Array(4);function qi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xc[s];if(r===void 0&&(r=new Float32Array(s),xc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qr(i,e){let t=yc[e];t===void 0&&(t=new Int32Array(e),yc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Em(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),_t(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),_t(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),_t(t,e)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(yt(t,n))return;bc.set(n),i.uniformMatrix2fv(this.addr,!1,bc),_t(t,n)}}function Pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(yt(t,n))return;vc.set(n),i.uniformMatrix3fv(this.addr,!1,vc),_t(t,n)}}function Lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(yt(t,n))return;_c.set(n),i.uniformMatrix4fv(this.addr,!1,_c),_t(t,n)}}function Im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),_t(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),_t(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),_t(t,e)}}function Nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),_t(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),_t(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),_t(t,e)}}function Bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?hh:ch;t.setTexture2D(e||r,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dh,s)}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fh,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||uh,s)}function Wm(i){switch(i){case 5126:return Em;case 35664:return Tm;case 35665:return Am;case 35666:return Rm;case 35674:return Cm;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Im;case 35667:case 35671:return Dm;case 35668:case 35672:return zm;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return Om;case 36295:return Fm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Xm(i,e){i.uniform1fv(this.addr,e)}function $m(i,e){let t=qi(e,this.size,2);i.uniform2fv(this.addr,t)}function qm(i,e){let t=qi(e,this.size,3);i.uniform3fv(this.addr,t)}function Ym(i,e){let t=qi(e,this.size,4);i.uniform4fv(this.addr,t)}function Zm(i,e){let t=qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jm(i,e){let t=qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jm(i,e){let t=qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Km(i,e){i.uniform1iv(this.addr,e)}function Qm(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function ag(i,e,t){let n=this.cache,s=e.length,r=qr(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ch,r[a])}function og(i,e,t){let n=this.cache,s=e.length,r=qr(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||dh,r[a])}function lg(i,e,t){let n=this.cache,s=e.length,r=qr(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||fh,r[a])}function cg(i,e,t){let n=this.cache,s=e.length,r=qr(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||uh,r[a])}function hg(i){switch(i){case 5126:return Xm;case 35664:return $m;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return Jm;case 35676:return jm;case 5124:case 35670:return Km;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var Ka=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}},Qa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}},eo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ua=/(\w+)(\])?(\[|\.)?/g;function Mc(i,e){i.seq.push(e),i.map[e.id]=e}function ug(i,e,t){let n=i.name,s=n.length;for(Ua.lastIndex=0;;){let r=Ua.exec(n),a=Ua.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mc(t,c===void 0?new Ka(o,i,e):new Qa(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new eo(o),Mc(t,u)),t=u}}}var Ni=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ug(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Sc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dg=37297,fg=0;function pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function mg(i){let e=nt.getPrimaries(nt.workingColorSpace),t=nt.getPrimaries(i),n;switch(e===t?n="":e===fr&&t===dr?n="LinearDisplayP3ToLinearSRGB":e===dr&&t===fr&&(n="LinearSRGBToLinearDisplayP3"),i){case bn:case $r:return[n,"LinearTransferOETF"];case mt:case No:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function wc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+pg(i.getShaderSource(e),a)}else return s}function gg(i,e){let t=mg(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function xg(i,e){let t;switch(e){case Mu:t="Linear";break;case Su:t="Reinhard";break;case wu:t="OptimizedCineon";break;case zo:t="ACESFilmic";break;case Tu:t="AgX";break;case Eu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function yg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ii).join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ii).join(`
`)}function vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ii(i){return i!==""}function Ec(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function to(i){return i.replace(Mg,wg)}var Sg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function wg(i,e){let t=We[e];if(t===void 0){let n=Sg.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return to(t)}var Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ac(i){return i.replace(Eg,Tg)}function Tg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rc(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ag(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Do?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(e="SHADOWMAP_TYPE_VSM"),e}function Rg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Oi:case Fi:e="ENVMAP_TYPE_CUBE";break;case Xr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fi&&(e="ENVMAP_MODE_REFRACTION"),e}function Pg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $c:e="ENVMAP_BLENDING_MULTIPLY";break;case vu:e="ENVMAP_BLENDING_MIX";break;case bu:e="ENVMAP_BLENDING_ADD";break}return e}function Lg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ig(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ag(t),c=Rg(t),h=Cg(t),u=Pg(t),d=Lg(t),p=t.isWebGL2?"":yg(t),g=_g(t),x=vg(r),m=s.createProgram(),f,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ii).join(`
`),f.length>0&&(f+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ii).join(`
`),_.length>0&&(_+=`
`)):(f=[Rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ii).join(`
`),_=[p,Rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?We.tonemapping_pars_fragment:"",t.toneMapping!==zn?xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,gg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ii).join(`
`)),a=to(a),a=Ec(a,t),a=Tc(a,t),o=to(o),o=Ec(o,t),o=Tc(o,t),a=Ac(a),o=Ac(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=y+f+a,R=y+_+o,T=Sc(s,s.VERTEX_SHADER,S),A=Sc(s,s.FRAGMENT_SHADER,R);s.attachShader(m,T),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function z(k){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(T).trim(),N=s.getShaderInfoLog(A).trim(),H=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,A);else{let j=wc(s,T,"vertex"),X=wc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+j+`
`+X)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(I===""||N==="")&&(K=!1);K&&(k.diagnostics={runnable:H,programLog:$,vertexShader:{log:I,prefix:f},fragmentShader:{log:N,prefix:_}})}s.deleteShader(T),s.deleteShader(A),b=new Ni(s,m),M=bg(s,m)}let b;this.getUniforms=function(){return b===void 0&&z(this),b};let M;this.getAttributes=function(){return M===void 0&&z(this),M};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,dg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}var Dg=0,no=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new io(e),t.set(e,n)),n}},io=class{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}};function zg(i,e,t,n,s,r,a){let o=new fs,l=new no,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function m(b,M,U,k,$){let I=k.fog,N=$.geometry,H=b.isMeshStandardMaterial?k.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),j=K&&K.mapping===Xr?K.image.height:null,X=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let se=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ae=se!==void 0?se.length:0,ye=0;N.morphAttributes.position!==void 0&&(ye=1),N.morphAttributes.normal!==void 0&&(ye=2),N.morphAttributes.color!==void 0&&(ye=3);let W,re,_e,Te;if(X){let Pt=cn[X];W=Pt.vertexShader,re=Pt.fragmentShader}else W=b.vertexShader,re=b.fragmentShader,l.update(b),_e=l.getVertexShaderID(b),Te=l.getFragmentShaderID(b);let Se=i.getRenderTarget(),ze=$.isInstancedMesh===!0,Oe=$.isBatchedMesh===!0,Ee=!!b.map,Fe=!!b.matcap,L=!!K,ue=!!b.aoMap,q=!!b.lightMap,ce=!!b.bumpMap,Y=!!b.normalMap,Re=!!b.displacementMap,ve=!!b.emissiveMap,w=!!b.metalnessMap,v=!!b.roughnessMap,F=b.anisotropy>0,oe=b.clearcoat>0,te=b.iridescence>0,ee=b.sheen>0,we=b.transmission>0,xe=F&&!!b.anisotropyMap,be=oe&&!!b.clearcoatMap,Ie=oe&&!!b.clearcoatNormalMap,He=oe&&!!b.clearcoatRoughnessMap,ne=te&&!!b.iridescenceMap,qe=te&&!!b.iridescenceThicknessMap,P=ee&&!!b.sheenColorMap,ie=ee&&!!b.sheenRoughnessMap,me=!!b.specularMap,he=!!b.specularColorMap,Ce=!!b.specularIntensityMap,Ye=we&&!!b.transmissionMap,Qe=we&&!!b.thicknessMap,Xe=!!b.gradientMap,pe=!!b.alphaMap,D=b.alphaTest>0,de=!!b.alphaHash,fe=!!b.extensions,De=!!N.attributes.uv1,Pe=!!N.attributes.uv2,et=!!N.attributes.uv3,tt=zn;return b.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(tt=i.toneMapping),{isWebGL2:h,shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:re,defines:b.defines,customVertexShaderID:_e,customFragmentShaderID:Te,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Oe,instancing:ze,instancingColor:ze&&$.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:bn,map:Ee,matcap:Fe,envMap:L,envMapMode:L&&K.mapping,envMapCubeUVHeight:j,aoMap:ue,lightMap:q,bumpMap:ce,normalMap:Y,displacementMap:d&&Re,emissiveMap:ve,normalMapObjectSpace:Y&&b.normalMapType===Fu,normalMapTangentSpace:Y&&b.normalMapType===nh,metalnessMap:w,roughnessMap:v,anisotropy:F,anisotropyMap:xe,clearcoat:oe,clearcoatMap:be,clearcoatNormalMap:Ie,clearcoatRoughnessMap:He,iridescence:te,iridescenceMap:ne,iridescenceThicknessMap:qe,sheen:ee,sheenColorMap:P,sheenRoughnessMap:ie,specularMap:me,specularColorMap:he,specularIntensityMap:Ce,transmission:we,transmissionMap:Ye,thicknessMap:Qe,gradientMap:Xe,opaque:b.transparent===!1&&b.blending===zi,alphaMap:pe,alphaTest:D,alphaHash:de,combine:b.combine,mapUv:Ee&&x(b.map.channel),aoMapUv:ue&&x(b.aoMap.channel),lightMapUv:q&&x(b.lightMap.channel),bumpMapUv:ce&&x(b.bumpMap.channel),normalMapUv:Y&&x(b.normalMap.channel),displacementMapUv:Re&&x(b.displacementMap.channel),emissiveMapUv:ve&&x(b.emissiveMap.channel),metalnessMapUv:w&&x(b.metalnessMap.channel),roughnessMapUv:v&&x(b.roughnessMap.channel),anisotropyMapUv:xe&&x(b.anisotropyMap.channel),clearcoatMapUv:be&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:P&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&x(b.sheenRoughnessMap.channel),specularMapUv:me&&x(b.specularMap.channel),specularColorMapUv:he&&x(b.specularColorMap.channel),specularIntensityMapUv:Ce&&x(b.specularIntensityMap.channel),transmissionMapUv:Ye&&x(b.transmissionMap.channel),thicknessMapUv:Qe&&x(b.thicknessMap.channel),alphaMapUv:pe&&x(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Y||F),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:De,vertexUv2s:Pe,vertexUv3s:et,pointsUvs:$.isPoints===!0&&!!N.attributes.uv&&(Ee||pe),fog:!!I,useFog:b.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:$.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ye,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ee&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===st,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===at,flipSided:b.side===Ft,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:fe&&b.extensions.derivatives===!0,extensionFragDepth:fe&&b.extensions.fragDepth===!0,extensionDrawBuffers:fe&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:fe&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:fe&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let U in b.defines)M.push(U),M.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function S(b){let M=g[b.type],U;if(M){let k=cn[M];U=Md.clone(k.uniforms)}else U=b.uniforms;return U}function R(b,M){let U;for(let k=0,$=c.length;k<$;k++){let I=c[k];if(I.cacheKey===M){U=I,++U.usedTimes;break}}return U===void 0&&(U=new Ig(i,M,b,r),c.push(U)),U}function T(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),b.destroy()}}function A(b){l.remove(b)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:z}}function Ug(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Ng),n.length>1&&n.sort(d||Cc),s.length>1&&s.sort(d||Cc)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Og(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Pc,i.set(n,[a])):s>=r.length?(a=new Pc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Be};break;case"SpotLight":t={position:new C,direction:new C,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bg=0;function Hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gg(i,e){let t=new Fg,n=kg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,a=new ct,o=new ct;function l(h,u){let d=0,p=0,g=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let x=0,m=0,f=0,_=0,y=0,S=0,R=0,T=0,A=0,z=0,b=0;h.sort(Hg);let M=u===!0?Math.PI:1;for(let k=0,$=h.length;k<$;k++){let I=h[k],N=I.color,H=I.intensity,K=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=N.r*H*M,p+=N.g*H*M,g+=N.b*H*M;else if(I.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(I.sh.coefficients[X],H);b++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity*M),I.castShadow){let se=I.shadow,ae=n.get(I);ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize=se.mapSize,s.directionalShadow[x]=ae,s.directionalShadowMap[x]=j,s.directionalShadowMatrix[x]=I.shadow.matrix,S++}s.directional[x]=X,x++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(N).multiplyScalar(H*M),X.distance=K,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,s.spot[f]=X;let se=I.shadow;if(I.map&&(s.spotLightMap[A]=I.map,A++,se.updateMatrices(I),I.castShadow&&z++),s.spotLightMatrix[f]=se.matrix,I.castShadow){let ae=n.get(I);ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize=se.mapSize,s.spotShadow[f]=ae,s.spotShadowMap[f]=j,T++}f++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(N).multiplyScalar(H),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),s.rectArea[_]=X,_++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity*M),X.distance=I.distance,X.decay=I.decay,I.castShadow){let se=I.shadow,ae=n.get(I);ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize=se.mapSize,ae.shadowCameraNear=se.camera.near,ae.shadowCameraFar=se.camera.far,s.pointShadow[m]=ae,s.pointShadowMap[m]=j,s.pointShadowMatrix[m]=I.shadow.matrix,R++}s.point[m]=X,m++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(H*M),X.groundColor.copy(I.groundColor).multiplyScalar(H*M),s.hemi[y]=X,y++}}_>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ge.LTC_FLOAT_1,s.rectAreaLTC2=ge.LTC_FLOAT_2):(s.rectAreaLTC1=ge.LTC_HALF_1,s.rectAreaLTC2=ge.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ge.LTC_FLOAT_1,s.rectAreaLTC2=ge.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ge.LTC_HALF_1,s.rectAreaLTC2=ge.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let U=s.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==f||U.rectAreaLength!==_||U.hemiLength!==y||U.numDirectionalShadows!==S||U.numPointShadows!==R||U.numSpotShadows!==T||U.numSpotMaps!==A||U.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=f,s.rectArea.length=_,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=T+A-z,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=b,U.directionalLength=x,U.pointLength=m,U.spotLength=f,U.rectAreaLength=_,U.hemiLength=y,U.numDirectionalShadows=S,U.numPointShadows=R,U.numSpotShadows=T,U.numSpotMaps=A,U.numLightProbes=b,s.version=Bg++)}function c(h,u){let d=0,p=0,g=0,x=0,m=0,f=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let S=h[_];if(S.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(S.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),g++}else if(S.isRectAreaLight){let R=s.rectArea[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(f),o.identity(),a.copy(S.matrixWorld),a.premultiply(f),o.extractRotation(a),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let R=s.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){let R=s.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:l,setupView:c,state:s}}function Lc(i,e){let t=new Gg(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vg(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Lc(i,e),t.set(r,[l])):a>=o.length?(l=new Lc(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var so=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ro=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $g(i,e,t){let n=new ps,s=new le,r=new le,a=new wt,o=new so({depthPacking:Ou}),l=new ro,c={},h=t.maxTextureSize,u={[On]:Ft,[Ft]:On,[at]:at},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ht;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let f=this.type;this.render=function(T,A,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Dn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let $=f!==_n&&this.type===_n,I=f===_n&&this.type!==_n;for(let N=0,H=T.length;N<H;N++){let K=T[N],j=K.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let X=j.getFrameExtents();if(s.multiply(X),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,j.mapSize.y=r.y)),j.map===null||$===!0||I===!0){let ae=this.type!==_n?{minFilter:zt,magFilter:zt}:{};j.map!==null&&j.map.dispose(),j.map=new Mn(s.x,s.y,ae),j.map.texture.name=K.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let se=j.getViewportCount();for(let ae=0;ae<se;ae++){let ye=j.getViewport(ae);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),k.viewport(a),j.updateMatrices(K,ae),n=j.getFrustum(),S(A,z,j.camera,K,this.type)}j.isPointLightShadow!==!0&&this.type===_n&&_(j,z),j.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,U)};function _(T,A){let z=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Mn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,z,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,z,p,x,null)}function y(T,A,z,b){let M=null,U=z.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)M=U;else if(M=z.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=M.uuid,$=A.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let N=I[$];N===void 0&&(N=M.clone(),I[$]=N,A.addEventListener("dispose",R)),M=N}if(M.visible=A.visible,M.wireframe=A.wireframe,b===_n?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,z.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=z}return M}function S(T,A,z,b,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===_n)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld);let $=e.update(T),I=T.material;if(Array.isArray(I)){let N=$.groups;for(let H=0,K=N.length;H<K;H++){let j=N[H],X=I[j.materialIndex];if(X&&X.visible){let se=y(T,X,b,M);T.onBeforeShadow(i,T,A,z,$,se,j),i.renderBufferDirect(z,null,$,se,T,j),T.onAfterShadow(i,T,A,z,$,se,j)}}}else if(I.visible){let N=y(T,I,b,M);T.onBeforeShadow(i,T,A,z,$,N,null),i.renderBufferDirect(z,null,$,N,T,null),T.onAfterShadow(i,T,A,z,$,N,null)}}let k=T.children;for(let $=0,I=k.length;$<I;$++)S(k[$],A,z,b,M)}function R(T){T.target.removeEventListener("dispose",R);for(let z in c){let b=c[z],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function qg(i,e,t){let n=t.isWebGL2;function s(){let D=!1,de=new wt,fe=null,De=new wt(0,0,0,0);return{setMask:function(Pe){fe!==Pe&&!D&&(i.colorMask(Pe,Pe,Pe,Pe),fe=Pe)},setLocked:function(Pe){D=Pe},setClear:function(Pe,et,tt,vt,Pt){Pt===!0&&(Pe*=vt,et*=vt,tt*=vt),de.set(Pe,et,tt,vt),De.equals(de)===!1&&(i.clearColor(Pe,et,tt,vt),De.copy(de))},reset:function(){D=!1,fe=null,De.set(-1,0,0,0)}}}function r(){let D=!1,de=null,fe=null,De=null;return{setTest:function(Pe){Pe?Oe(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(Pe){de!==Pe&&!D&&(i.depthMask(Pe),de=Pe)},setFunc:function(Pe){if(fe!==Pe){switch(Pe){case fu:i.depthFunc(i.NEVER);break;case pu:i.depthFunc(i.ALWAYS);break;case mu:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case gu:i.depthFunc(i.EQUAL);break;case xu:i.depthFunc(i.GEQUAL);break;case yu:i.depthFunc(i.GREATER);break;case _u:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Pe}},setLocked:function(Pe){D=Pe},setClear:function(Pe){De!==Pe&&(i.clearDepth(Pe),De=Pe)},reset:function(){D=!1,de=null,fe=null,De=null}}}function a(){let D=!1,de=null,fe=null,De=null,Pe=null,et=null,tt=null,vt=null,Pt=null;return{setTest:function(it){D||(it?Oe(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(it){de!==it&&!D&&(i.stencilMask(it),de=it)},setFunc:function(it,Lt,on){(fe!==it||De!==Lt||Pe!==on)&&(i.stencilFunc(it,Lt,on),fe=it,De=Lt,Pe=on)},setOp:function(it,Lt,on){(et!==it||tt!==Lt||vt!==on)&&(i.stencilOp(it,Lt,on),et=it,tt=Lt,vt=on)},setLocked:function(it){D=it},setClear:function(it){Pt!==it&&(i.clearStencil(it),Pt=it)},reset:function(){D=!1,de=null,fe=null,De=null,Pe=null,et=null,tt=null,vt=null,Pt=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,x=[],m=null,f=!1,_=null,y=null,S=null,R=null,T=null,A=null,z=null,b=new Be(0,0,0),M=0,U=!1,k=null,$=null,I=null,N=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,X=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(se)[1]),j=X>=1):se.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),j=X>=2);let ae=null,ye={},W=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),_e=new wt().fromArray(W),Te=new wt().fromArray(re);function Se(D,de,fe,De){let Pe=new Uint8Array(4),et=i.createTexture();i.bindTexture(D,et),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<fe;tt++)n&&(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)?i.texImage3D(de,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(de+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return et}let ze={};ze[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ze[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Oe(i.DEPTH_TEST),l.setFunc(lr),ve(!1),w(hl),Oe(i.CULL_FACE),Y(Dn);function Oe(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function Ee(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function Fe(D,de){return p[D]!==de?(i.bindFramebuffer(D,de),p[D]=de,n&&(D===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=de),D===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=de)),!0):!1}function L(D,de){let fe=x,De=!1;if(D)if(fe=g.get(de),fe===void 0&&(fe=[],g.set(de,fe)),D.isWebGLMultipleRenderTargets){let Pe=D.texture;if(fe.length!==Pe.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let et=0,tt=Pe.length;et<tt;et++)fe[et]=i.COLOR_ATTACHMENT0+et;fe.length=Pe.length,De=!0}}else fe[0]!==i.COLOR_ATTACHMENT0&&(fe[0]=i.COLOR_ATTACHMENT0,De=!0);else fe[0]!==i.BACK&&(fe[0]=i.BACK,De=!0);De&&(t.isWebGL2?i.drawBuffers(fe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(fe))}function ue(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let q={[qn]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[Qh]:i.FUNC_REVERSE_SUBTRACT};if(n)q[pl]=i.MIN,q[ml]=i.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(q[pl]=D.MIN_EXT,q[ml]=D.MAX_EXT)}let ce={[eu]:i.ZERO,[tu]:i.ONE,[nu]:i.SRC_COLOR,[Ha]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(D,de,fe,De,Pe,et,tt,vt,Pt,it){if(D===Dn){f===!0&&(Ee(i.BLEND),f=!1);return}if(f===!1&&(Oe(i.BLEND),f=!0),D!==jh){if(D!==_||it!==U){if((y!==qn||T!==qn)&&(i.blendEquation(i.FUNC_ADD),y=qn,T=qn),it)switch(D){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,R=null,A=null,z=null,b.set(0,0,0),M=0,_=D,U=it}return}Pe=Pe||de,et=et||fe,tt=tt||De,(de!==y||Pe!==T)&&(i.blendEquationSeparate(q[de],q[Pe]),y=de,T=Pe),(fe!==S||De!==R||et!==A||tt!==z)&&(i.blendFuncSeparate(ce[fe],ce[De],ce[et],ce[tt]),S=fe,R=De,A=et,z=tt),(vt.equals(b)===!1||Pt!==M)&&(i.blendColor(vt.r,vt.g,vt.b,Pt),b.copy(vt),M=Pt),_=D,U=!1}function Re(D,de){D.side===at?Ee(i.CULL_FACE):Oe(i.CULL_FACE);let fe=D.side===Ft;de&&(fe=!fe),ve(fe),D.blending===zi&&D.transparent===!1?Y(Dn):Y(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let De=D.stencilWrite;c.setTest(De),De&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),F(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(D){k!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),k=D)}function w(D){D!==Zh?(Oe(i.CULL_FACE),D!==$&&(D===hl?i.cullFace(i.BACK):D===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),$=D}function v(D){D!==I&&(j&&i.lineWidth(D),I=D)}function F(D,de,fe){D?(Oe(i.POLYGON_OFFSET_FILL),(N!==de||H!==fe)&&(i.polygonOffset(de,fe),N=de,H=fe)):Ee(i.POLYGON_OFFSET_FILL)}function oe(D){D?Oe(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function te(D){D===void 0&&(D=i.TEXTURE0+K-1),ae!==D&&(i.activeTexture(D),ae=D)}function ee(D,de,fe){fe===void 0&&(ae===null?fe=i.TEXTURE0+K-1:fe=ae);let De=ye[fe];De===void 0&&(De={type:void 0,texture:void 0},ye[fe]=De),(De.type!==D||De.texture!==de)&&(ae!==fe&&(i.activeTexture(fe),ae=fe),i.bindTexture(D,de||ze[D]),De.type=D,De.texture=de)}function we(){let D=ye[ae];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function xe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function P(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function he(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(D){_e.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),_e.copy(D))}function Ye(D){Te.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Te.copy(D))}function Qe(D,de){let fe=u.get(de);fe===void 0&&(fe=new WeakMap,u.set(de,fe));let De=fe.get(D);De===void 0&&(De=i.getUniformBlockIndex(de,D.name),fe.set(D,De))}function Xe(D,de){let De=u.get(de).get(D);h.get(de)!==De&&(i.uniformBlockBinding(de,De,D.__bindingPointIndex),h.set(de,De))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ae=null,ye={},p={},g=new WeakMap,x=[],m=null,f=!1,_=null,y=null,S=null,R=null,T=null,A=null,z=null,b=new Be(0,0,0),M=0,U=!1,k=null,$=null,I=null,N=null,H=null,_e.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Oe,disable:Ee,bindFramebuffer:Fe,drawBuffers:L,useProgram:ue,setBlending:Y,setMaterial:Re,setFlipSided:ve,setCullFace:w,setLineWidth:v,setPolygonOffset:F,setScissorTest:oe,activeTexture:te,bindTexture:ee,unbindTexture:we,compressedTexImage2D:xe,compressedTexImage3D:be,texImage2D:me,texImage3D:he,updateUBOMapping:Qe,uniformBlockBinding:Xe,texStorage2D:P,texStorage3D:ie,texSubImage2D:Ie,texSubImage3D:He,compressedTexSubImage2D:ne,compressedTexSubImage3D:qe,scissor:Ce,viewport:Ye,reset:pe}}function Yg(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function g(w,v){return p?new OffscreenCanvas(w,v):gr("canvas")}function x(w,v,F,oe){let te=1;if((w.width>oe||w.height>oe)&&(te=oe/Math.max(w.width,w.height)),te<1||v===!0)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap){let ee=v?mr:Math.floor,we=ee(te*w.width),xe=ee(te*w.height);u===void 0&&(u=g(we,xe));let be=F?g(we,xe):u;return be.width=we,be.height=xe,be.getContext("2d").drawImage(w,0,0,we,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+we+"x"+xe+")."),be}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return qa(w.width)&&qa(w.height)}function f(w){return o?!1:w.wrapS!==tn||w.wrapT!==tn||w.minFilter!==zt&&w.minFilter!==Nt}function _(w,v){return w.generateMipmaps&&v&&w.minFilter!==zt&&w.minFilter!==Nt}function y(w){i.generateMipmap(w)}function S(w,v,F,oe,te=!1){if(o===!1)return v;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ee=v;if(v===i.RED&&(F===i.FLOAT&&(ee=i.R32F),F===i.HALF_FLOAT&&(ee=i.R16F),F===i.UNSIGNED_BYTE&&(ee=i.R8)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(ee=i.R8UI),F===i.UNSIGNED_SHORT&&(ee=i.R16UI),F===i.UNSIGNED_INT&&(ee=i.R32UI),F===i.BYTE&&(ee=i.R8I),F===i.SHORT&&(ee=i.R16I),F===i.INT&&(ee=i.R32I)),v===i.RG&&(F===i.FLOAT&&(ee=i.RG32F),F===i.HALF_FLOAT&&(ee=i.RG16F),F===i.UNSIGNED_BYTE&&(ee=i.RG8)),v===i.RGBA){let we=te?ur:nt.getTransfer(oe);F===i.FLOAT&&(ee=i.RGBA32F),F===i.HALF_FLOAT&&(ee=i.RGBA16F),F===i.UNSIGNED_BYTE&&(ee=we===st?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function R(w,v,F){return _(w,F)===!0||w.isFramebufferTexture&&w.minFilter!==zt&&w.minFilter!==Nt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function T(w){return w===zt||w===gl||w===oa?i.NEAREST:i.LINEAR}function A(w){let v=w.target;v.removeEventListener("dispose",A),b(v),v.isVideoTexture&&h.delete(v)}function z(w){let v=w.target;v.removeEventListener("dispose",z),U(v)}function b(w){let v=n.get(w);if(v.__webglInit===void 0)return;let F=w.source,oe=d.get(F);if(oe){let te=oe[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(w),Object.keys(oe).length===0&&d.delete(F)}n.remove(w)}function M(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let F=w.source,oe=d.get(F);delete oe[v.__cacheKey],a.memory.textures--}function U(w){let v=w.texture,F=n.get(w),oe=n.get(v);if(oe.__webglTexture!==void 0&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(F.__webglFramebuffer[te]))for(let ee=0;ee<F.__webglFramebuffer[te].length;ee++)i.deleteFramebuffer(F.__webglFramebuffer[te][ee]);else i.deleteFramebuffer(F.__webglFramebuffer[te]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[te])}else{if(Array.isArray(F.__webglFramebuffer))for(let te=0;te<F.__webglFramebuffer.length;te++)i.deleteFramebuffer(F.__webglFramebuffer[te]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let te=0;te<F.__webglColorRenderbuffer.length;te++)F.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[te]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let te=0,ee=v.length;te<ee;te++){let we=n.get(v[te]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(v[te])}n.remove(v),n.remove(w)}let k=0;function $(){k=0}function I(){let w=k;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),k+=1,w}function N(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function H(w,v){let F=n.get(w);if(w.isVideoTexture&&Re(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){let oe=w.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_e(F,w,v);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function K(w,v){let F=n.get(w);if(w.version>0&&F.__version!==w.version){_e(F,w,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function j(w,v){let F=n.get(w);if(w.version>0&&F.__version!==w.version){_e(F,w,v);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function X(w,v){let F=n.get(w);if(w.version>0&&F.__version!==w.version){Te(F,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let se={[ki]:i.REPEAT,[tn]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},ae={[zt]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Au]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},ye={[ku]:i.NEVER,[Xu]:i.ALWAYS,[Bu]:i.LESS,[ih]:i.LEQUAL,[Hu]:i.EQUAL,[Wu]:i.GEQUAL,[Gu]:i.GREATER,[Vu]:i.NOTEQUAL};function W(w,v,F){if(F?(i.texParameteri(w,i.TEXTURE_WRAP_S,se[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,se[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,se[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ae[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ae[v.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(v.wrapS!==tn||v.wrapT!==tn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,T(v.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,T(v.minFilter)),v.minFilter!==zt&&v.minFilter!==Nt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let oe=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===zt||v.minFilter!==oa&&v.minFilter!==Kn||v.type===In&&e.has("OES_texture_float_linear")===!1||o===!1&&v.type===us&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(i.texParameterf(w,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function re(w,v){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",A));let oe=v.source,te=d.get(oe);te===void 0&&(te={},d.set(oe,te));let ee=N(v);if(ee!==w.__cacheKey){te[ee]===void 0&&(te[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),te[ee].usedTimes++;let we=te[w.__cacheKey];we!==void 0&&(te[w.__cacheKey].usedTimes--,we.usedTimes===0&&M(v)),w.__cacheKey=ee,w.__webglTexture=te[ee].texture}return F}function _e(w,v,F){let oe=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(oe=i.TEXTURE_3D);let te=re(w,v),ee=v.source;t.bindTexture(oe,w.__webglTexture,i.TEXTURE0+F);let we=n.get(ee);if(ee.version!==we.__version||te===!0){t.activeTexture(i.TEXTURE0+F);let xe=nt.getPrimaries(nt.workingColorSpace),be=v.colorSpace===qt?null:nt.getPrimaries(v.colorSpace),Ie=v.colorSpace===qt||xe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let He=f(v)&&m(v.image)===!1,ne=x(v.image,He,!1,s.maxTextureSize);ne=ve(v,ne);let qe=m(ne)||o,P=r.convert(v.format,v.colorSpace),ie=r.convert(v.type),me=S(v.internalFormat,P,ie,v.colorSpace,v.isVideoTexture);W(oe,v,qe);let he,Ce=v.mipmaps,Ye=o&&v.isVideoTexture!==!0&&me!==eh,Qe=we.__version===void 0||te===!0,Xe=R(v,ne,qe);if(v.isDepthTexture)me=i.DEPTH_COMPONENT,o?v.type===In?me=i.DEPTH_COMPONENT32F:v.type===Ln?me=i.DEPTH_COMPONENT24:v.type===Zn?me=i.DEPTH24_STENCIL8:me=i.DEPTH_COMPONENT16:v.type===In&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Jn&&me===i.DEPTH_COMPONENT&&v.type!==Uo&&v.type!==Ln&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=Ln,ie=r.convert(v.type)),v.format===Bi&&me===i.DEPTH_COMPONENT&&(me=i.DEPTH_STENCIL,v.type!==Zn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Zn,ie=r.convert(v.type))),Qe&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,me,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,me,ne.width,ne.height,0,P,ie,null));else if(v.isDataTexture)if(Ce.length>0&&qe){Ye&&Qe&&t.texStorage2D(i.TEXTURE_2D,Xe,me,Ce[0].width,Ce[0].height);for(let pe=0,D=Ce.length;pe<D;pe++)he=Ce[pe],Ye?t.texSubImage2D(i.TEXTURE_2D,pe,0,0,he.width,he.height,P,ie,he.data):t.texImage2D(i.TEXTURE_2D,pe,me,he.width,he.height,0,P,ie,he.data);v.generateMipmaps=!1}else Ye?(Qe&&t.texStorage2D(i.TEXTURE_2D,Xe,me,ne.width,ne.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,P,ie,ne.data)):t.texImage2D(i.TEXTURE_2D,0,me,ne.width,ne.height,0,P,ie,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ye&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,me,Ce[0].width,Ce[0].height,ne.depth);for(let pe=0,D=Ce.length;pe<D;pe++)he=Ce[pe],v.format!==nn?P!==null?Ye?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,he.width,he.height,ne.depth,P,he.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,me,he.width,he.height,ne.depth,0,he.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,he.width,he.height,ne.depth,P,ie,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,me,he.width,he.height,ne.depth,0,P,ie,he.data)}else{Ye&&Qe&&t.texStorage2D(i.TEXTURE_2D,Xe,me,Ce[0].width,Ce[0].height);for(let pe=0,D=Ce.length;pe<D;pe++)he=Ce[pe],v.format!==nn?P!==null?Ye?t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,he.width,he.height,P,he.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,me,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?t.texSubImage2D(i.TEXTURE_2D,pe,0,0,he.width,he.height,P,ie,he.data):t.texImage2D(i.TEXTURE_2D,pe,me,he.width,he.height,0,P,ie,he.data)}else if(v.isDataArrayTexture)Ye?(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,me,ne.width,ne.height,ne.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,P,ie,ne.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,ne.width,ne.height,ne.depth,0,P,ie,ne.data);else if(v.isData3DTexture)Ye?(Qe&&t.texStorage3D(i.TEXTURE_3D,Xe,me,ne.width,ne.height,ne.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,P,ie,ne.data)):t.texImage3D(i.TEXTURE_3D,0,me,ne.width,ne.height,ne.depth,0,P,ie,ne.data);else if(v.isFramebufferTexture){if(Qe)if(Ye)t.texStorage2D(i.TEXTURE_2D,Xe,me,ne.width,ne.height);else{let pe=ne.width,D=ne.height;for(let de=0;de<Xe;de++)t.texImage2D(i.TEXTURE_2D,de,me,pe,D,0,P,ie,null),pe>>=1,D>>=1}}else if(Ce.length>0&&qe){Ye&&Qe&&t.texStorage2D(i.TEXTURE_2D,Xe,me,Ce[0].width,Ce[0].height);for(let pe=0,D=Ce.length;pe<D;pe++)he=Ce[pe],Ye?t.texSubImage2D(i.TEXTURE_2D,pe,0,0,P,ie,he):t.texImage2D(i.TEXTURE_2D,pe,me,P,ie,he);v.generateMipmaps=!1}else Ye?(Qe&&t.texStorage2D(i.TEXTURE_2D,Xe,me,ne.width,ne.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,P,ie,ne)):t.texImage2D(i.TEXTURE_2D,0,me,P,ie,ne);_(v,qe)&&y(oe),we.__version=ee.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Te(w,v,F){if(v.image.length!==6)return;let oe=re(w,v),te=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let ee=n.get(te);if(te.version!==ee.__version||oe===!0){t.activeTexture(i.TEXTURE0+F);let we=nt.getPrimaries(nt.workingColorSpace),xe=v.colorSpace===qt?null:nt.getPrimaries(v.colorSpace),be=v.colorSpace===qt||we===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ie=v.isCompressedTexture||v.image[0].isCompressedTexture,He=v.image[0]&&v.image[0].isDataTexture,ne=[];for(let pe=0;pe<6;pe++)!Ie&&!He?ne[pe]=x(v.image[pe],!1,!0,s.maxCubemapSize):ne[pe]=He?v.image[pe].image:v.image[pe],ne[pe]=ve(v,ne[pe]);let qe=ne[0],P=m(qe)||o,ie=r.convert(v.format,v.colorSpace),me=r.convert(v.type),he=S(v.internalFormat,ie,me,v.colorSpace),Ce=o&&v.isVideoTexture!==!0,Ye=ee.__version===void 0||oe===!0,Qe=R(v,qe,P);W(i.TEXTURE_CUBE_MAP,v,P);let Xe;if(Ie){Ce&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,he,qe.width,qe.height);for(let pe=0;pe<6;pe++){Xe=ne[pe].mipmaps;for(let D=0;D<Xe.length;D++){let de=Xe[D];v.format!==nn?ie!==null?Ce?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D,0,0,de.width,de.height,ie,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D,he,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D,0,0,de.width,de.height,ie,me,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D,he,de.width,de.height,0,ie,me,de.data)}}}else{Xe=v.mipmaps,Ce&&Ye&&(Xe.length>0&&Qe++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,he,ne[0].width,ne[0].height));for(let pe=0;pe<6;pe++)if(He){Ce?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ne[pe].width,ne[pe].height,ie,me,ne[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,he,ne[pe].width,ne[pe].height,0,ie,me,ne[pe].data);for(let D=0;D<Xe.length;D++){let fe=Xe[D].image[pe].image;Ce?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D+1,0,0,fe.width,fe.height,ie,me,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D+1,he,fe.width,fe.height,0,ie,me,fe.data)}}else{Ce?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ie,me,ne[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,he,ie,me,ne[pe]);for(let D=0;D<Xe.length;D++){let de=Xe[D];Ce?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D+1,0,0,ie,me,de.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D+1,he,ie,me,de.image[pe])}}}_(v,P)&&y(i.TEXTURE_CUBE_MAP),ee.__version=te.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Se(w,v,F,oe,te,ee){let we=r.convert(F.format,F.colorSpace),xe=r.convert(F.type),be=S(F.internalFormat,we,xe,F.colorSpace);if(!n.get(v).__hasExternalTextures){let He=Math.max(1,v.width>>ee),ne=Math.max(1,v.height>>ee);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ee,be,He,ne,v.depth,0,we,xe,null):t.texImage2D(te,ee,be,He,ne,0,we,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Y(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,n.get(F).__webglTexture,0,ce(v)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,n.get(F).__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(w,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer&&!v.stencilBuffer){let oe=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(F||Y(v)){let te=v.depthTexture;te&&te.isDepthTexture&&(te.type===In?oe=i.DEPTH_COMPONENT32F:te.type===Ln&&(oe=i.DEPTH_COMPONENT24));let ee=ce(v);Y(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,oe,v.width,v.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,oe,v.width,v.height)}else i.renderbufferStorage(i.RENDERBUFFER,oe,v.width,v.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(v.depthBuffer&&v.stencilBuffer){let oe=ce(v);F&&Y(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,i.DEPTH24_STENCIL8,v.width,v.height):Y(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,i.DEPTH24_STENCIL8,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let oe=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let te=0;te<oe.length;te++){let ee=oe[te],we=r.convert(ee.format,ee.colorSpace),xe=r.convert(ee.type),be=S(ee.internalFormat,we,xe,ee.colorSpace),Ie=ce(v);F&&Y(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,be,v.width,v.height):Y(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,be,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,be,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);let oe=n.get(v.depthTexture).__webglTexture,te=ce(v);if(v.depthTexture.format===Jn)Y(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(v.depthTexture.format===Bi)Y(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ee(w){let v=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Oe(v.__webglFramebuffer,w)}else if(F){v.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[oe]),v.__webglDepthbuffer[oe]=i.createRenderbuffer(),ze(v.__webglDepthbuffer[oe],w,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=i.createRenderbuffer(),ze(v.__webglDepthbuffer,w,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(w,v,F){let oe=n.get(w);v!==void 0&&Se(oe.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ee(w)}function L(w){let v=w.texture,F=n.get(w),oe=n.get(v);w.addEventListener("dispose",z),w.isWebGLMultipleRenderTargets!==!0&&(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=v.version,a.memory.textures++);let te=w.isWebGLCubeRenderTarget===!0,ee=w.isWebGLMultipleRenderTargets===!0,we=m(w)||o;if(te){F.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(o&&v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[xe]=[];for(let be=0;be<v.mipmaps.length;be++)F.__webglFramebuffer[xe][be]=i.createFramebuffer()}else F.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(o&&v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let xe=0;xe<v.mipmaps.length;xe++)F.__webglFramebuffer[xe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ee)if(s.drawBuffers){let xe=w.texture;for(let be=0,Ie=xe.length;be<Ie;be++){let He=n.get(xe[be]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&Y(w)===!1){let xe=ee?v:[v];F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let be=0;be<xe.length;be++){let Ie=xe[be];F.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[be]);let He=r.convert(Ie.format,Ie.colorSpace),ne=r.convert(Ie.type),qe=S(Ie.internalFormat,He,ne,Ie.colorSpace,w.isXRRenderTarget===!0),P=ce(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,P,qe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,F.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),W(i.TEXTURE_CUBE_MAP,v,we);for(let xe=0;xe<6;xe++)if(o&&v.mipmaps&&v.mipmaps.length>0)for(let be=0;be<v.mipmaps.length;be++)Se(F.__webglFramebuffer[xe][be],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be);else Se(F.__webglFramebuffer[xe],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);_(v,we)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let xe=w.texture;for(let be=0,Ie=xe.length;be<Ie;be++){let He=xe[be],ne=n.get(He);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),W(i.TEXTURE_2D,He,we),Se(F.__webglFramebuffer,w,He,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),_(He,we)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?xe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(xe,oe.__webglTexture),W(xe,v,we),o&&v.mipmaps&&v.mipmaps.length>0)for(let be=0;be<v.mipmaps.length;be++)Se(F.__webglFramebuffer[be],w,v,i.COLOR_ATTACHMENT0,xe,be);else Se(F.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,xe,0);_(v,we)&&y(xe),t.unbindTexture()}w.depthBuffer&&Ee(w)}function ue(w){let v=m(w)||o,F=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let oe=0,te=F.length;oe<te;oe++){let ee=F[oe];if(_(ee,v)){let we=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,xe=n.get(ee).__webglTexture;t.bindTexture(we,xe),y(we),t.unbindTexture()}}}function q(w){if(o&&w.samples>0&&Y(w)===!1){let v=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],F=w.width,oe=w.height,te=i.COLOR_BUFFER_BIT,ee=[],we=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(w),be=w.isWebGLMultipleRenderTargets===!0;if(be)for(let Ie=0;Ie<v.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ie=0;Ie<v.length;Ie++){ee.push(i.COLOR_ATTACHMENT0+Ie),w.depthBuffer&&ee.push(we);let He=xe.__ignoreDepthValues!==void 0?xe.__ignoreDepthValues:!1;if(He===!1&&(w.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),be&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Ie]),He===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[we]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[we])),be){let ne=n.get(v[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,F,oe,0,0,F,oe,te,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Ie=0;Ie<v.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Ie]);let He=n.get(v[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}}function ce(w){return Math.min(s.maxSamples,w.samples)}function Y(w){let v=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function ve(w,v){let F=w.colorSpace,oe=w.format,te=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===$a||F!==bn&&F!==qt&&(nt.getTransfer(F)===st?o===!1?e.has("EXT_sRGB")===!0&&oe===nn?(w.format=$a,w.minFilter=Nt,w.generateMipmaps=!1):v=xr.sRGBToLinear(v):(oe!==nn||te!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}this.allocateTextureUnit=I,this.resetTextureUnits=$,this.setTexture2D=H,this.setTexture2DArray=K,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=Fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Y}function Zg(i,e,t){let n=t.isWebGL2;function s(r,a=qt){let o,l=nt.getTransfer(a);if(r===Un)return i.UNSIGNED_BYTE;if(r===Zc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ru)return i.BYTE;if(r===Cu)return i.SHORT;if(r===Uo)return i.UNSIGNED_SHORT;if(r===Yc)return i.INT;if(r===Ln)return i.UNSIGNED_INT;if(r===In)return i.FLOAT;if(r===us)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Pu)return i.ALPHA;if(r===nn)return i.RGBA;if(r===Lu)return i.LUMINANCE;if(r===Iu)return i.LUMINANCE_ALPHA;if(r===Jn)return i.DEPTH_COMPONENT;if(r===Bi)return i.DEPTH_STENCIL;if(r===$a)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Du)return i.RED;if(r===jc)return i.RED_INTEGER;if(r===zu)return i.RG;if(r===Kc)return i.RG_INTEGER;if(r===Qc)return i.RGBA_INTEGER;if(r===la||r===ca||r===ha||r===ua)if(l===st)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===la)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===la)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ca)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ha)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ua)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xl||r===yl||r===_l||r===vl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===xl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===_l)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===vl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===eh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===bl||r===Ml)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===bl)return l===st?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ml)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Sl||r===wl||r===El||r===Tl||r===Al||r===Rl||r===Cl||r===Pl||r===Ll||r===Il||r===Dl||r===zl||r===Ul||r===Nl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Sl)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===wl)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===El)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Tl)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Al)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rl)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Cl)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Pl)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ll)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Il)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Dl)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zl)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ul)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nl)return l===st?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===da||r===Ol||r===Fl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===da)return l===st?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ol)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Fl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Uu||r===kl||r===Bl||r===Hl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===da)return o.COMPRESSED_RED_RGTC1_EXT;if(r===kl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Bl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Zn?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var ao=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ot=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oo=class extends hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=t.getContextAttributes(),m=null,f=null,_=[],y=[],S=new le,R=null,T=new Vt;T.layers.enable(1),T.viewport=new wt;let A=new Vt;A.layers.enable(2),A.viewport=new wt;let z=[T,A],b=new ao;b.layers.enable(1),b.layers.enable(2);let M=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let re=_[W];return re===void 0&&(re=new ls,_[W]=re),re.getTargetRaySpace()},this.getControllerGrip=function(W){let re=_[W];return re===void 0&&(re=new ls,_[W]=re),re.getGripSpace()},this.getHand=function(W){let re=_[W];return re===void 0&&(re=new ls,_[W]=re),re.getHandSpace()};function k(W){let re=y.indexOf(W.inputSource);if(re===-1)return;let _e=_[re];_e!==void 0&&(_e.update(W.inputSource,W.frame,c||a),_e.dispatchEvent({type:W.type,data:W.inputSource}))}function $(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",I);for(let W=0;W<_.length;W++){let re=y[W];re!==null&&(y[W]=null,_[W].disconnect(re))}M=null,U=null,e.setRenderTarget(m),p=null,d=null,u=null,s=null,f=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",$),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let re={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new Mn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let re=null,_e=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?Bi:Jn,_e=x.stencil?Zn:Ln);let Se={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new Mn(d.textureWidth,d.textureHeight,{format:nn,type:Un,depthTexture:new Tr(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let ze=e.properties.get(f);ze.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(W){for(let re=0;re<W.removed.length;re++){let _e=W.removed[re],Te=y.indexOf(_e);Te>=0&&(y[Te]=null,_[Te].disconnect(_e))}for(let re=0;re<W.added.length;re++){let _e=W.added[re],Te=y.indexOf(_e);if(Te===-1){for(let ze=0;ze<_.length;ze++)if(ze>=y.length){y.push(_e),Te=ze;break}else if(y[ze]===null){y[ze]=_e,Te=ze;break}if(Te===-1)break}let Se=_[Te];Se&&Se.connect(_e)}}let N=new C,H=new C;function K(W,re,_e){N.setFromMatrixPosition(re.matrixWorld),H.setFromMatrixPosition(_e.matrixWorld);let Te=N.distanceTo(H),Se=re.projectionMatrix.elements,ze=_e.projectionMatrix.elements,Oe=Se[14]/(Se[10]-1),Ee=Se[14]/(Se[10]+1),Fe=(Se[9]+1)/Se[5],L=(Se[9]-1)/Se[5],ue=(Se[8]-1)/Se[0],q=(ze[8]+1)/ze[0],ce=Oe*ue,Y=Oe*q,Re=Te/(-ue+q),ve=Re*-ue;re.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ve),W.translateZ(Re),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let w=Oe+Re,v=Ee+Re,F=ce-ve,oe=Y+(Te-ve),te=Fe*Ee/v*w,ee=L*Ee/v*w;W.projectionMatrix.makePerspective(F,oe,te,ee,w,v),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function j(W,re){re===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(re.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;b.near=A.near=T.near=W.near,b.far=A.far=T.far=W.far,(M!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,U=b.far);let re=W.parent,_e=b.cameras;j(b,re);for(let Te=0;Te<_e.length;Te++)j(_e[Te],re);_e.length===2?K(b,T,A):b.projectionMatrix.copy(T.projectionMatrix),X(W,b,re)};function X(W,re,_e){_e===null?W.matrix.copy(re.matrixWorld):(W.matrix.copy(_e.matrixWorld),W.matrix.invert(),W.matrix.multiply(re.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(re.projectionMatrix),W.projectionMatrixInverse.copy(re.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ds*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)};let se=null;function ae(W,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(f,p.framebuffer),e.setRenderTarget(f));let Te=!1;_e.length!==b.cameras.length&&(b.cameras.length=0,Te=!0);for(let Se=0;Se<_e.length;Se++){let ze=_e[Se],Oe=null;if(p!==null)Oe=p.getViewport(ze);else{let Fe=u.getViewSubImage(d,ze);Oe=Fe.viewport,Se===0&&(e.setRenderTargetTextures(f,Fe.colorTexture,d.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(f))}let Ee=z[Se];Ee===void 0&&(Ee=new Vt,Ee.layers.enable(Se),Ee.viewport=new wt,z[Se]=Ee),Ee.matrix.fromArray(ze.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(ze.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Se===0&&(b.matrix.copy(Ee.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Te===!0&&b.cameras.push(Ee)}}for(let _e=0;_e<_.length;_e++){let Te=y[_e],Se=_[_e];Te!==null&&Se!==void 0&&Se.update(Te,re,c||a)}se&&se(W,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let ye=new lh;ye.setAnimationLoop(ae),this.setAnimationLoop=function(W){se=W},this.dispose=function(){}}};function jg(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,oh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,y,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,_,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ft&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ft&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*y,t(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),e.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kg(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let S=y.program;n.uniformBlockBinding(_,S)}function c(_,y){let S=s[_.id];S===void 0&&(g(_),S=h(_),s[_.id]=S,_.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(_,R);let T=e.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let y=u();_.__bindingPointIndex=y;let S=i.createBuffer(),R=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],S=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=S.length;T<A;T++){let z=Array.isArray(S[T])?S[T]:[S[T]];for(let b=0,M=z.length;b<M;b++){let U=z[b];if(p(U,T,b,R)===!0){let k=U.__offset,$=Array.isArray(U.value)?U.value:[U.value],I=0;for(let N=0;N<$.length;N++){let H=$[N],K=x(H);typeof H=="number"||typeof H=="boolean"?(U.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+I,U.__data)):H.isMatrix3?(U.__data[0]=H.elements[0],U.__data[1]=H.elements[1],U.__data[2]=H.elements[2],U.__data[3]=0,U.__data[4]=H.elements[3],U.__data[5]=H.elements[4],U.__data[6]=H.elements[5],U.__data[7]=0,U.__data[8]=H.elements[6],U.__data[9]=H.elements[7],U.__data[10]=H.elements[8],U.__data[11]=0):(H.toArray(U.__data,I),I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,S,R){let T=_.value,A=y+"_"+S;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let z=R[A];if(typeof T=="number"||typeof T=="boolean"){if(z!==T)return R[A]=T,!0}else if(z.equals(T)===!1)return z.copy(T),!0}return!1}function g(_){let y=_.uniforms,S=0,R=16;for(let A=0,z=y.length;A<z;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,U=b.length;M<U;M++){let k=b[M],$=Array.isArray(k.value)?k.value:[k.value];for(let I=0,N=$.length;I<N;I++){let H=$[I],K=x(H),j=S%R;j!==0&&R-j<K.boundary&&(S+=R-j),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=K.storage}}}let T=S%R;return T>0&&(S+=R-T),_.__size=S,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let S=a.indexOf(y.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ms=class{constructor(e={}){let{canvas:t=ad(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,f=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this._useLegacyLights=!1,this.toneMapping=zn,this.toneMappingExposure=1;let y=this,S=!1,R=0,T=0,A=null,z=-1,b=null,M=new wt,U=new wt,k=null,$=new Be(0),I=0,N=t.width,H=t.height,K=1,j=null,X=null,se=new wt(0,0,N,H),ae=new wt(0,0,N,H),ye=!1,W=new ps,re=!1,_e=!1,Te=null,Se=new ct,ze=new le,Oe=new C,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Fe(){return A===null?K:1}let L=n;function ue(E,O){for(let G=0;G<E.length;G++){let V=E[G],B=t.getContext(V,O);if(B!==null)return B}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){let O=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&O.shift(),L=ue(O,E),L===null)throw ue(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let q,ce,Y,Re,ve,w,v,F,oe,te,ee,we,xe,be,Ie,He,ne,qe,P,ie,me,he,Ce,Ye;function Qe(){q=new xm(L),ce=new um(L,q,e),q.init(ce),he=new Zg(L,q,ce),Y=new qg(L,q,ce),Re=new vm(L),ve=new Ug,w=new Yg(L,q,Y,ve,ce,he,Re),v=new fm(y),F=new gm(y),oe=new Ad(L,ce),Ce=new cm(L,q,oe,ce),te=new ym(L,oe,Re,Ce),ee=new wm(L,te,oe,Re),P=new Sm(L,ce,w),He=new dm(ve),we=new zg(y,v,F,q,ce,Ce,He),xe=new jg(y,ve),be=new Og,Ie=new Vg(q,ce),qe=new lm(y,v,F,Y,ee,d,l),ne=new $g(y,ee,ce),Ye=new Kg(L,Re,ce,Y),ie=new hm(L,q,Re,ce),me=new _m(L,q,Re,ce),Re.programs=we.programs,y.capabilities=ce,y.extensions=q,y.properties=ve,y.renderLists=be,y.shadowMap=ne,y.state=Y,y.info=Re}Qe();let Xe=new oo(y,L);this.xr=Xe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=q.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=q.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(N,H,!1))},this.getSize=function(E){return E.set(N,H)},this.setSize=function(E,O,G=!0){if(Xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,H=O,t.width=Math.floor(E*K),t.height=Math.floor(O*K),G===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(N*K,H*K).floor()},this.setDrawingBufferSize=function(E,O,G){N=E,H=O,K=G,t.width=Math.floor(E*G),t.height=Math.floor(O*G),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(M)},this.getViewport=function(E){return E.copy(se)},this.setViewport=function(E,O,G,V){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,O,G,V),Y.viewport(M.copy(se).multiplyScalar(K).floor())},this.getScissor=function(E){return E.copy(ae)},this.setScissor=function(E,O,G,V){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,O,G,V),Y.scissor(U.copy(ae).multiplyScalar(K).floor())},this.getScissorTest=function(){return ye},this.setScissorTest=function(E){Y.setScissorTest(ye=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){X=E},this.getClearColor=function(E){return E.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(E=!0,O=!0,G=!0){let V=0;if(E){let B=!1;if(A!==null){let Me=A.texture.format;B=Me===Qc||Me===Kc||Me===jc}if(B){let Me=A.texture.type,Le=Me===Un||Me===Ln||Me===Uo||Me===Zn||Me===Zc||Me===Jc,Ne=qe.getClearColor(),ke=qe.getClearAlpha(),$e=Ne.r,Ge=Ne.g,Ve=Ne.b;Le?(p[0]=$e,p[1]=Ge,p[2]=Ve,p[3]=ke,L.clearBufferuiv(L.COLOR,0,p)):(g[0]=$e,g[1]=Ge,g[2]=Ve,g[3]=ke,L.clearBufferiv(L.COLOR,0,g))}else V|=L.COLOR_BUFFER_BIT}O&&(V|=L.DEPTH_BUFFER_BIT),G&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",de,!1),be.dispose(),Ie.dispose(),ve.dispose(),v.dispose(),F.dispose(),ee.dispose(),Ce.dispose(),Ye.dispose(),we.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",Pt),Xe.removeEventListener("sessionend",it),Te&&(Te.dispose(),Te=null),Lt.stop()};function pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Re.autoReset,O=ne.enabled,G=ne.autoUpdate,V=ne.needsUpdate,B=ne.type;Qe(),Re.autoReset=E,ne.enabled=O,ne.autoUpdate=G,ne.needsUpdate=V,ne.type=B}function de(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function fe(E){let O=E.target;O.removeEventListener("dispose",fe),De(O)}function De(E){Pe(E),ve.remove(E)}function Pe(E){let O=ve.get(E).programs;O!==void 0&&(O.forEach(function(G){we.releaseProgram(G)}),E.isShaderMaterial&&we.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,G,V,B,Me){O===null&&(O=Ee);let Le=B.isMesh&&B.matrixWorld.determinant()<0,Ne=Hh(E,O,G,V,B);Y.setMaterial(V,Le);let ke=G.index,$e=1;if(V.wireframe===!0){if(ke=te.getWireframeAttribute(G),ke===void 0)return;$e=2}let Ge=G.drawRange,Ve=G.attributes.position,ft=Ge.start*$e,kt=(Ge.start+Ge.count)*$e;Me!==null&&(ft=Math.max(ft,Me.start*$e),kt=Math.min(kt,(Me.start+Me.count)*$e)),ke!==null?(ft=Math.max(ft,0),kt=Math.min(kt,ke.count)):Ve!=null&&(ft=Math.max(ft,0),kt=Math.min(kt,Ve.count));let bt=kt-ft;if(bt<0||bt===1/0)return;Ce.setup(B,V,Ne,G,ke);let fn,ot=ie;if(ke!==null&&(fn=oe.get(ke),ot=me,ot.setIndex(fn)),B.isMesh)V.wireframe===!0?(Y.setLineWidth(V.wireframeLinewidth*Fe()),ot.setMode(L.LINES)):ot.setMode(L.TRIANGLES);else if(B.isLine){let Ze=V.linewidth;Ze===void 0&&(Ze=1),Y.setLineWidth(Ze*Fe()),B.isLineSegments?ot.setMode(L.LINES):B.isLineLoop?ot.setMode(L.LINE_LOOP):ot.setMode(L.LINE_STRIP)}else B.isPoints?ot.setMode(L.POINTS):B.isSprite&&ot.setMode(L.TRIANGLES);if(B.isBatchedMesh)ot.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)ot.renderInstances(ft,bt,B.count);else if(G.isInstancedBufferGeometry){let Ze=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ta=Math.min(G.instanceCount,Ze);ot.renderInstances(ft,bt,ta)}else ot.render(ft,bt)};function et(E,O,G){E.transparent===!0&&E.side===at&&E.forceSinglePass===!1?(E.side=Ft,E.needsUpdate=!0,Is(E,O,G),E.side=On,E.needsUpdate=!0,Is(E,O,G),E.side=at):Is(E,O,G)}this.compile=function(E,O,G=null){G===null&&(G=E),m=Ie.get(G),m.init(),_.push(m),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),E!==G&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights(y._useLegacyLights);let V=new Set;return E.traverse(function(B){let Me=B.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){let Ne=Me[Le];et(Ne,G,B),V.add(Ne)}else et(Me,G,B),V.add(Me)}),_.pop(),m=null,V},this.compileAsync=function(E,O,G=null){let V=this.compile(E,O,G);return new Promise(B=>{function Me(){if(V.forEach(function(Le){ve.get(Le).currentProgram.isReady()&&V.delete(Le)}),V.size===0){B(E);return}setTimeout(Me,10)}q.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let tt=null;function vt(E){tt&&tt(E)}function Pt(){Lt.stop()}function it(){Lt.start()}let Lt=new lh;Lt.setAnimationLoop(vt),typeof self!="undefined"&&Lt.setContext(self),this.setAnimationLoop=function(E){tt=E,Xe.setAnimationLoop(E),E===null?Lt.stop():Lt.start()},Xe.addEventListener("sessionstart",Pt),Xe.addEventListener("sessionend",it),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(O),O=Xe.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,A),m=Ie.get(E,_.length),m.init(),_.push(m),Se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W.setFromProjectionMatrix(Se),_e=this.localClippingEnabled,re=He.init(this.clippingPlanes,_e),x=be.get(E,f.length),x.init(),f.push(x),on(E,O,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(j,X),this.info.render.frame++,re===!0&&He.beginShadows();let G=m.state.shadowsArray;if(ne.render(G,E,O),re===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset(),qe.render(x,E),m.setupLights(y._useLegacyLights),O.isArrayCamera){let V=O.cameras;for(let B=0,Me=V.length;B<Me;B++){let Le=V[B];tl(x,E,Le,Le.viewport)}}else tl(x,E,O);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,O),Ce.resetDefaultState(),z=-1,b=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function on(E,O,G,V){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||W.intersectsSprite(E)){V&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);let Le=ee.update(E),Ne=E.material;Ne.visible&&x.push(E,Le,Ne,G,Oe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||W.intersectsObject(E))){let Le=ee.update(E),Ne=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Oe.copy(Le.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(Ne)){let ke=Le.groups;for(let $e=0,Ge=ke.length;$e<Ge;$e++){let Ve=ke[$e],ft=Ne[Ve.materialIndex];ft&&ft.visible&&x.push(E,Le,ft,G,Oe.z,Ve)}}else Ne.visible&&x.push(E,Le,Ne,G,Oe.z,null)}}let Me=E.children;for(let Le=0,Ne=Me.length;Le<Ne;Le++)on(Me[Le],O,G,V)}function tl(E,O,G,V){let B=E.opaque,Me=E.transmissive,Le=E.transparent;m.setupLightsView(G),re===!0&&He.setGlobalState(y.clippingPlanes,G),Me.length>0&&Bh(B,Me,O,G),V&&Y.viewport(M.copy(V)),B.length>0&&Ls(B,O,G),Me.length>0&&Ls(Me,O,G),Le.length>0&&Ls(Le,O,G),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Bh(E,O,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let Me=ce.isWebGL2;Te===null&&(Te=new Mn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")?us:Un,minFilter:Kn,samples:Me?4:0})),y.getDrawingBufferSize(ze),Me?Te.setSize(ze.x,ze.y):Te.setSize(mr(ze.x),mr(ze.y));let Le=y.getRenderTarget();y.setRenderTarget(Te),y.getClearColor($),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();let Ne=y.toneMapping;y.toneMapping=zn,Ls(E,G,V),w.updateMultisampleRenderTarget(Te),w.updateRenderTargetMipmap(Te);let ke=!1;for(let $e=0,Ge=O.length;$e<Ge;$e++){let Ve=O[$e],ft=Ve.object,kt=Ve.geometry,bt=Ve.material,fn=Ve.group;if(bt.side===at&&ft.layers.test(V.layers)){let ot=bt.side;bt.side=Ft,bt.needsUpdate=!0,nl(ft,G,V,kt,bt,fn),bt.side=ot,bt.needsUpdate=!0,ke=!0}}ke===!0&&(w.updateMultisampleRenderTarget(Te),w.updateRenderTargetMipmap(Te)),y.setRenderTarget(Le),y.setClearColor($,I),y.toneMapping=Ne}function Ls(E,O,G){let V=O.isScene===!0?O.overrideMaterial:null;for(let B=0,Me=E.length;B<Me;B++){let Le=E[B],Ne=Le.object,ke=Le.geometry,$e=V===null?Le.material:V,Ge=Le.group;Ne.layers.test(G.layers)&&nl(Ne,O,G,ke,$e,Ge)}}function nl(E,O,G,V,B,Me){E.onBeforeRender(y,O,G,V,B,Me),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,O,G,V,E,Me),B.transparent===!0&&B.side===at&&B.forceSinglePass===!1?(B.side=Ft,B.needsUpdate=!0,y.renderBufferDirect(G,O,V,B,E,Me),B.side=On,B.needsUpdate=!0,y.renderBufferDirect(G,O,V,B,E,Me),B.side=at):y.renderBufferDirect(G,O,V,B,E,Me),E.onAfterRender(y,O,G,V,B,Me)}function Is(E,O,G){O.isScene!==!0&&(O=Ee);let V=ve.get(E),B=m.state.lights,Me=m.state.shadowsArray,Le=B.state.version,Ne=we.getParameters(E,B.state,Me,O,G),ke=we.getProgramCacheKey(Ne),$e=V.programs;V.environment=E.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(E.isMeshStandardMaterial?F:v).get(E.envMap||V.environment),$e===void 0&&(E.addEventListener("dispose",fe),$e=new Map,V.programs=$e);let Ge=$e.get(ke);if(Ge!==void 0){if(V.currentProgram===Ge&&V.lightsStateVersion===Le)return sl(E,Ne),Ge}else Ne.uniforms=we.getUniforms(E),E.onBuild(G,Ne,y),E.onBeforeCompile(Ne,y),Ge=we.acquireProgram(Ne,ke),$e.set(ke,Ge),V.uniforms=Ne.uniforms;let Ve=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=He.uniform),sl(E,Ne),V.needsLights=Vh(E),V.lightsStateVersion=Le,V.needsLights&&(Ve.ambientLightColor.value=B.state.ambient,Ve.lightProbe.value=B.state.probe,Ve.directionalLights.value=B.state.directional,Ve.directionalLightShadows.value=B.state.directionalShadow,Ve.spotLights.value=B.state.spot,Ve.spotLightShadows.value=B.state.spotShadow,Ve.rectAreaLights.value=B.state.rectArea,Ve.ltc_1.value=B.state.rectAreaLTC1,Ve.ltc_2.value=B.state.rectAreaLTC2,Ve.pointLights.value=B.state.point,Ve.pointLightShadows.value=B.state.pointShadow,Ve.hemisphereLights.value=B.state.hemi,Ve.directionalShadowMap.value=B.state.directionalShadowMap,Ve.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ve.spotShadowMap.value=B.state.spotShadowMap,Ve.spotLightMatrix.value=B.state.spotLightMatrix,Ve.spotLightMap.value=B.state.spotLightMap,Ve.pointShadowMap.value=B.state.pointShadowMap,Ve.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=Ge,V.uniformsList=null,Ge}function il(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Ni.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function sl(E,O){let G=ve.get(E);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Hh(E,O,G,V,B){O.isScene!==!0&&(O=Ee),w.resetTextureUnits();let Me=O.fog,Le=V.isMeshStandardMaterial?O.environment:null,Ne=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bn,ke=(V.isMeshStandardMaterial?F:v).get(V.envMap||Le),$e=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ge=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ve=!!G.morphAttributes.position,ft=!!G.morphAttributes.normal,kt=!!G.morphAttributes.color,bt=zn;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(bt=y.toneMapping);let fn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ot=fn!==void 0?fn.length:0,Ze=ve.get(V),ta=m.state.lights;if(re===!0&&(_e===!0||E!==b)){let Xt=E===b&&V.id===z;He.setState(V,E,Xt)}let dt=!1;V.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==ta.state.version||Ze.outputColorSpace!==Ne||B.isBatchedMesh&&Ze.batching===!1||!B.isBatchedMesh&&Ze.batching===!0||B.isInstancedMesh&&Ze.instancing===!1||!B.isInstancedMesh&&Ze.instancing===!0||B.isSkinnedMesh&&Ze.skinning===!1||!B.isSkinnedMesh&&Ze.skinning===!0||B.isInstancedMesh&&Ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ze.instancingColor===!1&&B.instanceColor!==null||Ze.envMap!==ke||V.fog===!0&&Ze.fog!==Me||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==He.numPlanes||Ze.numIntersection!==He.numIntersection)||Ze.vertexAlphas!==$e||Ze.vertexTangents!==Ge||Ze.morphTargets!==Ve||Ze.morphNormals!==ft||Ze.morphColors!==kt||Ze.toneMapping!==bt||ce.isWebGL2===!0&&Ze.morphTargetsCount!==ot)&&(dt=!0):(dt=!0,Ze.__version=V.version);let Bn=Ze.currentProgram;dt===!0&&(Bn=Is(V,O,B));let rl=!1,ji=!1,na=!1,At=Bn.getUniforms(),Hn=Ze.uniforms;if(Y.useProgram(Bn.program)&&(rl=!0,ji=!0,na=!0),V.id!==z&&(z=V.id,ji=!0),rl||b!==E){At.setValue(L,"projectionMatrix",E.projectionMatrix),At.setValue(L,"viewMatrix",E.matrixWorldInverse);let Xt=At.map.cameraPosition;Xt!==void 0&&Xt.setValue(L,Oe.setFromMatrixPosition(E.matrixWorld)),ce.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&At.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,ji=!0,na=!0)}if(B.isSkinnedMesh){At.setOptional(L,B,"bindMatrix"),At.setOptional(L,B,"bindMatrixInverse");let Xt=B.skeleton;Xt&&(ce.floatVertexTextures?(Xt.boneTexture===null&&Xt.computeBoneTexture(),At.setValue(L,"boneTexture",Xt.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(At.setOptional(L,B,"batchingTexture"),At.setValue(L,"batchingTexture",B._matricesTexture,w));let ia=G.morphAttributes;if((ia.position!==void 0||ia.normal!==void 0||ia.color!==void 0&&ce.isWebGL2===!0)&&P.update(B,G,Bn),(ji||Ze.receiveShadow!==B.receiveShadow)&&(Ze.receiveShadow=B.receiveShadow,At.setValue(L,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Hn.envMap.value=ke,Hn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ji&&(At.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ze.needsLights&&Gh(Hn,na),Me&&V.fog===!0&&xe.refreshFogUniforms(Hn,Me),xe.refreshMaterialUniforms(Hn,V,K,H,Te),Ni.upload(L,il(Ze),Hn,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ni.upload(L,il(Ze),Hn,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&At.setValue(L,"center",B.center),At.setValue(L,"modelViewMatrix",B.modelViewMatrix),At.setValue(L,"normalMatrix",B.normalMatrix),At.setValue(L,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Xt=V.uniformsGroups;for(let sa=0,Wh=Xt.length;sa<Wh;sa++)if(ce.isWebGL2){let al=Xt[sa];Ye.update(al,Bn),Ye.bind(al,Bn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bn}function Gh(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Vh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,O,G){ve.get(E.texture).__webglTexture=O,ve.get(E.depthTexture).__webglTexture=G;let V=ve.get(E);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,O){let G=ve.get(E);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,G=0){A=E,R=O,T=G;let V=!0,B=null,Me=!1,Le=!1;if(E){let ke=ve.get(E);ke.__useDefaultFramebuffer!==void 0?(Y.bindFramebuffer(L.FRAMEBUFFER,null),V=!1):ke.__webglFramebuffer===void 0?w.setupRenderTarget(E):ke.__hasExternalTextures&&w.rebindTextures(E,ve.get(E.texture).__webglTexture,ve.get(E.depthTexture).__webglTexture);let $e=E.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Le=!0);let Ge=ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?B=Ge[O][G]:B=Ge[O],Me=!0):ce.isWebGL2&&E.samples>0&&w.useMultisampledRTT(E)===!1?B=ve.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?B=Ge[G]:B=Ge,M.copy(E.viewport),U.copy(E.scissor),k=E.scissorTest}else M.copy(se).multiplyScalar(K).floor(),U.copy(ae).multiplyScalar(K).floor(),k=ye;if(Y.bindFramebuffer(L.FRAMEBUFFER,B)&&ce.drawBuffers&&V&&Y.drawBuffers(E,B),Y.viewport(M),Y.scissor(U),Y.setScissorTest(k),Me){let ke=ve.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,ke.__webglTexture,G)}else if(Le){let ke=ve.get(E.texture),$e=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ke.__webglTexture,G||0,$e)}z=-1},this.readRenderTargetPixels=function(E,O,G,V,B,Me,Le){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){Y.bindFramebuffer(L.FRAMEBUFFER,Ne);try{let ke=E.texture,$e=ke.format,Ge=ke.type;if($e!==nn&&he.convert($e)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ve=Ge===us&&(q.has("EXT_color_buffer_half_float")||ce.isWebGL2&&q.has("EXT_color_buffer_float"));if(Ge!==Un&&he.convert(Ge)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ge===In&&(ce.isWebGL2||q.has("OES_texture_float")||q.has("WEBGL_color_buffer_float")))&&!Ve){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-V&&G>=0&&G<=E.height-B&&L.readPixels(O,G,V,B,he.convert($e),he.convert(Ge),Me)}finally{let ke=A!==null?ve.get(A).__webglFramebuffer:null;Y.bindFramebuffer(L.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(E,O,G=0){let V=Math.pow(2,-G),B=Math.floor(O.image.width*V),Me=Math.floor(O.image.height*V);w.setTexture2D(O,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,E.x,E.y,B,Me),Y.unbindTexture()},this.copyTextureToTexture=function(E,O,G,V=0){let B=O.image.width,Me=O.image.height,Le=he.convert(G.format),Ne=he.convert(G.type);w.setTexture2D(G,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment),O.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,V,E.x,E.y,B,Me,Le,Ne,O.image.data):O.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,V,E.x,E.y,O.mipmaps[0].width,O.mipmaps[0].height,Le,O.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,V,E.x,E.y,Le,Ne,O.image),V===0&&G.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Y.unbindTexture()},this.copyTextureToTexture3D=function(E,O,G,V,B=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Me=E.max.x-E.min.x+1,Le=E.max.y-E.min.y+1,Ne=E.max.z-E.min.z+1,ke=he.convert(V.format),$e=he.convert(V.type),Ge;if(V.isData3DTexture)w.setTexture3D(V,0),Ge=L.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)w.setTexture2DArray(V,0),Ge=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let Ve=L.getParameter(L.UNPACK_ROW_LENGTH),ft=L.getParameter(L.UNPACK_IMAGE_HEIGHT),kt=L.getParameter(L.UNPACK_SKIP_PIXELS),bt=L.getParameter(L.UNPACK_SKIP_ROWS),fn=L.getParameter(L.UNPACK_SKIP_IMAGES),ot=G.isCompressedTexture?G.mipmaps[B]:G.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,ot.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ot.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,E.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,E.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,E.min.z),G.isDataTexture||G.isData3DTexture?L.texSubImage3D(Ge,B,O.x,O.y,O.z,Me,Le,Ne,ke,$e,ot.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Ge,B,O.x,O.y,O.z,Me,Le,Ne,ke,ot.data)):L.texSubImage3D(Ge,B,O.x,O.y,O.z,Me,Le,Ne,ke,$e,ot),L.pixelStorei(L.UNPACK_ROW_LENGTH,Ve),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft),L.pixelStorei(L.UNPACK_SKIP_PIXELS,kt),L.pixelStorei(L.UNPACK_SKIP_ROWS,bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,fn),B===0&&V.generateMipmaps&&L.generateMipmap(Ge),Y.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),Y.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,Y.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===No?"display-p3":"srgb",t.unpackColorSpace=nt.workingColorSpace===$r?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===mt?jn:th}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===jn?mt:bn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},lo=class extends ms{};lo.prototype.isWebGL1Renderer=!0;var Ar=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Rr=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ri=new ct,Ic=new ct,nr=[],Dc=new Sn,Qg=new ct,is=new Ae,ss=new Fn,ei=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ri),Dc.copy(e.boundingBox).applyMatrix4(Ri),this.boundingBox.union(Dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ri),ss.copy(e.boundingSphere).applyMatrix4(Ri),this.boundingSphere.union(ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),e.ray.intersectsSphere(ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ri),Ic.multiplyMatrices(n,Ri),is.matrixWorld=Ic,is.raycast(e,nr);for(let a=0,o=nr.length;a<o;a++){let l=nr[a];l.instanceId=r,l.object=this,t.push(l)}nr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Vi=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zc=new C,Uc=new C,Nc=new ct,Na=new Qn,ir=new Fn,co=class extends gt{constructor(e=new ht,t=new Vi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)zc.fromBufferAttribute(t,s-1),Uc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=zc.distanceTo(Uc);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,e.ray.intersectsSphere(ir)===!1)return;Nc.copy(s).invert(),Na.copy(e.ray).applyMatrix4(Nc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new C,h=new C,u=new C,d=new C,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let f=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let y=f,S=_-1;y<S;y+=p){let R=g.getX(y),T=g.getX(y+1);if(c.fromBufferAttribute(m,R),h.fromBufferAttribute(m,T),Na.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let z=e.ray.origin.distanceTo(d);z<e.near||z>e.far||t.push({distance:z,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let y=f,S=_-1;y<S;y+=p){if(c.fromBufferAttribute(m,y),h.fromBufferAttribute(m,y+1),Na.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(d);T<e.near||T>e.far||t.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};var gs=class extends co{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var Cr=class extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],a=[],o=new C,l=new ct;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(St(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(St(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xs=class extends Zt{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new le,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends xs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ko(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var sr=new C,Oa=new ko,Fa=new ko,ka=new ko,uo=class extends Zt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(sr.subVectors(s[0],s[1]).add(s[0]),c=sr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Oa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),ka.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Oa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ka.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Oa.calc(l),Fa.calc(l),ka.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function e0(i,e){let t=1-i;return t*t*e}function t0(i,e){return 2*(1-i)*i*e}function n0(i,e){return i*i*e}function cs(i,e,t,n){return e0(i,e)+t0(i,t)+n0(i,n)}function i0(i,e){let t=1-i;return t*t*t*e}function s0(i,e){let t=1-i;return 3*t*t*i*e}function r0(i,e){return 3*(1-i)*i*i*e}function a0(i,e){return i*i*i*e}function hs(i,e,t,n,s){return i0(i,e)+s0(i,t)+r0(i,n)+a0(i,s)}var Pr=class extends Zt{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hs(e,s.x,r.x,a.x,o.x),hs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Zt{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hs(e,s.x,r.x,a.x,o.x),hs(e,s.y,r.y,a.y,o.y),hs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lr=class extends Zt{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Zt{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends Zt{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cs(e,s.x,r.x,a.x),cs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Zt{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cs(e,s.x,r.x,a.x),cs(e,s.y,r.y,a.y),cs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends Zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Oc(o,l.x,c.x,h.x,u.x),Oc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},go=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:uo,CubicBezierCurve:Pr,CubicBezierCurve3:fo,EllipseCurve:xs,LineCurve:Lr,LineCurve3:po,QuadraticBezierCurve:Ir,QuadraticBezierCurve3:mo,SplineCurve:Dr}),xo=class extends Zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new go[s.type]().fromJSON(s))}return this}},zr=class extends xo{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lr(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ir(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Pr(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Dr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new xs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Et=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(p,2));function _(){let S=new C,R=new C,T=0,A=(t-e)/n;for(let z=0;z<=r;z++){let b=[],M=z/r,U=M*(t-e)+e;for(let k=0;k<=s;k++){let $=k/s,I=$*l+o,N=Math.sin(I),H=Math.cos(I);R.x=U*N,R.y=-M*n+m,R.z=U*H,u.push(R.x,R.y,R.z),S.set(N,A,H).normalize(),d.push(S.x,S.y,S.z),p.push($,1-M),b.push(g++)}x.push(b)}for(let z=0;z<s;z++)for(let b=0;b<r;b++){let M=x[b][z],U=x[b+1][z],k=x[b+1][z+1],$=x[b][z+1];h.push(M,U,$),h.push(U,k,$),T+=6}c.addGroup(f,T,0),f+=T}function y(S){let R=g,T=new le,A=new C,z=0,b=S===!0?e:t,M=S===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let U=g;for(let k=0;k<=s;k++){let I=k/s*l+o,N=Math.cos(I),H=Math.sin(I);A.x=b*H,A.y=m*M,A.z=b*N,u.push(A.x,A.y,A.z),d.push(0,M,0),T.x=N*.5+.5,T.y=H*.5*M+.5,p.push(T.x,T.y),g++}for(let k=0;k<s;k++){let $=R+k,I=U+k;S===!0?h.push(I,I+1,$):h.push(I+1,I,$),z+=3}c.addGroup(f,z,S===!0?1:2),f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class i extends Et{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_s=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new C,S=new C,R=new C;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],S),p(t[T+2],R),l(y,S,R,_)}function l(_,y,S,R){let T=R+1,A=[];for(let z=0;z<=T;z++){A[z]=[];let b=_.clone().lerp(S,z/T),M=y.clone().lerp(S,z/T),U=T-z;for(let k=0;k<=U;k++)k===0&&z===T?A[z][k]=b:A[z][k]=b.clone().lerp(M,k/U)}for(let z=0;z<T;z++)for(let b=0;b<2*(T-z)-1;b++){let M=Math.floor(b/2);b%2===0?(d(A[z][M+1]),d(A[z+1][M]),d(A[z][M])):(d(A[z][M+1]),d(A[z+1][M+1]),d(A[z+1][M]))}}function c(_){let y=new C;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(_),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function h(){let _=new C;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let S=m(_)/2/Math.PI+.5,R=f(_)/Math.PI+.5;a.push(S,1-R)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],S=a[_+2],R=a[_+4],T=Math.max(y,S,R),A=Math.min(y,S,R);T>.9&&A<.1&&(y<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,y){let S=_*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function g(){let _=new C,y=new C,S=new C,R=new C,T=new le,A=new le,z=new le;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),S.set(r[b+6],r[b+7],r[b+8]),T.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),z.set(a[M+4],a[M+5]),R.copy(_).add(y).add(S).divideScalar(3);let U=m(R);x(T,M+0,_,U),x(A,M+2,y,U),x(z,M+4,S,U)}}function x(_,y,S,R){R<0&&_.x===1&&(a[y]=_.x-1),S.x===0&&S.z===0&&(a[y]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ur=class i extends _s{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Wi=class extends zr{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zr().fromJSON(s))}return this}},o0={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ph(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(n&&(r=d0(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return vs(r,a,t,o,l,p,0),a}};function ph(i,e,t,n,s){let r,a;if(s===S0(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Fc(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Fc(r,i[r],i[r+1],a);return a&&Yr(a,a.next)&&(Ms(a),a=a.next),a}function ti(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yr(t,t.next)||lt(t.prev,t,t.next)===0)){if(Ms(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&x0(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?c0(i,n,s,r):l0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ms(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=h0(ti(i),e,t),vs(i,e,t,n,s,r,2)):a===2&&u0(i,e,t,n,s,r):vs(ti(i),e,t,n,s,r,1);break}}}function l0(i){let e=i.prev,t=i,n=i.next;if(lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Di(s,o,r,l,a,c,g.x,g.y)&&lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function c0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(lt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=yo(p,g,e,t,n),_=yo(x,m,e,t,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=f&&S&&S.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Di(o,h,l,u,c,d,y.x,y.y)&&lt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Di(o,h,l,u,c,d,S.x,S.y)&&lt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Di(o,h,l,u,c,d,y.x,y.y)&&lt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=_;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Di(o,h,l,u,c,d,S.x,S.y)&&lt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function h0(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Yr(s,r)&&mh(s,n,n.next,r)&&bs(s,r)&&bs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ms(n),Ms(n.next),n=i=r),n=n.next}while(n!==i);return ti(n)}function u0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&v0(a,o)){let l=gh(a,o);a=ti(a,a.next),l=ti(l,l.next),vs(a,e,t,n,s,r,0),vs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function d0(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=ph(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(_0(c));for(s.sort(f0),r=0;r<s.length;r++)t=p0(s[r],t);return t}function f0(i,e){return i.x-e.x}function p0(i,e){let t=m0(i,e);if(!t)return e;let n=gh(t,i);return ti(n,n.next),ti(t,t.next)}function m0(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Di(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),bs(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&g0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function g0(i,e){return lt(i.prev,i,e.prev)<0&&lt(e.next,i,i.next)<0}function x0(i,e,t,n){let s=i;do s.z===0&&(s.z=yo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y0(s)}function y0(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function yo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Di(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function v0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!b0(i,e)&&(bs(i,e)&&bs(e,i)&&M0(i,e)&&(lt(i.prev,i,e.prev)||lt(i,e.prev,e))||Yr(i,e)&&lt(i.prev,i,i.next)>0&&lt(e.prev,e,e.next)>0)}function lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yr(i,e){return i.x===e.x&&i.y===e.y}function mh(i,e,t,n){let s=ar(lt(i,e,t)),r=ar(lt(i,e,n)),a=ar(lt(t,n,i)),o=ar(lt(t,n,e));return!!(s!==r&&a!==o||s===0&&rr(i,t,e)||r===0&&rr(i,n,e)||a===0&&rr(t,i,n)||o===0&&rr(t,e,n))}function rr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ar(i){return i>0?1:i<0?-1:0}function b0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&mh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function bs(i,e){return lt(i.prev,i,i.next)<0?lt(i,e,i.next)>=0&&lt(i,i.prev,e)>=0:lt(i,e,i.prev)<0||lt(i,i.next,e)<0}function M0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gh(i,e){let t=new _o(i.i,i.x,i.y),n=new _o(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fc(i,e,t,n){let s=new _o(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ms(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _o(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function S0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kc(e),Bc(n,e);let a=e.length;t.forEach(kc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Bc(n,t[l]);let o=o0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function kc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Nr=class i extends ht{constructor(e=new Wi([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:w0,y,S=!1,R,T,A,z;f&&(y=f.getSpacedPoints(h),S=!0,d=!1,R=f.computeFrenetFrames(h,!1),T=new C,A=new C,z=new C),d||(m=0,p=0,g=0,x=0);let b=o.extractPoints(c),M=b.shape,U=b.holes;if(!Nn.isClockWise(M)){M=M.reverse();for(let L=0,ue=U.length;L<ue;L++){let q=U[L];Nn.isClockWise(q)&&(U[L]=q.reverse())}}let $=Nn.triangulateShape(M,U),I=M;for(let L=0,ue=U.length;L<ue;L++){let q=U[L];M=M.concat(q)}function N(L,ue,q){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(ue,q)}let H=M.length,K=$.length;function j(L,ue,q){let ce,Y,Re,ve=L.x-ue.x,w=L.y-ue.y,v=q.x-L.x,F=q.y-L.y,oe=ve*ve+w*w,te=ve*F-w*v;if(Math.abs(te)>Number.EPSILON){let ee=Math.sqrt(oe),we=Math.sqrt(v*v+F*F),xe=ue.x-w/ee,be=ue.y+ve/ee,Ie=q.x-F/we,He=q.y+v/we,ne=((Ie-xe)*F-(He-be)*v)/(ve*F-w*v);ce=xe+ve*ne-L.x,Y=be+w*ne-L.y;let qe=ce*ce+Y*Y;if(qe<=2)return new le(ce,Y);Re=Math.sqrt(qe/2)}else{let ee=!1;ve>Number.EPSILON?v>Number.EPSILON&&(ee=!0):ve<-Number.EPSILON?v<-Number.EPSILON&&(ee=!0):Math.sign(w)===Math.sign(F)&&(ee=!0),ee?(ce=-w,Y=ve,Re=Math.sqrt(oe)):(ce=ve,Y=w,Re=Math.sqrt(oe/2))}return new le(ce/Re,Y/Re)}let X=[];for(let L=0,ue=I.length,q=ue-1,ce=L+1;L<ue;L++,q++,ce++)q===ue&&(q=0),ce===ue&&(ce=0),X[L]=j(I[L],I[q],I[ce]);let se=[],ae,ye=X.concat();for(let L=0,ue=U.length;L<ue;L++){let q=U[L];ae=[];for(let ce=0,Y=q.length,Re=Y-1,ve=ce+1;ce<Y;ce++,Re++,ve++)Re===Y&&(Re=0),ve===Y&&(ve=0),ae[ce]=j(q[ce],q[Re],q[ve]);se.push(ae),ye=ye.concat(ae)}for(let L=0;L<m;L++){let ue=L/m,q=p*Math.cos(ue*Math.PI/2),ce=g*Math.sin(ue*Math.PI/2)+x;for(let Y=0,Re=I.length;Y<Re;Y++){let ve=N(I[Y],X[Y],ce);Se(ve.x,ve.y,-q)}for(let Y=0,Re=U.length;Y<Re;Y++){let ve=U[Y];ae=se[Y];for(let w=0,v=ve.length;w<v;w++){let F=N(ve[w],ae[w],ce);Se(F.x,F.y,-q)}}}let W=g+x;for(let L=0;L<H;L++){let ue=d?N(M[L],ye[L],W):M[L];S?(A.copy(R.normals[0]).multiplyScalar(ue.x),T.copy(R.binormals[0]).multiplyScalar(ue.y),z.copy(y[0]).add(A).add(T),Se(z.x,z.y,z.z)):Se(ue.x,ue.y,0)}for(let L=1;L<=h;L++)for(let ue=0;ue<H;ue++){let q=d?N(M[ue],ye[ue],W):M[ue];S?(A.copy(R.normals[L]).multiplyScalar(q.x),T.copy(R.binormals[L]).multiplyScalar(q.y),z.copy(y[L]).add(A).add(T),Se(z.x,z.y,z.z)):Se(q.x,q.y,u/h*L)}for(let L=m-1;L>=0;L--){let ue=L/m,q=p*Math.cos(ue*Math.PI/2),ce=g*Math.sin(ue*Math.PI/2)+x;for(let Y=0,Re=I.length;Y<Re;Y++){let ve=N(I[Y],X[Y],ce);Se(ve.x,ve.y,u+q)}for(let Y=0,Re=U.length;Y<Re;Y++){let ve=U[Y];ae=se[Y];for(let w=0,v=ve.length;w<v;w++){let F=N(ve[w],ae[w],ce);S?Se(F.x,F.y+y[h-1].y,y[h-1].x+q):Se(F.x,F.y,u+q)}}}re(),_e();function re(){let L=s.length/3;if(d){let ue=0,q=H*ue;for(let ce=0;ce<K;ce++){let Y=$[ce];ze(Y[2]+q,Y[1]+q,Y[0]+q)}ue=h+m*2,q=H*ue;for(let ce=0;ce<K;ce++){let Y=$[ce];ze(Y[0]+q,Y[1]+q,Y[2]+q)}}else{for(let ue=0;ue<K;ue++){let q=$[ue];ze(q[2],q[1],q[0])}for(let ue=0;ue<K;ue++){let q=$[ue];ze(q[0]+H*h,q[1]+H*h,q[2]+H*h)}}n.addGroup(L,s.length/3-L,0)}function _e(){let L=s.length/3,ue=0;Te(I,ue),ue+=I.length;for(let q=0,ce=U.length;q<ce;q++){let Y=U[q];Te(Y,ue),ue+=Y.length}n.addGroup(L,s.length/3-L,1)}function Te(L,ue){let q=L.length;for(;--q>=0;){let ce=q,Y=q-1;Y<0&&(Y=L.length-1);for(let Re=0,ve=h+m*2;Re<ve;Re++){let w=H*Re,v=H*(Re+1),F=ue+ce+w,oe=ue+Y+w,te=ue+Y+v,ee=ue+ce+v;Oe(F,oe,te,ee)}}}function Se(L,ue,q){l.push(L),l.push(ue),l.push(q)}function ze(L,ue,q){Ee(L),Ee(ue),Ee(q);let ce=s.length/3,Y=_.generateTopUV(n,s,ce-3,ce-2,ce-1);Fe(Y[0]),Fe(Y[1]),Fe(Y[2])}function Oe(L,ue,q,ce){Ee(L),Ee(ue),Ee(ce),Ee(ue),Ee(q),Ee(ce);let Y=s.length/3,Re=_.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);Fe(Re[0]),Fe(Re[1]),Fe(Re[3]),Fe(Re[1]),Fe(Re[2]),Fe(Re[3])}function Ee(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function Fe(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return E0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new go[s.type]().fromJSON(s)),new i(n,e.options)}},w0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-g),new le(x,1-f)]:[new le(o,1-l),new le(h,1-u),new le(p,1-g),new le(m,1-f)]}};function E0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ss=class i extends _s{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Or=class i extends _s{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fr=class i extends ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new C,g=new le;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let f=0;f<n;f++){let _=f+m,y=_,S=_+n+1,R=_+n+2,T=_+1;o.push(y,S,T),o.push(S,R,T)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},kr=class i extends ht{constructor(e=new Wi([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;Nn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let _=g[m];Nn.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=Nn.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let _=g[m];p=p.concat(_)}for(let m=0,f=p.length;m<f;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,f=x.length;m<f;m++){let _=x[m],y=_[0]+u,S=_[1]+u,R=_[2]+u;n.push(y,S,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return T0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function T0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Xi=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let _=[],y=f/n,S=0;f===0&&a===0?S=.5/t:f===n&&l===Math.PI&&(S=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+S,1-y),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let y=h[f][_+1],S=h[f][_],R=h[f+1][_],T=h[f+1][_+1];(f!==0||a>0)&&p.push(y,S,T),(f!==n-1||l<Math.PI)&&p.push(S,R,T)}this.setIndex(p),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Br=class extends wn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var je=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function or(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function A0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vo=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:r=e,o=2*t-n;break;case Wl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vl:a=e,l=2*n-t;break;case Wl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,S=p*m-p*x;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+_*a[c+R]+y*a[l+R]+S*a[u+R];return r}},bo=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Mo=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&A0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=hr;var ni=class extends an{};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=cr;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends an{};So.prototype.ValueTypeName="color";var wo=class extends an{};wo.prototype.ValueTypeName="number";var Eo=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ws=class extends an{InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};ws.prototype.ValueTypeName="quaternion";ws.prototype.DefaultInterpolation=hr;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends an{};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=cr;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends an{};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},R0=new Ao,Ro=class{constructor(e){this.manager=e!==void 0?e:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Hr=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ba=new ct,Hc=new C,Gc=new C,Co=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hc),Gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gc),t.updateMatrixWorld(),Ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ba),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Po=class extends Co{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Po}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gr=class extends Es{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Vr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Vc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Vc(){return(typeof performance=="undefined"?Date:performance).now()}var Bo="\\[\\]\\.:\\/",C0=new RegExp("["+Bo+"]","g"),Ho="[^"+Bo+"]",P0="[^"+Bo.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",Ho),I0=/(WCOD+)?/.source.replace("WCOD",P0),D0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ho),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ho),U0=new RegExp("^"+L0+I0+D0+z0+"$"),N0=["material","materials","bones","map"],Lo=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(C0,"")}static parseTrackName(e){let t=U0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);N0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Lo;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T1=new Float32Array(1);var Wr=class{constructor(e,t,n=0,s=1/0){this.ray=new Qn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Io(e,this,n,t),n.sort(Wc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Io(e[s],this,n,t);return n.sort(Wc),n}};function Wc(i,e){return i.distance-e.distance}function Io(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Io(s[r],e,t,!0)}}var si=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(St(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var xh={type:"change"},Go={type:"start"},yh={type:"end"},Zr=new Qn,_h=new en,F0=Math.cos(70*sh.DEG2RAD),Jr=class extends hn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ri.ROTATE,MIDDLE:ri.DOLLY,RIGHT:ri.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(P){P.addEventListener("keydown",ee),this._domElementKeyEvents=P},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ee),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(xh),n.update(),r=s.NONE},this.update=(function(){let P=new C,ie=new sn().setFromUnitVectors(e.up,new C(0,1,0)),me=ie.clone().invert(),he=new C,Ce=new sn,Ye=new C,Qe=2*Math.PI;return function(pe=null){let D=n.object.position;P.copy(D).sub(n.target),P.applyQuaternion(ie),o.setFromVector3(P),n.autoRotate&&r===s.NONE&&U(b(pe)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let de=n.minAzimuthAngle,fe=n.maxAzimuthAngle;isFinite(de)&&isFinite(fe)&&(de<-Math.PI?de+=Qe:de>Math.PI&&(de-=Qe),fe<-Math.PI?fe+=Qe:fe>Math.PI&&(fe-=Qe),de<=fe?o.theta=Math.max(de,Math.min(fe,o.theta)):o.theta=o.theta>(de+fe)/2?Math.max(de,o.theta):Math.min(fe,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&T||n.object.isOrthographicCamera?o.radius=X(o.radius):o.radius=X(o.radius*c),P.setFromSpherical(o),P.applyQuaternion(me),D.copy(n.target).add(P),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let De=!1;if(n.zoomToCursor&&T){let Pe=null;if(n.object.isPerspectiveCamera){let et=P.length();Pe=X(et*c);let tt=et-Pe;n.object.position.addScaledVector(S,tt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let et=new C(R.x,R.y,0);et.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),De=!0;let tt=new C(R.x,R.y,0);tt.unproject(n.object),n.object.position.sub(tt).add(et),n.object.updateMatrixWorld(),Pe=P.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Pe!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Pe).add(n.object.position):(Zr.origin.copy(n.object.position),Zr.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Zr.direction))<F0?e.lookAt(n.target):(_h.setFromNormalAndCoplanarPoint(n.object.up,n.target),Zr.intersectPlane(_h,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),De=!0);return c=1,T=!1,De||he.distanceToSquared(n.object.position)>a||8*(1-Ce.dot(n.object.quaternion))>a||Ye.distanceToSquared(n.target)>0?(n.dispatchEvent(xh),he.copy(n.object.position),Ce.copy(n.object.quaternion),Ye.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",be),n.domElement.removeEventListener("pointerdown",ve),n.domElement.removeEventListener("pointercancel",v),n.domElement.removeEventListener("wheel",te),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",v),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",ee),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new si,l=new si,c=1,h=new C,u=new le,d=new le,p=new le,g=new le,x=new le,m=new le,f=new le,_=new le,y=new le,S=new C,R=new le,T=!1,A=[],z={};function b(P){return P!==null?2*Math.PI/60*n.autoRotateSpeed*P:2*Math.PI/60/60*n.autoRotateSpeed}function M(P){let ie=Math.abs(P)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*ie)}function U(P){l.theta-=P}function k(P){l.phi-=P}let $=(function(){let P=new C;return function(me,he){P.setFromMatrixColumn(he,0),P.multiplyScalar(-me),h.add(P)}})(),I=(function(){let P=new C;return function(me,he){n.screenSpacePanning===!0?P.setFromMatrixColumn(he,1):(P.setFromMatrixColumn(he,0),P.crossVectors(n.object.up,P)),P.multiplyScalar(me),h.add(P)}})(),N=(function(){let P=new C;return function(me,he){let Ce=n.domElement;if(n.object.isPerspectiveCamera){let Ye=n.object.position;P.copy(Ye).sub(n.target);let Qe=P.length();Qe*=Math.tan(n.object.fov/2*Math.PI/180),$(2*me*Qe/Ce.clientHeight,n.object.matrix),I(2*he*Qe/Ce.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?($(me*(n.object.right-n.object.left)/n.object.zoom/Ce.clientWidth,n.object.matrix),I(he*(n.object.top-n.object.bottom)/n.object.zoom/Ce.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function H(P){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function K(P){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function j(P,ie){if(!n.zoomToCursor)return;T=!0;let me=n.domElement.getBoundingClientRect(),he=P-me.left,Ce=ie-me.top,Ye=me.width,Qe=me.height;R.x=he/Ye*2-1,R.y=-(Ce/Qe)*2+1,S.set(R.x,R.y,1).unproject(n.object).sub(n.object.position).normalize()}function X(P){return Math.max(n.minDistance,Math.min(n.maxDistance,P))}function se(P){u.set(P.clientX,P.clientY)}function ae(P){j(P.clientX,P.clientX),f.set(P.clientX,P.clientY)}function ye(P){g.set(P.clientX,P.clientY)}function W(P){d.set(P.clientX,P.clientY),p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let ie=n.domElement;U(2*Math.PI*p.x/ie.clientHeight),k(2*Math.PI*p.y/ie.clientHeight),u.copy(d),n.update()}function re(P){_.set(P.clientX,P.clientY),y.subVectors(_,f),y.y>0?H(M(y.y)):y.y<0&&K(M(y.y)),f.copy(_),n.update()}function _e(P){x.set(P.clientX,P.clientY),m.subVectors(x,g).multiplyScalar(n.panSpeed),N(m.x,m.y),g.copy(x),n.update()}function Te(P){j(P.clientX,P.clientY),P.deltaY<0?K(M(P.deltaY)):P.deltaY>0&&H(M(P.deltaY)),n.update()}function Se(P){let ie=!1;switch(P.code){case n.keys.UP:P.ctrlKey||P.metaKey||P.shiftKey?k(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(0,n.keyPanSpeed),ie=!0;break;case n.keys.BOTTOM:P.ctrlKey||P.metaKey||P.shiftKey?k(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(0,-n.keyPanSpeed),ie=!0;break;case n.keys.LEFT:P.ctrlKey||P.metaKey||P.shiftKey?U(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(n.keyPanSpeed,0),ie=!0;break;case n.keys.RIGHT:P.ctrlKey||P.metaKey||P.shiftKey?U(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(-n.keyPanSpeed,0),ie=!0;break}ie&&(P.preventDefault(),n.update())}function ze(P){if(A.length===1)u.set(P.pageX,P.pageY);else{let ie=qe(P),me=.5*(P.pageX+ie.x),he=.5*(P.pageY+ie.y);u.set(me,he)}}function Oe(P){if(A.length===1)g.set(P.pageX,P.pageY);else{let ie=qe(P),me=.5*(P.pageX+ie.x),he=.5*(P.pageY+ie.y);g.set(me,he)}}function Ee(P){let ie=qe(P),me=P.pageX-ie.x,he=P.pageY-ie.y,Ce=Math.sqrt(me*me+he*he);f.set(0,Ce)}function Fe(P){n.enableZoom&&Ee(P),n.enablePan&&Oe(P)}function L(P){n.enableZoom&&Ee(P),n.enableRotate&&ze(P)}function ue(P){if(A.length==1)d.set(P.pageX,P.pageY);else{let me=qe(P),he=.5*(P.pageX+me.x),Ce=.5*(P.pageY+me.y);d.set(he,Ce)}p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let ie=n.domElement;U(2*Math.PI*p.x/ie.clientHeight),k(2*Math.PI*p.y/ie.clientHeight),u.copy(d)}function q(P){if(A.length===1)x.set(P.pageX,P.pageY);else{let ie=qe(P),me=.5*(P.pageX+ie.x),he=.5*(P.pageY+ie.y);x.set(me,he)}m.subVectors(x,g).multiplyScalar(n.panSpeed),N(m.x,m.y),g.copy(x)}function ce(P){let ie=qe(P),me=P.pageX-ie.x,he=P.pageY-ie.y,Ce=Math.sqrt(me*me+he*he);_.set(0,Ce),y.set(0,Math.pow(_.y/f.y,n.zoomSpeed)),H(y.y),f.copy(_);let Ye=(P.pageX+ie.x)*.5,Qe=(P.pageY+ie.y)*.5;j(Ye,Qe)}function Y(P){n.enableZoom&&ce(P),n.enablePan&&q(P)}function Re(P){n.enableZoom&&ce(P),n.enableRotate&&ue(P)}function ve(P){n.enabled!==!1&&(A.length===0&&(n.domElement.setPointerCapture(P.pointerId),n.domElement.addEventListener("pointermove",w),n.domElement.addEventListener("pointerup",v)),Ie(P),P.pointerType==="touch"?we(P):F(P))}function w(P){n.enabled!==!1&&(P.pointerType==="touch"?xe(P):oe(P))}function v(P){He(P),A.length===0&&(n.domElement.releasePointerCapture(P.pointerId),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",v)),n.dispatchEvent(yh),r=s.NONE}function F(P){let ie;switch(P.button){case 0:ie=n.mouseButtons.LEFT;break;case 1:ie=n.mouseButtons.MIDDLE;break;case 2:ie=n.mouseButtons.RIGHT;break;default:ie=-1}switch(ie){case ri.DOLLY:if(n.enableZoom===!1)return;ae(P),r=s.DOLLY;break;case ri.ROTATE:if(P.ctrlKey||P.metaKey||P.shiftKey){if(n.enablePan===!1)return;ye(P),r=s.PAN}else{if(n.enableRotate===!1)return;se(P),r=s.ROTATE}break;case ri.PAN:if(P.ctrlKey||P.metaKey||P.shiftKey){if(n.enableRotate===!1)return;se(P),r=s.ROTATE}else{if(n.enablePan===!1)return;ye(P),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Go)}function oe(P){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;W(P);break;case s.DOLLY:if(n.enableZoom===!1)return;re(P);break;case s.PAN:if(n.enablePan===!1)return;_e(P);break}}function te(P){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(P.preventDefault(),n.dispatchEvent(Go),Te(P),n.dispatchEvent(yh))}function ee(P){n.enabled===!1||n.enablePan===!1||Se(P)}function we(P){switch(ne(P),A.length){case 1:switch(n.touches.ONE){case ai.ROTATE:if(n.enableRotate===!1)return;ze(P),r=s.TOUCH_ROTATE;break;case ai.PAN:if(n.enablePan===!1)return;Oe(P),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ai.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Fe(P),r=s.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;L(P),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Go)}function xe(P){switch(ne(P),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;ue(P),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;q(P),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Y(P),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Re(P),n.update();break;default:r=s.NONE}}function be(P){n.enabled!==!1&&P.preventDefault()}function Ie(P){A.push(P.pointerId)}function He(P){delete z[P.pointerId];for(let ie=0;ie<A.length;ie++)if(A[ie]==P.pointerId){A.splice(ie,1);return}}function ne(P){let ie=z[P.pointerId];ie===void 0&&(ie=new le,z[P.pointerId]=ie),ie.set(P.pageX,P.pageY)}function qe(P){let ie=P.pointerId===A[0]?A[1]:A[0];return z[ie]}n.domElement.addEventListener("contextmenu",be),n.domElement.addEventListener("pointerdown",ve),n.domElement.addEventListener("pointercancel",v),n.domElement.addEventListener("wheel",te,{passive:!1}),this.update()}};var Yi=Math.PI/180,vh=1.4,Vo=.86,Wo=-.57,Xo=.94,bh=2700,Mh={academic:"#ede6d8",culture:"#eee6d8",sports:"#e5e8e0",living:"#efe4d1",service:"#e9e3d6",landmark:"#e9e4d6"},Wt=(i,e,t)=>Math.min(t,Math.max(e,i)),k0=i=>1-Math.pow(1-i,3);function B0(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Sh(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function wh(i){let e=new Wi;return i.forEach(([t,n],s)=>{s===0?e.moveTo(t,-n):e.lineTo(t,-n)}),e.closePath(),e}function $o(i,e=0){let t=new kr(wh(i));return t.rotateX(-Math.PI/2),e&&t.translate(0,e,0),t}function Zi(i,e,t,n,s,r){let a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function qo(i){return new Be(i)}var jr=class{constructor({container:e,labelLayer:t,data:n,labels:s=[],onSelect:r,onHover:a}){var o,l;this.container=e,this.labelLayer=t,this.data=n,this.onSelect=r||(()=>{}),this.onHover=a||(()=>{}),this.labelConfig=s,this.labelEls=[],this.labelLayerKey=new Map,this.objectIndex=new Map,this.pickables=[],this.highlightMaterials=new Map,this.highlightState=new Map,this.layerVisibility={buildings:!0,water:!0,sports:!0,roads:!0,greens:!0},this.selectedId=null,this.hoveredId=null,this.active=!1,this.ready=!1,this.raf=0,this.viewTween=null,this.clock=new Vr,this.reducedMotion=(l=(o=window.matchMedia)==null?void 0:o.call(window,"(prefers-reduced-motion: reduce)").matches)!=null?l:!1,this._tmpColor=new Be,this._tmpVector=new C,this._raycaster=new Wr,this._pointerNdc=new le,this._hoverRaf=0,this._pointer=null,this._pointerDown=null,this._waterUniforms=[],this._tick=this._tick.bind(this),this._initRenderer(),this._initScene(),this._buildWorld(),this._initCamera(),this._initControls(),this._initLabels(),this._bindEvents(),this._completeFirstFrame=!0,this._refreshSelectionVisuals(),this._renderOnce(),this.renderer.shadowMap.autoUpdate=!1,this.ready=!0}_initRenderer(){this.renderer=new ms({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=mt,this.renderer.toneMapping=zo,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Do,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.domElement.setAttribute("aria-hidden","true"),this.renderer.domElement.className="campus-webgl",this.container.appendChild(this.renderer.domElement),this.maxAnisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy())}_initScene(){this.scene=new Ar,this.layers={};for(let s of["buildings","water","sports","roads","greens"]){let r=new Ot;r.name=`layer-${s}`,this.scene.add(r),this.layers[s]=r}let e=new Hr(16774627,7044197,2.05);this.scene.add(e);let t=new Gr(16777215,.34);this.scene.add(t),this.sun=new Ts(16773333,3.1),this.sun.position.set(-640,1250,780),this.sun.target.position.set(0,0,30),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-850,this.sun.shadow.camera.right=850,this.sun.shadow.camera.top=850,this.sun.shadow.camera.bottom=-850,this.sun.shadow.camera.near=200,this.sun.shadow.camera.far=3100,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=1.2,this.scene.add(this.sun),this.scene.add(this.sun.target);let n=new Ts(13625087,.9);n.position.set(650,520,-650),this.scene.add(n),this.facadeTextures=new Map,this.shared={roofEquipMat:new je({color:12894126,roughness:.9}),roofEquipDarkMat:new je({color:10266788,roughness:.86}),plinthMat:new je({color:13813941,roughness:.94}),trunkMat:new je({color:8020040,roughness:1,flatShading:!0}),leafMat:new je({color:16777215,roughness:.95,flatShading:!0}),stoneMat:new je({color:12039590,roughness:.95,flatShading:!0})}}_initCamera(){let e=Math.max(320,this.container.clientWidth||900),t=Math.max(320,this.container.clientHeight||700);this.width=e,this.height=t,this.aspect=e/t,this.renderer.setSize(e,t,!1),this.camera=new Gi(-1,1,1,-1,1,7e3),this.homeTarget=new C(0,10,38),this.camera.position.setFromSphericalCoords(bh,Xo,Wo).add(this.homeTarget),this.camera.lookAt(this.homeTarget),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert(),this._measureProjectedBounds(),this._refreshFrustum()}_measureProjectedBounds(){let e=1/0,t=-1/0,n=1/0,s=-1/0,r=this.data.boundary.map(([a,o])=>[a,o]);for(let[a,o]of r)for(let l of[0,34])this._tmpVector.set(a,l,o).applyMatrix4(this.camera.matrixWorldInverse),e=Math.min(e,this._tmpVector.x),t=Math.max(t,this._tmpVector.x),n=Math.min(n,this._tmpVector.y),s=Math.max(s,this._tmpVector.y);this.spanX=t-e,this.spanY=s-n}_refreshFrustum(){let e=Math.max(.35,this.width/this.height);this.aspect=e,this.fitH=Math.max(this.spanY/.74,this.spanX/e/.86),this.camera.left=-this.fitH*e/2,this.camera.right=this.fitH*e/2,this.camera.top=this.fitH/2,this.camera.bottom=-this.fitH/2,this.camera.updateProjectionMatrix()}_initControls(){this.controls=new Jr(this.camera,this.renderer.domElement),this.controls.target.copy(this.homeTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.rotateSpeed=.55,this.controls.zoomSpeed=.9,this.controls.panSpeed=.82,this.controls.screenSpacePanning=!1,this.controls.minZoom=.72,this.controls.maxZoom=8,this.controls.minPolarAngle=.34,this.controls.maxPolarAngle=1.26,this.controls.enablePan=!0,this.controls.update(),this.controls.addEventListener("start",()=>{this.viewTween=null,this.renderer.domElement.classList.add("is-interacting")}),this.controls.addEventListener("end",()=>{this.renderer.domElement.classList.remove("is-interacting"),this._syncLabelPositions(!0)}),this.controls.addEventListener("change",()=>{this._syncLabelPositions()})}_initLabels(){this.labelLayer.innerHTML="",this.labelEls=[],this.labelLayerKey.clear(),this.labelConfig.forEach((e,t)=>{var r,a,o;let n=document.createElement("button");n.type="button",n.className="map-label",n.dataset.id=e.id,n.dataset.priority=String((r=e.priority)!=null?r:t),n.innerHTML=`<span class="map-label__dot" aria-hidden="true"></span><span class="map-label__text">${e.text}</span>`,e.warn&&n.classList.add("map-label--guess"),n.setAttribute("aria-label",`查看${e.text.replace("（位置示意）","")}`),n.addEventListener("pointerdown",l=>l.stopPropagation()),n.addEventListener("click",l=>{l.stopPropagation(),this.onSelect(e.id,"label")}),this.labelLayer.appendChild(n);let s={...e,el:n,x:e.x,y:e.y,z:e.z,priority:(a=e.priority)!=null?a:t,minZoom:(o=e.minZoom)!=null?o:0,w:0,h:0,visible:!1};this.labelEls.push(s),this.labelLayerKey.has(e.id)||this.labelLayerKey.set(e.id,s.layer||null)}),requestAnimationFrame(()=>{for(let e of this.labelEls){let t=e.el.getBoundingClientRect();e.w=t.width||e.text.length*14+24,e.h=t.height||28}this._syncLabelPositions(!0)})}setLabels(e){this.labelConfig=e,this._initLabels(),this.ready&&this._syncLabelPositions(!0)}setLabelLayerResolver(e){this.labelLayerKey.clear(),this.labelConfig.forEach(t=>{let n=e(t);this.labelLayerKey.set(t.id,n),t.layer===void 0&&(t.layer=n)})}_buildWorld(){this._buildBase(),this._buildGreens(),this._buildWater(),this._buildRoads(),this._buildSports(),this._buildBuildings(),this._buildLandmarks(),this._buildTrees()}_buildBase(){let t=wh(this.data.boundary),n=new Nr(t,{depth:48,bevelEnabled:!0,bevelThickness:1.5,bevelSize:2.4,bevelSegments:2,curveSegments:2,steps:1});n.rotateX(-Math.PI/2),n.computeBoundingBox(),n.translate(0,-n.boundingBox.max.y,0);let s=new je({color:13293495,roughness:.97,metalness:0}),r=new je({color:7168075,roughness:.95,metalness:0}),a=new Ae(n,[s,r]);a.receiveShadow=!0,a.castShadow=!0,this.scene.add(a),this.baseSlab=a;let o=this.data.boundary.map(([u,d])=>new C(u,.45,d)),l=new gs(new ht().setFromPoints(o),new Vi({color:15259298,transparent:!0,opacity:.52}));this.scene.add(l);let c=new Ae(new kn(6e3,6e3),new Br({color:2177069,opacity:.19}));c.rotation.x=-Math.PI/2,c.position.y=-49,c.receiveShadow=!0,this.scene.add(c);let h=[{x:-75,z:324.5,rx:86,rz:74,y:.12,h:3.4,c:10400650},{x:-75,z:324.5,rx:61,rz:53,y:3.1,h:3.4,c:11123857}];for(let u of h){let d=new Et(1,1.08,u.h,48),p=new Ae(d,new je({color:u.c,roughness:1}));p.scale.set(u.rx,1,u.rz),p.position.set(u.x,u.y+u.h/2,u.z),p.receiveShadow=!0,p.castShadow=!0,this.layers.greens.add(p)}}_buildGreens(){let e=[10269830,10336395,9350013,10861198,9678723],t=[],n=[];if(this.data.greens.forEach((s,r)=>{if(s.pts.length<3)return;let a=$o(s.pts,.11).toNonIndexed(),o=a.attributes.position.array,l=new Be(e[r%e.length]);t.push(...o);for(let c=0;c<o.length/3;c++)n.push(l.r,l.g,l.b);a.dispose()}),t.length){let s=new ht;s.setAttribute("position",new Ke(t,3)),s.setAttribute("color",new Ke(n,3)),s.computeVertexNormals();let r=new Ae(s,new je({vertexColors:!0,roughness:1,side:at,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));r.receiveShadow=!0,this.layers.greens.add(r)}this.data.beds.forEach((s,r)=>{let a=Math.max(5,Math.min(s.len,s.wid)*.5),o=new Et(a,a,Math.max(.5,s.h),20),l=new Ae(o,new je({color:r%2?8297577:10925950,roughness:1}));l.scale.x=Math.max(1,s.len/Math.max(1,s.wid)),l.position.set(s.x,.16+s.h/2,s.z),l.receiveShadow=!0,this.layers.greens.add(l)})}_waterMaterial(){return new rn({uniforms:{uTime:{value:0},uDeep:{value:new Be(2980725)},uLight:{value:new Be(9423548)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uDeep;
        uniform vec3 uLight;
        varying vec2 vUv;
        void main() {
          float a = sin(vUv.x * 21.0 + vUv.y * 13.0 + uTime * 0.55);
          float b = sin(vUv.x * 39.0 - vUv.y * 24.0 - uTime * 0.34);
          float flow = a * 0.55 + b * 0.45;
          vec3 col = mix(uDeep, uLight, smoothstep(-0.7, 0.85, flow) * 0.55 + 0.16);
          float glint = pow(
            max(0.0, sin(vUv.x * 175.0 + uTime * 0.4) * sin(vUv.y * 128.0 - uTime * 0.3)),
            24.0
          );
          col += vec3(0.83, 0.86, 0.65) * glint * 0.42;
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }
      `,side:at,toneMapped:!1})}_buildWater(){let e=new Vi({color:15134681,transparent:!0,opacity:.66});this.data.lakes.forEach(t=>{let n=t.pts.reduce((g,x)=>(g[0]+=x[0]/t.pts.length,g[1]+=x[1]/t.pts.length,g),[0,0]),s=t.pts.map(([g,x])=>[n[0]+(g-n[0])*1.045,n[1]+(x-n[1])*1.045]),r=new Ae($o(s,.14),new je({color:14145469,roughness:1}));r.receiveShadow=!0,this.layers.water.add(r);let a=$o(t.pts,0);a.computeBoundingBox();let o=a.boundingBox,l=a.attributes.position,c=a.attributes.uv;for(let g=0;g<l.count;g++){let x=l.getX(g),m=l.getZ(g);c.setXY(g,(x-o.min.x)/Math.max(.01,o.max.x-o.min.x),(m-o.min.z)/Math.max(.01,o.max.z-o.min.z))}c.needsUpdate=!0;let h=this._waterMaterial();this._waterUniforms.push(h.uniforms.uTime);let u=new Ae(a,h);u.position.y=.24,u.receiveShadow=!1,this.layers.water.add(u),t.named&&(u.userData.selectId=t.id,this.pickables.push(u));let d=t.pts.map(([g,x])=>new C(g,.34,x)),p=new gs(new ht().setFromPoints(d),e);if(this.layers.water.add(p),t.named){let g=t.pts.map(_=>_[0]),x=t.pts.map(_=>_[1]),m=Math.max(...g)-Math.min(...g),f=Math.max(...x)-Math.min(...x);this._register(t.id,"water",{anchor:new C(n[0],12,n[1]),focusCenter:new C(n[0],8,n[1]),focusSize:Math.max(m,f)*1.2,type:"facility"})}})}_ribbonGeometry(e,t,n){let s=e;if(s.length<2)return null;let r=[],a=[],o=[],l=[];for(let h=0;h<s.length;h++){let u=s[Math.max(0,h-1)],d=s[Math.min(s.length-1,h+1)],p=d[0]-u[0],g=d[1]-u[1],x=Math.hypot(p,g)||1;p/=x,g/=x,l.push([-g,p])}for(let h=0;h<s.length;h++){let[u,d]=s[h],[p,g]=l[h],x=t/2;r.push(u+p*x,n,d+g*x),r.push(u-p*x,n,d-g*x);let m=h/Math.max(1,s.length-1);if(a.push(m,0,m,1),h<s.length-1){let f=h*2,_=f+1,y=f+2,S=f+3;o.push(f,_,y,_,S,y)}}let c=new ht;return c.setAttribute("position",new Ke(r,3)),c.setAttribute("uv",new Ke(a,2)),c.setIndex(o),c.computeVertexNormals(),c}_buildRoads(){let e={main:new je({color:6846062,roughness:.98,side:at}),path:new je({color:12893353,roughness:1,side:at}),lane:new je({color:13748148,roughness:1,side:at})},t={main:[],path:[],lane:[]},n=[];this.data.roads.forEach(r=>{let a=r.w||8,o=r.kind||(a>=8?"main":a>=6?"path":"lane"),l=o==="main"?.32:.28,c=this._ribbonGeometry(r.pts,a,l);if(c&&(t[o]?t[o].push(c.toNonIndexed()):t.path.push(c.toNonIndexed()),c.dispose(),o==="main"&&r.pts.length>=2)){let h=this._dashedRibbon(r.pts,.36,l+.045,9,13);h&&(n.push(h.toNonIndexed()),h.dispose())}});let s=r=>{let a=0;for(let h of r)a+=h.attributes.position.array.length;let o=new Float32Array(a),l=0;for(let h of r)o.set(h.attributes.position.array,l),l+=h.attributes.position.array.length,h.dispose();let c=new ht;return c.setAttribute("position",new Ut(o,3)),c.computeVertexNormals(),c};for(let r of["main","path","lane"]){if(!t[r].length)continue;let a=new Ae(s(t[r]),e[r]);a.receiveShadow=!0,this.layers.roads.add(a)}if(n.length){let r=new Ae(s(n),new un({color:15787468,transparent:!0,opacity:.55,side:at}));r.renderOrder=1,this.layers.roads.add(r)}}_dashedRibbon(e,t,n,s,r){let a=[],o=[],l=0;for(let h=0;h<e.length-1;h++){let u=e[h],d=e[h+1],p=d[0]-u[0],g=d[1]-u[1],x=Math.hypot(p,g)||1,m=p/x,f=g/x,_=-f,y=m,S=0;for(;S<x;){let R=Math.min(x,S+s),T=u[0]+m*S,A=u[1]+f*S,z=u[0]+m*R,b=u[1]+f*R,M=t/2;a.push(T+_*M,n,A+y*M,T-_*M,n,A-y*M,z+_*M,n,b+y*M,z-_*M,n,b-y*M),o.push(l,l+1,l+2,l+1,l+3,l+2),l+=4,S+=s+r}}if(!a.length)return null;let c=new ht;return c.setAttribute("position",new Ke(a,3)),c.setIndex(o),c.computeVertexNormals(),c}_drawStadium(e,t,n){e.clearRect(0,0,t,n);let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#89aa74"),s.addColorStop(1,"#749b6c"),e.fillStyle=s,e.fillRect(0,0,t,n);let r=t*.018,a=(n-r*2)/2;Zi(e,r,r,t-r*2,n-r*2,a),e.fillStyle="#b65a4d",e.fill(),e.lineWidth=3,e.strokeStyle="rgba(250,239,216,.8)",e.stroke();let o=6,l=Math.min(t*.031,n*.135);e.strokeStyle="rgba(250,239,216,.62)",e.lineWidth=Math.max(1,t*.0015);for(let f=1;f<o;f++){let _=r+l*(f/o);Zi(e,_,_,t-_*2,n-_*2,(n-_*2)/2),e.stroke()}let c=r+l,h=t-c*2,u=n-c*2;Zi(e,c,c,h,u,u/2);let d=e.createLinearGradient(0,c,0,n-c);d.addColorStop(0,"#7fa36e"),d.addColorStop(1,"#6d9565"),e.fillStyle=d,e.fill(),e.save(),Zi(e,c,c,h,u,u/2),e.clip();for(let f=0;f<15;f++)f%2===0&&(e.fillStyle="rgba(49,90,56,.09)",e.fillRect(c+h/15*f,c,h/15,u));let p=c+h*.11,g=h*.78,x=c+u*.16,m=u*.68;e.strokeStyle="rgba(249,246,224,.8)",e.lineWidth=Math.max(1.5,t*.0022),e.strokeRect(p,x,g,m),e.beginPath(),e.moveTo(p+g/2,x),e.lineTo(p+g/2,x+m),e.stroke(),e.beginPath(),e.arc(p+g/2,x+m/2,m*.17,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(p+g/2,x+m/2,3,0,Math.PI*2),e.fillStyle="rgba(249,246,224,.85)",e.fill(),e.strokeRect(p,x+m*.23,g*.16,m*.54),e.strokeRect(p+g*.84,x+m*.23,g*.16,m*.54),e.strokeRect(p,x+m*.37,g*.065,m*.26),e.strokeRect(p+g*.935,x+m*.37,g*.065,m*.26),e.restore(),e.strokeStyle="rgba(250,239,216,.3)",e.lineWidth=2,Zi(e,c,c,h,u,u/2),e.stroke()}_drawBasketball(e,t,n){e.clearRect(0,0,t,n);let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#427f87"),s.addColorStop(1,"#356f7a"),e.fillStyle=s,e.fillRect(0,0,t,n),Zi(e,8,8,t-16,n-16,12),e.strokeStyle="rgba(245,240,220,.9)",e.lineWidth=5,e.stroke(),e.strokeStyle="rgba(245,240,220,.88)",e.lineWidth=4,e.beginPath(),e.moveTo(t/2,8),e.lineTo(t/2,n-8),e.stroke(),e.beginPath(),e.arc(t/2,n/2,n*.18,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(184,91,72,.88)",e.fillRect(8,n*.3,t*.17,n*.4),e.fillRect(t-8-t*.17,n*.3,t*.17,n*.4),e.strokeRect(8,n*.3,t*.17,n*.4),e.strokeRect(t-8-t*.17,n*.3,t*.17,n*.4),e.beginPath(),e.arc(8+t*.17,n/2,n*.14,-Math.PI/2,Math.PI/2),e.stroke(),e.beginPath(),e.arc(t-8-t*.17,n/2,n*.14,Math.PI/2,Math.PI*1.5),e.stroke();for(let r of["left","right"]){let a=r==="left"?1:-1,o=r==="left"?t*.055:t*.945,l=o;e.beginPath(),r==="left"?e.arc(l,n/2,t*.24,-Math.PI/2.2,Math.PI/2.2):e.arc(l,n/2,t*.24,Math.PI-Math.PI/2.2,Math.PI+Math.PI/2.2),e.stroke(),e.beginPath(),e.arc(o+a*6,n/2,5,0,Math.PI*2),e.fillStyle="#f2d9a4",e.fill()}}_drawTennis(e,t,n){e.clearRect(0,0,t,n),e.fillStyle="#aa6250",e.fillRect(0,0,t,n),e.fillStyle="#4c8977",e.fillRect(t*.08,n*.16,t*.84,n*.68),e.strokeStyle="rgba(248,239,219,.94)",e.lineWidth=4,e.strokeRect(t*.095,n*.18,t*.81,n*.64),e.lineWidth=2.5,e.beginPath(),e.moveTo(t*.5,n*.18),e.lineTo(t*.5,n*.82),e.moveTo(t*.24,n*.18),e.lineTo(t*.24,n*.82),e.moveTo(t*.76,n*.18),e.lineTo(t*.76,n*.82),e.moveTo(t*.24,n*.5),e.lineTo(t*.76,n*.5),e.stroke(),e.lineWidth=5,e.beginPath(),e.moveTo(t*.5,n*.1),e.lineTo(t*.5,n*.9),e.strokeStyle="rgba(30,46,43,.7)",e.stroke()}_drawVolleyball(e,t,n){e.clearRect(0,0,t,n);let s=e.createLinearGradient(0,0,t,n);s.addColorStop(0,"#48958d"),s.addColorStop(1,"#3f7c81"),e.fillStyle=s,e.fillRect(0,0,t,n),e.strokeStyle="rgba(247,240,217,.92)",e.lineWidth=5,e.strokeRect(t*.08,n*.16,t*.84,n*.68),e.lineWidth=4,e.beginPath(),e.moveTo(t*.5,n*.08),e.lineTo(t*.5,n*.92),e.stroke(),e.setLineDash([10,10]),e.beginPath(),e.moveTo(t*.445,n*.05),e.lineTo(t*.445,n*.95),e.moveTo(t*.555,n*.05),e.lineTo(t*.555,n*.95),e.stroke(),e.setLineDash([]),e.lineWidth=3,e.beginPath(),e.moveTo(t*.08,n*.5),e.lineTo(t*.92,n*.5),e.stroke(),e.setLineDash([16,9]),e.strokeStyle="rgba(255,222,153,.95)",e.lineWidth=7,e.strokeRect(3,3,t-6,n-6),e.setLineDash([])}_canvasTexture(e){let t=new Cr(e);return t.colorSpace=mt,t.anisotropy=this.maxAnisotropy,t.minFilter=Kn,t.magFilter=Nt,t}_courtMesh(e,t,n){let s=document.createElement("canvas");e==="stadium"?(s.width=1200,s.height=700,this._drawStadium(s.getContext("2d"),s.width,s.height)):e==="basket"?(s.width=640,s.height=380,this._drawBasketball(s.getContext("2d"),s.width,s.height)):e==="tennis"?(s.width=640,s.height=360,this._drawTennis(s.getContext("2d"),s.width,s.height)):(s.width=640,s.height=360,this._drawVolleyball(s.getContext("2d"),s.width,s.height));let r=this._canvasTexture(s),a=new je({map:r,roughness:e==="stadium"?.95:.84,metalness:0,side:at}),o=new Ae(new kn(t,n),a);return o.geometry.rotateX(-Math.PI/2),o.receiveShadow=!0,o}_drawPlaza(e,t,n){e.clearRect(0,0,t,n);let s=e.createLinearGradient(0,0,t,n);s.addColorStop(0,"#d8ccb5"),s.addColorStop(1,"#cfc1a8"),e.fillStyle=s,e.fillRect(0,0,t,n),e.strokeStyle="rgba(114,98,77,.17)",e.lineWidth=1.2;for(let o=0;o<16;o++){let l=o/16*t;e.beginPath(),e.moveTo(l,0),e.lineTo(l,n),e.stroke()}for(let o=0;o<16;o++){let l=o/16*n;e.beginPath(),e.moveTo(0,l),e.lineTo(t,l),e.stroke()}e.strokeStyle="rgba(122,93,68,.5)";let r=t*.5,a=n*.5;for(let[o,l]of[[t*.31,5],[t*.27,2],[t*.21,2],[t*.145,6]])e.lineWidth=l,e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.stroke();e.save(),e.translate(r,a),e.fillStyle="rgba(150,111,80,.43)";for(let o=0;o<8;o++){let l=o*Math.PI/4;e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(l-.16)*t*.22,Math.sin(l-.16)*t*.22),e.lineTo(Math.cos(l)*t*.31,Math.sin(l)*t*.31),e.lineTo(Math.cos(l+.16)*t*.22,Math.sin(l+.16)*t*.22),e.closePath(),e.fill()}e.fillStyle="rgba(228,208,173,.92)",e.beginPath(),e.arc(0,0,t*.085,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(128,95,66,.65)",e.lineWidth=4,e.stroke(),e.restore(),e.strokeStyle="rgba(110,87,63,.5)",e.lineWidth=7,e.strokeRect(7,7,t-14,n-14)}_buildSports(){let e=this.data.tracks.filter(a=>a.kind==="stadium"),t=this.data.tracks.filter(a=>a.kind==="basket"),n=this.data.tracks.filter(a=>a.kind==="tennis"),s=this.data.tracks.find(a=>a.kind==="plaza");for(let a of e){let o=this._courtMesh("stadium",a.w,a.d);o.position.set(a.x,.35,a.z),o.rotation.y=-(a.rot||0)*Yi,o.userData.selectId=a.id,this.layers.sports.add(o),this.pickables.push(o),this._register(a.id,"sports",{anchor:new C(a.x,12,a.z),focusCenter:new C(a.x,6,a.z),focusSize:Math.max(a.w,a.d)*.95,type:"facility"})}let r=(a,o,l,c,h=!1)=>{if(!a.length)return;let u=this._courtMesh(o,a[0].w,a[0].d),d=new ei(u.geometry,u.material,a.length),p=new gt;a.forEach((g,x)=>{p.position.set(g.x,c,g.z),p.rotation.set(0,-(g.rot||0)*Yi,0),p.scale.set(g.w/a[0].w,1,g.d/a[0].d),p.updateMatrix(),d.setMatrixAt(x,p.matrix)}),d.instanceMatrix.needsUpdate=!0,d.receiveShadow=!0,d.userData.selectId=l,h&&(d.userData.schematic=!0),this.layers.sports.add(d),this.pickables.push(d)};if(r(t,"basket","basketball-courts",.37),t.length&&this._register("basketball-courts","sports",{anchor:new C(305,8,319),focusCenter:new C(309,5,335),focusSize:112,type:"facility"}),r(n,"tennis","tennis-courts",.37),n.length&&this._register("tennis-courts","sports",{anchor:new C(244,8,-176),focusCenter:new C(244,5,-176),focusSize:70,type:"facility"}),r(this.data.volleyball,"volley","volleyball-courts",.385,!0),this.data.volleyball.length&&this._register("volleyball-courts","sports",{anchor:new C(234,10,97.5),focusCenter:new C(235,5,110),focusSize:100,type:"facility"}),s){let a=document.createElement("canvas");a.width=1024,a.height=1024,this._drawPlaza(a.getContext("2d"),a.width,a.height);let o=this._canvasTexture(a),l=new Ae(new kn(s.w,s.d),new je({map:o,roughness:.95,side:at}));l.geometry.rotateX(-Math.PI/2),l.position.set(s.x,.31,s.z),l.rotation.y=-(s.rot||0)*Yi,l.receiveShadow=!0,l.userData.selectId="nie-ear-square",this.layers.sports.add(l),this.pickables.push(l),this._register("nie-ear-square","sports",{anchor:new C(s.x,10,s.z),focusCenter:new C(s.x,5,s.z),focusSize:105,type:"facility"})}}_facadeTexture(e){let t=`tile|${e}`;if(this.facadeTextures.has(t))return this.facadeTextures.get(t);let n=document.createElement("canvas");n.width=256,n.height=128;let s=n.getContext("2d"),r=Sh(B0(t)),a=new Be(e),o=s.createLinearGradient(0,0,0,128);o.addColorStop(0,`#${a.clone().offsetHSL(0,0,.025).getHexString()}`),o.addColorStop(1,`#${a.clone().offsetHSL(0,-.02,-.03).getHexString()}`),s.fillStyle=o,s.fillRect(0,0,256,128);let l=4,c=256/l;for(let u=0;u<l;u++){let d=u*c+c*.24,p=25,g=c*.52,x=63,m=r()<.08,f=s.createLinearGradient(d,p,d,p+x);m?(f.addColorStop(0,"#d8b475"),f.addColorStop(1,"#a67d4c")):(f.addColorStop(0,"#547174"),f.addColorStop(.55,"#344f55"),f.addColorStop(1,"#254044")),s.fillStyle=f,s.fillRect(d,p,g,x),s.strokeStyle="rgba(250,247,234,.55)",s.lineWidth=1.5,s.strokeRect(d,p,g,x),s.beginPath(),s.moveTo(d+g/2,p),s.lineTo(d+g/2,p+x),s.strokeStyle="rgba(250,247,234,.42)",s.lineWidth=1.1,s.stroke(),s.beginPath(),s.moveTo(d,p+x*.52),s.lineTo(d+g,p+x*.52),s.stroke()}s.fillStyle="rgba(72,68,56,.15)",s.fillRect(0,121,256,7),s.fillStyle="rgba(255,252,240,.32)",s.fillRect(0,119,256,2.5),s.fillStyle="rgba(100,91,74,.17)",s.fillRect(0,0,3,128),s.fillRect(253,0,3,128);let h=this._canvasTexture(n);return h.wrapS=ki,h.wrapT=ki,this.facadeTextures.set(t,h),h}_facadeMaterial(e){return new je({map:this._facadeTexture(e),roughness:.88,metalness:0})}_applyFacadeUVs(e,t,n,s){let r=e.attributes.uv,a=Math.max(1,Math.round(n/3.3)),o=Math.max(1,Math.round(t/3.3));for(let l=0;l<6;l++){if(l===2||l===3){for(let h=0;h<4;h++)r.setXY(l*4+h,0,0);continue}let c=l===0||l===1?a:o;for(let h=0;h<4;h++){let u=l*4+h;r.setXY(u,r.getX(u)*(c/4),r.getY(u)*s)}}r.needsUpdate=!0}_gableGeometry(e,t,n,s,r,a){let o=Math.max(e,t),l=Math.min(e,t),c=t>e,h=o+s*2,u=l+s*2,d=n,p=[],g=[],x=(z,b,M,U,k)=>{p.push(...z,...b,...M,...z,...M,...U);for(let $=0;$<6;$++)g.push(k.r,k.g,k.b)},m=(z,b,M,U)=>{p.push(...z,...b,...M);for(let k=0;k<3;k++)g.push(U.r,U.g,U.b)},f=[-h/2,0,u/2],_=[h/2,0,u/2],y=[h/2,0,-u/2],S=[-h/2,0,-u/2],R=[h/2,d,0],T=[-h/2,d,0];x(f,_,R,T,r),x(y,S,T,R,r),m(_,y,R,a),m(S,f,T,a);let A=new ht;return A.setAttribute("position",new Ke(p,3)),A.setAttribute("color",new Ke(g,3)),A.computeVertexNormals(),c&&A.rotateY(Math.PI/2),A}_hipGeometry(e,t,n,s=1.35){let r=Math.max(e,t),a=Math.min(e,t),o=t>e,l=r+s*2,c=a+s*2,h=Math.max(.5,r-a*.78),u=[],d=(R,T,A,z)=>{u.push(...R,...T,...A,...R,...A,...z)},p=(R,T,A)=>u.push(...R,...T,...A),g=[-l/2,0,c/2],x=[l/2,0,c/2],m=[l/2,0,-c/2],f=[-l/2,0,-c/2],_=[-h/2,n,0],y=[h/2,n,0];d(g,x,y,_),p(x,m,y),d(m,f,_,y),p(f,g,_);let S=new ht;return S.setAttribute("position",new Ke(u,3)),S.computeVertexNormals(),o&&S.rotateY(Math.PI/2),S}_buildBuilding(e){let t=new Ot;t.name=`building-${e.id}`,t.position.set(e.x,Vo,e.z),t.rotation.y=-(e.rot||0)*Yi;let n=Mh[e.category]||Mh.academic,s=qo(e.roof||"#6f8fa6"),r=[];if(e.id==="boya")return this._buildBoya(e,t,n,s);let a=Math.max(7.5,e.h*vh),o=Math.min(e.w,e.d),l=0;e.roofType==="gable"?l=Wt(o*.17,2.8,7.2):e.roofType==="diag"&&(l=Wt(o*.12,2.4,5.5));let c=1.15,h=Math.max(5,a-l*.22),u=c+h;if(e.shape==="round"){let f=Wt(Math.round(e.h/3.1),2,20),_=this._facadeTexture(n).clone();_.needsUpdate=!0,_.repeat.set(8,f);let y=new je({map:_,roughness:.88}),S=new Ae(new Et(1,1,h,28),y);S.scale.set(e.w/2,1,e.d/2),S.position.y=c+h/2,t.add(S),r.push(y);let R=new Ae(new Et(1,1,.9,28),new je({color:s,roughness:.78}));R.scale.set(e.w/2+1.2,1,e.d/2+1.2),R.position.y=u+.45,t.add(R),r.push(R.material);let T=new Ae(new Et(1,1,c,28),this.shared.plinthMat);return T.scale.set(e.w/2+1.5,1,e.d/2+1.5),T.position.y=c/2,t.add(T),this.layers.buildings.add(t),this._finishBuilding(t,e,r,u+l,c+h+.9),{group:t,topY:u+.9}}let d=Wt(Math.round(e.h/3.1),2,20),p=new xt(e.w,h,e.d);this._applyFacadeUVs(p,e.w,e.d,d);let g=this._facadeMaterial(n),x=new Ae(p,g);x.position.y=c+h/2,t.add(x),r.push(g),this._plinthInstances.push({x:e.x,z:e.z,w:e.w+1.3,d:e.d+1.3,h:c,rot:e.rot||0});let m=u;if(e.roofType==="gable"){let f=qo(e.category==="living"?"#e9dcc6":n),_=this._gableGeometry(e.w,e.d,l,1.1,s.clone(),f),y=new je({vertexColors:!0,roughness:.78,metalness:.03,side:at}),S=new Ae(_,y);S.position.y=u,t.add(S),r.push(y),m=u+l}else if(e.roofType==="diag"){let f=new je({color:s,roughness:.78,metalness:.03,side:at}),_=new Ae(this._hipGeometry(e.w,e.d,l,1.35),f);_.position.y=u,t.add(_),r.push(f),m=u+l}else{let f=new je({color:s,roughness:.86,metalness:.02}),_=new Ae(new xt(e.w+1.1,.72,e.d+1.1),f);_.position.y=u+.36,t.add(_),r.push(f),m=u+.72}return this.layers.buildings.add(t),this._finishBuilding(t,e,r,m,m),{group:t,topY:m}}_finishBuilding(e,t,n,s,r){e.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0,l.userData.selectId=t.id,this.pickables.push(l))});let a=Vo+r+8,o=new C(t.x,a,t.z);this._register(t.id,"buildings",{anchor:o,focusCenter:new C(t.x,Math.min(18,r*.34),t.z),focusSize:Math.max(18,Math.max(t.w,t.d)*.96),type:"building",footprint:{w:t.w,d:t.d,rot:t.rot||0,x:t.x,z:t.z}}),this.highlightMaterials.set(t.id,n)}_buildBoya(e,t,n,s){let r=Math.max(e.w,e.d),a=Math.min(e.w,e.d),o=1.15,l=e.h*vh+3.2,c=Wt(a*.17,2.8,4.2),h=l-c*.22,u=o+h,d=Math.min(15,r*.16),p=(r-d)/2,g=a-1.2,x=Wt(Math.round(e.h/3.1),2,12),m=n,f=this._facadeMaterial(m),_=this._gableGeometry(p,g,c,1.1,s.clone(),qo(m)),y=new je({vertexColors:!0,roughness:.78,metalness:.03,side:at}),S=[f,y],R=$=>{let I=new Ot;I.position.x=$*(d/2+p/2);let N=new xt(p,h,g);this._applyFacadeUVs(N,p,g,x);let H=new Ae(N,f);H.position.y=o+h/2,I.add(H);let K=new Ae(_,y);K.position.y=u,I.add(K),t.add(I),this._plinthInstances.push({x:e.x+$*(d/2+p/2),z:e.z,w:p+.9,d:g+1.2,h:o,rot:0})};R(-1),R(1);let T=h*.52,A=h-T,z=new xt(d+1.5,A,g);this._applyFacadeUVs(z,d+1.5,g,Math.max(2,Math.round(A/3.6)));let b=new Ae(z,f);b.position.y=o+T+A/2,t.add(b);let M=new je({color:s,roughness:.78,metalness:.03,side:at});S.push(M);let U=new Ae(new xt(d+2.6,.7,g+1.1),M);U.position.y=u+.35,t.add(U);for(let $=0;$<3;$++){let I=new Ae(new xt(d+7-$*1.6,.42,3.2),this.shared.plinthMat);I.position.set(0,.22+$*.38,g/2+2.6-$*.8),t.add(I)}for(let $ of[-1,1]){let I=new Ae(new xt(1.2,T,1.2),new je({color:15063748,roughness:.88}));I.position.set($*(d/2+.2),o+T/2,g/2+.2),t.add(I)}this.layers.buildings.add(t),this._finishBuilding(t,e,S,u+c,u+c);let k=this.objectIndex.get(e.id);return k&&(k.footprint={w:r,d:a,rot:0,x:e.x,z:e.z}),{group:t,topY:u+c}}_buildBuildings(){this._plinthInstances=[];for(let e of this.data.buildings)this._buildBuilding(e);this._buildPlinthInstances()}_buildPlinthInstances(){var n;if(!((n=this._plinthInstances)!=null&&n.length))return;let e=new ei(new xt(1,1,1),this.shared.plinthMat,this._plinthInstances.length),t=new gt;this._plinthInstances.forEach((s,r)=>{t.position.set(s.x,Vo+s.h/2,s.z),t.rotation.set(0,-(s.rot||0)*Yi,0),t.scale.set(s.w,s.h,s.d),t.updateMatrix(),e.setMatrixAt(r,t.matrix)}),e.instanceMatrix.needsUpdate=!0,e.castShadow=!0,e.receiveShadow=!0,this.layers.buildings.add(e)}_makeSignTexture(e){let t=document.createElement("canvas");t.width=512,t.height=160;let n=t.getContext("2d");return n.fillStyle="#243c33",n.fillRect(0,0,512,160),n.strokeStyle="#b9995d",n.lineWidth=6,n.strokeRect(8,8,496,144),n.fillStyle="#f0d597",n.textAlign="center",n.textBaseline="middle",n.font='700 78px "Songti SC", "STSong", "SimSun", serif',n.fillText(e,256,84),this._canvasTexture(t)}_buildGates(){let e=this._makeSignTexture("昆明学院");for(let t of this.data.gates){let n=t.id==="gate-west",s=t.id==="gate-south"?24:t.id==="gate-west"?22:20,r=new Ot;r.position.set(t.x,0,t.z),r.rotation.y=n?Math.PI/2:0;let a=new je({color:14141869,roughness:.91}),o=new je({color:10455664,roughness:.95});for(let u of[-1,1]){let d=new Ae(new xt(3.3,12,3.3),a);d.position.set(u*(s/2-1.7),6,0),r.add(d);let p=new Ae(new xt(4.2,1.3,4.2),o);p.position.set(u*(s/2-1.7),12.3,0),r.add(p)}let l=new Ae(new xt(s-3,1.7,2.1),a);l.position.y=11.5,r.add(l);let c=new Ae(new xt(s-1.2,.8,4.1),new je({color:6519676,roughness:.8}));c.position.y=12.9,r.add(c);let h=new Ae(new xt(13.8,3.9,.45),[o,o,o,o,new un({map:e}),o]);h.position.set(0,9.8,1.18),r.add(h),this.layers.buildings.add(r),this._finishGate(r,t.id,new C(t.x,17,t.z))}}_finishGate(e,t,n){e.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.userData.selectId=t,this.pickables.push(s))}),this._register(t,"buildings",{anchor:n,focusCenter:new C(n.x,8,n.z),focusSize:48,type:"facility"})}_buildStatue(){let e=new Ot;e.position.set(-6,.32,-.8);let t=new je({color:8936536,roughness:.72,metalness:.08}),n=new je({color:8476216,roughness:.45,metalness:.62}),s=new Ae(new Et(4.2,5.2,8.5,8),t);s.position.y=4.25,e.add(s);let r=new Ae(new Et(4.6,4.6,.8,8),new je({color:12953724,roughness:.5,metalness:.4}));r.position.y=8.7,e.add(r);let a=new Ot;a.position.y=9.2;let o=n;for(let x of[-1,1]){let m=new Ae(new Et(.8,1.05,5.3,10),o);m.position.set(x*1.15,2.65,0),m.rotation.z=x*-.025,a.add(m)}let l=new Ae(new ys(2.4,7.2,10),n);l.position.y=6.8,a.add(l);let c=new Ae(new Et(1.25,1.9,4.8,12),n);c.position.y=8,a.add(c);let h=new Ae(new Xi(1.35,16,12),n);h.position.y=11.6,a.add(h);let u=new Ae(new Et(.42,.62,6,8),n);u.position.set(-2.6,9.9,.6),u.rotation.z=-.95,a.add(u);let d=new Ae(new Et(.35,.56,5.4,8),n);d.position.set(2.6,8.6,.7),d.rotation.z=1.3,a.add(d);let p=new Ae(new Xi(1,10,8),new je({color:6897197,roughness:.4,metalness:.4}));p.scale.set(2.3,1.05,.55),p.position.set(.6,10.3,1.65),p.rotation.z=-.27,a.add(p);let g=new Ae(new Et(.18,.18,4.2,7),new je({color:6897197,roughness:.45,metalness:.35}));g.position.set(3.4,11.2,1.65),g.rotation.z=-.8,a.add(g),e.add(a),this.layers.buildings.add(e),e.traverse(x=>{x.isMesh&&(x.castShadow=!0,x.receiveShadow=!0,x.userData.selectId="statue",this.pickables.push(x))}),this._register("statue","buildings",{anchor:new C(-6,26,-.8),focusCenter:new C(-6,11,-.8),focusSize:30,type:"facility"})}_buildHill(){let n=new je({color:9544573,roughness:1,flatShading:!0}),s=new Ae(new Xi(52,24,12,0,Math.PI*2,0,Math.PI/2),n);s.scale.y=.56,s.position.set(-75,5.5,324.5),this.layers.greens.add(s),s.userData.selectId="hill",s.castShadow=!0,s.receiveShadow=!0,this.pickables.push(s);let r=[[-14,34,-5,12],[9,31,2,9],[-2,33,14,7]];for(let[o,l,c,h]of r){let u=new Ae(new Ur(h,0),this.shared.stoneMat);u.position.set(-75+o,l,324.5+c),u.rotation.set(l*.02,o*.09,.25),u.scale.y=.55,u.castShadow=!0,u.receiveShadow=!0,u.userData.selectId="hill",this.layers.greens.add(u),this.pickables.push(u)}let a=new Ae(new Et(22,24,2.1,10),this.shared.stoneMat);a.scale.z=.78,a.position.set(-77,30.4,324.5+2),a.castShadow=!0,a.receiveShadow=!0,a.userData.selectId="hill",this.layers.greens.add(a),this.pickables.push(a),this._register("hill","greens",{anchor:new C(-75,45,324.5),focusCenter:new C(-75,16,324.5),focusSize:105,type:"facility"})}_buildLandmarks(){this._buildGates(),this._buildStatue(),this._buildHill()}_buildTrees(){let e=this.data.trees,t=Sh(20261225),n=[],s=[],r=[],a=[],o=[[202,-8],[-374,-185]],l=(R,T,A,z,b)=>Math.hypot(R-A,T-z)<b,c=["#4f7f55","#5c8b5b","#6c9863","#7ba36a","#5b8d68","#80a070"],h=["#cd8fa5","#dfa7b8","#e5b2c1","#c9869e"],u=["#c9a24e","#d2ac5a","#bb9444"];for(let R=0;R<e.length;R++){let T=e[R],A=T.x,z=T.z,b=Wt(T.s||1,.65,1.65),M=l(A,z,o[0][0],o[0][1],155)||l(A,z,o[1][0],o[1][1],125),U=l(A,z,-54,5,105),k=l(A,z,-55,160,130),$,I=t();M&&I<.23?$=h[Math.floor(t()*h.length)]:(U||k)&&I<.16?$=u[Math.floor(t()*u.length)]:$=c[Math.floor(t()*c.length)];let N=T.t===1?"cone":T.t===2?"shrub":T.t===4?"tall":"round",H={x:A,z,s:b,color:$,kind:N};N==="cone"?r.push(H):N==="shrub"?a.push(H):N==="tall"?s.push(H):n.push(H)}let d=new Et(.33,.48,1,7);d.translate(0,.5,0);let p=new Ss(1,1),g=new ys(1,1,8);g.translate(0,.5,0);let x=new Ss(1,0),m=new gt,f=new Be,_=[...n,...s,...r,...a],y=new ei(d,this.shared.trunkMat,_.length);y.castShadow=!1,y.receiveShadow=!0;for(let R=0;R<_.length;R++){let T=_[R],A=T.kind==="shrub"?1.4*T.s:(T.kind==="cone"?4.6:5)*T.s;m.position.set(T.x,.28,T.z),m.rotation.set(0,t()*6.28,0),m.scale.set(T.s,A,T.s),m.updateMatrix(),y.setMatrixAt(R,m.matrix)}y.instanceMatrix.needsUpdate=!0,this.layers.greens.add(y);let S=(R,T,A)=>{if(!R.length)return;let z=new ei(T,this.shared.leafMat,R.length);z.castShadow=!0,z.receiveShadow=!0;for(let b=0;b<R.length;b++){let M=R[b],U,k,$;A==="cone"?(U=4.4*M.s,k=10.5*M.s,$=4.4*M.s,m.position.set(M.x,$,M.z),m.scale.set(U,k,U)):A==="shrub"?(U=3*M.s,k=3.5*M.s,m.position.set(M.x,1.35+U*.72,M.z),m.scale.set(U,k,U)):(U=(A==="tall"?3.5:4.6)*M.s,k=(A==="tall"?8.6:5.2)*M.s,$=(A==="tall"?6.2:6.8)*M.s,m.position.set(M.x,$,M.z),m.scale.set(U,k,U)),m.rotation.set(0,t()*6.28,t()*.16),m.updateMatrix(),z.setMatrixAt(b,m.matrix),f.set(M.color),z.setColorAt(b,f)}z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),this.layers.greens.add(z)};S(n,p,"round"),S(s,p,"tall"),S(r,g,"cone"),S(a,x,"shrub")}_register(e,t,n){this.objectIndex.set(e,{id:e,layer:t,...n})}_getHighlight(e,t){return t===2?.34:t===1?.16:0}_applyHighlight(e,t){let n=this.highlightMaterials.get(e);if(n)for(let s of n)!s||!s.emissive||(s.userData.baseEmissive===void 0&&(s.userData.baseEmissive=s.emissive.getHex()),t===0?(s.emissive.setHex(s.userData.baseEmissive),s.emissiveIntensity=1):(s.emissive.setHex(16761706),s.emissiveIntensity=t===2?.48:.25))}_refreshSelectionVisuals(){for(let[e]of this.highlightMaterials){let t=0;e===this.selectedId?t=2:e===this.hoveredId&&(t=1),this._applyHighlight(e,t)}this._updateSelectionPad()}_ensureSelectionPad(){if(this.selectionPad)return;let e=new kn(1,1);e.rotateX(-Math.PI/2);let t=new un({color:14985550,transparent:!0,opacity:.32,depthWrite:!1,side:at});this.selectionPad=new Ae(e,t),this.selectionPad.renderOrder=5,this.selectionPad.visible=!1,this.scene.add(this.selectionPad);let n=new un({color:16766598,transparent:!0,opacity:.8,depthWrite:!1,side:at});this.selectionRing=new Ae(new Fr(.83,1,56),n),this.selectionRing.rotation.x=-Math.PI/2,this.selectionRing.visible=!1,this.scene.add(this.selectionRing);let s=new Ot,r=new Ae(new Or(6.4,0),new un({color:16765562}));r.scale.y=1.35,s.add(r),this.selectionPin=s,this.selectionPin.visible=!1,this.scene.add(this.selectionPin)}_updateSelectionPad(){var s;if(this._ensureSelectionPad(),this.selectionPad.visible=!1,this.selectionRing.visible=!1,this.selectionPin.visible=!1,!this.selectedId)return;let e=this.objectIndex.get(this.selectedId);if(!e)return;let t=e.footprint;if(e.type==="building"&&t&&!((s=this.data.volleyball)!=null&&s.some(r=>this.selectedId==="volleyball-courts")))this.selectionPad.visible=!0,this.selectionPad.scale.set(t.w+9,1,t.d+9),this.selectionPad.rotation.y=-(t.rot||0)*Yi,this.selectionPad.position.set(t.x,.82,t.z);else{let r=e.focusCenter||e.anchor,a=Wt((e.focusSize||60)*.42,15,90);this.selectionRing.visible=!0,this.selectionRing.position.set(r.x,.57,r.z),this.selectionRing.scale.setScalar(a)}let n=e.anchor;this.selectionPin.visible=!0,this.selectionPin.position.set(n.x,n.y+8,n.z)}setSelected(e){if(this.selectedId===e){this._refreshSelectionVisuals();return}this.selectedId=e||null,this._refreshSelectionVisuals(),this._syncLabelPositions(!0)}_focusTween({target:e,zoom:t,theta:n,phi:s,duration:r=900}){let a=e instanceof C?e.clone():this.controls.target.clone(),o=this.camera.position.clone().sub(this.controls.target),l=new si().setFromVector3(o),c=Number.isFinite(n)?n:l.theta,h=Number.isFinite(s)?s:l.phi,u=new C().setFromSphericalCoords(bh,Wt(h,this.controls.minPolarAngle,this.controls.maxPolarAngle),c),d=Number.isFinite(t)&&t>0?Wt(t,this.controls.minZoom,this.controls.maxZoom):this.camera.zoom;this.viewTween={t0:performance.now(),duration:this.reducedMotion?1:r,fromPos:this.camera.position.clone(),toPos:a.clone().add(u),fromTarget:this.controls.target.clone(),toTarget:a,fromZoom:this.camera.zoom,toZoom:d}}focusObject(e){let t=this.objectIndex.get(e);if(!t)return;let n=t.focusCenter||t.anchor,s=new C(n.x,Math.max(5,n.y),n.z),r=this.height/this.fitH,a=Math.min(250,Math.max(140,this.width*.4)),o=Math.max(16,t.focusSize||40),l=Wt(a/(o*r),1.7,6.6);this._focusTween({target:s,zoom:l,duration:880})}setPreset(e){let t={panorama:{target:new C(0,10,38),zoom:1,theta:Wo,phi:Xo},academy:{target:new C(-303,10,36),zoom:1.8,theta:-.62,phi:.92},lake:{target:new C(70,8,62),zoom:2.2,theta:-.47,phi:.91},sports:{target:new C(350,8,260),zoom:2.08,theta:-.54,phi:.93}},n=t[e]||t.panorama;this._focusTween({...n,duration:1100})}resetView(){this._focusTween({target:this.homeTarget,zoom:1,theta:Wo,phi:Xo,duration:1100})}zoomBy(e){let t=Wt(this.camera.zoom*e,this.controls.minZoom,this.controls.maxZoom);this._focusTween({target:this.controls.target.clone(),zoom:t,duration:220})}getNorthAngle(){let e=this.controls.target,t=this._project(e.x,e.y,e.z),n=this._project(e.x,e.y,e.z-100);return Math.atan2(n.x-t.x,-(n.y-t.y))*180/Math.PI}setLayer(e,t){this.layers[e]&&(this.layers[e].visible=!!t,this.layerVisibility[e]=!!t,this.renderer.shadowMap.needsUpdate=!0,this._syncLabelPositions(!0),this._renderOnce())}setLabelsVisible(e){this.labelLayer.classList.toggle("is-hidden",!e)}_pickAt(e,t){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;this._pointerNdc.x=(e-n.left)/n.width*2-1,this._pointerNdc.y=-((t-n.top)/n.height)*2+1,this._raycaster.setFromCamera(this._pointerNdc,this.camera);let s=this._raycaster.intersectObjects(this.pickables,!1);for(let r of s){if(!r.object.visible)continue;let a=r.object.userData.selectId;if(!a)continue;let o=this.objectIndex.get(a);if(!(o&&!this.layerVisibility[o.layer]))return a}return null}_setHover(e){if(this.hoveredId===e)return;let t=this.hoveredId;this.hoveredId=e,t&&this._applyHighlight(t,t===this.selectedId?2:0),e&&this._applyHighlight(e,e===this.selectedId?2:1),this.renderer.domElement.style.cursor=e?"pointer":"grab",this.onHover(e)}_bindEvents(){let e=this.renderer.domElement;e.addEventListener("pointermove",t=>{t.pointerType!=="touch"&&(this._pointer={x:t.clientX,y:t.clientY},!this._pointerDown&&(this._hoverRaf||(this._hoverRaf=requestAnimationFrame(()=>{if(this._hoverRaf=0,!this._pointer)return;let n=this._pickAt(this._pointer.x,this._pointer.y);this._setHover(n)}))))}),e.addEventListener("pointerleave",()=>{this._pointer=null,this._setHover(null)}),e.addEventListener("pointerdown",t=>{t.button===0&&(this._pointerDown={x:t.clientX,y:t.clientY},this._setHover(null))}),e.addEventListener("pointerup",t=>{if(!this._pointerDown)return;let n=t.clientX-this._pointerDown.x,s=t.clientY-this._pointerDown.y,r=Math.hypot(n,s);if(this._pointerDown=null,r>6||t.button!==0)return;let a=this._pickAt(t.clientX,t.clientY);this.onSelect(a,"canvas")}),e.addEventListener("pointercancel",()=>{this._pointerDown=null}),e.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("resize",()=>this.resize()),typeof ResizeObserver!="undefined"&&(this._resizeObserver=new ResizeObserver(()=>this.resize()),this._resizeObserver.observe(this.container))}resize(){let e=Math.max(280,this.container.clientWidth||900),t=Math.max(320,this.container.clientHeight||700);e===this.width&&t===this.height||(this.width=e,this.height=t,this.renderer.setSize(e,t,!1),this._refreshFrustum(),this._renderOnce())}_project(e,t,n){return this._tmpVector.set(e,t,n).project(this.camera),{x:(this._tmpVector.x*.5+.5)*this.width,y:(-this._tmpVector.y*.5+.5)*this.height,z:this._tmpVector.z}}_syncLabelPositions(e=!1){if(!this.labelEls.length)return;let t=this.camera.zoom,n=this.selectedId,s=[...this.labelEls].sort((a,o)=>{var l,c;return+(o.id===n)-+(a.id===n)||((l=a.priority)!=null?l:99)-((c=o.priority)!=null?c:99)}),r=[];for(let a of this.labelEls)a._visibleNow=!1;for(let a of s){let o=a.el,l=a.layer||this.labelLayerKey.get(a.id),c=l?this.layerVisibility[l]!==!1:!0,h=t+.02>=a.minZoom||a.id===n;if(!c||!h)continue;let u=this._project(a.x,a.y,a.z);if(u.z<-1||u.z>1||u.x<-40||u.y<-20||u.x>this.width+40||u.y>this.height+20)continue;let d=a.w||Math.max(76,a.text.length*14+30),p=a.h||27;if(u.x-d/2<4||u.x+d/2>this.width-4||u.y-p<4||u.y>this.height-6)continue;let g={x:u.x-d/2,y:u.y-p/2,w:d,h:p},x=a.id===n,m=!1;if(!x&&!a.always){for(let f of r)if(g.x<f.x+f.w+4&&g.x+d+4>f.x&&g.y<f.y+f.h+2&&g.y+p+2>f.y){m=!0;break}}m||(r.push(g),a._visibleNow=!0,a._screenX=u.x,a._screenY=u.y,a.el.classList.add("is-visible"),a.el.classList.toggle("is-selected",a.id===n),a.el.style.transform=`translate3d(${u.x.toFixed(1)}px, ${u.y.toFixed(1)}px, 0) translate(-50%, -100%)`)}for(let a of this.labelEls)a._visibleNow||a.el.classList.remove("is-visible","is-selected")}_renderOnce(){this.camera&&this.renderer.render(this.scene,this.camera)}setActive(e){this.active=!!e,this.active?this.raf||(this.clock.getDelta(),this.raf=requestAnimationFrame(this._tick)):this.raf&&(cancelAnimationFrame(this.raf),this.raf=0)}_tick(e){if(!this.active){this.raf=0;return}this.raf=requestAnimationFrame(this._tick);let t=Math.min(.05,this.clock.getDelta());if(this.viewTween){let s=this.viewTween,r=Wt((e-s.t0)/s.duration,0,1),a=k0(r);this.camera.position.lerpVectors(s.fromPos,s.toPos,a),this.controls.target.lerpVectors(s.fromTarget,s.toTarget,a),this.camera.zoom=s.fromZoom+(s.toZoom-s.fromZoom)*a,this.camera.updateProjectionMatrix(),r>=1&&(this.viewTween=null)}let n=e*.001;if(!this.reducedMotion)for(let s of this._waterUniforms)s.value=n;if(this.selectionPin.visible){this.selectionPin.rotation.y=n*.9;let s=this.objectIndex.get(this.selectedId);s&&(this.selectionPin.position.y=s.anchor.y+8+Math.sin(n*2.1)*1.8)}this.controls.update(),this.renderer.render(this.scene,this.camera),this._syncLabelPositions()}dispose(){var e,t,n,s;this.setActive(!1),this._hoverRaf&&cancelAnimationFrame(this._hoverRaf),this._resizeObserver&&this._resizeObserver.disconnect(),(e=this.controls)==null||e.dispose(),(t=this.renderer)==null||t.dispose(),(s=(n=this.renderer)==null?void 0:n.domElement)==null||s.remove()}};var Eh={meta:{title:"昆明学院洋浦校区 · 示意校园数据",source:"https://bkzs.kmu.edu.cn/map/ (v1.0.25, 2026-12-16)",generated:"2026-12-25",note:"由官方数字孪生地图公开标注与几何参数筛选、简化整理；非测绘成果，不代表校方审定的三维模型。"},bbox:{x:[-552.7,560.2],z:[-615,714]},boundary:[[-530.9,-262],[-357.9,-380.3],[-289.9,-465.4],[-226.2,-578.1],[-139.8,-605.1],[-20.8,-615],[72.8,-609.6],[84,-570.9],[113.9,-530.8],[185.5,-525.5],[188.1,-320.4],[322.1,-322.1],[326.9,-154.9],[355.6,-2.1],[389.8,83],[485,161.9],[545.6,211.5],[560.2,231.9],[547.3,654],[538.1,698.4],[202.1,714],[-495.4,705.3],[-486.5,535.1],[-526.5,340.3],[-546,166.6],[-552.7,-135.9],[-540.8,-255.3]],buildings:[{id:"admin",name:"办公楼",x:119.4,z:380.7,w:72.8,d:15,h:18,rot:90,roof:"#9a86b5",roofType:"flat",shape:"rect",category:"service",phase:"phase1",phaseConfidence:"possible",dep:"",area:16636.49,areaGroup:null},{id:"lecture-hall",name:"报告厅",x:-410.7,z:-82.1,w:15.9,d:18.5,h:8,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"boshi-1",name:"博识楼1幢",x:-315.2,z:-28.6,w:10,d:85,h:18,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"boshi-2",name:"博识楼2幢",x:-231.7,z:-27.9,w:10,d:67.6,h:18,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"boshi-3",name:"博识楼3幢",x:-221.3,z:-60.9,w:54.1,d:10,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"国际学院",area:null,areaGroup:null},{id:"boshi-4",name:"博识楼4幢",x:-250.6,z:-82.7,w:54.1,d:10,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"boshi-5",name:"博识楼5幢",x:-277.8,z:-104.4,w:54.1,d:10,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"bowen-1",name:"博文楼1幢",x:-469.5,z:-47.5,w:18.5,d:96,h:20,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"外国语学院",area:null,areaGroup:null},{id:"bowen-2",name:"博文楼2幢",x:-508.5,z:-109.3,w:18.5,d:96.9,h:18,rot:0,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"bouxue-hall",name:"博学报告厅",x:-378.7,z:-219.7,w:22.6,d:18.5,h:8,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"bouxue",name:"博学楼",x:-420.7,z:-245.1,w:96.9,d:18.5,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"phase2",phaseConfidence:"listed",dep:"学前与特殊教育学院",area:9300.58,areaGroup:null},{id:"boya",name:"博雅楼",x:-60,z:505.2,w:20,d:95,h:13,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"phase1",phaseConfidence:"listed",dep:"",area:35052.81,areaGroup:null},{id:"chengming-10",name:"澄明苑10幢",x:221.8,z:-271,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"chengming-1",name:"澄明苑1幢",x:-72.4,z:-101.3,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"chengming-2",name:"澄明苑2幢",x:-44.9,z:-134,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"chengming-3",name:"澄明苑3幢",x:41.2,z:-133.8,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"chengming-4",name:"澄明苑4幢",x:81.3,z:-168.2,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"chengming-5",name:"澄明苑5幢",x:52,z:-223.2,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"chengming-6",name:"澄明苑6幢",x:50.2,z:-257.6,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"chengming-7",name:"澄明苑7幢",x:131.8,z:-225.5,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"chengming-8",name:"澄明苑8幢",x:127,z:-260.6,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"chengming-9",name:"澄明苑9幢",x:209.4,z:-230.5,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"forging",name:"锻造车间",x:-31.2,z:-550.4,w:83.4,d:20,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"fuyuan-canteen",name:"馥园餐厅",x:485.4,z:471.4,w:67.6,d:42.7,h:15,rot:0,roof:"#8c9aa6",roofType:"flat",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"mechatronics",name:"机电工程实训中心",x:61.8,z:-401.7,w:99.1,d:24.9,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"机电工程学院",area:null,areaGroup:null},{id:"arch-eng-college",name:"建筑工程学院（未命名单体）",x:145,z:-434.8,w:85.6,d:24.9,h:18,rot:90,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"建筑工程学院",area:null,areaGroup:null,labelOverride:"建筑工程学院"},{id:"steps-1",name:"阶梯教室1",x:-348.3,z:-61.8,w:15,d:12,h:10,rot:18,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"steps-2",name:"阶梯教室2",x:-339.6,z:-82.9,w:15,d:12,h:10,rot:39,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"steps-3",name:"阶梯教室3",x:-322.1,z:-100.3,w:15,d:12,h:10,rot:71,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"structures",name:"结构试验楼",x:62.2,z:-436.6,w:99.1,d:24.9,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"gym-basketball",name:"篮球馆",x:435.3,z:256.8,w:45.1,d:33,h:15,rot:50,roof:"#8c9aa6",roofType:"diag",shape:"rect",category:"sports",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"art",name:"美术楼",x:-303.5,z:195.3,w:78.9,d:18.5,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"phase1",phaseConfidence:"listed",dep:"美术与艺术设计学院",area:6765.56,areaGroup:null},{id:"mingxuan",name:"明轩",x:-60.8,z:-229.4,w:13.6,d:28,h:12,rot:0,roof:"#8c9aa6",roofType:"flat",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"agriculture",name:"农学楼",x:-438.5,z:326.6,w:49.6,d:15,h:18,rot:90,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"phase1",phaseConfidence:"listed",dep:"农学与生命科学学院",area:18873.92,areaGroup:null},{id:"culinary",name:"烹饪实训大楼",x:-102.7,z:-220.2,w:13.6,d:33,h:15,rot:0,roof:"#8c9aa6",roofType:"flat",shape:"rect",category:"academic",phase:"phase1",phaseConfidence:"possible",dep:"",area:3377.52,areaGroup:null},{id:"youth-center",name:"青年中心",x:88.4,z:-81.2,w:47.4,d:15,h:10,rot:0,roof:"#e0d3b8",roofType:"flat",shape:"rect",category:"service",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"humanities-college",name:"人文学院（未命名单体）",x:-430.4,z:100.9,w:10,d:55,h:12,rot:0,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"人文学院",area:null,areaGroup:null,labelOverride:"人文学院"},{id:"runze-10",name:"润泽苑10幢",x:199.9,z:583.5,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"phase1",phaseConfidence:"listed",dep:"",area:15120.2,areaGroup:"润泽苑9、10栋"},{id:"runze-11",name:"润泽苑11幢",x:159,z:646.1,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"phase1",phaseConfidence:"listed",dep:"",area:13543.48,areaGroup:"润泽苑11、12栋"},{id:"runze-12",name:"润泽苑12幢",x:167,z:678.5,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"phase1",phaseConfidence:"listed",dep:"",area:13543.48,areaGroup:"润泽苑11、12栋"},{id:"runze-13",name:"润泽苑13幢",x:411.2,z:622.4,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"phase1",phaseConfidence:"listed",dep:"",area:14740.51,areaGroup:"润泽苑13、14栋"},{id:"runze-14",name:"润泽苑14幢",x:496.6,z:627.2,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"phase1",phaseConfidence:"listed",dep:"",area:14740.51,areaGroup:"润泽苑13、14栋"},{id:"runze-1",name:"润泽苑1幢",x:372.9,z:436.5,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"runze-2",name:"润泽苑2幢",x:381.7,z:479.8,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"runze-3",name:"润泽苑3幢",x:309.8,z:491.2,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"runze-4",name:"润泽苑4幢",x:301.5,z:528.3,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"runze-5",name:"润泽苑5幢",x:408,z:535.7,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"runze-6",name:"润泽苑6幢",x:380.4,z:570.7,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"runze-7",name:"润泽苑7幢",x:489.4,z:535.5,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"runze-8",name:"润泽苑8幢",x:480.4,z:572.2,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"runze-9",name:"润泽苑9幢",x:278.1,z:564.9,w:15,d:56,h:22,rot:90,roof:"#e0d3b8",roofType:"gable",shape:"rect",category:"living",phase:"phase1",phaseConfidence:"listed",dep:"",area:15120.2,areaGroup:"润泽苑9、10栋"},{id:"training-lab",name:"实训试验室",x:237.8,z:648.1,w:10,d:20,h:12,rot:1,roof:"#8c9aa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"hydraulic-lab",name:"水工实验室",x:52.1,z:-511.2,w:67.6,d:24.9,h:10,rot:0,roof:"#e0d3b8",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"library",name:"图书馆",x:-55.2,z:163,w:56.1,d:71.6,h:25,rot:-90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"culture",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"gym-tennis",name:"网球馆",x:481.1,z:225.1,w:45.1,d:33,h:15,rot:53,roof:"#8c9aa6",roofType:"diag",shape:"rect",category:"sports",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"gym-tennis-south",name:"网球馆",x:326.7,z:682.4,w:45.1,d:33,h:15,rot:80,roof:"#8c9aa6",roofType:"flat",shape:"rect",category:"sports",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"weishi-1",name:"惟实楼1幢",x:-316.3,z:81.8,w:10,d:74.4,h:18,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"信息工程学院",area:null,areaGroup:null},{id:"weishi-2",name:"惟实楼2幢",x:-292.5,z:53.8,w:10,d:54.1,h:18,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"weishi-3",name:"惟实楼3幢",x:-222.1,z:31.6,w:10,d:85,h:18,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"weishi-4",name:"惟实楼4幢",x:-211.4,z:82.3,w:10,d:54.1,h:18,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"weishi-5",name:"惟实楼5幢",x:-257.5,z:105.5,w:10,d:30,h:12,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"weixing-1",name:"惟行楼1幢",x:93.7,z:132.7,w:18.5,d:50,h:18,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"经济管理学院",area:null,areaGroup:null},{id:"weixing-2",name:"惟行楼2幢",x:89.5,z:182.4,w:18.5,d:58.6,h:18,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"weixing-3",name:"惟行楼3幢",x:84.7,z:222,w:49.6,d:18.5,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"马克思主义学院",area:null,areaGroup:null},{id:"weixing-4",name:"惟行楼4幢",x:141.1,z:238.4,w:20,d:20,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"旅游学院",area:null,areaGroup:null},{id:"weixing-5",name:"惟行楼5幢",x:157.3,z:207.6,w:25,d:20,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"教师教育学院",area:null,areaGroup:null},{id:"weizhen-1",name:"惟真楼1幢",x:-469.9,z:47.6,w:18.5,d:96.9,h:20,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"物理科学与技术学院",area:null,areaGroup:null},{id:"weizhen-2",name:"惟真楼2幢",x:-513.3,z:98.7,w:63.1,d:15,h:18,rot:90,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"数学学院",area:null,areaGroup:null},{id:"weizhen-3",name:"惟真楼3幢",x:-476.7,z:149,w:10,d:80,h:18,rot:90,roof:"#6f8fa6",roofType:"gable",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"化学化工学院",area:null,areaGroup:null},{id:"weizhen-4",name:"惟真楼4幢",x:-441.7,z:100.7,w:53,d:15,h:8,rot:90,roof:"#e0d3b8",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"xiangyuan-canteen",name:"飨园食堂",x:-21.1,z:-223.4,w:38.4,d:28,h:12,rot:0,roof:"#8c9aa6",roofType:"flat",shape:"rect",category:"living",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"history-hall",name:"校史馆",x:177.6,z:132.4,w:38.4,d:28,h:15,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"round",category:"culture",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"clinic",name:"校医院",x:173.2,z:174.7,w:20,d:20,h:18,rot:0,roof:"#9a86b5",roofType:"flat",shape:"rect",category:"service",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"student-apartment",name:"学生公寓楼",x:283.9,z:-237.4,w:40.6,d:15,h:50,rot:0,roof:"#e0d3b8",roofType:"flat",shape:"rect",category:"living",phase:"phase2",phaseConfidence:"possible",dep:"",area:22344.26,areaGroup:null},{id:"auditorium",name:"学生会堂",x:-413.7,z:596,w:46,d:72,h:15,rot:90,roof:"#a86f5b",roofType:"gable",shape:"rect",category:"culture",phase:"phase1",phaseConfidence:"listed",dep:"",area:5044.86,areaGroup:null},{id:"medical",name:"医学楼",x:-491.9,z:225.7,w:49.6,d:15,h:18,rot:90,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"phase1",phaseConfidence:"listed",dep:"",area:18506.8,areaGroup:null},{id:"med-college",name:"医学院（未命名单体）",x:-464,z:204.5,w:78.9,d:18.5,h:18,rot:0,roof:"#6f8fa6",roofType:"flat",shape:"rect",category:"academic",phase:"unknown",phaseConfidence:"unknown",dep:"医学院",area:null,areaGroup:null,labelOverride:"医学院"},{id:"music",name:"音乐楼",x:-382.6,z:649.6,w:72.1,d:12,h:18,rot:0,roof:"#c9604f",roofType:"flat",shape:"rect",category:"academic",phase:"phase1",phaseConfidence:"listed",dep:"音乐舞蹈学院",area:7297.72,areaGroup:null},{id:"gym-swimming",name:"游泳馆",x:430.5,z:175.5,w:58.6,d:33,h:15,rot:42,roof:"#8c9aa6",roofType:"diag",shape:"rect",category:"sports",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"kindergarten",name:"幼儿园",x:-181.9,z:-406,w:65.4,d:18.5,h:18,rot:0,roof:"#d9a05b",roofType:"flat",shape:"rect",category:"service",phase:"phase2",phaseConfidence:"listed",dep:"",area:8818.33,areaGroup:null},{id:"gym-badminton",name:"羽毛球馆",x:509,z:275.4,w:45.1,d:33,h:15,rot:88,roof:"#8c9aa6",roofType:"diag",shape:"rect",category:"sports",phase:"unknown",phaseConfidence:"unknown",dep:"",area:null,areaGroup:null},{id:"gym-main",name:"综合馆",x:497.2,z:338.3,w:63.1,d:60.4,h:15,rot:0,roof:"#8c9aa6",roofType:"diag",shape:"rect",category:"sports",phase:"phase1",phaseConfidence:"possible",dep:"体育学院",area:19511.33,areaGroup:null}],tracks:[{x:-54.3,z:-4.5,w:89.5,d:97.3,rot:0,kind:"plaza",color:"#8c9aa6",pitch:3.35,id:"nie-ear-square"},{x:-234.7,z:-422.4,w:43.1,d:27.6,rot:90,kind:"basket",color:"#c9604f",pitch:3.35,id:"basketball-02"},{x:289.6,z:-100.9,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-03"},{x:309.3,z:-101.5,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-04"},{x:270.6,z:-100.8,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-05"},{x:252,z:-100.7,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-06"},{x:232.7,z:-192.2,w:24,d:11,rot:90,kind:"tennis",color:"#c9604f",pitch:3.35,id:"tennis-07"},{x:243.8,z:-192.2,w:24,d:11,rot:90,kind:"tennis",color:"#c9604f",pitch:3.35,id:"tennis-08"},{x:255.1,z:-192.1,w:24,d:11,rot:90,kind:"tennis",color:"#c9604f",pitch:3.35,id:"tennis-09"},{x:232.7,z:-160.6,w:24,d:11,rot:90,kind:"tennis",color:"#c9604f",pitch:3.35,id:"tennis-10"},{x:243.9,z:-160.4,w:24,d:11,rot:90,kind:"tennis",color:"#c9604f",pitch:3.35,id:"tennis-11"},{x:255.1,z:-160.1,w:24,d:11,rot:90,kind:"tennis",color:"#c9604f",pitch:3.35,id:"tennis-12"},{x:293.3,z:-194.5,w:32,d:19,rot:-180,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-13"},{x:293.3,z:-173.1,w:32,d:19,rot:-180,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-14"},{x:293.4,z:-152.9,w:32,d:19,rot:-180,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-15"},{x:271.2,z:319,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-16"},{x:290.2,z:319,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-17"},{x:309.7,z:319.1,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-18"},{x:328.7,z:319.4,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-19"},{x:348.2,z:319.2,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-20"},{x:348.1,z:351.2,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-21"},{x:329,z:351.8,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-22"},{x:309.8,z:351.9,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-23"},{x:304.7,z:205.8,w:182.2,d:107.4,rot:90,kind:"stadium",color:"#b8574a",pitch:5,name:"田径运动场",dirOn:!1,lg:{main:"田径运动场"},dir:{main:!0},cam:{main:{az:270,el:22}},id:"stadium-main"},{x:339.6,z:97.2,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-25"},{x:320,z:97.2,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-26"},{x:300.6,z:97.4,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-27"},{x:281.5,z:97.5,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-28"},{x:262.6,z:97.6,w:32,d:19,rot:90,kind:"basket",color:"#8c9aa6",pitch:3.35,id:"basketball-29"},{x:220.2,z:452,w:141.9,d:93.9,rot:90,kind:"stadium",color:"#8c9aa6",pitch:5,id:"stadium-south"}],volleyball:[{id:"volleyball-n1",name:"排球场 · 北苑示意 1",x:224.3,z:97.5,w:32,d:19,rot:90,kind:"volley",inferred:!0},{id:"volleyball-n2",name:"排球场 · 北苑示意 2",x:243.4,z:97.45,w:32,d:19,rot:90,kind:"volley",inferred:!0},{id:"volleyball-s1",name:"排球场 · 南苑示意 1",x:250.2,z:319.05,w:32,d:19,rot:90,kind:"volley",inferred:!0},{id:"volleyball-s2",name:"排球场 · 南苑示意 2",x:250.2,z:351.15,w:32,d:19,rot:90,kind:"volley",inferred:!0}],lakes:[{id:"lake-runxin",name:"润心湖",named:!0,pts:[[-483.9,-158.4],[-457.1,-215.8],[-446.1,-231.9],[-366.9,-232.7],[-300.3,-258.4],[-244.7,-256.7],[-246.8,-244.7],[-267.9,-236.4],[-284,-212.5],[-291.4,-194.3],[-305.4,-191.8],[-334.5,-204.6],[-372,-175.3],[-377.2,-150.2],[-401,-126.8],[-421.9,-107.1],[-440.4,-98.5],[-473.8,-100.5],[-488.2,-139.1],[-484.7,-160.9]]},{id:"lake-tingxin",name:"听心湖",named:!0,pts:[[91.3,-21.7],[102.1,-28.2],[126.9,-36.8],[161.9,-40.9],[189.4,-37.6],[204.9,-21.7],[229.8,-14.8],[241.9,-19.7],[252.1,-19.7],[266.1,-16],[281,-21.7],[308.4,-35.6],[314.4,-26.6],[317.4,-14.4],[316.1,12.4],[308.6,21],[265.8,24.2],[231.2,30.3],[187.5,15.3],[153.3,24.6],[127.3,34],[104.8,24.2],[92.7,6.8],[88,-13.2],[90.9,-21.7]]},{id:"pond-1",name:"未命名水景 1",named:!1,pts:[[-169.1,624.4],[-144.3,622],[-133.2,628.1],[-116.3,622.4],[-101.8,624.4],[-80.4,624],[-79.2,639.2],[-97.7,641.6],[-137.3,642],[-160.4,639.6],[-173.2,631],[-169.9,623.6]]},{id:"pond-2",name:"未命名水景 2",named:!1,pts:[[-39.1,623.6],[-21.4,626.9],[.1,620.7],[24.8,622],[37.6,622.8],[44.7,619.9],[45.9,624.8],[36.7,633.8],[31.3,638.3],[.8,641.2],[-34.6,639.2],[-38.3,633.9],[-38.3,623.6]]},{id:"pond-3",name:"未命名水景 3",named:!1,pts:[[-367,40.3],[-362.8,40],[-362.3,34.1],[-349.2,33.8],[-348.2,25.6],[-315.5,25.8],[-316.4,35.1],[-333.8,35.6],[-334.5,48],[-354.7,48.3],[-369.1,48.1],[-367.8,39.3]]},{id:"pond-4",name:"未命名水景 4",named:!1,pts:[[-296.3,-132.2],[-284.6,-135.5],[-274,-141.5],[-261.2,-134.6],[-241.9,-139.4],[-229.8,-135.6],[-211.6,-137.7],[-189.7,-132.7],[-175.9,-121.9],[-173.6,-109.1],[-177.3,-99.3],[-173.9,-90.6],[-174.7,-82.3],[-193.4,-77.6],[-211.3,-82.9],[-217.3,-91.1],[-223.2,-98.5],[-241.5,-99.9],[-246.5,-111.3],[-253.9,-121.4],[-287,-121.2],[-296,-122.4],[-297.6,-133.1]]}],roads:[{id:"road-01",pts:[[-110.3,-606.9],[-108.8,-553.9],[-128.1,-471.6],[-127.8,-379.3]],w:10,kind:"main"},{id:"road-02",pts:[[-452.6,-283.7],[-442.6,-296.7],[-399.3,-322.7],[-339.7,-322.2],[-329,-333.1],[-329,-383.5],[-314.1,-396.4],[-265.9,-394],[-239.9,-378.4],[171.1,-382.3]],w:10,kind:"main"},{id:"road-03",pts:[[-357,-254.5],[-326.2,-276],[-270.8,-314.7],[-256,-327.7],[-244.6,-360.6],[-242.2,-373.9]],w:10,kind:"main"},{id:"road-04",pts:[[-112.1,-532.3],[-2.9,-535.6],[6.1,-529.7],[5.6,-385]],w:10,kind:"main"},{id:"road-05",pts:[[6.2,-535.6],[88.3,-535.6],[98,-528.7],[97.8,-497],[103.5,-489.3],[166.3,-489.3],[173.3,-482.1],[171.4,-298.2]],w:10,kind:"main"},{id:"road-06",pts:[[-126.8,-375.4],[-127.8,-174.4]],w:10,kind:"main"},{id:"road-07",pts:[[6.1,-378.7],[8.1,-182.1]],w:10,kind:"main"},{id:"road-08",pts:[[7.7,-294.2],[171.8,-295.9]],w:10,kind:"main"},{id:"road-09",pts:[[170.7,-298.9],[304,-302.5],[311.7,-297.3],[315.5,-279.9],[325,-140.3],[322.1,-133.7],[215.6,-127.6],[113.7,-115.6],[81.7,-106.1],[28.1,-71.8],[-127.9,-72.3],[-128.9,-169.8]],w:10,kind:"main"},{id:"road-10",pts:[[-386.1,-58],[-371.5,-99.6],[-321.7,-148.8],[-273.9,-169.2],[-227.2,-173.7],[-151.1,-174],[-97.8,-173.5],[-25.9,-174.3],[26,-186.2],[63.6,-201.6],[90.1,-204.8],[130.6,-199.3],[162.9,-180.3],[200.6,-146.9],[211.9,-126]],w:10,kind:"main"},{id:"road-11",pts:[[171.9,-298.9],[171.7,-174.6]],w:10,kind:"main"},{id:"road-12",pts:[[-537.9,-11],[-388.9,-11.5]],w:8,kind:"main"},{id:"road-13",pts:[[-537.6,10.1],[-390,9.6]],w:8,kind:"main"},{id:"road-14",pts:[[-385,-59.5],[-388.1,-38.7],[-386.8,37.8],[-386.5,94.5],[-389.4,158.9],[-389.8,172.9]],w:10,kind:"main"},{id:"road-15",pts:[[-128.4,-71.4],[-128.6,-34.3],[-128.7,7.9],[-127.7,51.3],[-113.7,55.7],[-80.5,56.6],[16,55.2],[27,53.8],[26.1,-69.3]],w:10,kind:"main"},{id:"road-16",pts:[[-391.1,168.3],[-341.4,152.8],[-290.9,139.7],[-228.4,128.6],[-184.9,146.7],[-150.5,177.8],[-109.9,207.7],[-95.9,218.9],[-39.6,216.9],[8.3,222.1],[42.7,237.5],[83.3,257.1],[139.9,286.6]],w:10,kind:"main"},{id:"road-17",pts:[[53.5,241.9],[55.1,288.9],[39.6,291.9],[26.8,307.6]],w:8,kind:"main"},{id:"road-18",pts:[[26.6,55.1],[37.3,72.9],[50.2,87],[71.8,89.6],[168,92.9],[222.4,93.6],[221.6,109.1],[211.3,156.8],[192.9,207.7],[176.2,253.2],[161,275.2],[161.1,283.1],[160.6,300.2],[136.8,285.5]],w:10,kind:"main"},{id:"road-19",pts:[[213.3,-124.4],[218.9,-100.9],[225.5,-75],[233.6,-66.4],[268.4,-69],[311.9,-64.7],[324.9,-41.3],[335,13.9],[339.9,39.8],[308.1,50.8],[244.1,78.9],[222.2,92]],w:10,kind:"main"},{id:"road-20",pts:[[338.3,43.9],[358,64.5],[382.7,103.1],[378.6,157.2],[378.6,244.3],[377.5,315.6],[380.8,335.6],[425.5,378.6],[435,383.9],[524.2,382.8],[536,365.2],[539.3,292],[534.3,256.5],[526.9,226.9],[488.7,186.5],[409.3,120.3],[381.1,98.5]],w:10,kind:"main"},{id:"road-21",pts:[[160.3,299.8],[228.8,362.3],[271.6,391.6],[302.1,400.5],[378.2,403.8],[457.6,402],[525.7,404.3],[533.2,372.9]],w:10,kind:"main"},{id:"road-22",pts:[[161.1,276],[161.1,322],[161.3,429.5],[160.6,487.5],[159,531.8],[154.5,552.8],[141.4,587.2],[136.2,593]],w:10,kind:"main"},{id:"road-23",pts:[[136.3,596.9],[151,609.4],[169.8,614.6],[197.7,613.5],[231.8,613.2],[253,597.4],[273.5,591.1],[324.6,589.5],[357.3,591.7],[536.7,591.9],[535.6,513.8],[527.6,454.7],[528.2,404.5]],w:10,kind:"main"},{id:"road-24",pts:[[137.1,591.7],[122.5,613.2],[78.7,648.4],[62.5,654.5],[14.2,656.1],[-59.2,656.9],[-112.8,655.6],[-187.5,651.1],[-247.2,631.6],[-300.9,600.2],[-347.4,557],[-384.5,504.6]],w:10,kind:"main"},{id:"road-25",pts:[[-389.5,169.9],[-396.3,221.1],[-403.2,292.9],[-404.5,380.6],[-399.2,436.8],[-390.1,491.8],[-383.3,505.9]],w:10,kind:"main"},{id:"road-26",pts:[[-189.7,653.9],[-203.8,665.3],[-236.9,673.9],[-294.8,676.4],[-348.7,676.1],[-406.9,670.6],[-449.5,666.1],[-462.2,659.5],[-465.6,632.5],[-461.9,600.4],[-463.4,562.5]],w:8,kind:"main"},{id:"road-27",pts:[[-82.8,659.4],[-82.6,687.3]],w:8,kind:"main"},{id:"road-28",pts:[[-42.1,660],[-42.9,687.4]],w:8,kind:"main"},{id:"road-29",pts:[[197.2,617.6],[197.2,635.2],[205.1,657.2],[211.8,671.4],[223,674.1]],w:6,kind:"path"},{id:"road-30",pts:[[370.2,593.9],[368.6,621.7],[368.3,634.2],[380.2,638.1],[403.1,638.1],[412.3,648.7],[533,647.1],[540.4,634.3],[537.7,593.3]],w:8,kind:"main"},{id:"road-31",pts:[[.4,144.1],[19.2,147.5],[36.7,155.4],[35.2,184.3],[34.1,201.8],[55.5,203.7],[56.7,235.2]],w:6,kind:"path"},{id:"road-32",pts:[[-33.7,193.8],[-30.3,200.1],[-3.1,200.1],[32.1,199.5]],w:6,kind:"path"},{id:"road-33",pts:[[-284.3,675.4],[-295.1,651.7],[-317.1,627.8],[-325.4,609.3],[-365.5,569.8],[-365.8,581.3],[-364.4,618.6],[-355.3,624.2],[-320.5,622.9]],w:6,kind:"path"},{id:"road-34",pts:[[-389.4,-61.8],[-400.1,-62.6],[-419.1,-66.5]],w:6,kind:"path"},{id:"road-35",pts:[[-314.8,-147.8],[-314.7,-131.7],[-309.6,-103.9]],w:6,kind:"path"},{id:"road-36",pts:[[-383.8,-59.3],[-349.5,-51.1]],w:6,kind:"path"},{id:"road-37",pts:[[-173.7,158.4],[-199.7,165.6],[-240.6,170.1],[-247.4,175.6],[-252.6,196.3],[-266.1,213.2],[-292.6,220.4],[-318.2,219.6]],w:8,kind:"main"},{id:"road-38",pts:[[-342.3,211.8],[-392.3,210.9]],w:8,kind:"main"},{id:"road-39",pts:[[160.9,459.2],[91.1,457.5],[44.9,455.5],[44,429.5],[44.3,319.8],[102.9,316.8],[141.4,316.3],[159.8,293.9]],w:8,kind:"main"},{id:"road-40",pts:[[120.5,458],[120.8,425.4]],w:8,kind:"main"},{id:"road-41",pts:[[42.9,452],[23.9,471.7],[22.6,509.4]],w:8,kind:"main"},{id:"road-42",pts:[[318.1,588.1],[326.4,561.6],[327.4,552.5],[341.8,546.7],[348.5,533.7],[357.8,521.9],[369.2,505],[414.5,505.9],[432.3,502.9],[435.5,472.8],[434.1,406.5]],w:6,kind:"path"},{id:"road-43",pts:[[159.7,541.3],[181.4,550.9],[203.5,544.7],[223.5,545.6],[235,551.1],[333.5,550.2]],w:6,kind:"path"},{id:"road-44",pts:[[-212.9,132],[-192.2,122.3],[-147.4,121.5],[-120.8,122.6]],w:6,kind:"path"},{id:"road-45",pts:[[143.1,583.2],[133.5,567.9],[125.2,562.7],[109.7,560.8],[96.9,560.7]],w:8,kind:"main"},{id:"road-46",pts:[[-290.7,607.2],[-236.1,556.7],[-210.6,553.8],[-210.1,534],[-210.4,505.8],[-208.5,491.8],[-171.3,488],[-153.7,488.3],[-149.2,495.8],[-148,502.6]],w:8,kind:"main"},{id:"road-47",pts:[[429.4,503.7],[531.2,501.8]],w:8,kind:"main"},{id:"road-48",pts:[[-128.9,-237.1],[-100.2,-252.3],[-85.3,-268.9]],w:6,kind:"path"},{id:"road-49",pts:[[-393.4,179.7],[-506.6,178.6],[-528.9,167],[-528.1,135.3],[-518.1,134.9]],w:8,kind:"main"},{id:"road-50",pts:[[-428,62.9],[-389.7,63.2]],w:6,kind:"path"},{id:"road-51",pts:[[284.1,-300.6],[283.2,-264.3],[272.6,-255.6],[256,-255.2],[255.7,-226.1],[255.1,-216.7],[174.6,-216.6]],w:6,kind:"path"},{id:"road-52",pts:[[45.8,407.6],[67.4,407.3]],w:5,kind:"lane"},{id:"road-53",pts:[[65.2,408.1],[76.2,400.6],[93.6,392.7],[99.9,389.1],[99.9,353.9]],w:5,kind:"lane"},{id:"road-54",pts:[[126.1,279.5],[125.9,236.6],[53.6,236.3]],w:6,kind:"path"},{id:"road-55",pts:[[182.7,232.4],[175.5,212.3],[175,189.4],[139.3,189.7]],w:5,kind:"lane"}],greens:[{id:"green-1",pts:[[225.5,132.3],[215.1,172.7],[192.7,236.4],[181.6,259.3],[179.9,280.3],[180.2,306.5],[201.5,325.2],[222.8,338],[225.1,129.3]],density:10},{id:"green-2",pts:[[-3.6,-59.2],[12.2,-62.9],[18.5,-60],[18.7,-22.6],[19.8,26.3],[13.5,42.3],[-1.2,45.4],[-6.7,36],[-8.8,15.9],[-2,2.8],[1.8,-11.7],[-7.5,-23],[-8.9,-52.6],[-3.2,-60.5]],density:20},{id:"green-3",pts:[[33.7,-65.9],[57.5,-78.2],[61.4,-69],[83.6,-68.2],[103.8,-67.9],[130.7,-71.4],[141.6,-90.4],[134.1,-111.7],[168,-113.4],[195.7,-115.6],[206.6,-113.7],[212.3,-94.2],[217.8,-74.3],[222.7,-63.8],[234,-56.7],[269,-60.5],[283.7,-60.7],[303.5,-56],[316.2,-41.5],[299.3,-34.5],[269.2,-20.8],[249.9,-24.1],[230.8,-19.3],[209.5,-23.9],[195.6,-36.1],[181.8,-44.1],[149.6,-43.7],[119.8,-39.1],[94.5,-29.2],[80.3,-16.1],[84.9,7.7],[96.7,25.1],[115.3,35.5],[130.4,36.1],[179.8,18.5],[188.2,16.9],[209.1,24.8],[233.3,33.2],[283.3,24.3],[312.7,23.5],[327.3,21.2],[331.3,33.1],[268.9,59.9],[220,83.8],[173.9,84.7],[170.6,77.3],[158.7,71.8],[141.1,72.7],[135.8,81.7],[100.4,82.8],[62.6,81.7],[41.5,65],[33.7,47.9],[32.8,-44.3],[34.6,-68.1]],density:15},{id:"green-4",pts:[[516.8,391.2],[518.1,398],[429.5,395.6],[371.9,396.5],[371.3,338.8],[388.7,357.7],[418.1,384.1],[429.1,390.6],[497.5,391.3],[517.8,391.5]],density:20},{id:"green-5",pts:[[541,254.1],[546.6,278.5],[545.9,336],[541.1,386],[535.5,400.3],[534.3,445.3],[543.1,512.2],[545.9,544.4],[552.9,398.2],[558.5,232.7],[527.1,198.9],[470.9,153.1],[470.7,161.5],[507.1,197.3],[531.7,220.5],[541.7,255.6]],density:20},{id:"green-6",pts:[[-385.7,262.7],[-346.8,259.9],[-308.2,261.1],[-276.7,264.9],[-245.4,255.9],[-237.6,238.7],[-241.8,199.7],[-238,178.6],[-207.4,177.1],[-175.4,168.1],[-129.8,205.1],[-98.4,228],[-61.9,226.7],[-24.7,229.9],[16.9,235.5],[40.4,247.3],[44.6,283.4],[15.2,279.3],[-4.1,305.1],[-8.1,353.2],[-9.1,427],[-13.1,444.9],[-111,442.6],[-112,425.9],[-147.6,431.4],[-152.7,479.6],[-217.8,481.3],[-233.4,489.6],[-237.1,531.1],[-237.4,543.8],[-261.7,569.4],[-289.7,596],[-336.3,557.9],[-376.5,500.5],[-388.7,441.3],[-394.6,353.1],[-390.8,267.7],[-389.8,262.5]],density:10},{id:"green-7",pts:[[-188.2,155.5],[-206.5,159.1],[-227.3,161.1],[-245.3,162.2],[-257.3,170.2],[-258.4,180.8],[-336.3,178.9],[-349,180.7],[-355.6,186],[-353.2,204.7],[-380.5,202.8],[-382.5,175],[-338.1,159.6],[-274.3,144.7],[-226.6,135.6],[-186.2,155.2]],density:10},{id:"green-8",pts:[[-114.8,130],[-114.6,150.3],[-111.5,194.1],[-149.7,163.7],[-184.5,137.1],[-194,131.7],[-151.5,129.1],[-114.7,130.1]],density:10},{id:"green-9",pts:[[-95.2,196.7],[-65.6,197.2],[-40.1,195.9],[-33,205.5],[28,206.7],[43.3,208.6],[44.3,227.5],[34.1,225],[14.1,215.7],[-12.1,211.9],[-69.1,208.7],[-92.8,211.4],[-102,204],[-95.2,197.3]],density:10},{id:"green-10",pts:[[6.5,152.2],[28.8,159.4],[27.6,193.5],[-5.2,192.6],[-7.4,153.7],[3.6,149.9]],density:10},{id:"green-11",pts:[[9.5,92.7],[37.8,92.9],[55.4,98.9],[55.4,144.1],[56.6,195.1],[40.6,193.8],[42.8,144.5],[5.3,133.5],[4.4,111.5],[10.4,89.5]],density:30},{id:"green-12",pts:[[43.9,479.1],[94,477.8],[149.1,479],[148.8,537.2],[139.9,561.8],[101.2,552.5],[93,556.7],[95.6,566.9],[84.9,566.1],[85.9,499.5],[77,495.1],[41,497.1],[44.8,478]],density:10},{id:"green-13",pts:[[-20.2,566.3],[79.2,569.2],[123.7,572.6],[132.7,583],[116,607.4],[80.4,635.2],[54.6,646.1],[38.6,645.8],[53.3,626.3],[50.4,614.5],[34.8,618.3],[3.2,617.1],[-20.5,622.1],[-22.1,563.6]],density:10},{id:"green-14",pts:[[-230.2,562.7],[-201.5,567.7],[-95.9,570.2],[-94.1,615.9],[-115.5,618.5],[-129.6,623.8],[-149.2,617.7],[-176,618.1],[-179.2,635.7],[-166.9,643.1],[-193.6,640.3],[-235.2,627.8],[-274.9,605.7],[-229.4,562.3]],density:10},{id:"green-15",pts:[[179.3,338.2],[179.9,390.4],[207.1,372.8],[225.5,374.3],[179.8,331.1],[179.9,337.9]],density:10},{id:"green-16",pts:[[-373.5,93],[-296.2,94.8],[-289.2,118.8],[-262.1,114.9],[-259.2,119.9],[-379.2,152.7],[-374.5,91.2]],density:10},{id:"green-17",pts:[[-219.5,89.5],[-161.9,87.6],[-145.8,66.8],[-119.6,64.7],[-105.1,67.1],[-104.6,73.3],[-122.3,87.1],[-121.6,114.1],[-197.7,117.6],[-215.6,123.3],[-225.2,118],[-221.2,87.9]],density:10},{id:"green-18",pts:[[-303.7,-145.7],[-266.4,-160.1],[-212.2,-163.3],[-140.8,-163.8],[-141.5,-122.8],[-143.5,-78.8],[-164.9,-80],[-164.7,-112.9],[-183.5,-142.9],[-233.1,-146.1],[-258,-144.1],[-275.5,-147.9],[-299.9,-135.7],[-302.3,-147.9]],density:10},{id:"green-19",pts:[[-32,-121.4],[22.1,-119.7],[72.8,-122.7],[81.1,-155.7],[117.9,-157.6],[127.6,-190.4],[169.8,-160.8],[194,-138.4],[118.7,-127.4],[69.8,-111.5],[30.9,-84.8],[-30.3,-84.8],[-37.4,-84.3],[-31.3,-122.5]],density:10},{id:"green-20",pts:[[129.8,434],[150.8,431.9],[150.3,456.3],[133.7,461.6],[128.1,433.1]],density:10},{id:"green-21",pts:[[62.1,248.8],[115.6,283.1],[145.2,298.6],[136,302.9],[70.6,301.5],[64.4,285.7],[62.1,248.8]],density:10},{id:"green-22",pts:[[-375.9,51.3],[-333.9,52.3],[-329.9,39.6],[-327.9,52.5],[-337.2,67.7],[-369.9,71.7],[-372.4,88.1],[-377.1,52]],density:10},{id:"green-23",pts:[[-522.1,20.4],[-542.1,20.9],[-545.9,63],[-542.7,164.2],[-528,268.4],[-518.6,343.2],[-491.7,480.9],[-487.3,516],[-474,508],[-472.6,481.7],[-466,421.2],[-475.1,409.7],[-488.3,405],[-490.3,370.7],[-497,340],[-502.6,291.6],[-508.8,230.7],[-515.1,175.3],[-527.8,164.9],[-527.6,73.7],[-524.2,26.2],[-521.8,19.8]],density:10},{id:"green-24",pts:[[-464.1,457.8],[-405.5,458.3],[-400.9,499.3],[-375.6,538.7],[-347.4,569.4],[-304.7,608],[-240.8,641.7],[-205,655.4],[-220,661.9],[-245.1,666],[-277.6,666.9],[-283.4,665.9],[-298,636.9],[-311.3,622.7],[-328.4,596.5],[-369,561],[-375.4,563.8],[-404.7,565.2],[-409.7,493.1],[-467,492.8],[-465.2,456.9]],density:10},{id:"green-25",pts:[[-310.7,-91.8],[-286.8,-95.9],[-282.9,-67.2],[-279.3,-43.9],[-342.1,-42],[-336.8,-68.4],[-319.6,-88.6],[-310,-92.2]],density:10},{id:"green-26",pts:[[-116.8,-61],[-97.6,-61.7],[-101.1,-42.1],[-104.3,-27.2],[-121.3,-29],[-122,-61.9],[-115.4,-61.9]],density:10},{id:"green-27",pts:[[-117.5,30.6],[-99.1,30.8],[-100.5,48.5],[-113.3,46.8],[-118.8,30.9]],density:10},{id:"green-28",pts:[[-118,-164.7],[-41.7,-165.5],[-40.4,-156.3],[-77.9,-152.9],[-76.6,-119.9],[-102.3,-119.1],[-102.9,-82.3],[-124.2,-83.1],[-120.9,-161.7],[-118.4,-166]],density:10},{id:"green-29",pts:[[271.3,601.7],[347.4,600.3],[361.5,602.4],[357.2,631.8],[369.7,648.7],[392.8,645.2],[413,657.6],[481.8,655.7],[480,684],[481.6,697.1],[364.2,697.8],[344.2,652],[319.6,649.3],[314.6,620.5],[233,621],[271.3,602.4]],density:10},{id:"green-30",pts:[[271.3,404.6],[328.8,413.1],[323.5,438.8],[330.9,449.1],[382.1,451.7],[379.3,466.4],[338.3,469.3],[339.4,481.2],[279.5,481.1],[270.7,404.5]],density:10},{id:"green-31",pts:[[361.5,257.6],[370.1,257.5],[367.4,300.6],[339.7,298.9],[354.6,278.8],[361.5,257]],density:10},{id:"green-32",pts:[[359.4,83.2],[373.6,103.8],[369.1,164.7],[361.1,164.2],[352.9,127.3],[359.4,83.8]],density:10},{id:"green-33",pts:[[-16.2,-166.3],[46.9,-186.5],[45.7,-157.5],[14.8,-148.9],[-32.3,-156.8],[-16.2,-166.3]],density:10},{id:"green-34",pts:[[-387.5,219.8],[-354.6,219.6],[-352,256.7],[-387.1,256.9],[-387.5,220]],density:10},{id:"green-35",pts:[[-406.7,-114.6],[-368.7,-154.3],[-366.1,-176.8],[-334.5,-198],[-300.4,-185.5],[-273.6,-198.1],[-254.1,-234.7],[-229.3,-247.8],[-228.3,-268.9],[-292.8,-268.1],[-322.7,-256.8],[-319.3,-271.8],[-263.2,-306.9],[-234.5,-340.9],[-234.8,-368.4],[-144.4,-368.2],[-141.7,-243.2],[-215.7,-242.2],[-215.2,-183.3],[-274.9,-177.8],[-317.8,-160.8],[-374.3,-110.3],[-390.7,-81],[-409.5,-101.6],[-406.5,-113.7]],density:10},{id:"green-36",pts:[[-429.9,-293.6],[-400.3,-313.6],[-342,-315.2],[-326.9,-319],[-318.3,-337.7],[-318.5,-382.9],[-298,-388.1],[-271.3,-385.9],[-260.1,-371],[-258.4,-356],[-262.8,-335.5],[-290.4,-313.1],[-325.6,-295.3],[-343.7,-273.8],[-386.7,-270.2],[-416.8,-270.3],[-423.2,-286.6],[-429.5,-294.7]],density:10},{id:"green-37",pts:[[-482.6,-280],[-482.5,-242.4],[-478.8,-224.7],[-464.4,-224.3],[-491.4,-170.5],[-499.3,-155.3],[-538.3,-154.5],[-532.1,-227.1],[-530.6,-253.1],[-484,-281.3]],density:10},{id:"green-38",pts:[[279.9,71.4],[331.2,50.7],[352.6,73.8],[274.1,75.3],[279.9,70]],density:10},{id:"green-39",pts:[[182.9,-216.5],[210.9,-213.7],[212.7,-148.7],[180.6,-177.9],[181.6,-216.5]],density:10},{id:"green-40",pts:[[25.8,-214.9],[162,-216.6],[162.8,-191.9],[124,-209.1],[64,-210.3],[19.1,-194.8],[25.7,-217]],density:10},{id:"green-41",pts:[[-318.4,-415.9],[-247.8,-520.6],[-209.9,-572.3],[-147.7,-598],[-124.9,-594.2],[-127,-544.1],[-139.5,-487.9],[-254.6,-480.9],[-263.2,-440.3],[-264.2,-403.2],[-319.3,-409],[-318.6,-415.9]],density:10},{id:"green-42",pts:[[-104.8,-519.1],[-4.6,-521.7],[-3.1,-391.6],[-114.9,-388.8],[-116,-481.2],[-105.6,-519.4]],density:10},{id:"green-43",pts:[[28.9,-369.2],[162.8,-371.1],[161.3,-310.9],[121.9,-308.4],[120.7,-349],[27.2,-347.5],[29,-371.8]],density:10},{id:"green-44",pts:[[99.5,-479.2],[126.6,-480],[126.2,-456.9],[99.5,-459.5],[99,-480.2]],density:10},{id:"green-45",pts:[[114.1,426.1],[50.1,426],[50.1,450.2],[113.6,452]],density:15},{id:"green-46",pts:[[74.3,352],[94.9,352.2],[94.9,378.7],[72.4,380.1]],density:80},{id:"green-47",pts:[[-150.8,64.6],[-151.5,28.2],[-137.2,28.5],[-135.7,49.8],[-129,59.8],[-122.7,62.9],[-139.7,63.4],[-152.1,66]],density:20},{id:"green-48",pts:[[-313.1,45.2],[-314,36.9],[-332.9,36.6],[-328.6,42.3],[-312.8,45.6]],density:60},{id:"green-49",pts:[[-95.4,-62.5],[-62.2,-61.4],[-62.9,-54.3],[-94.5,-54.4],[-96.6,-63.1]],density:60},{id:"green-50",pts:[[-40.8,-63],[-8.1,-61.6],[-9,-56.1]],density:60}],beds:[{x:-487.2,z:-.6,shape:"round",len:27.1,wid:7.2,h:1,rot:0,type:"grass",pn:20,ps:1.4,name:"",id:"bed-1"},{x:-409.9,z:-.2,shape:"round",len:27.1,wid:7.2,h:1,rot:0,type:"grass",pn:20,ps:1.4,name:"",id:"bed-2"},{x:-448.4,z:-.4,shape:"round",len:27.1,wid:7.2,h:1,rot:0,type:"grass",pn:20,ps:1.4,name:"",id:"bed-3"},{x:-158,z:-29.6,shape:"round",len:42.1,wid:7.2,h:1,rot:0,type:"grass",pn:20,ps:1.4,name:"",id:"bed-4"},{x:-162.9,z:-66.3,shape:"round",len:34,wid:7.2,h:1,rot:0,type:"grass",pn:20,ps:1.4,name:"",id:"bed-5"},{x:-141.3,z:-57.9,shape:"round",len:22.7,wid:7.2,h:1,rot:90,type:"grass",pn:20,ps:1.4,name:"",id:"bed-6"},{x:136.4,z:116.2,shape:"rect",len:10,wid:4,h:.7,rot:90,type:"grass",pn:14,ps:1,name:"",id:"bed-7"}],trees:[{x:-391.7,z:-71.3,s:1.3,t:1},{x:-396,z:-77.5,s:1.3,t:1},{x:-499.8,z:-21.1,s:1.3,t:1},{x:-512.8,z:-20.4,s:1.3,t:1},{x:-397.7,z:27,s:1.3,t:1},{x:-397.1,z:-48.1,s:1.3,t:1},{x:-482.4,z:19.8,s:1.3,t:1},{x:-499.1,z:19.5,s:1.3,t:1},{x:-278.2,z:31.1,s:1.3,t:1},{x:-275.3,z:41.2,s:1.3,t:1},{x:-275.3,z:36.6,s:1.3,t:1},{x:-279,z:44,s:1.3,t:1},{x:-330,z:57.2,s:1.3,t:1},{x:-319.5,z:63.1,s:1.3,t:1},{x:-326.9,z:66,s:1.3,t:1},{x:-355.6,z:-38.9,s:1.3,t:1},{x:-350,z:-75.4,s:1.3,t:1},{x:-483,z:-20.9,s:1.3,t:1},{x:-324.7,z:-133.9,s:1.3,t:1},{x:-322.3,z:-113.3,s:1.3,t:1},{x:-203.5,z:69,s:1.3,t:1},{x:-209.2,z:70.4,s:1.3,t:1},{x:-129.3,z:71.3,s:1.3,t:1},{x:-112.8,z:72.2,s:1.3,t:1},{x:-119.9,z:70.8,s:1.3,t:1},{x:-104.4,z:-33.3,s:1.3,t:1},{x:-61.8,z:-123.9,s:1.3,t:1},{x:-66.4,z:-123.4,s:1.3,t:1},{x:49.1,z:-147,s:1.3,t:1},{x:43.7,z:-145.5,s:1.3,t:1},{x:-68.3,z:-217.9,s:1.3,t:1},{x:-68,z:-211.5,s:1.3,t:1},{x:29.5,z:-231.3,s:1.3,t:1},{x:82.7,z:-94.4,s:1.3,t:1},{x:76.5,z:-91.6,s:1.3,t:1},{x:-80.9,z:191.5,s:1.3,t:1},{x:-103.6,z:195.4,s:1.3,t:1},{x:-101,z:195,s:1.3,t:1},{x:-103,z:145.9,s:1.3,t:1},{x:-111.6,z:112,s:1.3,t:1},{x:-106.8,z:150.7,s:1.3,t:1},{x:-104.4,z:155.6,s:1.3,t:1},{x:-250.7,z:249.2,s:1.3,t:1},{x:-254.4,z:251.9,s:1.3,t:1},{x:-520.6,z:41.5,s:1.3,t:1},{x:-512.2,z:20.2,s:1.3,t:1},{x:-467.9,z:-231.8,s:1.3,t:1},{x:-474.8,z:-239.5,s:1.3,t:1},{x:-471.4,z:-251.8,s:1.3,t:1},{x:-375.1,z:-256.4,s:1.3,t:1},{x:25.7,z:-270.5,s:1.3,t:1},{x:80.9,z:-275.7,s:1.3,t:1},{x:74.4,z:-268.2,s:1.3,t:1},{x:109.2,z:-275.8,s:1.3,t:1},{x:152,z:-277.7,s:1.3,t:1},{x:253.5,z:-284.6,s:1.3,t:1},{x:196.3,z:-280.6,s:1.3,t:1},{x:202.1,z:-287.5,s:1.3,t:1},{x:-31.8,z:-143.3,s:1.3,t:1},{x:-11,z:-142.6,s:1.3,t:1},{x:-13.6,z:-147.2,s:1.3,t:1},{x:-85.1,z:-109.2,s:1.3,t:1},{x:-81.3,z:-113.3,s:1.3,t:1},{x:-229,z:-93.9,s:1.3,t:1},{x:-235.9,z:-93.4,s:1.3,t:1},{x:-267,z:-112.5,s:1.3,t:1},{x:-201.8,z:-68.2,s:1.3,t:1},{x:93.5,z:279.2,s:2,t:1},{x:116.8,z:264,s:2.7,t:1},{x:-6.6,z:154,s:1.3,t:1},{x:-5.3,z:169.2,s:1.3,t:1},{x:-5.8,z:114,s:1.3,t:1},{x:7.2,z:88.4,s:1.3,t:1},{x:69,z:-71,s:1.3,t:1},{x:87.7,z:-66,s:1.3,t:1},{x:83.1,z:-231.6,s:1.3,t:1},{x:152.7,z:-224.3,s:1.3,t:1},{x:154.4,z:-213.4,s:1.3,t:1},{x:91.1,z:-159.4,s:1.3,t:1},{x:101.7,z:-154.1,s:1.3,t:1},{x:121.1,z:-177.7,s:1.3,t:1},{x:26.6,z:-120.6,s:1.3,t:1},{x:-1.9,z:-124.3,s:1.3,t:1},{x:-24.3,z:-120.9,s:1.3,t:1},{x:-54.8,z:-85.9,s:1.3,t:1},{x:-110.9,z:-90.8,s:1.3,t:1},{x:-113.5,z:-207.6,s:1.3,t:1},{x:-173.2,z:-29.1,s:1.3,t:1},{x:-227.7,z:-41.7,s:1.3,t:1},{x:-272.4,z:94.6,s:1.3,t:1},{x:-256.7,z:94.7,s:1.3,t:1},{x:-271.4,z:72.5,s:1.3,t:1},{x:-365.6,z:-32.5,s:1.3,t:1},{x:-338.5,z:104.6,s:1.3,t:1},{x:-517.8,z:-151.5,s:1.3,t:1},{x:-530.4,z:-146,s:1.3,t:1},{x:-98.7,z:-222.3,s:1.3,t:1},{x:-13.7,z:-262.1,s:1.3,t:1},{x:81.5,z:347.4,s:1.3,t:1},{x:89.3,z:347.2,s:1.3,t:1},{x:49,z:335.3,s:1.3,t:1},{x:-283.6,z:262.3,s:1.3,t:1},{x:-347.6,z:183.3,s:1.3,t:1},{x:-353.7,z:196,s:1.3,t:1},{x:-504.8,z:224.2,s:1.3,t:1},{x:-504.7,z:241.6,s:1.3,t:1},{x:-406.6,z:72.3,s:1.3,t:1},{x:343.1,z:9,s:1.3,t:1},{x:334.2,z:-43.3,s:1.3,t:1},{x:305.4,z:-51.6,s:1.3,t:1},{x:316.6,z:-120.8,s:1.3,t:1},{x:288.8,z:-225.1,s:1.3,t:1},{x:278.2,z:-221.6,s:1.3,t:1},{x:307.9,z:-227.7,s:1.3,t:1},{x:264.3,z:-217.4,s:1.3,t:1},{x:244.1,z:-242.4,s:1.3,t:1},{x:247.3,z:-224,s:1.3,t:1},{x:184.4,z:-241.9,s:1.3,t:1},{x:188.1,z:-285.8,s:1.3,t:1},{x:184,z:-178.4,s:1.3,t:1},{x:177.2,z:-158,s:1.3,t:1},{x:205.7,z:-110.8,s:1.3,t:1},{x:232.6,z:-83.4,s:1.3,t:1},{x:228.8,z:-58.4,s:1.3,t:1},{x:143.8,z:-107.1,s:1.3,t:1},{x:175,z:-114.7,s:1.3,t:1},{x:81.4,z:-215.7,s:1.3,t:1},{x:-36.1,z:-165,s:1.3,t:1},{x:-87.3,z:-164.7,s:1.3,t:1},{x:-123.4,z:-132.7,s:1.3,t:1},{x:-124.9,z:-108,s:1.3,t:1},{x:-136,z:-155.9,s:1.3,t:1},{x:-139.8,z:-203.7,s:1.3,t:1},{x:-137.3,z:-245.2,s:1.3,t:1},{x:-138.7,z:-290.9,s:1.3,t:1},{x:-136,z:-332.4,s:1.3,t:1},{x:-137.6,z:-359.3,s:1.3,t:1},{x:-111.8,z:-367,s:1.3,t:1},{x:-115.5,z:-257.2,s:1.3,t:1},{x:-6.5,z:-324.6,s:1.3,t:1},{x:-5.7,z:-365.9,s:1.3,t:1},{x:-59.8,z:-367.7,s:1.3,t:1},{x:-89.4,z:-363.5,s:1.3,t:1},{x:-29.4,z:-365.4,s:1.3,t:1},{x:17.8,z:-305.4,s:1.3,t:1},{x:16.4,z:-340.5,s:1.3,t:1},{x:17.6,z:-363.1,s:1.3,t:1},{x:59.3,z:-302.4,s:1.3,t:1},{x:109,z:-299.3,s:1.3,t:1},{x:161.8,z:-302.9,s:1.3,t:1},{x:163.8,z:-247.7,s:1.3,t:1},{x:232.5,z:-143.5,s:1.3,t:1},{x:271,z:-143.5,s:1.3,t:1},{x:53.4,z:387.4,s:1.3,t:1},{x:152.1,z:461.1,s:1.3,t:1},{x:151.2,z:505.1,s:1.3,t:1},{x:130.9,z:414,s:1.3,t:1},{x:171.2,z:385.7,s:1.3,t:1},{x:173,z:342.3,s:1.3,t:1},{x:173.6,z:280.1,s:1.3,t:1},{x:175.2,z:295.2,s:1.3,t:1},{x:150.8,z:309.9,s:1.3,t:1},{x:151.6,z:337.7,s:1.3,t:1},{x:-441.5,z:-.5,s:1.3,t:2},{x:-403.2,z:-.5,s:1.3,t:2},{x:-403.8,z:-33,s:1.3,t:2},{x:-490.4,z:-.8,s:1.3,t:2},{x:-450.5,z:-.4,s:1.3,t:2},{x:-400.5,z:-38.3,s:1.3,t:2},{x:-481.3,z:-.6,s:1.3,t:2},{x:-496.2,z:-1,s:1.3,t:2},{x:-74.3,z:667,s:1.3,t:2},{x:-50,z:666.1,s:1.3,t:2},{x:-68.4,z:665.9,s:1.3,t:2},{x:-61.6,z:666.6,s:1.3,t:2},{x:-53.8,z:665.7,s:1.3,t:2},{x:-257.8,z:-115.4,s:1.3,t:2},{x:-265.3,z:-115,s:1.3,t:2},{x:-272.9,z:-111.8,s:1.3,t:2},{x:-279.9,z:-113,s:1.3,t:2},{x:-287.1,z:-112.2,s:1.3,t:2},{x:-320.8,z:-116.2,s:1.3,t:2},{x:-322.6,z:-136,s:1.3,t:2},{x:-356.4,z:-43.1,s:1.3,t:2},{x:-359.5,z:-72.1,s:1.3,t:2},{x:-334,z:55.3,s:1.3,t:2},{x:-320.1,z:64.8,s:1.3,t:2},{x:-328.9,z:61.1,s:1.3,t:2},{x:521.3,z:235,s:1.3,t:2},{x:518.3,z:229.2,s:1.3,t:2},{x:439.6,z:156.9,s:1.3,t:2},{x:436.9,z:152.9,s:1.3,t:2},{x:392.8,z:135.8,s:1.3,t:2},{x:397.6,z:136.1,s:1.3,t:2},{x:402.8,z:136.3,s:1.3,t:2},{x:406.9,z:134.5,s:1.3,t:2},{x:131.9,z:355,s:1.3,t:2},{x:50,z:347.9,s:1.3,t:1},{x:49.5,z:360.9,s:1.3,t:1},{x:50.4,z:371.3,s:1.3,t:1},{x:78.2,z:308.4,s:1.3,t:1},{x:62.1,z:299.5,s:1.3,t:1},{x:302.2,z:540.7,s:1.3,t:1},{x:322.5,z:541.1,s:1.3,t:1},{x:279.8,z:540.3,s:1.3,t:1},{x:255.9,z:573.9,s:1.3,t:1},{x:275.7,z:577.9,s:1.3,t:1},{x:296.2,z:577.8,s:1.3,t:1},{x:311.5,z:573.3,s:1.3,t:1},{x:161.1,z:592.4,s:1.3,t:1},{x:189.1,z:597.3,s:1.3,t:1},{x:176.1,z:595.6,s:1.3,t:1},{x:213.9,z:596.2,s:1.3,t:1},{x:228.2,z:592.2,s:1.3,t:1},{x:352,z:581,s:1.3,t:1},{x:369.8,z:582.2,s:1.3,t:1},{x:388.7,z:578.2,s:1.3,t:1},{x:403.8,z:579.5,s:1.3,t:1},{x:420.2,z:546.7,s:1.3,t:1},{x:412.5,z:548.8,s:1.3,t:1},{x:429.8,z:542.7,s:1.3,t:1},{x:445.7,z:581.6,s:1.3,t:1},{x:459.5,z:582.3,s:1.3,t:1},{x:483.9,z:581.1,s:1.3,t:1},{x:490.5,z:583.2,s:1.3,t:1},{x:505.1,z:583,s:1.3,t:1},{x:514.2,z:581.1,s:1.3,t:1},{x:513.8,z:547.1,s:1.3,t:1},{x:485.1,z:548.6,s:1.3,t:1},{x:-398.3,z:34.8,s:1.3,t:0},{x:-398.8,z:50.5,s:1.3,t:0},{x:-398.4,z:74.2,s:1.3,t:0},{x:-396.3,z:96.6,s:1.3,t:0},{x:-396.2,z:109.3,s:1.3,t:0},{x:-396.3,z:137.1,s:1.3,t:0},{x:-398.7,z:161.1,s:1.3,t:0},{x:-403,z:184.1,s:1.3,t:0},{x:-405.4,z:219.5,s:1.3,t:0},{x:-404.1,z:200.2,s:1.3,t:0},{x:-410.7,z:248.3,s:1.3,t:0},{x:-407.2,z:232.6,s:1.3,t:0},{x:-412.8,z:282.6,s:1.3,t:0},{x:-412.1,z:266.3,s:1.3,t:0},{x:-411.7,z:316.1,s:1.3,t:0},{x:-413.1,z:331.2,s:1.3,t:0},{x:-412,z:356.1,s:1.3,t:0},{x:-416,z:373.4,s:1.3,t:0},{x:-412.3,z:411,s:1.3,t:0},{x:-409.5,z:430.6,s:1.3,t:0},{x:-406.1,z:450.4,s:1.3,t:0},{x:-245.6,z:119.1,s:1.3,t:0},{x:-397.9,z:494.4,s:1.3,t:0},{x:-378.4,z:529.4,s:1.3,t:0},{x:-365.4,z:544.5,s:1.3,t:0},{x:-345.8,z:570.2,s:1.3,t:0},{x:-295.8,z:614.6,s:1.3,t:0},{x:-203.9,z:654.1,s:1.3,t:0},{x:-83,z:642.4,s:1.3,t:2},{x:-87.6,z:644.4,s:1.3,t:2},{x:-98.5,z:643.6,s:1.3,t:2},{x:-93.3,z:643.4,s:1.3,t:2},{x:-102.8,z:642.9,s:1.3,t:2},{x:-111,z:643.7,s:1.3,t:2},{x:-116.2,z:643.9,s:1.3,t:2},{x:-122,z:643.4,s:1.3,t:2},{x:-131.3,z:644.5,s:1.3,t:2},{x:-138.8,z:643.7,s:1.3,t:2},{x:-148.3,z:642,s:1.3,t:2},{x:-160.6,z:642,s:1.3,t:2},{x:-33.7,z:644.3,s:1.3,t:2},{x:-16.3,z:642.7,s:1.3,t:2},{x:-24.9,z:644.1,s:1.3,t:2},{x:-9.8,z:642.7,s:1.3,t:2},{x:1.3,z:645.3,s:1.3,t:2},{x:15,z:642.9,s:1.3,t:2},{x:26.2,z:641.3,s:1.3,t:2},{x:34,z:641.5,s:1.3,t:2},{x:10.2,z:642.1,s:1.3,t:2},{x:168.7,z:600.3,s:1.3,t:2},{x:224.5,z:600.4,s:1.3,t:2},{x:209.1,z:602.6,s:1.3,t:2},{x:236.4,z:590.5,s:1.3,t:2},{x:261.4,z:580.8,s:1.3,t:2},{x:282.3,z:576.2,s:1.3,t:2},{x:304.8,z:578.4,s:1.3,t:2},{x:198.9,z:312.4,s:1.3,t:2},{x:174.5,z:504.7,s:1.3,t:2},{x:176.9,z:516.4,s:1.3,t:2},{x:199.8,z:521.2,s:1.3,t:2},{x:196,z:530.3,s:1.3,t:2},{x:219.1,z:528.8,s:1.3,t:2},{x:177.3,z:532.9,s:1.3,t:2},{x:238.7,z:523.4,s:1.3,t:2},{x:245.6,z:268.5,s:1.3,t:2},{x:239.1,z:275.8,s:1.3,t:2},{x:256.5,z:284.3,s:1.3,t:2},{x:417.8,z:421.1,s:1.3,t:2},{x:415.3,z:436.8,s:1.3,t:2},{x:421.2,z:442.2,s:1.3,t:2},{x:420.1,z:470.4,s:1.3,t:2},{x:422.3,z:486.7,s:1.3,t:2},{x:416.5,z:490.9,s:1.3,t:2},{x:373.6,z:492.4,s:1.3,t:2},{x:352.2,z:496.1,s:1.3,t:2},{x:347.4,z:511.4,s:1.3,t:2},{x:424.6,z:551.1,s:1.3,t:2},{x:429.7,z:573.5,s:1.3,t:2},{x:379.4,z:580.5,s:1.3,t:2},{x:357.8,z:579.5,s:1.3,t:2},{x:335.1,z:575.1,s:1.3,t:2},{x:426.9,z:639.8,s:1.3,t:2},{x:444.4,z:634.1,s:1.3,t:2},{x:445.1,z:612.4,s:1.3,t:2},{x:486.1,z:637.4,s:1.3,t:2},{x:533.9,z:634,s:1.3,t:2},{x:530,z:603.1,s:1.3,t:2},{x:522.5,z:514.9,s:1.3,t:2},{x:526.6,z:512.9,s:1.3,t:2},{x:527.9,z:576.7,s:1.3,t:2},{x:524.5,z:580.5,s:1.3,t:2},{x:519,z:414.6,s:1.3,t:2},{x:516.8,z:419,s:1.3,t:2},{x:174.6,z:555.6,s:1.3,t:2},{x:165,z:559.5,s:1.3,t:2},{x:186.5,z:525,s:1.3,t:2},{x:159.8,z:576.9,s:1.3,t:2},{x:151,z:587.7,s:1.3,t:2},{x:-462.1,z:414.5,s:1.3,t:2},{x:-461.9,z:430.5,s:1.3,t:2},{x:-457.4,z:420.4,s:1.3,t:2},{x:-408.9,z:125.7,s:1.3,t:2},{x:-408.2,z:104.1,s:1.3,t:2},{x:-404.5,z:141.8,s:1.3,t:2},{x:-408.1,z:153,s:1.3,t:2},{x:-410.5,z:212.5,s:1.3,t:2},{x:-413.6,z:225.3,s:1.3,t:2},{x:-415.2,z:255.3,s:1.3,t:2},{x:-416,z:269.5,s:1.3,t:2},{x:-419.6,z:364.1,s:1.3,t:2},{x:-436,z:370,s:1.3,t:2},{x:-414,z:415.9,s:1.3,t:2},{x:-409.6,z:449.4,s:1.3,t:2},{x:-66,z:-85.2,s:1.3,t:2},{x:-77.6,z:-81,s:1.3,t:2},{x:-84.3,z:-84.3,s:1.3,t:2},{x:20.2,z:72,s:1.3,t:2},{x:10.8,z:69.8,s:1.3,t:2},{x:8.5,z:80.9,s:1.3,t:2},{x:28.6,z:80.7,s:1.3,t:2},{x:-3.8,z:-355.6,s:1.3,t:4},{x:83.6,z:365.7,s:1.3,t:2},{x:88.5,z:371.8,s:1.3,t:2},{x:88.7,z:361.7,s:1.3,t:2},{x:80.6,z:355.9,s:1.3,t:2},{x:85.4,z:353,s:1.3,t:2},{x:78.2,z:359.8,s:1.3,t:2},{x:80,z:367.8,s:1.3,t:2},{x:82.1,z:372.8,s:1.3,t:2},{x:92.2,z:375.7,s:1.3,t:2},{x:171,z:324.6,s:1.3,t:1},{x:151.7,z:270.8,s:1.3,t:1},{x:159.6,z:244.1,s:1.3,t:1},{x:-415.7,z:-.2,s:1.3,t:2},{x:-457,z:-.3,s:1.3,t:2},{x:-162.5,z:-29.6,s:1.3,t:1},{x:-152.5,z:-29.8,s:1.3,t:1},{x:-142.8,z:-29.8,s:1.3,t:1},{x:-141.3,z:-51.2,s:1.9,t:4},{x:-175.6,z:-67.1,s:1.9,t:4},{x:-167.9,z:-67,s:1.9,t:4},{x:-160.8,z:-67.1,s:1.9,t:4},{x:-154.4,z:-66.9,s:1.9,t:4},{x:-118.2,z:-114.7,s:1.9,t:4},{x:102.8,z:246.6,s:2,t:4},{x:82.8,z:245.1,s:2,t:1},{x:116.2,z:246.9,s:2,t:1},{x:136.3,z:115.5,s:1.5,t:4}],gates:[{id:"gate-south",name:"南门",x:-66.3,z:696.8},{id:"gate-west",name:"西门",x:-540.3,z:-1.4},{id:"gate-north",name:"北门",x:-107.6,z:-587.7}],landmarks:[{id:"statue",name:"聂耳雕像",x:-6,z:-.8,type:"statue"},{id:"hill",name:"观物山",x:-75,z:324.5,type:"hill"},{id:"nie-ear-square",name:"聂耳广场",type:"square",x:-54.3,z:-4.5,w:89.5,d:97.3,rot:0}]};var Ue=(i,e=document)=>e.querySelector(i),ci=(i,e=document)=>Array.from(e.querySelectorAll(i)),Z=i=>String(i!=null?i:"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ih={cover:"一园洋浦 · 昆明学院校园交互志",overview:"初见昆明学院 · 一园洋浦",map:"漫游洋浦 · 立体校园沙盘",colleges:"问学昆院 · 二十个教学单位",archive:"昆院风物 · 校情档案",method:"资料与猜测 · 一园洋浦"},Zo=[{id:"intro",label:"学校简介",en:"PROFILE",no:"01"},{id:"leaders",label:"现任领导",en:"LEADERSHIP",no:"02"},{id:"identity",label:"学校标识",en:"IDENTITY",no:"03"},{id:"map",label:"校园地图",en:"CAMPUS MAP",no:"04"},{id:"location",label:"校园位置",en:"LOCATION",no:"05"},{id:"scenery",label:"校园风光",en:"SCENERY",no:"06"}],Th={academic:"#537a65",culture:"#b08349",sports:"#2f7f7e",living:"#a77a55",service:"#7d806a",landmark:"#5a9290"},Yo=["academic","sports","culture","living","service","landmark"],G0=["library","boya","bouxue","gym-main","stadium-main","nie-ear-square","lake-tingxin","music"],J={header:Ue("#siteHeader"),main:Ue("#main-content"),views:ci(".view"),enterButton:Ue("#enterButton"),overview:Ue("#view-overview"),waitingPanel:Ue("#waitingPanel"),waitingCopy:Ue("#waitingPanel .waiting-copy"),waitingProgress:Ue(".waiting-progress"),choices:Ue("#choices"),skipWait:Ue("#skipWait"),mapWorkspace:Ue("#mapWorkspace"),mapSidebar:Ue("#mapSidebar"),mobilePanelBtn:Ue("#mobilePanelBtn"),sidebarClose:Ue("#sidebarClose"),sidebarScrim:Ue("#sidebarScrim"),mapSearch:Ue("#mapSearch"),layerToggles:Ue("#layerToggles"),labelToggle:Ue("#labelToggle"),categoryChips:Ue("#categoryChips"),mapDirectory:Ue("#mapDirectory"),directoryCount:Ue("#directoryCount"),directoryEmpty:Ue("#directoryEmpty"),mapStage:Ue("#mapStage"),mapCanvas:Ue("#mapCanvas"),mapLabels:Ue("#mapLabels"),mapLoading:Ue("#mapLoading"),detailPanel:Ue("#detailPanel"),detailContent:Ue("#detailContent"),stageHint:Ue("#stageHint"),compassArrow:Ue("#compassArrow"),zoomIn:Ue("#zoomIn"),zoomOut:Ue("#zoomOut"),resetView:Ue("#resetView"),collegeGrid:Ue("#collegeGrid"),collegeLegend:Ue("#collegeLegend"),archiveTabs:Ue("#archiveTabs"),archiveContent:Ue("#archiveContent"),methodSummary:Ue("#methodSummary"),methodContent:Ue("#methodContent"),collegeReader:Ue("#collegeReader"),readerInner:Ue("#readerInner"),lightbox:Ue("#lightbox"),lightboxImg:Ue("#lightboxImg"),lightboxCaption:Ue("#lightboxCaption"),lightboxIndex:Ue("#lightboxIndex"),lightboxPrev:Ue("#lightboxPrev"),lightboxNext:Ue("#lightboxNext"),liveRegion:Ue("#liveRegion")},Ph,Lh,Q={view:null,selectedId:null,selectedCollege:null,readerReturnId:null,archiveTab:"intro",lightboxIndex:0,overviewRevealed:!1,choiceTimer:0,choiceWaitMs:5200,sidebarOpen:!1,mapScene:null,mapScenePromise:null,mapError:!1,flatFallback:!1,pendingSelect:null,directoryFilter:"all",searchQuery:"",compassTimer:0,reducedMotion:(Lh=(Ph=window.matchMedia)==null?void 0:Ph.call(window,"(prefers-reduced-motion: reduce)").matches)!=null?Lh:!1},ut=null,li=[];function V0(){try{ut=Eh,li=r1()}catch(i){console.error("校园数据加载失败：",i),ut=null,li=[]}}function Jo(i){J.liveRegion&&(J.liveRegion.textContent="",window.setTimeout(()=>{J.liveRegion.textContent=i},30))}function dn(i,e={}){let t=`#/${i}`;i==="colleges"&&e.college&&(t+=`/${encodeURIComponent(e.college)}`),i==="archive"&&(t+=`/${e.tab||Q.archiveTab||"intro"}`),e.building&&(Q.pendingSelect=e.building),location.hash===t?jo():location.hash=t}function jo(){let e=location.hash.replace(/^#\/?/,"").replace(/\/+$/,"").split("/").filter(Boolean),t=e[0]||"cover";Ih[t]||(t="cover");let n=e[1]?decodeURIComponent(e[1]):"";W0(t,n)}function W0(i,e=""){var s;let t=Q.view,n=!!Q.selectedCollege;if(t==="map"&&i!=="map"&&((s=Q.mapScene)==null||s.setActive(!1),Rs(),kh()),i!=="colleges"&&Q.selectedCollege&&Ah(),J.views.forEach(r=>{r.hidden=r.dataset.view!==i}),J.header.hidden=i==="cover",document.body.dataset.view=i,Q.view=i,document.title=Ih[i],X0(i),i==="cover"){window.scrollTo(0,0);return}if(i==="overview"){t!=="overview"&&window.scrollTo(0,0),$0();return}if(i==="map"){window.scrollTo(0,0),f1(e);return}if(i==="colleges"){t!=="colleges"&&window.scrollTo(0,0),e&&aa[e]?J0(e):Ah({restoreFocus:n&&t==="colleges"&&!e});return}if(i==="archive"){let r=Zo.some(a=>a.id===e);Nh(r?e:Q.archiveTab||"intro"),t!=="archive"&&window.scrollTo(0,0);return}i==="method"&&t!=="method"&&window.scrollTo(0,0)}function X0(i){ci(".primary-nav [data-nav]").forEach(e=>{let t=e.dataset.nav===i;e.classList.toggle("is-current",t),t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")})}function $0(){if(Q.overviewRevealed){J.overview.classList.remove("is-waiting"),J.overview.classList.add("is-revealed"),J.choices.removeAttribute("inert"),J.choices.setAttribute("aria-hidden","false"),J.waitingPanel.hidden=!0;return}if(J.overview.classList.add("is-waiting"),J.overview.classList.remove("is-revealed"),J.waitingPanel.hidden=!1,J.choices.setAttribute("inert",""),J.choices.setAttribute("aria-hidden","true"),!Q.choiceTimer){Q.choiceWaitMs=Q.reducedMotion?1800:5200,J.waitingProgress.style.setProperty("--wait-ms",`${Q.choiceWaitMs}ms`);let i=J.waitingProgress.querySelector("i");i&&(i.style.animation="none",i.offsetWidth,i.style.animation=""),Q.choiceTimer=window.setTimeout(Dh,Q.choiceWaitMs)}}function Dh(){Q.choiceTimer&&(window.clearTimeout(Q.choiceTimer),Q.choiceTimer=0),!Q.overviewRevealed&&(Q.overviewRevealed=!0,J.overview.classList.remove("is-waiting"),J.overview.classList.add("is-revealed"),J.waitingPanel.hidden=!0,J.choices.removeAttribute("inert"),J.choices.setAttribute("aria-hidden","false"),Jo("入口已出现：可以选择漫游洋浦，或问学昆院。"))}function q0(){J.collegeLegend.innerHTML=Object.values(Ds).map(i=>`<span style="--field:${i.color}"><i></i>${Z(i.full)}</span>`).join(""),J.collegeGrid.innerHTML=ln.map(i=>{let e=Ds[i.group];return`
      <button
        class="college-card"
        type="button"
        data-college="${Z(i.id)}"
        style="--field:${e.color}"
        aria-label="查看${Z(i.name)}的师资力量与办学历史"
      >
        <span class="college-card__top">
          <span class="college-card__no">${Z(i.no)}</span>
          <span class="college-card__field">${Z(e.label)}</span>
        </span>
        <span class="college-card__motif" aria-hidden="true">${Z(i.motif)}</span>
        <span class="college-card__name">${Z(i.name)}</span>
        ${i.alias?`<span class="college-card__alias">${Z(i.alias)}</span>`:""}
        <span class="college-card__more">读师资与沿革 <span aria-hidden="true">↗</span></span>
      </button>
    `}).join("")}function Y0(i){let e=i.faculty.stats||[];return e.length?`
    <div class="metric-grid">
      ${e.map(t=>`
          <div class="metric">
            <span class="metric__value">${Z(t.value)}<small>${Z(t.unit||"")}</small></span>
            <span class="metric__label">${Z(t.label)}</span>
          </div>
        `).join("")}
    </div>
  `:`
      <div class="data-missing">
        <span>!</span>
        <p>官网当前简介未披露专任教师总数与职称结构。这里不填猜测数字，建议向学院办公室核实。</p>
      </div>
    `}function Z0(i){var d,p;let e=Ds[i.group],t=Tt[i.source],n=ln.findIndex(g=>g.id===i.id),s=ln[(n-1+ln.length)%ln.length],r=ln[(n+1)%ln.length],a=i.buildingId&&ut?ut.buildings.find(g=>g.id===i.buildingId):null,o=a?a.labelOverride||a.name.replace("（未命名单体）",""):"",l=Y0(i),c=(i.faculty.details||[]).map(g=>`<li>${Z(g)}</li>`).join(""),h=i.history.map(g=>`
      <li class="timeline__item">
        <span class="timeline__year">${Z(g.year)}</span>
        <div class="timeline__body">
          <h3>${Z(g.title)}</h3>
          <p>${Z(g.text)}</p>
        </div>
      </li>
    `).join(""),u=(i.highlights||[]).map(g=>`<li>${Z(g)}</li>`).join("");J.readerInner.innerHTML=`
    <div class="reader__bar">
      <button class="reader__back" type="button" data-action="close-reader">
        <span aria-hidden="true">←</span> 返回二十学院
      </button>
      <div class="reader__bar-mid">
        <span>学院图谱</span><i>·</i><b>${Z(i.no)} / 20</b>
      </div>
      <div class="reader__bar-nav">
        <button type="button" data-college="${Z(s.id)}" aria-label="上一所学院：${Z(s.name)}">
          <span aria-hidden="true">←</span> 上一所
        </button>
        <button type="button" data-college="${Z(r.id)}" aria-label="下一所学院：${Z(r.name)}">
          下一所 <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>

    <article class="reader__article" style="--field:${e.color}">
      <header class="reader__hero">
        <div class="reader__hero-copy">
          <p class="reader__eyebrow">
            <span>${Z(i.no)}</span>
            ${Z(e.full)} / SCHOOL PROFILE
          </p>
          <h1 id="readerTitle">${Z(i.name)}</h1>
          ${i.alias?`<p class="reader__alias">${Z(i.alias)}</p>`:""}
          <p class="reader__summary">${Z(i.summary)}</p>
        </div>
        <div class="reader__motif" aria-hidden="true">${Z(i.motif)}</div>
        <span class="reader__index" aria-hidden="true">${Z(i.no)}</span>
      </header>

      <div class="reader__layout">
        <main class="reader__main">
          <section class="profile-block profile-block--faculty" aria-labelledby="facultyTitle">
            <header class="profile-title">
              <span>01</span>
              <h2 id="facultyTitle">师资力量</h2>
              <small>FACULTY</small>
            </header>
            <p class="profile-lead">${Z(i.faculty.lead)}</p>
            ${l}
            ${c?`<ul class="profile-details">${c}</ul>`:""}
          </section>

          <section class="profile-block" aria-labelledby="historyTitle">
            <header class="profile-title">
              <span>02</span>
              <h2 id="historyTitle">办学历史</h2>
              <small>HISTORY</small>
            </header>
            <ol class="timeline">${h}</ol>
          </section>
        </main>

        <aside class="reader__aside">
          <section class="aside-card">
            <span class="aside-card__kicker">PROGRAMMES</span>
            <h2>专业与学位</h2>
            ${(d=i.programs)!=null&&d.length?`
              <div class="aside-tags">
                ${i.programs.map(g=>`<span>${Z(g)}</span>`).join("")}
              </div>`:""}
            ${i.programsNote?`<p class="aside-note">${Z(i.programsNote)}</p>`:""}
            ${(p=i.degrees)!=null&&p.length?`
              <h3>研究生培养</h3>
              <ul class="aside-degrees">
                ${i.degrees.map(g=>`<li>${Z(g)}</li>`).join("")}
              </ul>`:""}
          </section>

          ${u?`
            <section class="aside-card aside-card--warm">
              <span class="aside-card__kicker">THREE THINGS TO REMEMBER</span>
              <h2>可以记住的三件事</h2>
              <ul class="aside-highlights">${u}</ul>
            </section>`:""}

          <section class="aside-card aside-card--building">
            <span class="aside-card__kicker">ON THE CAMPUS MAP</span>
            <h2>在校园哪里？</h2>
            ${a?`
              <button type="button" class="building-link" data-goto-building="${Z(a.id)}">
                <span class="building-link__icon" aria-hidden="true">◎</span>
                <span><small>官方数字地图标注</small><strong>${Z(o)}</strong></span>
                <span aria-hidden="true">↗</span>
              </button>
              <p class="aside-note">地图标签可能随用房调整而变化；以校方最新安排为准。</p>
            `:`
              <p class="aside-note">官方数字地图未给这所学院标注固定楼宇。继续教育学院以继续教育、教师培训与职业技能鉴定为主要职能。</p>
            `}
          </section>

          <section class="aside-card aside-card--source">
            <span class="aside-card__kicker">SOURCE</span>
            <h2>资料来源</h2>
            <a class="source-link" href="${Z(t.url)}" target="_blank" rel="noopener">
              ${Z(t.label)} <span aria-hidden="true">↗</span>
            </a>
            <p class="aside-note">官网页面日期：${Z(t.date)}<br />本页核对：${hi}。数字为该日期公开口径，可能随学院发展更新。</p>
          </section>
        </aside>
      </div>

      <footer class="reader__footer">
        <span>本页为官方资料的摘要整理，非学院官方页面。</span>
        <button type="button" data-nav="method">查看“资料与猜测”说明 <span aria-hidden="true">↗</span></button>
      </footer>
    </article>
  `}function J0(i){let e=aa[i];if(!e)return;let t=!!Q.selectedCollege;Q.selectedCollege=i,Q.readerReturnId=i,Z0(e),J.collegeReader.hidden=!1,J.collegeReader.scrollTop=0,document.body.classList.add("reader-open"),J.header.inert=!0,J.main.inert=!0,t?J.collegeReader.scrollTop=0:(Q.readerFocusBefore=document.activeElement,window.setTimeout(()=>{var n;(n=Ue(".reader__back",J.readerInner))==null||n.focus({preventScroll:!0})},60)),Jo(`已打开${e.name}：师资力量与办学历史。`)}function Ah({restoreFocus:i=!0}={}){if(!Q.selectedCollege&&J.collegeReader.hidden)return;let e=Q.selectedCollege||Q.readerReturnId;Q.selectedCollege=null,J.collegeReader.hidden=!0,document.body.classList.remove("reader-open"),J.header.inert=!1,J.main.inert=!1,J.readerInner.innerHTML="",i&&e&&window.setTimeout(()=>{let t=document.querySelector(`.college-card[data-college="${CSS.escape(e)}"]`);t==null||t.focus({preventScroll:!0})},50)}function zh(){J.archiveTabs.innerHTML=Zo.map(i=>`
      <button type="button" role="tab" id="tab-${i.id}" data-archive-tab="${i.id}" aria-selected="false" aria-controls="archiveContent">
        <span>${i.no}</span>
        <strong>${Z(i.label)}</strong>
        <small>${i.en}</small>
      </button>
    `).join("")}function Uh(i){return[...new Set(i)].filter(e=>Tt[e]).map(e=>`<a class="source-pill" href="${Z(Tt[e].url)}" target="_blank" rel="noopener" title="${Z(Tt[e].note||"")}">${Z(Tt[e].label)} <span aria-hidden="true">↗</span></a>`).join("")}function j0(){return`
    <div class="archive-intro">
      <div class="archive-intro__copy">
        <span class="section-kicker">学校简介 · PROFILE</span>
        <h2>昆院，从 1903 年走来。</h2>
        <p class="archive-p">${Z(Bt.lead)}</p>
        <p class="archive-p">${Z(Bt.body)}</p>
        <blockquote>
          <span>“</span>
          <p>明德至善，知行利物。</p>
          <cite>— 昆明学院校训</cite>
        </blockquote>
        <div class="source-row">
          <a href="${Z(Tt.school.url)}" target="_blank" rel="noopener">昆明学院官网 · 学校简介 ↗</a>
          <span>本页核对 ${hi}</span>
        </div>
      </div>
      <figure class="archive-intro__figure">
        <img src="./assets/photos/library.jpg" alt="晚霞中的昆明学院图书馆" loading="lazy" />
        <figcaption>图书馆 · 官方数字孪生地图实景图</figcaption>
      </figure>
    </div>
    <div class="archive-facts">
      ${Bt.facts.map(([i,e])=>`<div><span>${Z(i)}</span><strong>${Z(e)}</strong></div>`).join("")}
    </div>
    <div class="archive-section-head">
      <span>办学历程</span>
      <small>MILESTONES</small>
    </div>
    <ol class="archive-timeline">
      ${Bt.timeline.map(i=>`
        <li>
          <span>${Z(i.year)}</span>
          <div><h3>${Z(i.title)}</h3><p>${Z(i.text)}</p></div>
        </li>`).join("")}
    </ol>
  `}function K0(){return`
    <div class="archive-lead-row">
      <div>
        <span class="section-kicker">现任领导 · LEADERSHIP</span>
        <h2>今天，谁与昆院同行。</h2>
      </div>
      <p>名单照录昆明学院官网《现任领导》页面。页面未标注更新日期，本页核对时间为 ${hi}；如有调整，请以校方最新页面为准。</p>
    </div>
    <div class="leader-grid">
      ${Bt.leaders.map((i,e)=>`
        <article class="leader-card">
          <span class="leader-card__no">${String(e+1).padStart(2,"0")}</span>
          <h3>${Z(i.role)}</h3>
          <p>${i.names.map(t=>`<strong>${Z(t)}</strong>`).join("<i>·</i>")}</p>
        </article>`).join("")}
    </div>
    <div class="source-row">
      <a href="${Z(Tt.leaders.url)}" target="_blank" rel="noopener">昆明学院官网 · 现任领导 ↗</a>
      <span>页面未标注更新日期 · 核对于 ${hi}</span>
    </div>
  `}function Q0(){return`
    <div class="identity-layout">
      <figure class="identity-mark">
        <span class="identity-mark__halo" aria-hidden="true"></span>
        <img src="${Z(Bt.identity.image)}" alt="${Z(Bt.identity.alt)}" loading="lazy" />
        <figcaption>昆明学院校标 · 官网《学校标识》</figcaption>
      </figure>
      <div class="identity-copy">
        <span class="section-kicker">学校标识 · IDENTITY</span>
        <h2>展开的书，<br />汇合的圆弧。</h2>
        ${Bt.identity.paragraphs.map(i=>`<p class="archive-p">${Z(i)}</p>`).join("")}
        <div class="identity-motto">
          <small>校训 / MOTTO</small>
          <strong>明德至善<i>·</i>知行利物</strong>
        </div>
        <div class="source-row">
          <a href="${Z(Tt.identity.url)}" target="_blank" rel="noopener">昆明学院官网 · 学校标识 ↗</a>
        </div>
      </div>
    </div>
  `}function e1(){return`
    <div class="archive-map-card">
      <div class="archive-map-card__copy">
        <span class="section-kicker">校园地图 · CAMPUS MAP</span>
        <h2>从一张二维图，<br />走进一座立体校园。</h2>
        <p class="archive-p">本页的 3D 沙盘以昆明学院官方“数字孪生地图 v1.0.25”的公开楼名、坐标、平面尺度与朝向为依据，选取 82 栋具名建筑及湖泊、运动场、道路与主要地标，重新进行示意建模。</p>
        <div class="archive-map-actions">
          <button class="button button--dark" type="button" data-nav="map">进入 3D 校园沙盘 <span aria-hidden="true">→</span></button>
          <a class="button button--ghost" href="${Z(Tt.map.url)}" target="_blank" rel="noopener">打开官方数字孪生地图 <span aria-hidden="true">↗</span></a>
        </div>
        <p class="archive-small">模型细节、植被与水面效果为示意；楼栋内部的构造、逐栋年份等请看“资料与猜测”。</p>
      </div>
      <figure class="archive-map-card__figure">
        <img src="./assets/photos/borrowed.jpg" alt="蓝天下的博雅楼，官方实景照片" loading="lazy" />
        <figcaption>博雅楼 · 官方数字孪生地图提供实景图</figcaption>
      </figure>
    </div>
    <div class="map-layer-list">
      <div><b>建筑群</b><span>82 栋具名楼宇 + 南、西、北门与雕像</span></div>
      <div><b>水系</b><span>听心湖、润心湖及 4 处未命名水景</span></div>
      <div><b>运动场</b><span>2 处田径场、21 片室外篮球场、6 片网球场、4 片示意排球场</span></div>
      <div><b>道路</b><span>55 段校园道路与步道（走向、宽度据官方地图）</span></div>
      <div><b>绿化</b><span>50 块绿地、7 处绿篱/花境、377 个树木点位</span></div>
    </div>
  `}function t1(){return`
    <div class="location-card">
      <div class="location-card__pin" aria-hidden="true"><span></span></div>
      <span class="section-kicker">校园位置 · LOCATION</span>
      <h2>昆明经济技术开发区<br />浦新路 2 号</h2>
      <p>${Z(Bt.address)} · 邮编 ${Z(Bt.postal)}</p>
      <div class="location-card__coords">
        <span>昆明 · 经开区</span><span>浦新路 2 号</span><em>春城</em>
      </div>
    </div>
    <div class="archive-section-head">
      <span>到校路线</span>
      <small>GETTING HERE</small>
    </div>
    <div class="travel-list">
      ${Bt.travel.map((i,e)=>`
        <article class="travel-item">
          <span class="travel-item__no">${String(e+1).padStart(2,"0")}</span>
          <h3>${Z(i.from)}</h3>
          <p>${Z(i.text)}</p>
        </article>`).join("")}
    </div>
    <p class="archive-small archive-note">${Z(Bt.travelNote)}</p>
    <div class="source-row">
      <a href="${Z(Tt.location.url)}" target="_blank" rel="noopener">昆明学院官网 · 校园位置 ↗</a>
    </div>
  `}function n1(){return`
    <div class="archive-lead-row archive-lead-row--scenery">
      <div>
        <span class="section-kicker">校园风光 · SCENERY</span>
        <h2>四时之景，<br />都在这一园里。</h2>
      </div>
      <p>以下 11 幅照片均来自昆明学院官网《校园风光》栏目，图题照录。点击任意一张可放大观看。</p>
    </div>
    <div class="gallery">
      ${ui.map((i,e)=>`
        <button class="gallery-item gallery-item--${e+1}" type="button" data-gallery-index="${e}" aria-label="放大查看：${Z(i.title)}">
          <img src="${Z(i.src)}" alt="${Z(i.alt)}" loading="lazy" />
          <span class="gallery-item__caption">
            <em>${String(e+1).padStart(2,"0")}</em>
            <strong>${Z(i.title)}</strong>
          </span>
        </button>`).join("")}
    </div>
    <div class="source-row">
      <a href="${Z(Tt.scenery.url)}" target="_blank" rel="noopener">昆明学院官网 · 校园风光 ↗</a>
      <span>图片已保存至本地用于本原型展示</span>
    </div>
  `}function Nh(i){let t=Zo.some(s=>s.id===i)?i:"intro";Q.archiveTab=t,J.archiveTabs.children.length||zh(),ci("#archiveTabs [data-archive-tab]").forEach(s=>{let r=s.dataset.archiveTab===t;s.classList.toggle("is-active",r),s.setAttribute("aria-selected",String(r)),s.tabIndex=r?0:-1});let n={intro:j0,leaders:K0,identity:Q0,map:e1,location:t1,scenery:n1}[t];J.archiveContent.innerHTML=n(),J.archiveContent.scrollTop=0}function i1(){zh(),Nh("intro")}function As(i){Q.lightboxIndex=(i+ui.length)%ui.length;let e=ui[Q.lightboxIndex];J.lightboxImg.src=e.src,J.lightboxImg.alt=e.alt,J.lightboxCaption.textContent=e.title,J.lightboxIndex.textContent=`${String(Q.lightboxIndex+1).padStart(2,"0")} / ${String(ui.length).padStart(2,"0")}`,J.lightbox.hidden=!1,document.body.classList.add("lightbox-open"),J.header.inert=!0,J.main.inert=!0,window.setTimeout(()=>{var t;return(t=Ue(".lightbox__close",J.lightbox))==null?void 0:t.focus({preventScroll:!0})},40)}function Oh(){J.lightbox.hidden=!0,document.body.classList.remove("lightbox-open"),J.header.inert=!1,J.main.inert=!1;let i=Q.lightboxIndex;window.setTimeout(()=>{var e;(e=document.querySelector(`[data-gallery-index="${i}"]`))==null||e.focus({preventScroll:!0})},40)}function s1(){J.methodSummary.innerHTML=`
    <div><strong>${En.verified.length}</strong><span>组官方可核资料</span></div>
    <i></i>
    <div><strong>${En.inferred.length}</strong><span>项示意推断</span></div>
    <i></i>
    <div><strong>${En.todo.length}</strong><span>项待校方确认</span></div>
  `;let i=En.verified.map((r,a)=>`
      <article class="method-item method-item--verified">
        <span class="method-item__no">${String(a+1).padStart(2,"0")}</span>
        <div>
          <h3>${Z(r.title)}</h3>
          <p>${Z(r.text)}</p>
          ${r.source?`<a href="${Z(Tt[r.source].url)}" target="_blank" rel="noopener">${Z(Tt[r.source].label)} ↗</a>`:""}
        </div>
      </article>`).join(""),e=En.inferred.map((r,a)=>`
      <article class="method-item method-item--inferred">
        <span class="method-item__no">${String(a+1).padStart(2,"0")}</span>
        <div>
          <h3>${Z(r.title)}</h3>
          <p>${Z(r.text)}</p>
        </div>
      </article>`).join(""),t=En.todo.map(r=>`<li>${Z(r)}</li>`).join(""),n=Object.entries(Tt).filter(([,r])=>!r.type).map(([r,a])=>`
      <li>
        <span>${Z(a.label)}</span>
        <a href="${Z(a.url)}" target="_blank" rel="noopener">${Z(a.url.replace(/^https?:\/\//,""))} ↗</a>
        <p>${Z(a.note||"")}</p>
      </li>`).join(""),s=Object.entries(Tt).filter(([,r])=>r.type==="college").map(([,r])=>`<a href="${Z(r.url)}" target="_blank" rel="noopener">${Z(r.label)} <small>${Z(r.date||"")}</small> ↗</a>`).join("");J.methodContent.innerHTML=`
    <div class="method-columns">
      <section class="method-section method-section--verified" aria-labelledby="verifiedTitle">
        <header class="method-section__head">
          <span class="method-seal" aria-hidden="true">核</span>
          <div><small>VERIFIED FROM OFFICIAL SOURCES</small><h2 id="verifiedTitle">已经核过的</h2></div>
        </header>
        <div class="method-list">${i}</div>
      </section>
      <section class="method-section method-section--inferred" aria-labelledby="inferredTitle">
        <header class="method-section__head">
          <span class="method-seal" aria-hidden="true">拟</span>
          <div><small>SCHEMATIC / INFERRED — PLEASE CONFIRM</small><h2 id="inferredTitle">我猜的与设计化的</h2></div>
        </header>
        <div class="method-list">${e}</div>
      </section>
    </div>

    <section class="method-todo" aria-labelledby="todoTitle">
      <div class="method-todo__head">
        <div>
          <span class="mini-kicker">OPEN QUESTIONS FOR CAMPUS STAFF</span>
          <h2 id="todoTitle">想请校方确认的 <em>${En.todo.length}</em> 件事</h2>
        </div>
        <p>这些地方我不会擅自补成“事实”。如果校方或你愿意补充资料，这个原型就能从“示意”升级为“可核”。</p>
      </div>
      <ol class="todo-list">${t}</ol>
    </section>

    <section class="method-sources" aria-labelledby="sourcesTitle">
      <header>
        <div>
          <span class="mini-kicker">SOURCES / 资料出处</span>
          <h2 id="sourcesTitle">所有主要来源，都可以点开核对。</h2>
        </div>
        <span>资料核对日期 ${hi}</span>
      </header>
      <ul class="source-table">${n}</ul>
      <details class="college-source-details">
        <summary>学院师资与历史来源 · ${Object.values(Tt).filter(r=>r.type==="college").length} 项 <span>展开</span></summary>
        <div class="college-source-list">${s}</div>
      </details>
    </section>
  `}function Ko(i){return i.labelOverride||i.name.replace("（未命名单体）","")}function r1(){if(!ut)return[];let i=ut.buildings.map(s=>{let r=Ko(s),a=s.category,o=s.dep||Jt[a];return{id:s.id,type:"building",name:r,category:a,categoryLabel:Jt[a]||"校园建筑",sub:s.dep||Jt[a]||"校园建筑",terms:`${r} ${s.name} ${s.dep||""} ${Jt[a]||""}`.toLowerCase(),color:Th[a]||"#537a65"}}),e=cl.map(s=>{let r=Ki[s.id]||{},a=r.category||"landmark";return{id:s.id,type:"facility",name:s.name,category:a,categoryLabel:Jt[a]||"校园地标",sub:Jt[a]||"校园地标",terms:`${s.name} ${r.name||""} ${r.kicker||""} ${Jt[a]||""}`.toLowerCase(),color:Th[a]||"#5a9290",warn:s.id==="volleyball-courts"}}),t=[...i,...e],n=new Map(G0.map((s,r)=>[s,r]));return t.sort((s,r)=>{let a=n.has(s.id)?n.get(s.id):99,o=n.has(r.id)?n.get(r.id):99;if(a!==o)return a-o;let l=Yo.indexOf(s.category),c=Yo.indexOf(r.category);return l!==c?l-c:s.name.localeCompare(r.name,"zh-Hans-CN")}),t}function Rh(){if(!li.length){J.categoryChips.innerHTML="";return}let i={};for(let t of li)i[t.category]=(i[t.category]||0)+1;let e=[{id:"all",label:"全部",count:li.length},...Yo.map(t=>({id:t,label:Jt[t],count:i[t]||0}))];J.categoryChips.innerHTML=e.map(t=>`
      <button type="button" data-category-filter="${t.id}" aria-pressed="${Q.directoryFilter===t.id}">
        ${Z(t.label)}<span>${t.count}</span>
      </button>`).join("")}function Qr(){if(!li.length){J.directoryEmpty.hidden=!1,J.directoryEmpty.textContent=ut?"没有找到对应地点。":"校园几何数据未能载入；请通过本地服务器打开本页面，或查看页面底部的说明。",J.mapDirectory.innerHTML="",J.directoryCount.textContent="—";return}let i=Q.searchQuery.trim().toLowerCase(),e=li.filter(t=>{let n=Q.directoryFilter==="all"||t.category===Q.directoryFilter,s=!i||t.terms.includes(i);return n&&s});J.directoryCount.textContent=String(e.length).padStart(2,"0"),J.directoryEmpty.hidden=e.length>0,J.mapDirectory.innerHTML=e.map(t=>`
      <button class="dir-item${t.id===Q.selectedId?" is-active":""}" type="button" data-entity="${Z(t.id)}" style="--dot:${t.color}">
        <span class="dir-item__dot" aria-hidden="true"></span>
        <span class="dir-item__copy">
          <strong>${Z(t.name)}</strong>
          <small>${Z(t.sub)}</small>
        </span>
        ${t.warn?'<span class="dir-item__flag">位置待核</span>':""}
        <span class="dir-item__arrow" aria-hidden="true">↗</span>
      </button>`).join("")}function Fh(){ci(".dir-item",J.mapDirectory).forEach(i=>{i.classList.toggle("is-active",i.dataset.entity===Q.selectedId)})}function a1(){Rh(),Qr(),J.categoryChips.addEventListener("click",i=>{let e=i.target.closest("[data-category-filter]");e&&(Q.directoryFilter=e.dataset.categoryFilter,Rh(),Qr())}),J.mapSearch.addEventListener("input",()=>{Q.searchQuery=J.mapSearch.value,Qr()}),J.mapSearch.addEventListener("keydown",i=>{if(i.key==="Enter"){let e=J.mapDirectory.querySelector(".dir-item");e&&(i.preventDefault(),e.click())}}),J.layerToggles.addEventListener("click",i=>{var s,r;let e=i.target.closest("[data-layer]");if(!e)return;let t=e.getAttribute("aria-checked")!=="true";e.setAttribute("aria-checked",String(t));let n=e.dataset.layer;n==="labels"?(J.mapLabels.classList.toggle("is-hidden",!t),(s=Q.mapScene)==null||s.setLabelsVisible(t)):(r=Q.mapScene)==null||r.setLayer(n,t)})}function o1(i){return i.roofType==="gable"?Math.min(7.2,Math.max(2.8,Math.min(i.w,i.d)*.17)):i.roofType==="diag"?Math.min(5.5,Math.max(2.4,Math.min(i.w,i.d)*.12)):0}function l1(i){return .86+Math.max(7.5,i.h*1.4)+o1(i)+9+(i.id==="boya"?4:0)}function Ch(i){let e=i.reduce((t,n)=>[t[0]+n[0],t[1]+n[1]],[0,0]);return[e[0]/i.length,e[1]/i.length]}function c1(){if(!ut)return[];let i=[],e=r=>ut.buildings.find(a=>a.id===r),t=(r,a,o,l,c={})=>{let h=e(r);h&&i.push({id:r,text:a,x:h.x,y:l1(h),z:h.z,minZoom:o,priority:l,layer:"buildings",...c})};t("library","图书馆",.88,1),t("boya","博雅楼",.88,2),t("bouxue","博学楼",.9,3),t("gym-main","综合馆",.9,4),t("music","音乐楼",1.22,18),t("art","美术楼",1.22,19),t("medical","医学楼",1.28,20),t("agriculture","农学楼",1.28,21),t("boshi-3","博识楼 3 幢",1.42,28),t("weizhen-2","惟真楼 2 幢",1.42,29),t("weishi-1","惟实楼 1 幢",1.42,30),t("weixing-1","惟行楼 1 幢",1.42,31),t("bowen-1","博文楼 1 幢",1.42,32),t("student-apartment","学生公寓",1.52,34),t("runze-10","润泽苑",1.52,35),t("chengming-5","澄明苑",1.52,36);let n=ut.lakes.find(r=>r.id==="lake-tingxin"),s=ut.lakes.find(r=>r.id==="lake-runxin");if(n){let r=Ch(n.pts);i.push({id:"lake-tingxin",text:"听心湖",x:r[0],y:7,z:r[1],minZoom:.88,priority:6,layer:"water"})}if(s){let r=Ch(s.pts);i.push({id:"lake-runxin",text:"润心湖",x:r[0],y:7,z:r[1],minZoom:1.25,priority:17,layer:"water"})}return i.push({id:"nie-ear-square",text:"聂耳广场",x:-54.3,y:8,z:-4.5,minZoom:.92,priority:5,layer:"sports"},{id:"stadium-main",text:"田径运动场",x:304.7,y:10,z:205.8,minZoom:.88,priority:7,layer:"sports"},{id:"basketball-courts",text:"室外篮球场",x:305,y:8,z:319,minZoom:.93,priority:22,layer:"sports"},{id:"volleyball-courts",text:"排球场 · 示意",x:234,y:10,z:97.5,minZoom:.95,priority:40,layer:"sports",warn:!0},{id:"stadium-south",text:"南侧田径场",x:220.2,y:10,z:452,minZoom:1.8,priority:41,layer:"sports"},{id:"gate-south",text:"南门",x:-66.3,y:20,z:696.8,minZoom:1.2,priority:23,layer:"buildings"},{id:"gate-west",text:"西门",x:-540.3,y:20,z:-1.4,minZoom:1.72,priority:42,layer:"buildings"},{id:"gate-north",text:"北门",x:-107.6,y:20,z:-587.7,minZoom:1.72,priority:43,layer:"buildings"},{id:"hill",text:"观物山",x:-75,y:44,z:324.5,minZoom:1.74,priority:44,layer:"greens"},{id:"statue",text:"聂耳雕像",x:-6,y:31,z:-.8,minZoom:1.9,priority:45,layer:"buildings"}),i}function Qo(i){var e;Q.sidebarOpen=i,J.mapWorkspace.classList.toggle("sidebar-open",i),(e=J.mobilePanelBtn)==null||e.setAttribute("aria-expanded",String(i)),J.sidebarScrim.tabIndex=i?0:-1}function Rs(){Qo(!1)}function Kr(i){return i.map(([e,t])=>`${Math.round(e*10)/10},${Math.round(t*10)/10}`).join(" ")}function Ji(i,e,t=0){return`translate(${i} ${e})${t?` rotate(${t})`:""}`}function h1(){if(!ut)return"";let i=ut,e=["#a8bd91","#9fb789","#b0c399","#9aaf87","#abc091"],t=[];t.push(`<polygon class="flat-boundary" points="${Kr(i.boundary)}"></polygon>`),i.greens.forEach((r,a)=>{r.pts.length<3||t.push(`<polygon class="flat-green" fill="${e[a%e.length]}" points="${Kr(r.pts)}"></polygon>`)}),i.lakes.forEach(r=>{let a=r.named?` data-entity="${r.id}" tabindex="0" role="button" aria-label="${Z(r.name)}"`:"";t.push(`<polygon class="flat-water${r.named?" flat-interactive":""}"${a} fill="#4c968d" points="${Kr(r.pts)}"></polygon>`)}),i.roads.forEach(r=>{t.push(`<polyline class="flat-road flat-road--${r.kind}" points="${Kr(r.pts)}" stroke-width="${r.w}"></polyline>`)}),i.tracks.forEach(r=>{r.kind==="stadium"?t.push(`
        <g class="flat-sport flat-interactive" data-entity="${r.id}" tabindex="0" role="button" aria-label="田径运动场" transform="${Ji(r.x,r.z,r.rot||0)}">
          <rect x="${-r.w/2}" y="${-r.d/2}" width="${r.w}" height="${r.d}" rx="${r.d*.46}" fill="#b45b4d"></rect>
          <rect x="${-r.w/2+13}" y="${-r.d/2+13}" width="${r.w-26}" height="${r.d-26}" rx="${r.d*.39}" fill="#89a975"></rect>
          <path d="M0 ${-r.d/2+28}V${r.d/2-28}" stroke="#f7f1df" stroke-width="1.6" fill="none"></path>
          <circle r="${r.d*.14}" fill="none" stroke="#f7f1df" stroke-width="1.6"></circle>
        </g>`):r.kind==="basket"?t.push(`<rect class="flat-court" x="${-r.w/2}" y="${-r.d/2}" width="${r.w}" height="${r.d}" rx="1.4" fill="#3f7e87" transform="${Ji(r.x,r.z,r.rot||0)}"></rect>`):r.kind==="tennis"&&t.push(`<rect class="flat-court" x="${-r.w/2}" y="${-r.d/2}" width="${r.w}" height="${r.d}" rx="1" fill="#a5624f" transform="${Ji(r.x,r.z,r.rot||0)}"></rect>`)}),i.volleyball.forEach(r=>{t.push(`<rect class="flat-court flat-court--guess" x="${-r.w/2}" y="${-r.d/2}" width="${r.w}" height="${r.d}" rx="1.4" fill="#3e8982" stroke="#f0d294" stroke-width="2" stroke-dasharray="5 4" transform="${Ji(r.x,r.z,r.rot||0)}"></rect>`)});let n=i.tracks.find(r=>r.kind==="plaza");return n&&t.push(`<g class="flat-plaza flat-interactive" data-entity="nie-ear-square" tabindex="0" role="button" aria-label="聂耳广场" transform="${Ji(n.x,n.z,n.rot||0)}">
      <rect x="${-n.w/2}" y="${-n.d/2}" width="${n.w}" height="${n.d}" rx="3" fill="#d9ccb4" stroke="#f2ead7" stroke-width="1.7"></rect>
      <circle r="27" fill="none" stroke="#9b8062" stroke-width="1.5" opacity=".62"></circle>
      <circle r="9" fill="#bb8f61" opacity=".62"></circle>
    </g>`),i.buildings.forEach(r=>{let a=Ko(r),o=r.shape==="round",l=r.category==="living"?"#d9ccb4":r.roof||"#a9b4ac",c=o?`<ellipse cx="${r.x}" cy="${r.z}" rx="${r.w/2}" ry="${r.d/2}" fill="${l}"></ellipse>`:`<g transform="${Ji(r.x,r.z,r.rot||0)}"><rect x="${-r.w/2}" y="${-r.d/2}" width="${r.w}" height="${r.d}" rx="1.4" fill="${l}"></rect></g>`;t.push(`<g class="flat-building" data-entity="${r.id}" tabindex="0" role="button" aria-label="${Z(a)}"><title>${Z(a)}</title>${c}</g>`)}),t.push(`<g class="flat-landmark flat-interactive" data-entity="hill" tabindex="0" role="button" aria-label="观物山">
    <ellipse cx="-75" cy="324.5" rx="49" ry="43" fill="#9fb386" stroke="#849b73" stroke-width="1.6"></ellipse>
    <ellipse cx="-75" cy="324.5" rx="24" ry="21" fill="#b9c7a1" opacity=".78"></ellipse>
  </g>`),t.push(`<g class="flat-landmark flat-interactive" data-entity="statue" tabindex="0" role="button" aria-label="聂耳雕像">
    <circle cx="-6" cy="-0.8" r="6.4" fill="#9d5a42" stroke="#f1e2c3" stroke-width="2"></circle>
  </g>`),i.gates.forEach(r=>{t.push(`<g class="flat-landmark flat-interactive" data-entity="${r.id}" tabindex="0" role="button" aria-label="${Z(r.name)}">
      <rect x="${r.x-13}" y="${r.z-5}" width="26" height="10" rx="2" fill="#395f52"></rect>
      <circle cx="${r.x-10}" cy="${r.z}" r="4.4" fill="#d7c7a8"></circle>
      <circle cx="${r.x+10}" cy="${r.z}" r="4.4" fill="#d7c7a8"></circle>
    </g>`)}),[["图书馆",-55,145],["博雅楼",-60,480],["博学楼",-421,-270],["综合馆",497,310],["田径运动场",305,178],["听心湖",202,-36],["聂耳广场",-54,-32]].forEach(([r,a,o])=>{t.push(`<text class="flat-label" x="${a}" y="${o}" text-anchor="middle">${r}</text>`)}),`<div class="flat-map" aria-label="昆明学院洋浦校区二维示意图"><svg viewBox="-590 -660 1180 1415" role="group" aria-label="昆明学院洋浦校区二维示意图，建筑与地标可点击"><g role="presentation">${t.join("")}</g></svg></div>`}function el(){Q.flatFallback&&ci("[data-entity]",J.mapCanvas).forEach(i=>{i.classList.toggle("is-selected",i.dataset.entity===Q.selectedId)})}function u1(i){if(Q.flatFallback=!0,J.mapStage.classList.add("is-flat-fallback"),J.mapWorkspace.classList.add("is-flat-fallback"),J.mapLabels.hidden=!0,J.mapLoading.hidden=!0,J.mapCanvas.removeAttribute("aria-hidden"),!ut)return;J.mapCanvas.innerHTML='<div class="flat-map-notice" role="status"><b>2D 兼容模式</b><span>当前浏览器未启用 WebGL，已自动切换为二维校园示意图；建筑仍可点击查看资料。</span></div>'+h1();let e=J.mapStage.querySelector(".stage-tag");e&&(e.innerHTML='<span class="stage-tag__dot"></span>YANGPU / 2D COMPATIBILITY MAP'),ci("[data-entity]",J.mapCanvas).forEach(t=>{t.addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Cs(t.dataset.entity,{source:"canvas",focus:!1}))})}),el(),console.warn("3D 沙盘不可用，已启用 2D 兼容地图：",i)}async function d1(){if(Q.mapScene)return Q.mapScene;if(Q.mapError)throw new Error("地图场景此前初始化失败");return Q.mapScenePromise||(Q.mapScenePromise=new Promise((i,e)=>{window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{try{if(!ut)throw new Error("校园几何数据未成功载入");let t=c1(),n=new jr({container:J.mapCanvas,labelLayer:J.mapLabels,data:ut,labels:t,onSelect:(s,r)=>{if(!s){r==="canvas"&&Ps();return}Cs(s,{source:r==="label"?"label":"canvas",focus:!0})},onHover:()=>{}});Q.mapScene=n;for(let s of ci("[data-layer]",J.layerToggles)){let r=s.getAttribute("aria-checked")==="true",a=s.dataset.layer;a==="labels"?(n.setLabelsVisible(r),J.mapLabels.classList.toggle("is-hidden",!r)):r||n.setLayer(a,!1)}J.mapLoading.hidden=!0,n.resize(),i(n)}catch(t){Q.mapError=!0,e(t)}})})}),Q.mapScenePromise.catch(i=>{console.error("3D 沙盘初始化失败：",i),u1(i)})),Q.mapScenePromise}async function f1(i=""){if(i&&!Q.pendingSelect){let e=ut==null?void 0:ut.buildings.some(n=>n.id===i),t=!!Ki[i];(e||t)&&(Q.pendingSelect=i)}try{let e=await d1();if(Q.view!=="map")return;if(e.setActive(!0),e.resize(),p1(),Q.pendingSelect){let t=Q.pendingSelect;Q.pendingSelect=null,Cs(t,{source:"route",focus:!0})}}catch(e){if(Q.view==="map"&&Q.pendingSelect){let t=Q.pendingSelect;Q.pendingSelect=null,Cs(t,{source:"route",focus:!1})}}}function p1(){kh();let i=()=>{var t,n,s;if(Q.view!=="map"||!Q.mapScene)return;let e=(s=(n=(t=Q.mapScene).getNorthAngle)==null?void 0:n.call(t))!=null?s:0;J.compassArrow&&(J.compassArrow.style.transform=`rotate(${e}deg)`)};i(),Q.compassTimer=window.setInterval(i,120)}function kh(){Q.compassTimer&&(window.clearInterval(Q.compassTimer),Q.compassTimer=0)}function m1(i){let e=ra[i]||ra.unknown;return`<span class="status-badge status-badge--${e.tone}" title="${Z(e.help)}">${Z(e.label)}</span>`}function ea(i,e,t,n,s="",r=""){return`
    <section class="fact-card ${r}">
      <header class="fact-card__head">
        <span class="fact-card__no">${i}</span>
        <h3>${Z(e)}</h3>
        ${m1(n)}
      </header>
      <p class="fact-card__text">${Z(t)}</p>
      ${s?`<p class="fact-card__note">${Z(s)}</p>`:""}
    </section>
  `}function g1(i){let e=ll(i),t=Ko(i),n=Jt[i.category]||"校园建筑",s=ln.find(l=>l.buildingId===i.id),r=e.nameNote,a=e.year,o=i.category==="academic"?"主要教学功能":"主要用途";return`
    <div class="detail-top">
      <span class="detail-type">${Z(n)} <i>/</i> ${Z(i.phase==="phase1"?"一期改扩建":i.phase==="phase2"?"二期改扩建":"校园建筑")}</span>
      <button class="detail-close" type="button" data-action="close-detail" aria-label="关闭地点详情">×</button>
    </div>
    <p class="detail-kicker">YANGPU · CAMPUS BUILDING</p>
    <h2 class="detail-title">${Z(t)}</h2>
    ${r?`<p class="detail-name-note">${Z(r)}</p>`:""}
    <div class="detail-tags">
      <span>${Z(n)}</span>
      ${i.dep?`<span>官方标签：${Z(i.dep)}</span>`:""}
      <span>${Z(i.phase==="phase1"?"一期项目清单":i.phase==="phase2"?"二期项目清单":"公开地图具名楼宇")}</span>
    </div>

    ${e.image?`
      <figure class="detail-figure">
        <img src="${Z(e.image)}" alt="${Z(t)}官方实景照片" loading="lazy" />
        <figcaption>${Z(e.imageCaption)}</figcaption>
      </figure>`:""}

    <div class="detail-intro-strip">
      <span class="detail-intro-strip__label">这座楼，先看这三件事</span>
      <div class="detail-intro-strip__line"></div>
      <span class="detail-intro-strip__note">事实与猜测分开标注</span>
    </div>

    ${ea("01","建筑构造",e.st.text,e.st.state,e.st.note)}
    ${ea("02","什么时候建造",a.label,a.state,a.note)}
    ${ea("03",o,e.fn.text,e.fn.state)}

    ${e.areaText?`
      <div class="detail-area">
        <span>基建档案</span>
        <p>${Z(e.areaText)}</p>
        <small>面积数字为官方改扩建项目公示口径，不是本页模型实测。</small>
      </div>`:""}

    ${e.st.state==="inferred"?`
      <div class="detail-schematic" aria-label="体量示意">
        <div class="detail-schematic__draw" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
        <div>
          <strong>重新绘制的体量，不是施工图</strong>
          <p>官方地图给出的平面尺度与高度被用来摆放体块；立面窗格、楼层分格与屋顶细节只是视觉表现。</p>
        </div>
      </div>`:""}

    <div class="detail-actions">
      <button class="button button--small button--ghost" type="button" data-action="refocus">
        <span aria-hidden="true">◎</span> 重新居中
      </button>
      ${s?`
        <button class="button button--small button--dark" type="button" data-nav="colleges" data-college="${Z(s.id)}">
          查看${Z(s.name)} <span aria-hidden="true">→</span>
        </button>`:""}
    </div>

    <div class="detail-sources">
      <span>资料来源</span>
      <div>${Uh(e.sourceIds)}</div>
    </div>

    <p class="detail-footnote">
      位置与平面外廓来自官方数字孪生地图；本页 3D 场景为示意重建。逐栋内部构造、具体年份等请点开“资料与猜测”查看边界，或以校方确认件为准。
    </p>
  `}function x1(i){return`
    <div class="detail-top">
      <span class="detail-type">${Z(Jt[i.category]||"校园地标")} <i>/</i> 场地与地标</span>
      <button class="detail-close" type="button" data-action="close-detail" aria-label="关闭地点详情">×</button>
    </div>
    <p class="detail-kicker">${Z(i.kicker||"YANGPU · LANDMARK")}</p>
    <h2 class="detail-title">${Z(i.name)}</h2>
    ${i.image?`
      <figure class="detail-figure">
        <img src="${Z(i.image)}" alt="${Z(i.name)}官方实景照片" loading="lazy" />
        <figcaption>${Z(i.imageCaption||"")}</figcaption>
      </figure>`:""}
    <p class="detail-lead">${Z(i.lead)}</p>
    ${(i.blocks||[]).map((e,t)=>ea(String(t+1).padStart(2,"0"),e.label,e.text,e.state)).join("")}
    <div class="detail-actions">
      <button class="button button--small button--ghost" type="button" data-action="refocus">
        <span aria-hidden="true">◎</span> 重新居中
      </button>
    </div>
    <div class="detail-sources">
      <span>资料来源</span>
      <div>${Uh(i.sourceIds||[])}</div>
    </div>
    <p class="detail-footnote">这是对官方公开地图与文字的示意性整理。户外场地的开放安排、现场标识和实际尺寸请以校方为准。</p>
  `}function y1(i){let e=ut==null?void 0:ut.buildings.find(n=>n.id===i);if(e)return g1(e);let t=Ki[i];return t?x1(t):""}function Cs(i,{source:e="directory",focus:t=!0}={}){var s;if(!i){Ps();return}if(!ut&&!Ki[i])return;let n=y1(i);n&&(Q.selectedId=i,J.detailContent.innerHTML=n,J.detailPanel.hidden=!1,J.detailPanel.scrollTop=0,J.mapWorkspace.classList.add("has-detail"),J.stageHint.classList.add("is-hidden"),(s=Q.mapScene)==null||s.setSelected(i),Q.flatFallback&&el(),Fh(),e==="directory"&&window.matchMedia("(max-width: 900px)").matches&&Qo(!1),window.requestAnimationFrame(()=>{var r;(r=Q.mapScene)==null||r.resize(),window.requestAnimationFrame(()=>{var a;Q.selectedId===i&&(t&&((a=Q.mapScene)==null||a.focusObject(i)),(e==="label"||e==="directory")&&J.detailPanel.focus({preventScroll:!0}))})}),i==="volleyball-courts"&&Jo("已打开排球场资料。注意：四片场地的位置为示意，待校方确认。"))}function Ps({restoreFocus:i=!1}={}){var t;if(!Q.selectedId&&J.detailPanel.hidden)return;let e=Q.selectedId;if(Q.selectedId=null,J.detailPanel.hidden=!0,J.mapWorkspace.classList.remove("has-detail"),J.detailContent.innerHTML="",J.stageHint.classList.remove("is-hidden"),(t=Q.mapScene)==null||t.setSelected(null),Q.flatFallback&&el(),Fh(),window.requestAnimationFrame(()=>{var n;return(n=Q.mapScene)==null?void 0:n.resize()}),i&&e){let n=J.mapDirectory.querySelector(`[data-entity="${CSS.escape(e)}"]`);n==null||n.focus({preventScroll:!0})}}function _1(){a1(),J.mobilePanelBtn.addEventListener("click",()=>Qo(!0)),J.sidebarClose.addEventListener("click",Rs),J.sidebarScrim.addEventListener("click",Rs),J.zoomIn.addEventListener("click",()=>{var i;return(i=Q.mapScene)==null?void 0:i.zoomBy(1.26)}),J.zoomOut.addEventListener("click",()=>{var i;return(i=Q.mapScene)==null?void 0:i.zoomBy(1/1.26)}),J.resetView.addEventListener("click",()=>{var i;(i=Q.mapScene)==null||i.resetView()})}function v1(i){return i instanceof Element?!!i.closest("input, textarea, select, [contenteditable='true']"):!1}function b1(i){var h,u;let e=i.target instanceof Element?i.target:null;if(!e)return;let t=e.closest("[data-nav]");if(t){i.preventDefault();let d=t.dataset.nav;if(d==="archive"){let p=t.dataset.archiveTab;dn("archive",{tab:p||Q.archiveTab||"intro"})}else d==="colleges"&&t.dataset.college?dn("colleges",{college:t.dataset.college}):dn(d);return}let n=e.closest("[data-archive-tab]:not([data-nav])");if(n){i.preventDefault(),dn("archive",{tab:n.dataset.archiveTab});return}let s=e.closest("[data-entity]");if(s){i.preventDefault(),Cs(s.dataset.entity,{source:"directory",focus:!0});return}let r=e.closest("[data-preset]");if(r){Q.selectedId&&Ps(),(h=Q.mapScene)==null||h.setPreset(r.dataset.preset);return}let a=e.closest("[data-gallery-index]");if(a){As(Number(a.dataset.galleryIndex));return}let o=e.closest("[data-goto-building]");if(o){i.preventDefault(),Q.pendingSelect=o.dataset.gotoBuilding,dn("map");return}let l=e.closest("[data-college]");if(l){Q.view!=="colleges"?dn("colleges",{college:l.dataset.college}):dn("colleges",{college:l.dataset.college});return}let c=e.closest("[data-action]");if(c){let d=c.dataset.action;d==="close-detail"?Ps({restoreFocus:!0}):d==="refocus"?Q.selectedId&&((u=Q.mapScene)==null||u.focusObject(Q.selectedId)):d==="close-reader"?dn("colleges"):d==="lightbox-close"&&Oh()}}function M1(i){if(!J.lightbox.hidden){i.key==="Escape"?(i.preventDefault(),Oh()):i.key==="ArrowLeft"?(i.preventDefault(),As(Q.lightboxIndex-1)):i.key==="ArrowRight"&&(i.preventDefault(),As(Q.lightboxIndex+1));return}if(i.key==="Escape"&&Q.selectedCollege){i.preventDefault(),dn("colleges");return}if(Q.view==="map"){if(i.key==="/"&&!v1(i.target)){i.preventDefault(),(Q.sidebarOpen||window.innerWidth>900)&&J.mapSearch.focus();return}if(i.key==="Escape"){if(document.activeElement===J.mapSearch&&J.mapSearch.value){J.mapSearch.value="",Q.searchQuery="",Qr();return}if(Q.selectedId){Ps({restoreFocus:!0});return}if(Q.sidebarOpen){Rs();return}}}}function S1(){J.enterButton.addEventListener("click",()=>{dn("overview")}),J.skipWait.addEventListener("click",Dh),document.addEventListener("click",b1),document.addEventListener("keydown",M1),window.addEventListener("hashchange",jo),J.lightboxPrev.addEventListener("click",()=>As(Q.lightboxIndex-1)),J.lightboxNext.addEventListener("click",()=>As(Q.lightboxIndex+1)),window.addEventListener("resize",()=>{window.innerWidth>900&&Q.sidebarOpen&&Rs()})}async function w1(){V0(),q0(),i1(),s1(),S1(),_1(),jo(),document.body.dataset.appReady="1",window.dispatchEvent(new CustomEvent("yangpu:ready"))}w1().catch(i=>{console.error("页面初始化失败：",i),document.body.insertAdjacentHTML("afterbegin",`<div class="boot-error">页面初始化失败：${Z(i.message||i)}。请刷新重试，或通过本地服务器打开。</div>`)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
