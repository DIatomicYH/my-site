window.EXAM_DATA = window.EXAM_DATA || {};
window.EXAM_DATA["chuanganqi"] = {
  id: "chuanganqi",
  name: "智能传感与检测技术",
  shortName: "智能传感",
  code: "第7场 · 01/06 周三收官",
  color: "#059669",
  examMeta: {
    date: "2027-01-06",
    weekday: "周三",
    startTime: "2027-01-06T10:10:00+08:00",
    endTime: "2027-01-06T12:10:00+08:00",
    timeRange: "10:10 ~ 12:10",
    room: "9403",
    seat: "13",
    invigilators: "雷显帅 [主]",
    returnLoc: "竹逸A304",
    tags: ["🏁 收官之战", "54选择+10判断+10填空+10计算+5分析", "全套标准答案+已校验"],
    notice: "原Word题库无答案，本站已为全部 89 道题补全精准标准答案、秒杀口诀、验算步骤，并修复了分析题2原图文字乱码！计算题含 5 套交互式举一反三改数器 + K型热电偶查表插值器！"
  },
  cheatSheet: {
    formulas: [
      { title: "仪表精度等级与最大误差", formulaHtml: "Δ<sub>max</sub> = ±(精度等级%) × 量程 &nbsp;|&nbsp; 相对误差 = Δ<sub>max</sub> / 测量值", note: "误差相同时选量程更贴近测量值、价格更低（精度等级数值大）的表" },
      { title: "应变片与直流电桥", formulaHtml: "ε = σ/E = F/(ES)；K = (ΔR/R)/ε<br>单臂：U<sub>o</sub> ≈ (U/4)(ΔR/R)，非线性 γ<sub>L</sub> ≈ ΔR/(2R)<br>全桥差动：U<sub>o</sub> = U·(ΔR/R) = U·K·ε（灵敏度为单臂4倍，无非线性）", note: "等强度梁应变：ε = 6FL / (EBH²)，上两片受拉(+ΔR)、下两片受压(−ΔR)" },
      { title: "变气隙电感传感器", formulaHtml: "L<sub>0</sub> = μ<sub>0</sub>N²S / (2δ<sub>0</sub>) &nbsp;|&nbsp; 单线圈灵敏度 S<sub>L</sub> = L<sub>0</sub> / δ<sub>0</sub>", note: "μ<sub>0</sub> = 4π×10<sup>−7</sup> H/m；做成差动结构灵敏度翻倍（×2）！" },
      { title: "电容传感器", formulaHtml: "C<sub>0</sub> = ε<sub>0</sub>ε<sub>r</sub>S / d<sub>0</sub> &nbsp;|&nbsp; 半圆角位移：S = (1/2)πr² · (θ/180°)<br>变极距灵敏度：K = C<sub>0</sub> / d<sub>0</sub>", note: "ε<sub>0</sub> = 8.85×10<sup>−12</sup> F/m；极距 d<sub>0</sub> 增大 ⇒ 灵敏度减小、非线性误差减小！" },
      { title: "热电偶中间温度定律", formulaHtml: "E<sub>AB</sub>(t, t<sub>0</sub>) = E<sub>AB</sub>(t, 0) − E<sub>AB</sub>(t<sub>0</sub>, 0)<br>反推：E<sub>AB</sub>(t, 0) = E<sub>AB</sub>(t, t<sub>0</sub>) + E<sub>AB</sub>(t<sub>0</sub>, 0) → 查0℃分度表插值！", note: "记口诀：算显示值用「减」，推真实温度用「加」！" },
      { title: "超声波测物位 & 压电串并联", formulaHtml: "超声波往返：H = v·t / 2<br>两压电片并联：总电荷×2(+1倍)、总电容×2(+1倍)、电压不变", note: "串联则电压×2、电容减半、电荷不变" }
    ],
    traps: [
      "金属应变片靠「几何尺寸变化」；半导体应变片靠「电阻率变化（压阻效应）」。",
      "石英晶体三轴：沿电轴 X 受力 = 纵向压电效应；沿机械轴 Y 受力 = 横向压电效应；沿光轴 Z 受力 = 不产生压电效应、无电荷！",
      "压电传感器只能测「动态」力/压力，不能测静态力（电荷会泄漏！判断题考了两次！）。",
      "光电效应分类：外光电=光电管/光电倍增管（电子逸出）；内光电(光电导)=光敏电阻；光生伏特=光电池/光敏二极管。",
      "光敏二极管 vs 光敏三极管：二极管电流小、频率高、线性好；三极管电流大、频率低、线性较差（单选44选D错）。",
      "静态特性（线性度/灵敏度/迟滞/重复性/漂移/阈值）vs 动态特性（时间常数/上升时间/固有频率/阻尼比/频域/幅频相频）。"
    ],
    quickPairs: [
      { q: "传感器两大基本组成 / 两大功能", a: "敏感元件 + 转换元件；检测 + 转换" },
      { q: "Cu50 / Pt100 在 0℃ 时阻值", a: "Cu50 = 50Ω；Pt100 = 100Ω" },
      { q: "红外线物理本质 & 波长范围", a: "热辐射；0.76μm ~ 1000μm（四区：近/中/远/极远红外）" },
      { q: "智能传感器最本质区别", a: "内部集成微处理器（具备自诊断/自校准/自补偿/数字通信）" },
      { q: "磁电式加积分电路测什么", a: "测位移（本身输出正比于速度）" },
      { q: "差动变压器判断大小和方向", a: "相敏检波电路（交流电压表不能判方向也不能消零点残余电压）" }
    ]
  },
  sections: [
    { id: "single", title: "一、选择题（54题 · 全补精准答案与口诀）" },
    { id: "tf", title: "二、判断题（10题）" },
    { id: "fill", title: "三、填空题（10题 · 交互挖空）" },
    { id: "calc", title: "四、计算题（10道 · 含分度表与交互改数器）" },
    { id: "analysis", title: "五、分析题（5道 · 含高清原图与修复SVG）" }
  ],
  items: [
    // 一、选择题 1-54
    { id: "cg-s1", section: "single", qType: "single", num: "选择1",
      questionHtml: "下列<strong>不属于</strong>按传感器的工作原理进行分类的传感器是（　）。",
      options: ["A. 应变式传感器", "B. 化学型传感器", "C. 压电式传感器", "D. 热电式传感器"],
      answer: "B", answerHtml: "<strong>B. 化学型传感器</strong>",
      memoryHook: "物理型/化学型/生物型是按「基本效应」分类的！" },
    { id: "cg-s2", section: "single", qType: "single", num: "选择2",
      questionHtml: "下列属于按传感器的<strong>能量变换关系</strong>进行分类的是（　）。",
      options: ["A. 温度传感器", "B. 物理型传感器", "C. 无源型传感器", "D. 电感式传感器"],
      answer: "C", answerHtml: "<strong>C. 无源型传感器</strong>",
      memoryHook: "按能量变换关系分：有源型（能量转换型）与 无源型（能量控制型）！" },
    { id: "cg-s3", section: "single", qType: "single", num: "选择3",
      questionHtml: "下列属于按传感器的<strong>基本效应</strong>进行分类的是（　）。",
      options: ["A. 流量传感器", "B. 化学型传感器", "C. 有源型传感器", "D. 热电式传感器"],
      answer: "B", answerHtml: "<strong>B. 化学型传感器</strong>",
      memoryHook: "按基本效应分：物理型、化学型、生物型！" },
    { id: "cg-s4", section: "single", qType: "single", num: "选择4",
      questionHtml: "通常意义上的传感器包含了敏感元件和（　）两个组成部分。",
      options: ["A. 放大电路", "B. 数据采集电路", "C. 转换元件", "D. 滤波元件"],
      answer: "C", answerHtml: "<strong>C. 转换元件</strong>",
      memoryHook: "核心两组成：敏感元件 + 转换元件（填空6也考！）。" },
    { id: "cg-s5", section: "single", qType: "single", num: "选择5",
      questionHtml: "传感器主要完成两个方面的功能：检测和（　）。",
      options: ["A. 测量", "B. 感知", "C. 信号调节", "D. 转换"],
      answer: "D", answerHtml: "<strong>D. 转换</strong>",
      memoryHook: "两大功能：检测 + 转换。" },
    { id: "cg-s6", section: "single", qType: "single", num: "选择6",
      questionHtml: "传感技术与信息学科紧密相连，是（　）和自动转换技术的总称。",
      options: ["A. 自动调节", "B. 自动测量", "C. 自动检测", "D. 信息获取"],
      answer: "C", answerHtml: "<strong>C. 自动检测</strong>",
      memoryHook: "自动检测 + 自动转换技术的总称。" },
    { id: "cg-s7", section: "single", qType: "single", num: "选择7",
      questionHtml: "属于传感器<strong>动态特性</strong>参数的是（　）。",
      options: ["A. 线性度", "B. 阈值", "C. 重复性", "D. 时间常数"],
      answer: "D", answerHtml: "<strong>D. 时间常数</strong>",
      memoryHook: "动态特性带「时间/频率/阻尼」：时间常数、上升时间、固有频率、幅频相频！" },
    { id: "cg-s8", section: "single", qType: "single", num: "选择8",
      questionHtml: "<strong>不属于</strong>传感器静态特性指标的是（　）。",
      options: ["A. 线性度", "B. 上升时间", "C. 迟滞", "D. 漂移"],
      answer: "B", answerHtml: "<strong>B. 上升时间</strong>",
      memoryHook: "上升时间与时间 t 有关 ⇒ 动态特性！" },
    { id: "cg-s9", section: "single", qType: "single", num: "选择9",
      questionHtml: "衡量传感器静态特性的指标<strong>不包括</strong>（　）。",
      options: ["A. 线性度", "B. 灵敏度", "C. 频域响应", "D. 重复性"],
      answer: "C", answerHtml: "<strong>C. 频域响应</strong>",
      memoryHook: "频域响应属于动态特性！" },
    { id: "cg-s10", section: "single", qType: "single", num: "选择10",
      questionHtml: "传感器的下列指标<strong>全部属于静态特性</strong>的是（　）。",
      options: ["A. 线性度、灵敏度、阻尼系数", "B. 幅频特性、相频特性、稳态误差", "C. 迟滞、重复性、漂移", "D. 精度、时间常数、重复性"],
      answer: "C", answerHtml: "<strong>C. 迟滞、重复性、漂移</strong>",
      memoryHook: "排除A阻尼系数(动)、B幅频相频(动)、D时间常数(动) ⇒ 选C！" },
    { id: "cg-s11", section: "single", qType: "single", num: "选择11",
      questionHtml: "传感器的下列指标<strong>全部属于动态特性</strong>的是（　）。",
      options: ["A. 迟滞、灵敏度、阻尼系数", "B. 幅频特性、相频特性", "C. 重复性、漂移", "D. 精度、时间常数、重复性"],
      answer: "B", answerHtml: "<strong>B. 幅频特性、相频特性</strong>",
      memoryHook: "幅频特性和相频特性全是频率响应（动态特性）。" },
    { id: "cg-s12", section: "single", qType: "single", num: "选择12",
      questionHtml: "<strong>不属于</strong>传感器静态特性指标的是（　）。",
      options: ["A. 重复性", "B. 固有频率", "C. 灵敏度", "D. 漂移"],
      answer: "B", answerHtml: "<strong>B. 固有频率</strong>",
      memoryHook: "固有频率 ωn 是二阶系统动态特性参数！" },
    { id: "cg-s13", section: "single", qType: "single", num: "选择13", badge: "对比17题",
      questionHtml: "影响<strong>半导体应变片</strong>灵敏系数 K 的主要因素是（　）。",
      options: ["A. 导电材料几何尺寸的变化", "B. 导电材料电阻率的变化", "C. 导电材料物理性质的变化", "D. 导电材料化学性质的变化"],
      answer: "B", answerHtml: "<strong>B. 导电材料电阻率的变化</strong>",
      memoryHook: "口诀：「半导体看电阻率，金属丝看几何尺寸」（对照第17题）！" },
    { id: "cg-s14", section: "single", qType: "single", num: "选择14",
      questionHtml: "直流电桥的平衡条件是（　）。",
      options: ["A. 相邻桥臂电阻乘积相等", "B. 相邻桥臂电阻比值相等", "C. 所有桥臂电阻相等", "D. 相邻桥臂电阻之和相等"],
      answer: "B", answerHtml: "<strong>B. 相邻桥臂电阻比值相等</strong>",
      memoryHook: "R1·R3 = R2·R4（相对乘积相等）⇔ R1/R2 = R4/R3（相邻比值相等）！" },
    { id: "cg-s15", section: "single", qType: "single", num: "选择15",
      questionHtml: "产生应变片<strong>温度误差</strong>的主要原因有（　）。",
      options: ["A. 电阻丝有温度系数", "B. 试件与电阻丝的线膨胀系数相同", "C. 电阻丝承受应力方向不同", "D. 电阻丝与试件材料不同"],
      answer: "A", answerHtml: "<strong>A. 电阻丝有温度系数</strong>",
      memoryHook: "温度误差两大主因：①电阻丝有温度系数；②试件与电阻丝线膨胀系数「不同」(B说相同故错)！" },
    { id: "cg-s16", section: "single", qType: "single", num: "选择16",
      questionHtml: "为减小或消除（单臂直流电桥）<strong>非线性误差</strong>的方法可采用（　）。",
      options: ["A. 提高供电电压", "B. 提高桥臂比", "C. 提高桥臂电阻值", "D. 提高电压灵敏度"],
      answer: "B", answerHtml: "<strong>B. 提高桥臂比</strong>",
      memoryHook: "非线性误差 γL ≈ (ΔR/R)/(n+1)，提高桥臂比 n 或改用差动电桥可减小非线性误差！" },
    { id: "cg-s17", section: "single", qType: "single", num: "选择17", badge: "对比13题",
      questionHtml: "影响<strong>金属导电材料</strong>应变灵敏系数 K 的主要因素是（　）。",
      options: ["A. 导电材料电阻率的变化", "B. 导电材料几何尺寸的变化", "C. 导电材料物理性质的变化", "D. 导电材料化学性质的变化"],
      answer: "B", answerHtml: "<strong>B. 导电材料几何尺寸的变化</strong>",
      memoryHook: "金属丝应变片主要靠 1+2μ（几何尺寸变化）！" },
    { id: "cg-s18", section: "single", qType: "single", num: "选择18",
      questionHtml: "差动变压器电感式传感器的测量电路中用于判断被测物体<strong>位移大小和方向</strong>的是（　）。",
      options: ["A. 运算放大器电路", "B. 差动整流电路", "C. 相敏检波电路", "D. 谐振式测量电路"],
      answer: "C", answerHtml: "<strong>C. 相敏检波电路</strong>",
      memoryHook: "既判大小又判方向 = 相敏检波电路！" },
    { id: "cg-s19", section: "single", qType: "multi", num: "选择19", badge: "⚠️ 原题多选注意",
      questionHtml: "电感式传感器的测量电路有（　）。",
      options: ["A. 交流电桥", "B. 变压器式交流电桥", "C. 谐振式测量电路", "D. 运算放大电路"],
      answer: "ABC", answerHtml: "<strong>ABC（交流电桥、变压器式交流电桥、谐振式测量电路）</strong>",
      memoryHook: "注意！对照第23题可知 A/B/C 全是电感式常用测量电路（D运放不是）。若考试设为多选选ABC；若单选看题干最常选A！" },
    { id: "cg-s20", section: "single", qType: "single", num: "选择20",
      questionHtml: "下列说法正确的是（　）。",
      options: [
        "A. 差动整流电路可以消除零点残余电压，但不能判断衔铁的位置",
        "B. 差动整流电路可以判断衔铁的位置，但不能判断运动的方向",
        "C. 相敏检波电路可以判断位移的大小，但不能判断位移的方向",
        "D. 相敏检波电路可以判断位移的大小，也可以判断位移的方向"
      ],
      answer: "D", answerHtml: "<strong>D</strong>",
      memoryHook: "相敏检波最全能：大小、方向都能判断！" },
    { id: "cg-s21", section: "single", qType: "single", num: "选择21",
      questionHtml: "对于差动变压器，采用<strong>交流电压表</strong>测量输出电压时，下列说法正确的是（　）。",
      options: [
        "A. 既能反映衔铁位移的大小，也能反映位移的方向",
        "B. 既能反映衔铁位移的大小，也能消除零点残余电压",
        "C. 既不能反映位移的大小，也不能反映位移的方向",
        "D. 既不能反映位移的方向，也不能消除零点残余电压"
      ],
      answer: "D", answerHtml: "<strong>D</strong>",
      memoryHook: "交流电压表只读有效值（大小）—— 不能判方向，也不能消零点残余电压！" },
    { id: "cg-s22", section: "single", qType: "multi", num: "选择22", badge: "⚠️ 原题多选注意",
      questionHtml: "差动螺线管式电感传感器配用的测量电路有（　）。",
      options: ["A. 直流电桥", "B. 变压器式交流电桥", "C. 差动相敏检波电路", "D. 运算放大电路"],
      answer: "BC", answerHtml: "<strong>BC（变压器式交流电桥、差动相敏检波电路）</strong>",
      memoryHook: "电感不能用直流电桥(A错)和运放(D错)，差动螺线管式配用 B 和 C！" },
    { id: "cg-s23", section: "single", qType: "single", num: "选择23",
      questionHtml: "电感式传感器的常用测量电路<strong>不包括</strong>（　）。",
      options: ["A. 交流电桥", "B. 变压器式交流电桥", "C. 脉冲宽度调制电路", "D. 谐振式测量电路"],
      answer: "C", answerHtml: "<strong>C. 脉冲宽度调制电路</strong>",
      memoryHook: "脉冲宽度调制(PWM)电路是「电容式」传感器的测量电路！" },
    { id: "cg-s24", section: "single", qType: "single", num: "选择24",
      questionHtml: "关于电容式传感器的测量电路与结构形式，下列说法正确的是（　）。",
      options: [
        "A. 变极距型电容传感器采用差动结构可减小非线性误差、提高灵敏度",
        "B. 电容式传感器电容量较大，一般可直接用直流电桥测量",
        "C. 变介电常数型电容传感器只能测量位移，不能测液位或介质厚度",
        "D. 调频式测量电路是将电容变化转换为电压幅值变化"
      ],
      answer: "A", answerHtml: "<strong>A</strong>",
      memoryHook: "差动结构永远是「降非线性、提灵敏度」；电容很小且隔直流(B错)，调频转频率变化(D错)！" },
    { id: "cg-s25", section: "single", qType: "single", num: "选择25",
      questionHtml: "关于电容式传感器，下列说法正确的是（　）。",
      options: [
        "A. 电容式传感器只能测量位移，不能测量压力、液位等物理量",
        "B. 变极距型电容传感器的灵敏度随极距减小而降低，因此极距越大越好",
        "C. 变面积型电容传感器常用于测量角位移或线位移",
        "D. 电容式传感器输出的是电压信号，无需转换电路直接与显示仪表连接"
      ],
      answer: "C", answerHtml: "<strong>C</strong>",
      memoryHook: "变面积型线性度好，常测角位移或较大线位移！" },
    { id: "cg-s26", section: "single", qType: "single", num: "选择26", badge: "对比27题",
      questionHtml: "当变隙式电容传感器的两极板极间的初始距离 d<sub>0</sub> <strong>增加</strong>时，将引起传感器的（　）。",
      options: ["A. 灵敏度 K0 增加", "B. 灵敏度 K0 不变", "C. 非线性误差增加", "D. 非线性误差减小"],
      answer: "D", answerHtml: "<strong>D. 非线性误差减小</strong>",
      memoryHook: "口诀：「d0 增加，双减！」—— 灵敏度减小（27题B），非线性误差也减小（26题D）！" },
    { id: "cg-s27", section: "single", qType: "single", num: "选择27", badge: "对比26题",
      questionHtml: "当变间隙式电容传感器两极板间的初始距离 d <strong>增加</strong>时，将引起传感器的（　）。",
      options: ["A. 灵敏度会增加", "B. 灵敏度会减小", "C. 非线性误差增加", "D. 非线性误差不变"],
      answer: "B", answerHtml: "<strong>B. 灵敏度会减小</strong>",
      memoryHook: "K = εS/d0²，d0 越大分母越大 ⇒ 灵敏度减小，且 Δd/d0 减小 ⇒ 非线性减小！" },
    { id: "cg-s28", section: "single", qType: "single", num: "选择28",
      questionHtml: "用电容式传感器测量固体或液体<strong>物位</strong>时，应该选用（　）。",
      options: ["A. 变间隙式", "B. 变面积式", "C. 变介电常数式", "D. 空气介质变间隙式"],
      answer: "C", answerHtml: "<strong>C. 变介电常数式</strong>",
      memoryHook: "液位/料位/厚度/湿度测量 ⇒ 变介电常数式！" },
    { id: "cg-s29", section: "single", qType: "single", num: "选择29",
      questionHtml: "对石英晶体，下列说法正确的是（　）。",
      options: [
        "A. 沿光轴方向施加作用力，不会产生压电效应，也没有电荷产生",
        "B. 沿光轴方向施加作用力，不会产生压电效应，但会有电荷产生",
        "C. 沿光轴方向施加作用力，会产生压电效应，但没有电荷产生",
        "D. 沿光轴方向施加作用力，会产生压电效应，也会有电荷产生"
      ],
      answer: "A", answerHtml: "<strong>A</strong>",
      memoryHook: "沿光轴 Z 施力：既无压电效应，也无电荷产生（双无）！" },
    { id: "cg-s30", section: "single", qType: "single", num: "选择30",
      questionHtml: "石英晶体和压电陶瓷的压电效应对比正确的是（　）。",
      options: [
        "A. 压电陶瓷比石英晶体的压电效应明显，稳定性也比石英晶体好",
        "B. 压电陶瓷比石英晶体的压电效应明显，稳定性不如石英晶体好",
        "C. 石英晶体比压电陶瓷的压电效应明显，稳定性也比压电陶瓷好",
        "D. 石英晶体比压电陶瓷的压电效应明显，稳定性不如压电陶瓷好"
      ],
      answer: "B", answerHtml: "<strong>B</strong>",
      memoryHook: "口诀：「陶瓷效应强(灵敏度高)但稳不住，石英稳如狗但效应弱」！" },
    { id: "cg-s31", section: "single", qType: "single", num: "选择31", badge: "对比32题",
      questionHtml: "石英晶体在沿<strong>机械轴 y</strong> 方向的力作用下会（　）。",
      options: ["A. 产生纵向压电效应", "B. 产生横向压电效应", "C. 不产生压电效应", "D. 产生逆向压电效应"],
      answer: "B", answerHtml: "<strong>B. 产生横向压电效应</strong>",
      memoryHook: "口诀：「X电轴纵向，Y机械轴横向，Z光轴没有」！" },
    { id: "cg-s32", section: "single", qType: "single", num: "选择32", badge: "对比31题",
      questionHtml: "石英晶体在沿<strong>电轴 X</strong> 方向的力作用下会（　）。",
      options: ["A. 不产生压电效应", "B. 产生逆向压电效应", "C. 产生横向压电效应", "D. 产生纵向压电效应"],
      answer: "D", answerHtml: "<strong>D. 产生纵向压电效应</strong>",
      memoryHook: "沿电轴 X 受力 ⇒ 纵向压电效应！" },
    { id: "cg-s33", section: "single", qType: "single", num: "选择33",
      questionHtml: "燃气灶的点火装置通常利用压电陶瓷实现点火。按下点火按钮时，压电陶瓷受机械冲击产生电压，在电极间形成电火花点燃燃气，该装置利用的是（　）。",
      options: ["A. 磁阻效应", "B. 压阻效应", "C. 正压电效应", "D. 逆压电效应"],
      answer: "C", answerHtml: "<strong>C. 正压电效应</strong>",
      memoryHook: "力→电 = 正压电效应（点火/传感器）；电→形变 = 逆压电效应（蜂鸣器/超声波发射）。" },
    { id: "cg-s34", section: "single", qType: "single", num: "选择34",
      questionHtml: "下列<strong>不属于</strong>霍尔元件基本特性参数的是（　）。",
      options: ["A. 控制极内阻", "B. 不等位电阻", "C. 寄生直流电动势", "D. 零点残余电压"],
      answer: "D", answerHtml: "<strong>D. 零点残余电压</strong>",
      memoryHook: "零点残余电压是「差动变压器电感传感器」的专属参数！霍尔的是「不等位电势」！。" },
    { id: "cg-s35", section: "single", qType: "single", num: "选择35",
      questionHtml: "制造霍尔元件的半导体材料中，目前用的较多的是锗、锑化铟、砷化铟，其原因是这些（　）。",
      options: [
        "A. 半导体材料的霍尔常数比金属的大",
        "B. 半导体中电子迁移率比空穴高",
        "C. 半导体材料的电子迁移率比较大",
        "D. N型半导体材料较适宜制造灵敏度较高的霍尔元件"
      ],
      answer: "C", answerHtml: "<strong>C. 半导体材料的电子迁移率比较大</strong>",
      memoryHook: "专门选 Ge、InSb、InAs 这三种，就是因为它们的「电子迁移率比较大」！" },
    { id: "cg-s36", section: "single", qType: "single", num: "选择36",
      questionHtml: "磁电式传感器测量电路中引入<strong>积分电路</strong>是为了测量（　）。",
      options: ["A. 位移", "B. 速度", "C. 加速度", "D. 光强"],
      answer: "A", answerHtml: "<strong>A. 位移</strong>",
      memoryHook: "磁电式直接测速度 v → 积分测位移 x → 微分测加速度 a！" },
    { id: "cg-s37", section: "single", qType: "single", num: "选择37", badge: "易错公式注",
      questionHtml: "霍尔电势与（　）成反比。",
      options: ["A. 激励电流", "B. 磁感应强度", "C. 霍尔器件宽度", "D. 霍尔器件长度"],
      answer: "D", answerHtml: "<strong>D. 霍尔器件长度</strong>",
      memoryHook: "恒压驱动 UH = μ(W/L)UB 与长度 L 成反比（选D）；恒流驱动 UH = RH·IB/d 与「厚度 d」成反比（A/B正比先排掉）！",
      explainHtml: "标准恒流公式 U<sub>H</sub> = R<sub>H</sub>·I·B / d 与 I、B 正比，与<strong>厚度 d</strong>反比；四选项无「厚度」，而在恒压激励下 U<sub>H</sub> = μ<sub>H</sub>·(W/L)·U·B 与宽度 W 正比、与<strong>长度 L</strong>成反比，故唯一严密正确答案为 D！（注：若原题出题人误将「厚度」写成「宽度」，请牢记两公式防变体）。" },
    { id: "cg-s38", section: "single", qType: "single", num: "选择38",
      questionHtml: "下列光电器件是根据<strong>外光电效应</strong>做出的是（　）。",
      options: ["A. 光电管", "B. 光电池", "C. 光敏电阻", "D. 光敏二极管"],
      answer: "A", answerHtml: "<strong>A. 光电管</strong>",
      memoryHook: "外光电效应就记两个「管」：光电管、光电倍增管！（第54题又考了一遍！）" },
    { id: "cg-s39", section: "single", qType: "single", num: "选择39",
      questionHtml: "基于<strong>光电导效应</strong>工作的光电器件是（　）。",
      options: ["A. 光电管", "B. 光电池", "C. 光敏电阻", "D. 光电倍增管"],
      answer: "C", answerHtml: "<strong>C. 光敏电阻</strong>",
      memoryHook: "光电导(电阻变小) = 光敏电阻！（第42题重复考！）" },
    { id: "cg-s40", section: "single", qType: "single", num: "选择40",
      questionHtml: "光电管和光电倍增管的特性主要取决于（　）。",
      options: ["A. 阴极材料", "B. 阳极材料", "C. 纯金属阴极材料", "D. 玻璃壳材料"],
      answer: "A", answerHtml: "<strong>A. 阴极材料</strong>",
      memoryHook: "光电阴极发射光电子，逸出功由「阴极材料」决定（多用合金/化合物，不是纯金属C）！" },
    { id: "cg-s41", section: "single", qType: "single", num: "选择41",
      questionHtml: "当光电管的阳极和阴极之间所加电压一定时，<strong>光通量与光电流</strong>之间的关系称为光电管的（　）。",
      options: ["A. 伏安特性", "B. 光照特性", "C. 光谱特性", "D. 频率特性"],
      answer: "B", answerHtml: "<strong>B. 光照特性</strong>",
      memoryHook: "口诀：压与流=伏安；光通量与流=光照；波长与灵敏度=光谱（见43题）！" },
    { id: "cg-s42", section: "single", qType: "single", num: "选择42",
      questionHtml: "下列光电器件是基于<strong>光导效应</strong>的是（　）。",
      options: ["A. 光电管", "B. 光电池", "C. 光敏电阻", "D. 光敏二极管"],
      answer: "C", answerHtml: "<strong>C. 光敏电阻</strong>",
      memoryHook: "光导效应 = 光敏电阻！" },
    { id: "cg-s43", section: "single", qType: "single", num: "选择43",
      questionHtml: "光敏电阻的<strong>相对灵敏度与入射波长</strong>的关系称为（　）。",
      options: ["A. 伏安特性", "B. 光照特性", "C. 光谱特性", "D. 频率特性"],
      answer: "C", answerHtml: "<strong>C. 光谱特性</strong>",
      memoryHook: "见「波长」秒选光谱特性！" },
    { id: "cg-s44", section: "single", qType: "single", num: "选择44", badge: "高频易错",
      questionHtml: "下列关于光敏二极管和光敏三极管的对比<strong>不正确</strong>的是（　）。",
      options: [
        "A. 光敏二极管的光电流很小，光敏三极管的光电流则较大",
        "B. 光敏二极管与光敏三极管的暗电流相差不大",
        "C. 工作频率较高时，应选用光敏二极管；工作频率较低时，应选用光敏三极管",
        "D. 光敏二极管的线性特性较差，而光敏三极管有很好的线性特性"
      ],
      answer: "D", answerHtml: "<strong>D（说反了！）</strong>",
      memoryHook: "口诀：光敏二极管「小快直」（电流小、频率高/快、线性好），三极管「大慢弯」（电流大、频率低、线性差）！" },
    { id: "cg-s45", section: "single", qType: "single", num: "选择45",
      questionHtml: "红外辐射的物理本质是（　）。",
      options: ["A. 核辐射", "B. 微波辐射", "C. 热辐射", "D. 无线电波"],
      answer: "C", answerHtml: "<strong>C. 热辐射</strong>",
      memoryHook: "红外辐射 = 热辐射！" },
    { id: "cg-s46", section: "single", qType: "single", num: "选择46",
      questionHtml: "在红外技术中，一般将红外辐射分为四个区域，即近红外区、中红外区、远红外区和（　）。",
      options: ["A. 微波区", "B. 微红外区", "C. X射线区", "D. 极远红外区"],
      answer: "D", answerHtml: "<strong>D. 极远红外区</strong>",
      memoryHook: "近、中、远、极远（四个红外区）！" },
    { id: "cg-s47", section: "single", qType: "single", num: "选择47",
      questionHtml: "红外线是位于可见光中红色光以外的光线，它的波长范围大致在（　）到 1000μm 的频谱范围之内。",
      options: ["A. 0.76nm", "B. 1.76nm", "C. 0.76μm", "D. 1.76μm"],
      answer: "C", answerHtml: "<strong>C. 0.76μm</strong>",
      memoryHook: "可见光 0.38~0.76μm ⇒ 红外线从 0.76μm 到 1000μm（注意单位是 μm 不是 nm！）" },
    { id: "cg-s48", section: "single", qType: "single", num: "选择48", badge: "计算选择",
      questionHtml: "若已知超声波传感器垂直安装在被测介质底部，超声波在被测介质中的传播速度为 <strong>1460 m/s</strong>，测量时间间隔为 <strong>20 μs</strong>，则物位高度为（　）。",
      options: ["A. 29.2mm", "B. 14.6mm", "C. 7.3mm", "D. 条件不足，无法求出"],
      answer: "B", answerHtml: "<strong>B. 14.6mm</strong>",
      memoryHook: "超声波要走「来回」两趟！H = v·t / 2 = 1460 × 20×10⁻⁶ / 2 = 0.0146m = 14.6mm！别漏除以2！" },
    { id: "cg-s49", section: "single", qType: "single", num: "选择49",
      questionHtml: "下列关于智能传感器的功能描述<strong>错误</strong>的是（　）。",
      options: ["A. 自检功能", "B. 自校功能", "C. 自补偿功能", "D. 自动抗干扰功能"],
      answer: "D", answerHtml: "<strong>D. 自动抗干扰功能</strong>",
      memoryHook: "智能传感器经典三大「自」功能：自检(自诊断)、自校(自校准)、自补偿；没有「自动抗干扰功能」！" },
    { id: "cg-s50", section: "single", qType: "single", num: "选择50", badge: "高频易错",
      questionHtml: "下列关于智能传感器与传统传感器功能对比<strong>错误</strong>的是（　）。",
      options: ["A. 具有信号调理功能", "B. 具有自诊断、自校准功能", "C. 具有自适应、自调整功能", "D. 具有记忆、存储功能"],
      answer: "A", answerHtml: "<strong>A. 具有信号调理功能</strong>",
      memoryHook: "传统传感器也具有基本的信号调理功能，B/C/D才是智能传感器独有的优势！" },
    { id: "cg-s51", section: "single", qType: "single", num: "选择51",
      questionHtml: "某智能温度传感器内部带有微处理器，能够对敏感元件输出的信号进行非线性校正、温度补偿，并通过总线接口与上位机通信。下列关于该传感器的说法，正确的是（　）。",
      options: [
        "A. 敏感元件负责信号的运算与判断，微处理器只负责数据存储",
        "B. 非线性校正和温度补偿由硬件电路自动完成，与软件算法无关",
        "C. 微处理器的引入使传感器具备自校准、自诊断和数字通信能力",
        "D. 智能传感器输出的是被测量的原始模拟信号，需外加电路转换"
      ],
      answer: "C", answerHtml: "<strong>C</strong>",
      memoryHook: "微处理器带来：软件算法处理 + 自校准/自诊断 + 数字通信！" },
    { id: "cg-s52", section: "single", qType: "single", num: "选择52",
      questionHtml: "智能传感器与传统传感器相比，<strong>最本质的区别</strong>在于（　）。",
      options: [
        "A. 智能传感器采用更精密的敏感元件，测量精度更高",
        "B. 智能传感器内部集成微处理器，具备信号处理、判断与通信等功能",
        "C. 智能传感器体积更小、功耗更低，便于安装",
        "D. 智能传感器只能输出数字信号，不能输出模拟信号"
      ],
      answer: "B", answerHtml: "<strong>B</strong>",
      memoryHook: "最本质区别 = 内部集成微处理器（MCU/CPU）！" },
    { id: "cg-s53", section: "single", qType: "single", num: "选择53",
      questionHtml: "某自动门控制系统采用光电器件检测行人：无行人遮挡时器件受光，遮挡时器件失光，以此控制门的开闭。该器件最可能采用的光电器件是（　）。",
      options: ["A. 光电池", "B. 光敏电阻", "C. 光电管", "D. 热电偶"],
      answer: "B", answerHtml: "<strong>B. 光敏电阻</strong>",
      memoryHook: "受光阻值小、失光阻值大，自动门/路灯光控开关最常用「光敏电阻」！" },
    { id: "cg-s54", section: "single", qType: "single", num: "选择54",
      questionHtml: "光电效应按机理可分为外光电效应和内光电效应。下列光电器件中，基于<strong>外光电效应</strong>工作的是（　）。",
      options: ["A. 光敏电阻", "B. 光电管", "C. 光电池", "D. 光电二极管"],
      answer: "B", answerHtml: "<strong>B. 光电管</strong>",
      memoryHook: "外光电 = 光电管（与第38题重复，必考！）。" },

    // 二、判断题 1-10
    { id: "cg-tf1", section: "tf", qType: "tf", num: "判断1",
      questionHtml: "按照传感器蕴含的技术特征，可以分为普通传感器和微传感器。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 按蕴含的技术特征应分为普通传感器和<strong>智能传感器</strong>（或普通、微、智能三类）。",
      memoryHook: "漏了「智能传感器」→ ×！" },
    { id: "cg-tf2", section: "tf", qType: "tf", num: "判断2",
      questionHtml: "线性传感器的灵敏度为常数。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "y=kx+b 的导数 k 恒为常数 → √！" },
    { id: "cg-tf3", section: "tf", qType: "tf", num: "判断3",
      questionHtml: "光照越强光敏电阻的阻值越大。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 光照越强，载流子越多，阻值越<strong>小</strong>！",
      memoryHook: "亮阻小、暗阻大，说反了 → ×！" },
    { id: "cg-tf4", section: "tf", qType: "tf", num: "判断4",
      questionHtml: "压电式传感器目前多用于测量静态的力或压力。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 压电式只能测<strong>动态（交变）</strong>力/压力，不能测静态力！",
      memoryHook: "压电不能测静态力（电荷会漏光）→ ×！（判断8又考了一次！）" },
    { id: "cg-tf5", section: "tf", qType: "tf", num: "判断5",
      questionHtml: "随机误差则可通过找出产生原因并加以修正来消除。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 可找出规律修正消除的是<strong>系统误差</strong>；随机误差不能消除，只能多次测量求平均减小！",
      memoryHook: "能消除=系统误差；不能消除=随机误差 → ×！" },
    { id: "cg-tf6", section: "tf", qType: "tf", num: "判断6",
      questionHtml: "所有传感器都必须同时具备敏感元件、转换元件和转换电路三部分，缺一不可。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 很多传感器敏感元件与转换元件合二为一（如热电偶、压电晶体），并非缺一不可！",
      memoryHook: "见「必须…缺一不可」绝对词 → ×！" },
    { id: "cg-tf7", section: "tf", qType: "tf", num: "判断7",
      questionHtml: "传感器的重复性反映在相同条件下多次测量所得结果的一致程度。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "同条件同方向多次测量一致程度 = 重复性 → √！" },
    { id: "cg-tf8", section: "tf", qType: "tf", num: "判断8",
      questionHtml: "压电式传感器可以测量静态力。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 不能测静态力（电荷经有限输入阻抗泄漏）。",
      memoryHook: "同判断4，见压电测静态力直接 ×！" },
    { id: "cg-tf9", section: "tf", qType: "tf", num: "判断9",
      questionHtml: "外光电效应是物体受到光照后所产生的光电子只在物体内部运动，而不会逸出物体的现象。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 不逸出的是<strong>内光电效应</strong>；外光电效应是光电子<strong>逸出物体表面</strong>！",
      memoryHook: "外=逸出外部，内=留在内部，说反了 → ×！" },
    { id: "cg-tf10", section: "tf", qType: "tf", num: "判断10",
      questionHtml: "仪表的精度等级是根据引用误差来确定的。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "最大引用误差去掉%号就是精度等级 → √！" },

    // 三、填空题 1-10
    { id: "cg-f1", section: "fill", qType: "fill", num: "填空1",
      questionHtml: "传感器的共性就是利用物理定律或物质的物理、化学或生物特性，将非电量输入转换成 {{电量（或电信号）}} 输出。",
      answer: "电量（或电信号）", answerHtml: "<strong>电量（或电信号）</strong>",
      memoryHook: "非电量 → 电量/电信号。" },
    { id: "cg-f2", section: "fill", qType: "fill", num: "填空2",
      questionHtml: "动态特性所描述的传感器的输入-输出关系式中含 {{时间}} 变量。",
      answer: "时间", answerHtml: "<strong>时间</strong>",
      memoryHook: "动态含时间 t，静态不含时间 t（对照填空7）。" },
    { id: "cg-f3", section: "fill", qType: "fill", num: "填空3", badge: "注意「增加了」",
      questionHtml: "将两片同规格的压电元件采用并联的连接方法，与单片时相比，在外力作用下，正负电极的总电荷量增加了 {{1}} 倍。",
      answer: "1", answerHtml: "<strong>1</strong>（总电荷变为原来的 2 倍，即增加了 1 倍！）",
      memoryHook: "并联：总电荷=2Q（增加1倍）、总电容=2C（增加1倍）、电压=U不变！" },
    { id: "cg-f4", section: "fill", qType: "fill", num: "填空4",
      questionHtml: "在一定的光照射下，对光电管所加电压与所产生的光电流之间的关系称为光电管的 {{伏安}} 特性。",
      answer: "伏安", answerHtml: "<strong>伏安</strong>",
      memoryHook: "电压-电流 = 伏安特性。" },
    { id: "cg-f5", section: "fill", qType: "fill", num: "填空5",
      questionHtml: "热电阻 Cu<sub>50</sub> 是指当温度为 0℃ 时，电阻值为 {{50}} Ω。",
      answer: "50", answerHtml: "<strong>50</strong>",
      memoryHook: "型号下标数字就是 0℃ 阻值：Cu50=50Ω，Pt100=100Ω！" },
    { id: "cg-f6", section: "fill", qType: "fill", num: "填空6",
      questionHtml: "传感器的基本组成部分为敏感元件和 {{转换元件}} 。",
      answer: "转换元件", answerHtml: "<strong>转换元件</strong>",
      memoryHook: "敏感元件 + 转换元件。" },
    { id: "cg-f7", section: "fill", qType: "fill", num: "填空7",
      questionHtml: "静态特性所描述的传感器的输入-输出关系式中不含 {{时间}} 变量。",
      answer: "时间", answerHtml: "<strong>时间</strong>",
      memoryHook: "静态不含时间变量。" },
    { id: "cg-f8", section: "fill", qType: "fill", num: "填空8", badge: "注意「增加了」",
      questionHtml: "将两片同规格的压电元件采用并联的连接方法，与单片时相比，在外力作用下，正负电极的总电容量增加了 {{1}} 倍。",
      answer: "1", answerHtml: "<strong>1</strong>（总电容变为原来的 2 倍，即增加了 1 倍！）",
      memoryHook: "两电容并联 C总=C+C=2C，增加了 1 倍！" },
    { id: "cg-f9", section: "fill", qType: "fill", num: "填空9",
      questionHtml: "当光电管的阳极和阴极之间所加电压一定时，光通量与光电流之间的关系为光电管的 {{光照}} 特性。",
      answer: "光照", answerHtml: "<strong>光照</strong>",
      memoryHook: "光通量-光电流 = 光照特性。" },
    { id: "cg-f10", section: "fill", qType: "fill", num: "填空10",
      questionHtml: "热电阻 Pt<sub>100</sub> 是指当温度为 0℃ 时，电阻值为 {{100}} Ω。",
      answer: "100", answerHtml: "<strong>100</strong>",
      memoryHook: "Pt100 在 0℃ 时为 100Ω！" },

    // 四、计算题 1-10
    { id: "cg-c1", section: "calc", qType: "calc", num: "计算1", badge: "仪表选型必考",
      questionHtml: "现有精度等级为 <strong>0.5 的 0~300℃</strong>、<strong>0.5 的 0~200℃</strong> 和精度等级为 <strong>1.0 的 0~100℃</strong> 的温度计，要测量 <strong>80℃</strong> 的温度，采用哪一支更好？",
      answer: "选用 1.0级 0~100℃ 的温度计更好（最大绝对误差±1.0℃，相对误差1.25%，与0.5级0~200℃精度相同但更经济且量程利用率更高）",
      answerHtml: `<div class="ans-box">
        <p>① 0.5级、0~300℃：<span class="math">Δ<sub>1</sub> = 300×0.5% = ±{{1.5℃}}</span>，相对误差 <span class="math">γ<sub>1</sub> = 1.5/80 = {{1.875%}}</span></p>
        <p>② 0.5级、0~200℃：<span class="math">Δ<sub>2</sub> = 200×0.5% = ±{{1.0℃}}</span>，相对误差 <span class="math">γ<sub>2</sub> = 1.0/80 = {{1.25%}}</span></p>
        <p>③ 1.0级、0~100℃：<span class="math">Δ<sub>3</sub> = 100×1.0% = ±{{1.0℃}}</span>，相对误差 <span class="math">γ<sub>3</sub> = 1.0/80 = {{1.25%}}</span></p>
        <p><strong>结论：</strong>②和③精度完全相同（优于①），但 <strong>{{1.0级、0~100℃}}</strong> 仪表价格更低（更经济）且 80℃ 处于满量程 2/3 以上，量程利用率更合理，故选用 <strong>1.0级 0~100℃</strong> 更好！</p>
      </div>`,
      memoryHook: "口诀：先算每支表的 Δmax = 精度% × 量程，再除测量值算相对误差；误差打平时选「低等级(便宜)+小量程」的！",
      labId: "lab_cg_meter" },
    { id: "cg-c2", section: "calc", qType: "calc", num: "计算2",
      questionHtml: "某压力表精度等级为 <strong>2.5</strong>，量程为 <strong>0~1.5 MPa</strong>，求：可能出现的最大满刻度相对误差；可能出现的最大绝对误差。",
      answer: "最大满刻度相对误差 ±2.5%；最大绝对误差 ±0.0375 MPa",
      answerHtml: `<div class="ans-box">
        <p>① 最大满刻度相对误差（引用误差）：<strong>{{±2.5%}}</strong></p>
        <p>② 最大绝对误差：<span class="math">Δ<sub>max</sub> = ±1.5 × 2.5% = <strong>{{±0.0375 MPa}}</strong></span></p>
      </div>`,
      memoryHook: "口诀：满刻度相对误差就是精度等级加±%；最大绝对误差 = 量程 × 精度等级%！" },
    { id: "cg-c3", section: "calc", qType: "calc", num: "计算3", badge: "电桥压轴 · 含全桥图",
      questionHtml: "将 100Ω 应变片贴在弹性试件上，试件截面积 S=0.5×10<sup>−4</sup>m²，弹性模量 E=2×10<sup>11</sup>N/m²，由 5×10<sup>4</sup>N 拉力引起电阻变化 1Ω。<br>（1）求该应变片的灵敏度系数 K；<br>（2）将 R<sub>1</sub> 置于单臂测量电桥，电源直流 3V（桥臂比 1），求输出电压 U<sub>o</sub> 及非线性误差；<br>（3）若要使电压灵敏度提高为单臂时的 4 倍，应采用何种措施并绘制测量电桥。",
      answer: "(1)K=2；(2)Uo≈7.5mV(精确7.46mV)，非线性误差≈0.5%(精确0.4975%)；(3)采用全桥差动电桥(4片全工作，两拉两压)",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）灵敏度系数 K：</strong>
          <br>· 应力 <span class="math">σ = F/S = 5×10<sup>4</sup> / (0.5×10<sup>−4</sup>) = 1×10<sup>9</sup> N/m²</span>
          <br>· 应变 <span class="math">ε = σ/E = 10<sup>9</sup> / (2×10<sup>11</sup>) = {{5×10<sup>−3</sup>}}</span>
          <br>· 灵敏度系数 <span class="math">K = (ΔR/R)/ε = (1/100) / (5×10<sup>−3</sup>) = <strong>{{2}}</strong></span>
        </p>
        <p><strong>（2）单臂电桥输出及非线性误差（n=1）：</strong>
          <br>· 精确输出：<span class="math">U<sub>o</sub> = U·(ΔR/R) / [4 + 2(ΔR/R)] = 3×0.01 / 4.02 = <strong>{{7.46 mV}}</strong></span>（近似线性：<span class="math">U/4 · ΔR/R = <strong>{{7.5 mV}}</strong></span>）
          <br>· 非线性误差：<span class="math">γ<sub>L</sub> ≈ ΔR/(2R) = 0.01/2 = <strong>{{0.5%}}</strong></span>（精确值 0.4975%）
        </p>
        <p><strong>（3）提高 4 倍灵敏度措施：</strong>采用<strong>{{全桥差动电桥}}</strong>，四个桥臂全部贴工作应变片，使相邻桥臂变化符号相反（R<sub>1</sub>、R<sub>3</sub> 受拉 +ΔR；R<sub>2</sub>、R<sub>4</sub> 受压 −ΔR），此时 <span class="math">U<sub>o</sub> = U·(ΔR/R) = 30 mV</span>（单臂的 4 倍），且完全消除非线性误差和温度误差！</p>
      </div>`,
      svgId: "cg_full_bridge",
      memoryHook: "口诀：先算 ε=F/(ES)，再算 K=(ΔR/R)/ε；单臂 Uo=U/4·(ΔR/R)、非线性=ΔR/(2R)；提高4倍用「全桥差动(对臂同拉/同压)」！",
      labId: "lab_cg_strain" },
    { id: "cg-c4", section: "calc", qType: "calc", num: "计算4", badge: "等强度梁综合",
      questionHtml: "等强度梁式称重传感器，梁厚 H=6mm，梁宽 B=40mm，贴片处到固定端距离 L=100mm，E=2×10<sup>11</sup>Pa，g=10m/s²。粘贴 4 个相同应变片（K=2.0，R=100Ω）组成<strong>全桥差动电路</strong>，U=4V，秤台放置 m=10kg 物体。<br>（1）求梁表面应变 ε；<br>（2）求 ΔR<sub>1</sub>~ΔR<sub>4</sub> 及受力性质；<br>（3）求全桥输出 U<sub>o</sub>；<br>（4）改用单臂电桥求 U<sub>o</sub>′，并说明全桥优越性。",
      answer: "(1)ε=2.083×10⁻⁴(208.33με)；(2)上表面R1,R3受拉+0.0417Ω，下表面R2,R4受压-0.0417Ω；(3)Uo=1.67mV；(4)Uo'=0.417mV，全桥灵敏度高4倍+消非线性+自动温补",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）梁表面应变 ε：</strong><span class="math">F = mg = 10×10 = 100 N</span>（注意全部换算为米！L=0.1m, B=0.04m, H=0.006m）
          <br><span class="math">ε = 6FL / (EBH²) = (6×100×0.1) / (2×10<sup>11</sup>×0.04×0.006²) = <strong>{{2.083×10<sup>−4</sup>}}</strong>（208.33 με）</span>
        </p>
        <p><strong>（2）各片电阻变化量与受力：</strong>
          <br><span class="math">|ΔR| = K·ε·R = 2.0 × 2.083×10<sup>−4</sup> × 100 = <strong>{{0.0417 Ω}}</strong></span>（41.67 mΩ）
          <br>· 上表面对臂 {{R<sub>1</sub>、R<sub>3</sub> 受拉力}}：<span class="math">ΔR<sub>1</sub> = ΔR<sub>3</sub> = +0.0417 Ω</span>；
          <br>· 下表面对臂 {{R<sub>2</sub>、R<sub>4</sub> 受压力}}：<span class="math">ΔR<sub>2</sub> = ΔR<sub>4</sub> = −0.0417 Ω</span>。
        </p>
        <p><strong>（3）全桥输出电压：</strong><span class="math">U<sub>o</sub> = U·K·ε = 4 × 2.0 × 2.083×10<sup>−4</sup> = <strong>{{1.667 mV}}</strong></span></p>
        <p><strong>（4）单臂输出及全桥优越性：</strong><span class="math">U<sub>o</sub>′ = (1/4)U·K·ε = <strong>{{0.417 mV}}</strong></span>。
          <br>全桥优越性：① {{电压灵敏度提高为单臂的 4 倍}}；② {{无非线性误差}}（输出完全线性）；③ {{具有自动温度补偿功能}}。</p>
      </div>`,
      memoryHook: "口诀：等强度梁公式背死 ε = 6FL / (EBH²)，全换米制！全桥三优点：「灵4倍、无非线性、自动温补」！" },
    { id: "cg-c5", section: "calc", qType: "calc", num: "计算5", badge: "变气隙电感",
      questionHtml: "已知变气隙型电感式传感器铁芯截面积 S=16mm²，气隙总长度 0.8mm（即双气隙每侧 δ<sub>0</sub>=0.4mm），衔铁最大位移 ±0.08mm，N=3000 匝，d=0.06mm，ρ=1.75×10<sup>−6</sup>Ω·cm，f=4000Hz，忽略漏磁及铁损，求：（1）线圈初始电感值 L<sub>0</sub>；（2）线圈电感的最大变化量 ΔL。",
      answer: "(1) L0 = 0.2262 H (226.2 mH)；(2) 线性近似 ΔL = ±0.0452 H (±45.2 mH) [精确值 +0.0565 H / -0.0377 H]",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）初始电感值 L<sub>0</sub>：</strong>（注意 <span class="math">S=16×10<sup>−6</sup>m²</span>，总气隙 <span class="math">2δ<sub>0</sub>=0.8×10<sup>−3</sup>m</span>，<span class="math">μ<sub>0</sub>=4π×10<sup>−7</sup> H/m</span>）
          <br><span class="math">L<sub>0</sub> = μ<sub>0</sub>N²S / (2δ<sub>0</sub>) = (4π×10<sup>−7</sup> × 3000² × 16×10<sup>−6</sup>) / (0.8×10<sup>−3</sup>) = <strong>{{0.2262 H}}</strong></span>（226.2 mH）
        </p>
        <p><strong>（2）电感最大变化量 ΔL：</strong>（双气隙总长0.8mm ⇒ 单气隙 δ<sub>0</sub>=0.4mm，Δδ=±0.08mm，相对位移 Δδ/δ<sub>0</sub>=0.2）
          <br>· <strong>线性近似法（教材常用）：</strong><span class="math">ΔL ≈ ∓ L<sub>0</sub>·(Δδ/δ<sub>0</sub>) = ∓ 0.2262 × (0.08/0.4) = <strong>{{∓0.0452 H}}</strong></span>（∓45.2 mH）
          <br>· <strong>精确计算法：</strong>气隙减小时 <span class="math">L<sub>max</sub> = 0.2262/(1−0.2) = 0.2827H ⇒ +ΔL<sub>max</sub> = <strong>{{+0.0565 H}}</strong></span>；气隙增大时 <span class="math">L<sub>min</sub> = 0.2262/1.2 = 0.1885H ⇒ −ΔL = <strong>{{−0.0377 H}}</strong></span>。
        </p>
      </div>`,
      memoryHook: "口诀：L0 = μ0·N²·S / 总气隙，单位全换米！d、ρ、f 是干扰多余条件（仅算线圈电阻/Q值才用）！",
      labId: "lab_cg_induct" },
    { id: "cg-c6", section: "calc", qType: "calc", num: "计算6", badge: "变气隙差动灵敏度",
      questionHtml: "已知变气隙厚度传感器铁心截面积 S=16mm²，<strong>单个气隙厚度</strong> δ=0.4mm，衔铁最大位移 Δδ=±0.1mm，激励线圈匝数 N=2000 匝，μ<sub>0</sub>=4π×10<sup>−7</sup>H/m，f=3000Hz，忽略漏磁及铁损。<br>（1）求单线圈式初始电感值 L<sub>0</sub> 和灵敏度 ΔL/Δδ；<br>（2）若做成差动结构，灵敏度如何变化？求出其灵敏度。",
      answer: "(1) L0 = 0.1005 H (100.5 mH)，单线圈灵敏度 0.2513 H/mm (251.3 H/m)；(2) 灵敏度提高为原来的2倍，为 0.5027 H/mm (502.7 H/m)",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）单线圈式：</strong>（双气隙总长 2δ = 0.8mm = 0.8×10<sup>−3</sup>m）
          <br>· 初始电感：<span class="math">L<sub>0</sub> = μ<sub>0</sub>N²S / (2δ) = (4π×10<sup>−7</sup> × 2000² × 16×10<sup>−6</sup>) / (0.8×10<sup>−3</sup>) = <strong>{{0.1005 H}}</strong></span>
          <br>· 单线圈灵敏度：<span class="math">|ΔL/Δδ| = L<sub>0</sub> / δ = 0.1005 / 0.4mm = <strong>{{0.2513 H/mm}}</strong></span>（即 <strong>{{251.33 H/m}}</strong>）
        </p>
        <p><strong>（2）差动结构：</strong>灵敏度<strong>{{提高为单线圈时的 2 倍}}</strong>（且非线性误差大幅减小）：
          <br><span class="math">S<sub>差动</sub> = 2 × (L<sub>0</sub>/δ) = <strong>{{0.5027 H/mm}}</strong></span>（即 <strong>{{502.65 H/m}}</strong>）</p>
      </div>`,
      memoryHook: "口诀：记住单个气隙 δ 要乘 2 进分母算 L0！单灵敏度 = L0/δ，差动灵敏度 = 2·L0/δ！" },
    { id: "cg-c7", section: "calc", qType: "calc", num: "计算7", badge: "角位移电容",
      questionHtml: "角位移变面积型电容传感器：半圆形极板半径 r=10mm，极板间距 d=1mm，空气介质（ε<sub>r</sub>=1，ε<sub>0</sub>=8.85×10<sup>−12</sup>F/m）。<br>（1）求完全正对（θ=180°）时的初始电容量 C<sub>0</sub>；<br>（2）当动极板转过 40° 时，求此时电容量 C 及变化量 ΔC。",
      answer: "(1) C0 = 1.39 pF；(2) C = 1.08 pF，ΔC = -0.31 pF",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）初始电容量 C<sub>0</sub>：</strong>（r=0.01m, d=0.001m）
          <br>· 半圆面积 <span class="math">S<sub>0</sub> = (1/2)πr² = 0.5 × 3.1416 × 0.01² = 1.5708×10<sup>−4</sup> m²</span>
          <br>· <span class="math">C<sub>0</sub> = ε<sub>0</sub>ε<sub>r</sub>S<sub>0</sub> / d = 8.85×10<sup>−12</sup> × 1.5708×10<sup>−4</sup> / 10<sup>−3</sup> = <strong>{{1.39 pF}}</strong></span>
        </p>
        <p><strong>（2）转过 40° 时：</strong>剩余重叠角 180°−40° = 140°
          <br>· <span class="math">C = C<sub>0</sub> × (140°/180°) = 1.3902 × (14/18) = <strong>{{1.08 pF}}</strong></span>
          <br>· <span class="math">ΔC = C − C<sub>0</sub> = 1.0812 − 1.3902 = <strong>{{−0.31 pF}}</strong></span>（或 −C<sub>0</sub>×40/180 = −0.309 pF）
        </p>
      </div>`,
      memoryHook: "口诀：半圆面积 ½πr²，电容结果单位都是 pF（×10¹²）！转过 α° 电容就按 (180−α)/180 成正比缩小！",
      labId: "lab_cg_cap" },
    { id: "cg-c8", section: "calc", qType: "calc", num: "计算8", badge: "平行板电容",
      questionHtml: "平行极板式电容传感器，极板面积 S=100cm²，初始距离 d<sub>0</sub>=0.5mm，空气介质（ε<sub>r</sub>=1，ε<sub>0</sub>=8.85×10<sup>−12</sup>F/m）。<br>（1）求初始电容量 C<sub>0</sub>；<br>（2）若极板间距可测变化范围 Δd=0~0.05mm，求电容变化量范围；<br>（3）求该传感器的灵敏度 K。",
      answer: "(1) C0 = 177 pF；(2) 线性近似 0~17.7 pF（精确：增距 0~-16.09pF，减距 0~+19.67pF）；(3) K = 354 pF/mm",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）初始电容量 C<sub>0</sub>：</strong>（注意 <span class="math">100 cm² = 100×10<sup>−4</sup> = 0.01 m²</span>，<span class="math">d<sub>0</sub>=0.5×10<sup>−3</sup>m</span>）
          <br><span class="math">C<sub>0</sub> = ε<sub>0</sub>ε<sub>r</sub>S / d<sub>0</sub> = 8.85×10<sup>−12</sup> × 0.01 / (0.5×10<sup>−3</sup>) = <strong>{{177 pF}}</strong></span>
        </p>
        <p><strong>（2）电容变化量范围（Δd = 0~0.05mm）：</strong>
          <br>· <strong>线性近似：</strong><span class="math">|ΔC| ≈ C<sub>0</sub>·(Δd/d<sub>0</sub>) = 177 × (0.05/0.5) = <strong>{{0 ~ 17.7 pF}}</strong></span>
          <br>· <strong>精确计算：</strong>极距增大至 0.55mm 时 C=160.91pF ⇒ <span class="math">ΔC = <strong>{{0 ~ −16.09 pF}}</strong></span>；极距减小至 0.45mm 时 C=196.67pF ⇒ <span class="math">ΔC = <strong>{{0 ~ +19.67 pF}}</strong></span>。
        </p>
        <p><strong>（3）灵敏度 K：</strong><span class="math">K = |dC/dd| = C<sub>0</sub> / d<sub>0</sub> = 177 pF / 0.5 mm = <strong>{{354 pF/mm}}</strong></span>（或 3.54×10<sup>−7</sup> F/m）。</p>
      </div>`,
      memoryHook: "口诀：100cm² = 0.01m² 千万别换错！C0=177pF，灵敏度 K=C0/d0=354 pF/mm！" },
    { id: "cg-c9", section: "calc", qType: "calc", num: "计算9", badge: "热电偶必考 · 查分度表",
      questionHtml: "使用<strong>镍铬-镍硅（K型）热电偶</strong>，基准接点（冷端）为 <strong>30℃</strong>，测温接点为 <strong>400℃</strong> 时的温差电动势为多少？若仍使用该热电偶，测得某接点的温差电动势为 <strong>10.275 mV</strong>，则被测接点的温度为多少？（附表1见下）",
      answer: "E(400,30) = 15.192 mV；被测温度 t ≈ 282.35 ℃",
      answerHtml: `<div class="ans-box">
        <p>查表 1（参考端 0℃ 分度表）：<span class="math">E(30, 0) = {{1.203 mV}}</span>，<span class="math">E(400, 0) = {{16.395 mV}}</span></p>
        <p><strong>① 求 E(400, 30)：</strong>由中间温度定律：
          <br><span class="math">E(400, 30) = E(400, 0) − E(30, 0) = 16.395 − 1.203 = <strong>{{15.192 mV}}</strong></span>
        </p>
        <p><strong>② 已知 E(t, 30) = 10.275 mV 求温度 t：</strong>
          <br>· 先还原到 0℃ 参考端：<span class="math">E(t, 0) = E(t, 30) + E(30, 0) = 10.275 + 1.203 = <strong>{{11.478 mV}}</strong></span>
          <br>· 查表定位：280℃ 对应 <code>11.381 mV</code>，290℃ 对应 <code>11.793 mV</code>
          <br>· 线性插值：<span class="math">t = 280 + (11.478 − 11.381) / (11.793 − 11.381) × 10 = 280 + 2.35 = <strong>{{282.35 ℃}}</strong></span>
        </p>
      </div>`,
      memoryHook: "口诀：「求电势做减法，反求温度先加法（加冷端0℃电势），再夹逼查表做线性插值！」",
      labId: "lab_cg_thermo" },
    { id: "cg-c10", section: "calc", qType: "calc", num: "计算10", badge: "热电偶综合 · 含分度表",
      questionHtml: "汽车发动机冷却液监测采用镍铬-镍硅热电偶，冷端温度 t<sub>0</sub>=60℃，测得热电势 E<sub>AB</sub>(t, 60)=<strong>15 mV</strong>。求：<br>（1）冷端 0℃、热端 170℃ 时，求 E<sub>AB</sub>(170, 0)；<br>（2）冷端 60℃ 时，求测量端温度 t；<br>（3）<strong>中间温度定律应用的意义</strong>是什么？",
      answer: "(1) 6.939 mV；(2) E(t,0)=17.436 mV ⇒ t ≈ 424.61 ℃；(3) 只需编制0℃单张分度表即可查算任意冷端温度，且为冷端温度补偿和补偿导线奠定理论基础",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）直接查表 1（100行、70列）：</strong><span class="math">E<sub>AB</sub>(170, 0) = <strong>{{6.939 mV}}</strong></span></p>
        <p><strong>（2）求测量端温度 t：</strong>查表得 <span class="math">E<sub>AB</sub>(60, 0) = {{2.436 mV}}</span>
          <br>· <span class="math">E<sub>AB</sub>(t, 0) = E<sub>AB</sub>(t, 60) + E<sub>AB</sub>(60, 0) = 15 + 2.436 = <strong>{{17.436 mV}}</strong></span>
          <br>· 查表定位：420℃ 对应 <code>17.241 mV</code>，430℃ 对应 <code>17.664 mV</code>
          <br>· 线性插值：<span class="math">t = 420 + (17.436 − 17.241) / (17.664 − 17.241) × 10 = <strong>{{424.61 ℃}}</strong></span>
        </p>
        <p><strong>（3）中间温度定律的意义（背3点！）：</strong>
          <br>① 工业只需编制 <strong>{{参考端为 0℃ 的标准分度表}}</strong>，即可通过加减运算求出任意冷端温度下的热电势或真实温度；
          <br>② 为热电偶测温中采用 <strong>{{冷端温度补偿}}</strong> 提供了理论依据；
          <br>③ 为使用廉价 <strong>{{补偿导线}}</strong> 延伸冷端提供了理论基础。
        </p>
      </div>`,
      memoryHook: "口诀：算完加 E(60,0)=2.436 得 17.436mV，夹在 420~430℃ 插值得 424.61℃！意义背「0℃分度表 + 冷端补偿 + 补偿导线」！" },

    // 五、分析题 1-5
    { id: "cg-a1", section: "analysis", qType: "analysis", num: "分析1", badge: "带原图",
      questionHtml: "结合下图说明<strong>霍尔式微位移传感器</strong>是如何实现微位移测量的？",
      images: [{ src: "assets/images/cg_fig1_hall_disp.png", caption: "原Word图：霍尔式微位移传感器（两块同极性相对磁铁构成梯度磁场）" }],
      answer: "两同极性相对磁铁产生线性梯度磁场B=k·z；中点z=0时B=0、UH=0；霍尔片随被测物移动±Δz时，B正比变化，输出UH=KH·I·(dB/dz)·Δz，幅值反映大小、极性反映方向",
      answerHtml: `<ol class="ans-list">
        <li><strong>构建线性梯度磁场：</strong>两块相同永久磁铁<strong>{{同极性（N-N）相对放置}}</strong>，在中间气隙中形成磁感应强度 B 沿 z 轴均匀线性变化的梯度磁场（磁感应强度梯度 dB/dz 为常数），正中位置 z=0 处 {{B = 0}}；</li>
        <li><strong>恒流激励霍尔元件：</strong>将霍尔元件置于两磁铁中间并通以恒定控制电流 I，并与被测物体相连；</li>
        <li><strong>位移→电势线性转换：</strong>当被测物体带动霍尔元件偏离中心移动 ±Δz 时，霍尔片所处磁场变为 <span class="math">B = ±(dB/dz)·Δz</span>，输出霍尔电势 <span class="math">U<sub>H</sub> = K<sub>H</sub>·I·B = {{±K<sub>H</sub>·I·(dB/dz)·Δz}}</span>；</li>
        <li><strong>大小与方向判断：</strong>输出电势 U<sub>H</sub> 的<strong>{{大小与微位移 Δz 成正比}}</strong>，其<strong>{{正负极性直接反映位移方向（+Δz 或 −Δz）}}</strong>。</li>
      </ol>`,
      memoryHook: "口诀：「同极相对建梯度场 → 中心B=0 → 恒流I下动±Δz → UH大小看位移、正负看方向」！" },
    { id: "cg-a2", section: "analysis", qType: "analysis", num: "分析2", badge: "✨ 已修复原图乱码SVG",
      questionHtml: "结合下图分析<strong>差动变气隙厚度电感式传感器</strong>如何实现压力的测量。",
      svgId: "cg_diff_ind_pressure",
      answer: "压力P使C形弹簧管伸展变形→带动衔铁移动→一侧气隙减小(L1增大)、另一侧气隙增大(L2减小)→经交流电桥输出与P成正比的电压(差动提高灵敏度2倍、改善线性度)",
      answerHtml: `<ol class="ans-list">
        <li><strong>弹性敏感转换（P → Δδ）：</strong>当被测压力 P 进入 <strong>{{C 形弹簧管}}</strong> 时，弹簧管在压力作用下向外伸展变形，带动与自由端相连的<strong>{{衔铁}}</strong>向下（或向上）产生微小位移 Δδ；</li>
        <li><strong>差动电感变化（Δδ → ΔL）：</strong>衔铁位移使上下两个线圈的气隙发生<strong>{{相反方向的变化}}</strong>——一侧气隙减小（δ<sub>0</sub>−Δδ），磁阻减小、电感增大（L<sub>1</sub>=L<sub>0</sub>+ΔL）；另一侧气隙增大（δ<sub>0</sub>+Δδ），磁阻增大、电感减小（L<sub>2</sub>=L<sub>0</sub>−ΔL）；</li>
        <li><strong>交流电桥输出（ΔL → U<sub>o</sub>）：</strong>线圈 1、2 接成交流电桥相邻桥臂，输出电压 U<sub>o</sub> 与总电感变化量成正比，从而测出压力 P 的大小；</li>
        <li><strong>差动优势：</strong>灵敏度提高为单线圈的 <strong>{{2 倍}}</strong>，大幅减小非线性误差与温度/电磁干扰。</li>
      </ol>`,
      memoryHook: "口诀：「压力P → C形弹簧管变形 → 衔铁移 → 一隙小L↑一隙大L↓ → 交流电桥出压Uo（差动灵敏×2、线性好）」！" },
    { id: "cg-a3", section: "analysis", qType: "analysis", num: "分析3", badge: "带原图",
      questionHtml: "结合下图说明如何用<strong>霍尔式传感器测量转速</strong>。",
      images: [{ src: "assets/images/cg_fig3_hall_rpm.png", caption: "原Word图：霍尔式转速测量装置" }],
      answer: "转盘装m块小磁铁随输入轴旋转→每经过霍尔传感器输出一个霍尔电压脉冲→经整形放大送计数器测频率f→转速 n = 60f / m (r/min)",
      answerHtml: `<ol class="ans-list">
        <li><strong>结构组成：</strong>在随输入轴同步旋转的非导磁转盘边缘固定 <strong>{{m 块小磁铁}}</strong>（图示为 1 块），在转盘附近固定安装霍尔传感器（通以恒定激励电流）；</li>
        <li><strong>脉冲产生：</strong>转盘每转动一圈，小磁铁扫过霍尔传感器 m 次，磁场周期性变化使霍尔传感器输出 <strong>{{m 个电脉冲信号}}</strong>；</li>
        <li><strong>计数换算转速：</strong>霍尔脉冲经放大、整形电路后送入数字频率计/计数器测得单位时间脉冲频率 f（Hz），则被测转速为：<div class="math-block"><strong>{{n = 60f / m &nbsp;(r/min)}}</strong></div>（当 m=1 时，n = 60f r/min；增大磁铁数 m 可提高低速测量分辨率）。</li>
      </ol>`,
      memoryHook: "口诀：「转盘粘m块磁铁 → 每过霍尔出脉冲 → 整形计数测频f → 公式 n = 60f / m」！" },
    { id: "cg-a4", section: "analysis", qType: "analysis", num: "分析4", badge: "带原图",
      questionHtml: "结合下图分析<strong>（单线圈）变气隙厚度电感式传感器</strong>如何实现压力的测量。",
      images: [{ src: "assets/images/cg_fig4_ind_pres.png", caption: "原Word图：膜盒式变气隙厚度电感压力传感器" }],
      answer: "压力P进入膜盒→膜盒受压变形带动衔铁移动→气隙δ变化→磁路磁阻变化→线圈电感L与感抗ωL变化→交流回路电流表A读数变化，从而指示压力P",
      answerHtml: `<ol class="ans-list">
        <li><strong>力-位移转换：</strong>被测压力 P 作用在弹性敏感元件<strong>{{膜盒}}</strong>内部，使膜盒发生弹性膨胀/变形，带动固定在其顶部的<strong>{{衔铁}}</strong>上下移动；</li>
        <li><strong>位移-电感转换：</strong>衔铁移动改变其与铁芯之间的气隙厚度 <strong>{{δ}}</strong>，由 <span class="math">L = μ<sub>0</sub>N²S/(2δ)</span> 可知，气隙减小（P增大）→ 磁阻减小 → 线圈电感 L <strong>{{增大}}</strong>；</li>
        <li><strong>电感-电流测量：</strong>在恒压交流电源 U<sub>~</sub> 激励下，线圈感抗 <span class="math">X<sub>L</sub> = ωL</span> 随 L 变化，导致串联回路中的<strong>{{交流电流表 A 读数}}</strong>相应变化（L增大则电流减小），经标定即可读出压力 P。</li>
      </ol>`,
      memoryHook: "口诀：「压力P → 膜盒变形 → 衔铁移改气隙δ → 改电感L与感抗ωL → 交流电流表A指示压力」！" },
    { id: "cg-a5", section: "analysis", qType: "analysis", num: "分析5",
      questionHtml: "分析<strong>霍尔式传感器</strong>如何实现对<strong>磁场大小</strong>的测量。",
      answer: "通恒定激励电流I，霍尔片垂直置于被测磁场B中，输出霍尔电势 UH = KH·I·B 正比于B，经放大测量即可得磁场大小 B = UH/(KH·I)（且极性反映磁场方向）",
      answerHtml: `<ol class="ans-list">
        <li><strong>工作条件：</strong>给霍尔元件控制端通入<strong>{{恒定激励电流 I}}</strong>，并将霍尔元件平面<strong>{{垂直}}</strong>放置于被测磁场中（磁场磁感应强度为 B，夹角 θ=90°）；</li>
        <li><strong>物理原理（霍尔效应）：</strong>载流子在磁场中受洛伦兹力偏转，在霍尔元件两侧电极间建立霍尔电势：<div class="math-block"><strong>{{U<sub>H</sub> = K<sub>H</sub> · I · B}}</strong>（一般夹角为 U<sub>H</sub> = K<sub>H</sub>·I·B·sinθ）</div></li>
        <li><strong>磁场测量与换算：</strong>因为灵敏度系数 K<sub>H</sub> 和激励电流 I 均为已知常数，故测得的霍尔电势 U<sub>H</sub> 与被测磁感应强度 B 呈严格的<strong>{{线性正比关系}}</strong>，由 <span class="math">B = U<sub>H</sub> / (K<sub>H</sub>·I)</span> 即可直接测出磁场大小（高斯计/特斯拉计原理），且 U<sub>H</sub> 的正负极性反映磁场方向！</li>
      </ol>`,
      memoryHook: "口诀：「恒流I + 垂直入磁场B → UH = KH·I·B 线性正比 → 测UH算B，看正负辨磁极方向（高斯计原理）」！" }
  ]
};
