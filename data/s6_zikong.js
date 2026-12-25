window.EXAM_DATA = window.EXAM_DATA || {};
window.EXAM_DATA["zikong"] = {
  id: "zikong",
  name: "自动控制原理",
  shortName: "自控原理",
  code: "第6场 · 01/04 周一",
  color: "#0284C7",
  examMeta: {
    date: "2027-01-04",
    weekday: "周一",
    startTime: "2027-01-04T16:10:00+08:00",
    endTime: "2027-01-04T18:10:00+08:00",
    timeRange: "16:10 ~ 18:10",
    room: "9403",
    seat: "14",
    invigilators: "宋青娅 [主]",
    returnLoc: "竹逸A304",
    tags: ["🌟 元旦3.5天黄金冲刺", "大题占75分", "13个小题重点全补全"],
    notice: "大题结构老师已明牌！计算30分（结构图化简 + 劳斯判稳与稳态误差 + 离散脉冲传函）+ 分析45分（根轨迹15 + Bode图12 + Nyquist10 + 非线性描述函数8）！本页已将PPT中未写答案的题（劳斯+稳态误差、根轨迹完整推导、非线性第4题）全部精确解出！"
  },
  examStructure: [
    { name: "选择题", detail: "10题 × 2分（覆盖13个小题重点）", score: 20 },
    { name: "判断题", detail: "5题 × 1分", score: 5 },
    { name: "计算题（3道）", detail: "结构图化简10 + 劳斯与稳态误差10 + 离散脉冲传函10", score: 30 },
    { name: "分析题（4道）", detail: "根轨迹15 + 对数幅频Bode12 + 奈氏判稳10 + 非线性8", score: 45 }
  ],
  cheatSheet: {
    formulas: [
      { title: "二阶标准型与性能指标", formulaHtml: "Φ(s) = ω<sub>n</sub>² / (s² + 2ζω<sub>n</sub>s + ω<sub>n</sub>²)<br>t<sub>p</sub> = π / ω<sub>d</sub> &nbsp;|&nbsp; M<sub>p</sub> = e<sup>−πζ/√(1−ζ²)</sup> &nbsp;|&nbsp; t<sub>s</sub> = 3.5/(ζω<sub>n</sub>) [5%] 或 4.4/(ζω<sub>n</sub>) [2%]", note: "ω<sub>d</sub> = ω<sub>n</sub>√(1−ζ²)，t<sub>r</sub> = (π−β)/ω<sub>d</sub>（cosβ=ζ）" },
      { title: "稳态误差静态系数表", formulaHtml: "0型：e<sub>ss</sub>(阶跃)=A/(1+K)，斜坡∞，抛物线∞<br>I型：阶跃0，斜坡 A/K，抛物线∞ &nbsp;|&nbsp; II型：阶跃0，斜坡0，抛物线 A/K", note: "先判系统稳定！再按系统型别 ν（原点积分环节数）和开环增益 K 套表！" },
      { title: "三阶劳斯稳定捷径", formulaHtml: "a<sub>3</sub>s³ + a<sub>2</sub>s² + a<sub>1</sub>s + a<sub>0</sub> = 0 稳定 ⇔ 各系数&gt;0 且 <b>a<sub>2</sub>a<sub>1</sub> &gt; a<sub>3</sub>a<sub>0</sub></b>", note: "内项积 > 外项积！秒查对错的神器！" },
      { title: "Nyquist 稳定性判据", formulaHtml: "Z<sub>R</sub> = P<sub>R</sub> − 2N &nbsp;（N = N<sup>+</sup> − N<sup>−</sup>，正穿越减负穿越）", note: "Z<sub>R</sub>=0 则闭环稳定！半穿越按 1/2 计！" },
      { title: "根轨迹核心公式", formulaHtml: "渐近线：σ<sub>a</sub> = (Σp−Σz)/(n−m)，φ<sub>a</sub> = (2k+1)π/(n−m)<br>分离点：d(1/G<sub>0</sub>H)/ds = 0 或 Σ1/(d−p<sub>i</sub>) = Σ1/(d−z<sub>j</sub>)", note: "与虚轴交点：令 s=jω 代入特征方程（或劳斯表全零行）求临界 K！" },
      { title: "离散稳定 & 理想继电器", formulaHtml: "离散稳定充要条件：闭环极点全部在 z 平面单位圆内（<b>|z<sub>i</sub>| &lt; 1</b>）<br>理想继电器描述函数：<b>N(A) = 4M / (πA)</b>", note: "负倒描述函数 −1/N(A) 随 A 增大由包围区穿出到不包围区 ⇒ 稳定自振！" }
    ],
    traps: [
      "开环增益 K（尾1标准型常系数）≠ 根轨迹增益 K*（首1标准型常系数）！转化：把每个 (s+a) 提出 a 变为 a(1+s/a)。",
      "离散求脉冲传函：若输入 R(s) 没经过采样开关就直接进了 G1(s)，无法分离出 R(z)，只能写输出 C(z) 表达式（不能写 C(z)/R(z)）！",
      "串联超前校正 Gc(s)=(1+aTs)/(1+Ts) (a>1，增相角裕度、提快速性)；滞后校正 Gc(s)=(1+bTs)/(1+Ts) (b<1，提稳态精度、抗高频噪)。",
      "原PPT第21页根轨迹分离点图上标着 d=-1.45，但严格解 3s²+14s+10=0 得 d ≈ -0.8804（虚轴交点 ±j√10、临界 Kg=70 完全一致！）。"
    ],
    quickPairs: [
      { q: "控制系统三大性能要求", a: "稳（稳定性）、快（快速性）、准（准确性）" },
      { q: "三种基本控制方式", a: "开环控制、闭环（反馈）控制、复合控制" },
      { q: "最小相位系统定义", a: "开环零点和极点全部位于 s 左半平面（不含纯滞后环节）" },
      { q: "典型拉氏变换", a: "1(t)→1/s；t→1/s²；t²/2→1/s³；e^(-at)→1/(s+a)；sinωt→ω/(s²+ω²)" },
      { q: "Bode图一阶环节斜率变化", a: "惯性 1/(Ts+1) 降 -20dB/dec；一阶微分 (Ts+1) 升 +20dB/dec" },
      { q: "离散系统脉冲传函5步法", a: "①开关前连续后离散 ②写输出方程 ③写开关方程 ④Z变换 ⑤消中间变量" }
    ]
  },
  sections: [
    { id: "small", title: "一、13个小题必背重点（已补全教材干货）" },
    { id: "drill", title: "二、小题高频选择/判断刷题（14题）" },
    { id: "big", title: "三、7大必考大题精讲（8道原题满分完整解）" }
  ],
  items: [
    // 13个小题必背重点
    { id: "zk-k1", section: "small", qType: "cloze", num: "重点1",
      questionHtml: "【P15】自动控制系统的三项基本性能要求是什么？",
      answer: "稳定性（稳）、快速性（快）、准确性（准）",
      answerHtml: `<p>核心三字诀：<strong>{{稳}}（稳定性，首要前提）</strong>、<strong>{{快}}（快速性，动态/瞬态性能）</strong>、<strong>{{准}}（准确性，稳态性能/稳态误差小）</strong>。</p>`,
      memoryHook: "口诀：「稳、快、准」—— 稳是前提，快看动态(tr/ts)，准看稳态(ess)！" },
    { id: "zk-k2", section: "small", qType: "cloze", num: "重点2",
      questionHtml: "【拉氏变换】背熟 6 个典型输入信号的拉普拉斯变换。",
      answer: "δ(t)→1；1(t)→1/s；t→1/s²；t²/2→1/s³；e^(-at)→1/(s+a)；sinωt→ω/(s²+ω²)",
      answerHtml: `<table class="mini-table">
        <tr><th>信号 f(t)</th><th>单位脉冲 δ(t)</th><th>单位阶跃 1(t)</th><th>单位斜坡 t</th><th>加速度 t²/2</th><th>指数 e<sup>-at</sup></th><th>正弦 sinωt</th></tr>
        <tr><td><strong>F(s)</strong></td><td>{{1}}</td><td>{{1/s}}</td><td>{{1/s²}}</td><td>{{1/s³}}</td><td>{{1/(s+a)}}</td><td>{{ω/(s²+ω²)}}</td></tr>
      </table>`,
      memoryHook: "阶跃 1/s，斜坡 1/s²，抛物线 t²/2 是 1/s³（若给 t² 则是 2/s³！）；余弦 cosωt → s/(s²+ω²)。" },
    { id: "zk-k3", section: "small", qType: "cloze", num: "重点3", badge: "易错区分",
      questionHtml: "【P38】区分<strong>开环增益 K</strong>（时间常数型/尾1型）与<strong>根轨迹增益 K*</strong>（零极点型/首1型）。",
      answer: "尾1型常数项为开环增益K；首1型常数项为根轨迹增益K*；关系 K = K*·(Πzj / Πpi)",
      answerHtml: `<ul class="ans-list">
        <li><strong>尾 1 型（时间常数型）</strong>：<span class="math">G(s) = K · Π(τ<sub>j</sub>s + 1) / [s<sup>ν</sup> Π(T<sub>i</sub>s + 1)]</span> ⇒ <strong>{{K 为开环增益（放大系数）}}</strong>（用于稳态误差与 Bode 图！）；</li>
        <li><strong>首 1 型（零极点型）</strong>：<span class="math">G(s) = K* · Π(s + z<sub>j</sub>) / [s<sup>ν</sup> Π(s + p<sub>i</sub>)]</span> ⇒ <strong>{{K* 为根轨迹增益}}</strong>（用于画根轨迹！）；</li>
        <li>换算示例：<span class="math">G(s) = 10 / [s(s+2)(s+5)]</span> ⇒ 根轨迹增益 <strong>{{K* = 10}}</strong>，开环增益 <strong>{{K = 10/(2×5) = 1}}</strong>！</li>
      </ul>`,
      memoryHook: "口诀：「首1是根轨迹增益 K*，尾1是开环增益 K」—— 算稳态误差和 Bode 图一定要化成尾1！" },
    { id: "zk-k4", section: "small", qType: "cloze", num: "重点4", badge: "必背公式",
      questionHtml: "【P75】欠阻尼二阶系统（0 &lt; ζ &lt; 1）的四大动态性能指标公式：<strong>t<sub>p</sub>、t<sub>r</sub>、t<sub>s</sub>、M<sub>p</sub></strong>。",
      answer: "tp=π/ωd；tr=(π-β)/ωd；ts=3.5/(ζωn)[5%]或4.4/(ζωn)[2%]；Mp=e^(-πζ/√(1-ζ²))",
      answerHtml: `<ul class="ans-list">
        <li>阻尼振荡频率：<span class="math">ω<sub>d</sub> = {{ω<sub>n</sub>√(1−ζ²)}}</span>，阻尼角 <span class="math">β = arccos(ζ)</span>；</li>
        <li>峰值时间：<span class="math">t<sub>p</sub> = {{π / ω<sub>d</sub>}}</span>；</li>
        <li>上升时间：<span class="math">t<sub>r</sub> = {{(π − β) / ω<sub>d</sub>}}</span>；</li>
        <li>调节时间：<span class="math">t<sub>s</sub> ≈ {{3.5 / (ζω<sub>n</sub>)}}</span>（Δ=5%）或 <span class="math">{{4.4 / (ζω<sub>n</sub>)}}</span>（Δ=2%）；</li>
        <li>超调量：<span class="math">M<sub>p</sub> = {{e<sup>−πζ/√(1−ζ²)</sup> × 100%}}</span>（<strong>仅与阻尼比 ζ 有关！</strong>ζ 越大，M<sub>p</sub> 越小！）。</li>
      </ul>`,
      memoryHook: "口诀：Mp 只看 ζ（ζ↑则Mp↓）；ts 看实部 ζωn（ζωn↑则ts↓）；tp=π/ωd！",
      labId: "lab_zk_second_order" },
    { id: "zk-k5", section: "small", qType: "cloze", num: "重点5",
      questionHtml: "【P71】二阶系统的标准数学模型及不同阻尼比 ζ 对应的响应类型。",
      answer: "Φ(s)=ωn²/(s²+2ζωns+ωn²)；ζ=0无阻尼等幅振荡；0<ζ<1欠阻尼衰减振荡；ζ=1临界阻尼；ζ>1过阻尼",
      answerHtml: `<p>标准闭环传函：<span class="math">Φ(s) = {{ω<sub>n</sub>² / (s² + 2ζω<sub>n</sub>s + ω<sub>n</sub>²)}}</span></p>
      <ul class="ans-list">
        <li><strong>ζ = 0</strong>：{{无阻尼}}（纯虚根，等幅振荡）；</li>
        <li><strong>0 &lt; ζ &lt; 1</strong>：{{欠阻尼}}（一对共轭复根，衰减振荡，工程最佳常取 ζ=0.707）；</li>
        <li><strong>ζ = 1</strong>：{{临界阻尼}}（两个相等负实根，无超调最快）；</li>
        <li><strong>ζ &gt; 1</strong>：{{过阻尼}}（两个不等负实根，无超调但响应慢）。</li>
      </ul>`,
      memoryHook: "口诀：0等幅、0~1欠振荡、1临界、>1过阻尼；工程最佳阻尼比 0.707！" },
    { id: "zk-k6", section: "small", qType: "cloze", num: "重点6",
      questionHtml: "【P33】线性定常系统<strong>传递函数的性质</strong>有哪些？",
      answer: "①零初始条件下拉氏变换比值 ②只取决于系统自身结构参数，与输入无关 ③复变量s的有理分式，实际系统分母阶次n≥分子阶次m ④不反映内部结构，同一传函可对应不同物理系统",
      answerHtml: `<ol class="ans-list">
        <li>定义在<strong>{{零初始条件}}</strong>下，输出拉氏变换与输入拉氏变换之比；</li>
        <li>只取决于系统自身的<strong>{{结构和参数}}</strong>，与输入信号形式无关；</li>
        <li>为复变量 s 的有理真分式，实际物理系统满足<strong>{{分母阶次 n ≥ 分子阶次 m}}</strong>；</li>
        <li>不能反映系统内部变量变化（属于外部输入-输出模型），结构不同的物理系统可以有相同传递函数。</li>
      </ol>`,
      memoryHook: "口诀：零初态、只看自身结构与输入无关、实际系统分母阶≥分子阶！" },
    { id: "zk-k7", section: "small", qType: "cloze", num: "重点7",
      questionHtml: "【第三章】稳态误差计算表（终值定理与静态误差系数法）。",
      answer: "先判稳；终值定理 ess=lim sE(s)；0型阶跃A/(1+K)；I型斜坡A/K；II型加速度A/K",
      answerHtml: `<p>终值定理：<span class="math">e<sub>ss</sub> = lim<sub>s→0</sub> s·Φ<sub>e</sub>(s)R(s)</span>（前提：系统必须<strong>{{稳定}}</strong>！）</p>
      <table class="mini-table">
        <tr><th>系统型别 ν（积分环节数）</th><th>阶跃 A·1(t)</th><th>斜坡 A·t</th><th>抛物线 A·t²/2</th></tr>
        <tr><td><strong>0 型</strong>（ν=0）</td><td>{{A / (1 + K<sub>p</sub>)}}</td><td>{{∞}}</td><td>{{∞}}</td></tr>
        <tr><td><strong>I 型</strong>（ν=1）</td><td>{{0}}</td><td>{{A / K<sub>v</sub>}}</td><td>{{∞}}</td></tr>
        <tr><td><strong>II 型</strong>（ν=2）</td><td>{{0}}</td><td>{{0}}</td><td>{{A / K<sub>a</sub>}}</td></tr>
      </table>`,
      answerImages: [{ src: "assets/images/zk_ch3_map.png", caption: "原PPT第9页：第三章「稳」与「准」知识全景图" }],
      memoryHook: "口诀：斜对角线全有限（A/(1+K)、A/K、A/K），左下方全为0，右上方全为∞！" },
    { id: "zk-k8", section: "small", qType: "cloze", num: "重点8",
      questionHtml: "【P161】什么是<strong>最小相位系统</strong>？",
      answer: "所有开环零点和极点全部位于 s 左半平面（实部≤0），且不含纯滞后环节的系统",
      answerHtml: `<p>开环传递函数的所有<strong>{{零点和极点均位于 s 左半平面}}</strong>（无右半平面零极点），且不含延迟（纯滞后）环节的系统称为最小相位系统。其特点是：相同幅频特性下，它的相角滞后绝对值最小，幅频与相频存在唯一对应关系。</p>`,
      memoryHook: "口诀：左半平面全零极、无纯滞后 = 最小相位！" },
    { id: "zk-k9", section: "small", qType: "cloze", num: "重点9",
      questionHtml: "【P177】频域法中<strong>串联校正装置（超前、滞后、滞后-超前）</strong>的传递函数及作用。",
      answer: "超前：(1+aTs)/(1+Ts) a>1；滞后：(1+bTs)/(1+Ts) b<1；超前增相角提快，滞后提稳态精度",
      answerHtml: `<ul class="ans-list">
        <li><strong>串联超前校正</strong>：<span class="math">G<sub>c</sub>(s) = {{(1 + aTs) / (1 + Ts)}}</span>（{{a &gt; 1}}）—— 提供正相角，增大相角裕度、提高截止频率与{{快速性}}；</li>
        <li><strong>串联滞后校正</strong>：<span class="math">G<sub>c</sub>(s) = {{(1 + bTs) / (1 + Ts)}}</span>（{{b &lt; 1}}）—— 利用高频衰减特性，在保持稳定前提下提高开环增益与{{稳态精度}}、抑制高频噪声；</li>
        <li><strong>滞后-超前校正</strong>：兼顾稳态精度与动态快速性。</li>
      </ul>`,
      memoryHook: "口诀：分子时间常数大(a>1)=超前(提快提稳)；分母时间常数大(b<1)=滞后(提准抗噪)！" },
    { id: "zk-k10", section: "small", qType: "cloze", num: "重点10",
      questionHtml: "【P10】自动控制系统的三种<strong>基本控制方式</strong>及其优缺点。",
      answer: "开环控制(无反馈、结构简单、抗扰差)、闭环/反馈控制(按偏差控制、精度高抗扰强、可能不稳定)、复合控制(前馈+反馈)",
      answerHtml: `<ol class="ans-list">
        <li><strong>{{开环控制}}</strong>：无反馈回路；结构简单、成本低、无稳定性问题，但精度低、{{无抗干扰能力}}；</li>
        <li><strong>{{闭环（反馈）控制}}</strong>：输出反馈到输入端<strong>{{按偏差控制}}</strong>；精度高、抗干扰能力强，但可能引起振荡或{{不稳定}}；</li>
        <li><strong>{{复合控制}}</strong>：{{开环前馈（按扰动/给定补偿）+ 闭环反馈}}相结合，兼具高精度与强抗扰。</li>
      </ol>`,
      memoryHook: "口诀：开环简单不抗扰，闭环按偏差控会振荡，复合=前馈+反馈最强！" },
    { id: "zk-k11", section: "small", qType: "cloze", num: "重点11",
      questionHtml: "【P163】频域法 <strong>Nyquist 稳定性判据</strong> 与 <strong>稳定裕度（γ、h）</strong> 判定条件。",
      answer: "Z = P - 2N = 0 稳定；稳定裕度要求 γ > 0 且 h > 1 (Kg > 0 dB)",
      answerHtml: `<ul class="ans-list">
        <li><strong>奈氏判据：</strong><span class="math">{{Z<sub>R</sub> = P<sub>R</sub> − 2N}}</span>（N = N<sup>+</sup> − N<sup>−</sup> 为 ω 从 0→+∞ 穿越负实轴 (−∞, −1) 的净次数；上穿为正 +1，下穿为负 −1），<strong>{{Z<sub>R</sub> = 0}}</strong> 且曲线不过 (−1, j0) 则闭环稳定；</li>
        <li><strong>稳定裕度（最小相位系统稳定充要条件）：</strong>相角裕度 <strong>{{γ &gt; 0}}</strong> 且幅值裕度 <strong>{{h &gt; 1（即 20lg h &gt; 0 dB）}}</strong>。</li>
      </ul>`,
      memoryHook: "口诀：Z=P-2N，上正下负算N，Z=0才稳；裕度要 γ>0 且 h>1(>0dB)！" },
    { id: "zk-k12", section: "small", qType: "cloze", num: "重点12", badge: "必考小题",
      questionHtml: "【P224】<strong>离散控制系统稳定</strong>的充要条件是什么？",
      answer: "离散系统闭环特征方程的全部根（闭环极点）均位于 z 平面上的单位圆内（|zi| < 1）",
      answerHtml: `<p>离散系统闭环特征方程 <span class="math">D(z) = 0</span> 的全部根（即全部闭环极点）均位于 <strong>{{z 平面以原点为圆心的单位圆内}}</strong>，即 <strong>{{|z<sub>i</sub>| &lt; 1}}</strong>（对比连续系统：s 左半平面 Re(s<sub>i</sub>) &lt; 0）。</p>`,
      memoryHook: "口诀：连续系统看「s 左半平面」，离散系统看「z 单位圆内 (|z|<1)」！" },
    { id: "zk-k13", section: "small", qType: "cloze", num: "重点13", badge: "必背公式",
      questionHtml: "【P254】<strong>理想继电器特性</strong>（输出幅值 ±M）的描述函数 N(A) 公式是什么？",
      answer: "N(A) = 4M / (πA)",
      answerHtml: `<p>理想继电器描述函数：<span class="math"><strong>{{N(A) = 4M / (πA)}}</strong></span>（纯实数，无虚部，相移 0°）；<br>其负倒描述函数为：<span class="math">−1/N(A) = {{−πA / (4M)}}</span>（位于负实轴，随振幅 A 从 0→∞ 由原点向左移向 −∞）。</p>`,
      memoryHook: "口诀：理想继电器「4M 除以 πA」！大题第23页 −πA/12 就是 M=3 的理想继电器！" },

    // 小题刷题自测 1-14
    { id: "zk-q1", section: "drill", qType: "single", num: "自测1",
      questionHtml: "离散控制系统稳定的充分必要条件是：闭环特征方程的全部根均位于（　）。",
      options: ["A. s 左半平面", "B. s 右半平面", "C. z 平面单位圆内", "D. z 平面单位圆外"],
      answer: "C", answerHtml: "<strong>C. z 平面单位圆内</strong>", memoryHook: "离散看 z 单位圆内 |z|<1！" },
    { id: "zk-q2", section: "drill", qType: "single", num: "自测2",
      questionHtml: "欠阻尼二阶系统的超调量 M<sub>p</sub> 只取决于（　）。",
      options: ["A. 自然频率 ωn", "B. 阻尼比 ζ", "C. 开环增益 K", "D. 时间常数 T"],
      answer: "B", answerHtml: "<strong>B. 阻尼比 ζ</strong>", memoryHook: "Mp = e^(-πζ/√(1-ζ²))，只与 ζ 有关！" },
    { id: "zk-q3", section: "drill", qType: "single", num: "自测3",
      questionHtml: "已知单位负反馈系统开环传函 G(s) = 10 / [s(s+2)(s+5)]，则其开环增益 K 与根轨迹增益 K* 分别为（　）。",
      options: ["A. K=10, K*=10", "B. K=1, K*=10", "C. K=10, K*=1", "D. K=2, K*=5"],
      answer: "B", answerHtml: "<strong>B. K=1, K*=10</strong>", memoryHook: "首1型直接读 K*=10；化尾1型提出2×5=10 ⇒ K=10/10=1！" },
    { id: "zk-q4", section: "drill", qType: "single", num: "自测4",
      questionHtml: "输出幅值为 ±M 的理想继电器非线性环节，其描述函数 N(A) 为（　）。",
      options: ["A. 2M/(πA)", "B. 4M/(πA)", "C. πA/(4M)", "D. 4M·A/π"],
      answer: "B", answerHtml: "<strong>B. 4M/(πA)</strong>", memoryHook: "背死：4M/(πA)！" },
    { id: "zk-q5", section: "drill", qType: "single", num: "自测5",
      questionHtml: "I 型单位负反馈系统在单位阶跃输入 1(t) 和单位斜坡输入 t 作用下的稳态误差分别为（　）。",
      options: ["A. 1/(1+K), ∞", "B. 0, 1/K", "C. 0, 0", "D. 1/K, ∞"],
      answer: "B", answerHtml: "<strong>B. 0, 1/K</strong>", memoryHook: "I型：阶跃0，斜坡1/K，抛物线∞！" },
    { id: "zk-q6", section: "drill", qType: "single", num: "自测6",
      questionHtml: "下列传递函数中，属于<strong>串联超前校正装置</strong>的是（　）。",
      options: ["A. (1+0.5s)/(1+5s)", "B. (1+5s)/(1+0.5s)", "C. 1/(1+5s)", "D. 5/s"],
      answer: "B", answerHtml: "<strong>B. (1+5s)/(1+0.5s)</strong>", memoryHook: "超前要求分子系数 > 分母系数（a>1 ⇒ 5 > 0.5）！" },
    { id: "zk-q7", section: "drill", qType: "single", num: "自测7",
      questionHtml: "若某系统的开环极点为 s=0, −2，开环零点为 s=+1，则该系统属于（　）。",
      options: ["A. 最小相位系统", "B. 非最小相位系统", "C. 0型系统", "D. 临界稳定系统"],
      answer: "B", answerHtml: "<strong>B. 非最小相位系统</strong>", memoryHook: "存在右半平面零点 s=+1 ⇒ 非最小相位系统！" },
    { id: "zk-q8", section: "drill", qType: "single", num: "自测8",
      questionHtml: "单位阶跃信号 1(t) 与单位斜坡信号 t 的拉普拉斯变换分别为（　）。",
      options: ["A. 1, 1/s", "B. 1/s, 1/s²", "C. 1/s², 1/s³", "D. 1/s, 2/s³"],
      answer: "B", answerHtml: "<strong>B. 1/s, 1/s²</strong>", memoryHook: "1(t)→1/s，t→1/s²。" },
    { id: "zk-q9", section: "drill", qType: "single", num: "自测9",
      questionHtml: "按偏差进行控制、具有较强抗干扰能力的控制方式是（　）。",
      options: ["A. 开环控制", "B. 闭环反馈控制", "C. 程序控制", "D. 定时控制"],
      answer: "B", answerHtml: "<strong>B. 闭环反馈控制</strong>", memoryHook: "闭环核心特征=按偏差控制！" },
    { id: "zk-q10", section: "drill", qType: "tf", num: "判断1",
      questionHtml: "线性定常系统的传递函数不仅取决于系统自身的结构和参数，还与输入信号的形式有关。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — 传递函数只取决于系统自身结构参数，与输入无关！", memoryHook: "与输入无关 → ×！" },
    { id: "zk-q11", section: "drill", qType: "tf", num: "判断2",
      questionHtml: "对于最小相位系统，闭环稳定的充分必要条件是相角裕度 γ > 0 且幅值裕度 h > 1（20lgh > 0 dB）。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>", memoryHook: "最小相位系统：γ>0 且 h>1 ⇔ 闭环稳定！" },
    { id: "zk-q12", section: "drill", qType: "tf", num: "判断3",
      questionHtml: "三阶特征方程 s³ + 2s² + 3s + 8 = 0 对应的闭环系统是稳定的。",
      answer: "×", answerHtml: "<strong>×（错误）</strong> — a₂a₁ = 2×3 = 6 < a₃a₀ = 1×8 = 8，不满足稳定条件！", memoryHook: "三阶秒判：内项积 2×3=6 < 外项积 1×8=8 ⇒ 不稳定！" },
    { id: "zk-q13", section: "drill", qType: "tf", num: "判断4",
      questionHtml: "增大欠阻尼二阶系统的阻尼比 ζ（保持 ωn 不变），会使超调量 Mp 减小。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>", memoryHook: "ζ越大阻尼越强，振荡越温和，Mp越小 → √！" },
    { id: "zk-q14", section: "drill", qType: "tf", num: "判断5",
      questionHtml: "当开环传函中含有一个积分环节 1/s 时，对数幅频特性低频段渐近线的斜率为 −20 dB/dec。",
      answer: "√", answerHtml: "<strong>√（正确）</strong>", memoryHook: "ν 个积分环节 ⇒ 低频斜率 −20ν dB/dec！" },

    // 8大必考大题
    { id: "zk-b1", section: "big", qType: "calc", num: "计算大题1", badge: "10分必考 · 结构图化简",
      questionHtml: "<strong>【例2-9】</strong>试化简下面两级 RC 网络对应的系统结构图（从图 a 化简至最终闭环传函 U<sub>o</sub>(s)/U<sub>i</sub>(s)）。",
      svgId: "zk_block_ex29",
      answer: "Uo(s)/Ui(s) = 1 / [T1T2s² + (T1 + T2 + R1C2)s + 1]，其中 T1=R1C1, T2=R2C2",
      answerHtml: `<div class="ans-box">
        <p><strong>化简四步法（记清搬移规则！）：</strong></p>
        <ol class="ans-list">
          <li><strong>(a)→(b) 比较点前移（越过 1/R<sub>1</sub>）</strong>：I<sub>2</sub>(s) 的负反馈支路前移越过 1/R<sub>1</sub> 时，反馈支路乘以 <strong>{{R<sub>1</sub>}}</strong>；</li>
          <li><strong>(b)→(c) 化简第一个内反馈环</strong>：前向 1/(R<sub>1</sub>C<sub>1</sub>s)、单位负反馈 ⇒ 等效为 <strong>{{1 / (1 + T<sub>1</sub>s)}}</strong>（令 T<sub>1</sub>=R<sub>1</sub>C<sub>1</sub>）；</li>
          <li><strong>(c)→(d) 引出点后移（越过 1/(C<sub>2</sub>s)）</strong>：原从 1/R<sub>2</sub> 后引出的支路后移到 U<sub>o</sub>(s) 处，反馈支路再串联 <strong>{{C<sub>2</sub>s}}</strong>，合并反馈为 {{R<sub>1</sub>C<sub>2</sub>s}}；</li>
          <li><strong>(d)→(e) 化简第二个内环 + 最外大环</strong>：第二个内环化为 {{1 / (1 + T<sub>2</sub>s)}}（T<sub>2</sub>=R<sub>2</sub>C<sub>2</sub>）；最终闭环传函：
          <div class="math-block">G(s) = U<sub>o</sub>(s)/U<sub>i</sub>(s) = <strong>{{1 / [ (1+T<sub>1</sub>s)(1+T<sub>2</sub>s) + R<sub>1</sub>C<sub>2</sub>s ]}}</strong> = <strong>{{1 / [ T<sub>1</sub>T<sub>2</sub>s² + (T<sub>1</sub>+T<sub>2</sub>+R<sub>1</sub>C<sub>2</sub>)s + 1 ]}}</strong></div></li>
        </ol>
      </div>`,
      memoryHook: "口诀：「比较点前移乘前向倒数(×R1)，引出点后移乘越过框倒数(×C2s)，两个内环成 1/(1+Ts)，最后套 G/(1+GH)！」",
      explainHtml: "检验神技——<strong>梅逊增益公式验算</strong>：前向通路 P1 = 1/(R1C1R2C2s²)，三个单独回路 L1=-1/(R1C1s)、L2=-1/(R2C2s)、L3=-1/(C1R2s)，不接触回路 L1L2 = 1/(R1C1R2C2s²)。特征式 Δ = 1−(L1+L2+L3)+L1L2，分子分母同乘 R1C1R2C2s² 瞬间得 1/[T1T2s²+(T1+T2+R1C2)s+1]！考试用化简做、用梅逊验，绝对满分！" },
    { id: "zk-b2", section: "big", qType: "calc", num: "计算大题2", badge: "10分必考 · 完整解已补齐",
      questionHtml: `已知单位负反馈系统开环传递函数为：<div class="math-block">G(s) = (s + k) / [ s(s² + 2s + 2) ]</div>
      （1）由<strong>劳斯判据</strong>判断系统稳定时 k 的取值范围；<br>
      （2）当 <strong>k = 1</strong> 时，计算输入信号 <span class="math">r(t) = 2 + (1/2)t &nbsp;(t &gt; 0)</span> 的<strong>稳态误差</strong>。`,
      answer: "(1) 0 < k < 6；(2) ess = 1",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）劳斯判稳求 k 范围：</strong></p>
        <p>闭环特征方程：<span class="math">D(s) = s(s² + 2s + 2) + (s + k) = <strong>{{s³ + 2s² + 3s + k = 0}}</strong></span></p>
        <table class="mini-table routh-tbl">
          <tr><td>s³</td><td>1</td><td>3</td></tr>
          <tr><td>s²</td><td>2</td><td>k</td></tr>
          <tr><td>s¹</td><td>{{(6 − k) / 2}}</td><td>0</td></tr>
          <tr><td>s⁰</td><td>{{k}}</td><td></td></tr>
        </table>
        <p>劳斯表第一列全大于 0：<span class="math">(6−k)/2 &gt; 0</span> 且 <span class="math">k &gt; 0</span> ⇒ <strong>{{0 &lt; k &lt; 6}}</strong>。</p>
        <p><strong>（2）当 k = 1 时求稳态误差：</strong></p>
        <p>因 k=1 ∈ (0, 6)，<strong>系统稳定</strong>，可用静态误差系数法。开环含 1 个积分环节，属 <strong>{{I 型系统}}</strong>：</p>
        <p>· 速度误差系数：<span class="math">K<sub>v</sub> = lim<sub>s→0</sub> s·G(s) = lim<sub>s→0</sub> (s+1)/(s²+2s+2) = <strong>{{1/2 = 0.5}}</strong></span></p>
        <p>· 对阶跃分量 2·1(t)：<span class="math">e<sub>ss1</sub> = {{0}}</span>；对斜坡分量 (1/2)t：<span class="math">e<sub>ss2</sub> = (1/2) / K<sub>v</sub> = 0.5 / 0.5 = {{1}}</span></p>
        <p>· 由叠加原理，总稳态误差：<span class="math">e<sub>ss</sub> = 0 + 1 = <strong>{{1}}</strong></span>。</p>
      </div>`,
      memoryHook: "口诀：先展特征方程(分母+分子=0) → 列劳斯表第一列全>0(0<k<6) → 先声明k=1稳定 → 算Kv=0.5 → 阶跃0+斜坡0.5/0.5=1！",
      explainHtml: "老师PPT第11页同时强调了一般三阶劳斯表：a₃s³+a₂s²+a₁s+a₀=0 稳定充要条件为各系数大于0且 a₂a₁ > a₃a₀。本题 a₃=1, a₂=2, a₁=3, a₀=k ⇒ 2×3 > 1×k ⇒ 0<k<6！求稳态误差前<strong>务必写一句「k=1满足稳定条件」</strong>，这是必给的采分点！",
      labId: "lab_zk_routh" },
    { id: "zk-b3", section: "big", qType: "calc", num: "计算大题3", badge: "10分必考 · 离散脉冲传函",
      questionHtml: "<strong>【离散控制系统】</strong>设闭环离散系统结构图如图所示（采样开关位于 G<sub>1</sub>(s) 与 G<sub>2</sub>(s) 之间），试求其闭环输出 <strong>C(z)</strong> 表达式。",
      svgId: "zk_discrete_block",
      answer: "C(z) = [RG1(z)·G2(z)] / [1 + HG2G1(z)]",
      answerHtml: `<div class="ans-box">
        <p><strong>老师5步标准模板（死记照抄！）：</strong></p>
        <p>① 设开关前连续信号为 X(s)，开关后离散信号为 X*(s)；</p>
        <p>② 写输出方程：<span class="math">C(s) = {{G<sub>2</sub>(s) X*(s)}}</span></p>
        <p>③ 写开关方程（不含 C(s)）：<span class="math">X(s) = [R(s) − H(s)G<sub>2</sub>(s)X*(s)] G<sub>1</sub>(s) = {{R(s)G<sub>1</sub>(s) − H(s)G<sub>2</sub>(s)G<sub>1</sub>(s)X*(s)}}</span></p>
        <p>④ 两边取 Z 变换：<span class="math">C(z) = {{G<sub>2</sub>(z) X(z)}}</span>；<span class="math">X(z) = {{RG<sub>1</sub>(z) − HG<sub>2</sub>G<sub>1</sub>(z) X(z)}}</span></p>
        <p>⑤ 消去中间变量 X(z) 得：</p>
        <div class="math-block">X(z) = RG<sub>1</sub>(z) / [1 + HG<sub>2</sub>G<sub>1</sub>(z)] &nbsp;⇒&nbsp; <strong>{{C(z) = RG<sub>1</sub>(z) G<sub>2</sub>(z) / [ 1 + HG<sub>2</sub>G<sub>1</sub>(z) ]}}</strong></div>
      </div>`,
      memoryHook: "口诀：相邻两块之间「没开关就合写在一起(HG2G1(z))，有开关就拆开乘(G2(z)X(z))」；输入R(s)没过开关只能写 RG1(z)，不能分开写 R(z)G1(z)！",
      explainHtml: "⚠️ 核心铁律：Z变换中，<code>Z[A(s)·B*(s)] = A(z)·B(z)</code>（有星号可拆），而 <code>Z[A(s)·B(s)] = AB(z) ≠ A(z)B(z)</code>（两连续信号相乘不可拆！）。若考试把采样开关移到比较点后面（R(s)和反馈汇合后立刻过开关），那么就能提出 E*(s)，写出闭环脉冲传函 C(z)/R(z) = G(z)/[1+GH(z)]！" },
    { id: "zk-b4", section: "big", qType: "analysis", num: "分析大题1", badge: "15分必考 · 根轨迹完整解",
      questionHtml: `已知系统开环传递函数为：<div class="math-block">G(s)H(s) = K<sub>g</sub> / [ s(s+2)(s+5) ]</div>试绘制系统的<strong>根轨迹</strong>，并求系统<strong>稳定时 K<sub>g</sub> 的取值范围</strong>。`,
      svgId: "zk_root_locus",
      answer: "极点0,-2,-5；实轴[-2,0]与(-∞,-5]；渐近线σa=-7/3, φa=±60°,180°；分离点d≈-0.88；虚轴交点±j√10(Kg=70)；稳定范围 0 < Kg < 70",
      answerHtml: `<div class="ans-box">
        <ol class="ans-list">
          <li><strong>开环零极点与分支数：</strong>极点 p<sub>1</sub>={{0}}、p<sub>2</sub>={{−2}}、p<sub>3</sub>={{−5}}（n=3，m=0），共 {{3}} 条根轨迹，全部趋向无穷远；</li>
          <li><strong>实轴上的根轨迹：</strong>右侧极点数为奇数的区段 ⇒ <strong>{{[−2, 0]}}</strong> 和 <strong>{{(−∞, −5]}}</strong>；</li>
          <li><strong>渐近线（3条）：</strong>
            <br>· 与实轴交点：<span class="math">σ<sub>a</sub> = (0 − 2 − 5) / 3 = <strong>{{−7/3 ≈ −2.33}}</strong></span>
            <br>· 渐近线倾角：<span class="math">φ<sub>a</sub> = (2k+1)π/3 = <strong>{{±60°、180°}}</strong></span>
          </li>
          <li><strong>实轴分离点：</strong>由 <span class="math">d/ds[s(s+2)(s+5)] = 3s² + 14s + 10 = 0</span> 解得 <span class="math">s<sub>1</sub> = <strong>{{−0.88}}</strong></span>（在[−2,0]内有效），s<sub>2</sub>=−3.79（舍去）；</li>
          <li><strong>与虚轴交点及稳定范围：</strong>特征方程 <span class="math">s³ + 7s² + 10s + K<sub>g</sub> = 0</span>，令 s = jω：
            <br>· 虚部：<span class="math">−ω³ + 10ω = 0 ⇒ ω = <strong>{{±√10 ≈ ±3.16}}</strong></span>（交点 <strong>{{±j√10}}</strong>）
            <br>· 实部：<span class="math">−7ω² + K<sub>g</sub> = 0 ⇒ 临界增益 K<sub>g</sub> = <strong>{{70}}</strong></span>
            <br>· 故闭环系统稳定时取值范围：<strong>{{0 &lt; K<sub>g</sub> &lt; 70}}</strong>！
          </li>
        </ol>
      </div>`,
      memoryHook: "口诀：根轨迹五步曲「找零极 → 画实轴(奇左) → 算渐近线(σa,φa) → 求分离点(求导=0) → 令s=jω求虚轴交点与临界K」！",
      explainHtml: `<div class="callout-warn">⚠️ <strong>PPT图示勘误提醒：</strong>原PPT第21页示意图上分离点文字写着 <code>d=-1.45</code>，但经严格验算 <code>3s²+14s+10=0</code> 精确根为 <code>d = (-14+√76)/6 ≈ -0.88</code>（考试务必写出求导方程 <code>3s²+14s+10=0 ⇒ d ≈ -0.88</code>，既严谨又满步骤分！虚轴交点 <code>±j√10</code> 和稳定范围 <code>0 < Kg < 70</code> 完全准确！）。</div>`,
      labId: "lab_zk_rlocus" },
    { id: "zk-b5", section: "big", qType: "analysis", num: "分析大题2", badge: "12分必考 · Bode图",
      questionHtml: `已知某系统的开环传递函数为：<div class="math-block">G<sub>k</sub>(s) = 0.001(1 + 100s)² / [ s² (1 + 10s)(1 + 0.125s)(1 + 0.05s) ]</div>试绘出系统的<strong>开环对数幅频特性渐近线（Bode图）</strong>。`,
      answer: "20lgK=-60dB；交接频率排序 0.01(×2微) → 0.1(惯) → 8(惯) → 20(惯)；斜率 -40 → 0 → -20 → -40 → -60 dB/dec",
      answerHtml: `<div class="ans-box">
        <p><strong>① 拆解典型环节（已为尾1型，共8个环节）：</strong>比例 K=10<sup>−3</sup>，<strong>2个积分环节</strong>(1/s²)，<strong>2个一阶微分环节</strong>(1+100s)²，<strong>3个惯性环节</strong>。</p>
        <p><strong>② 计算基准点与交接频率（由小到大排序！）：</strong></p>
        <ul class="ans-list">
          <li>基准点（ω=1 延长线高度）：<span class="math">20 lg K = 20 lg 10<sup>−3</sup> = <strong>{{−60 dB}}</strong></span>；</li>
          <li><span class="math">ω<sub>4</sub> = 1/100 = <strong>{{0.01}}</strong></span>（2个一阶微分，斜率 <strong>{{+40 dB/dec}}</strong>）；</li>
          <li><span class="math">ω<sub>1</sub> = 1/10 = <strong>{{0.1}}</strong></span>（1个惯性，斜率 <strong>{{−20 dB/dec}}</strong>）；</li>
          <li><span class="math">ω<sub>2</sub> = 1/0.125 = <strong>{{8}}</strong></span>（1个惯性，斜率 <strong>{{−20 dB/dec}}</strong>）；</li>
          <li><span class="math">ω<sub>3</sub> = 1/0.05 = <strong>{{20}}</strong></span>（1个惯性，斜率 <strong>{{−20 dB/dec}}</strong>）。</li>
        </ul>
        <p><strong>③ 各频段斜率变化：</strong>
          <br>· ω &lt; 0.01：<strong>{{−40 dB/dec}}</strong>（过点 (1, −60dB) 延长线，在 ω=0.01 处为 +20dB）；
          <br>· 0.01 ~ 0.1：−40 + 40 = <strong>{{0 dB/dec}}</strong>（水平线 +20dB）；
          <br>· 0.1 ~ 8：0 − 20 = <strong>{{−20 dB/dec}}</strong>（过 (1, 0dB)！）；
          <br>· 8 ~ 20：−20 − 20 = <strong>{{−40 dB/dec}}</strong>；
          <br>· ω &gt; 20：−40 − 20 = <strong>{{−60 dB/dec}}</strong>。
        </p>
      </div>`,
      answerImages: [{ src: "assets/images/zk_bode1.png", caption: "原PPT第19页：开环对数幅频渐近线标准图" }],
      memoryHook: "口诀：「先化尾1找K → 算20lgK定(1,20lgK) → 交接频率1/T从小到大排 → 初始斜率-20ν → 遇分子加20、遇分母减20」！",
      explainHtml: "检验妙招：ω=0.01 与 ω=1 相差 2 个十倍频，低频斜率 -40dB/dec，所以从 ω=1 处 -60dB 往左退 2 个十倍频高度上升 2×40=80dB，即 -60+80 = +20dB！画图时标出每个转折频率和每段斜率就能拿满12分！",
      labId: "lab_zk_bode" },
    { id: "zk-b6", section: "big", qType: "analysis", num: "分析大题3", badge: "10分必考 · 奈氏判稳3例",
      questionHtml: "<strong>【奈奎斯特稳定性判据 3 道原题合集】</strong>单位负反馈系统的开环传递函数 Nyquist 曲线（ω: 0→+∞）如下图所示，分别判断三个闭环系统的稳定性。",
      images: [
        { src: "assets/images/zk_nyq1.png", caption: "例1：PR=0，向下穿越(-∞,-1) 1次" },
        { src: "assets/images/zk_nyq2.png", caption: "例2：PR=0，不包围(-1,j0)" },
        { src: "assets/images/zk_nyq3.png", caption: "例3：P=1, ν=1（需补画大圆弧或看穿越）" }
      ],
      answer: "例1：N=-1, PR=0, ZR=2 不稳定；例2：N=0, PR=0, ZR=0 稳定；例3：N+=1, N-=1, N=0, PR=1, ZR=1 不稳定",
      answerHtml: `<div class="ans-box">
        <p><strong>万能公式：</strong><span class="math">Z<sub>R</sub> = P<sub>R</sub> − 2N</span>，其中 <span class="math">N = N<sup>+</sup> − N<sup>−</sup></span>（负实轴 (−∞, −1) 上，<strong>由下向上穿=正穿越 +1</strong>，<strong>由上向下穿=负穿越 −1</strong>；半穿越算 0.5）。</p>
        <ol class="ans-list">
          <li><strong>例1：</strong>曲线在 (−∞, −1) 处<strong>向下</strong>负穿越 1 次 ⇒ {{N = −1}}，已知 P<sub>R</sub> = 0 ⇒ <span class="math">Z<sub>R</sub> = 0 − 2(−1) = <strong>{{2}}</strong></span> ⇒ <strong>{{闭环系统不稳定}}</strong>（右半平面有 2 个极点）。</li>
          <li><strong>例2：</strong>曲线与 (−∞, −1) 无交点 ⇒ {{N = 0}}，P<sub>R</sub> = 0 ⇒ <span class="math">Z<sub>R</sub> = 0 − 0 = <strong>{{0}}</strong></span>，且不过 (−1, j0) ⇒ <strong>{{闭环系统稳定}}</strong>。</li>
          <li><strong>例3：</strong>曲线在 (−∞, −1) 处向上正穿越 1 次（{{N<sup>+</sup> = 1}}）且向下负穿越 1 次（{{N<sup>−</sup> = 1}}），故净穿越 {{N = 1 − 1 = 0}}；已知 P<sub>R</sub> = 1 ⇒ <span class="math">Z<sub>R</sub> = 1 − 2×0 = <strong>{{1}}</strong></span> ⇒ 闭环右半平面存在 1 个极点，<strong>{{该系统不稳定}}</strong>！</li>
        </ol>
      </div>`,
      memoryHook: "口诀：「看 (−1, j0) 左侧负实轴：上穿 +1、下穿 −1，代入 ZR = PR − 2N，等于 0 才稳定！」",
      explainHtml: "注意看例3：有 ν=1 个积分环节时，ω=0⁺ 处趋于 -j∞，按逆时针补画 90° 大圆弧从 -j∞ 转到 +∞（正实轴），并不经过负实轴 (−∞, -1)，所以不贡献额外穿越，只需数实线曲线与 (-∞,-1) 的穿越次数：一上一下正好抵消 N=0！" },
    { id: "zk-b7", section: "big", qType: "analysis", num: "分析大题4A", badge: "8分必考 · 描述函数(判自振)",
      questionHtml: "某非线性环节的奈奎斯特曲线 G(jω) 和负倒描述函数 <span class='math'>−1/N(A) = −πA/12</span> 如图所示。试判断交点 <strong>M</strong> 是否为<strong>稳定自振荡点</strong>。",
      images: [{ src: "assets/images/zk_nl1.png", caption: "原PPT第23页：G(jω) 与 -1/N(A) 交点 M" }],
      answer: "M 点是稳定的自振荡点",
      answerHtml: `<div class="ans-box">
        <p><strong>（1）计算并判断 −1/N(A) 随 A 增大的移动趋势：</strong></p>
        <p>· 当 A = 0 时：<span class="math">−1/N(0) = −π·0/12 = {{0}}</span>；当 A → ∞ 时：<span class="math">−1/N(∞) = {{−∞}}</span>；故随 A 增大，−1/N(A) 沿负实轴<strong>{{向左}}</strong>移动。</p>
        <p><strong>（2）扰动稳定性分析（背诵满分话术！）：</strong></p>
        <ul class="ans-list">
          <li>当扰动使工作点在 M 点<strong>{{右侧}}</strong>（A 减小）时，该点被 G(jω) 包围 ⇒ <strong>{{振荡发散}}</strong>，导致 {{A 增大}}，−1/N(A) <strong>{{左移}}</strong>回到 M 点；</li>
          <li>当扰动使工作点在 M 点<strong>{{左侧}}</strong>（A 增大）时，该点不被 G(jω) 包围 ⇒ <strong>{{渐近稳定}}</strong>，导致 {{A 减小}}，−1/N(A) <strong>{{右移}}</strong>回到 M 点；</li>
        </ul>
        <p><strong>结论：</strong>扰动后总能回到 M 点，所以 <strong>{{M 点是稳定的自振荡点}}</strong>。</p>
      </div>`,
      memoryHook: "口诀：「A增大方向从包围(不稳定)穿到不包围(稳定) = 稳定自振点！」（从里往外穿=稳，从外往里穿=不稳！）" },
    { id: "zk-b8", section: "big", qType: "analysis", num: "分析大题4B", badge: "8分压轴 · 完整解已补齐",
      questionHtml: `已知非线性系统结构图与线性部分幅相曲线如图所示。非线性环节描述函数为 <span class="math">N(A) = (A+2)/(A+1) &nbsp;(A &gt; 0)</span>，线性部分传函为 <span class="math">G<sub>0</sub>(s) = 2K / [s(s+1)²] &nbsp;(K &gt; 0)</span>。试用描述函数法分析：<br>
      （1）当<strong>小振幅等效线性系统严格稳定</strong>时，开环增益 K 的取值范围；<br>
      （2）确定系统<strong>存在稳定自振</strong>时，开环增益 K 的取值范围。`,
      images: [{ src: "assets/images/zk_nl2.png", caption: "原PPT第24页：非线性系统结构图与 G0(jω) 幅相曲线（与负实轴交于 -K）" }],
      answer: "(1) 0 < K < 0.5；(2) 0.5 < K < 1",
      answerHtml: `<div class="ans-box">
        <p><strong>前置关键两步计算：</strong></p>
        <p>· <strong>负倒描述函数轨迹：</strong><span class="math">−1/N(A) = −(A+1)/(A+2) = −1 + 1/(A+2)</span>。<br>
        当 A→0<sup>+</sup> 时，起点在 <strong>{{−0.5}}</strong>；当 A→+∞ 时，终点趋于 <strong>{{−1}}</strong>。即随 A 增大，−1/N(A) 从 {{−0.5 向左移向 −1}}（落在线段 (−1, −0.5) 上）。</p>
        <p>· <strong>验证 G<sub>0</sub>(jω) 与负实轴交点：</strong><span class="math">G<sub>0</sub>(jω) = 2K / [jω(1−ω² + 2jω)]</span>，令实部对应相角 −180° 得 1−ω²=0 ⇒ ω=1，交点为 <span class="math">G<sub>0</sub>(j1) = <strong>{{−K}}</strong></span>（与图一致）。</p>
        <p><strong>（1）小振幅等效线性系统严格稳定：</strong></p>
        <p>小振幅即 A→0<sup>+</sup>，临界点为 −1/N(0<sup>+</sup>) = −0.5。要使系统严格稳定，G<sub>0</sub>(jω) 不应包围 −0.5 点，即交点 −K 位于 −0.5 的右侧：<span class="math">−K &gt; −0.5</span>，结合 K &gt; 0 得 <strong>{{0 &lt; K &lt; 0.5}}</strong>。</p>
        <p><strong>（2）系统存在稳定自振：</strong></p>
        <p>要使 G<sub>0</sub>(jω) 与 −1/N(A) 曲线相交，交点 −K 必须落在区间 (−1, −0.5) 内，即 <span class="math">−1 &lt; −K &lt; −0.5 ⇒ <strong>{{0.5 &lt; K &lt; 1}}</strong></span>。<br>
        <strong>验证交点稳定性：</strong>沿 A 增大方向（−0.5 → −1 向左），−1/N(A) 从 G<sub>0</sub>(jω) 的<strong>包围区（右侧不稳定区）</strong>穿出进入<strong>不包围区（左侧稳定区）</strong>，因此该交点为<strong>稳定自振点</strong>！<br>
        故存在稳定自振时 K 的取值范围为：<strong>{{0.5 &lt; K &lt; 1}}</strong>。</p>
      </div>`,
      memoryHook: "口诀：先算 −1/N(A) 起点(−0.5)与终点(−1) → 小振幅稳看起点右侧(0<K<0.5) → 稳定自振看线段内(0.5<K<1)，且方向由包围穿出不包围！",
      explainHtml: "补充延伸（若考试追问自振振幅和频率）：令 −(A+1)/(A+2) = −K ⇒ A = (2K−1)/(1−K)，自振频率 ω = 1 rad/s！例如取 K=0.75，则 A = 0.5/0.25 = 2，ω=1 rad/s。" }
  ]
};
