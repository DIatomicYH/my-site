window.EXAM_DATA = window.EXAM_DATA || {};
window.EXAM_DATA["matlab"] = {
  id: "matlab",
  name: "系统仿真及应用 (MATLAB)",
  shortName: "系统仿真",
  code: "第4场 · 12/31 周四上午",
  color: "#2563EB",
  examMeta: {
    date: "2026-12-31",
    weekday: "周四",
    startTime: "2026-12-31T10:10:00+08:00",
    endTime: "2026-12-31T12:10:00+08:00",
    timeRange: "10:10 ~ 12:10",
    room: "9403",
    tags: ["⚠️ 当天双考(上午场)", "两版复习题融合全集", "7道必背MATLAB代码"],
    notice: "已将老师前后两版复习题（旧版《练习(1).docx》+ 新版客观题增补）与课堂实拍 6 张 MATLAB 代码照片（Untitled.m ~ Untitled6.m）全部去重融合！保留全部旧题，增补 6 道新客观题（标有「🆕 新版增补」），并将填空 1 同步更新为 while 循环。注意编程题两处数值差异（分段函数 +2 vs +1；频域作图传函 10/[s(s+1)(s+2)] vs 1/[s(s+3)(s+5)]）已双版标注！"
  },
  cheatSheet: {
    formulas: [
      { title: "传函建模与多项式乘法", formulaHtml: "<code>den = conv([1 0], conv([1 1], [1 2])); G = tf(num, den);</code>", note: "conv 一次只能乘两个多项式！多于两个要嵌套 conv(conv(a,b),c)" },
      { title: "闭环反馈 & 提分子分母", formulaHtml: "<code>G1 = feedback(G, 1);</code> &nbsp;|&nbsp; <code>[num, den] = tfdata(G3, 'v');</code>", note: "加 'v' 返回行向量，才能传给 tf2zp / tf2ss！" },
      { title: "模型转换全家桶", formulaHtml: "<code>[z,p,k]=tf2zp(num,den); G4=zpk(z,p,k);</code><br><code>[A,B,C,D]=tf2ss(num,den); G5=ss(A,B,C,D);</code>", note: "先 tfdata(..., 'v') 再 tf2zp / tf2ss！" },
      { title: "四大曲线 & 多窗口", formulaHtml: "<code>bode(G)</code> · <code>nyquist(G)</code> · <code>nichols(G)</code> · <code>step(G1)</code>", note: "不同窗口用 <code>figure(2)</code>、<code>figure(3)</code>；加标题用 <code>title('图名')</code>" },
      { title: "零极点判稳模板", formulaHtml: "<code>[p,z]=pzmap(G1); a=find(real(p)>0); b=length(a); if b>0 ...</code>", note: "存在实部>0的闭环极点 ⇒ 系统不稳定！" },
      { title: "根轨迹 + 栅格线 + 取临界K", formulaHtml: "<code>rlocus(G); sgrid(ζ, ωn); [k,poles]=rlocfind(G);</code>", note: "注意全部使用英文括号 () 和英文单引号 ''！" }
    ],
    traps: [
      "数组点乘千万别忘点号！三维曲线 z = t.*sin(t).*cos(t) 必须写 .* （不写点会报矩阵维度错！）",
      "矩阵操作：A/B 为右除，B' 为转置，修改第1行第2列为 A(1,2)=0，取第2行全部元素为 A(2,:)。",
      "分段函数：判断相等用双等号 ==（x==0），多分支用 elseif（连在一起写，中间没空格！），最后必须写 end！",
      "区分绘图与命令：plot=二维曲线、mesh()=三维网格图、surf()=三维曲面图、plot3=三维曲线；clc=清除命令窗口显示 vs clear=清除工作区变量；who只列变量名 vs whos列名称+大小+字节+数据类型。",
      "语法与运算优先级：逻辑“与”用 & / &&，“或”用 | / ||，“非”用 ~；幂次 ^ 高于乘除 * / 高于加减 + -（如 2^3+15/5 = 8+3 = 11）；try-catch 用于试探性执行代码并捕获错误。",
      "检查《练习(1).docx》与老师照片差异：分段函数docx为 sqrt(x)+2（照片写+1）；频域图docx为 10/[s(s+1)(s+2)] 且含伯德图（照片写 1/[s(s+3)(s+5)] 且漏了bode）。考试按试卷实际题目写！"
    ],
    quickPairs: [
      { q: "while / if 结构完整关键字", a: "while(if) 条件表达式 语句 end" },
      { q: "清除命令窗口显示 / 清除工作区变量", a: "clc / clear" },
      { q: "建立传函 / 零极点 / 状态空间模型", a: "tf() / zpk() / ss()" },
      { q: "try-catch 结构作用 / 逻辑“与”运算符", a: "试探性执行代码并捕获错误 / &" },
      { q: "状态方程阶跃响应函数", a: "step(A,B,C,D,iu)" },
      { q: "多行指令换行不执行", a: "Shift+Enter" },
      { q: "变量名首字符规则", a: "英文字母（不能用内部关键字）" },
      { q: "单位脉冲响应 / 极坐标图", a: "impulse(G) / nyquist(G)" },
      { q: "二维曲线 / 三维网格 / 三维曲面", a: "plot / mesh() / surf()" },
      { q: "查看变量名+大小+字节+类型", a: "whos" },
      { q: "多曲线设置图例标签", a: "legend" },
      { q: "margin() 求取内容", a: "系统幅值裕度与相位裕度" }
    ]
  },
  sections: [
    { id: "fill", title: "一、填空题（9题）" },
    { id: "single", title: "二、单项选择题（11题）" },
    { id: "code", title: "三、MATLAB 编程综合大题（7道全覆盖）" }
  ],
  items: [
    // 填空 1-9（1-6 与新版题号一一对应，7-9 为旧版保留）
    { id: "ml-f1", section: "fill", qType: "fill", num: "填空1", badge: "新版改为 while",
      questionHtml: "在 MATLAB 中，<strong>while</strong> 循环结构的完整关键字组合为：<code>while 条件表达式 语句</code> {{end}} 。",
      answer: "end", answerHtml: "<strong><code>end</code></strong>",
      memoryHook: "新版已把旧版笔误的「if 循环」修正为「while 循环」；MATLAB 所有 while / for / if 块都必须以 end 结尾！" },
    { id: "ml-f9", section: "fill", qType: "fill", num: "填空2", badge: "🆕 新版增补",
      questionHtml: "在 MATLAB 中，用于清除命令窗口中的显示内容的命令是 {{clc}} 。",
      answer: "clc", answerHtml: "<strong><code>clc</code></strong>",
      memoryHook: "clc（CLear Command window）清屏不删变量；clear 才是清空工作区变量；close all 关闭图形窗口！" },
    { id: "ml-f2", section: "fill", qType: "fill", num: "填空3",
      questionHtml: "若以状态方程形式表示控制系统，求取系统的阶跃响应曲线的函数用法是 {{step(A,B,C,D,iu)}} 。",
      answer: "step(A,B,C,D,iu)", answerHtml: "<strong><code>step(A,B,C,D,iu)</code></strong>",
      memoryHook: "传函用 step(G)，状态空间用 step(A,B,C,D,iu)（iu表示第几个输入）！" },
    { id: "ml-f3", section: "fill", qType: "fill", num: "填空4",
      questionHtml: "在 MATLAB 中定义多行指令时，若要换行但不执行命令，需要按下的组合键是 {{Shift+Enter}} 。",
      answer: "Shift+Enter", answerHtml: "<strong><code>Shift+Enter</code></strong>",
      memoryHook: "直接 Enter 执行，Shift+Enter 换行不执行。" },
    { id: "ml-f4", section: "fill", qType: "fill", num: "填空5",
      questionHtml: "MATLAB 变量命名有严格规则，变量名首字符必须为 {{英文字母}} ，不能使用 MATLAB 内部关键字作为变量名称。",
      answer: "英文字母", answerHtml: "<strong>英文字母</strong>",
      memoryHook: "首字符必须是英文字母（不能数字或下划线开头！）。" },
    { id: "ml-f5", section: "fill", qType: "fill", num: "填空6",
      questionHtml: "求取系统的单位脉冲响应的函数是 {{impulse(G)}} 。",
      answer: "impulse(G)", answerHtml: "<strong><code>impulse(G)</code></strong>",
      memoryHook: "阶跃 step(G)，脉冲 impulse(G)。" },
    { id: "ml-f6", section: "fill", qType: "fill", num: "填空7", badge: "旧版保留",
      questionHtml: "在 MATLAB 中对控制系统进行频域分析时，用于绘制系统极坐标图的函数是 {{nyquist(G)}} 。",
      answer: "nyquist(G)", answerHtml: "<strong><code>nyquist(G)</code></strong>",
      memoryHook: "极坐标图(奈氏图)=nyquist(G)，伯德图=bode(G)，尼科尔斯图=nichols(G)。" },
    { id: "ml-f7", section: "fill", qType: "fill", num: "填空8", badge: "旧版保留",
      questionHtml: "{{whos}} 命令不仅可以列出工作区变量名，还可以同时显示变量的大小、字节、数据类型信息。",
      answer: "whos", answerHtml: "<strong><code>whos</code></strong>",
      memoryHook: "who=只看名字；whos(多一个s)=看详细 Size/Bytes/Class！" },
    { id: "ml-f8", section: "fill", qType: "fill", num: "填空9", badge: "旧版保留",
      questionHtml: "在 MATLAB 中， {{legend}} 函数的作用是为图中多条曲线设置对应的图例标签。",
      answer: "legend", answerHtml: "<strong><code>legend</code></strong>",
      memoryHook: "title=标题，xlabel/ylabel=坐标轴，grid on=网格，legend=图例。" },

    // 单选 1-11（1-10 与新版题号一一对应，11 为旧版保留）
    { id: "ml-s7", section: "single", qType: "single", num: "单选1", badge: "🆕 新版增补",
      questionHtml: "以下用于建立控制系统的<strong>传递函数模型</strong>的是（　）。",
      options: ["A. ss()", "B. zpk()", "C. tf()", "D. feedback()"],
      answer: "C", answerHtml: "<strong>C. tf()</strong>",
      memoryHook: "tf = Transfer Function（传递函数）；zpk = 零极点增益；ss = 状态空间；feedback = 反馈连接！" },
    { id: "ml-s8", section: "single", qType: "single", num: "单选2", badge: "🆕 新版增补",
      questionHtml: "MATLAB 中 <code>try-catch</code> 结构的主要作用是（　）。",
      options: ["A. 循环执行代码", "B. 条件判断", "C. 试探性执行代码并捕获错误", "D. 多分支选择"],
      answer: "C", answerHtml: "<strong>C. 试探性执行代码并捕获错误</strong>",
      memoryHook: "try（试探执行）→ 出错就跳进 catch（捕获异常处理），防止程序直接崩溃！" },
    { id: "ml-s9", section: "single", qType: "single", num: "单选3", badge: "🆕 新版增补",
      questionHtml: "表达式 <code>2^3 + 15 / 5</code> 的运算结果是（　）。",
      options: ["A. 7", "B. 11", "C. 9.67", "D. 8"],
      answer: "B", answerHtml: "<strong>B. 11</strong>",
      memoryHook: "优先级：乘方 ^ > 乘除 * / > 加减 + -。先算 2^3=8 和 15/5=3，再算 8+3=11！" },
    { id: "ml-s1", section: "single", qType: "single", num: "单选4",
      questionHtml: "下列对于 MATLAB 工作环境窗口功能描述，说法<strong>错误</strong>的是（　）。",
      options: [
        "A. 工作空间窗口可以查看内存中变量名称、维度、数据类型",
        "B. 命令历史窗口可以查找已经执行过的全部命令语句",
        "C. 当前文件夹窗口用于设置脚本、函数文件的搜索路径",
        "D. 编辑调试窗口仅可以运行 Simulink 仿真模型文件"
      ],
      answer: "D", answerHtml: "<strong>D</strong>",
      memoryHook: "Editor 编辑调试窗口是写和运行 .m 脚本/函数文件的，不是「仅运行 Simulink」！秒杀 D。" },
    { id: "ml-s2", section: "single", qType: "single", num: "单选5",
      questionHtml: "在 MATLAB 中，用于绘制<strong>三维网格图</strong>的函数是（　）。",
      options: ["A. plot", "B. mesh()", "C. surf()", "D. nichols()"],
      answer: "B", answerHtml: "<strong>B. mesh()</strong>",
      memoryHook: "mesh=三维网格图，surf=三维曲面图，plot=二维曲线，plot3=三维曲线！" },
    { id: "ml-s3", section: "single", qType: "single", num: "单选6",
      questionHtml: "下面操作<strong>不属于</strong> Simulink 仿真建模流程的是（　）。",
      options: [
        "A. 在脚本调用 diff 函数做符号表达式求导运算",
        "B. 双击模块，修改模块内部参数",
        "C. 设置仿真时长，运行仿真，使用 Scope 示波器观测输出",
        "D. 从模块库拖拽基础模块，连接信号线搭建框图"
      ],
      answer: "A", answerHtml: "<strong>A</strong>",
      memoryHook: "diff 符号求导属于命令行/脚本符号运算，与 Simulink 框图拖拽仿真无关！" },
    { id: "ml-s5", section: "single", qType: "single", num: "单选7",
      questionHtml: "使用 <code>margin()</code> 函数分析频域稳定性，该函数主要输出求取（　）。",
      options: ["A. 系统幅值裕度与相位裕度", "B. 阶跃响应超调量、调节时间", "C. 开环零极点坐标", "D. 系统稳态误差数值"],
      answer: "A", answerHtml: "<strong>A. 系统幅值裕度与相位裕度</strong>",
      memoryHook: "margin = 裕度（幅值裕度 Gm + 相位裕度 Pm）。" },
    { id: "ml-s10", section: "single", qType: "single", num: "单选8", badge: "🆕 新版增补",
      questionHtml: "在 <code>if</code> 条件判断中，表示<strong>逻辑“与”</strong>的运算符是（　）。",
      options: ["A. &", "B. |", "C. ~", "D. ||"],
      answer: "A", answerHtml: "<strong>A. &</strong>",
      memoryHook: "逻辑运算速记：& / && 是“与”(AND)，| / || 是“或”(OR)，~ 是“非”(NOT)！" },
    { id: "ml-s6", section: "single", qType: "single", num: "单选9",
      questionHtml: "已知 MATLAB 矩阵定义：<code>A=[1 2 3; 4 5 6; 7 8 9]</code>，执行 <code>B=A(2,:)</code>，变量 B 的结果为（　）。",
      options: ["A. [1 2 3]", "B. [5]", "C. [2;5;8]", "D. [4 5 6]"],
      answer: "D", answerHtml: "<strong>D. [4 5 6]</strong>",
      memoryHook: "A(行,列) 记「先行后列」：(2,:) = 第2行、所有列 ⇒ [4 5 6]！" },
    { id: "ml-s11", section: "single", qType: "single", num: "单选10", badge: "🆕 新版增补",
      questionHtml: "在 MATLAB 中，用于绘制<strong>二维曲线</strong>的函数是（　）。",
      options: ["A. plot", "B. mesh()", "C. surf()", "D. nichols()"],
      answer: "A", answerHtml: "<strong>A. plot</strong>",
      memoryHook: "和单选5是姐妹题！二维曲线=plot，三维网格图=mesh()，三维曲面图=surf()，尼科尔斯图=nichols()！" },
    { id: "ml-s4", section: "single", qType: "single", num: "单选11", badge: "旧版保留",
      questionHtml: "需要生成维度为 4 行 4 列、所有元素数值<strong>全部为 0</strong> 的矩阵，以下正确调用语句是（　）。",
      options: ["A. ones(4,4)", "B. zeros(4,4)", "C. eye(4)", "D. rand(4,4)"],
      answer: "B", answerHtml: "<strong>B. zeros(4,4)</strong>",
      memoryHook: "zeros=全0，ones=全1，eye=单位阵，rand=0~1随机阵。" },

    // 7大 MATLAB 编程题
    { id: "ml-p1", section: "code", qType: "code", num: "编程1", badge: "Untitled.m · 原题对照",
      questionHtml: `已知矩阵 <span class="math">A = [6 1 2; 1 3 4; 7 4 7]</span> 和三维魔方阵 B，用 MATLAB 程序命令求 A 和 B 的<strong>加、减、乘、除法</strong>和 <strong>B 转置</strong>，并将 A 的<strong>第 1 行第 2 列</strong>的元素值修改为 0。`,
      answer: "magic(3), A+B, A-B, A*B, A/B, B', A(1,2)=0",
      answerHtml: `<pre class="code-block">A = [6 1 2; 1 3 4; 7 4 7];
B = {{magic(3)}};
C = {{A + B}}
D = {{A - B}}
E = {{A * B}}
F = {{A / B}}
G = {{B'}}
{{A(1,2) = 0}}</pre>`,
      memoryHook: "口诀：3阶魔方阵 magic(3)，转置单引号 B'，改元素先写行再写列 A(1,2)=0！",
      explainHtml: "行内用空格或逗号隔开，换行用分号 <code>;</code>。语句末尾不加分号会在命令行打印结果（符合“求值”要求），加分号抑制输出。注意 B' 是共轭转置（实矩阵即转置）。"
    },
    { id: "ml-p2", section: "code", qType: "code", num: "编程2", badge: "Untitled2.m · 注意+2/+1差异",
      questionHtml: `已知分段函数，以<strong>分支结构</strong>编写程序，要求输入一个 x 值，输出函数 y 值：<br>
      <div class="math-block">y = x² − 3 (x &lt; 0) ； 2x + 1 (x = 0) ； √x + 2 (x &gt; 0)</div>`,
      answer: "input + if/elseif/else/end + sqrt(x)+2",
      answerHtml: `<pre class="code-block">x = {{input('please input x:')}};
y = 0;
{{if x < 0}}
    y = {{x^2 - 3}};
{{elseif x == 0}}
    y = {{2*x + 1}};
{{else}}
    y = {{sqrt(x) + 2}};   % 注：老师照片Untitled2.m写的是 sqrt(x)+1，Word原题是 +2！
{{end}}
y</pre>`,
      memoryHook: "口诀：input 读入、if/elseif/else/end 分支、等于用双等号 ==、开方用 sqrt(x)、乘号 * 不能省！",
      explainHtml: `<div class="callout-warn">⚠️ <strong>双版对照提醒：</strong>《练习(1).docx》第4页公式第三段是 <code>√x + 2</code>，老师课堂照片 <code>Untitled2.m</code> 写的是 <code>sqrt(x) + 1</code>。考试看清试卷上给的常数，直接替换即可！</div>
      <p>三大扣分雷区：① <code>2x</code> 必须写成 <code>2*x</code>；② <code>x=0</code> 条件必须写成双等号 <code>x==0</code>；③ <code>elseif</code> 不能分开写成 <code>else if</code>。</p>`,
      labId: "lab_ml_piecewise"
    },
    { id: "ml-p3", section: "code", qType: "code", num: "编程3", badge: "Untitled3.m · 老师照片加餐题",
      questionHtml: `<strong>【来自老师课堂实拍 Untitled3.m】</strong> 绘制三维空间曲线：参数 <span class="math">t ∈ [0, 10π]</span>（步长 <span class="math">0.1π</span>），<span class="math">x = 2sin(t)</span>，<span class="math">y = 2cos(t)</span>，<span class="math">z = t·sin(t)·cos(t)</span>，用<strong>黑色实线五角星标记</strong>绘制，打开网格，标注标题“线性三维空间”及 x轴、y轴、z轴标签。`,
      answer: "plot3(x,y,z,'k-p'); grid on; title/xlabel/ylabel/zlabel",
      answerHtml: `<pre class="code-block">t = {{0:0.1*pi:10*pi}};
x = 2*sin(t);
y = 2*cos(t);
z = {{t.*sin(t).*cos(t)}};
{{plot3(x, y, z, 'k-p')}};
{{grid on}}
title('线性三维空间');
xlabel('x轴');
ylabel('y轴');
zlabel('z轴');</pre>`,
      memoryHook: "口诀：三维曲线 plot3，数组相乘必须点乘 .* ，样式 'k-p'（k黑、-实线、p五角星），网格 grid on！",
      explainHtml: "线型颜色标记速记：<code>k</code>=黑、<code>r</code>=红、<code>b</code>=蓝、<code>g</code>=绿；<code>-</code>=实线、<code>--</code>=虚线、<code>:</code>=点线；<code>p</code>=五角星(pentagram)、<code>o</code>=圆圈、<code>*</code>=星号。注意 <code>z = t.*sin(t).*cos(t)</code> 两个点乘缺一不可！"
    },
    { id: "ml-p4", section: "code", qType: "code", num: "编程4", badge: "Untitled4.m · 带原图 · 模型转换",
      questionHtml: `已知系统结构框图（前向通道 <span class="math">G<sub>1</sub>(s)=4/[(s+3)(s+1)]</span>，负反馈通道 <span class="math">G<sub>2</sub>(s)=(7s−3)/(6s²+5s+2)</span>），求系统的<strong>闭环传递函数</strong>；并利用函数参数转换方式，将多项式传递函数模型转换为<strong>零极点模型（zpk）</strong>和<strong>状态空间模型（ss）</strong>。`,
      images: [{ src: "assets/images/matlab_q4_block.png", caption: "原Word图：负反馈系统结构框图" }],
      answer: "feedback(G1,G2) -> tfdata(G3,'v') -> tf2zp/zpk -> tf2ss/ss",
      answerHtml: `<pre class="code-block">num1 = 4;
den1 = {{conv([1 1], [1 3])}};
G1 = tf(num1, den1);
num2 = {{[7, -3]}};
den2 = {{[6, 5, 2]}};
G2 = tf(num2, den2);
G3 = {{feedback(G1, G2)}}              % 求闭环传递函数（默认负反馈）
{{[num, den] = tfdata(G3, 'v')}};      % 提取分子分母向量（必须带'v'！）
[z, p, k] = {{tf2zp(num, den)}}        % 转零极点参数
G4 = {{zpk(z, p, k)}}                  % 建立零极点模型
[A, B, C, D] = {{tf2ss(num, den)}}     % 转状态空间参数（老师照片补充）
G5 = {{ss(A, B, C, D)}}                % 建立状态空间模型</pre>`,
      memoryHook: "口诀：建G1、G2 → feedback(G1,G2) → tfdata(G3,'v')提向量 → tf2zp+zpk → tf2ss+ss！",
      explainHtml: "最关键的一行是 <code>[num, den] = tfdata(G3, 'v')</code>！如果不加 <code>'v'</code>，tfdata 返回的是元胞数组(cell)，后续传给 <code>tf2zp</code> 和 <code>tf2ss</code> 会直接报错！"
    },
    { id: "ml-p5", section: "code", qType: "code", num: "编程5", badge: "Untitled5.m · 老师照片加餐题",
      questionHtml: `<strong>【来自老师课堂实拍 Untitled5.m】</strong> 已知单位负反馈系统开环传递函数 <span class="math">G(s) = 12 / (s³ + 5s² + 1)</span>，编写 MATLAB 程序求其闭环传递函数，绘制零极点图并<strong>通过判断闭环极点实部是否大于 0 来输出系统是否稳定</strong>。`,
      answer: "feedback(G,1) -> [p,z]=pzmap(G1) -> find(real(p)>0) -> length",
      answerHtml: `<pre class="code-block">num = 12;
den = {{[1 5 0 1]}};          % 注意缺 s¹ 项必须补 0！
G = tf(num, den);
G1 = {{feedback(G, 1)}}
{{[p, z] = pzmap(G1)}}        % 注意返回顺序：先极点 p，后零点 z！
a = {{find(real(p) > 0)}}     % 找所有右半平面极点（实部>0）
b = {{length(a)}}             % 统计不稳定极点个数
if b > 0
    disp('系统是不稳定的')
else
    disp('系统是稳定的')
end</pre>`,
      memoryHook: "口诀：缺项补0 → feedback(G,1) → [p,z]=pzmap(G1)（先p后z！）→ find(real(p)>0) → length>0不稳定！",
      explainHtml: "两大易错点：① <code>s³+5s²+1</code> 缺一次项 s，系数向量必须写 <code>[1 5 0 1]</code>；② <code>[p,z]=pzmap(G1)</code> 是先极点 p 后零点 z（与 <code>tf2zp</code> 的 <code>[z,p,k]</code> 顺序相反，死记：<b>pz</b>map 字母顺序就是 p 在前 z 在后！）。"
    },
    { id: "ml-p6", section: "code", qType: "code", num: "编程6", badge: "Untitled6.m · 双版对照必背",
      questionHtml: `已知单位负反馈系统开环传递函数 <span class="math">G(s) = 10 / [s(s+1)(s+2)]</span>（老师照片版为 <span class="math">1 / [s(s+3)(s+5)]</span>），编写程序求系统的<strong>伯德图、奈奎斯特图、尼科尔斯图和阶跃响应</strong>，要求在<strong>不同窗口显示</strong>，并对每个图形标注相应的图名。`,
      answer: "conv构造den -> tf -> feedback -> figure(1..4) + bode/nyquist/nichols/step + title",
      answerHtml: `<pre class="code-block">% === Word《练习(1).docx》完整满分版 ===
num = [10];
den = {{conv([1 0], conv([1 1], [1 2]))}};   % 或 conv([1 1 0], [1 2])
G = tf(num, den);
G1 = {{feedback(G, 1)}};       % 阶跃响应是对「闭环系统 G1」求！
figure(1)
{{bode(G)}};
title('伯德图');
figure(2)
{{nyquist(G)}};
title('奈奎斯特图');
figure(3)
{{nichols(G)}};
title('尼科尔斯图');
figure(4)
{{step(G1)}};
title('阶跃响应');</pre>`,
      memoryHook: "口诀：开环画频域（bode/nyquist/nichols用G），闭环看阶跃（step用G1=feedback(G,1)），每个图前加 figure(n) 和 title()！",
      explainHtml: `<div class="callout-warn">⚠️ <strong>双版对照提醒：</strong>老师课堂照片 <code>Untitled6.m</code> 中写的是 <code>num=[1]; den=conv([1 0],conv([1 3],[1 5]));</code>（或 <code>conv([1 3 0],[1 5])</code>），且只画了 nyquist / nichols / step 三个图。考试按试卷给出的传递函数和图形要求，套用上方完整 4 图模板即可 100% 拿满分！</div>`,
      labId: "lab_ml_tfgen"
    },
    { id: "ml-p7", section: "code", qType: "code", num: "编程7", badge: "练习docx第5题 · 根轨迹",
      questionHtml: `已知传递函数 <span class="math">G(s) = K(s² + 2s + 4) / [s(s+4)(s+6)(s² + 1.73s + 1)]</span>，画出系统的<strong>根轨迹</strong>并指出临界稳定时的增益 K 和对应的极点，再画出阻尼比 <strong>ζ=0.2</strong>、自由振荡频率 <strong>ω<sub>n</sub>=8</strong> 的等值栅格线。`,
      answer: "rlocus(G); sgrid(0.2, 8); [k, poles] = rlocfind(G)",
      answerHtml: `<pre class="code-block">num = {{[1, 2, 4]}};
den = {{conv(conv([1 4 0], [1 6]), [1 1.73 1])}};
G = tf(num, den);
{{rlocus(G)}}
{{sgrid(0.2, 8)}}
{{[k, poles] = rlocfind(G)}}</pre>`,
      memoryHook: "口诀：画根轨迹 rlocus(G)，画阻尼/频率栅格 sgrid(ζ, ωn)，鼠标点选求K和极点 [k,poles]=rlocfind(G)！",
      explainHtml: "注意原Word里 <code>conv(...)</code> 末尾误用了中文右括号 <code>）</code>，手写或上机务必写英文括号 <code>)</code>！<code>s(s+4) = s²+4s+0</code> 直接写成 <code>[1 4 0]</code> 可少套一层 conv，非常简洁！"
    }
  ]
};
