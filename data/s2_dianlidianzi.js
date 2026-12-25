window.EXAM_DATA = window.EXAM_DATA || {};
window.EXAM_DATA["dianlidianzi"] = {
  id: "dianlidianzi",
  name: "电力电子技术",
  shortName: "电力电子",
  code: "第2场 · 12/29 周二早八",
  color: "#D97706",
  examMeta: {
    date: "2026-12-29",
    weekday: "周二",
    startTime: "2026-12-29T07:50:00+08:00",
    endTime: "2026-12-29T09:50:00+08:00",
    timeRange: "07:50 ~ 09:50",
    room: "9411",
    seat: "13",
    invigilators: "谭静文 [主]",
    returnLoc: "竹逸A203",
    tags: ["⚠️ 早八 07:50", "🧮 可带无存储计算器", "大题占75分"],
    notice: "⚠️ 重要提醒：可带计算器（只能带不具备存储和通信功能的计算器，监考老师逐一核查！）。分析题40分 + 计算题35分 = 75分占绝对大头，3道计算题和4道分析题务必背透！"
  },
  examStructure: [
    { name: "单项选择题", detail: "5题 × 2分", score: 10 },
    { name: "填空题", detail: "10空 × 1分", score: 10 },
    { name: "判断题", detail: "5题 × 1分", score: 5 },
    { name: "分析题", detail: "3道大题", score: 40 },
    { name: "计算题", detail: "2道大题", score: 35 }
  ],
  cheatSheet: {
    formulas: [
      { title: "Buck 降压斩波", formulaHtml: "U<sub>o</sub> = D·E = (t<sub>on</sub>/T)·E &nbsp;|&nbsp; I<sub>o</sub> = (U<sub>o</sub> − E<sub>M</sub>) / R", note: "电流连续(L极大)；0 < D < 1，永远降压" },
      { title: "Boost 升压斩波", formulaHtml: "U<sub>o</sub> = U<sub>i</sub> / (1 − D) &nbsp;|&nbsp; I<sub>o</sub> = U<sub>o</sub> / R", note: "D = t<sub>on</sub>/T；永远升压" },
      { title: "Buck-Boost 升降压斩波", formulaHtml: "U<sub>o</sub> = [D / (1 − D)] · E（极性相反）", note: "0<α<0.5 降压；0.5<α<1 升压" },
      { title: "单相桥式全控整流(大电感)", formulaHtml: "U<sub>d</sub> = 0.9 U<sub>2</sub> cosα；I<sub>d</sub> = I<sub>2</sub> = U<sub>d</sub>/R；I<sub>VT</sub> = I<sub>d</sub>/√2", note: "最大反压 √2U<sub>2</sub>；U<sub>N</sub>=(2~3)√2U<sub>2</sub>；I<sub>N</sub>=(1.5~2)I<sub>VT</sub>/1.57" },
      { title: "三相半波可控整流", formulaHtml: "U<sub>d</sub> = 1.17 U<sub>2</sub> cosα（电阻负载 α≤30°连续）", note: "α减小 ⇒ U<sub>d</sub>增大；VT3导通时VT1承受电压 u<sub>ac</sub>" },
      { title: "单相交流调压移相范围", formulaHtml: "纯电阻：0 ≤ α ≤ π &nbsp;|&nbsp; 阻感负载：φ ≤ α ≤ π", note: "α=45°时正负半周各切掉前45°" }
    ],
    traps: [
      "PWM 是脉宽调制（不是幅值调制，也不是相控！），理论基础是「面积等效原理」。",
      "有源逆变只能用全控电路（不能用半控桥、不能接续流二极管！），题目选「三相半波可控整流电路」。",
      "开关频率最高的是 PowerMOSFET（单极型，无电导调制效应）；GTO/GTR不是都是晶闸管派生（GTR是双极型晶体管！）。",
      "双向晶闸管额定电流以「有效值」定义（不是平均值！）；普通晶闸管/电力二极管以平均值定义。",
      "三相全控桥：同相上下臂(VT1-VT4)相差 180°；共阳极组(或共阴极组)三个管依次相差 120°。",
      "原Word计算题3(3)笔误：U2=200V，√2U2=200×1.414=282.8V（原文档中间步骤误写为100√2，数值282.8V是对的！）。"
    ],
    quickPairs: [
      { q: "四种换流方式", a: "器件换流、电网换流、负载换流、强迫换流" },
      { q: "直流侧电压源/电流源逆变", a: "电压源→电压型；电流源→电流型（别写反！）" },
      { q: "GTR达林顿接法目的", a: "提高电流放大倍数 β（不是直接为得更大电流输出→×）" },
      { q: "单相全桥电压型逆变反馈无功器件", a: "反并联二极管" },
      { q: "晶闸管导通条件", a: "阳极承受正向电压 + 门极有触发脉冲电流" },
      { q: "GTO自关断3原因", a: "①α₂大灵敏 ②α₁+α₂≈1.05临界饱和 ③多元集成横向电阻小" }
    ]
  },
  sections: [
    { id: "fill", title: "一、填空题（14题）" },
    { id: "single", title: "二、单项选择题（14题）" },
    { id: "tf", title: "三、判断题（17题）" },
    { id: "calc", title: "四、计算题（3道大题 · 35分重点）" },
    { id: "analysis", title: "五、分析题（4道大题 · 40分重点）" }
  ],
  items: [
    // 填空题 1-14
    {
      id: "pe-f1", section: "fill", qType: "fill", num: "填空1",
      questionHtml: "电力电子技术是使用 {{电力电子}} 器件对电能进行 {{变换和控制}} 的技术。",
      answer: "电力电子；变换和控制",
      answerHtml: "<strong>电力电子</strong>；<strong>变换和控制</strong>",
      memoryHook: "定义题：电力电子器件 + 变换和控制。"
    },
    {
      id: "pe-f2", section: "fill", qType: "fill", num: "填空2",
      questionHtml: "电力二极管的正向平均电流是指电力二极管长期运行时，在指定壳温和散热条件下，其允许流过的最大工频正弦半波电流的 {{平均}} 值。",
      answer: "平均",
      answerHtml: "<strong>平均</strong>",
      memoryHook: "普通二极管/晶闸管看「平均值」，双向晶闸管看「有效值」。"
    },
    {
      id: "pe-f3", section: "fill", qType: "fill", num: "填空3",
      questionHtml: "在功率变换电路中，为了尽量提高电能变换的效率，所以器件只能工作在 {{开关}} 状态，这样才能降低 {{损耗}} 。",
      answer: "开关；损耗",
      answerHtml: "<strong>开关</strong>；<strong>损耗</strong>",
      memoryHook: "工作在开关状态 → 降低损耗、提高效率。"
    },
    {
      id: "pe-f4", section: "fill", qType: "fill", num: "填空4",
      questionHtml: "当晶闸管承受反向阳极电压时，不论门极加何种极性触发电压，晶闸管都将工作在 {{反向阻断}} 状态。",
      answer: "反向阻断",
      answerHtml: "<strong>反向阻断</strong>",
      memoryHook: "反压永远反向阻断，加门极脉冲也没用！"
    },
    {
      id: "pe-f5", section: "fill", qType: "fill", num: "填空5",
      questionHtml: "使直流输出电压从 {{最大值}} 至 {{0}} 的控制角变化范围称为移相范围。",
      answer: "最大值；0",
      answerHtml: "<strong>最大值</strong>；<strong>0</strong>",
      memoryHook: "移相范围 = 直流输出从 最大值 → 0 的 α 范围。"
    },
    {
      id: "pe-f6", section: "fill", qType: "fill", num: "填空6",
      questionHtml: "把直流电变成交流电的电路称为 {{逆变电路}} ，当交流侧有电源时称为 {{有源逆变}} ；当交流侧无电源时称为 {{无源逆变}} 。",
      answer: "逆变电路；有源逆变；无源逆变",
      answerHtml: "<strong>逆变电路</strong>；<strong>有源逆变</strong>；<strong>无源逆变</strong>",
      memoryHook: "DC→AC叫逆变；交流侧有电网/电源=有源，接负载无电源=无源。"
    },
    {
      id: "pe-f7", section: "fill", qType: "fill", num: "填空7",
      questionHtml: "交流调功电路和交流调压电路的 {{电路形式}} 完全相同，只是 {{控制方式}} 不同。",
      answer: "电路形式；控制方式",
      answerHtml: "<strong>电路形式</strong>；<strong>控制方式</strong>",
      memoryHook: "调压=每周期斩波控相，调功=以周波为单位通断，电路一模一样！"
    },
    {
      id: "pe-f8", section: "fill", qType: "fill", num: "填空8",
      questionHtml: "在单相全桥电压型逆变电路中，起反馈无功能量的元器件是 {{反并联二极管}} 。",
      answer: "反并联二极管",
      answerHtml: "<strong>反并联二极管</strong>",
      memoryHook: "电感无功能量回馈全靠「反并联二极管」(续流/反馈二极管)。"
    },
    {
      id: "pe-f9", section: "fill", qType: "fill", num: "填空9",
      questionHtml: "PWM 控制就是对脉冲的 {{宽度}} 进行调制的技术。",
      answer: "宽度",
      answerHtml: "<strong>宽度</strong>",
      memoryHook: "Pulse Width Modulation = 脉冲宽度调制。"
    },
    {
      id: "pe-f10", section: "fill", qType: "fill", num: "填空10",
      questionHtml: "按照能够被控制电路信号所控制的程度，可以把电力电子器件分为 {{不可控器件}} 、 {{半控型器件}} 、 {{全控型器件}} 三类；按照驱动电路加在电力电子器件控制端和公共端之间信号的性质，电力电子器件可分为 {{电流驱动型}} 和 {{电压驱动型}} 两类。",
      answer: "不可控器件、半控型器件、全控型器件；电流驱动型、电压驱动型",
      answerHtml: "<strong>不可控器件、半控型器件、全控型器件</strong>；<strong>电流驱动型、电压驱动型</strong>",
      memoryHook: "控程度分3类（不可/半/全）；驱动信号分2类（电流/电压）。"
    },
    {
      id: "pe-f11", section: "fill", qType: "fill", num: "填空11",
      questionHtml: "电力电子器件一般工作在 {{开关}} 状态。在通常情况下，电力电子器件功率损耗主要为 {{通态损耗}} ，而当器件开关频率较高时，功率损耗主要为 {{开关损耗}} 。",
      answer: "开关；通态损耗；开关损耗",
      answerHtml: "<strong>开关</strong>；<strong>通态损耗</strong>；<strong>开关损耗</strong>",
      memoryHook: "平时看通态损耗，高频看开关损耗。"
    },
    {
      id: "pe-f12", section: "fill", qType: "fill", num: "填空12",
      questionHtml: "升降压斩波电路输出电压极性与输入电压极性 {{相反}} 。",
      answer: "相反",
      answerHtml: "<strong>相反</strong>",
      memoryHook: "Buck-Boost / Cuk 输出极性均与输入「相反」。"
    },
    {
      id: "pe-f13", section: "fill", qType: "fill", num: "填空13",
      questionHtml: "电阻负载的特点是 {{电压与电流成正比，两者波形相同}} ；阻感负载的特点是 {{流过电感的电流不能发生突变}} 。",
      answer: "电压与电流成正比，两者波形相同；流过电感的电流不能发生突变",
      answerHtml: "<strong>电压与电流成正比，两者波形相同</strong>；<strong>流过电感的电流不能发生突变</strong>",
      memoryHook: "分析题2也考这句！电阻：同比例同波形；阻感：电感电流不能突变。"
    },
    {
      id: "pe-f14", section: "fill", qType: "fill", num: "填空14",
      questionHtml: "换流方式分为以下四种： {{器件换流}} 、 {{电网换流}} 、 {{负载换流}} 和 {{强迫换流}} 。",
      answer: "器件换流、电网换流、负载换流、强迫换流",
      answerHtml: "<strong>器件换流、电网换流、负载换流、强迫换流</strong>",
      memoryHook: "口诀：「器电负强」—— 器件、电网、负载、强迫。"
    },

    // 单选题 1-14
    {
      id: "pe-s1", section: "single", qType: "single", num: "单选1",
      questionHtml: "晶闸管，又称可控硅整流器，是一种典型的（　）。",
      options: ["A. 半控型器件", "B. 全控型器件", "C. 不可控型器件", "D. 以上都不是"],
      answer: "A", answerHtml: "<strong>A. 半控型器件</strong>",
      memoryHook: "晶闸管(SCR)=半控（只能控开不能控关）；二极管=不可控；IGBT/MOSFET/GTO/GTR=全控。"
    },
    {
      id: "pe-s2", section: "single", qType: "single", num: "单选2",
      questionHtml: "在 buck 电路中，输入电压 E=100V，占空比 α=0.5，则输出电压平均值 U<sub>o</sub>=（　）。",
      options: ["A. 50V", "B. 200V", "C. 25V", "D. -50V"],
      answer: "A", answerHtml: "<strong>A. 50V</strong>",
      memoryHook: "Buck 降压：Uo = α·E = 0.5 × 100 = 50V。",
      explainHtml: "Buck 为降压斩波电路，公式 Uo = αE = 0.5×100V = 50V。"
    },
    {
      id: "pe-s3", section: "single", qType: "single", num: "单选3",
      questionHtml: "实现直流变直流电的电能变换电路是（　）。",
      options: ["A. 整流电路", "B. 逆变电路", "C. 直流斩波电路", "D. 交交变频电路"],
      answer: "C", answerHtml: "<strong>C. 直流斩波电路</strong>",
      memoryHook: "AC→DC整流，DC→AC逆变，DC→DC直流斩波，AC→AC交流电力控制/交交变频。"
    },
    {
      id: "pe-s4", section: "single", qType: "single", num: "单选4",
      questionHtml: "对于升降压直流斩波电路，要实现<strong>升压</strong>，占空比的取值范围应为（　）。",
      options: ["A. 0<α<0.5", "B. 0<α<1", "C. 0.5<α<1", "D. 1<α<1.5"],
      answer: "C", answerHtml: "<strong>C. 0.5&lt;α&lt;1</strong>",
      memoryHook: "升降压以 0.5 为界：大于0.5升压，小于0.5降压！",
      explainHtml: "Uo = [α/(1-α)]E，当 0.5<α<1 时 α/(1-α)>1 实现升压。"
    },
    {
      id: "pe-s5", section: "single", qType: "single", num: "单选5",
      questionHtml: "对于升降压直流斩波电路，要实现<strong>降压</strong>，占空比的取值范围应为（　）。",
      options: ["A. 0<α<0.5", "B. 0<α<1", "C. 0.5<α<1", "D. 1<α<1.5"],
      answer: "A", answerHtml: "<strong>A. 0&lt;α&lt;0.5</strong>",
      memoryHook: "0<α<0.5 降压；0.5<α<1 升压。"
    },
    {
      id: "pe-s6", section: "single", qType: "single", num: "单选6",
      questionHtml: "三相桥式全控整流电路中<strong>同一相的上下两个桥臂</strong>，即 VT1 与 VT4，VT3 与 VT6，VT5 与 VT2，脉冲相差（　）。",
      options: ["A. 60°", "B. 90°", "C. 120°", "D. 180°"],
      answer: "D", answerHtml: "<strong>D. 180°</strong>",
      memoryHook: "口诀：同相上下差180°；同组(共阴/共阳)差120°；相邻触发号(1→2→3...)差60°！"
    },
    {
      id: "pe-s7", section: "single", qType: "single", num: "单选7",
      questionHtml: "取断态重复峰值电压和反向重复峰值电压中较小的一个，并规化为标准电压等级后，定为该晶闸管的（　）。",
      options: ["A. 额定电压", "B. 转折电压", "C. 击穿电压", "D. 阈值电压"],
      answer: "A", answerHtml: "<strong>A. 额定电压</strong>",
      memoryHook: "U_DRM 和 U_RRM 取较小值规化 → 额定电压。"
    },
    {
      id: "pe-s8", section: "single", qType: "single", num: "单选8",
      questionHtml: "下列电力电子器件中，开关频率最高的是（　）。",
      options: ["A. GTO", "B. GTR", "C. PowerMOSFET", "D. IGBT"],
      answer: "C", answerHtml: "<strong>C. PowerMOSFET</strong>",
      memoryHook: "单极型多子导电无少子存储时间 ⇒ MOSFET 频率最高（可达数百kHz~MHz）。"
    },
    {
      id: "pe-s9", section: "single", qType: "single", num: "单选9",
      questionHtml: "由电网提供换流电压的换流方式称为（　）。",
      options: ["A. 电网换流", "B. 负载换流", "C. 强迫换流", "D. 器件换流"],
      answer: "A", answerHtml: "<strong>A. 电网换流</strong>",
      memoryHook: "字面送分题：电网提供 → 电网换流。"
    },
    {
      id: "pe-s10", section: "single", qType: "single", num: "单选10",
      questionHtml: "以下电力电子器件，<strong>不适用于</strong>器件换流的是（　）。",
      options: ["A. IGBT", "B. MOSFET", "C. 晶闸管", "D. GTO"],
      answer: "C", answerHtml: "<strong>C. 晶闸管</strong>",
      memoryHook: "器件换流靠自身关断能力（仅全控器件），晶闸管是半控器件，不能自关断！"
    },
    {
      id: "pe-s11", section: "single", qType: "single", num: "单选11",
      questionHtml: "以下哪项描述升降压斩波电路的作用最准确。（　）",
      options: ["A. 仅能调节输出电压高低", "B. 调节输出电压高低与改变电压极性", "C. 仅能改变电压极性", "D. 能使输出电压升高并改变电压极性"],
      answer: "B", answerHtml: "<strong>B. 调节输出电压高低与改变电压极性</strong>",
      memoryHook: "既能升也能降（调高低），且输出极性反相（改极性）。"
    },
    {
      id: "pe-s12", section: "single", qType: "single", num: "单选12",
      questionHtml: "对三相全控桥中<strong>共阳极组</strong>的三个晶闸管来说，正常工作时触发脉冲相位应依次差（　）。",
      options: ["A. 60°", "B. 90°", "C. 120°", "D. 180°"],
      answer: "C", answerHtml: "<strong>C. 120°</strong>",
      memoryHook: "同组（共阳或共阴）三个管子平分360° ⇒ 依次差 120°！"
    },
    {
      id: "pe-s13", section: "single", qType: "single", num: "单选13",
      questionHtml: "设置附加的换流电路，给欲关断的晶闸管强迫施加反压或反电流的换流方式称为（　）。",
      options: ["A. 器件换流", "B. 电网换流", "C. 负载换流", "D. 强迫换流"],
      answer: "D", answerHtml: "<strong>D. 强迫换流</strong>",
      memoryHook: "附加换流电路强迫加反压/反流 → 强迫换流。"
    },
    {
      id: "pe-s14", section: "single", qType: "single", num: "单选14",
      questionHtml: "可实现<strong>有源逆变</strong>的电路为（　）。",
      options: ["A. 三相半控桥整流电路", "B. 三相半波可控整流电路", "C. 单相全控桥接续流二极管", "D. 单相半控桥整流电路"],
      answer: "B", answerHtml: "<strong>B. 三相半波可控整流电路</strong>",
      memoryHook: "有源逆变排除法：凡见「半控」「续流二极管」全踢掉，只留纯全控电路 B！"
    },

    // 判断题 1-17
    {
      id: "pe-tf1", section: "tf", qType: "tf", num: "判断1",
      questionHtml: "直流侧是电压源的称为电流型逆变电路。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 应为电压型逆变电路。",
      memoryHook: "电压源→电压型，说反了！"
    },
    {
      id: "pe-tf2", section: "tf", qType: "tf", num: "判断2",
      questionHtml: "直流侧是电流源的称为电压型逆变电路。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 应为电流型逆变电路。",
      memoryHook: "电流源→电流型，说反了！"
    },
    {
      id: "pe-tf3", section: "tf", qType: "tf", num: "判断3",
      questionHtml: "通过控制触发脉冲的相位来控制直流输出电压大小的方式称为 PWM 控制。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 控相位是「相控」，控脉冲宽度才是 PWM。",
      memoryHook: "控相位=相控整流；控脉宽=PWM。"
    },
    {
      id: "pe-tf4", section: "tf", qType: "tf", num: "判断4",
      questionHtml: "PWM 控制技术的重要理论基础是面积等效原理。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "PWM 核心理论 = 冲量相等(面积等效)原理！"
    },
    {
      id: "pe-tf5", section: "tf", qType: "tf", num: "判断5",
      questionHtml: "PWM 控制就是对脉冲的幅值进行调制的技术。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 是对脉冲的「宽度」调制。",
      memoryHook: "W=Width(宽度)，不是幅值！"
    },
    {
      id: "pe-tf6", section: "tf", qType: "tf", num: "判断6",
      questionHtml: "基于等效面积原理，PWM 波形可以等效成正弦交流波形。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "SPWM 正弦脉宽调制就是基于面积等效原理。"
    },
    {
      id: "pe-tf7", section: "tf", qType: "tf", num: "判断7",
      badge: "易错",
      questionHtml: "GTR 采用达林顿接法的目的是为了得到更大的电流输出。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 目的是为了获得更高的<strong>电流放大倍数 β</strong>（降低基极驱动电流需求）。",
      memoryHook: "达林顿接法 = 放大 β（不是为了增大最大输出电流）→ ×！"
    },
    {
      id: "pe-tf8", section: "tf", qType: "tf", num: "判断8",
      questionHtml: "电力 MOSFET 具有电导调制效应。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — MOSFET是单极型多子器件，<strong>没有</strong>电导调制效应（IGBT/GTR/二极管才有）。",
      memoryHook: "单极型 MOSFET 无电导调制效应；双极型才有！"
    },
    {
      id: "pe-tf9", section: "tf", qType: "tf", num: "判断9",
      questionHtml: "晶闸管在一个电源周期中处于通态的电角度称为逆变角。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 处于通态的电角度称为<strong>导通角 θ</strong>。",
      memoryHook: "通态电角度=导通角；β=π-α 才是逆变角。"
    },
    {
      id: "pe-tf10", section: "tf", qType: "tf", num: "判断10",
      questionHtml: "器件换流适用于全控型器件。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "全控型器件能自关断 ⇒ 适用器件换流。"
    },
    {
      id: "pe-tf11", section: "tf", qType: "tf", num: "判断11",
      questionHtml: "交流调功电路在每个电源周期都对输出电压波形进行控制。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 交流调功是以<strong>整数个电源周期</strong>为单位通断；每周期控波形的是「交流调压」。",
      memoryHook: "调压=每周期切波形；调功=整周波通断。"
    },
    {
      id: "pe-tf12", section: "tf", qType: "tf", num: "判断12",
      questionHtml: "三相半控桥整流电路可进行有源逆变。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 半控桥无法输出负直流电压，不能有源逆变。",
      memoryHook: "见「半控」能有源逆变直接判 ×！"
    },
    {
      id: "pe-tf13", section: "tf", qType: "tf", num: "判断13",
      questionHtml: "交交变频电路是把电网频率的交流电直接变换成可调频率的交流电的变流电路，因为没有中间直流环节，因此属于直接变频电路。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "交-交无直流环节 = 直接变频；交-直-交 = 间接变频。"
    },
    {
      id: "pe-tf14", section: "tf", qType: "tf", num: "判断14",
      questionHtml: "半控桥或有续流二极管的电路，因其整流电压 u<sub>d</sub> 不能出现负值，也不允许直流侧出现负极性的电动势，故不能实现有源逆变，欲实现有源逆变，只能采用全控电路。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "有源逆变铁律：必须纯全控，不能半控也不能有续流管！"
    },
    {
      id: "pe-tf15", section: "tf", qType: "tf", num: "判断15",
      badge: "易错",
      questionHtml: "GTO、GTR 都是晶闸管的派生器件。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — GTO是晶闸管派生，但 <strong>GTR</strong> 是电力晶体管（双极结型晶体管BJT），不是晶闸管派生！",
      memoryHook: "GTO=门极可关断晶闸管；GTR=巨型晶体管(非晶闸管) → ×！"
    },
    {
      id: "pe-tf16", section: "tf", qType: "tf", num: "判断16",
      questionHtml: "交流电力控制电路的工作原理是把晶闸管（<strong>反并联</strong>）在交流电路中，通过对晶闸管的控制就可以控制交流电力。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>（顺便记括号内考点词：<strong>反并联</strong>）",
      memoryHook: "晶闸管「反并联」在交流电路中控制正负半周交流电力 → √。"
    },
    {
      id: "pe-tf17", section: "tf", qType: "tf", num: "判断17",
      badge: "易错",
      questionHtml: "双向晶闸管的额定电流是以平均值定义的。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 双向晶闸管以<strong>有效值</strong>定义额定电流！",
      memoryHook: "正负半周对称平均值为0，所以双向晶闸管必须用「有效值」定义 → ×！"
    },

    // 计算题 1-3
    {
      id: "pe-c1", section: "calc", qType: "calc", num: "计算1",
      badge: "带原图 · 35分重点",
      questionHtml: "图1所示的<strong>降压斩波电路（Buck）</strong>中，已知电源电压 E=120V，电阻 R=4Ω，电感 L 值极大，E<sub>M</sub>=24V，T=60μs，t<sub>on</sub>=20μs。<br>（1）计算输出电压平均值 U<sub>o</sub>，输出电流平均值 I<sub>o</sub>；",
      images: [{ src: "assets/images/pe_fig1_buck.png", caption: "图1 降压斩波电路（Buck）" }],
      answer: "Uo = 40V，Io = 4A",
      answerHtml: `<div class="ans-box">
        <p>由题意，L 值极大，因此负载电流连续。</p>
        <p>① 输出电压平均值：<span class="math">U<sub>o</sub> = E × D = E × (t<sub>on</sub>/T) = 120 × (20/60) = <strong>{{40 V}}</strong></span></p>
        <p>② 输出电流平均值：<span class="math">I<sub>o</sub> = (U<sub>o</sub> − E<sub>M</sub>) / R = (40 − 24) / 4 = <strong>{{4 A}}</strong></span></p>
      </div>`,
      memoryHook: "口诀：先写「L极大⇒电流连续」，再算 Uo=E·(ton/T)，最后别忘减反电动势 EM 再除 R！",
      explainHtml: "注意电路负载带有反电动势 E<sub>M</sub>（如直流电机电枢），所以电流是 (U<sub>o</sub>−E<sub>M</sub>)/R，而不是直接 U<sub>o</sub>/R！如果没有 E<sub>M</sub>（纯阻感），就取 E<sub>M</sub>=0。",
      variantsHtml: "考试极可能只改 E、R、EM、T、ton 数值！使用下方计算器随机出题练习 3 组即可稳拿满分。",
      labId: "lab_pe_buck"
    },
    {
      id: "pe-c2", section: "calc", qType: "calc", num: "计算2",
      badge: "带原图 · 35分重点",
      questionHtml: "图2所示的<strong>升压斩波电路（Boost）</strong>中，已知 U<sub>i</sub>=100V，R=10Ω，L 值和 C 值极大，采用脉宽调制控制方式，当 T=90μs，t<sub>on</sub>=60μs，计算输出电压平均值 U<sub>o</sub>，输出电流平均值 I<sub>o</sub>。",
      images: [{ src: "assets/images/pe_fig2_boost.png", caption: "图2 升压斩波电路（Boost）" }],
      answer: "Uo = 300V，Io = 30A",
      answerHtml: `<div class="ans-box">
        <p>由题意，L 值和 C 值极大，因此电流连续。</p>
        <p>① 输出电压平均值：<span class="math">U<sub>o</sub> = U<sub>i</sub> × 1/(1 − D) = 100 × 1/(1 − 60/90) = 100 × 3 = <strong>{{300 V}}</strong></span></p>
        <p>② 输出电流平均值：<span class="math">I<sub>o</sub> = U<sub>o</sub> / R = 300 / 10 = <strong>{{30 A}}</strong></span></p>
      </div>`,
      memoryHook: "口诀：Boost 升压公式 Uo = Ui / (1 − ton/T)，占空比 D=2/3 ⇒ 放大 3 倍！",
      explainHtml: "注意区分 Buck 是乘 D，Boost 是除以 (1−D)。检验窍门：升压算出来的 Uo 一定大于 Ui！",
      labId: "lab_pe_boost"
    },
    {
      id: "pe-c3", section: "calc", qType: "calc", num: "计算3",
      badge: "带原图 · 压轴大题",
      questionHtml: "图3所示的<strong>单相桥式全控整流电路</strong>，U<sub>2</sub>=200V，负载中电阻 R=10Ω，L 值极大，当控制角 α=30° 时，请回答以下问题。（注意：cos30°=0.866，√2=1.414，结果保留两位小数）<br>（1）请作出 u<sub>d</sub>、i<sub>d</sub> 和 i<sub>2</sub> 的波形；<br>（2）求整流输出平均电压 U<sub>d</sub>，输出平均电流 I<sub>d</sub>，变压器二次侧电流有效值 I<sub>2</sub>；<br>（3）考虑安全裕量，确定晶闸管的额定电压和额定电流。",
      images: [{ src: "assets/images/pe_fig3_bridge.png", caption: "图3 单相桥式全控整流电路（阻感负载）" }],
      answer: "Ud=155.88V，Id=I2=15.59A；IVT=11.03A；UN=565.6~848.4V；IN=10.54~14.05A",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）波形：</strong>见下方标准波形图（注意大电感下 u<sub>d</sub> 在 π~π+α 出现负值，i<sub>d</sub> 为水平直线 I<sub>d</sub>，i<sub>2</sub> 为幅值 ±I<sub>d</sub>、相位滞后 α 的方波）。</p>
        <p><strong>（2）输出参数：</strong>
          <br>· <span class="math">U<sub>d</sub> = 0.9 U<sub>2</sub> cosα = 0.9 × 200 × 0.866 = <strong>{{155.88 V}}</strong></span>
          <br>· <span class="math">I<sub>d</sub> = U<sub>d</sub> / R = 155.88 / 10 = <strong>{{15.59 A}}</strong></span>
          <br>· <span class="math">I<sub>2</sub> = I<sub>d</sub> = <strong>{{15.59 A}}</strong></span>
        </p>
        <p><strong>（3）晶闸管选型（含安全裕量）：</strong>
          <br>· 最大反向电压：<span class="math">U<sub>RM</sub> = √2 U<sub>2</sub> = 1.414 × 200 = <strong>{{282.8 V}}</strong></span>
          <br>· 额定电压：<span class="math">U<sub>N</sub> = (2~3) × 282.8 = <strong>{{565.6 ~ 848.4 V}}</strong></span>
          <br>· 晶闸管电流有效值：<span class="math">I<sub>VT</sub> = I<sub>d</sub> / √2 = 15.59 / 1.414 = <strong>{{11.03 A}}</strong></span>
          <br>· 额定电流：<span class="math">I<sub>N</sub> = (1.5~2) × I<sub>VT</sub> / 1.57 = <strong>{{10.54 ~ 14.05 A}}</strong></span>
        </p>
      </div>`,
      answerImages: [{ src: "assets/images/pe_fig3_wave.jpg", caption: "图3 解答：单相桥式全控整流（大电感负载）ud、id、i2 波形" }],
      memoryHook: "口诀：Ud=0.9U2cosα；Id=I2；IVT=Id/√2；压裕(2~3)倍√2U2；流裕(1.5~2)倍IVT除1.57！",
      explainHtml: `<div class="callout-warn">⚠️ <strong>原文档笔误提示：</strong>老师Word答案第10页公式误写为 <code>√2U2 = 100√2 = 282.8V</code>，实际是 <code>200×1.414 = 282.8V</code>，考试别抄错成100！</div>
      <p>记住为什么要除以 1.57（即 π/2）：因为晶闸管额定电流 I<sub>T(AV)</sub> 按正弦半波平均值定义，其波形系数为 1.57，由有效值 I<sub>VT</sub> 换算额定值必须除 1.57 再乘 1.5~2 安全裕量！</p>`,
      labId: "lab_pe_bridge"
    },

    // 分析题 1-4
    {
      id: "pe-a1", section: "analysis", qType: "analysis", num: "分析1",
      badge: "带原图 · 40分重点",
      questionHtml: "图4为<strong>单相交流调压电路</strong>，试根据该电路回答以下问题：<br>（1）请写出晶闸管 VT1 的导通条件；<br>（2）当 α=45° 时，绘出输出电压 u<sub>o</sub> 和输出电流 i<sub>o</sub> 的波形；<br>（3）该电路 α 的移相范围为？若为阻感负载，该电路 α 的移相范围为？",
      images: [{ src: "assets/images/pe_fig4_ac.png", caption: "图4 单相交流调压电路" }],
      answer: "(1)阳极正压+门极触发脉冲；(2)正负半周各滞后45°导通至过零；(3)纯电阻 0≤α≤π；阻感 φ≤α≤π",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）VT1导通条件：</strong>{{阳极承受正向电压}}；{{门极有触发脉冲电流}}。</p>
        <p><strong>（2）α=45° 波形：</strong>见下方标准图（纯电阻负载下 u<sub>o</sub> 与 i<sub>o</sub> 同相位、同形状，正半周 π/4~π 导通，负半周 5π/4~2π 导通）。</p>
        <p><strong>（3）移相范围：</strong>
          <br>· 纯电阻负载：<strong>{{0 ≤ α ≤ π}}</strong>
          <br>· 阻感负载：<strong>{{φ ≤ α ≤ π}}</strong>（φ 为负载阻抗角）
        </p>
      </div>`,
      answerImages: [{ src: "assets/images/pe_fig4_wave.png", caption: "图4 解答：α=45° 时 uo 与 io 波形" }],
      memoryHook: "口诀：导通两条件「正压+脉冲」；纯阻移相 0~π，阻感移相 φ~π；画图正负半周各切掉前45°！",
      explainHtml: "阻感负载时，若 α < φ，由于电感续流上一晶闸管还未关断，另一晶闸管触发脉冲到来时无法导通，只能得到单向脉冲电流甚至不可控，因此有效移相起点从 φ 开始。"
    },
    {
      id: "pe-a2", section: "analysis", qType: "analysis", num: "分析2",
      badge: "带原图 + 补全交互波形",
      questionHtml: "图5为<strong>三相半波可控整流电路</strong>，请分析并回答以下问题：<br>（1）VT3 导通时，试分析 VT1 承受的电压大小；<br>（2）请写出电阻负载、阻感负载有何特点；<br>（3）要想增加直流输出电压平均值，控制角 α 应如何变化；<br>（4）电阻负载时，画出 α=0°、α=30°、α=60° 等电压 u<sub>d</sub> 的波形。",
      images: [{ src: "assets/images/pe_fig5_3ph.png", caption: "图5 三相半波可控整流电路" }],
      answer: "(1) u_ac；(2) 电阻同比例同波形，阻感电感电流不能突变；(3) 减小α；(4) 见下方α=0°/30°/60°波形",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）VT1承受电压：</strong><strong>{{u<sub>ac</sub>}}</strong>（u<sub>a</sub> − u<sub>c</sub>，即线电压）。</p>
        <p><strong>（2）负载特点：</strong>
          <br>· 电阻负载：{{电压与电流成正比，两者波形相同}}；
          <br>· 阻感负载：{{流过电感的电流不能发生突变}}。
        </p>
        <p><strong>（3）控制角变化：</strong><strong>{{减小}}</strong>。因三相半波直流输出电压 <span class="math">U<sub>d</sub> = 1.17 U<sub>2</sub> cosα</span>，随 α 减小，cosα 增大，直流输出电压增大。</p>
        <p><strong>（4）电阻负载 α=0°、30°、60° 波形（原Word省略，已为你精准补全！）：</strong>
          <br>· <strong>α=0°</strong>：自然换相点(30°, 150°, 270°)换相，u<sub>d</sub> 为三相正半波<strong>上包络线</strong>（连续）；
          <br>· <strong>α=30°</strong>：60°/180°/300°触发，刚过零即换相，处于<strong>连续与断续临界点</strong>；
          <br>· <strong>α=60°</strong>：90°/210°/330°触发，每相导通到180°自然过零关断，出现 <strong>30° 零电平断续段</strong>！
        </p>
      </div>`,
      svgId: "pe_3phase_waves",
      memoryHook: "口诀：VT3通VT1压 u_ac；增压减小α；30°是三相半波电阻负载的临界点——0°连续包络、30°刚好触零、60°断续缺口！",
      explainHtml: "为什么VT3导通时VT1压降为 u<sub>ac</sub>？因为VT3导通将公共阴极钳位在 c 相电位 u<sub>c</sub>，而VT1阳极接 a 相电位 u<sub>a</sub>，所以 u<sub>VT1</sub> = u<sub>a</sub> − u<sub>c</sub> = u<sub>ac</sub>！同理若问VT2导通时VT1压降，则是 u<sub>ab</sub>！",
      labId: "lab_pe_3phase"
    },
    {
      id: "pe-a3", section: "analysis", qType: "analysis", num: "分析3",
      badge: "带原图 · 4时段必背",
      questionHtml: "如图6所示为<strong>单相半桥逆变电路</strong>，分析并画出其输出电压 u<sub>o</sub> 和输出电流 i<sub>o</sub> 的波形，并根据输出波形简要描述其工作过程中各时间段的电流通路及各器件工作状态。",
      images: [{ src: "assets/images/pe_fig6_halfbridge.png", caption: "图6 单相半桥电压型逆变电路" }],
      answer: "0~t1:VD1通(回馈上电容)；t1~t2:V1通(正向供电)；t2~t3:VD2通(续流回馈下电容)；t3~t4:V2通(反向供电)",
      answerHtml: `<div class="ans-box">
        <p><strong>波形规律：</strong>u<sub>o</sub> 为幅值 <strong>±U<sub>d</sub>/2</strong> 的方波；感性负载下 i<sub>o</sub> 滞后于 u<sub>o</sub>，呈锯齿/三角近似波。</p>
        <ol class="ans-list">
          <li><strong>0 ~ t<sub>1</sub> 时段：</strong>{{VD1 导通}}，i<sub>o</sub> &lt; 0，负载电感释放能量，通过 VD1 向直流侧（上电容）{{回馈能量}}；</li>
          <li><strong>t<sub>1</sub> ~ t<sub>2</sub> 时段：</strong>{{V1 导通}}，i<sub>o</sub> &gt; 0，直流侧（上电容）经 V1 向负载{{正向供电}}；</li>
          <li><strong>t<sub>2</sub> ~ t<sub>3</sub> 时段：</strong>V1 关断、{{VD2 导通}}，i<sub>o</sub> &gt; 0，电感续流并通过 VD2 向直流侧（下电容）{{回馈能量}}；</li>
          <li><strong>t<sub>3</sub> ~ t<sub>4</sub> 时段：</strong>{{V2 导通}}，i<sub>o</sub> &lt; 0，直流侧（下电容）经 V2 向负载{{反向供电}}。</li>
        </ol>
      </div>`,
      answerImages: [{ src: "assets/images/pe_fig6_wave.png", caption: "图6 解答：单相半桥逆变 uo、io 波形及各时段导通器件" }],
      memoryHook: "口诀：「VD1 → V1 → VD2 → V2」交替上场！二极管负责「电感回馈」，开关管负责「直流供电」！",
      explainHtml: "看图记住一个窍门：u<sub>o</sub> 和 i<sub>o</sub> <strong>同号</strong>（都正或都负）时是直流侧向负载供电（V1 或 V2 通）；u<sub>o</sub> 和 i<sub>o</sub> <strong>异号</strong>时是电感向直流侧回馈能量（VD1 或 VD2 通）！"
    },
    {
      id: "pe-a4", section: "analysis", qType: "analysis", num: "分析4",
      badge: "带原图 · 3点踩分",
      questionHtml: "图7为 <strong>GTO 的双晶体管模型及其工作原理图</strong>。请写出这种器件具备<strong>自关断能力</strong>的原因。",
      images: [{ src: "assets/images/pe_fig7_gto.png", caption: "图7 GTO 双晶体管模型及工作原理图" }],
      answer: "①α₂较大，V2控制灵敏；②α₁+α₂≈1.05临界饱和不深；③多元集成结构P2横向电阻小，易于门极抽出大电流",
      answerHtml: `<ol class="ans-list">
        <li>GTO 在设计时 <strong>{{α<sub>2</sub> 较大}}</strong>，这样晶体管 V<sub>2</sub> {{控制灵敏}}，易于 GTO 关断；</li>
        <li>GTO 导通时 <strong>{{α<sub>1</sub> + α<sub>2</sub> 更接近于 1}}</strong>（普通晶闸管 α<sub>1</sub>+α<sub>2</sub> ≥ 1.15，而 GTO 为 {{α<sub>1</sub>+α<sub>2</sub> ≈ 1.05}}），GTO 的{{饱和程度不深}}，接近于{{临界饱和}}，为门极控制关断提供了有利条件；</li>
        <li><strong>{{多元集成结构}}</strong>使每个 GTO 元阴极面积很小，门极和阴极间距离大为缩短，使得 P<sub>2</sub> 极区{{横向电阻很小}}，从而使从门极抽出较大的电流成为可能。</li>
      </ol>`,
      memoryHook: "口诀：「一灵敏（α₂大）、二浅饱和（α₁+α₂≈1.05）、三低横阻（多元集成抽大流）」。",
      explainHtml: "普通晶闸管导通后深度饱和（α₁+α₂≥1.15），且阴极宽大横向电阻高，门极抽不出足够电流；GTO 从结构与参数三方面解决了这三个问题。"
    }
  ]
};
