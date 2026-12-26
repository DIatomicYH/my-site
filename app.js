// =========================================================================
// app.js — One-Stop Final Exam Review Hub Controller
// =========================================================================

(function () {
  const STORAGE_KEY = "final_exam_hub_2026_v1";

  const state = {
    view: "overview", // "overview" | subjectId
    mode: "recite",   // "recite" | "flashcard" | "quiz" | "cheatsheet"
    sectionFilter: "all",
    statusFilter: "all", // "all" | "unmastered" | "fuzzy_wrong"
    search: "",
    hideAnswers: false,
    dark: false,
    mastery: {},      // { itemId: 'mastered' | 'fuzzy' }
    wrongIds: {},     // { itemId: true }
    // Flashcard session state
    fcQueue: [],
    fcFlipped: false,
    fcOnlyUnmastered: true,
    // Quiz session state
    quizItems: [],
    quizAnswers: {},  // { itemId: 'A' | ['A','B'] }
    quizChecked: {},  // { itemId: true }
    quizOnlyWrong: false,
    quizShuffled: false,
    // Original file viewer state
    origView: "scroll", // "scroll" | "single"
    origPage: 1,
    origSubTab: "all"   // for matlab: "all" | "doc" | "photos"
  };

  // --- Persistence ---
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.mastery) state.mastery = parsed.mastery;
        if (parsed.wrongIds) state.wrongIds = parsed.wrongIds;
        if (typeof parsed.dark === "boolean") state.dark = parsed.dark;
      }
    } catch (e) {}
    document.body.classList.toggle("dark", state.dark);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mastery: state.mastery,
        wrongIds: state.wrongIds,
        dark: state.dark
      }));
    } catch (e) {}
  }

  // --- Helpers ---
  function getAllSubjects() {
    return window.EXAM_SCHEDULE.subjectsOrder
      .map(id => window.EXAM_DATA[id])
      .filter(Boolean);
  }

  function formatCloze(html) {
    if (!html) return "";
    return html.replace(/\{\{([\s\S]*?)\}\}/g, '<span class="cloze" title="点击显隐">$1</span>');
  }

  function stripClozeForFront(html) {
    if (!html) return "";
    return html.replace(/\{\{([\s\S]*?)\}\}/g, '<span class="cloze" style="background:var(--cloze-mask-bg);color:transparent;user-select:none;">____</span>');
  }

  function getSubjectStats(subj) {
    const total = subj.items.length;
    let mastered = 0, fuzzy = 0, wrong = 0;
    subj.items.forEach(it => {
      if (state.mastery[it.id] === "mastered") mastered++;
      if (state.mastery[it.id] === "fuzzy") fuzzy++;
      if (state.wrongIds[it.id]) wrong++;
    });
    return { total, mastered, fuzzy, wrong, pct: total ? Math.round((mastered / total) * 100) : 0 };
  }

  function getCountdownText(isoStart, isoEnd) {
    const now = Date.now();
    const st = new Date(isoStart).getTime();
    const en = new Date(isoEnd).getTime();
    if (now > en) return { text: "已结束", status: "done", ms: -1 };
    if (now >= st && now <= en) return { text: "考试进行中！", status: "live", ms: 0 };
    const diff = st - now;
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    if (d > 0) return { text: `距开考 ${d}天 ${h}时`, status: d <= 2 ? "urgent" : "soon", ms: diff };
    return { text: `距开考 ${h}时 ${m}分`, status: "urgent", ms: diff };
  }

  function getNextExam() {
    const now = Date.now();
    for (const s of getAllSubjects()) {
      if (new Date(s.examMeta.endTime).getTime() > now) return s;
    }
    return getAllSubjects()[0];
  }

  function setAccent(color) {
    document.documentElement.style.setProperty("--accent", color || "#E05A47");
    // hex to soft rgba
    if (color && color.startsWith("#") && color.length === 7) {
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      document.documentElement.style.setProperty("--accent-soft", `rgba(${r},${g},${b},0.12)`);
    }
  }

  // --- Sidebar Rendering ---
  function renderSidebar() {
    const navOverview = document.getElementById("nav-overview");
    navOverview.classList.toggle("active", state.view === "overview");

    const listEl = document.getElementById("subject-nav-list");
    listEl.innerHTML = getAllSubjects().map((s, idx) => {
      const st = getSubjectStats(s);
      const cd = getCountdownText(s.examMeta.startTime, s.examMeta.endTime);
      const active = state.view === s.id ? "active" : "";
      return `
        <button class="subj-nav-item ${active}" data-subj="${s.id}" style="--item-color:${s.color}">
          <div class="subj-nav-top">
            <span class="subj-nav-name">${idx + 1}. ${s.shortName}</span>
            <span class="subj-nav-date">${s.examMeta.date.slice(5)} ${s.examMeta.timeRange.slice(0, 5)}</span>
          </div>
          <div class="subj-nav-meta">
            <span>考场 ${s.examMeta.room} · ${s.examMeta.weekday}</span>
            <span>${st.mastered}/${st.total} (${st.pct}%)</span>
          </div>
          <div class="mini-bar"><div class="mini-bar-fill" style="width:${st.pct}%;background:${s.color}"></div></div>
        </button>`;
    }).join("");

    listEl.querySelectorAll(".subj-nav-item").forEach(btn => {
      btn.addEventListener("click", () => {
        openSubject(btn.dataset.subj);
        document.getElementById("sidebar").classList.remove("open");
        document.getElementById("sidebar-backdrop").classList.remove("open");
      });
    });

    // Dark button text
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.textContent = state.dark ? "☀️ 日间" : "🌙 暗色";
    const mobileThemeBtn = document.getElementById("mobile-theme");
    if (mobileThemeBtn) mobileThemeBtn.textContent = state.dark ? "☀️" : "🌙";
  }

  function updateMobileFab() {
    const fab = document.getElementById("mobile-hide-fab");
    if (!fab) return;
    const show = state.view !== "overview" && state.mode === "recite";
    fab.classList.toggle("visible", show);
    fab.classList.toggle("active", state.hideAnswers);
    fab.textContent = state.hideAnswers ? "👁 显示答案" : "🙈 遮盖背诵";
  }

  // --- Overview Dashboard ---
  function renderOverview() {
    setAccent("#E05A47");
    const subjects = getAllSubjects();
    let totalQ = 0, totalM = 0, totalF = 0, totalW = 0;
    subjects.forEach(s => {
      const st = getSubjectStats(s);
      totalQ += st.total; totalM += st.mastered; totalF += st.fuzzy; totalW += st.wrong;
    });
    const pct = totalQ ? Math.round((totalM / totalQ) * 100) : 0;
    const nextExam = getNextExam();
    const nextCd = getCountdownText(nextExam.examMeta.startTime, nextExam.examMeta.endTime);

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <section class="hero-banner">
        <div class="hero-top">
          <div>
            <h1 class="hero-title">📚 2026-2027 期末一站式冲刺复习站</h1>
            <div class="hero-sub">${window.EXAM_SCHEDULE.semester} · 按考试先后顺序排兵布阵 · 个人座位号请核对教务考表</div>
          </div>
          <div class="countdown-pill" id="live-countdown" data-start="${nextExam.examMeta.startTime}" data-end="${nextExam.examMeta.endTime}">
            <span>🔥 下一场：${nextExam.name}（考场 ${nextExam.examMeta.room} · ${nextExam.examMeta.date.slice(5)} ${nextExam.examMeta.timeRange.slice(0, 5)}）</span>
            <span class="countdown-big">${nextCd.text}</span>
          </div>
        </div>
        <div class="stats-row">
          <div class="stat-box"><div class="stat-num">${totalQ}</div><div class="stat-lbl">7科总考点/题目数</div></div>
          <div class="stat-box"><div class="stat-num" style="color:#059669">${totalM} <small style="font-size:13px">(${pct}%)</small></div><div class="stat-lbl">已牢记掌握</div></div>
          <div class="stat-box"><div class="stat-num" style="color:#D97706">${totalF}</div><div class="stat-lbl">标记模糊待重背</div></div>
          <div class="stat-box"><div class="stat-num" style="color:#DC2626">${totalW}</div><div class="stat-lbl">自测错题本</div></div>
        </div>
      </section>

      <div class="section-heading">🗓️ 7科考试时间表与复习入口（点击任意科目立即开背）</div>
      <div class="exam-grid">
        ${subjects.map((s, idx) => {
          const st = getSubjectStats(s);
          const cd = getCountdownText(s.examMeta.startTime, s.examMeta.endTime);
          return `
            <article class="exam-card" data-open="${s.id}" style="--item-color:${s.color}">
              <div class="exam-card-head">
                <h3 class="exam-card-title">${idx + 1}. ${s.name}</h3>
                <span class="exam-card-badge">${cd.text}</span>
              </div>
              <div class="exam-card-time">🕒 ${s.examMeta.date} (${s.examMeta.weekday}) ${s.examMeta.timeRange}</div>
              <div class="exam-card-info">
                <span>📍 考试地点 <strong>${s.examMeta.room}</strong></span>
                <span>📝 共 <strong>${st.total}</strong> 项考点与真题</span>
              </div>
              <div class="exam-card-tags">
                ${s.examMeta.tags.map(t => `<span class="tag-chip ${t.includes('⚠️') || t.includes('首战') ? 'urgent' : ''}">${t}</span>`).join("")}
              </div>
              <div style="margin-top:auto;padding-top:6px;">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);gap:8px;">
                  <span>背诵进度：${st.mastered} / ${st.total} 题 (${st.pct}%)${st.wrong ? ` · <span style="color:#DC2626">错${st.wrong}</span>` : ""}</span>
                  <button class="orig-quick-btn" data-open-orig="${s.id}" type="button">📄 原文件</button>
                </div>
                <div class="mini-bar"><div class="mini-bar-fill" style="width:${st.pct}%;background:${s.color}"></div></div>
              </div>
            </article>`;
        }).join("")}
      </div>

      <div class="section-heading">🎯 依据考表的黄金备考路线图</div>
      <div class="plan-list">
        ${window.EXAM_SCHEDULE.timelinePlan.map(p => `
          <div class="plan-item">
            <div>
              <div class="plan-day">${p.day}</div>
              <div class="plan-label">${p.label}</div>
            </div>
            <div>
              <div class="plan-tip">${p.tip}</div>
              <div style="margin-top:7px;display:flex;flex-wrap:wrap;gap:6px;">
                ${p.focus.map(fid => {
                  const sub = window.EXAM_DATA[fid];
                  return `<button class="ctrl-btn" data-open="${fid}" style="border-color:${sub.color};color:${sub.color}">立即复习 → ${sub.shortName}</button>`;
                }).join("")}
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    main.querySelectorAll("[data-open-orig]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        openSubject(btn.dataset.openOrig, "original");
      });
    });
    main.querySelectorAll("[data-open]").forEach(el => {
      el.addEventListener("click", () => openSubject(el.dataset.open));
    });
  }

  // --- Subject View ---
  function openSubject(subjId, mode) {
    state.view = subjId;
    state.mode = mode || "recite";
    state.sectionFilter = "all";
    state.statusFilter = "all";
    state.search = "";
    state.fcQueue = [];
    state.quizItems = [];
    state.origPage = 1;
    state.origSubTab = "all";
    renderAll();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderSubject() {
    const subj = window.EXAM_DATA[state.view];
    if (!subj) return renderOverview();
    setAccent(subj.color);
    const st = getSubjectStats(subj);
    const cd = getCountdownText(subj.examMeta.startTime, subj.examMeta.endTime);

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <header class="subj-header">
        <div class="subj-header-top">
          <div>
            <h1 class="subj-title">${subj.name}</h1>
            <div class="subj-meta-pills">
              <span class="meta-pill">🕒 ${subj.examMeta.date} (${subj.examMeta.weekday}) ${subj.examMeta.timeRange}</span>
              <span class="meta-pill">📍 考试地点 <strong>${subj.examMeta.room}</strong></span>
              <span class="meta-pill">📝 共 <strong>${st.total}</strong> 项考点与真题</span>
              <span class="meta-pill">📌 个人座位号请核对教务考表</span>
            </div>
          </div>
          <div style="text-align:right">
            <div style="font-size:13px;font-weight:800;color:var(--accent)">${cd.text}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">已牢记 <strong>${st.mastered}/${st.total}</strong> (${st.pct}%)</div>
          </div>
        </div>
        ${subj.examStructure ? `
          <div class="score-strip">
            ${subj.examStructure.map(sc => `<span class="score-chip"><strong>${sc.name}</strong>：${sc.detail}（${sc.score}分）</span>`).join("")}
          </div>` : ""}
        <div class="subj-notice">💡 ${subj.examMeta.notice}</div>
      </header>

      <div class="toolbar-wrap">
        <div class="mode-tabs">
          <button class="mode-tab ${state.mode === 'recite' ? 'active' : ''}" data-mode="recite">📖 背题速览</button>
          <button class="mode-tab ${state.mode === 'flashcard' ? 'active' : ''}" data-mode="flashcard">🗂️ 闪卡盲背</button>
          <button class="mode-tab ${state.mode === 'quiz' ? 'active' : ''}" data-mode="quiz">✍️ 真题自测 ${st.wrong ? `(错${st.wrong})` : ''}</button>
          <button class="mode-tab ${state.mode === 'cheatsheet' ? 'active' : ''}" data-mode="cheatsheet">⚡ 考前速记</button>
          <button class="mode-tab mode-tab-orig ${state.mode === 'original' ? 'active' : ''}" data-mode="original">📄 原文件直览</button>
        </div>
        <div id="mode-subbar"></div>
      </div>

      <div id="mode-body"></div>
    `;

    main.querySelectorAll(".mode-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        if (state.mode === "flashcard") initFlashcards(subj);
        if (state.mode === "quiz") initQuiz(subj);
        renderSubject();
      });
    });

    if (state.mode === "recite") renderReciteMode(subj);
    else if (state.mode === "flashcard") renderFlashcardMode(subj);
    else if (state.mode === "quiz") renderQuizMode(subj);
    else if (state.mode === "cheatsheet") renderCheatSheetMode(subj);
    else if (state.mode === "original") renderOriginalMode(subj);
    updateMobileFab();
  }

  // --- MODE 1: Recite & Cloze Mode ---
  function getFilteredItems(subj) {
    const q = state.search.trim().toLowerCase();
    return subj.items.filter(it => {
      if (state.sectionFilter !== "all" && it.section !== state.sectionFilter) return false;
      if (state.statusFilter === "unmastered" && state.mastery[it.id] === "mastered") return false;
      if (state.statusFilter === "fuzzy_wrong" && state.mastery[it.id] !== "fuzzy" && !state.wrongIds[it.id]) return false;
      if (q) {
        const hay = (it.num + " " + it.questionHtml + " " + (it.options || []).join(" ") + " " + it.answer + " " + (it.memoryHook || "")).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderImagesHtml(imgs) {
    if (!imgs || !imgs.length) return "";
    return `<div class="img-grid">${imgs.map(im => `
      <figure class="img-fig">
        <img src="${im.src}" alt="${im.caption || ''}" loading="lazy">
        ${im.caption ? `<figcaption>${im.caption}</figcaption>` : ""}
      </figure>`).join("")}</div>`;
  }

  function renderReciteMode(subj) {
    const subbar = document.getElementById("mode-subbar");
    subbar.innerHTML = `
      <div class="filter-bar">
        <input class="search-input" id="search-box" type="search" placeholder="🔍 搜索题干、关键词、公式或口诀..." value="${state.search.replace(/"/g, '&quot;')}">
        <div class="filter-actions">
          <button class="ctrl-btn ${state.hideAnswers ? 'on' : ''}" id="toggle-hide-btn">${state.hideAnswers ? '👁 显示全部答案<span class="shortcut-hint"> (Space)</span>' : '🙈 遮盖背诵模式<span class="shortcut-hint"> (Space)</span>'}</button>
          <button class="ctrl-btn ${state.statusFilter === 'unmastered' ? 'on' : ''}" data-sf="unmastered">只看未牢记</button>
          <button class="ctrl-btn ${state.statusFilter === 'fuzzy_wrong' ? 'on' : ''}" data-sf="fuzzy_wrong">模糊/错题</button>
        </div>
      </div>
      <div class="section-pills">
        <button class="sec-pill ${state.sectionFilter === 'all' ? 'active' : ''}" data-sec="all">全部 (${subj.items.length})</button>
        ${subj.sections.map(sec => {
          const cnt = subj.items.filter(i => i.section === sec.id).length;
          return `<button class="sec-pill ${state.sectionFilter === sec.id ? 'active' : ''}" data-sec="${sec.id}">${sec.title} (${cnt})</button>`;
        }).join("")}
      </div>
    `;
    updateMobileFab();

    const sbox = document.getElementById("search-box");
    sbox.addEventListener("input", e => { state.search = e.target.value; renderReciteCards(subj); });
    document.getElementById("toggle-hide-btn").addEventListener("click", () => {
      state.hideAnswers = !state.hideAnswers;
      renderReciteMode(subj);
    });
    subbar.querySelectorAll("[data-sf]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.statusFilter = state.statusFilter === btn.dataset.sf ? "all" : btn.dataset.sf;
        renderReciteMode(subj);
      });
    });
    subbar.querySelectorAll("[data-sec]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.sectionFilter = btn.dataset.sec;
        renderReciteMode(subj);
      });
    });

    renderReciteCards(subj);
  }

  function renderReciteCards(subj) {
    const items = getFilteredItems(subj);
    const body = document.getElementById("mode-body");
    body.className = state.hideAnswers ? "hide-answers" : "";

    if (!items.length) {
      body.innerHTML = `<div class="q-card" style="text-align:center;color:var(--text-muted);padding:40px;">🎉 当前筛选条件下没有待背题目！切换上方筛选条件查看全部题目。</div>`;
      return;
    }

    body.innerHTML = `<div class="q-list">${items.map(it => {
      const mStatus = state.mastery[it.id] || "unseen";
      const isWrong = !!state.wrongIds[it.id];
      const correctLetters = (it.qType === "single" || it.qType === "multi") ? it.answer.replace(/[^A-D]/g, "") : "";
      const hasLayer2Explain = !!it.explainHtml;
      const hasLayer2VarLab = !!(it.variantsHtml || it.labId);
      const isInlineClozeOnly = (it.qType === "cloze" || it.qType === "fill") && it.questionHtml.includes("{{");

      return `
        <article class="q-card status-${mStatus}" data-id="${it.id}">
          <div class="q-head">
            <div class="q-head-left">
              <span class="q-num">${it.num}</span>
              ${it.badge ? `<span class="q-badge">${it.badge}</span>` : ""}
              ${isWrong ? `<span class="q-badge" style="background:#FEE2E2;color:#B91C1C">曾做错</span>` : ""}
            </div>
            <div class="mastery-group">
              <button class="m-btn ${mStatus === 'fuzzy' ? 'active-fuzzy' : ''}" data-rate="fuzzy" data-id="${it.id}">↻ 模糊</button>
              <button class="m-btn ${mStatus === 'mastered' ? 'active-mastered' : ''}" data-rate="mastered" data-id="${it.id}">✓ 已牢记</button>
            </div>
          </div>

          <div class="q-stem">${formatCloze(it.questionHtml)}</div>
          ${renderImagesHtml(it.images)}
          ${it.svgId && it.qType !== "calc" && it.qType !== "analysis" ? (window.SVG_DIAGRAMS[it.svgId] ? window.SVG_DIAGRAMS[it.svgId]() : "") : ""}
          ${(it.svgId === "zk_block_ex29" || it.svgId === "zk_discrete_block" || it.svgId === "cg_diff_ind_pressure") && window.SVG_DIAGRAMS[it.svgId] ? window.SVG_DIAGRAMS[it.svgId]() : ""}

          ${it.options ? `
            <div class="q-options">
              ${it.options.map(opt => {
                const letter = opt.trim().charAt(0);
                const ok = correctLetters.includes(letter);
                return `<div class="q-opt ${ok ? 'is-correct' : ''}">${opt}</div>`;
              }).join("")}
            </div>` : ""}

          <div class="answer-section">
            <button class="reveal-card-btn" data-reveal="${it.id}">👁 点击揭晓标准答案与速记口诀</button>
            <div class="answer-panel">
              ${!isInlineClozeOnly ? `
                <div class="ans-header-row"><span class="ans-tag">标准答案</span></div>
                <div class="ans-body">${formatCloze(it.answerHtml)}</div>
              ` : `
                <div class="ans-header-row"><span class="ans-tag">速记要点</span><span style="font-size:13.5px;color:var(--text-sub)">${it.answerHtml}</span></div>
              `}
              ${renderImagesHtml(it.answerImages)}
              ${it.svgId && !["zk_block_ex29", "zk_discrete_block", "cg_diff_ind_pressure"].includes(it.svgId) && window.SVG_DIAGRAMS[it.svgId] ? window.SVG_DIAGRAMS[it.svgId]() : ""}
              ${it.memoryHook ? `<div class="memory-hook">💡 ${it.memoryHook}</div>` : ""}

              ${(hasLayer2Explain || hasLayer2VarLab) ? `
                <div class="layer2-row">
                  ${hasLayer2Explain ? `
                    <details class="drawer">
                      <summary>📖 搞懂怎么做 · 原理推导与避坑解析</summary>
                      <div class="drawer-body">${it.explainHtml}</div>
                    </details>` : ""}
                  ${hasLayer2VarLab ? `
                    <details class="drawer drawer-lab" data-lab="${it.labId || ''}">
                      <summary>🔄 举一反三 · ${it.labId ? '交互式改数实验室 & 变式题' : '变式拓展'}</summary>
                      <div class="drawer-body">
                        ${it.variantsHtml || ""}
                        ${it.labId ? `<div class="lab-mount" data-lab-id="${it.labId}"></div>` : ""}
                      </div>
                    </details>` : ""}
                </div>` : ""}
            </div>
          </div>
        </article>`;
    }).join("")}</div>`;

    // Bind events
    body.querySelectorAll(".m-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id, rate = btn.dataset.rate;
        state.mastery[id] = state.mastery[id] === rate ? "unseen" : rate;
        if (state.mastery[id] === "mastered") delete state.wrongIds[id];
        saveState();
        renderSidebar();
        // update card class & button highlights in place for zero scroll jump
        const card = btn.closest(".q-card");
        card.className = `q-card status-${state.mastery[id]}${card.classList.contains("card-revealed") ? " card-revealed" : ""}`;
        card.querySelectorAll(".m-btn").forEach(b => {
          b.classList.remove("active-fuzzy", "active-mastered");
          if (state.mastery[id] === b.dataset.rate) b.classList.add("active-" + b.dataset.rate);
        });
      });
    });

    body.querySelectorAll("[data-reveal]").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".q-card");
        card.classList.add("card-revealed");
        card.querySelectorAll(".cloze").forEach(c => c.classList.add("revealed"));
      });
    });

    body.querySelectorAll(".cloze").forEach(cl => {
      cl.addEventListener("click", () => cl.classList.toggle("revealed"));
    });

    // Lazy mount interactive labs when details toggled open
    body.querySelectorAll(".drawer-lab").forEach(det => {
      det.addEventListener("toggle", () => {
        if (det.open) {
          const mount = det.querySelector(".lab-mount");
          if (mount && !mount.dataset.mounted) {
            const fn = window.INTERACTIVE_LABS[mount.dataset.labId];
            if (fn) {
              fn(mount);
              mount.dataset.mounted = "1";
            }
          }
        }
      });
    });
  }

  // --- MODE 2: Flashcard Active Recall Mode ---
  function initFlashcards(subj) {
    const base = subj.items.filter(it => {
      if (state.sectionFilter !== "all" && it.section !== state.sectionFilter) return false;
      if (state.fcOnlyUnmastered && state.mastery[it.id] === "mastered") return false;
      return true;
    });
    state.fcQueue = base.map(i => i.id);
    state.fcFlipped = false;
  }

  function renderFlashcardMode(subj) {
    if (!state.fcQueue.length) initFlashcards(subj);
    const subbar = document.getElementById("mode-subbar");
    subbar.innerHTML = `
      <div class="filter-bar">
        <button class="ctrl-btn ${state.fcOnlyUnmastered ? 'on' : ''}" id="fc-unm-btn">${state.fcOnlyUnmastered ? '🎯 仅背未牢记 (推荐)' : '📚 全部题目循环'}</button>
        <button class="ctrl-btn" id="fc-shuffle-btn">🔀 打乱顺序</button>
        <button class="ctrl-btn" id="fc-reset-btn">↻ 重新开始本轮</button>
      </div>
      <div class="section-pills">
        <button class="sec-pill ${state.sectionFilter === 'all' ? 'active' : ''}" data-sec="all">全部</button>
        ${subj.sections.map(sec => `<button class="sec-pill ${state.sectionFilter === sec.id ? 'active' : ''}" data-sec="${sec.id}">${sec.title}</button>`).join("")}
      </div>
    `;
    document.getElementById("fc-unm-btn").addEventListener("click", () => {
      state.fcOnlyUnmastered = !state.fcOnlyUnmastered; initFlashcards(subj); renderFlashcardMode(subj);
    });
    document.getElementById("fc-shuffle-btn").addEventListener("click", () => {
      state.fcQueue.sort(() => Math.random() - 0.5); state.fcFlipped = false; renderFlashcardMode(subj);
    });
    document.getElementById("fc-reset-btn").addEventListener("click", () => {
      initFlashcards(subj); renderFlashcardMode(subj);
    });
    subbar.querySelectorAll("[data-sec]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.sectionFilter = btn.dataset.sec; initFlashcards(subj); renderFlashcardMode(subj);
      });
    });

    const body = document.getElementById("mode-body");
    body.className = "";
    if (!state.fcQueue.length) {
      body.innerHTML = `<div class="fc-wrap"><div class="fc-card" style="text-align:center;justify-content:center;">
        <h2>🎉 本模块全部题目均已牢记！</h2>
        <p style="color:var(--text-muted)">太强了！可以切换为「全部题目循环」再巩固一遍，或去「真题自测」检验正确率！</p>
        <div><button class="ctrl-btn on" id="fc-all-again">开启全部题目巩固轮</button></div>
      </div></div>`;
      document.getElementById("fc-all-again").addEventListener("click", () => {
        state.fcOnlyUnmastered = false; initFlashcards(subj); renderFlashcardMode(subj);
      });
      return;
    }

    const curId = state.fcQueue[0];
    const it = subj.items.find(x => x.id === curId);
    const frontStem = state.fcFlipped ? formatCloze(it.questionHtml) : stripClozeForFront(it.questionHtml);

    body.innerHTML = `
      <div class="fc-wrap">
        <div class="fc-progress">
          <span>当前剩余队列：<strong>${state.fcQueue.length}</strong> 张闪卡</span>
          <span class="shortcut-hint">快捷键：<kbd>Space</kbd> 翻面 · <kbd>1</kbd> 重排 · <kbd>2</kbd> 模糊 · <kbd>3</kbd> 秒杀</span>
        </div>
        <div class="fc-card">
          <div>
            <div class="q-head">
              <div class="q-head-left">
                <span class="q-num">${it.num}</span>
                ${it.badge ? `<span class="q-badge">${it.badge}</span>` : ""}
              </div>
              <span style="font-size:12px;color:var(--text-muted)">先在脑子里回忆答案再翻面！</span>
            </div>
            <div class="q-stem" style="font-size:16.5px;">${frontStem}</div>
            ${renderImagesHtml(it.images)}
            ${(it.svgId === "zk_block_ex29" || it.svgId === "zk_discrete_block" || it.svgId === "cg_diff_ind_pressure") && window.SVG_DIAGRAMS[it.svgId] ? window.SVG_DIAGRAMS[it.svgId]() : ""}
            ${it.options ? `<div class="q-options">${it.options.map(o => `<div class="q-opt">${o}</div>`).join("")}</div>` : ""}

            ${state.fcFlipped ? `
              <div class="fc-answer">
                <div class="ans-header-row"><span class="ans-tag">标准答案</span></div>
                <div class="ans-body">${formatCloze(it.answerHtml)}</div>
                ${renderImagesHtml(it.answerImages)}
                ${it.svgId && !["zk_block_ex29", "zk_discrete_block", "cg_diff_ind_pressure"].includes(it.svgId) && window.SVG_DIAGRAMS[it.svgId] ? window.SVG_DIAGRAMS[it.svgId]() : ""}
                ${it.memoryHook ? `<div class="memory-hook">💡 ${it.memoryHook}</div>` : ""}
                ${it.explainHtml ? `<details class="drawer" style="margin-top:10px;"><summary>📖 查看详细解析</summary><div class="drawer-body">${it.explainHtml}</div></details>` : ""}
              </div>
            ` : ""}
          </div>

          <div class="fc-actions">
            ${!state.fcFlipped
              ? `<button class="fc-btn flip" id="fc-flip-btn">👀 翻面揭晓答案<span class="shortcut-hint"> (Space)</span></button>`
              : `
                <button class="fc-btn again" data-fc="again"><span class="shortcut-hint">1 · </span>没记住 (5张后重来)</button>
                <button class="fc-btn fuzzy" data-fc="fuzzy"><span class="shortcut-hint">2 · </span>模糊 (队尾重来)</button>
                <button class="fc-btn good" data-fc="good"><span class="shortcut-hint">3 · </span>已牢记 (移出本轮✓)</button>
              `}
          </div>
        </div>
      </div>
    `;

    const flipBtn = document.getElementById("fc-flip-btn");
    if (flipBtn) flipBtn.addEventListener("click", () => { state.fcFlipped = true; renderFlashcardMode(subj); });
    body.querySelectorAll("[data-fc]").forEach(btn => {
      btn.addEventListener("click", () => rateFlashcard(subj, btn.dataset.fc));
    });
  }

  function rateFlashcard(subj, action) {
    if (!state.fcQueue.length) return;
    const id = state.fcQueue.shift();
    if (action === "again") {
      state.mastery[id] = "fuzzy";
      const pos = Math.min(5, state.fcQueue.length);
      state.fcQueue.splice(pos, 0, id);
    } else if (action === "fuzzy") {
      state.mastery[id] = "fuzzy";
      state.fcQueue.push(id);
    } else if (action === "good") {
      state.mastery[id] = "mastered";
      delete state.wrongIds[id];
    }
    state.fcFlipped = false;
    saveState();
    renderSidebar();
    renderFlashcardMode(subj);
  }

  // --- MODE 3: Interactive Quiz & Wrong Book ---
  function initQuiz(subj) {
    let pool = subj.items.filter(i => ["single", "multi", "tf"].includes(i.qType));
    if (state.quizOnlyWrong) pool = pool.filter(i => state.wrongIds[i.id]);
    if (state.quizShuffled) pool = [...pool].sort(() => Math.random() - 0.5);
    state.quizItems = pool;
    state.quizAnswers = {};
    state.quizChecked = {};
  }

  function renderQuizMode(subj) {
    if (!state.quizItems.length && !state.quizOnlyWrong) initQuiz(subj);
    const totalObj = subj.items.filter(i => ["single", "multi", "tf"].includes(i.qType)).length;
    const wrongCnt = subj.items.filter(i => ["single", "multi", "tf"].includes(i.qType) && state.wrongIds[i.id]).length;

    const subbar = document.getElementById("mode-subbar");
    subbar.innerHTML = `
      <div class="filter-bar">
        <button class="ctrl-btn ${!state.quizOnlyWrong ? 'on' : ''}" id="q-all-btn">全部客观题 (${totalObj})</button>
        <button class="ctrl-btn ${state.quizOnlyWrong ? 'on' : ''}" id="q-wrong-btn">❌ 只刷错题本 (${wrongCnt})</button>
        <button class="ctrl-btn ${state.quizShuffled ? 'on' : ''}" id="q-shuf-btn">🔀 乱序抽测</button>
        <button class="ctrl-btn" id="q-reset-btn">↻ 重做本轮</button>
      </div>
    `;
    document.getElementById("q-all-btn").addEventListener("click", () => { state.quizOnlyWrong = false; initQuiz(subj); renderQuizMode(subj); });
    document.getElementById("q-wrong-btn").addEventListener("click", () => { state.quizOnlyWrong = true; initQuiz(subj); renderQuizMode(subj); });
    document.getElementById("q-shuf-btn").addEventListener("click", () => { state.quizShuffled = !state.quizShuffled; initQuiz(subj); renderQuizMode(subj); });
    document.getElementById("q-reset-btn").addEventListener("click", () => { initQuiz(subj); renderQuizMode(subj); });

    const body = document.getElementById("mode-body");
    body.className = "";

    if (!state.quizItems.length) {
      body.innerHTML = `<div class="q-card" style="text-align:center;padding:40px;color:var(--text-muted);">
        ${state.quizOnlyWrong ? "🎉 本科错题本已清空！太棒了！" : "本科目没有客观选择题，请使用「背题速览」或「闪卡盲背」攻克大题！"}
      </div>`;
      return;
    }

    const doneCount = Object.keys(state.quizChecked).length;
    let rightCount = 0;
    state.quizItems.forEach(it => {
      if (state.quizChecked[it.id] && isQuizCorrect(it, state.quizAnswers[it.id])) rightCount++;
    });

    body.innerHTML = `
      <div class="quiz-header">
        <div><strong>本轮进度：</strong>${doneCount} / ${state.quizItems.length} 题 &nbsp;|&nbsp; <strong style="color:#059669">答对 ${rightCount} 题</strong>${doneCount ? `（正确率 ${Math.round(rightCount / doneCount * 100)}%）` : ""}</div>
        <div style="font-size:12.5px;color:var(--text-muted)">答错自动加入错题本 · 答对自动移出错题本</div>
      </div>
      <div class="q-list">
        ${state.quizItems.map((it, idx) => {
          const checked = !!state.quizChecked[it.id];
          const chosen = state.quizAnswers[it.id];
          const opts = it.qType === "tf" ? ["√ 正确", "× 错误"] : it.options;
          const ok = checked && isQuizCorrect(it, chosen);
          return `
            <article class="q-card ${checked ? (ok ? 'status-mastered' : 'status-fuzzy') : ''}" data-qid="${it.id}">
              <div class="q-head">
                <div class="q-head-left">
                  <span class="q-num">第 ${idx + 1} 题 · ${it.num}</span>
                  ${it.qType === "multi" ? `<span class="q-badge">多选题</span>` : ""}
                  ${it.badge ? `<span class="q-badge">${it.badge}</span>` : ""}
                </div>
                ${checked ? `<strong style="color:${ok ? '#059669' : '#DC2626'}">${ok ? '✓ 回答正确！' : '✗ 答错了，正确：' + it.answer}</strong>` : ""}
              </div>
              <div class="q-stem">${it.questionHtml}</div>
              <div style="display:flex;flex-direction:column;gap:7px;">
                ${opts.map(opt => {
                  const key = opt.trim().charAt(0);
                  let cls = "";
                  if (it.qType === "multi") {
                    const arr = Array.isArray(chosen) ? chosen : [];
                    if (!checked && arr.includes(key)) cls = "selected";
                    if (checked) {
                      if (it.answer.includes(key)) cls = "correct";
                      else if (arr.includes(key)) cls = "wrong";
                    }
                  } else {
                    if (checked) {
                      if (it.answer === key) cls = "correct";
                      else if (chosen === key) cls = "wrong";
                    }
                  }
                  return `<button class="quiz-opt-btn ${cls}" data-q="${it.id}" data-val="${key}" ${checked ? 'disabled' : ''}>${opt}</button>`;
                }).join("")}
              </div>
              ${it.qType === "multi" && !checked ? `
                <div class="quiz-submit-row">
                  <button class="ctrl-btn on" data-submit-multi="${it.id}">提交本题多选答案</button>
                </div>` : ""}
              ${checked ? `
                ${it.memoryHook ? `<div class="memory-hook">💡 ${it.memoryHook}</div>` : ""}
                ${it.explainHtml ? `<div style="margin-top:8px;font-size:13px;color:var(--text-sub)">${it.explainHtml}</div>` : ""}
              ` : ""}
            </article>`;
        }).join("")}
      </div>
    `;

    body.querySelectorAll(".quiz-opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.q, val = btn.dataset.val;
        const it = state.quizItems.find(x => x.id === id);
        if (it.qType === "multi") {
          const cur = Array.isArray(state.quizAnswers[id]) ? [...state.quizAnswers[id]] : [];
          const i = cur.indexOf(val);
          if (i >= 0) cur.splice(i, 1); else cur.push(val);
          state.quizAnswers[id] = cur.sort();
          renderQuizMode(subj);
        } else {
          state.quizAnswers[id] = val;
          gradeQuizItem(subj, it);
        }
      });
    });

    body.querySelectorAll("[data-submit-multi]").forEach(btn => {
      btn.addEventListener("click", () => {
        const it = state.quizItems.find(x => x.id === btn.dataset.submitMulti);
        gradeQuizItem(subj, it);
      });
    });
  }

  function isQuizCorrect(it, chosen) {
    if (it.qType === "multi") {
      const s = (Array.isArray(chosen) ? chosen : []).sort().join("");
      return s === it.answer.split("").sort().join("");
    }
    return chosen === it.answer;
  }

  function gradeQuizItem(subj, it) {
    state.quizChecked[it.id] = true;
    const ok = isQuizCorrect(it, state.quizAnswers[it.id]);
    if (ok) {
      delete state.wrongIds[it.id];
      if (!state.mastery[it.id] || state.mastery[it.id] === "unseen") state.mastery[it.id] = "mastered";
    } else {
      state.wrongIds[it.id] = true;
      state.mastery[it.id] = "fuzzy";
    }
    saveState();
    renderSidebar();
    renderQuizMode(subj);
  }

  // --- MODE 4: 10-Minute Cheat Sheet ---
  function renderCheatSheetMode(subj) {
    const subbar = document.getElementById("mode-subbar");
    subbar.innerHTML = `
      <div class="filter-bar">
        <span style="font-size:13px;color:var(--text-muted)">⚡ 专为进考场前 10 分钟快速扫一眼设计：必背公式 + 易错雷区 + 高频秒杀表</span>
        <button class="ctrl-btn on" id="print-cs-btn">🖨️ 打印 / 导出 PDF 速记单</button>
      </div>
    `;
    document.getElementById("print-cs-btn").addEventListener("click", () => window.print());

    const cs = subj.cheatSheet;
    const body = document.getElementById("mode-body");
    body.className = "";
    body.innerHTML = `
      <div class="section-heading" style="margin-top:8px;">📐 必背核心公式与代码模板</div>
      <div class="cs-grid">
        ${cs.formulas.map(f => `
          <div class="cs-card">
            <div class="cs-card-title">${f.title}</div>
            <div class="cs-formula">${f.formulaHtml}</div>
            <div class="cs-note">${f.note}</div>
          </div>`).join("")}
      </div>

      <div class="section-heading">⚠️ 考场防踩坑指南（最容易丢分的细节）</div>
      <div class="q-card" style="border-left:4px solid #EF4444;">
        <ol class="ans-list" style="margin:0;">
          ${cs.traps.map(t => `<li style="margin:6px 0;">${t}</li>`).join("")}
        </ol>
      </div>

      <div class="section-heading">⚡ 极速一问一答秒杀表</div>
      <div class="cs-pairs">
        ${cs.quickPairs.map(p => `
          <div class="cs-pair-row">
            <div class="cs-pair-q">${p.q}</div>
            <div class="cs-pair-a">${p.a}</div>
          </div>`).join("")}
      </div>
    `;
  }

  // --- MODE 5: Original Teacher File Direct Viewer & Download ---
  function renderOriginalMode(subj) {
    const orig = window.EXAM_ORIGINALS && window.EXAM_ORIGINALS[subj.id];
    const subbar = document.getElementById("mode-subbar");
    const body = document.getElementById("mode-body");
    body.className = "";

    if (!orig || !orig.files || !orig.files.length) {
      subbar.innerHTML = "";
      body.innerHTML = `<div class="q-card" style="text-align:center;padding:36px;color:var(--text-muted)">暂无原文件数据</div>`;
      return;
    }

    const file = orig.files[0];
    const photos = orig.photos || [];
    const typeLabel = file.type === "pptx" ? "PPTX 课件" : (file.type === "docx" ? "DOCX 文档" : "PDF 文档");
    const typeIcon = file.type === "pptx" ? "📊" : (file.type === "docx" ? "📝" : "📕");

    // Build unified items list according to subTab (for MATLAB with doc + 6 photos)
    let displayPages = [];
    if (state.origSubTab !== "photos") {
      file.pages.forEach((src, i) => {
        displayPages.push({ src, label: `${file.title} · 第 ${i + 1} / ${file.pageCount} 页`, isPhoto: false });
      });
    }
    if (photos.length && state.origSubTab !== "doc") {
      photos.forEach((ph, i) => {
        displayPages.push({ src: ph.src, label: ph.caption, downloadSrc: ph.src, downloadName: `MATLAB_${ph.caption.split('：')[1]?.split('（')[0] || (i + 1)}.jpg`, size: ph.size, isPhoto: true });
      });
    }
    if (state.origPage > displayPages.length) state.origPage = 1;
    if (state.origPage < 1) state.origPage = 1;

    subbar.innerHTML = `
      <div class="orig-header-card">
        <div class="orig-file-info">
          <div class="orig-file-title">${typeIcon} ${file.title}</div>
          <div class="orig-file-meta">
            <span>${typeLabel} · ${file.size} · 共 ${file.pageCount} 页${photos.length ? ` + ${photos.length} 张课堂代码原图` : ""}</span>
            <span>点击任意页面可全屏放大查看</span>
          </div>
        </div>
        <div class="orig-file-actions">
          <a class="ctrl-btn on orig-dl-btn" href="${file.src}" download="${file.downloadName}">⬇️ 下载原文件</a>
          ${file.type === "pdf" ? `<a class="ctrl-btn orig-dl-btn" href="${file.src}" target="_blank" rel="noopener">🔗 浏览器直开PDF</a>` : ""}
          <button class="ctrl-btn" id="orig-back-recite">✨ 切回优化排版</button>
        </div>
      </div>
      <div class="filter-bar">
        <div class="filter-actions">
          <button class="ctrl-btn ${state.origView === 'scroll' ? 'on' : ''}" data-ov="scroll">📜 连续滚动 (${displayPages.length}页)</button>
          <button class="ctrl-btn ${state.origView === 'single' ? 'on' : ''}" data-ov="single">📖 单页翻阅</button>
        </div>
        ${photos.length ? `
          <div class="section-pills" style="margin-top:4px;width:100%;">
            <button class="sec-pill ${state.origSubTab === 'all' ? 'active' : ''}" data-ost="all">全部 (${file.pageCount + photos.length})</button>
            <button class="sec-pill ${state.origSubTab === 'doc' ? 'active' : ''}" data-ost="doc">📝 ${file.title} (${file.pageCount}页)</button>
            <button class="sec-pill ${state.origSubTab === 'photos' ? 'active' : ''}" data-ost="photos">📷 课堂实拍代码 (${photos.length}张)</button>
          </div>` : ""}
      </div>
    `;

    document.getElementById("orig-back-recite").addEventListener("click", () => {
      state.mode = "recite"; renderSubject();
    });
    subbar.querySelectorAll("[data-ov]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.origView = btn.dataset.ov;
        renderOriginalMode(subj);
      });
    });
    subbar.querySelectorAll("[data-ost]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.origSubTab = btn.dataset.ost;
        state.origPage = 1;
        renderOriginalMode(subj);
      });
    });

    if (state.origView === "single") {
      const ratioClass =
        (file.type === "pptx" && subj.id === "gongkong") ? "ratio-16-9" :
        (file.type === "pptx" || state.origSubTab === "photos") ? "ratio-4-3" :
        "ratio-a4";
      const cur = displayPages[state.origPage - 1];
      body.innerHTML = `
        <div class="orig-pager">
          <button type="button" class="ctrl-btn" id="orig-prev">← 上一页</button>
          <select class="lab-inp" id="orig-jump" aria-label="跳转页码">
            ${displayPages.map((p, idx) => `<option value="${idx + 1}" ${idx + 1 === state.origPage ? 'selected' : ''}>第 ${idx + 1} / ${displayPages.length} 页</option>`).join("")}
          </select>
          <button type="button" class="ctrl-btn" id="orig-next">下一页 →</button>
        </div>
        <div class="orig-page-card">
          <div class="orig-page-cap">
            <span class="orig-page-cap-text" id="orig-cap-text">${cur.label}</span>
            <a class="orig-mini-dl" id="orig-cap-dl" style="display:none" href="#" download=""></a>
          </div>
          <figure class="img-fig orig-single-stage ${ratioClass}">
            <img id="orig-stage-img" src="${cur.src}" alt="${cur.label}">
          </figure>
        </div>
        <div class="orig-pager" style="margin-top:12px;">
          <button type="button" class="ctrl-btn" id="orig-prev-b">← 上一页</button>
          <span id="orig-counter-b" style="font-size:13px;color:var(--text-muted)">${state.origPage} / ${displayPages.length}</span>
          <button type="button" class="ctrl-btn" id="orig-next-b">下一页 →</button>
        </div>
      `;

      const prevTop = document.getElementById("orig-prev");
      const nextTop = document.getElementById("orig-next");
      const prevBot = document.getElementById("orig-prev-b");
      const nextBot = document.getElementById("orig-next-b");
      const jumpSel = document.getElementById("orig-jump");
      const capText = document.getElementById("orig-cap-text");
      const capDl = document.getElementById("orig-cap-dl");
      const stageImg = document.getElementById("orig-stage-img");
      const counterBot = document.getElementById("orig-counter-b");
      const preloaded = new Set();

      const preloadNeighbors = idx => {
        [idx - 1, idx + 1].forEach(j => {
          if (j >= 0 && j < displayPages.length) {
            const url = displayPages[j].src;
            if (!preloaded.has(url)) {
              preloaded.add(url);
              const im = new Image();
              im.src = url;
            }
          }
        });
      };

      const applyPage = n => {
        state.origPage = Math.max(1, Math.min(displayPages.length, n));
        const item = displayPages[state.origPage - 1];
        if (stageImg.getAttribute("src") !== item.src) {
          stageImg.src = item.src;
        }
        stageImg.alt = item.label;
        capText.textContent = item.label;
        if (item.downloadSrc) {
          capDl.style.display = "";
          capDl.href = item.downloadSrc;
          capDl.setAttribute("download", item.downloadName);
          capDl.textContent = `⬇️ 下载此图 (${item.size})`;
        } else {
          capDl.style.display = "none";
        }
        jumpSel.value = String(state.origPage);
        counterBot.textContent = `${state.origPage} / ${displayPages.length}`;
        const atStart = state.origPage <= 1;
        const atEnd = state.origPage >= displayPages.length;
        prevTop.disabled = atStart;
        prevBot.disabled = atStart;
        nextTop.disabled = atEnd;
        nextBot.disabled = atEnd;
        preloadNeighbors(state.origPage - 1);
      };

      applyPage(state.origPage);

      prevTop.addEventListener("click", e => { e.preventDefault(); applyPage(state.origPage - 1); });
      nextTop.addEventListener("click", e => { e.preventDefault(); applyPage(state.origPage + 1); });
      prevBot.addEventListener("click", e => { e.preventDefault(); applyPage(state.origPage - 1); });
      nextBot.addEventListener("click", e => { e.preventDefault(); applyPage(state.origPage + 1); });
      jumpSel.addEventListener("change", e => applyPage(+e.target.value));
    } else {
      body.innerHTML = `
        <div class="orig-pages-list">
          ${displayPages.map((p, idx) => `
            <div class="orig-page-card">
              <div class="orig-page-cap">
                <span>${p.label}</span>
                ${p.downloadSrc ? `<a class="orig-mini-dl" href="${p.downloadSrc}" download="${p.downloadName}">⬇️ 下载原图 (${p.size})</a>` : `<span style="font-size:11.5px;color:var(--text-muted)">#${idx + 1}</span>`}
              </div>
              <figure class="img-fig orig-page-fig">
                <img src="${p.src}" alt="${p.label}" loading="${idx < 2 ? 'eager' : 'lazy'}">
              </figure>
            </div>`).join("")}
        </div>
      `;
    }
  }

  // --- Master Render ---
  function renderAll() {
    renderSidebar();
    if (state.view === "overview") renderOverview();
    else renderSubject();
    updateMobileFab();
  }

  // --- Keyboard Shortcuts ---
  document.addEventListener("keydown", e => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (state.view === "overview") return;
    const subj = window.EXAM_DATA[state.view];
    if (state.mode === "recite" && e.code === "Space") {
      e.preventDefault();
      state.hideAnswers = !state.hideAnswers;
      renderReciteMode(subj);
    } else if (state.mode === "flashcard") {
      if (e.code === "Space") {
        e.preventDefault();
        state.fcFlipped = !state.fcFlipped;
        renderFlashcardMode(subj);
      } else if (state.fcFlipped && e.key === "1") rateFlashcard(subj, "again");
      else if (state.fcFlipped && e.key === "2") rateFlashcard(subj, "fuzzy");
      else if (state.fcFlipped && e.key === "3") rateFlashcard(subj, "good");
    }
  });

  // --- Global UI Wiring ---
  window.addEventListener("DOMContentLoaded", () => {
    loadState();

    const closeSidebar = () => {
      document.getElementById("sidebar").classList.remove("open");
      document.getElementById("sidebar-backdrop").classList.remove("open");
    };
    document.getElementById("nav-overview").addEventListener("click", () => {
      state.view = "overview";
      renderAll();
      closeSidebar();
    });

    const toggleDark = () => {
      state.dark = !state.dark;
      document.body.classList.toggle("dark", state.dark);
      saveState();
      renderSidebar();
    };
    document.getElementById("theme-toggle").addEventListener("click", toggleDark);
    document.getElementById("mobile-theme").addEventListener("click", toggleDark);
    document.getElementById("mobile-menu").addEventListener("click", () => {
      const sb = document.getElementById("sidebar");
      const bd = document.getElementById("sidebar-backdrop");
      const willOpen = !sb.classList.contains("open");
      sb.classList.toggle("open", willOpen);
      bd.classList.toggle("open", willOpen);
    });
    document.getElementById("sidebar-backdrop").addEventListener("click", closeSidebar);

    document.getElementById("mobile-hide-fab").addEventListener("click", () => {
      if (state.view === "overview" || state.mode !== "recite") return;
      const subj = window.EXAM_DATA[state.view];
      state.hideAnswers = !state.hideAnswers;
      const body = document.getElementById("mode-body");
      if (body) body.className = state.hideAnswers ? "hide-answers" : "";
      const btn = document.getElementById("toggle-hide-btn");
      if (btn) {
        btn.classList.toggle("on", state.hideAnswers);
        btn.innerHTML = state.hideAnswers
          ? '👁 显示全部答案<span class="shortcut-hint"> (Space)</span>'
          : '🙈 遮盖背诵模式<span class="shortcut-hint"> (Space)</span>';
      }
      if (!state.hideAnswers && body) {
        body.querySelectorAll(".card-revealed").forEach(c => c.classList.remove("card-revealed"));
        body.querySelectorAll(".cloze.revealed").forEach(c => c.classList.remove("revealed"));
      }
      updateMobileFab();
    });

    // Backup / Reset progress
    document.getElementById("export-progress").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ mastery: state.mastery, wrongIds: state.wrongIds }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "期末复习进度备份.json";
      a.click();
    });
    document.getElementById("reset-progress").addEventListener("click", () => {
      if (confirm("确定要清空所有科目的背诵掌握度与错题本记录吗？")) {
        state.mastery = {}; state.wrongIds = {};
        saveState(); renderAll();
      }
    });

    // Image Lightbox click handler
    const lb = document.getElementById("lightbox");
    const lbImg = lb.querySelector("img");
    document.body.addEventListener("click", e => {
      if (e.target.matches(".img-fig img")) {
        lbImg.src = e.target.src;
        lb.classList.add("open");
      }
    });
    lb.addEventListener("click", () => lb.classList.remove("open"));

    renderAll();

    // Update countdown every 60s
    setInterval(() => {
      const cdEl = document.getElementById("live-countdown");
      if (cdEl) {
        const cd = getCountdownText(cdEl.dataset.start, cdEl.dataset.end);
        const big = cdEl.querySelector(".countdown-big");
        if (big) big.textContent = cd.text;
      }
    }, 60000);
  });
})();
