window.EXAM_DATA = window.EXAM_DATA || {};
window.EXAM_DATA["zutai"] = {
  id: "zutai",
  name: "工业组态软件应用",
  shortName: "工业组态",
  code: "第5场 · 12/31 周四下午",
  color: "#7C3AED",
  examMeta: {
    date: "2026-12-31",
    weekday: "周四",
    startTime: "2026-12-31T13:50:00+08:00",
    endTime: "2026-12-31T15:50:00+08:00",
    timeRange: "13:50 ~ 15:50",
    room: "9201",
    seat: "13",
    invigilators: "易永森 [主]",
    returnLoc: "竹逸A304",
    tags: ["⚠️ 当天双考(下午场)", "20条核心考点", "12道综合题+代码"],
    notice: "⚠️ 12月31日与上午MATLAB仅隔1小时40分钟！考场换到 9201！本页已将《组态复习资料.pdf》的 20 条干货重构为「挖空速记 + 高频刷题」，并将 12 道综合题（含流水灯/照度蜂鸣器/进制转换代码）做成了清晰踩分模板！"
  },
  cheatSheet: {
    formulas: [
      { title: "进制转换命令语言（综合4）", formulaHtml: "<code>本站点\\二进制 = StrFromInt(本站点\\十进制, 2)</code><br><code>本站点\\十六进制 = StrFromInt(本站点\\十进制, 16)</code><br><code>本站点\\八进制 = StrFromInt(本站点\\十进制, 8)</code>", note: "函数名 StrFromInt(整数变量, 进制基数)" },
      { title: "报表专用函数（考点4/10）", formulaHtml: "<code>ReportGetCellString()</code> 取单元格文本 &nbsp;|&nbsp; <code>ReportSaveAs()</code> 另存为 <b>rtl / xls / csv</b>", note: "配方模板文件扩展名：<b>.csv</b>" },
      { title: "两大仿真寄存器（考点1/13）", formulaHtml: "<code>STRINC</code> = 常量字符串(静态可保存可读) &nbsp;|&nbsp; <code>RADOM</code> = 随机寄存器(只读不可写)", note: "低压监控还用亚控仿PLC的 <code>DECREA</code> 和 <code>INCREA</code> 寄存器" },
      { title: "四大内存变量类型（综合8）", formulaHtml: "内存离散型 · 内存整型 · 内存实型 · 内存字符串", note: "功率常作内存变量（内存实数），电流/电压/开关为I/O变量" },
      { title: "照度蜂鸣器报警代码（综合10）", formulaHtml: "<code>\\本站点\\照度=\\本站点\\照度+1;</code><br><code>if(\\本站点\\照度>=100) 蜂鸣器.Sart=1; else 蜂鸣器.Sart=0;</code><br><code>if(\\本站点\\照度>=120) \\本站点\\温度=0;</code>", note: "原资料变量写为 蜂鸣器.Sart（注意老师原文拼写！）" },
      { title: "通信与数据库控件", formulaHtml: "历史/ODBC曲线：<code>KVHTrend</code>（ActiveX） &nbsp;|&nbsp; 数据库查询调试：<code>KVADODBGrid</code>", note: "ODBC数据源 + SQL访问管理器 + 记录体(连列与变量)" }
    ],
    traps: [
      "自定义函数不能直接被组态王触发调用，必须通过其他命令语言调用执行！",
      "报警和事件在内存缓冲区中按「先进先出(FIFO)」队列存储，只有最近的在内存中。",
      "画面命令语言只在画面关闭或被其他画面完全遮盖时才停止执行。",
      "上位机通过通讯改变PLC数据状态，但设备离开上位机仍可以独立运行！",
      "单片机与组态王最常见经串口用 ASCII 协议或 ModBus 协议通信。"
    ],
    quickPairs: [
      { q: "数据词典定义", a: "数据库中变量的集合，记录所有用户可用数据变量的详细信息" },
      { q: "记录体作用", a: "连接表格的列和组态王数据词典中的变量" },
      { q: "SQL访问管理器作用", a: "建立数据库列和变量之间的联系" },
      { q: "配方模板文件格式", a: ".csv" },
      { q: "ReportSaveAs 支持格式", a: "rtl、xls、csv 三种" },
      { q: "日历控件查询事件", a: "CloseUp 事件" }
    ]
  },
  sections: [
    { id: "facts", title: "一、20条核心必背考点（挖空速记）" },
    { id: "drill", title: "二、高频客观题速刷自测（12题）" },
    { id: "comp", title: "三、12道综合大题与代码解析" }
  ],
  items: [
    // 20条核心考点（按逻辑分组为20张精炼挖空卡，每条对应PDF原文1~20）
    { id: "zt-k1", section: "facts", qType: "cloze", num: "考点1",
      questionHtml: "常量字符串寄存器 {{STRINC}} ：也是一个{{静态变量}}，可保存用户的字符，并且可以{{读出}}。",
      answer: "STRINC；静态变量；读出", answerHtml: "<strong>STRINC</strong>（静态变量，可保存并读出）",
      memoryHook: "STRINC = String Constant，静态可保存可读！" },
    { id: "zt-k2", section: "facts", qType: "cloze", num: "考点2", badge: "高频易考",
      questionHtml: "{{自定义函数}}是利用类似 {{C 语言}}来编写的一段程序，其自身{{不能直接}}被组态王触发调用，必须通过{{其他命令语言}}来调用执行。",
      answer: "自定义函数；C语言；不能直接；其他命令语言", answerHtml: "类似 C 语言编写，<strong>不能直接触发</strong>，必须由其他命令语言调用。",
      memoryHook: "自定义函数 = 类C语言 + 不能直接触发，须被别的命令语言调！" },
    { id: "zt-k3", section: "facts", qType: "cloze", num: "考点3",
      questionHtml: "现代自动给水系统中采用了 {{PLC}} 和 {{组态监控}} 技术。",
      answer: "PLC；组态监控", answerHtml: "<strong>PLC 和 组态监控技术</strong>",
      memoryHook: "自动给水 = PLC + 组态监控。" },
    { id: "zt-k4", section: "facts", qType: "cloze", num: "考点4", badge: "函数必背",
      questionHtml: "{{ReportGetCellString()}} ：这个函数属于{{报表专用}}函数，用于获取指定报表的指定单元格的{{文本}}。",
      answer: "ReportGetCellString()；报表专用；文本", answerHtml: "<strong>ReportGetCellString()</strong> — 报表专用，取单元格文本。",
      memoryHook: "Get Cell String = 取单元格字符串文本！" },
    { id: "zt-k5", section: "facts", qType: "cloze", num: "考点5",
      questionHtml: "组态王要实现数据传输必须在系统 {{ODBC 数据源}}中定义相应{{数据库}}。",
      answer: "ODBC数据源；数据库", answerHtml: "系统 <strong>ODBC 数据源</strong>中定义数据库。",
      memoryHook: "组态王连数据库必经之路：系统 ODBC 数据源！" },
    { id: "zt-k6", section: "facts", qType: "cloze", num: "考点6",
      questionHtml: "在进行组态王程序调试时，可以使用 {{仿真 I/O 设备}}，用来模拟实际设备向程序提供数据。",
      answer: "仿真 I/O 设备", answerHtml: "<strong>仿真 I/O 设备</strong>",
      memoryHook: "没真PLC时调试靠「仿真 I/O 设备」。" },
    { id: "zt-k7", section: "facts", qType: "cloze", num: "考点7", badge: "控件必背",
      questionHtml: "{{KVHTrend}} 曲线控件是组态王以 {{Active X}} 控件形式提供的绘制{{历史曲线}}和 {{ODBC 数据库曲线}}的功能性工具。",
      answer: "KVHTrend；Active X；历史曲线；ODBC数据库曲线", answerHtml: "<strong>KVHTrend</strong>（ActiveX控件）→ 历史曲线 & ODBC数据库曲线。",
      memoryHook: "KV-H-Trend：KingView History Trend（历史趋势ActiveX控件）！" },
    { id: "zt-k8", section: "facts", qType: "cloze", num: "考点8",
      questionHtml: "{{事件}}是指用户对系统的行为、动作。如修改了某个变量的值，用户的登录、注销，站点的启动、退出等。",
      answer: "事件", answerHtml: "<strong>事件</strong>（用户行为动作：改值、登录注销、站点启停）",
      memoryHook: "区分报警(异常越限) vs 事件(人的操作与系统启停)。" },
    { id: "zt-k9", section: "facts", qType: "cloze", num: "考点9", badge: "高频易考",
      questionHtml: "当报警和事件发生时，组态王把这些信息存于内存中的{{缓冲区}}中，报警和事件在缓冲区中是以 {{先进先出}} 的{{队列}}形式存储，所以只有{{最近}}的报警和事件在内存中。",
      answer: "缓冲区；先进先出；队列；最近", answerHtml: "内存缓冲区 · <strong>先进先出（FIFO）队列</strong> · 只保留最近的。",
      memoryHook: "口诀：内存缓冲区 + 先进先出队列 + 只留最近！" },
    { id: "zt-k10", section: "facts", qType: "cloze", num: "考点10", badge: "函数必背",
      questionHtml: "函数 {{ReportSaveAs()}} 可以将报表按照所给的文件名存储到指定目录下，可以将报表文件保存为 {{rtl}} 、 {{xls}} 、 {{csv}} 这三种格式。",
      answer: "ReportSaveAs()；rtl、xls、csv", answerHtml: "<strong>ReportSaveAs()</strong> → <strong>rtl、xls、csv</strong> 三种格式。",
      memoryHook: "报表另存三种格式：rtl（组态王报表）、xls（Excel）、csv（逗号分隔）！" },
    { id: "zt-k11", section: "facts", qType: "cloze", num: "考点11",
      questionHtml: "{{记录体}}用来连接表格的{{列}}和组态王{{数据词典}}中的变量。",
      answer: "记录体；列；数据词典", answerHtml: "<strong>记录体</strong> = 连接「数据库表格列」与「数据词典变量」。",
      memoryHook: "记录体 = 桥梁（表列 ↔ 数据词典变量）。" },
    { id: "zt-k12", section: "facts", qType: "cloze", num: "考点12",
      questionHtml: "用户只要按照单片机 {{ASCII 协议}}的规定编写单片机通信程序，就可以实现组态王与单片机的通信了。",
      answer: "ASCII 协议", answerHtml: "<strong>ASCII 协议</strong>（综合题13补充还可通过串口用 ModBus）",
      memoryHook: "单片机 ↔ 组态王：串口 + ASCII 协议（或 ModBus）。" },
    { id: "zt-k13", section: "facts", qType: "cloze", num: "考点13", badge: "高频易考",
      questionHtml: "随机寄存器 {{RADOM}} ：变量值是一个{{随机值}}，此变量{{只能读，无法写入}}。",
      answer: "RADOM；随机值；只能读，无法写入", answerHtml: "<strong>RADOM</strong> — 随机值，<strong>只读不可写</strong>（注意组态王拼写少个N是 RADOM！）",
      memoryHook: "注意原文拼写 RADOM（无N），特性：只读、无法写入！" },
    { id: "zt-k14", section: "facts", qType: "cloze", num: "考点14",
      questionHtml: "组态王广泛应用于{{电力系统}}、{{给水系统}}、{{石油}}、{{化工}}等领域的{{数据采集与监视控制（SCADA）}}以及过程控制等诸多领域。",
      answer: "电力、给水、石油、化工；数据采集与监视控制", answerHtml: "电力、给水、石油、化工；数据采集与监视控制及过程控制。",
      memoryHook: "电水油化 + 数据采集与监视控制。" },
    { id: "zt-k15", section: "facts", qType: "cloze", num: "考点15",
      questionHtml: "使用{{组态王}}、{{PLC}}、{{数据库}}等能构建一个工业自动控制系统监控系统。",
      answer: "组态王、PLC、数据库", answerHtml: "<strong>组态王 + PLC + 数据库</strong>",
      memoryHook: "三件套：组态王（上位监控）+ PLC（下位控制）+ 数据库（存储查询）。" },
    { id: "zt-k16", section: "facts", qType: "cloze", num: "考点16",
      questionHtml: "在组态王数据库访问中，{{SQL 访问管理器}}用来建立{{数据库列}}和{{变量}}之间的联系。",
      answer: "SQL访问管理器；数据库列；变量", answerHtml: "<strong>SQL 访问管理器</strong> → 建立数据库列与变量的联系。",
      memoryHook: "SQL访问管理器（含记录体+表格模板）建立列与变量的联系。" },
    { id: "zt-k17", section: "facts", qType: "cloze", num: "考点17", badge: "必背定义",
      questionHtml: "数据库中变量的集合称为“{{数据词典}}”，数据词典记录了所有用户可使用的数据变量的详细信息。",
      answer: "数据词典", answerHtml: "<strong>数据词典</strong>",
      memoryHook: "变量的集合 = 数据词典！" },
    { id: "zt-k18", section: "facts", qType: "cloze", num: "考点18", badge: "高频易考",
      questionHtml: "组态王中的所有配方都在{{配方模板文件}}中定义和存储，每一个配方模板文件以扩展名为 {{csv}} 的文件格式存储。",
      answer: "配方模板文件；csv", answerHtml: "<strong>配方模板文件</strong>，扩展名 <strong><code>.csv</code></strong>。",
      memoryHook: "配方模板 = .csv 格式！" },
    { id: "zt-k19", section: "facts", qType: "cloze", num: "考点19",
      questionHtml: "“{{报警限}}”是指{{模拟量}}的值在跨越规定的{{高低报警限}}时产生的报警。",
      answer: "报警限；模拟量；高低报警限", answerHtml: "<strong>报警限</strong> = 模拟量跨越高低报警限时产生的报警。",
      memoryHook: "模拟量越高低限 = 报警限报警。" },
    { id: "zt-k20", section: "facts", qType: "cloze", num: "考点20",
      questionHtml: "单片机中包含中央处理器 {{CPU}}、随机存储器 {{RAM}}、只读存储器 {{ROM}}、多种 {{I/O 口}}和{{中断系统}}、{{定时器/计数器}}等。",
      answer: "CPU、RAM、ROM、I/O口、中断系统、定时器/计数器", answerHtml: "<strong>CPU、RAM、ROM、I/O 口、中断系统、定时器/计数器</strong>。",
      memoryHook: "口诀：C-R-R-I-中-定（CPU、RAM、ROM、I/O、中断、定时计数）。" },

    // 12道由20条考点生成的模拟单选/判断题（用于刷题自测强化记忆！）
    { id: "zt-q1", section: "drill", qType: "single", num: "自测1",
      questionHtml: "组态王中，使用函数 <code>ReportSaveAs()</code> 可以将报表保存为哪三种格式？（　）",
      options: ["A. doc、xls、txt", "B. rtl、xls、csv", "C. pdf、xls、csv", "D. rtl、doc、csv"],
      answer: "B", answerHtml: "<strong>B. rtl、xls、csv</strong>",
      memoryHook: "记准 rtl、xls、csv！" },
    { id: "zt-q2", section: "drill", qType: "single", num: "自测2",
      questionHtml: "组态王中，每一个配方模板文件以扩展名为（　）的文件格式存储。",
      options: ["A. rtl", "B. xls", "C. csv", "D. mdb"],
      answer: "C", answerHtml: "<strong>C. csv</strong>",
      memoryHook: "配方模板扩展名唯一记住：csv！" },
    { id: "zt-q3", section: "drill", qType: "single", num: "自测3",
      questionHtml: "在组态王中，<code>KVHTrend</code> 控件是以（　）形式提供的用于绘制历史曲线和 ODBC 数据库曲线的工具。",
      options: ["A. DLL 驱动", "B. Active X 控件", "C. C 语言函数", "D. 配方模板"],
      answer: "B", answerHtml: "<strong>B. Active X 控件</strong>",
      memoryHook: "KVHTrend = ActiveX 历史/ODBC曲线控件。" },
    { id: "zt-q4", section: "drill", qType: "single", num: "自测4",
      questionHtml: "在组态王数据库中，所有变量的集合被称为（　）。",
      options: ["A. 记录体", "B. 缓冲区", "C. 数据词典", "D. 配方模板"],
      answer: "C", answerHtml: "<strong>C. 数据词典</strong>",
      memoryHook: "变量的集合 = 数据词典；连接表列和变量 = 记录体 / SQL访问管理器。" },
    { id: "zt-q5", section: "drill", qType: "single", num: "自测5",
      questionHtml: "报警和事件在组态王内存缓冲区中是以（　）形式存储的。",
      options: ["A. 先进后出栈", "B. 先进先出队列", "C. 随机链表", "D. 哈希表"],
      answer: "B", answerHtml: "<strong>B. 先进先出队列</strong>",
      memoryHook: "FIFO 先进先出队列，只留最近的！" },
    { id: "zt-q6", section: "drill", qType: "single", num: "自测6",
      questionHtml: "组态王中，内存变量的四种基本格式不包括（　）。",
      options: ["A. 内存离散型", "B. 内存整型", "C. 内存实型", "D. 内存数组型"],
      answer: "D", answerHtml: "<strong>D. 内存数组型</strong>",
      memoryHook: "四种格式：内存离散型、内存整型、内存实型、内存字符串！" },
    { id: "zt-q7", section: "drill", qType: "tf", num: "判断1",
      questionHtml: "组态王的自定义函数可以直接被组态王自动触发调用执行。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 自身不能直接触发，必须通过其他命令语言调用！",
      memoryHook: "自定义函数不能直接触发 → ×！" },
    { id: "zt-q8", section: "drill", qType: "tf", num: "判断2",
      questionHtml: "随机寄存器 RADOM 的变量值是一个随机值，既可以读也可以写入。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — RADOM 只能读，无法写入！",
      memoryHook: "RADOM 只读不可写 → ×！" },
    { id: "zt-q9", section: "drill", qType: "tf", num: "判断3",
      questionHtml: "PLC 与组态王通信控制设备时，一旦上位机关闭退出，现场设备就立刻无法运行。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 设备离开上位机仍可以独立运行！",
      memoryHook: "控制核心在PLC，上位机只做监控/改参数，离开上位机设备照样运行 → ×！" },
    { id: "zt-q10", section: "drill", qType: "tf", num: "判断4",
      questionHtml: "只有画面被关闭或被其他画面完全遮盖时，画面命令语言才会停止执行。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>",
      memoryHook: "画面开着就跑，关闭或全遮盖才停 → √！" },
    { id: "zt-q11", section: "drill", qType: "single", num: "自测7",
      questionHtml: "<code>ReportGetCellString()</code> 函数的功能是（　）。",
      options: ["A. 保存报表文件", "B. 获取指定报表指定单元格的文本", "C. 打印报表", "D. 清空报表单元格"],
      answer: "B", answerHtml: "<strong>B. 获取指定报表指定单元格的文本</strong>",
      memoryHook: "GetCellString = 取单元格文本。" },
    { id: "zt-q12", section: "drill", qType: "single", num: "自测8",
      questionHtml: "将十进制整数转换为十六进制字符串的组态王命令语言函数写法为（　）。",
      options: [
        "A. StrFromInt(本站点\\十进制, 16)",
        "B. IntFromStr(本站点\\十进制, 16)",
        "C. HexToDec(本站点\\十进制)",
        "D. StrToHex(本站点\\十进制, 16)"
      ],
      answer: "A", answerHtml: "<strong>A. StrFromInt(本站点\\十进制, 16)</strong>",
      memoryHook: "StrFromInt(数值, 进制基数2/8/16)！" },

    // 12道综合题
    { id: "zt-c1", section: "comp", qType: "short", num: "综合1",
      questionHtml: "简述 <strong>PLC 与组态王通信控制过程</strong>及上位机的作用。",
      answer: "上位机经通讯链接PLC地址改变数据状态；直观控制设备，代替手动按钮和仪表显示；设备离开上位机仍可运行",
      answerHtml: `<ol class="ans-list">
        <li>上位机通过通讯链接到 {{PLC 的相应地址}}，从而改变 PLC 程序的数据状态；</li>
        <li>上位机可以直观地控制设备，代替现场{{按钮手动控制功能}}和{{仪表显示功能}}；</li>
        <li>控制逻辑运行在 PLC 中，<strong>{{设备离开上位机仍可以运行}}</strong>。</li>
      </ol>`,
      memoryHook: "口诀：连地址改状态 → 替按钮替仪表 → 离上位机照样跑！" },
    { id: "zt-c2", section: "comp", qType: "short", num: "综合2",
      questionHtml: "<strong>低压监控系统</strong>需要采集电流、电压、有功功率、无功功率以及电路开关情况，请分析其 I/O 变量和内存变量的设置。",
      answer: "I/O变量：电流、电压、电路开关(亚控仿PLC的DECREA/INCREA寄存器)；内存变量：有功功率、无功功率(内存实数)",
      answerHtml: `<ul class="ans-list">
        <li><strong>I/O 变量：</strong>{{电流、电压、电路开关}}，调试时采用亚控仿 PLC 的 <strong>{{DECREA}}</strong> 和 <strong>{{INCREA}}</strong> 寄存器；</li>
        <li><strong>内存变量：</strong>{{有功功率、无功功率}}，数据类型设为 <strong>{{内存实数}}</strong>（由电压、电流计算得到）。</li>
      </ul>`,
      memoryHook: "口诀：测出来的(流/压/开关)做 I/O 变量（配 DECREA/INCREA），算出来的(有功/无功功率)做内存实数！" },
    { id: "zt-c3", section: "comp", qType: "short", num: "综合3",
      questionHtml: "简述利用通用组态软件构建自动化工程的基本构成与功能特点。",
      answer: "底层设备I/O Driver + 开放式数据库 + 画面制作工具 ⇒ 动画、实时数据、历史数据与曲线、多媒体、网络功能，不受行业限制",
      answerHtml: `<p>利用通用组态软件提供的三大核心支撑：</p>
      <ol class="ans-list">
        <li>底层设备（PLC、智能仪表、智能模块、板卡、变频器等）的 <strong>{{I/O Driver}}</strong>；</li>
        <li><strong>{{开放式的数据库}}</strong>；</li>
        <li><strong>{{画面制作工具}}</strong>。</li>
      </ol>
      <p>即可完成具有{{动画效果}}、{{实时数据处理}}、{{历史数据和曲线并存}}、{{多媒体功能}}和{{网络功能}}的工程，且<strong>{{不受行业限制}}</strong>。</p>`,
      memoryHook: "口诀：三大支撑「驱动+数据库+画面工具」→ 五大功能「动画/实时/历史曲线/多媒体/网络」，不限行业！" },
    { id: "zt-c4", section: "comp", qType: "code", num: "综合4", badge: "代码必背",
      questionHtml: "说明二/八/十/十六进制应用，并写出组态王中将十进制转换为<strong>二进制、十六进制、八进制</strong>的命令语言。",
      answer: "StrFromInt(本站点\\十进制, 2 / 16 / 8)",
      answerHtml: `<p>十进制以 10 为基数，日常最常用；二进制用于计算机/数字逻辑底层运算；十六进制常用于寄存器地址与通信报文紧凑表示。</p>
      <pre class="code-block">本站点\\二进制 = {{StrFromInt(本站点\\十进制, 2)}}
本站点\\十六进制 = {{StrFromInt(本站点\\十进制, 16)}}
本站点\\八进制 = {{StrFromInt(本站点\\十进制, 8)}}</pre>`,
      memoryHook: "口诀：全用 StrFromInt(本站点\\十进制, 基数) — 2、16、8 一套公式通吃！" },
    { id: "zt-c5", section: "comp", qType: "short", num: "综合5",
      questionHtml: "简述组态王<strong>命令语言的触发机制</strong>，以及<strong>画面命令语言</strong>的特点与适用场景。",
      answer: "事件触发(定时/数据变化/按键/鼠标点击)；画面命令语言与画面显示相关，仅关闭或被完全遮盖时停止，适用于画面动画控制",
      answerHtml: `<ul class="ans-list">
        <li><strong>触发机制：</strong>命令语言都是靠<strong>{{事件触发}}</strong>执行的，如{{定时、数据的变化、键盘键的按下、鼠标的点击}}等；</li>
        <li><strong>画面命令语言：</strong>与画面显示与否有关，<strong>{{只有画面被关闭或被其它画面完全遮盖时才会停止执行}}</strong>；</li>
        <li><strong>适用场景：</strong>只与当前画面相关的逻辑（如{{画面上动画的控制}}）应写在画面命令语言中，不必写到后台命令语言里（节省系统资源）。</li>
      </ul>`,
      memoryHook: "口诀：事件触发（定时/数变/键/鼠）；画面关闭或全遮才停；画面动画写画面语言，别塞后台！" },
    { id: "zt-c6", section: "comp", qType: "short", num: "综合6", badge: "系统设计步骤",
      questionHtml: "设计一个<strong>温度和液位的报警存储和查询系统</strong>（含温度、液位 I/O 变量），写出主要设计步骤与关键控件。",
      answer: "新建工程→设温度/液位变量→建Access数据库与字段→设画面命令语言、报警控件与实时监控画面→ODBC+SQL连接历史数据→KVADODBGrid调试运行",
      answerHtml: `<ol class="ans-list">
        <li>新建实时报警工程，在数据词典中设置{{温度、液位}}等 I/O 变量并配置报警限；</li>
        <li>建立 {{Access 数据库}}（含对应数据库字段）并配置系统 {{ODBC 数据源}}；</li>
        <li>制作实时报警监控画面，插入{{报警控件}}，编写画面命令语言；</li>
        <li>配置历史数据库，组态王通过 {{SQL 连接函数}}、{{ODBC}} 与 Access 历史数据库相连；</li>
        <li>采用 <strong>{{KVADODBGrid}}</strong> 控件进行数据库记录查询与调试，保存并运行系统。</li>
      </ol>`,
      memoryHook: "口诀：「建工程设变量 → 建Access配ODBC → 画报警画面写语言 → SQL连历史库 → KVADODBGrid查调试」！" },
    { id: "zt-c7", section: "comp", qType: "short", num: "综合7", badge: "系统设计步骤",
      questionHtml: "请结合<strong>报表和日历控件</strong>设计一个<strong>发电系统</strong>，写出核心设计步骤。",
      answer: "建工程设电压/转速/频率变量→创建日历报表关联标题变量→插入日历控件→在CloseUp事件写查询命令语言→保存打印报表并运行",
      answerHtml: `<ol class="ans-list">
        <li>建立发电组态监控工程，设计发电机的{{电压、转速、频率}}等数据变量；</li>
        <li>创建{{日历报表}}，在报表内设置电压、转速、频率等标题并关联对应变量；</li>
        <li>在画面中创建{{日历控件}}，在日历控件的 <strong>{{CloseUp 事件}}</strong> 中编写日历查询命令语言；</li>
        <li>配置保存和打印报表功能，保存工程并运行调试系统。</li>
      </ol>`,
      memoryHook: "口诀：变量（压/速/频）→ 报表关联变量 → 日历控件 CloseUp 事件写查询 → 保存打印运行！" },
    { id: "zt-c8", section: "comp", qType: "short", num: "综合8",
      questionHtml: "根据照明控制工程分析<strong>内存变量</strong>的应用，并列出组态王内存变量的<strong>四种格式</strong>。",
      answer: "电压(I/O)、功率(内存变量)；四种格式：内存离散型、内存整型、内存实型、内存字符串",
      answerHtml: `<ol class="ans-list">
        <li>照明工程中涉及电压、功率等变量，其中{{功率}}通常由采集量计算得出，设为<strong>{{内存变量}}</strong>；</li>
        <li>内存变量包括四种格式：<strong>{{内存离散型}}</strong>、<strong>{{内存整型}}</strong>、<strong>{{内存实型}}</strong>、<strong>{{内存字符串}}</strong>。</li>
      </ol>`,
      memoryHook: "口诀：四大内存类型「离、整、实、串」—— 离散、整型、实型、字符串！" },
    { id: "zt-c9", section: "comp", qType: "code", num: "综合9", badge: "代码分析压轴 · 4段必背",
      questionHtml: "以下为组态王一个开关控制、延时可调的<strong>流水灯命令语言程序</strong>（变量：延时、启动、流水灯1、流水灯2），请逐段分析 1）~4）的程序作用。",
      answer: "1)启动后a累加，达延时则a清零且状态b加1；2)b到15复位为1(1~14循环)；3)b==1时灯1亮否则灭；4)b==2或14时灯2亮否则灭(实现往返流水灯)",
      answerHtml: `<pre class="code-block">long a;
long b;
if(\\本站点\\启动 == 1)
    a = a + 1;
// —— 段 1）——
if(a >= \\本站点\\延时) {
    a = 0;
    b = b + 1;
}
// —— 段 2）——
if(b == 15)  b = 1;
// —— 段 3）——
if(b == 1)   \\本站点\\流水灯1 = 1;
else         \\本站点\\流水灯1 = 0;
// —— 段 4）——
if(b == 2 || b == 14)  \\本站点\\流水灯2 = 1;
else                   \\本站点\\流水灯2 = 0;</pre>
      <ol class="ans-list">
        <li><strong>段 1）延时计时与步进：</strong>当「启动==1」时计时变量 a 不断加 1；当 a 达到设定的「{{延时}}」值时，{{a 清零}}，步进计数器 {{b 加 1}}，实现延时可调；</li>
        <li><strong>段 2）周期循环复位：</strong>当步进变量 b 累加到 {{15}} 时，重置为 {{1}}，使流水灯在状态 1~14 之间循环往复；</li>
        <li><strong>段 3）控制流水灯 1：</strong>当 {{b == 1}} 时点亮流水灯 1（置 1），其他状态熄灭（置 0）；</li>
        <li><strong>段 4）控制流水灯 2：</strong>当 {{b == 2 或 b == 14}} 时点亮流水灯 2（置 1），否则熄灭（置 0）—— 正向走过2、反向折返经过14，实现<strong>双向往返流水灯</strong>效果！</li>
      </ol>`,
      memoryHook: "口诀：a管延时(满延时清0让b+1)，b管节拍(1~14循环)，b=1亮灯1，b=2或14亮灯2（双向折返）！",
      explainHtml: "举一反三：如果题目问有 8 盏灯往返（1→2→...→8→7→...→2→1），一周期共 14 步(1~14)，所以第 1 盏在 b==1 亮，第 2 盏在 b==2||b==14 亮，第 3 盏在 b==3||b==13 亮，第 k 盏(2≤k≤7)在 b==k || b==(16-k) 亮，第 8 盏在 b==8 亮！"
    },
    { id: "zt-c10", section: "comp", qType: "code", num: "综合10", badge: "编程压轴 · 必背代码",
      questionHtml: "请结合蜂鸣器原理（<code>Sart</code>、<code>long</code>）及画面命令语言，编写一个<strong>照度报警控制系统</strong>，包括主要设计步骤和命令语言。",
      answer: "新建工程设变量→建画面插蜂鸣器/仪表控件→写画面命令语言(照度+1; >=100 Sart=1 else 0; >=120归零)→保存调试",
      answerHtml: `<ol class="ans-list">
        <li>新建照度报警控制系统工程，在数据词典中设置{{照度}}（原资料还提到了温度变量）等变量；</li>
        <li>建立蜂鸣器监控画面，插入{{蜂鸣器控件}}、{{仪表}}等控件；</li>
        <li>写入画面命令语言：
<pre class="code-block">\\本站点\\照度 = \\本站点\\照度 + 1;
if(\\本站点\\照度 >= 100)  {{蜂鸣器.Sart = 1}};
else                      {{蜂鸣器.Sart = 0}};
if(\\本站点\\照度 >= 120)  \\本站点\\照度 = 0;   // 注：原PDF原文写为 \\本站点\\温度 = 0</pre>
        </li>
        <li>保存工程，运行调试。</li>
      </ol>`,
      memoryHook: "口诀：4步「建工程设变量 → 插蜂鸣器仪表 → 写+1、≥100响、≥120归零 → 保存调试」；注意原文属性拼作 蜂鸣器.Sart！",
      explainHtml: "注意原PDF两处原文细节：蜂鸣器属性名在题干和答案里都拼作 <code>Sart</code>（并非 Start），考试建议按老师资料写 <code>蜂鸣器.Sart=1</code>；第3行归零在原PDF误写成了 <code>\\本站点\\温度=0</code>，实际上照度循环计数应清零 <code>\\本站点\\照度=0</code>，考试可写 <code>\\本站点\\照度=0</code>！"
    },
    { id: "zt-c11", section: "comp", qType: "short", num: "综合11(原10)",
      questionHtml: "简述组态王中<strong>温控曲线</strong>的实现方法及适用场景。",
      answer: "利用组态王内置温控曲线及其函数反映实际测量值按设定曲线变化；适用压力、流量、温度(及例程中电压/电流随时间变化)",
      answerHtml: `<p>利用组态王<strong>{{内置温控曲线及其函数}}</strong>来反映实际测量值按设定曲线变化的情况。主要适用于{{压力、流量、温度}}等过程量随时间变化控制（该例程中用于表现{{电压、电流}}随时间变化的曲线）。</p>`,
      memoryHook: "口诀：内置温控曲线+函数 → 反映实测值按设定曲线走 → 适用压/流/温（例程电压电流）。" },
    { id: "zt-c12", section: "comp", qType: "short", num: "综合12&13",
      questionHtml: "设计一个<strong>单片机与组态王的湿度监控系统</strong>，并说明单片机的主要组成及与组态王最常见的两种通信方式。",
      answer: "单片机(CPU/RAM/ROM/IO)+ASCII串口通信+组态王建湿度/时间/日期变量+画面按键/曲线控件+命令语言；常见通信：串口ASCII、串口ModBus",
      answerHtml: `<ol class="ans-list">
        <li><strong>湿度监控系统设计：</strong>分析湿度监控需求并编写单片机程序，采用 {{ASCII 协议}}与组态王通信；新建组态王工程，设计{{湿度、时间、日期}}等变量；建立监控画面与控制按键，插入{{曲线控件}}，编写画面命令语言，保存并调试运行；</li>
        <li><strong>单片机组成：</strong>主要由 <strong>{{CPU、RAM、ROM 以及 I/O 设备}}</strong>组成；</li>
        <li><strong>最常见两种通信方式：</strong>通过<strong>{{串口}}</strong>采用 <strong>{{ASCII 协议}}</strong> 通信，或通过<strong>{{串口}}</strong>采用 <strong>{{ModBus 协议}}</strong> 通信。</li>
      </ol>`,
      memoryHook: "口诀：单片机=CPU/RAM/ROM/IO；两大通信=串口 ASCII & 串口 ModBus；湿度工程变量=湿度/时间/日期！" }
  ]
};
