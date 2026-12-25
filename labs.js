// =========================================================================
// labs.js — Crisp Vector SVG Diagrams + Interactive Data-Variation Labs
// =========================================================================

// --- Helper: Render Manchester SVG for any binary string ---
function renderManchesterSVG(bits) {
  bits = (bits || "1001000100").replace(/[^01]/g, "").slice(0, 16) || "1001000100";
  const n = bits.length;
  const bitW = 54;
  const padL = 44;
  const padR = 24;
  const W = padL + n * bitW + padR;
  const H = 175;
  const yHi = 58, yMid = 96, yLo = 134;

  let grid = "";
  let labels = "";
  let pts = [];

  for (let i = 0; i < n; i++) {
    const x0 = padL + i * bitW;
    const xm = x0 + bitW / 2;
    const x1 = x0 + bitW;
    const b = bits[i];

    // Bit boundary vertical dashed line
    grid += `<line x1="${x0}" y1="36" x2="${x0}" y2="152" stroke="var(--svg-grid)" stroke-width="1" stroke-dasharray="4 3"/>`;
    // Mid-bit dashed line
    grid += `<line x1="${xm}" y1="42" x2="${xm}" y2="148" stroke="var(--svg-mid)" stroke-width="1" stroke-dasharray="2 3"/>`;
    // Bit label
    labels += `<text x="${xm}" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="${b === '1' ? '#2563EB' : '#DC2626'}">${b}</text>`;
    labels += `<text x="${xm}" y="166" text-anchor="middle" font-size="11" fill="var(--text-muted)">${b === '1' ? '低→高' : '高→低'}</text>`;

    const firstY = b === '1' ? yLo : yHi;
    const secondY = b === '1' ? yHi : yLo;
    if (i === 0) {
      pts.push(`${x0},${firstY}`);
    } else {
      const prevY = pts[pts.length - 1].split(',')[1];
      if (+prevY !== firstY) pts.push(`${x0},${firstY}`);
    }
    pts.push(`${xm},${firstY}`, `${xm},${secondY}`, `${x1},${secondY}`);
  }
  grid += `<line x1="${padL + n * bitW}" y1="36" x2="${padL + n * bitW}" y2="152" stroke="var(--svg-grid)" stroke-width="1" stroke-dasharray="4 3"/>`;

  return `<svg class="diagram-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    ${grid}
    <line x1="20" y1="${yMid}" x2="${W - 8}" y2="${yMid}" stroke="var(--svg-axis)" stroke-width="1.3"/>
    <text x="12" y="${yHi + 4}" font-size="11" fill="var(--text-muted)">+V</text>
    <text x="12" y="${yMid + 4}" font-size="11" fill="var(--text-muted)">0</text>
    <text x="12" y="${yLo + 4}" font-size="11" fill="var(--text-muted)">-V</text>
    ${labels}
    <polyline points="${pts.join(' ')}" fill="none" stroke="#E05A47" stroke-width="2.8" stroke-linejoin="miter"/>
  </svg>`;
}

// --- Helper: Render 3-Phase Half-Wave Rectifier SVG for given alpha (deg) ---
function renderThreePhaseWaveSVG(alphaDeg) {
  const W = 540, H = 138;
  const padL = 36, padR = 20, y0 = 96, amp = 58;
  const xSpan = W - padL - padR; // covers 0 to 420 deg
  const degToX = d => padL + (d / 420) * xSpan;
  const phases = [
    { name: 'u_a', shift: 0, color: '#94A3B8' },
    { name: 'u_b', shift: 120, color: '#94A3B8' },
    { name: 'u_c', shift: 240, color: '#94A3B8' }
  ];

  let bgCurves = '';
  phases.forEach(ph => {
    let pts = [];
    for (let d = 0; d <= 420; d += 3) {
      const y = y0 - amp * Math.sin((d - ph.shift) * Math.PI / 180);
      pts.push(`${degToX(d).toFixed(1)},${y.toFixed(1)}`);
    }
    bgCurves += `<polyline points="${pts.join(' ')}" fill="none" stroke="${ph.color}" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>`;
  });

  // Compute resistive load ud(d): natural commutation at 30, 150, 270, 390
  // Phase a fires at 30+alpha (conducts until min(150+alpha, 180))
  // Phase b fires at 150+alpha (conducts until min(270+alpha, 300))
  // Phase c fires at 270+alpha (conducts until min(390+alpha, 420))
  // Also previous phase c from -90+alpha to min(30+alpha, 60)
  function evalUd(d) {
    const a = alphaDeg;
    // active intervals [start, end, phaseShift]
    const segs = [
      [-90 + a, Math.min(30 + a, 60), -120],
      [30 + a, Math.min(150 + a, 180), 0],
      [150 + a, Math.min(270 + a, 300), 120],
      [270 + a, Math.min(390 + a, 420), 240],
      [390 + a, 420, 360]
    ];
    for (const [s, e, sh] of segs) {
      if (d >= s && d <= e) {
        const v = Math.sin((d - sh) * Math.PI / 180);
        return v > 0 ? v : 0;
      }
    }
    return 0;
  }

  let udPts = [];
  for (let d = 0; d <= 420; d += 1.5) {
    const v = evalUd(d);
    udPts.push(`${degToX(d).toFixed(1)},${(y0 - amp * v).toFixed(1)}`);
  }

  // Trigger markers
  let ticks = '';
  [30, 150, 270, 390].forEach(nat => {
    const xNat = degToX(nat);
    ticks += `<line x1="${xNat.toFixed(1)}" y1="26" x2="${xNat.toFixed(1)}" y2="${y0 + 18}" stroke="var(--svg-mid)" stroke-width="1" stroke-dasharray="2 2"/>`;
    ticks += `<text x="${xNat.toFixed(1)}" y="${y0 + 30}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${nat}°</text>`;
  });
  const status = alphaDeg < 30 ? '电流连续' : (alphaDeg === 30 ? '临界连续(刚好触零)' : `断续(每周期有${Math.min(alphaDeg - 30, 120)}°零电平)`);
  const udRatio = alphaDeg <= 30 ? (1.17 * Math.cos(alphaDeg * Math.PI / 180)) : (0.675 * (1 + Math.cos((alphaDeg + 30) * Math.PI / 180)));

  return `<svg class="diagram-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <text x="${padL}" y="16" font-size="12" font-weight="700" fill="var(--text-main)">α = ${alphaDeg}°（${status} · Ud ≈ ${udRatio.toFixed(2)} U₂）</text>
    ${ticks}
    <line x1="${padL - 8}" y1="${y0}" x2="${W - 8}" y2="${y0}" stroke="var(--svg-axis)" stroke-width="1.2"/>
    <line x1="${padL}" y1="24" x2="${padL}" y2="${H - 12}" stroke="var(--svg-axis)" stroke-width="1.2"/>
    <text x="12" y="34" font-size="11" fill="var(--text-muted)">u_d</text>
    <text x="${W - 18}" y="${y0 - 4}" font-size="10" fill="var(--text-muted)">ωt</text>
    ${bgCurves}
    <polyline points="${udPts.join(' ')}" fill="none" stroke="#D97706" stroke-width="2.8" stroke-linejoin="round"/>
  </svg>`;
}

window.SVG_DIAGRAMS = {
  gk_manchester_orig: () => `
    <div class="svg-card">
      <div class="svg-title">原题标准答案波形：1001000100（高→低=0，低→高=1）</div>
      ${renderManchesterSVG("1001000100")}
    </div>`,

  pe_3phase_waves: () => `
    <div class="svg-stack">
      <div class="svg-card">${renderThreePhaseWaveSVG(0)}</div>
      <div class="svg-card">${renderThreePhaseWaveSVG(30)}</div>
      <div class="svg-card">${renderThreePhaseWaveSVG(60)}</div>
    </div>`,

  zk_block_ex29: () => `
    <div class="svg-card">
      <div class="svg-title">例 2-9 原结构图 (a) 及关键化简结果 (e)</div>
      <svg class="diagram-svg" viewBox="0 0 640 245" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arrB" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0284C7"/></marker></defs>
        <text x="10" y="20" font-size="12" font-weight="700" fill="#E05A47">(a) 原结构图：</text>
        <!-- Row 1: Original -->
        <line x1="20" y1="68" x2="54" y2="68" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <text x="20" y="59" font-size="11" fill="var(--text-main)">Ui(s)</text>
        <circle cx="64" cy="68" r="8" fill="none" stroke="#E05A47" stroke-width="1.8"/>
        <line x1="72" y1="68" x2="100" y2="68" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <rect x="102" y="50" width="46" height="36" rx="4" fill="var(--card-bg)" stroke="#E05A47" stroke-width="1.6"/>
        <text x="125" y="72" text-anchor="middle" font-size="11" fill="var(--text-main)">1/R₁</text>
        <line x1="148" y1="68" x2="184" y2="68" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <circle cx="194" cy="68" r="8" fill="none" stroke="#E05A47" stroke-width="1.8"/>
        <line x1="202" y1="68" x2="230" y2="68" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <rect x="232" y="50" width="52" height="36" rx="4" fill="var(--card-bg)" stroke="#E05A47" stroke-width="1.6"/>
        <text x="258" y="72" text-anchor="middle" font-size="11" fill="var(--text-main)">1/C₁s</text>
        <line x1="284" y1="68" x2="328" y2="68" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <circle cx="338" cy="68" r="8" fill="none" stroke="#E05A47" stroke-width="1.8"/>
        <line x1="346" y1="68" x2="376" y2="68" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <rect x="378" y="50" width="46" height="36" rx="4" fill="var(--card-bg)" stroke="#E05A47" stroke-width="1.6"/>
        <text x="401" y="72" text-anchor="middle" font-size="11" fill="var(--text-main)">1/R₂</text>
        <line x1="424" y1="68" x2="468" y2="68" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <rect x="470" y="50" width="52" height="36" rx="4" fill="var(--card-bg)" stroke="#E05A47" stroke-width="1.6"/>
        <text x="496" y="72" text-anchor="middle" font-size="11" fill="var(--text-main)">1/C₂s</text>
        <line x1="522" y1="68" x2="590" y2="68" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <text x="560" y="59" font-size="11" fill="var(--text-main)">Uo(s)</text>
        <!-- Feedback 1: U(s) back to sum1 -->
        <polyline points="306,68 306,108 64,108 64,78" fill="none" stroke="#0284C7" stroke-width="1.4" marker-end="url(#arrB)"/>
        <text x="72" y="90" font-size="11" fill="#E05A47">(-)</text>
        <!-- Feedback 2: I2(s) back to sum2 -->
        <polyline points="446,68 446,32 194,32 194,58" fill="none" stroke="#0284C7" stroke-width="1.4" marker-end="url(#arrB)"/>
        <text x="202" y="52" font-size="11" fill="#E05A47">(-)</text>
        <!-- Feedback 3: Uo(s) back to sum3 -->
        <polyline points="552,68 552,108 338,108 338,78" fill="none" stroke="#0284C7" stroke-width="1.4" marker-end="url(#arrB)"/>
        <text x="346" y="90" font-size="11" fill="#E05A47">(-)</text>

        <!-- Divider -->
        <line x1="16" y1="126" x2="624" y2="126" stroke="var(--svg-grid)" stroke-dasharray="4 4"/>
        <text x="10" y="146" font-size="12" font-weight="700" fill="#059669">(e) 化简为单反馈环（T₁=R₁C₁, T₂=R₂C₂）：</text>
        <line x1="60" y1="205" x2="112" y2="205" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <text x="64" y="196" font-size="11" fill="var(--text-main)">Ui(s)</text>
        <circle cx="122" cy="205" r="8" fill="none" stroke="#E05A47" stroke-width="1.8"/>
        <line x1="130" y1="205" x2="176" y2="205" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <rect x="178" y="187" width="90" height="36" rx="4" fill="var(--card-bg)" stroke="#E05A47" stroke-width="1.6"/>
        <text x="223" y="209" text-anchor="middle" font-size="11" fill="var(--text-main)">1 / (1 + T₁s)</text>
        <line x1="268" y1="205" x2="314" y2="205" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <rect x="316" y="187" width="90" height="36" rx="4" fill="var(--card-bg)" stroke="#E05A47" stroke-width="1.6"/>
        <text x="361" y="209" text-anchor="middle" font-size="11" fill="var(--text-main)">1 / (1 + T₂s)</text>
        <line x1="406" y1="205" x2="500" y2="205" stroke="#0284C7" stroke-width="1.6" marker-end="url(#arrB)"/>
        <text x="466" y="196" font-size="11" fill="var(--text-main)">Uo(s)</text>
        <!-- Top feedback R1C2s -->
        <polyline points="448,205 448,156 328,156" fill="none" stroke="#0284C7" stroke-width="1.4" marker-end="url(#arrB)"/>
        <rect x="252" y="140" width="74" height="30" rx="4" fill="var(--card-bg)" stroke="#059669" stroke-width="1.6"/>
        <text x="289" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">R₁C₂s</text>
        <polyline points="252,156 122,156 122,195" fill="none" stroke="#0284C7" stroke-width="1.4" marker-end="url(#arrB)"/>
        <text x="130" y="188" font-size="11" fill="#E05A47">(-)</text>
      </svg>
    </div>`,

  zk_discrete_block: () => `
    <div class="svg-card">
      <div class="svg-title">闭环离散系统结构图（采样开关位于 G₁ 与 G₂ 之间）</div>
      <svg class="diagram-svg" viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arrD" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="var(--text-main)"/></marker></defs>
        <line x1="25" y1="55" x2="80" y2="55" stroke="var(--text-main)" stroke-width="1.6" marker-end="url(#arrD)"/>
        <text x="34" y="45" font-size="13" font-style="italic" fill="var(--text-main)">R(s)</text>
        <circle cx="90" cy="55" r="9" fill="none" stroke="var(--text-main)" stroke-width="1.6"/>
        <line x1="99" y1="55" x2="145" y2="55" stroke="var(--text-main)" stroke-width="1.6" marker-end="url(#arrD)"/>
        <rect x="147" y="36" width="66" height="38" rx="4" fill="var(--card-bg)" stroke="#0284C7" stroke-width="1.8"/>
        <text x="180" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-main)">G₁(s)</text>
        <!-- Switch -->
        <line x1="213" y1="55" x2="255" y2="55" stroke="var(--text-main)" stroke-width="1.6"/>
        <text x="234" y="75" text-anchor="middle" font-size="12" fill="#E05A47">X(s)</text>
        <line x1="255" y1="55" x2="288" y2="35" stroke="#E05A47" stroke-width="2.2"/>
        <circle cx="255" cy="55" r="2.5" fill="#E05A47"/>
        <line x1="292" y1="55" x2="338" y2="55" stroke="var(--text-main)" stroke-width="1.6" marker-end="url(#arrD)"/>
        <text x="312" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#E05A47">X*(s)</text>
        <rect x="340" y="36" width="66" height="38" rx="4" fill="var(--card-bg)" stroke="#0284C7" stroke-width="1.8"/>
        <text x="373" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-main)">G₂(s)</text>
        <line x1="406" y1="55" x2="520" y2="55" stroke="var(--text-main)" stroke-width="1.6" marker-end="url(#arrD)"/>
        <text x="488" y="45" font-size="13" font-style="italic" fill="var(--text-main)">C(s)</text>
        <!-- Feedback H(s) -->
        <polyline points="455,55 455,120 315,120" fill="none" stroke="var(--text-main)" stroke-width="1.5" marker-end="url(#arrD)"/>
        <rect x="245" y="102" width="68" height="36" rx="4" fill="var(--card-bg)" stroke="#059669" stroke-width="1.8"/>
        <text x="279" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-main)">H(s)</text>
        <polyline points="245,120 90,120 90,66" fill="none" stroke="var(--text-main)" stroke-width="1.5" marker-end="url(#arrD)"/>
        <text x="98" y="80" font-size="14" font-weight="700" fill="#E05A47">−</text>
      </svg>
    </div>`,

  zk_root_locus: () => `
    <div class="svg-card">
      <div class="svg-title">G(s)H(s) = Kg / [s(s+2)(s+5)] 根轨迹与关键特征点</div>
      <svg class="diagram-svg" viewBox="0 0 460 270" xmlns="http://www.w3.org/2000/svg">
        <!-- Axes: origin at (355, 135), scale 48px/unit -->
        <line x1="25" y1="135" x2="435" y2="135" stroke="var(--svg-axis)" stroke-width="1.3"/>
        <line x1="355" y1="15" x2="355" y2="255" stroke="var(--svg-axis)" stroke-width="1.3"/>
        <text x="428" y="150" font-size="12" fill="var(--text-muted)">σ</text>
        <text x="364" y="25" font-size="12" fill="var(--text-muted)">jω</text>
        <!-- Asymptotes from sigma_a = -2.333 => x = 355 - 2.333*48 = 243 -->
        <line x1="243" y1="135" x2="350" y2="12" stroke="#2563EB" stroke-width="1.3" stroke-dasharray="5 4"/>
        <line x1="243" y1="135" x2="350" y2="258" stroke="#2563EB" stroke-width="1.3" stroke-dasharray="5 4"/>
        <text x="200" y="155" font-size="11" fill="#2563EB">σa=-2.33</text>
        <text x="266" y="72" font-size="11" fill="#2563EB">±60°</text>
        <!-- Real axis root locus: [-2, 0] (x=259 to 355) & (-inf, -5] (x=25 to 115) -->
        <line x1="25" y1="135" x2="115" y2="135" stroke="#E05A47" stroke-width="3.2"/>
        <line x1="259" y1="135" x2="355" y2="135" stroke="#E05A47" stroke-width="3.2"/>
        <!-- Complex branches from d=-0.88 (x=312.7) crossing j*sqrt(10)=3.16 (y=135 +/- 3.16*32) -->
        <path d="M 313 135 Q 318 88, 355 46 T 395 14" fill="none" stroke="#E05A47" stroke-width="2.6"/>
        <path d="M 313 135 Q 318 182, 355 224 T 395 256" fill="none" stroke="#E05A47" stroke-width="2.6"/>
        <!-- Poles X at 0 (355), -2 (259), -5 (115) -->
        <g stroke="var(--text-main)" stroke-width="2.2">
          <line x1="349" y1="129" x2="361" y2="141"/><line x1="361" y1="129" x2="349" y2="141"/>
          <line x1="253" y1="129" x2="265" y2="141"/><line x1="265" y1="129" x2="253" y2="141"/>
          <line x1="109" y1="129" x2="121" y2="141"/><line x1="121" y1="129" x2="109" y2="141"/>
        </g>
        <text x="364" y="152" font-size="12" font-weight="700" fill="var(--text-main)">0</text>
        <text x="252" y="154" font-size="12" font-weight="700" fill="var(--text-main)">-2</text>
        <text x="108" y="154" font-size="12" font-weight="700" fill="var(--text-main)">-5</text>
        <!-- Breakaway & jw dots -->
        <circle cx="313" cy="135" r="4" fill="#D97706"/>
        <text x="294" y="122" font-size="11" font-weight="700" fill="#D97706">d=-0.88</text>
        <circle cx="355" cy="46" r="4" fill="#059669"/>
        <text x="364" y="50" font-size="11" font-weight="700" fill="#059669">+j√10 (Kg=70)</text>
        <circle cx="355" cy="224" r="4" fill="#059669"/>
        <text x="364" y="228" font-size="11" font-weight="700" fill="#059669">-j√10</text>
      </svg>
    </div>`,

  cg_full_bridge: () => `
    <div class="svg-card">
      <div class="svg-title">全桥差动应变测量电桥（R₁、R₃ 受拉 +ΔR；R₂、R₄ 受压 −ΔR）</div>
      <svg class="diagram-svg" viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
        <!-- Diamond vertices: Top(210,28), Right(310,105), Bottom(210,182), Left(110,105) -->
        <line x1="210" y1="28" x2="110" y2="105" stroke="var(--text-main)" stroke-width="1.8"/>
        <line x1="210" y1="28" x2="310" y2="105" stroke="var(--text-main)" stroke-width="1.8"/>
        <line x1="110" y1="105" x2="210" y2="182" stroke="var(--text-main)" stroke-width="1.8"/>
        <line x1="310" y1="105" x2="210" y2="182" stroke="var(--text-main)" stroke-width="1.8"/>
        <!-- Resistors -->
        <rect x="136" y="53" width="48" height="22" rx="3" fill="var(--card-bg)" stroke="#E05A47" stroke-width="1.8" transform="rotate(-37.6 160 64)"/>
        <rect x="236" y="53" width="48" height="22" rx="3" fill="var(--card-bg)" stroke="#2563EB" stroke-width="1.8" transform="rotate(37.6 260 64)"/>
        <rect x="136" y="133" width="48" height="22" rx="3" fill="var(--card-bg)" stroke="#2563EB" stroke-width="1.8" transform="rotate(37.6 160 144)"/>
        <rect x="236" y="133" width="48" height="22" rx="3" fill="var(--card-bg)" stroke="#E05A47" stroke-width="1.8" transform="rotate(-37.6 260 144)"/>
        <text x="80" y="54" font-size="12" font-weight="700" fill="#E05A47">R₁+ΔR (拉)</text>
        <text x="278" y="54" font-size="12" font-weight="700" fill="#2563EB">R₂−ΔR (压)</text>
        <text x="80" y="166" font-size="12" font-weight="700" fill="#2563EB">R₄−ΔR (压)</text>
        <text x="278" y="166" font-size="12" font-weight="700" fill="#E05A47">R₃+ΔR (拉)</text>
        <!-- Supply U -->
        <line x1="210" y1="28" x2="210" y2="10" stroke="var(--text-main)" stroke-width="1.6"/>
        <line x1="210" y1="182" x2="210" y2="200" stroke="var(--text-main)" stroke-width="1.6"/>
        <circle cx="210" cy="28" r="3.5" fill="#059669"/>
        <circle cx="210" cy="182" r="3.5" fill="#059669"/>
        <text x="220" y="20" font-size="12" font-weight="700" fill="#059669">+ U (直流电源)</text>
        <text x="220" y="200" font-size="12" font-weight="700" fill="#059669">− GND</text>
        <!-- Output Uo -->
        <line x1="110" y1="105" x2="176" y2="105" stroke="#D97706" stroke-width="1.6"/>
        <line x1="310" y1="105" x2="244" y2="105" stroke="#D97706" stroke-width="1.6"/>
        <circle cx="110" cy="105" r="3.5" fill="#D97706"/>
        <circle cx="310" cy="105" r="3.5" fill="#D97706"/>
        <rect x="176" y="91" width="68" height="28" rx="14" fill="var(--card-bg)" stroke="#D97706" stroke-width="1.8"/>
        <text x="210" y="109" text-anchor="middle" font-size="12" font-weight="700" fill="#D97706">Uo = U·ΔR/R</text>
      </svg>
    </div>`,

  cg_diff_ind_pressure: () => `
    <div class="svg-card">
      <div class="svg-title">C形弹簧管差动变气隙电感压力传感器（已修复原文档乱码标注）</div>
      <svg class="diagram-svg" viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg">
        <!-- C-shaped Bourdon tube -->
        <path d="M 160 190 A 82 82 0 1 1 255 95" fill="none" stroke="#0284C7" stroke-width="12" stroke-linecap="round"/>
        <path d="M 160 190 A 82 82 0 1 1 255 95" fill="none" stroke="var(--card-bg)" stroke-width="6" stroke-linecap="round"/>
        <text x="40" y="54" font-size="12" font-weight="700" fill="#0284C7">C形弹簧管</text>
        <line x1="108" y1="52" x2="132" y2="66" stroke="#0284C7" stroke-width="1.2"/>
        <!-- Pressure inlet P -->
        <rect x="148" y="186" width="24" height="32" fill="var(--card-bg)" stroke="var(--text-main)" stroke-width="1.6"/>
        <line x1="160" y1="242" x2="160" y2="212" stroke="#E05A47" stroke-width="2.2"/>
        <polygon points="160,206 155,216 165,216" fill="#E05A47"/>
        <text x="172" y="238" font-size="13" font-weight="700" fill="#E05A47">压力 P</text>
        <!-- Zero adjustment screw -->
        <rect x="146" y="114" width="38" height="14" rx="2" fill="var(--svg-grid)" stroke="var(--text-main)" stroke-width="1.2"/>
        <text x="18" y="160" font-size="11" fill="var(--text-muted)">调机械零点螺钉</text>
        <line x1="102" y1="154" x2="150" y2="128" stroke="var(--text-muted)" stroke-width="1"/>
        <!-- Upper & Lower E/U cores + Coils -->
        <path d="M 192 92 L 265 92 L 265 110 M 228 92 L 228 110" fill="none" stroke="var(--text-main)" stroke-width="3"/>
        <rect x="218" y="96" width="20" height="10" fill="#D97706" opacity="0.85"/>
        <text x="274" y="64" font-size="12" font-weight="700" fill="#D97706">线圈 1 (L₁)</text>
        <line x1="270" y1="64" x2="236" y2="96" stroke="#D97706" stroke-width="1.1"/>
        <!-- Armature (衔铁) in middle -->
        <rect x="210" y="122" width="68" height="9" rx="2" fill="#059669"/>
        <line x1="255" y1="95" x2="270" y2="122" stroke="#0284C7" stroke-width="2"/>
        <text x="275" y="188" font-size="12" font-weight="700" fill="#059669">衔铁 (随管变形移动)</text>
        <line x1="276" y1="174" x2="255" y2="132" stroke="#059669" stroke-width="1.1"/>
        <!-- Lower core & Coil 2 -->
        <path d="M 192 162 L 265 162 L 265 144 M 228 162 L 228 144" fill="none" stroke="var(--text-main)" stroke-width="3"/>
        <rect x="218" y="148" width="20" height="10" fill="#D97706" opacity="0.85"/>
        <text x="206" y="218" font-size="12" font-weight="700" fill="#D97706">线圈 2 (L₂)</text>
        <line x1="228" y1="204" x2="228" y2="162" stroke="#D97706" stroke-width="1.1"/>
        <!-- Bridge wiring to right -->
        <polyline points="238,100 370,100 370,164 238,164" fill="none" stroke="var(--text-main)" stroke-width="1.3"/>
        <line x1="370" y1="132" x2="430" y2="132" stroke="#E05A47" stroke-width="1.6"/>
        <rect x="430" y="114" width="76" height="36" rx="6" fill="var(--card-bg)" stroke="#E05A47" stroke-width="1.6"/>
        <text x="468" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#E05A47">交流电桥输出</text>
        <text x="330" y="216" font-size="11" fill="var(--text-muted)">激励交流电源 u~</text>
      </svg>
    </div>`
};

// =========================================================================
// Interactive Data-Variation Labs ("举一反三 · 数据变式实验室")
// =========================================================================

// K-Type Thermocouple Reference Table (0°C to 490°C in 10°C steps)
const K_THERMO_TABLE = {
  0:0.000, 10:0.397, 20:0.798, 30:1.203, 40:1.611, 50:2.022, 60:2.436, 70:2.850, 80:3.266, 90:3.681,
  100:4.095, 110:4.508, 120:4.919, 130:5.327, 140:5.733, 150:6.137, 160:6.539, 170:6.939, 180:7.338, 190:7.737,
  200:8.137, 210:8.537, 220:8.938, 230:9.341, 240:9.745, 250:10.151, 260:10.560, 270:10.969, 280:11.381, 290:11.793,
  300:12.207, 310:12.623, 320:13.039, 330:13.456, 340:13.874, 350:14.292, 360:14.712, 370:15.132, 380:15.552, 390:15.974,
  400:16.395, 410:16.818, 420:17.241, 430:17.664, 440:18.088, 450:18.513, 460:18.938, 470:19.363, 480:19.788, 490:20.214
};

function kTempToEmf(t) {
  if (t <= 0) return 0;
  if (t >= 490) return K_THERMO_TABLE[490];
  const t0 = Math.floor(t / 10) * 10;
  const t1 = t0 + 10;
  const e0 = K_THERMO_TABLE[t0], e1 = K_THERMO_TABLE[t1];
  return e0 + ((t - t0) / 10) * (e1 - e0);
}

function kEmfToTemp(emf) {
  const keys = Object.keys(K_THERMO_TABLE).map(Number).sort((a, b) => a - b);
  if (emf <= 0) return { t: 0, t0: 0, t1: 10, e0: 0, e1: 0.397 };
  for (let i = 0; i < keys.length - 1; i++) {
    const t0 = keys[i], t1 = keys[i + 1];
    const e0 = K_THERMO_TABLE[t0], e1 = K_THERMO_TABLE[t1];
    if (emf >= e0 && emf <= e1) {
      const t = t0 + ((emf - e0) / (e1 - e0)) * 10;
      return { t, t0, t1, e0, e1 };
    }
  }
  return { t: 490, t0: 480, t1: 490, e0: 19.788, e1: 20.214, outOfRange: true };
}

window.INTERACTIVE_LABS = {
  // 1. 工控：曼彻斯特编码波形生成器
  lab_gk_manchester(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>输入二进制串：<input type="text" class="lab-inp" data-k="bits" value="1011010010" maxlength="14"></label>
        <button class="lab-btn" data-preset="1001000100">原题 1001000100</button>
        <button class="lab-btn" data-preset="1011010010">蓝框变式 1011010010</button>
        <button class="lab-btn" data-rand="1">🎲 随机10位</button>
      </div>
      <div class="lab-out"></div>`;
    const inp = container.querySelector('[data-k="bits"]');
    const out = container.querySelector('.lab-out');
    const update = () => {
      const clean = inp.value.replace(/[^01]/g, '') || '1001000100';
      out.innerHTML = `${renderManchesterSVG(clean)}<div class="lab-note">规则（IEEE 802.3）：0 = 高→低跳变，1 = 低→高跳变；共 ${clean.length} 位。</div>`;
    };
    inp.addEventListener('input', update);
    container.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => { inp.value = b.dataset.preset; update(); }));
    container.querySelector('[data-rand]').addEventListener('click', () => {
      let s = ''; for (let i = 0; i < 10; i++) s += Math.random() > 0.5 ? '1' : '0';
      inp.value = s; update();
    });
    update();
  },

  // 2. 工控：波特率与比特率换算
  lab_gk_baud(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>波特率 S<sub>B</sub>(Baud)：<input type="number" class="lab-inp sm" data-k="sb" value="2000"></label>
        <label>进制数 N：<select class="lab-inp sm" data-k="n"><option value="2">2进制</option><option value="4">4进制</option><option value="8" selected>8进制</option><option value="16">16进制</option></select></label>
        <button class="lab-btn" data-rand="1">🎲 随机换数</button>
      </div>
      <div class="lab-out"></div>`;
    const sbI = container.querySelector('[data-k="sb"]');
    const nI = container.querySelector('[data-k="n"]');
    const out = container.querySelector('.lab-out');
    const update = () => {
      const sb = +sbI.value || 0, n = +nI.value || 4;
      const bitsPerSym = Math.log2(n);
      const ans = sb * bitsPerSym;
      out.innerHTML = `<div class="lab-step">公式：S<sub>b</sub> = S<sub>B</sub> · log<sub>2</sub>N = ${sb} × log<sub>2</sub>${n} = ${sb} × ${bitsPerSym} = <strong>${ans} bit/s</strong></div>`;
    };
    sbI.addEventListener('input', update); nI.addEventListener('change', update);
    container.querySelector('[data-rand]').addEventListener('click', () => {
      sbI.value = [1200, 2000, 2400, 4800, 9600][Math.floor(Math.random() * 5)];
      nI.value = [2, 4, 8, 16][Math.floor(Math.random() * 4)];
      update();
    });
    update();
  },

  // 3. 工控：香农信道容量
  lab_gk_shannon(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>信噪比 SNR(dB)：<input type="number" class="lab-inp sm" data-k="snr" value="10"></label>
        <label>带宽 W(kHz)：<input type="number" class="lab-inp sm" data-k="w" value="3" step="0.5"></label>
        <button class="lab-btn" data-p="20,2">原题(20dB,2kHz)</button>
        <button class="lab-btn" data-p="10,3">蓝框(10dB,3kHz)</button>
        <button class="lab-btn" data-rand="1">🎲 随机</button>
      </div>
      <div class="lab-out"></div>`;
    const snrI = container.querySelector('[data-k="snr"]'), wI = container.querySelector('[data-k="w"]');
    const out = container.querySelector('.lab-out');
    const update = () => {
      const snr = +snrI.value, wKhz = +wI.value;
      const sn = Math.pow(10, snr / 10);
      const wHz = wKhz * 1000;
      const c = wHz * Math.log2(1 + sn);
      out.innerHTML = `<div class="lab-step">
        ① 还原比值：10 lg(S/N) = ${snr} ⇒ <strong>S/N = 10<sup>${snr / 10}</sup> = ${sn.toFixed(2).replace(/\.00$/, '')}</strong>；W = <strong>${wHz} Hz</strong><br>
        ② 香农公式：C = ${wHz} × log<sub>2</sub>(1 + ${sn.toFixed(2).replace(/\.00$/, '')}) = <strong>${c.toFixed(2)} bit/s</strong>（约 ${(c / 1000).toFixed(2)} kbit/s）
      </div>`;
    };
    snrI.addEventListener('input', update); wI.addEventListener('input', update);
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { const [s, w] = b.dataset.p.split(','); snrI.value = s; wI.value = w; update(); }));
    container.querySelector('[data-rand]').addEventListener('click', () => {
      snrI.value = [10, 20, 30][Math.floor(Math.random() * 3)];
      wI.value = [1, 2, 3, 4, 5][Math.floor(Math.random() * 5)];
      update();
    });
    update();
  },

  // 4. 工控：CRC 模2长除法全步骤计算器
  lab_gk_crc(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>发送序列：<input type="text" class="lab-inp" data-k="d" value="10111011" maxlength="12"></label>
        <label>生成多项式系数：<input type="text" class="lab-inp sm" data-k="g" value="10101" maxlength="8"></label>
        <button class="lab-btn" data-p="110011,11001">原题</button>
        <button class="lab-btn" data-p="10111011,10101">思考云变式</button>
      </div>
      <div class="lab-out"></div>`;
    const dI = container.querySelector('[data-k="d"]'), gI = container.querySelector('[data-k="g"]');
    const out = container.querySelector('.lab-out');
    const update = () => {
      const data = dI.value.replace(/[^01]/g, '') || '110011';
      let gen = gI.value.replace(/[^01]/g, '');
      if (gen.length < 2 || gen[0] !== '1') gen = '11001';
      const r = gen.length - 1;
      const padded = data + '0'.repeat(r);
      let arr = padded.split('').map(Number);
      const gArr = gen.split('').map(Number);
      let quot = '', steps = [`被除数（补${r}个0）：${padded}，除数：${gen}`];
      let cur = arr.slice(0, gen.length);
      for (let i = 0; i < data.length; i++) {
        const bit = cur[0];
        quot += bit;
        const sub = bit ? gArr : gArr.map(() => 0);
        const nxt = cur.map((v, j) => v ^ sub[j]);
        steps.push(`第${i + 1}步(商${bit}): ${cur.join('')} ⊕ ${sub.join('')} = ${nxt.join('')}`);
        cur = i + gen.length < arr.length ? nxt.slice(1).concat(arr[i + gen.length]) : nxt.slice(1);
      }
      const rem = cur.join('');
      const polyTerms = [];
      for (let i = 0; i < rem.length; i++) {
        if (rem[i] === '1') {
          const p = rem.length - 1 - i;
          polyTerms.push(p === 0 ? '1' : (p === 1 ? 'x' : `x^${p}`));
        }
      }
      const poly = polyTerms.length ? polyTerms.join(' + ') : '0';
      out.innerHTML = `<div class="lab-step">
        <strong>商：</strong><code>${quot}</code> &nbsp;|&nbsp; <strong>余数：</strong><code>${rem}</code>（余数多项式：<b>${poly}</b>）<br>
        <strong>最终发送数据序列：</strong><code class="hl-code">${data}${rem}</code>
        <pre class="code-block mini">${steps.join('\n')}</pre>
      </div>`;
    };
    dI.addEventListener('input', update); gI.addEventListener('input', update);
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { const [d, g] = b.dataset.p.split(','); dI.value = d; gI.value = g; update(); }));
    update();
  },

  // 5. 工控：PROFINET IO 刷新周期
  lab_gk_profinet(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>发送时钟因子：<input type="number" class="lab-inp sm" data-k="f" value="16"></label>
        <label>设备1指数：<input type="number" class="lab-inp xs" data-k="e1" value="0" min="0" max="9"></label>
        <label>设备2指数：<input type="number" class="lab-inp xs" data-k="e2" value="4" min="0" max="9"></label>
        <label>设备3指数：<input type="number" class="lab-inp xs" data-k="e3" value="2" min="0" max="9"></label>
        <button class="lab-btn" data-rand="1">🎲 随机换数</button>
      </div>
      <div class="lab-out"></div>`;
    const inputs = ['f', 'e1', 'e2', 'e3'].map(k => container.querySelector(`[data-k="${k}"]`));
    const out = container.querySelector('.lab-out');
    const update = () => {
      const [f, e1, e2, e3] = inputs.map(i => +i.value || 0);
      const tUs = f * 31.25;
      const tMs = tUs / 1000;
      const t1 = tMs * Math.pow(2, e1), t2 = tMs * Math.pow(2, e2), t3 = tMs * Math.pow(2, e3);
      const T = Math.max(t1, t2, t3);
      out.innerHTML = `<div class="lab-step">
        ① 发送时钟时间：t = ${f} × 31.25μs = <strong>${tUs}μs = ${tMs} ms</strong><br>
        ② 设备1：t₁ = ${tMs}×2<sup>${e1}</sup> = <strong>${t1} ms</strong>；设备2：t₂ = ${tMs}×2<sup>${e2}</sup> = <strong>${t2} ms</strong>；设备3：t₃ = ${tMs}×2<sup>${e3}</sup> = <strong>${t3} ms</strong><br>
        ③ 传输周期：T = max(t₁, t₂, t₃) = <strong>${T} ms</strong>
      </div>`;
    };
    inputs.forEach(i => i.addEventListener('input', update));
    container.querySelector('[data-rand]').addEventListener('click', () => {
      inputs[0].value = [8, 16, 32, 64][Math.floor(Math.random() * 4)];
      inputs[1].value = 0;
      inputs[2].value = [1, 2, 3, 4][Math.floor(Math.random() * 4)];
      inputs[3].value = [1, 2, 3, 4][Math.floor(Math.random() * 4)];
      update();
    });
    update();
  },

  // 6. 工控：CAN SJA1000 全能计算器
  lab_gk_can(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>f<sub>osc</sub>(MHz):<input type="number" class="lab-inp xs" data-k="f" value="20"></label>
        <label>BTR0:<input type="text" class="lab-inp sm" data-k="b0" value="11000000" maxlength="8"></label>
        <label>BTR1:<input type="text" class="lab-inp sm" data-k="b1" value="01011100" maxlength="8"></label>
        <label>字节数:<input type="number" class="lab-inp xs" data-k="nb" value="3" min="0" max="8"></label>
      </div>
      <div class="lab-controls">
        <label>ACR:<input type="text" class="lab-inp sm" data-k="acr" value="10110110" maxlength="8"></label>
        <label>AMR:<input type="text" class="lab-inp sm" data-k="amr" value="11110000" maxlength="8"></label>
        <label>11位ID:<input type="text" class="lab-inp" data-k="id" value="10110110101" maxlength="11"></label>
      </div>
      <div class="lab-controls">
        <button class="lab-btn" data-p="orig">原题全套</button>
        <button class="lab-btn" data-p="v1">变式1:BTR0=00000101</button>
        <button class="lab-btn" data-p="v2">变式2:BTR1=00111010</button>
        <button class="lab-btn" data-p="v3">变式3:2B数据帧</button>
        <button class="lab-btn" data-p="v4">变式4:蓝框ACR/AMR</button>
      </div>
      <div class="lab-out"></div>`;
    const getEl = k => container.querySelector(`[data-k="${k}"]`);
    const out = container.querySelector('.lab-out');
    const pad8 = s => (s.replace(/[^01]/g, '') + '00000000').slice(0, 8);
    const pad11 = s => (s.replace(/[^01]/g, '') + '00000000000').slice(0, 11);
    const update = () => {
      const f = +getEl('f').value || 20;
      const b0 = pad8(getEl('b0').value), b1 = pad8(getEl('b1').value), nb = +getEl('nb').value || 0;
      const acr = pad8(getEl('acr').value), amr = pad8(getEl('amr').value), id11 = pad11(getEl('id').value);
      const tClk = 1 / f;
      const sjw = parseInt(b0.slice(0, 2), 2), brp = parseInt(b0.slice(2), 2);
      const tScl = 2 * tClk * (brp + 1), tSjw = tScl * (sjw + 1);
      const sam = b1[0], tseg2 = parseInt(b1.slice(1, 4), 2), tseg1 = parseInt(b1.slice(4), 2);
      const t1 = tScl * (tseg1 + 1), t2 = tScl * (tseg2 + 1), tBit = tScl + t1 + t2;
      const kbps = 1000 / tBit;
      const totalBits = 44 + 8 * nb + 3, tInt = totalBits * tBit;
      const hi8 = id11.slice(0, 8);
      let xnor = '', res = '';
      for (let i = 0; i < 8; i++) {
        const x = hi8[i] === acr[i] ? '1' : '0';
        xnor += x;
        res += (x === '1' || amr[i] === '1') ? '1' : '0';
      }
      const pass = res === '11111111';
      out.innerHTML = `<div class="lab-step">
        ① t<sub>CLK</sub>=${tClk.toFixed(4).replace(/0+$/, '')}μs；BTR0=<code>${b0.slice(0, 2)}|${b0.slice(2)}</code>(SJW=${sjw}, BRP=${brp}) ⇒ t<sub>SCL</sub>=<strong>${tScl.toFixed(3).replace(/\.?0+$/, '')}μs</strong>，t<sub>SJW</sub>=<strong>${tSjw.toFixed(3).replace(/\.?0+$/, '')}μs</strong><br>
        ② BTR1=<code>${sam}|${b1.slice(1, 4)}|${b1.slice(4)}</code>(TSEG2=${tseg2}, TSEG1=${tseg1}) ⇒ t₁=${t1.toFixed(3).replace(/\.?0+$/, '')}μs，t₂=${t2.toFixed(3).replace(/\.?0+$/, '')}μs，t<sub>bit</sub>=<strong>${tBit.toFixed(3).replace(/\.?0+$/, '')}μs</strong> ⇒ 速率=<strong>${kbps.toFixed(2).replace(/\.00$/, '')} kbit/s</strong><br>
        ③ ${nb}B标准帧总位数 = 44 + ${8 * nb} + 3 = <strong>${totalBits}位</strong> ⇒ 最短中断时间 = <strong>${tInt.toFixed(2).replace(/\.00$/, '')} μs</strong><br>
        ④ 滤波：高8位 <code>${hi8}</code> ⊙ ACR <code>${acr}</code> = <code>${xnor}</code>；再 | AMR <code>${amr}</code> = <code>${res}</code> ⇒ <strong style="color:${pass ? '#059669' : '#DC2626'}">${pass ? '全为1 → 能被成功接收 ✓' : '不全为1 → 不能接收 ✗'}</strong>
      </div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
      const p = b.dataset.p;
      getEl('f').value = 20; getEl('b0').value = '11000000'; getEl('b1').value = '01011100'; getEl('nb').value = 3;
      getEl('acr').value = '11101011'; getEl('amr').value = '11101010'; getEl('id').value = '11011011011';
      if (p === 'v1') getEl('b0').value = '00000101';
      if (p === 'v2') getEl('b1').value = '00111010';
      if (p === 'v3') getEl('nb').value = 2;
      if (p === 'v4') { getEl('acr').value = '10110110'; getEl('amr').value = '11110000'; getEl('id').value = '10110110101'; }
      update();
    }));
    update();
  },

  // 7. 电力电子：Buck 改数器
  lab_pe_buck(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>E(V):<input type="number" class="lab-inp xs" data-k="e" value="120"></label>
        <label>R(Ω):<input type="number" class="lab-inp xs" data-k="r" value="4"></label>
        <label>E<sub>M</sub>(V):<input type="number" class="lab-inp xs" data-k="em" value="24"></label>
        <label>T(μs):<input type="number" class="lab-inp xs" data-k="t" value="60"></label>
        <label>t<sub>on</sub>(μs):<input type="number" class="lab-inp xs" data-k="ton" value="20"></label>
        <button class="lab-btn" data-rand="1">🎲 换一组考题数</button>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const E = +g('e').value, R = +g('r').value || 1, EM = +g('em').value, T = +g('t').value || 1, ton = +g('ton').value;
      const D = ton / T, Uo = E * D, Io = (Uo - EM) / R;
      out.innerHTML = `<div class="lab-step">
        占空比 D = ${ton}/${T} = ${D.toFixed(3)}；<br>
        U<sub>o</sub> = E·D = ${E} × ${D.toFixed(3)} = <strong>${Uo.toFixed(2)} V</strong>；<br>
        I<sub>o</sub> = (U<sub>o</sub> − E<sub>M</sub>) / R = (${Uo.toFixed(2)} − ${EM}) / ${R} = <strong>${Io.toFixed(2)} A</strong>
      </div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    container.querySelector('[data-rand]').addEventListener('click', () => {
      g('e').value = [100, 120, 180, 200][Math.floor(Math.random() * 4)];
      g('r').value = [2, 4, 5, 10][Math.floor(Math.random() * 4)];
      g('em').value = [0, 10, 20, 24][Math.floor(Math.random() * 4)];
      const T = [50, 60, 80, 100][Math.floor(Math.random() * 4)];
      g('t').value = T; g('ton').value = Math.round(T * [0.25, 0.4, 0.5, 0.6][Math.floor(Math.random() * 4)]);
      update();
    });
    update();
  },

  // 8. 电力电子：Boost 改数器
  lab_pe_boost(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>U<sub>i</sub>(V):<input type="number" class="lab-inp xs" data-k="u" value="100"></label>
        <label>R(Ω):<input type="number" class="lab-inp xs" data-k="r" value="10"></label>
        <label>T(μs):<input type="number" class="lab-inp xs" data-k="t" value="90"></label>
        <label>t<sub>on</sub>(μs):<input type="number" class="lab-inp xs" data-k="ton" value="60"></label>
        <button class="lab-btn" data-rand="1">🎲 换一组考题数</button>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const Ui = +g('u').value, R = +g('r').value || 1, T = +g('t').value || 1, ton = +g('ton').value;
      const D = Math.min(0.95, ton / T), Uo = Ui / (1 - D), Io = Uo / R;
      out.innerHTML = `<div class="lab-step">
        D = ${ton}/${T} = ${D.toFixed(3)}；<br>
        U<sub>o</sub> = U<sub>i</sub> / (1 − D) = ${Ui} / (1 − ${D.toFixed(3)}) = <strong>${Uo.toFixed(2)} V</strong>；<br>
        I<sub>o</sub> = U<sub>o</sub> / R = ${Uo.toFixed(2)} / ${R} = <strong>${Io.toFixed(2)} A</strong>
      </div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    container.querySelector('[data-rand]').addEventListener('click', () => {
      g('u').value = [50, 80, 100, 120][Math.floor(Math.random() * 4)];
      g('r').value = [5, 10, 20][Math.floor(Math.random() * 3)];
      g('t').value = 100; g('ton').value = [20, 50, 60, 75][Math.floor(Math.random() * 4)];
      update();
    });
    update();
  },

  // 9. 电力电子：单相桥式全控整流改数器
  lab_pe_bridge(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>U<sub>2</sub>(V):<input type="number" class="lab-inp xs" data-k="u2" value="200"></label>
        <label>R(Ω):<input type="number" class="lab-inp xs" data-k="r" value="10"></label>
        <label>α(°):<select class="lab-inp sm" data-k="a"><option value="0">0°</option><option value="30" selected>30°</option><option value="45">45°</option><option value="60">60°</option></select></label>
        <button class="lab-btn" data-rand="1">🎲 换数练手</button>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const u2 = +g('u2').value, r = +g('r').value || 1, a = +g('a').value;
      const ud = 0.9 * u2 * Math.cos(a * Math.PI / 180);
      const id = ud / r, ivt = id / 1.414, urm = 1.414 * u2;
      out.innerHTML = `<div class="lab-step">
        ① U<sub>d</sub> = 0.9 × ${u2} × cos${a}° = <strong>${ud.toFixed(2)} V</strong>；I<sub>d</sub> = I<sub>2</sub> = <strong>${id.toFixed(2)} A</strong><br>
        ② 最大反压 U<sub>RM</sub> = √2 U<sub>2</sub> = <strong>${urm.toFixed(2)} V</strong> ⇒ 额定电压 U<sub>N</sub> = (2~3)U<sub>RM</sub> = <strong>${(2 * urm).toFixed(1)} ~ ${(3 * urm).toFixed(1)} V</strong><br>
        ③ 管电流有效值 I<sub>VT</sub> = I<sub>d</sub>/√2 = <strong>${ivt.toFixed(2)} A</strong> ⇒ 额定电流 I<sub>N</sub> = (1.5~2)I<sub>VT</sub>/1.57 = <strong>${(1.5 * ivt / 1.57).toFixed(2)} ~ ${(2 * ivt / 1.57).toFixed(2)} A</strong>
      </div>`;
    };
    container.querySelectorAll('input,select').forEach(i => i.addEventListener('input', update));
    container.querySelector('[data-rand]').addEventListener('click', () => {
      g('u2').value = [100, 200, 220][Math.floor(Math.random() * 3)];
      g('r').value = [5, 10, 20][Math.floor(Math.random() * 3)];
      g('a').value = [0, 30, 45, 60][Math.floor(Math.random() * 4)];
      update();
    });
    update();
  },

  // 10. 电力电子：三相半波整流互动波形滑块
  lab_pe_3phase(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>拖动控制角 α：<input type="range" min="0" max="120" step="15" value="30" data-k="a"> <strong data-v="a">30°</strong></label>
        <button class="lab-btn" data-a="0">α=0°</button>
        <button class="lab-btn" data-a="30">α=30°(临界)</button>
        <button class="lab-btn" data-a="60">α=60°(断续)</button>
        <button class="lab-btn" data-a="90">α=90°</button>
      </div>
      <div class="lab-out"></div>`;
    const rng = container.querySelector('[data-k="a"]'), lbl = container.querySelector('[data-v="a"]'), out = container.querySelector('.lab-out');
    const update = () => {
      const a = +rng.value; lbl.textContent = a + '°';
      out.innerHTML = renderThreePhaseWaveSVG(a);
    };
    rng.addEventListener('input', update);
    container.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { rng.value = b.dataset.a; update(); }));
    update();
  },

  // 11. MATLAB 分段函数试算
  lab_ml_piecewise(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>输入测试 x：<input type="number" class="lab-inp xs" data-k="x" value="4"></label>
        <label>x&gt;0 常数项：<select class="lab-inp sm" data-k="c"><option value="2">Word原题(+2)</option><option value="1">照片版(+1)</option></select></label>
      </div>
      <div class="lab-out"></div>`;
    const xI = container.querySelector('[data-k="x"]'), cI = container.querySelector('[data-k="c"]'), out = container.querySelector('.lab-out');
    const update = () => {
      const x = +xI.value, c = +cI.value;
      let branch = '', y = 0;
      if (x < 0) { branch = 'if x < 0  ⇒  y = x^2 - 3'; y = x * x - 3; }
      else if (x === 0) { branch = 'elseif x == 0  ⇒  y = 2*x + 1'; y = 2 * x + 1; }
      else { branch = `else (x > 0)  ⇒  y = sqrt(x) + ${c}`; y = Math.sqrt(x) + c; }
      out.innerHTML = `<div class="lab-step">命中分支：<code>${branch}</code> ⇒ 输出 <strong>y = ${y.toFixed(4).replace(/\.?0+$/, '')}</strong></div>`;
    };
    xI.addEventListener('input', update); cI.addEventListener('change', update);
    update();
  },

  // 12. MATLAB 传函频域+阶跃代码生成器
  lab_ml_tfgen(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>分子 K:<input type="number" class="lab-inp xs" data-k="k" value="10"></label>
        <label>极点1 (s+a):<input type="number" class="lab-inp xs" data-k="p1" value="1"></label>
        <label>极点2 (s+b):<input type="number" class="lab-inp xs" data-k="p2" value="2"></label>
        <button class="lab-btn" data-p="10,1,2">Word原题版</button>
        <button class="lab-btn" data-p="1,3,5">照片Untitled6版</button>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const K = +g('k').value, a = +g('p1').value, b = +g('p2').value;
      out.innerHTML = `<pre class="code-block mini">% G(s) = ${K} / [s(s+${a})(s+${b})]
num = [${K}];
den = conv([1 0], conv([1 ${a}], [1 ${b}]));  % 或 conv([1 ${a} 0], [1 ${b}])
G = tf(num, den);
G1 = feedback(G, 1);
figure(1); bode(G);    title('伯德图');
figure(2); nyquist(G); title('奈奎斯特图');
figure(3); nichols(G); title('尼科尔斯图');
figure(4); step(G1);   title('阶跃响应');</pre>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
      const [k, p1, p2] = b.dataset.p.split(','); g('k').value = k; g('p1').value = p1; g('p2').value = p2; update();
    }));
    update();
  },

  // 13. 自控：二阶系统性能指标计算器
  lab_zk_second_order(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>阻尼比 ζ：<input type="number" class="lab-inp xs" data-k="z" value="0.5" step="0.05" min="0.05" max="0.99"></label>
        <label>自然频率 ω<sub>n</sub>：<input type="number" class="lab-inp xs" data-k="wn" value="4" step="0.5" min="0.5"></label>
        <button class="lab-btn" data-p="0.707,5">最佳阻尼 0.707</button>
      </div>
      <div class="lab-out"></div>`;
    const zI = container.querySelector('[data-k="z"]'), wI = container.querySelector('[data-k="wn"]'), out = container.querySelector('.lab-out');
    const update = () => {
      const z = Math.min(0.99, Math.max(0.01, +zI.value)), wn = Math.max(0.1, +wI.value);
      const wd = wn * Math.sqrt(1 - z * z), beta = Math.acos(z);
      const tp = Math.PI / wd, tr = (Math.PI - beta) / wd;
      const mp = Math.exp(-Math.PI * z / Math.sqrt(1 - z * z)) * 100;
      const ts5 = 3.5 / (z * wn), ts2 = 4.4 / (z * wn);
      out.innerHTML = `<div class="lab-step">
        ω<sub>d</sub> = ${wd.toFixed(3)} rad/s；
        <strong>t<sub>p</sub> = ${tp.toFixed(3)} s</strong>；
        <strong>t<sub>r</sub> = ${tr.toFixed(3)} s</strong>；
        <strong>M<sub>p</sub> = ${mp.toFixed(2)}%</strong>；
        <strong>t<sub>s</sub> = ${ts5.toFixed(2)}s (5%) / ${ts2.toFixed(2)}s (2%)</strong>
      </div>`;
    };
    zI.addEventListener('input', update); wI.addEventListener('input', update);
    container.querySelector('[data-p]').addEventListener('click', () => { zI.value = 0.707; wI.value = 5; update(); });
    update();
  },

  // 14. 自控：三阶劳斯判稳 + I型系统稳态误差改数器
  lab_zk_routh(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <span>G(s)=(s+k)/[s(s²+</span><input type="number" class="lab-inp xs" data-k="a" value="2"><span>s+</span><input type="number" class="lab-inp xs" data-k="b" value="2"><span>)]</span>
        <label>取 k=<input type="number" class="lab-inp xs" data-k="k" value="1"></label>
        <label>输入 r(t)=<input type="number" class="lab-inp xs" data-k="A" value="2">+<input type="number" class="lab-inp xs" data-k="B" value="0.5" step="0.5">t</label>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const a = +g('a').value, b = +g('b').value, k = +g('k').value, A = +g('A').value, B = +g('B').value;
      const a1 = b + 1, kMax = a * a1;
      const stable = k > 0 && k < kMax;
      const kv = k / b, ess = B / kv;
      out.innerHTML = `<div class="lab-step">
        特征方程：s³ + ${a}s² + ${a1}s + k = 0 ⇒ 劳斯稳定范围：<strong>0 &lt; k &lt; ${kMax}</strong><br>
        当 k = ${k}：${stable ? `<strong style="color:#059669">系统稳定 ✓</strong>；K<sub>v</sub> = k/${b} = ${kv.toFixed(3)} ⇒ e<sub>ss</sub> = 0 + ${B}/${kv.toFixed(3)} = <strong>${ess.toFixed(3)}</strong>` : `<strong style="color:#DC2626">系统不稳定 ✗（稳态误差无意义！）</strong>`}
      </div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    update();
  },

  // 15. 自控：三极点根轨迹速算器
  lab_zk_rlocus(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <span>G(s)H(s) = K<sub>g</sub> / [ s (s+</span><input type="number" class="lab-inp xs" data-k="p1" value="2"><span>)(s+</span><input type="number" class="lab-inp xs" data-k="p2" value="5"><span>) ]</span>
        <button class="lab-btn" data-p="2,5">原题(0,-2,-5)</button>
        <button class="lab-btn" data-p="1,4">变式(0,-1,-4)</button>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const p1 = Math.max(0.1, +g('p1').value), p2 = Math.max(0.1, +g('p2').value);
      const a = p1 + p2, b = p1 * p2;
      const sigma = -(p1 + p2) / 3;
      const d = (-2 * a + Math.sqrt(4 * a * a - 12 * b)) / 6;
      const w = Math.sqrt(b), kCrit = a * b;
      out.innerHTML = `<div class="lab-step">
        极点：0, −${p1}, −${p2}；渐近线交点 σ<sub>a</sub> = <strong>${sigma.toFixed(2)}</strong>（倾角 ±60°, 180°）；<br>
        分离点（3s²+${2 * a}s+${b}=0）：<strong>d = ${d.toFixed(3)}</strong>；<br>
        虚轴交点：<strong>±j√${b} (±j${w.toFixed(2)})</strong>；临界增益 K<sub>g</sub> = ${a}×${b} = <strong>${kCrit}</strong> ⇒ 稳定范围 <strong>0 &lt; K<sub>g</sub> &lt; ${kCrit}</strong>
      </div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { const [x, y] = b.dataset.p.split(','); g('p1').value = x; g('p2').value = y; update(); }));
    update();
  },

  // 16. 自控：Bode 图斜率速查器
  lab_zk_bode(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>开环增益 K:<input type="number" class="lab-inp xs" data-k="k" value="0.001" step="0.001"></label>
        <label>积分环节数 ν:<select class="lab-inp xs" data-k="v"><option value="0">0</option><option value="1">1</option><option value="2" selected>2</option></select></label>
        <label>微分转折ω(逗号分隔):<input type="text" class="lab-inp sm" data-k="z" value="0.01,0.01"></label>
        <label>惯性转折ω(逗号分隔):<input type="text" class="lab-inp sm" data-k="p" value="0.1,8,20"></label>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const K = Math.max(1e-6, +g('k').value), v = +g('v').value;
      const l0 = 20 * Math.log10(K);
      let evs = [];
      g('z').value.split(',').forEach(s => { const n = parseFloat(s); if (n > 0) evs.push({ w: n, ds: +20 }); });
      g('p').value.split(',').forEach(s => { const n = parseFloat(s); if (n > 0) evs.push({ w: n, ds: -20 }); });
      const map = {};
      evs.forEach(e => { map[e.w] = (map[e.w] || 0) + e.ds; });
      const ws = Object.keys(map).map(Number).sort((a, b) => a - b);
      let slope = -20 * v;
      let segs = [`低频初始斜率：<b>${slope} dB/dec</b>（延长线过 (1, ${l0.toFixed(1)} dB)）`];
      ws.forEach(w => {
        const ds = map[w];
        slope += ds;
        segs.push(`过 ω = <b>${w}</b>（变化 ${ds > 0 ? '+' + ds : ds}）⇒ 斜率变为 <b>${slope} dB/dec</b>`);
      });
      out.innerHTML = `<div class="lab-step">${segs.join('<br>')}</div>`;
    };
    container.querySelectorAll('input,select').forEach(i => i.addEventListener('input', update));
    update();
  },

  // 17. 传感器：仪表精度选型对比器
  lab_cg_meter(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>被测温度(℃):<input type="number" class="lab-inp xs" data-k="val" value="80"></label>
        <label>表A(级/满程):<input type="number" class="lab-inp xs" data-k="g1" value="0.5" step="0.1">/<input type="number" class="lab-inp xs" data-k="s1" value="300"></label>
        <label>表B:<input type="number" class="lab-inp xs" data-k="g2" value="0.5" step="0.1">/<input type="number" class="lab-inp xs" data-k="s2" value="200"></label>
        <label>表C:<input type="number" class="lab-inp xs" data-k="g3" value="1.0" step="0.1">/<input type="number" class="lab-inp xs" data-k="s3" value="100"></label>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const val = +g('val').value || 1;
      const rows = [1, 2, 3].map(i => {
        const gr = +g('g' + i).value, sp = +g('s' + i).value;
        const dm = sp * gr / 100, rel = (dm / val) * 100;
        const ok = val <= sp;
        return `表${'ABC'[i - 1]} (${gr}级, 0~${sp}℃)：Δ<sub>max</sub> = ±${dm.toFixed(2)}℃，相对误差 = ${ok ? `<strong>${rel.toFixed(2)}%</strong>` : '<b style="color:#DC2626">超量程!</b>'}`;
      });
      out.innerHTML = `<div class="lab-step">${rows.join('<br>')}</div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    update();
  },

  // 18. 传感器：应变片与单臂/全桥电桥计算器
  lab_cg_strain(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>R(Ω):<input type="number" class="lab-inp xs" data-k="r" value="100"></label>
        <label>ΔR(Ω):<input type="number" class="lab-inp xs" data-k="dr" value="1" step="0.1"></label>
        <label>F(×10⁴N):<input type="number" class="lab-inp xs" data-k="f" value="5"></label>
        <label>S(×10⁻⁴m²):<input type="number" class="lab-inp xs" data-k="s" value="0.5" step="0.1"></label>
        <label>U(V):<input type="number" class="lab-inp xs" data-k="u" value="3"></label>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const R = +g('r').value || 100, dR = +g('dr').value, F = (+g('f').value) * 1e4, S = (+g('s').value) * 1e-4, E = 2e11, U = +g('u').value;
      const eps = F / (S * E), K = (dR / R) / eps;
      const uLin = (U / 4) * (dR / R) * 1000, uExact = U * (dR / R) / (4 + 2 * dR / R) * 1000;
      const nl = (dR / (2 * R)) * 100, uFull = U * (dR / R) * 1000;
      out.innerHTML = `<div class="lab-step">
        ε = ${eps.toExponential(3)} ⇒ 灵敏度系数 <strong>K = ${K.toFixed(2)}</strong><br>
        单臂电桥：精确 U<sub>o</sub> = <strong>${uExact.toFixed(2)} mV</strong>（近似 ${uLin.toFixed(2)} mV），非线性误差 ≈ <strong>${nl.toFixed(2)}%</strong><br>
        全桥差动（4倍灵敏度）：U<sub>o</sub> = <strong>${uFull.toFixed(2)} mV</strong>（非线性误差 = 0）
      </div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    update();
  },

  // 19. 传感器：变气隙电感传感器计算器
  lab_cg_induct(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>截面积 S(mm²):<input type="number" class="lab-inp xs" data-k="s" value="16"></label>
        <label>单气隙 δ₀(mm):<input type="number" class="lab-inp xs" data-k="d" value="0.4" step="0.1"></label>
        <label>位移 Δδ(mm):<input type="number" class="lab-inp xs" data-k="dd" value="0.08" step="0.02"></label>
        <label>匝数 N:<input type="number" class="lab-inp sm" data-k="n" value="3000" step="500"></label>
        <button class="lab-btn" data-p="16,0.4,0.08,3000">计算5参数</button>
        <button class="lab-btn" data-p="16,0.4,0.1,2000">计算6参数</button>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const S = (+g('s').value) * 1e-6, d0 = (+g('d').value) * 1e-3, dd = (+g('dd').value) * 1e-3, N = +g('n').value;
      const mu0 = 4 * Math.PI * 1e-7;
      const L0 = mu0 * N * N * S / (2 * d0);
      const dL = L0 * (dd / d0);
      const sens = L0 / (+g('d').value); // H/mm
      out.innerHTML = `<div class="lab-step">
        总气隙 2δ₀ = ${(2 * (+g('d').value)).toFixed(2)}mm ⇒ <strong>L<sub>0</sub> = ${L0.toFixed(4)} H</strong>（${(L0 * 1000).toFixed(1)} mH）<br>
        线性 ΔL ≈ <strong>±${dL.toFixed(4)} H</strong>；单线圈灵敏度 = <strong>${sens.toFixed(4)} H/mm</strong>；差动灵敏度 = <strong>${(2 * sens).toFixed(4)} H/mm</strong>
      </div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
      const [s, d, dd, n] = b.dataset.p.split(','); g('s').value = s; g('d').value = d; g('dd').value = dd; g('n').value = n; update();
    }));
    update();
  },

  // 20. 传感器：角位移半圆电容计算器
  lab_cg_cap(container) {
    container.innerHTML = `
      <div class="lab-controls">
        <label>半径 r(mm):<input type="number" class="lab-inp xs" data-k="r" value="10"></label>
        <label>极距 d(mm):<input type="number" class="lab-inp xs" data-k="d" value="1" step="0.5"></label>
        <label>转角 Δθ(°):<input type="number" class="lab-inp xs" data-k="th" value="40"></label>
      </div>
      <div class="lab-out"></div>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const r = (+g('r').value) * 1e-3, d = (+g('d').value) * 1e-3, th = +g('th').value;
      const c0 = 8.85e-12 * (0.5 * Math.PI * r * r) / d * 1e12;
      const c = c0 * (180 - th) / 180;
      out.innerHTML = `<div class="lab-step">
        C<sub>0</sub> = <strong>${c0.toFixed(4)} pF</strong>；转过 ${th}°（剩余 ${180 - th}°）后 C = <strong>${c.toFixed(4)} pF</strong>，ΔC = <strong>${(c - c0).toFixed(4)} pF</strong>
      </div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    update();
  },

  // 21. 传感器：K型热电偶分度表 + 双向冷端补偿插值计算器
  lab_cg_thermo(container) {
    let tableRows = '';
    for (let base = 0; base <= 400; base += 100) {
      let tds = `<td><strong>${base}</strong></td>`;
      for (let col = 0; col <= 90; col += 10) tds += `<td>${K_THERMO_TABLE[base + col].toFixed(3)}</td>`;
      tableRows += `<tr>${tds}</tr>`;
    }
    container.innerHTML = `
      <div class="lab-controls">
        <label>冷端 t<sub>0</sub>(℃):<input type="number" class="lab-inp xs" data-k="t0" value="30" step="10" min="0" max="100"></label>
        <label>正向算电势(热端t℃):<input type="number" class="lab-inp xs" data-k="th" value="400" step="10" min="0" max="490"></label>
        <label>反向查温度(实测E mV):<input type="number" class="lab-inp sm" data-k="em" value="10.275" step="0.1"></label>
        <button class="lab-btn" data-p="30,400,10.275">计算9参数</button>
        <button class="lab-btn" data-p="60,170,15">计算10参数</button>
      </div>
      <div class="lab-out"></div>
      <details class="mini-details"><summary>📋 展开查看原题表1：镍铬-镍硅（K型）热电偶 0℃ 分度表</summary>
        <div class="tbl-scroll"><table class="mini-table thermo-tbl">
          <tr><th>℃</th><th>0</th><th>10</th><th>20</th><th>30</th><th>40</th><th>50</th><th>60</th><th>70</th><th>80</th><th>90</th></tr>
          ${tableRows}
        </table></div>
      </details>`;
    const g = k => container.querySelector(`[data-k="${k}"]`), out = container.querySelector('.lab-out');
    const update = () => {
      const t0 = +g('t0').value, th = +g('th').value, em = +g('em').value;
      const e0 = kTempToEmf(t0), eth = kTempToEmf(th);
      const diff = eth - e0;
      const et0 = em + e0;
      const inv = kEmfToTemp(et0);
      out.innerHTML = `<div class="lab-step">
        查表 E(${t0}, 0) = <strong>${e0.toFixed(3)} mV</strong>，E(${th}, 0) = <strong>${eth.toFixed(3)} mV</strong><br>
        ① 正向：E(${th}, ${t0}) = ${eth.toFixed(3)} − ${e0.toFixed(3)} = <strong>${diff.toFixed(3)} mV</strong><br>
        ② 反向：实测 E(t, ${t0}) = ${em} mV ⇒ E(t, 0) = ${em} + ${e0.toFixed(3)} = <strong>${et0.toFixed(3)} mV</strong><br>
        &nbsp;&nbsp;&nbsp;夹在 ${inv.t0}℃(${inv.e0.toFixed(3)}) ~ ${inv.t1}℃(${inv.e1.toFixed(3)}) 间插值 ⇒ <strong>t ≈ ${inv.t.toFixed(2)} ℃</strong>
      </div>`;
    };
    container.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
      const [t0, th, em] = b.dataset.p.split(','); g('t0').value = t0; g('th').value = th; g('em').value = em; update();
    }));
    update();
  }
};
