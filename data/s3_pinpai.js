window.EXAM_DATA = window.EXAM_DATA || {};
window.EXAM_DATA["pinpai"] = {
  id: "pinpai",
  name: "品牌与营销管理实务",
  shortName: "品牌与营销",
  code: "第3场 · 12/30 周三",
  color: "#0D9488",
  examMeta: {
    date: "2026-12-30",
    weekday: "周三",
    startTime: "2026-12-30T10:10:00+08:00",
    endTime: "2026-12-30T12:10:00+08:00",
    timeRange: "10:10 ~ 12:10",
    room: "1403",
    seat: "28",
    invigilators: "崔时敏 [主]、刘梅舒 [辅]",
    returnLoc: "4511",
    tags: ["纯背诵高分科", "29单选+14多选+11简答", "已补全标准答案"],
    notice: "老师发的是学生版无答案打印稿，本站已全部补齐教材标准答案、秒杀口诀与简答题交互挖空！本科目最适合用「刷题自测」把43道客观题刷到满分，再背11道简答题口诀！"
  },
  cheatSheet: {
    formulas: [
      { title: "STP 战略", formulaHtml: "S = 市场细分(Segmentation) → T = 目标市场选择(Targeting) → P = 市场定位(Positioning)", note: "顺序不能乱！" },
      { title: "市场三要素公式", formulaHtml: "市场 = 人口（有需要的人） + 购买力 + 购买意愿（欲望）", note: "多选10必考；需求 = 欲望 + 购买能力" },
      { title: "SWOT 分析", formulaHtml: "内部：S优势 / W劣势 &nbsp;|&nbsp; 外部：O机会 / T威胁", note: "多选9考老字号蜂花，认清内外部！" },
      { title: "产品三层次（简答6）", formulaHtml: "核心产品（基本效用） → 形式/有形产品（质量/包装/品牌） → 附加产品（售后/质保）", note: "单选25+多选5+简答6 三处联动考！" },
      { title: "4Ps 营销组合（简答7）", formulaHtml: "Product(产品) · Price(价格) · Place(渠道) · Promotion(促销)", note: "背熟中英文！" },
      { title: "PESTEL 宏观环境（简答4）", formulaHtml: "P政治 · E经济 · S社会文化 · T技术 · E自然环境 · L法律（+人口）", note: "竞争对手/供应商/顾客属于微观环境！" }
    ],
    traps: [
      "品牌 vs 商标：品牌是市场概念，商标是品牌中「经注册、受法律保护」的部分（法律概念）！",
      "品牌资产无关指标：产品的「当前库存量」（单选6与单选23重复出现，必考！）。",
      "推销观念适用于「供过于求」（不是供不应求！多选14的C项是典型坑！）。",
      "市场定位3要素（多选3 & 多选8联动）：洞察核心需求、区隔竞争对手、符合行业本质（不含维护自身利益）。",
      "市场细分有效标志：可衡量性、可进入性、可盈利性、可区分性/可行动性（不含「可改进性」）。"
    ],
    quickPairs: [
      { q: "调研过程首要环节", a: "明确调研问题与目标" },
      { q: "营销管理过程起点", a: "分析市场机会" },
      { q: "现代营销观念根本起点", a: "顾客需求" },
      { q: "新产品高价攫取最大利润", a: "撇脂定价（低价抢市场=渗透定价）" },
      { q: "9.99元/19.9元心理定价", a: "尾数定价" },
      { q: "母婴品牌推儿童护肤品", a: "品牌延伸" }
    ]
  },
  sections: [
    { id: "single", title: "一、单选题（29题 · 已补标准答案）" },
    { id: "multi", title: "二、多选题（14题 · 已补标准答案）" },
    { id: "short", title: "三、简答题（11题 · 口诀+挖空速背）" }
  ],
  items: [
    // 单选 1-29
    { id: "pp-s1", section: "single", qType: "single", num: "单选1",
      questionHtml: "下列<strong>不属于</strong>市场细分有效标志的是（　）。",
      options: ["A. 可区分性", "B. 可进入性", "C. 可盈利性", "D. 可改进性"],
      answer: "D", answerHtml: "<strong>D. 可改进性</strong>",
      memoryHook: "细分有效标志：可衡量、可进入、可盈利、可区分、可行动 — 没有「可改进性」！" },
    { id: "pp-s2", section: "single", qType: "single", num: "单选2",
      questionHtml: "下列关于品牌与商标关系的表述，正确的是（　）。",
      options: ["A. 品牌是法律概念，商标是市场概念", "B. 商标是品牌中经注册、受法律保护的部分", "C. 品牌与商标完全等同，可以相互替代", "D. 商标不具备识别商品来源的功能"],
      answer: "B", answerHtml: "<strong>B. 商标是品牌中经注册、受法律保护的部分</strong>",
      memoryHook: "品牌=市场概念，商标=法律概念（经注册受保护的部分）。" },
    { id: "pp-s3", section: "single", qType: "single", num: "单选3",
      questionHtml: "STP 战略中，字母 <strong>S</strong> 代表的含义是（　）。",
      options: ["A. 市场定位", "B. 市场细分", "C. 目标市场选择", "D. 市场调查"],
      answer: "B", answerHtml: "<strong>B. 市场细分</strong>",
      memoryHook: "S=细分(Segmentation)，T=目标(Targeting)，P=定位(Positioning)。" },
    { id: "pp-s4", section: "single", qType: "single", num: "单选4",
      questionHtml: "市场营销调研过程的<strong>首要环节</strong>是（　）。",
      options: ["A. 设计调研问卷", "B. 明确调研问题与目标", "C. 收集一手数据", "D. 撰写调研报告"],
      answer: "B", answerHtml: "<strong>B. 明确调研问题与目标</strong>",
      memoryHook: "先定问题与目标，再设计方案、收集数据、分析写报告。" },
    { id: "pp-s5", section: "single", qType: "single", num: "单选5",
      questionHtml: "某饮料企业在包装上标明使用可回收材质，并在传播中强调节水减排。这种做法主要体现的营销观念是（　）。",
      options: ["A. 生产观念", "B. 推销观念", "C. 社会营销观念", "D. 产品观念"],
      answer: "C", answerHtml: "<strong>C. 社会营销观念</strong>",
      memoryHook: "环保/低碳/公益/可回收 = 社会营销观念（兼顾企业、顾客、社会长远利益）。" },
    { id: "pp-s6", section: "single", qType: "single", num: "单选6", badge: "重复必考",
      questionHtml: "在品牌资产评估模型中，以下哪项是<strong>无关指标</strong>（　）。",
      options: ["A. 品牌知名度", "B. 品牌联想度", "C. 品牌忠诚度", "D. 产品的当前库存量"],
      answer: "D", answerHtml: "<strong>D. 产品的当前库存量</strong>",
      memoryHook: "库存量是仓储数据，不是品牌资产！单选23又考了一遍！" },
    { id: "pp-s7", section: "single", qType: "single", num: "单选7",
      questionHtml: "市场定位的核心是打造产品的（　）。",
      options: ["A. 低价优势", "B. 鲜明个性和特色", "C. 广泛分销", "D. 高频促销"],
      answer: "B", answerHtml: "<strong>B. 鲜明个性和特色</strong>",
      memoryHook: "定位 = 在心智中形成与众不同的「鲜明个性和特色」。" },
    { id: "pp-s8", section: "single", qType: "single", num: "单选8",
      questionHtml: "（　）是指企业有计划地、持续不断地运用沟通手段，争取内、外公众的谅解、协作与支持，树立和维护优良形象的一种现代管理职能。",
      options: ["A. 维护", "B. 公关", "C. 宣传", "D. 广告"],
      answer: "B", answerHtml: "<strong>B. 公关</strong>",
      memoryHook: "见「内外公众的谅解、协作与支持 + 维护形象」秒选公关！" },
    { id: "pp-s9", section: "single", qType: "single", num: "单选9",
      questionHtml: "在 SWOT 分析中，属于企业<strong>内部环境因素</strong>的是（　）。",
      options: ["A. 机会与威胁", "B. 优势与劣势", "C. 机会与优势", "D. 威胁与劣势"],
      answer: "B", answerHtml: "<strong>B. 优势与劣势</strong>",
      memoryHook: "内部 SW（优势劣势），外部 OT（机会威胁）。" },
    { id: "pp-s10", section: "single", qType: "single", num: "单选10",
      questionHtml: "企业选择一个或少数几个细分市场集中力量开展营销，属于（　）。",
      options: ["A. 无差异性营销战略", "B. 差异性营销战略", "C. 集中性营销战略", "D. 全面覆盖战略"],
      answer: "C", answerHtml: "<strong>C. 集中性营销战略</strong>",
      memoryHook: "见「集中力量」秒选集中性营销战略！" },
    { id: "pp-s11", section: "single", qType: "single", num: "单选11",
      questionHtml: "新产品上市初期将价格定得很高，以攫取最大利润，这种定价策略是？（　）",
      options: ["A. 渗透定价", "B. 撇脂定价", "C. 成本加成定价", "D. 反向定价"],
      answer: "B", answerHtml: "<strong>B. 撇脂定价</strong>",
      memoryHook: "初期高价「撇奶油」= 撇脂定价；初期低价抢份额 = 渗透定价。" },
    { id: "pp-s12", section: "single", qType: "single", num: "单选12",
      questionHtml: "某老字号品牌与新锐茶饮品牌联合推出限定产品，吸引年轻消费者关注，这种做法属于（　）。",
      options: ["A. 品牌跨界联名营销", "B. 无差异营销", "C. 直销", "D. 人员推销"],
      answer: "A", answerHtml: "<strong>A. 品牌跨界联名营销</strong>",
      memoryHook: "两个不同领域品牌联合推限定 = 跨界联名营销。" },
    { id: "pp-s13", section: "single", qType: "single", num: "单选13",
      questionHtml: "在市场营销管理过程中，企业将 SWOT 分析法主要用于（　）。",
      options: ["A. 产品定价环节", "B. 分析市场机会与环境威胁", "C. 售后服务管理", "D. 广告文案创作"],
      answer: "B", answerHtml: "<strong>B. 分析市场机会与环境威胁</strong>",
      memoryHook: "SWOT 用于环境分析（优劣势 + 机会与威胁）。" },
    { id: "pp-s14", section: "single", qType: "single", num: "单选14",
      questionHtml: "按消费者年龄、性别、收入等因素细分市场，属于（　）。",
      options: ["A. 地理因素", "B. 人口因素", "C. 心理因素", "D. 行为因素"],
      answer: "B", answerHtml: "<strong>B. 人口因素</strong>",
      memoryHook: "年龄/性别/收入/职业/学历 = 人口统计因素。" },
    { id: "pp-s15", section: "single", qType: "single", num: "单选15",
      questionHtml: "生产商直接将产品销售给最终消费者，这种渠道类型被称为（　）。",
      options: ["A. 一级渠道", "B. 间接渠道", "C. 直接渠道", "D. 长渠道"],
      answer: "C", answerHtml: "<strong>C. 直接渠道</strong>",
      memoryHook: "无中间商(零级渠道) = 直接渠道。" },
    { id: "pp-s16", section: "single", qType: "single", num: "单选16",
      questionHtml: "下列<strong>不属于</strong>新媒体营销核心特征的是（　）。",
      options: ["A. 互动性", "B. 精准性", "C. 单向灌输", "D. 碎片化"],
      answer: "C", answerHtml: "<strong>C. 单向灌输</strong>",
      memoryHook: "单向灌输是传统大众媒体的特征，新媒体强调双向互动！" },
    { id: "pp-s17", section: "single", qType: "single", num: "单选17",
      questionHtml: "市场营销管理过程的<strong>起点</strong>是（　）。",
      options: ["A. 选择目标市场", "B. 分析市场机会", "C. 设计营销组合", "D. 控制营销活动"],
      answer: "B", answerHtml: "<strong>B. 分析市场机会</strong>",
      memoryHook: "营销管理四步：分析市场机会 → 选择目标市场 → 设计营销组合 → 管理控制。" },
    { id: "pp-s18", section: "single", qType: "single", num: "单选18",
      questionHtml: "下列营销环境要素中，属于<strong>宏观营销环境</strong>的是（　）。",
      options: ["A. 供应商", "B. 顾客", "C. 人口", "D. 竞争者"],
      answer: "C", answerHtml: "<strong>C. 人口</strong>",
      memoryHook: "供应商、顾客、竞争者、中间商、公众都是微观环境；人口是宏观环境！" },
    { id: "pp-s19", section: "single", qType: "single", num: "单选19",
      questionHtml: "现代市场营销观念认为，企业一切营销活动的根本起点应当是（　）。",
      options: ["A. 企业利润", "B. 产品功能", "C. 顾客需求", "D. 市场规模"],
      answer: "C", answerHtml: "<strong>C. 顾客需求</strong>",
      memoryHook: "现代市场营销以「顾客需求」为中心和起点。" },
    { id: "pp-s20", section: "single", qType: "single", num: "单选20",
      questionHtml: "下列最能体现数字时代营销新趋势的是（　）。",
      options: ["A. 以大众媒体单向传播为主", "B. 依托数据驱动实现精准触达与双向互动", "C. 依靠标准化大批量生产降低成本", "D. 仅通过实体门店完成销售"],
      answer: "B", answerHtml: "<strong>B. 依托数据驱动实现精准触达与双向互动</strong>",
      memoryHook: "数字时代关键词：数据驱动 + 精准触达 + 双向互动。" },
    { id: "pp-s21", section: "single", qType: "single", num: "单选21",
      questionHtml: "企业进行宏观环境分析时，下列哪项因素通常被排除在 <strong>PESTEL 框架之外</strong>（　）。",
      options: ["A. 主要竞争对手降价促销", "B. 新冠疫情后居民健康意识增强", "C. 人工智能技术在广告投放中的应用", "D. 某国颁布新的数据安全法"],
      answer: "A", answerHtml: "<strong>A. 主要竞争对手降价促销</strong>",
      memoryHook: "竞争对手属于微观环境！B=社会S，C=技术T，D=法律L。" },
    { id: "pp-s22", section: "single", qType: "single", num: "单选22",
      questionHtml: "在市场营销调研中，研究者设计问卷，然后通过线上、线下或邮寄等方式向大量受访者发放并回收问卷，以获取一手数据的方式，属于（　）。",
      options: ["A. 观察法", "B. 实验法", "C. 问卷调查法", "D. 内部数据库挖掘"],
      answer: "C", answerHtml: "<strong>C. 问卷调查法</strong>",
      memoryHook: "题干都写了「设计问卷、发放回收问卷」⇒ 秒选 C。" },
    { id: "pp-s23", section: "single", qType: "single", num: "单选23", badge: "重复必考",
      questionHtml: "品牌资产的核心构成要素<strong>不包括</strong>（　）。",
      options: ["A. 品牌忠诚度", "B. 品牌知名度", "C. 产品的当前库存量", "D. 品牌联想"],
      answer: "C", answerHtml: "<strong>C. 产品的当前库存量</strong>",
      memoryHook: "阿克品牌资产模型：知名度、认知质量、品牌联想、品牌忠诚度、其他专有资产 — 不含库存量！" },
    { id: "pp-s24", section: "single", qType: "single", num: "单选24",
      questionHtml: "市场营销中，“需求”与“欲望”的关键区别在于？（　）",
      options: ["A. 是否需要广告宣传", "B. 是否具有购买能力", "C. 是否受文化影响", "D. 是否与品牌相关"],
      answer: "B", answerHtml: "<strong>B. 是否具有购买能力</strong>",
      memoryHook: "公式：需求 = 欲望 + 购买能力（买得起才叫需求！）。" },
    { id: "pp-s25", section: "single", qType: "single", num: "单选25",
      questionHtml: "产品整体概念中，消费者购买产品最基本、最主要需要所对应的是哪一层次？（　）",
      options: ["A. 有形产品", "B. 核心产品", "C. 期望产品", "D. 附加产品"],
      answer: "B", answerHtml: "<strong>B. 核心产品</strong>",
      memoryHook: "最基本效用与利益 = 核心产品（如买钻头是为了买「洞」）。" },
    { id: "pp-s26", section: "single", qType: "single", num: "单选26",
      questionHtml: "企业依据社交媒体上的年龄、兴趣、消费偏好等数据描绘目标消费者形象，这一做法属于（　）。",
      options: ["A. 微观环境分析", "B. 大数据消费者画像", "C. SWOT 分析", "D. 产品生命周期分析"],
      answer: "B", answerHtml: "<strong>B. 大数据消费者画像</strong>",
      memoryHook: "数据 + 描绘消费者形象 = 大数据消费者画像。" },
    { id: "pp-s27", section: "single", qType: "single", num: "单选27",
      questionHtml: "超市里经常看到商品定价为 9.99 元、19.9 元，这种利用消费者心理感受的定价策略是（　）。",
      options: ["A. 声望定价", "B. 尾数定价", "C. 招徕定价", "D. 整数定价"],
      answer: "B", answerHtml: "<strong>B. 尾数定价</strong>",
      memoryHook: "9.9 / 19.9 / 99 零头价格 = 尾数定价（显得便宜）。" },
    { id: "pp-s28", section: "single", qType: "single", num: "单选28",
      questionHtml: "企业在消费者心智中为品牌确立清晰、独特且有价值的位置，这一活动属于（　）。",
      options: ["A. 市场细分", "B. 目标市场选择", "C. 市场定位", "D. 市场渗透"],
      answer: "C", answerHtml: "<strong>C. 市场定位</strong>",
      memoryHook: "见「消费者心智中确立位置」秒选市场定位！" },
    { id: "pp-s29", section: "single", qType: "single", num: "单选29",
      questionHtml: "某企业通过旗下知名母婴品牌推出儿童护肤品，借助原有品牌声誉降低新产品的市场进入难度。这种做法属于（　）。",
      options: ["A. 品牌延伸", "B. 多品牌策略", "C. 品牌重新定位", "D. 品牌联合"],
      answer: "A", answerHtml: "<strong>A. 品牌延伸</strong>",
      memoryHook: "用已有成功品牌名推新品类 = 品牌延伸。" },

    // 多选 1-14
    { id: "pp-m1", section: "multi", qType: "multi", num: "多选1",
      questionHtml: "市场细分的有效依据包括（　）。",
      options: ["A. 地理因素", "B. 人口因素", "C. 行为因素", "D. 产品成本"],
      answer: "ABC", answerHtml: "<strong>ABC</strong>",
      memoryHook: "细分4大依据：地理、人口、心理、行为（排除产品成本）。" },
    { id: "pp-m2", section: "multi", qType: "multi", num: "多选2",
      questionHtml: "市场定位的一般步骤包括（　）。",
      options: ["A. 识别潜在的竞争优势", "B. 选择正确的竞争优势", "C. 设计并传播定位形象", "D. 确定产品生产成本"],
      answer: "ABC", answerHtml: "<strong>ABC</strong>",
      memoryHook: "定位三步：识别优势 → 选择优势 → 传播/体现优势（同多选13）。" },
    { id: "pp-m3", section: "multi", qType: "multi", num: "多选3", badge: "易错 · 联动多选8",
      questionHtml: "企业进行市场定位时需要考虑的要素有（　）。",
      options: ["A. 洞察核心需求", "B. 区隔竞争对手", "C. 维护自身利益", "D. 符合行业本质"],
      answer: "ABD", answerHtml: "<strong>ABD</strong>",
      memoryHook: "口诀：「需求 + 区隔 + 本质」（直接对照多选8古茗题的ABD，绝对不选C维护自身利益！）。",
      explainHtml: "多选第8题（古茗案例）直接把这3个要素实例化为了A/B/D三个选项，互相印证标准答案就是 ABD！" },
    { id: "pp-m4", section: "multi", qType: "multi", num: "多选4",
      questionHtml: "包装作为品牌的重要组成部分，其功能包括（　）。",
      options: ["A. 保护产品，便于储运", "B. 促进销售，吸引消费者注意", "C. 传递品牌信息和价值", "D. 提供使用说明和产品信息"],
      answer: "ABCD", answerHtml: "<strong>ABCD（全选）</strong>",
      memoryHook: "包装四大功能全对：保护储运 + 促销售 + 传品牌 + 给说明。" },
    { id: "pp-m5", section: "multi", qType: "multi", num: "多选5",
      questionHtml: "产品整体概念一般包括（　）。",
      options: ["A. 核心产品", "B. 形式产品", "C. 附加产品", "D. 竞争产品"],
      answer: "ABC", answerHtml: "<strong>ABC</strong>",
      memoryHook: "三层次：核心 + 形式(有形) + 附加（排除竞争产品）。" },
    { id: "pp-m6", section: "multi", qType: "multi", num: "多选6",
      questionHtml: "构建新媒体矩阵的原则包括（　）。",
      options: ["A. 功能互补", "B. 用户分层", "C. 内容差异化", "D. 单一平台全覆盖"],
      answer: "ABC", answerHtml: "<strong>ABC</strong>",
      memoryHook: "矩阵一定是多平台「互补 + 分层 + 差异化」，排除「单一平台」。" },
    { id: "pp-m7", section: "multi", qType: "multi", num: "多选7",
      questionHtml: "下列属于新媒体营销方式的有（　）。",
      options: ["A. 社群营销", "B. 短视频营销", "C. 直播营销", "D. 人员推销"],
      answer: "ABC", answerHtml: "<strong>ABC</strong>",
      memoryHook: "社群、短视频、直播=新媒体；人员推销=传统促销。" },
    { id: "pp-m8", section: "multi", qType: "multi", num: "多选8",
      questionHtml: "茶饮品牌“古茗”希望进一步巩固其在大学生市场的地位。以下哪几项是其市场定位的关键？（　）",
      options: ["A. 洞察大学生对高性价比和新鲜食材的需求", "B. 通过“水果茶”系列与奶茶类品牌形成区隔", "C. 在所有高校周边开设最大规模的门店", "D. 定位需符合“现制茶饮”行业快速、时尚的本质"],
      answer: "ABD", answerHtml: "<strong>ABD</strong>",
      memoryHook: "排除极端词 C「所有高校开最大规模门店」，选需求+区隔+行业本质！" },
    { id: "pp-m9", section: "multi", qType: "multi", num: "多选9", badge: "易错 · 区分SWOT",
      questionHtml: "老字号品牌“蜂花”计划推出针对大学生的联名洗护系列。以下哪几项是其 SWOT 分析中的<strong>“机会”</strong>？（　）",
      options: ["A. 大学生对国货老字号的好感度提升", "B. 品牌历史悠久，品质认知度高", "C. 社交媒体为国货品牌年轻化提供新渠道", "D. 产品线单一，创新不足"],
      answer: "AC", answerHtml: "<strong>AC</strong>",
      memoryHook: "机会 O 是「外部有利变化」：A好感度趋势 + C社交媒体新渠道；B是内部优势S，D是内部劣势W！" },
    { id: "pp-m10", section: "multi", qType: "multi", num: "多选10", badge: "易错",
      questionHtml: "市场主要由（　）要素组成。",
      options: ["A. 有需要的人", "B. 购买力", "C. 购买意愿", "D. 购买需求"],
      answer: "ABC", answerHtml: "<strong>ABC</strong>",
      memoryHook: "市场三要素黄金公式：市场 = 人口(有需要的人) + 购买力 + 购买意愿（欲望）！不含D。" },
    { id: "pp-m11", section: "multi", qType: "multi", num: "多选11",
      questionHtml: "短视频营销的核心逻辑包括（　）。",
      options: ["A. 黄金 3 秒钩子", "B. 情绪价值共鸣", "C. 算法推荐机制", "D. 长篇大论讲道理"],
      answer: "ABC", answerHtml: "<strong>ABC</strong>",
      memoryHook: "排除 D「长篇大论」，选 3秒钩子 + 情绪共鸣 + 算法推荐。" },
    { id: "pp-m12", section: "multi", qType: "multi", num: "多选12",
      questionHtml: "产品生命周期（PLC）的典型阶段包括（　）。",
      options: ["A. 导入期", "B. 成长期", "C. 成熟期", "D. 衰退期"],
      answer: "ABCD", answerHtml: "<strong>ABCD（全选）</strong>",
      memoryHook: "PLC四阶段全选：导、成、熟、衰！" },
    { id: "pp-m13", section: "multi", qType: "multi", num: "多选13",
      questionHtml: "市场定位的步骤包括（　）。",
      options: ["A. 确认竞争优势", "B. 选择竞争优势", "C. 体现竞争优势", "D. 生产产品"],
      answer: "ABC", answerHtml: "<strong>ABC</strong>",
      memoryHook: "确认 → 选择 → 体现（排除生产产品）。" },
    { id: "pp-m14", section: "multi", qType: "multi", num: "多选14", badge: "高频易错",
      questionHtml: "下列关于市场营销理念演变的表述，正确的有（　）。",
      options: ["A. 生产观念强调提高生产效率、降低成本", "B. 产品观念认为消费者偏好高质量、多功能的产品", "C. 推销观念主要适用于产品供不应求的市场条件", "D. 社会营销观念兼顾企业、消费者与社会整体利益"],
      answer: "ABD", answerHtml: "<strong>ABD</strong>",
      memoryHook: "坑在 C！推销观念适用于「供过于求」（卖不出去才拼命推销！），供不应求是生产观念！" },

    // 简答题 1-11
    { id: "pp-j1", section: "short", qType: "short", num: "简答1", badge: "必背简答",
      questionHtml: "微观营销环境主要包括哪些因素？",
      answer: "企业内部、供应商、营销中介(中间商)、顾客、竞争者、社会公众",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{企业内部}}</strong>（高层管理、财务、研发、采购、生产、营销等部门）；</li>
        <li><strong>{{供应商}}</strong>（提供原材料、零部件及服务的企业与个人）；</li>
        <li><strong>{{营销中介（中间商）}}</strong>（经销商、代理商、物流公司、营销服务机构、金融机构）；</li>
        <li><strong>{{顾客（目标市场）}}</strong>（消费者市场、生产者市场、中间商市场、政府与国际市场）；</li>
        <li><strong>{{竞争者}}</strong>（愿望竞争者、一般竞争者、产品形式竞争者、品牌竞争者）；</li>
        <li><strong>{{社会公众}}</strong>（融资公众、媒介公众、政府公众、社团、社区与内部公众）。</li>
      </ol>`,
      memoryHook: "口诀：「企供中顾竞公」—— 企业、供应商、中间商、顾客、竞争者、公众（6大要素）！" },
    { id: "pp-j2", section: "short", qType: "short", num: "简答2", badge: "必背简答",
      questionHtml: "品牌资产创建的常规化步骤。",
      answer: "①品牌定位与识别(我是谁) ②品牌内涵与联想(我是什么) ③品牌响应(感觉如何) ④品牌关系/共鸣(你我关系)",
      answerHtml: `<p>基于凯勒（Keller）基于顾客的品牌资产（CBBE）金字塔模型，常规化创建分为 <strong>4 个步骤</strong>：</p>
      <ol class="ans-list">
        <li><strong>建立{{品牌识别（知名度/显著性）}}</strong>：明确品牌定位，让消费者知道“你是谁”，建立品类联想；</li>
        <li><strong>塑造{{品牌内涵（绩效与形象）}}</strong>：通过产品性能（功能价值）与品牌形象（心理/社会联想）回答“你是什么”；</li>
        <li><strong>引导{{品牌响应（评判与感受）}}</strong>：赢得消费者对品牌质量、信誉的正面评判和积极情感体验；</li>
        <li><strong>建立{{品牌关系（品牌共鸣/忠诚度）}}</strong>：培养高度品牌忠诚、情感认同与社群互动，实现长期复购与口碑推荐。</li>
      </ol>`,
      memoryHook: "口诀：「识别 → 内涵 → 响应 → 共鸣（关系）」（或记实操4步：品牌调研定位 → 品牌识别设计 → 品牌整合传播 → 品牌维护与资产增值）。" },
    { id: "pp-j3", section: "short", qType: "short", num: "简答3", badge: "必背简答",
      questionHtml: "简述企业选择目标市场应考虑的因素。",
      answer: "企业资源实力、产品同质性、产品生命周期阶段、市场同质性、竞争对手的营销战略",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{企业资源与实力}}</strong>：资源雄厚可选差异性或无差异性营销，资源有限宜选集中性营销；</li>
        <li><strong>{{产品同质性}}</strong>：同质产品（如盐、钢材）适合无差异营销；异质产品（如服装、手机）适合差异性或集中性营销；</li>
        <li><strong>{{产品生命周期阶段}}</strong>：导入期适合无差异或集中性；成熟期竞争激烈宜采用差异性营销；</li>
        <li><strong>{{市场同质性}}</strong>：消费者需求偏好相似宜用无差异，需求差异大则宜用差异性；</li>
        <li><strong>{{竞争对手的营销战略}}</strong>：若对手采用无差异，企业可用差异化切入；若对手已差异化，切忌盲目无差异竞争。</li>
      </ol>`,
      memoryHook: "口诀：「企产周市竞」—— 企业资源、产品同质性、生命周期、市场同质性、竞争对手策略（5点）！" },
    { id: "pp-j4", section: "short", qType: "short", num: "简答4", badge: "必背简答",
      questionHtml: "宏观环境分析主要包括哪些因素？",
      answer: "人口、经济、自然生态、科学技术、政治法律、社会文化（PESTEL+人口）",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{人口环境}}</strong>：人口规模、年龄结构、家庭结构、受教育程度与地域分布；</li>
        <li><strong>{{经济环境}}</strong>：居民收入与消费水平、GDP增速、通胀与利率、消费结构；</li>
        <li><strong>{{自然（生态）环境}}</strong>：自然资源稀缺度、能源成本、环保与“双碳”要求；</li>
        <li><strong>{{科学技术环境}}</strong>：AI、数字化、新材料与技术迭代对产品及渠道的变革；</li>
        <li><strong>{{政治与法律环境}}</strong>：国家政策、产业法规、消费者保护与数据安全法；</li>
        <li><strong>{{社会文化环境}}</strong>：价值观念、风俗习惯、审美潮流与生活方式（如国潮、健康意识）。</li>
      </ol>`,
      memoryHook: "口诀：「人经自科政文」（或 PESTEL：政经社技环法 + 人口），6大因素写全即满分！" },
    { id: "pp-j5", section: "short", qType: "short", num: "简答5", badge: "必背简答",
      questionHtml: "什么是市场细分？市场细分的原则有哪些？",
      answer: "按需求差异划分为不同消费群体；原则：可衡量性、可进入性、可盈利性、可区分性、可行动性",
      answerHtml: `<p><strong>1. 概念：</strong>市场细分是指企业根据消费者需求的{{差异性}}，按照一定的细分标准（地理、人口、心理、行为），把整体市场划分为若干个具有相似需求特征的{{子市场（消费者群体）}}的过程。</p>
      <p><strong>2. 市场细分的五大原则（有效标志）：</strong></p>
      <ol class="ans-list">
        <li><strong>{{可衡量性}}</strong>：细分市场的规模、购买力和特征可以量化测定；</li>
        <li><strong>{{可进入性}}</strong>：企业的产品、渠道和传播能够有效触达并服务该市场；</li>
        <li><strong>{{可盈利性（足量性）}}</strong>：细分市场规模足够大，能够带来可观利润；</li>
        <li><strong>{{可区分性（差异性）}}</strong>：不同细分市场对营销组合的反应存在明显差异；</li>
        <li><strong>{{可行动性（可行性）}}</strong>：企业有能力制定并实施针对性的有效营销方案。</li>
      </ol>`,
      memoryHook: "口诀：概念=按需求差异划分子市场；原则五「可」= 「衡、进、盈、区、行」（对应单选1排除了「可改进性」！）。" },
    { id: "pp-j6", section: "short", qType: "short", num: "简答6", badge: "必背简答",
      questionHtml: "产品的三层次是哪三层次？",
      answer: "核心产品、形式产品（有形产品）、附加产品（延伸产品）",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{核心产品}}</strong>：消费者购买产品所追求的<strong>最基本效用和核心利益</strong>（如买手机的核心是通信与信息处理）；</li>
        <li><strong>{{形式产品（有形产品）}}</strong>：核心产品借以实现的<strong>具体物质形态</strong>，包括质量、功能特色、款式设计、包装和品牌；</li>
        <li><strong>{{附加产品（延伸产品）}}</strong>：顾客购买产品时获得的<strong>全部附加服务与利益</strong>，如免费配送、安装调试、质保、售后维修和信贷分期。</li>
      </ol>`,
      memoryHook: "口诀：「核心（本质利益）→ 形式（看得见摸得着）→ 附加（售后服务）」。" },
    { id: "pp-j7", section: "short", qType: "short", num: "简答7", badge: "必背简答",
      questionHtml: "4Ps 策略是哪四个？",
      answer: "产品策略(Product)、价格策略(Price)、渠道策略(Place)、促销策略(Promotion)",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{产品策略（Product）}}</strong>：产品组合、质量、设计、包装、品牌与售后服务；</li>
        <li><strong>{{价格策略（Price）}}</strong>：定价目标、定价方法、基本价格、折扣与付款条件；</li>
        <li><strong>{{渠道策略（Place）}}</strong>：分销渠道选择、中间商管理、物流配送与覆盖网点；</li>
        <li><strong>{{促销策略（Promotion）}}</strong>：广告、人员推销、营业推广（促销活动）、公共关系与新媒体传播。</li>
      </ol>`,
      memoryHook: "口诀：「产、价、渠、促」—— Product、Price、Place、Promotion！" },
    { id: "pp-j8", section: "short", qType: "short", num: "简答8", badge: "必背简答",
      questionHtml: "影响定价的因素有哪些？",
      answer: "内部因素：定价目标、产品成本、营销组合策略；外部因素：市场需求与弹性、竞争状况、政府政策法规与宏观经济",
      answerHtml: `<p><strong>一、内部因素：</strong></p>
      <ul class="ans-list">
        <li><strong>{{定价目标}}</strong>（利润最大化、扩大市场份额、维持生存、树立品质形象）；</li>
        <li><strong>{{产品成本}}</strong>（定价的下限，含固定成本与变动成本）；</li>
        <li><strong>{{企业营销组合策略}}</strong>（价格需与产品定位、渠道、促销协同一致）。</li>
      </ul>
      <p><strong>二、外部因素：</strong></p>
      <ul class="ans-list">
        <li><strong>{{市场需求与价格弹性}}</strong>（定价的上限，需求弹性决定提价/降价效果）；</li>
        <li><strong>{{市场竞争状况}}</strong>（竞争对手的价格、成本与市场结构）；</li>
        <li><strong>{{宏观环境与政策法规}}</strong>（国家价格法规、税收、通货膨胀与经济周期）。</li>
      </ul>`,
      memoryHook: "口诀：内三外三 —— 内「目标、成本、组合」，外「需求、竞争、政策」；成本定下限，需求定上限！" },
    { id: "pp-j9", section: "short", qType: "short", num: "简答9", badge: "必背简答",
      questionHtml: "定价策略有哪些？",
      answer: "新产品定价(撇脂/渗透)、心理定价(尾数/整数/声望/招徕)、折扣折让定价、地区定价、产品组合定价、差别定价",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{新产品定价策略}}</strong>：撇脂定价（初期高价）、渗透定价（初期低价）、满意定价；</li>
        <li><strong>{{心理定价策略}}</strong>：尾数定价（9.9元）、整数定价、声望定价、招徕定价；</li>
        <li><strong>{{折扣与折让策略}}</strong>：现金折扣、数量折扣、功能折扣、季节折扣、推广折让；</li>
        <li><strong>{{产品组合定价策略}}</strong>：产品线定价、备选品定价、互补品定价、捆绑销售定价；</li>
        <li><strong>{{差别定价策略}}</strong>：按顾客、时间、地点、产品版本实行差异化定价；</li>
        <li><strong>{{地区定价策略}}</strong>：FOB原产地定价、统一交货定价、分区定价。</li>
      </ol>`,
      memoryHook: "口诀：「新心折组差地」—— 新产品、心理、折扣、组合、差别、地区（写4~6类并举例子稳拿满分！）。" },
    { id: "pp-j10", section: "short", qType: "short", num: "简答10", badge: "必背简答",
      questionHtml: "定价的基本方法有哪些？",
      answer: "成本导向定价法、需求(顾客价值)导向定价法、竞争导向定价法",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{成本导向定价法}}</strong>：以产品成本为基础定价，包括<strong>成本加成定价法</strong>、目标利润定价法、盈亏平衡定价法；</li>
        <li><strong>{{需求（顾客价值）导向定价法}}</strong>：以消费者感知价值和需求强度为基础定价，包括<strong>认知价值定价法</strong>、反向定价法；</li>
        <li><strong>{{竞争导向定价法}}</strong>：以竞争对手价格为基准定价，包括<strong>随行就市定价法</strong>、密封投标定价法、主动竞争定价法。</li>
      </ol>`,
      memoryHook: "口诀：「成、需、竞」三大导向 —— 成本加成、认知价值、随行就市！" },
    { id: "pp-j11", section: "short", qType: "short", num: "简答11", badge: "必背简答",
      questionHtml: "品牌的管理策略有哪些？",
      answer: "品牌化决策、品牌归属策略(制造商品牌/中间商品牌)、品牌家族/多品牌策略(统一/个别/多品牌)、品牌延伸策略、品牌联合/跨界联名策略、品牌重新定位策略",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{品牌化决策}}</strong>：决定产品是否使用品牌；</li>
        <li><strong>{{品牌归属策略}}</strong>：制造商品牌（全国品牌）、中间商品牌（自有品牌）或混合品牌；</li>
        <li><strong>{{品牌架构/命名策略}}</strong>：统一品牌策略、个别品牌策略、主副品牌策略、<strong>多品牌策略</strong>；</li>
        <li><strong>{{品牌延伸策略}}</strong>：借助现有知名品牌名称推出新产品线或新品类；</li>
        <li><strong>{{品牌联合（跨界联名）策略}}</strong>：两个及以上品牌合作推出联名产品，共享流量与资产；</li>
        <li><strong>{{品牌重新定位与危机管理}}</strong>：随市场变化焕新品牌形象，做好品牌维护与声誉保护。</li>
      </ol>`,
      memoryHook: "口诀：「化、归、架、延、联、重」—— 品牌化、归属、统一/多品牌、延伸、联名、重定位！" }
  ]
};
