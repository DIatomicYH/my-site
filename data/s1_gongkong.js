window.EXAM_DATA = window.EXAM_DATA || {};
window.EXAM_DATA["gongkong"] = {
  id: "gongkong",
  name: "工业控制网络",
  shortName: "工控网络",
  code: "第1场 · 12/28 周一",
  color: "#E05A47",
  examMeta: {
    date: "2026-12-28",
    weekday: "周一",
    startTime: "2026-12-28T13:50:00+08:00",
    endTime: "2026-12-28T15:50:00+08:00",
    timeRange: "13:50 ~ 15:50",
    room: "9404",
    seat: "28",
    invigilators: "杨佳义 [主]、张清蓉 [辅]",
    returnLoc: "竹逸A304",
    tags: ["首战最紧急", "计算+画图", "写公式和单位"],
    notice: "老师特别强调：计算题务必写清公式与单位，不要只写结果！PPT中蓝框与思考云均是重点举一反三变式题，已全部给出完整解答与交互算题器。"
  },
  cheatSheet: {
    formulas: [
      { title: "比特率与波特率", formulaHtml: "S<sub>b</sub> = S<sub>B</sub> · log<sub>2</sub>N", note: "S<sub>b</sub> 单位 bit/s(bps)，S<sub>B</sub> 单位 Baud，N 为进制数（4进制×2，8进制×3）" },
      { title: "香农信道容量", formulaHtml: "SNR = 10 lg(S/N) &nbsp;⇒&nbsp; C = W · log<sub>2</sub>(1 + S/N)", note: "SNR=20dB ⇒ S/N=100；SNR=10dB ⇒ S/N=10；W 用 Hz，C 单位 bit/s" },
      { title: "曼彻斯特编码(IEEE 802.3)", formulaHtml: "0 = 高→低跳变 &nbsp;|&nbsp; 1 = 低→高跳变", note: "每位中间必跳变，口诀：低升1、高降0" },
      { title: "CRC 校验四步法", formulaHtml: "补 r 个 0 → 除数=多项式系数 → 模2除(异或) → 原序列+余数", note: "r 为生成多项式最高次数；余数位数固定为 r 位" },
      { title: "PROFINET IO 刷新时间", formulaHtml: "t = 因子 × 31.25μs &nbsp;|&nbsp; t<sub>i</sub> = t × 2<sup>缩放比例</sup> &nbsp;|&nbsp; T = max(t<sub>i</sub>)", note: "最小刷新周期缩放指数为0（×2<sup>0</sup>=1）" },
      { title: "CAN SJA1000 位定时", formulaHtml: "t<sub>CLK</sub>=1/f<sub>osc</sub>；t<sub>SCL</sub>=2t<sub>CLK</sub>(BRP+1)；t<sub>SJW</sub>=t<sub>SCL</sub>(SJW+1)", note: "t<sub>bit</sub> = t<sub>SCL</sub> + t<sub>TSEG1</sub> + t<sub>TSEG2</sub> = t<sub>SCL</sub>(1 + TSEG1+1 + TSEG2+1)" },
      { title: "CAN 标准帧最短中断时间", formulaHtml: "总位数 = 44 + 8×字节数 + 3(间歇) &nbsp;⇒&nbsp; t = 总位数 × t<sub>bit</sub>", note: "44位 = SOF(1)+仲裁(12)+控制(6)+CRC(16)+ACK(2)+EOF(7)" },
      { title: "CAN 验收滤波(ACR/AMR)", formulaHtml: "[(ID高8位 ⊙ ACR) | AMR] == 11111111B ⇒ 接收", note: "同或(相同为1)，再与AMR按位或(有1为1)，结果全为1才接收" }
    ],
    traps: [
      "原PPT第10页笔误：16 × 31.25μs = 500μs = 0.5ms（原PPT误写为1000μs=0.5ms，考试务必写500μs=0.5ms！）",
      "CAN总线优先级仲裁：ID 越小优先级越高（显性0压制隐性1），所以“ID越大优先级越高”是错的（×）！",
      "S7单边通信：PUT 是写、GET 是读，双方PLC需在同一子网；ADDR=远程目标地址，SD/RD=本地地址。",
      "CRC除数要补齐缺项的0！例如 x⁴+x³+1 → 11001，x⁴+x²+1 → 10101。"
    ],
    quickPairs: [
      { q: "工控网络5大特点", a: "实时性、开放性、可靠性、环境适应性、安全性" },
      { q: "工控网络3大分类", a: "现场总线、工业以太网、工业无线通信技术" },
      { q: "通信传输3种模式", a: "单工、半双工、全双工（√）" },
      { q: "CAN位同步方式", a: "硬同步、重同步（√）" },
      { q: "PROFIBUS-DP工作过程", a: "参数化、组态、数据交换（√）" },
      { q: "CAN显性/隐性电平", a: "显性=0，隐性=1（√）；ID越小优先级越高" }
    ]
  },
  sections: [
    { id: "concept", title: "必背核心概念（特点/分类/S7/CAN）" },
    { id: "tf", title: "判断题与高频客观自测" },
    { id: "calc", title: "计算、画图与分析大题（含老师变式）" }
  ],
  items: [
    {
      id: "gk-c1",
      section: "concept",
      qType: "cloze",
      num: "考点1",
      badge: "简答/填空必背",
      questionHtml: "工业控制网络的五大<strong>特点</strong>及其核心关键词是什么？",
      answer: "实时性、开放性、可靠性、环境适应性、安全性",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{实时性}}</strong>：强调传输{{确定性}}，保证控制{{时序}}，满足运动控制、闭环控制需求；</li>
        <li><strong>{{开放性}}</strong>：遵循国际标准，实现{{不同厂商设备互联互通}}，方便集成和升级；</li>
        <li><strong>{{可靠性}}</strong>：依靠{{冗余机制}}、{{故障诊断}}，{{减少停机风险}}；</li>
        <li><strong>{{环境适应性}}</strong>：硬件能够承受车间高温、振动、电磁干扰等{{恶劣工况}}；</li>
        <li><strong>{{安全性}}</strong>：针对工控场景做好{{分区隔离}}、{{访问管控}}，防止攻击造成生产事故。</li>
      </ol>`,
      memoryHook: "口诀：「实开可环安」—— 实时确定时序、开放互联互通、可靠冗余诊断、环境抗恶劣工况、安全隔离管控。",
      explainHtml: "PPT第1页全页标黄标红重点！考试常以简答题或填空题形式出现，优先把5个标题和每个标红词背熟。"
    },
    {
      id: "gk-c2",
      section: "concept",
      qType: "cloze",
      num: "考点2",
      badge: "分类必背",
      questionHtml: "工业控制网络技术的三大<strong>分类</strong>及各类典型代表协议有哪些？控制系统演进方向是什么？",
      answer: "现场总线、工业以太网、工业无线通信技术；由集中式向分布式演进",
      answerHtml: `<ul class="ans-list">
        <li>三大类：<strong>{{现场总线}}</strong>、<strong>{{工业以太网}}</strong>、<strong>{{工业无线通信技术}}</strong>；</li>
        <li><strong>现场总线</strong>：{{PROFIBUS DP}}、FF、WorldFIP、{{HART}} 等；</li>
        <li><strong>工业以太网</strong>：{{PROFINET}}、EtherCAT、EtherNet/IP、{{Modbus TCP}}、{{TSN}} 等；</li>
        <li><strong>工业无线</strong>：ZigBee、{{WirelessHART}}、ISA100.11a、{{WIA-PA/FA}}、{{Wi-Fi}} 等；</li>
        <li>演进趋势：控制系统由 <strong>{{集中式}}</strong> 向 <strong>{{分布式}}</strong> 演进。</li>
      </ul>`,
      memoryHook: "口诀：总线记 DP/HART；以太网记 PROFINET/Modbus TCP/TSN；无线记 WirelessHART/WIA/Wi-Fi；集中→分布。",
      explainHtml: "注意区分 PROFIBUS DP（现场总线）与 PROFINET（工业以太网）；HART（现场总线）与 WirelessHART（工业无线）。"
    },
    {
      id: "gk-c3",
      section: "concept",
      qType: "cloze",
      num: "考点3",
      badge: "概念对比",
      questionHtml: "区分通信系统性能指标：<strong>信息传输速率（比特率）</strong> 与 <strong>码元传输速率（波特率）</strong> 的定义、单位及换算关系。",
      answer: "比特率 S_b (bit/s或bps)；波特率 S_B (Baud)；S_b = S_B log2(N)",
      answerHtml: `<table class="mini-table">
        <tr><th>指标名称</th><th>别名与单位</th><th>核心定义与公式</th></tr>
        <tr><td>信息传输速率</td><td><strong>{{比特率}}</strong>（{{bit/s 或 bps}}）</td><td>单位时间内传输数据的{{二进制位数}}。N进制码元信息量为 {{log₂N}} 比特。</td></tr>
        <tr><td>码元传输速率</td><td><strong>{{波特率}}</strong>（{{Baud}}）</td><td>单位时间内传输的{{码元数目}}。换算：<strong>{{S<sub>b</sub> = S<sub>B</sub> log₂N}}</strong></td></tr>
      </table>`,
      memoryHook: "口诀：比特率看「二进制位数(bps)」，波特率看「码元数目(Baud)」，关系 S_b = S_B·log₂N。",
      explainHtml: "信道一定时，比特率越高，通信系统的<strong>有效性</strong>越好。"
    },
    {
      id: "gk-c4",
      section: "concept",
      qType: "cloze",
      num: "考点4",
      badge: "带原图 · 高频",
      questionHtml: "西门子 <strong>S7 通信</strong> 建立前提、PUT/GET 指令含义及通信类型，以及参数 ID、ADDR、SD/RD 的作用是什么？",
      answer: "同一子网；PUT写/GET读；单边通信；ID连接参数、ADDR远程目标地址、SD/RD本地数据地址",
      answerHtml: `<ul class="ans-list">
        <li>建立前提：通信双方 PLC 需要配置在 <strong>{{同一个子网}}</strong>；</li>
        <li>指令与通信类型：<strong>{{PUT（写）}}</strong> / <strong>{{GET（读）}}</strong> 属于 <strong>{{单边通信}}</strong> 的调用指令；</li>
        <li><strong>ID</strong>：{{S7 连接参数}}（如 W#16#100）；</li>
        <li><strong>ADDR</strong>：{{远程目标数据地址}}（伙伴PLC的数据区）；</li>
        <li><strong>SD / RD</strong>：{{本地发送/接收数据地址}}（原PPT写“本地接收数据地址”，PUT用SD本地发送区，GET用RD本地接收区）。</li>
      </ul>`,
      answerImages: [
        { src: "assets/images/gk_s7_getput.png", caption: "原PPT第21页：TIA博途 S7通信 GET / PUT 指令块接线图" }
      ],
      memoryHook: "口诀：同子网、单边控、PUT写GET读；ID连号、ADDR远端、SD/RD本地。",
      explainHtml: "单边通信只需在客户端（主动方）PLC调用 PUT/GET，服务端（伙伴）PLC 无需编写通信程序（只需允许来自远程对象的 PUT/GET 访问）。"
    },
    {
      id: "gk-c5",
      section: "concept",
      qType: "cloze",
      num: "考点5",
      badge: "带原图 · 寄存器",
      questionHtml: "CAN 控制器 SJA1000 的 <strong>BTR0（总线定时寄存器0）</strong> 与 <strong>BTR1（总线定时寄存器1）</strong> 各位的定义是什么？",
      answer: "BTR0：BIT7-6=SJW，BIT5-0=BRP；BTR1：BIT7=SAM(1三倍/0单倍)，BIT6-4=TSEG2，BIT3-0=TSEG1",
      answerHtml: `<ul class="ans-list">
        <li><strong>BTR0（CAN地址6）</strong>：定义 {{波特率预分频器（BRP，BIT5~0）}} 和 {{同步跳转宽度（SJW，BIT7~6）}}；</li>
        <li><strong>BTR1（CAN地址7）</strong>：定义 {{位周期长度}}、{{采样点位置}} 和 {{采样次数 SAM（BIT7）}}：
          <br>· {{SAM=1}} 为<strong>三倍采样</strong>（提高准确性），{{SAM=0}} 为<strong>单倍采样</strong>；
          <br>· BIT6~4 = {{TSEG2}}（3位），BIT3~0 = {{TSEG1}}（4位）；位周期 = t<sub>SYN</sub> + t<sub>TSEG1</sub> + t<sub>TSEG2</sub>。</li>
      </ul>`,
      answerImages: [
        { src: "assets/images/gk_btr0.png", caption: "BTR0 位配置与系统时钟公式" },
        { src: "assets/images/gk_btr1.png", caption: "BTR1 位配置（SAM / TSEG2 / TSEG1）" },
        { src: "assets/images/gk_can_timing.png", caption: "CAN 位周期总体结构与计算公式" }
      ],
      memoryHook: "口诀：BTR0「2位SJW + 6位BRP」；BTR1「1位SAM + 3位TSEG2 + 4位TSEG1」，算时间统统要「+1」！",
      explainHtml: "做CAN位定时计算题时，二进制拆位千万不要数错：BTR0 = [2位SJW][6位BRP]；BTR1 = [1位SAM][3位TSEG2][4位TSEG1]。每个字段转十进制后都要 +1 再乘以周期！"
    },

    // 判断题 & 高频自测
    {
      id: "gk-tf1",
      section: "tf",
      qType: "tf",
      num: "判断1",
      badge: "原PPT题",
      questionHtml: "通信传输模式分为单工、半双工、全双工三种。",
      answer: "√",
      answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "单工（单向）、半双工（双向交替）、全双工（双向同时）。",
      explainHtml: "原PPT第23页第1题，直接记住为 √。"
    },
    {
      id: "gk-tf2",
      section: "tf",
      qType: "tf",
      num: "判断2",
      badge: "原PPT题",
      questionHtml: "CAN 总线位同步分为硬同步和重同步。",
      answer: "√",
      answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "硬同步（帧起始SOF）+ 重同步（帧内跳变沿按SJW微调）。",
      explainHtml: "原PPT第23页第2题，直接记住为 √。"
    },
    {
      id: "gk-tf3",
      section: "tf",
      qType: "tf",
      num: "判断3",
      badge: "原PPT题",
      questionHtml: "PROFIBUS-DP 工作过程包含参数化、组态、数据交换。",
      answer: "√",
      answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "DP工作三步曲：参数化 → 组态 → 数据交换。",
      explainHtml: "原PPT第23页第3题，直接记住为 √。"
    },
    {
      id: "gk-tf4",
      section: "tf",
      qType: "tf",
      num: "判断4",
      badge: "原PPT题",
      questionHtml: "CAN 中显性电平是 0，隐性电平是 1。",
      answer: "√",
      answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "口诀：「0显1隐」—— 0 是老大（显性，覆盖1）。",
      explainHtml: "原PPT第23页第4题。CAN总线呈线与逻辑，只要任意节点发送0（显性），总线即为0。"
    },
    {
      id: "gk-tf5",
      section: "tf",
      qType: "tf",
      num: "判断5",
      badge: "原PPT题 · 易错",
      questionHtml: "CAN 中优先级仲裁 ID 越大优先级越高。",
      answer: "×",
      answerHtml: "<strong>×（错误）</strong> — 应为：ID <strong>越小</strong>，优先级越高！",
      memoryHook: "口诀：0显压1隐 ⇒ 0越多(ID越小)越优先！",
      explainHtml: "原PPT第23页第5题。非破坏性逐位仲裁中，高电平(隐性1)遇到低电平(显性0)退出发送，因此二进制ID数值越小优先级越高。"
    },
    {
      id: "gk-mcq1",
      section: "tf",
      qType: "single",
      num: "巩固1",
      badge: "考点自测",
      questionHtml: "下列属于<strong>工业以太网</strong>协议的是（　）。",
      options: ["A. PROFIBUS DP", "B. HART", "C. PROFINET", "D. WirelessHART"],
      answer: "C",
      answerHtml: "<strong>C. PROFINET</strong>",
      memoryHook: "PROFIBUS DP/HART是现场总线，PROFINET/Modbus TCP/TSN是工业以太网。",
      explainHtml: "来自原PPT第2页分类重点。"
    },
    {
      id: "gk-mcq2",
      section: "tf",
      qType: "single",
      num: "巩固2",
      badge: "考点自测",
      questionHtml: "西门子 S7 通信中，用于<strong>单边读取</strong>伙伴 PLC 数据的指令及远程目标地址参数分别是（　）。",
      options: ["A. PUT，ADDR", "B. GET，ADDR", "C. GET，RD", "D. PUT，SD"],
      answer: "B",
      answerHtml: "<strong>B. GET，ADDR</strong>",
      memoryHook: "GET=读、PUT=写；ADDR=远程地址、RD/SD=本地地址。",
      explainHtml: "来自原PPT第22页重点。"
    },
    {
      id: "gk-mcq3",
      section: "tf",
      qType: "single",
      num: "巩固3",
      badge: "考点自测",
      questionHtml: "SJA1000 总线定时寄存器 BTR1 中，当 <code>SAM = 1</code> 时表示（　）。",
      options: ["A. 单倍采样", "B. 二倍采样", "C. 三倍采样", "D. 四倍采样"],
      answer: "C",
      answerHtml: "<strong>C. 三倍采样</strong>",
      memoryHook: "SAM=1 三倍采样（更准）；SAM=0 单倍采样。",
      explainHtml: "来自原PPT第12页 BTR1 重点。"
    },

    // 计算与分析大题
    {
      id: "gk-q1",
      section: "calc",
      qType: "calc",
      num: "大题1",
      badge: "必考画图 · 含变式",
      questionHtml: "请画出数据编码 <code>1001000100</code> 在物理介质中传输的<strong>曼彻斯特编码波形</strong>。",
      answer: "规则：0=高→低跳变，1=低→高跳变（详见下方波形图）",
      answerHtml: `<div class="ans-box">
        <p><strong>核心口诀：</strong>{{高电平跳变到低电平表示 0}}，{{低电平跳变到高电平表示 1}}（IEEE 802.3 标准）。</p>
        <p>逐位跳变速记：<code>1(↗) 0(↘) 0(↘) 1(↗) 0(↘) 0(↘) 0(↘) 1(↗) 0(↘) 0(↘)</code></p>
      </div>`,
      svgId: "gk_manchester_orig",
      memoryHook: "口诀：「高降0，低升1」—— 先画好每比特中间虚线，1画下→上阶梯，0画上→下阶梯，同数字相连时比特边界要跳回！",
      explainHtml: `<ol>
        <li>将时间轴等分为 10 个码元周期，每个码元再从正中间划一条虚线（半周期）。</li>
        <li>遇到 <strong>1</strong>：前半周期为<strong>低电平</strong>，中点跳变到<strong>高电平</strong>（低→高 ↗）。</li>
        <li>遇到 <strong>0</strong>：前半周期为<strong>高电平</strong>，中点跳变到<strong>低电平</strong>（高→低 ↘）。</li>
        <li>相邻两位相同（如 00 或 11）时，在比特交界处必须发生一次反向跳变以便准备下一位的中点跳变；相邻两位不同（如 10 或 01）时，比特交界处电平保持不变。</li>
      </ol>`,
      variantsHtml: `<div class="variant-box">
        <h4>🔵 老师PPT蓝框变式题：画出 <code>1011010010</code> 的曼彻斯特编码波形</h4>
        <p>逐位跳变：<code>1(低→高) 0(高→低) 1(低→高) 1(低→高) 0(高→低) 1(低→高) 0(高→低) 0(高→低) 1(低→高) 0(高→低)</code></p>
        <p>（点击下方「举一反三实验室」可一键切换到 <code>1011010010</code> 或任意输入二进制串实时生成波形！）</p>
      </div>`,
      labId: "lab_gk_manchester"
    },
    {
      id: "gk-q2",
      section: "calc",
      qType: "calc",
      num: "大题2",
      badge: "必考计算 · 写单位",
      questionHtml: "某一数字信号的码元速率为 <strong>2000 Baud</strong>，试问：如采用<strong>四进制</strong>或<strong>八进制</strong>数字信号传输时，其比特率为多少？",
      answer: "四进制：4000 bit/s；八进制：6000 bit/s",
      answerHtml: `<div class="ans-box">
        <p>公式：<span class="math">S<sub>b</sub> = S<sub>B</sub> · log<sub>2</sub>N</span></p>
        <p>① 四进制（N=4）：<span class="math">S<sub>b</sub> = 2000 × log<sub>2</sub>4 = 2000 × 2 = <strong>{{4000 bit/s}}</strong></span></p>
        <p>② 八进制（N=8）：<span class="math">S<sub>b</sub> = 2000 × log<sub>2</sub>8 = 2000 × 3 = <strong>{{6000 bit/s}}</strong></span></p>
      </div>`,
      memoryHook: "口诀：四进制乘2，八进制乘3，十六进制乘4！千万别漏写公式和单位 bit/s！",
      explainHtml: "老师PPT第5页标黄警告：「注意单位和公式，别只写结果」。原PPT只演示了N=4，题目同时问了四进制和八进制，考试时两问都要写完整。",
      variantsHtml: "若改为 16进制（N=16），log₂16=4 ⇒ S<sub>b</sub> = 2000×4 = 8000 bit/s。下方可任意修改波特率与进制练习！",
      labId: "lab_gk_baud"
    },
    {
      id: "gk-q3",
      section: "calc",
      qType: "calc",
      num: "大题3",
      badge: "必考计算 · 含蓝框变式",
      questionHtml: "已知数据传送的信噪比 <strong>SNR = 20 dB</strong>，频带宽度 <strong>W = 2 kHz</strong>，计算信道容量 C。",
      answer: "C = 2000 log₂(101) ≈ 13316.42 bit/s",
      answerHtml: `<div class="ans-box">
        <p>① 由信噪比公式 <span class="math">SNR = 10 log<sub>10</sub>(S/N) = 20</span> 得：<span class="math"><strong>{{S/N = 100}}</strong></span>；频带宽度 <span class="math">W = {{2000 Hz}}</span></p>
        <p>② 由香农公式 <span class="math">C = W log<sub>2</sub>(1 + S/N)</span> 得：</p>
        <p><span class="math">C = 2000 × log<sub>2</sub>(1 + 100) = 2000 × log<sub>2</sub>(101) ≈ <strong>{{13316.42 bit/s}}</strong></span>（约 13.32 kbit/s）</p>
      </div>`,
      memoryHook: "口诀：20dB→S/N=100，10dB→S/N=10，30dB→S/N=1000；kHz化Hz；用换底公式 log₂x = ln(x)/ln(2)！",
      explainHtml: "注意两个常踩的坑：① 题目给的是分贝值 SNR=20（dB），必须先还原成无量纲比值 S/N = 10<sup>SNR/10</sup> = 100，不能直接把20代进公式！② W=2kHz 要换算成 2000Hz，最后单位写 <strong>bit/s</strong>。",
      variantsHtml: `<div class="variant-box">
        <h4>🔵 老师PPT蓝框变式题：信噪比 SNR = 10 dB，频带宽度 W = 3 kHz</h4>
        <p>解：① <span class="math">10 log<sub>10</sub>(S/N) = 10 ⇒ S/N = 10</span>；<span class="math">W = 3000 Hz</span></p>
        <p>② <span class="math">C = 3000 × log<sub>2</sub>(1 + 10) = 3000 × log<sub>2</sub>(11) ≈ 3000 × 3.4594 = <strong>10378.29 bit/s</strong></span></p>
      </div>`,
      labId: "lab_gk_shannon"
    },
    {
      id: "gk-q4",
      section: "calc",
      qType: "calc",
      num: "大题4",
      badge: "必考计算 · 含思考变式",
      questionHtml: "设发送序列为 <code>110011</code>，生成多项式为 <span class='math'>G(x) = x<sup>4</sup> + x<sup>3</sup> + 1</span>，试计算<strong>余数多项式</strong>及<strong>发送数据序列</strong>。",
      answer: "余数=1001，余数多项式=x³+1，发送数据序列=1100111001",
      answerHtml: `<div class="ans-box">
        <p>① 除数（G(x)系数）：<span class="math">1·x<sup>4</sup>+1·x<sup>3</sup>+0·x<sup>2</sup>+0·x<sup>1</sup>+1</span> ⇒ <strong>{{11001}}</strong></p>
        <p>② 被除数（补最高次 4 个 0）：<strong>{{1100110000}}</strong></p>
        <p>③ 模2长除法（异或）得商 <code>100001</code>，余数 <strong>{{1001}}</strong></p>
        <p>④ 余数多项式：<strong>{{x<sup>3</sup> + 1}}</strong>；最终发送数据序列：<strong>{{1100111001}}</strong></p>
      </div>`,
      memoryHook: "口诀：「补r个0、系数补缺项、异或(同0异1)不借位、原码拼余数」。",
      explainHtml: `<pre class="code-block">除数: 11001  被除数: 1100110000  商: 100001
  1100110000
^ 11001        (商1)
  -----
  000001       (首位0⇒商0，连移4位得10000，共商0000)
       10000
     ^ 11001   (商1)
       -----
        1001   (4位余数，对应 x³ + 1)</pre>`,
      variantsHtml: `<div class="variant-box">
        <h4>☁️ 老师PPT思考云变式题：发送序列 <code>10111011</code>，G(x) = x<sup>4</sup> + x<sup>2</sup> + 1</h4>
        <p>① 除数：<code>10101</code>（注意缺 x³、x¹ 两项要补0！）；被除数（补4个0）：<code>101110110000</code></p>
        <p>② 模2长除法得商 <code>10010111</code>，4位余数 = <strong><code>1011</code></strong></p>
        <p>③ 余数多项式 = <strong>x<sup>3</sup> + x + 1</strong>；发送数据序列 = <strong><code>101110111011</code></strong></p>
        <p>（下方实验室可查看完整逐步异或竖式！）</p>
      </div>`,
      labId: "lab_gk_crc"
    },
    {
      id: "gk-q5",
      section: "calc",
      qType: "calc",
      num: "大题5",
      badge: "原PPT勘误 · 必考",
      questionHtml: "PROFINET IO 控制系统共接入 3 台分布式 I/O 设备：设备 1 要求刷新周期最小；设备 2 缩放比例设为 4；设备 3 缩放比例设为 2。系统配置的发送时钟因子为 <strong>16</strong>。试计算该系统的<strong>发送时钟时间</strong>、<strong>设备 1、2、3 的刷新时间</strong>以及<strong>传输周期</strong>。",
      answer: "发送时钟t=0.5ms(500μs)；t1=0.5ms；t2=8ms；t3=2ms；传输周期T=8ms",
      answerHtml: `<div class="ans-box">
        <p>① 发送时钟时间：<span class="math">t = 16 × 31.25μs = <strong>{{500μs = 0.5ms}}</strong></span></p>
        <p>② 设备 1 刷新时间（最小，缩放指数 0）：<span class="math">t<sub>1</sub> = t × 2<sup>0</sup> = <strong>{{0.5ms}}</strong></span></p>
        <p>③ 设备 2 刷新时间（缩放指数 4）：<span class="math">t<sub>2</sub> = t × 2<sup>4</sup> = 0.5 × 16 = <strong>{{8ms}}</strong></span></p>
        <p>④ 设备 3 刷新时间（缩放指数 2）：<span class="math">t<sub>3</sub> = t × 2<sup>2</sup> = 0.5 × 4 = <strong>{{2ms}}</strong></span></p>
        <p>⑤ 传输周期：<span class="math">T = max(t<sub>1</sub>, t<sub>2</sub>, t<sub>3</sub>) = t<sub>2</sub> = <strong>{{8ms}}</strong></span></p>
      </div>`,
      memoryHook: "口诀：基准 31.25μs 乘因子得 t，再乘 2 的「缩放比例」次方，最后取最大值当传输周期 T！",
      explainHtml: `<div class="callout-warn">⚠️ <strong>勘误提醒：</strong>老师原PPT第10页写成了 <code>t=16×31.25=1000μs=0.5ms</code>，实为笔误！正确算术为 <code>16 × 31.25 = 500μs = 0.5ms</code>（后续 0.5ms、8ms、2ms 均以 0.5ms 算出）。考试写 <code>500μs = 0.5ms</code> 即可拿满分！</div>`,
      variantsHtml: "提示：若缩放比例换为其他整数（如3），则乘 2³=8；若发送时钟因子换为 32，则 t = 32×31.25μs = 1000μs = 1ms。使用下方实验室自由换数！",
      labId: "lab_gk_profinet"
    },
    {
      id: "gk-q6",
      section: "calc",
      qType: "calc",
      num: "大题6",
      badge: "压轴综合 · 4问全含变式",
      questionHtml: `若 CAN 总线控制器 SJA1000 使用的振荡器时钟频率为 <strong>20 MHz</strong>，且总线定时寄存器 0（BTR0）的值为 <code>11000000</code>，总线定时寄存器 1（BTR1）的值为 <code>01011100</code>：
      <br>（1）计算 CAN 总线节点的<strong>重同步跳转宽度</strong>；
      <br>（2）计算该节点的<strong>通信速率</strong>；
      <br>（3）若该节点持续接收包括 <strong>3B 数据</strong>的数据帧（不考虑填充位），求由 SJA1000 产生接收中断的<strong>最短时间</strong>；
      <br>（4）ACR 和 AMR 分别为 <code>ACR = 11101011</code>、<code>AMR = 11101010</code>，分析判断报文 <code>11011011011</code> 能否被成功接收。`,
      answer: "(1)0.4μs；(2)0.5Mbit/s(500kbit/s)；(3)142μs；(4)不能被成功接收",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）重同步跳转宽度：</strong><span class="math">t<sub>CLK</sub> = 1/20MHz = 0.05μs</span>；BTR0=<code>11|000000</code> ⇒ SJW=3, BRP=0；
        <br><span class="math">t<sub>SCL</sub> = 2t<sub>CLK</sub>(0+1) = {{0.1μs}}</span>；<span class="math">t<sub>SJW</sub> = t<sub>SCL</sub>(3+1) = <strong>{{0.4μs}}</strong></span></p>
        <p><strong>（2）通信速率：</strong>BTR1=<code>0|101|1100</code> ⇒ TSEG2=5, TSEG1=12；
        <br>同步段 <span class="math">t<sub>SYN</sub>=0.1μs</span>，时间段1 <span class="math">t<sub>1</sub>=0.1×(12+1)=1.3μs</span>，时间段2 <span class="math">t<sub>2</sub>=0.1×(5+1)=0.6μs</span>；
        <br>标称位时间 <span class="math">t<sub>bit</sub> = 0.1+1.3+0.6 = {{2μs}}</span> ⇒ 通信速率 = <span class="math">1/2μs = <strong>{{0.5 Mbit/s（500 kbit/s）}}</strong></span></p>
        <p><strong>（3）3B数据帧最短中断时间：</strong>标准帧固定 44 位 + 3×8 = 68 位，加 3 位帧间歇 = {{71 位}}；
        <br><span class="math">t = 71 × 2μs = <strong>{{142μs}}</strong></span></p>
        <p><strong>（4）验收滤波判断：</strong>取报文高 8 位 <code>11011011</code> 与 ACR=<code>11101011</code> <strong>同或</strong>（相同为1）得 <code>11001111</code>；再与 AMR=<code>11101010</code> <strong>按位或</strong>（有1为1）得 <code>{{11101111}}</code>（不全为1）⇒ <strong>{{不能被成功接收}}</strong>。</p>
      </div>`,
      answerImages: [
        { src: "assets/images/gk_can_frame.png", caption: "CAN 标准格式数据帧结构：固定位 1+12+6+16+2+7 = 44 位" }
      ],
      memoryHook: "口诀：BTR0拆2+6算t_SCL与t_SJW；BTR1拆1+3+4算t_2与t_1（全部+1）；帧长=44+8N+3；滤波先同或ACR再或AMR，全1才收！",
      explainHtml: `<ul>
        <li><strong>易错点1（BTR1高低位别搞反）</strong>：高位的 BIT6~4（3位）是 <strong>TSEG2</strong>，低位的 BIT3~0（4位）是 <strong>TSEG1</strong>！</li>
        <li><strong>易错点2（44+8N+3）</strong>：标准帧结构 = SOF(1) + 仲裁场(12) + 控制场(6) + 数据场(8N) + CRC场(16) + ACK场(2) + EOF(7) = 44+8N，持续接收还必须加 <strong>3位帧间歇</strong>！</li>
        <li><strong>易错点3（验收滤波取高8位）</strong>：标准帧ID共11位，只取前面<strong>高8位</strong>（ID.10~ID.3）参与运算！同或规则「相同为1、不同为0」；或规则「有1为1」。</li>
      </ul>`,
      variantsHtml: `<div class="variant-box">
        <h4>☁️ 老师PPT全部 4 个思考云/蓝框变式题完整答案：</h4>
        <ol>
          <li><strong>变式(1) 若 BTR0 = <code>00000101</code></strong>：SJW=<code>00</code>=0，BRP=<code>000101</code>=5 ⇒ <span class="math">t<sub>SCL</sub> = 2×0.05×(5+1) = <strong>0.6μs</strong></span>；<span class="math">t<sub>SJW</sub> = 0.6×(0+1) = <strong>0.6μs</strong></span>。（若此时配合原BTR1，t<sub>bit</sub>=12μs，速率=83.33 kbit/s）</li>
          <li><strong>变式(2) 若 BTR1 = <code>00111010</code></strong>（配合原BTR0，t<sub>SCL</sub>=0.1μs）：TSEG2=<code>011</code>=3 ⇒ t<sub>2</sub>=0.4μs；TSEG1=<code>1010</code>=10 ⇒ t<sub>1</sub>=1.1μs；<span class="math">t<sub>bit</sub> = 0.1+1.1+0.4 = <strong>1.6μs</strong></span>；通信速率 = <span class="math">1/1.6μs = <strong>625 kbit/s（0.625 Mbit/s）</strong></span>。</li>
          <li><strong>变式(3) 若为 2B 数据帧</strong>（t<sub>bit</sub>=2μs）：总位数 = 44 + 2×8 + 3 = <strong>63 位</strong> ⇒ <span class="math">t = 63 × 2μs = <strong>126μs</strong></span>。</li>
          <li><strong>变式(4) 蓝框：ACR=<code>10110110</code>，AMR=<code>11110000</code>，报文 <code>10110110101</code></strong>：高8位 <code>10110110</code> ⊙ ACR(<code>10110110</code>) = <code>11111111</code>，再 | AMR = <code>11111111</code>（全为1）⇒ <strong>能被成功接收！</strong></li>
        </ol>
      </div>`,
      labId: "lab_gk_can"
    }
  ]
};
