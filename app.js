// IELTS 6.5/7.0 冲刺工作台（英华 OSSD 高二专属定制版）主逻辑
(function () {
  const STORAGE_KEY = "ielts_ossd_boost_v1";

  const todayStr = () => new Date().toISOString().slice(0, 10);

  const defaultState = () => ({
    activePage: "dashboard",
    subTabs: {
      reading: "simulator",
      listening: "distractor",
      writing: "clinic"
    },
    streakDays: 1,
    lastActiveDate: todayStr(),
    dailyDoneByDate: {},
    stats: {
      readingCorrect: 0,
      readingTotal: 0,
      synonymMatched: 0,
      listeningCorrect: 0,
      listeningTotal: 0,
      writingClinicDone: 0
    },
    wrongBook: [],
    savedEssays: [],
    aiConfig: {
      baseUrl: "https://api.deepseek.com/v1",
      apiKey: "",
      model: "deepseek-chat"
    },
    ttsRate: 1.0,
    ttsLangPref: "en-GB"
  });

  let state = loadState();

  // Runtime transient UI states
  let ui = {
    selectedPassageIdx: 0,
    passageAnswers: {},
    passageSubmitted: false,
    highlightMode: false,

    synonymSetIdx: 0,
    synonymMode: "game", // "game" | "table"
    selectedLeftIdx: null,
    matchedIndices: [],
    wrongPairFlash: false,

    xrayStates: {}, // { sx1: { showXray: false, selectedOpt: null } }
    tfngStates: {}, // { tf1: selectedVal }

    distractorAnswers: {},
    distractorSubmitted: {},
    distractorShowScript: {},

    dictSetIdx: 0,
    dictInputs: {},
    dictChecked: {},

    p4Inputs: {},
    p4Submitted: false,
    p4ShowScript: false,

    writingClinicStates: {},
    selectedPromptIdx: 0,
    essayDraft: "",
    essayShowModel: false,
    essayDiagnostic: null,
    aiGradingLoading: false,
    aiGradingResult: "",

    speakingIdx: 0,
    audioUrl: null,
    isRecording: false,

    wrongFilter: "all",
    hideWrongAnswers: true
  };

  let timerInterval = null;
  let timerSecondsLeft = 15 * 60;
  let timerRunning = false;

  let mediaRecorder = null;
  let recordedChunks = [];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = Object.assign(defaultState(), parsed);
      merged.stats = Object.assign(defaultState().stats, parsed.stats || {});
      merged.subTabs = Object.assign(defaultState().subTabs, parsed.subTabs || {});
      merged.aiConfig = Object.assign(defaultState().aiConfig, parsed.aiConfig || {});
      updateStreak(merged);
      return merged;
    } catch (e) {
      return defaultState();
    }
  }

  function updateStreak(st) {
    const today = todayStr();
    if (st.lastActiveDate === today) return;
    const prev = new Date(st.lastActiveDate + "T00:00:00");
    const curr = new Date(today + "T00:00:00");
    const diffDays = Math.round((curr - prev) / (1000 * 3600 * 24));
    if (diffDays === 1) {
      st.streakDays = (st.streakDays || 1) + 1;
    } else if (diffDays > 1) {
      st.streakDays = 1;
    }
    st.lastActiveDate = today;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Save state warning:", e);
    }
    updateSidebarBadges();
  }

  function addWrongItem(item) {
    // Avoid exact duplicate prompt
    const exists = state.wrongBook.find((w) => w.prompt === item.prompt);
    if (exists) {
      exists.mastered = false;
      exists.myAnswer = item.myAnswer;
      exists.addedAt = todayStr();
    } else {
      state.wrongBook.unshift({
        id: "wb_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        category: item.category,
        prompt: item.prompt,
        myAnswer: item.myAnswer || "未作答",
        rightAnswer: item.rightAnswer,
        note: item.note || "",
        addedAt: todayStr(),
        mastered: false
      });
    }
    saveState();
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== Speech Synthesis (TTS) ====================
  function speakText(text) {
    if (!("speechSynthesis" in window)) {
      alert("当前浏览器不支持语音合成，建议使用 Chrome / Edge / Safari 浏览器打开。");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = Number(state.ttsRate) || 1.0;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang === state.ttsLangPref) ||
      voices.find((v) => v.lang && v.lang.startsWith("en"));
    if (preferred) {
      utter.voice = preferred;
      utter.lang = preferred.lang;
    } else {
      utter.lang = state.ttsLangPref || "en-GB";
    }
    window.speechSynthesis.speak(utter);
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  // ==================== Timer Helper ====================
  function resetTimer(minutes) {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSecondsLeft = minutes * 60;
    updateTimerDisplay();
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      updateTimerDisplay();
    } else {
      timerRunning = true;
      updateTimerDisplay();
      timerInterval = setInterval(() => {
        if (timerSecondsLeft > 0) {
          timerSecondsLeft--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          updateTimerDisplay();
          alert("⏰ 限时时间到！请立即停笔提交答案，模拟真实雅思机考节奏。");
        }
      }, 1000);
    }
  }

  function formatSeconds(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerDisplay() {
    const el = document.getElementById("active-timer-pill");
    const btn = document.getElementById("active-timer-btn");
    if (el) {
      el.textContent = "⏱ " + formatSeconds(timerSecondsLeft);
      el.classList.toggle("running", timerRunning);
    }
    if (btn) {
      btn.textContent = timerRunning ? "暂停计时" : "开始限时";
    }
  }

  // ==================== Navigation ====================
  window.navigateTo = function (page, subTab) {
    stopSpeech();
    clearInterval(timerInterval);
    timerRunning = false;
    state.activePage = page;
    if (subTab && state.subTabs[page] !== undefined) {
      state.subTabs[page] = subTab;
    }
    if (page === "reading" && state.subTabs.reading === "simulator") {
      const p = window.READING_DATA.passages[ui.selectedPassageIdx];
      timerSecondsLeft = (p ? p.recommendedMinutes : 15) * 60;
    } else if (page === "writing" && state.subTabs.writing === "essay") {
      timerSecondsLeft = 40 * 60;
    } else if (page === "speaking") {
      timerSecondsLeft = 120;
    }
    saveState();
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.page === page);
    });
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.remove("open");
    renderMain();
  };

  function updateSidebarBadges() {
    const streakEl = document.getElementById("streak-count");
    if (streakEl) streakEl.textContent = `${state.streakDays} 天`;
    const wbCountEl = document.getElementById("wrongbook-badge");
    const unmastered = state.wrongBook.filter((x) => !x.mastered).length;
    if (wbCountEl) wbCountEl.textContent = unmastered > 0 ? `${unmastered}待复习` : "0";
  }

  // ==================== Render Dispatcher ====================
  function renderMain() {
    const container = document.getElementById("main-content");
    if (!container) return;
    updateSidebarBadges();

    switch (state.activePage) {
      case "dashboard":
        container.innerHTML = renderDashboard();
        break;
      case "reading":
        container.innerHTML = renderReading();
        attachPassageHighlightEvents();
        break;
      case "listening":
        container.innerHTML = renderListening();
        break;
      case "writing":
        container.innerHTML = renderWriting();
        break;
      case "speaking":
        container.innerHTML = renderSpeaking();
        break;
      case "wrongbook":
        container.innerHTML = renderWrongBook();
        break;
      case "settings":
        container.innerHTML = renderSettings();
        break;
      default:
        container.innerHTML = renderDashboard();
    }
  }

  // ==================== 1. DASHBOARD ====================
  function renderDashboard() {
    const today = todayStr();
    const todayDone = state.dailyDoneByDate[today] || {};
    const checklist = window.PLAN_SPEAKING_DATA.dailyChecklist;
    const doneCount = checklist.filter((t) => todayDone[t.id]).length;
    const pct = Math.round((doneCount / checklist.length) * 100);

    const readAcc = state.stats.readingTotal
      ? Math.round((state.stats.readingCorrect / state.stats.readingTotal) * 100)
      : 0;
    const listAcc = state.stats.listeningTotal
      ? Math.round((state.stats.listeningCorrect / state.stats.listeningTotal) * 100)
      : 0;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">英华 OSSD 高二 · 雅思 5.5 → 6.5/7.0 靶向提分驾驶舱</h1>
          <p class="page-subtitle">精准对齐加拿大本科录取要求（总分 6.5+ / 单项不低于 6.0），把 75% 精力聚焦在最高回报弱项【阅读 4.5 & 听力 5.5】</p>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-primary" onclick="navigateTo('reading', 'simulator')">🚀 立即开始今日阅读攻坚</button>
        </div>
      </div>

      <div class="callout danger">
        <strong>🎯 学情核心诊断：</strong> 目前总分 <strong>5.5</strong>（听力 5.5 / <strong style="text-decoration:underline;">阅读 4.5</strong> / 写作 5.5 / 口语 6.0）。口语 6.0 证明孩子在英华 OSSD 全英课堂具备良好的语感与表达自信！目前最大的拦路虎是 <strong>阅读 4.5（约对 13-15 题）</strong> —— 不仅拉低总分，更卡在加拿大名校「单项不低于 6.0（阅读需对 23 题以上，冲 6.5 需对 27 题）」红线之下。只要把阅读拉到 6.5、听力拉到 7.0、写作稳住 6.0，总分即可稳上 <strong>6.5~7.0</strong>！
      </div>

      <div class="grid-4" style="margin-bottom: 20px;">
        <div class="card">
          <div style="font-size:12.5px; color:var(--text-muted); font-weight:600;">头号攻坚 · 阅读 (4.5 → 6.5+)</div>
          <div style="font-size:26px; font-weight:800; color:var(--danger); margin:6px 0;">${state.stats.readingTotal ? readAcc + "%" : "待刷题"}</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">累计精练 ${state.stats.readingTotal} 题 · 同义替换 ${state.stats.synonymMatched} 组</div>
        </div>
        <div class="card">
          <div style="font-size:12.5px; color:var(--text-muted); font-weight:600;">提分引擎 · 听力 (5.5 → 7.0)</div>
          <div style="font-size:26px; font-weight:800; color:var(--warning); margin:6px 0;">${state.stats.listeningTotal ? listAcc + "%" : "待听写"}</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">累计精听拼写 ${state.stats.listeningTotal} 题</div>
        </div>
        <div class="card">
          <div style="font-size:12.5px; color:var(--text-muted); font-weight:600;">破6保底 · 写作 (5.5 → 6.5)</div>
          <div style="font-size:26px; font-weight:800; color:var(--primary); margin:6px 0;">${state.stats.writingClinicDone} 句 / ${state.savedEssays.length} 篇</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">已完成学术病句升级与作文存档</div>
        </div>
        <div class="card">
          <div style="font-size:12.5px; color:var(--text-muted); font-weight:600;">待消灭错题 & 生词</div>
          <div style="font-size:26px; font-weight:800; color:var(--purple); margin:6px 0;">${state.wrongBook.filter((x) => !x.mastered).length} 条</div>
          <div style="font-size:12.5px; color:var(--text-secondary);"><a href="javascript:void(0)" onclick="navigateTo('wrongbook')" style="color:var(--primary); font-weight:600;">进入错题本复习 →</a></div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom: 20px;">
        <div class="card">
          <div class="card-title">
            <span>📅 OSSD 高二平日 60 分钟靶向打卡清单</span>
            <span class="badge badge-blue">今日进度 ${pct}%</span>
          </div>
          <div class="progress-track" style="margin-bottom: 14px;">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          ${checklist
            .map(
              (item) => `
            <div class="task-item ${todayDone[item.id] ? "done" : ""}">
              <input type="checkbox" style="margin-top:4px; transform:scale(1.2); cursor:pointer;"
                ${todayDone[item.id] ? "checked" : ""}
                onchange="toggleDailyTask('${item.id}')" />
              <div style="flex:1;">
                <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                  <span class="task-label" style="font-weight:700; font-size:14px;">${escapeHtml(item.title)}</span>
                  <span class="badge badge-amber">${escapeHtml(item.weight)}</span>
                </div>
                <div style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">${escapeHtml(item.desc)}</div>
              </div>
              <button class="btn btn-outline btn-sm" onclick="navigateTo('${item.module}')">去完成</button>
            </div>
          `
            )
            .join("")}
        </div>

        <div style="display:flex; flex-direction:column; gap:16px;">
          <div class="card">
            <div class="card-title">📈 两阶段科学提分路径拆解</div>
            ${window.PLAN_SPEAKING_DATA.scorePathways
              .map(
                (p, i) => `
              <div style="padding:12px; border-radius:10px; background:${i === 0 ? "var(--primary-soft)" : "var(--success-soft)"}; margin-bottom:10px;">
                <div style="font-weight:700; font-size:14px; color:${i === 0 ? "var(--primary-hover)" : "#065f46"};">${escapeHtml(p.target)}</div>
                <div style="font-size:13px; font-weight:700; margin:4px 0;">${escapeHtml(p.breakdown)}</div>
                <div style="font-size:12.5px; color:var(--text-secondary);">${escapeHtml(p.focus)}</div>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="card">
            <div class="card-title">🍁 加拿大主流名校雅思直录硬指标参考</div>
            <div style="overflow-x:auto;">
              <table class="uni-table">
                <thead>
                  <tr><th>目标院校</th><th>总分</th><th>单项红线</th><th>OSSD 申请贴士</th></tr>
                </thead>
                <tbody>
                  ${window.PLAN_SPEAKING_DATA.canadianUniversities
                    .map(
                      (u) => `
                    <tr>
                      <td style="font-weight:700;">${escapeHtml(u.name)}</td>
                      <td><span class="badge badge-blue">${u.overall}</span></td>
                      <td style="color:var(--danger); font-weight:600;">${escapeHtml(u.minBand)}</td>
                      <td style="font-size:12px; color:var(--text-secondary);">${escapeHtml(u.note)}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  window.toggleDailyTask = function (taskId) {
    const today = todayStr();
    if (!state.dailyDoneByDate[today]) state.dailyDoneByDate[today] = {};
    state.dailyDoneByDate[today][taskId] = !state.dailyDoneByDate[today][taskId];
    saveState();
    renderMain();
  };

  // ==================== 2. READING MODULE ====================
  function renderReading() {
    const tab = state.subTabs.reading || "simulator";
    return `
      <div class="page-header">
        <div>
          <span class="badge badge-red" style="margin-bottom:6px;">第一优先级 · 当前 4.5 → 目标 6.5/7.0</span>
          <h1 class="page-title">阅读靶向突破训练营</h1>
          <p class="page-subtitle">专治「找原词找不到、长难句读不懂、FALSE 与 NOT GIVEN 乱猜、时间不够用」四大痛点</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${tab === "simulator" ? "active" : ""}" onclick="navigateTo('reading','simulator')">🖥 仿真机考分屏限时练 (${window.READING_DATA.passages.length}篇)</button>
        <button class="tab-btn ${tab === "synonyms" ? "active" : ""}" onclick="navigateTo('reading','synonyms')">🔗 剑雅同义替换特训 (40组核心)</button>
        <button class="tab-btn ${tab === "xray" ? "active" : ""}" onclick="navigateTo('reading','xray')">🔬 长难句 X 光秒抓主干</button>
        <button class="tab-btn ${tab === "tfng" ? "active" : ""}" onclick="navigateTo('reading','tfng')">⚖️ T / F / NG 逻辑断案室</button>
      </div>

      ${tab === "simulator" ? renderReadingSimulator() : ""}
      ${tab === "synonyms" ? renderReadingSynonyms() : ""}
      ${tab === "xray" ? renderReadingXray() : ""}
      ${tab === "tfng" ? renderReadingTfng() : ""}
    `;
  }

  function renderReadingSimulator() {
    const passages = window.READING_DATA.passages;
    const p = passages[ui.selectedPassageIdx] || passages[0];

    let correctCount = 0;
    if (ui.passageSubmitted) {
      p.questions.forEach((q) => {
        const userAns = (ui.passageAnswers[q.id] || "").trim().toLowerCase();
        if (userAns === q.answer.trim().toLowerCase()) correctCount++;
      });
    }

    return `
      <div class="card" style="margin-bottom: 16px; padding: 14px 18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <label style="font-weight:700; font-size:14px;">选择训练篇章：</label>
            <select class="input-text" onchange="selectPassage(this.value)">
              ${passages
                .map(
                  (item, idx) =>
                    `<option value="${idx}" ${idx === ui.selectedPassageIdx ? "selected" : ""}>${escapeHtml(item.level)} — ${escapeHtml(item.title)}</option>`
                )
                .join("")}
            </select>
            <button class="btn ${ui.highlightMode ? "btn-primary" : "btn-outline"} btn-sm" onclick="toggleHighlightMode()">
              🖍 ${ui.highlightMode ? "荧光笔已开启(划选左文即高亮)" : "开启机考荧光笔"}
            </button>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span id="active-timer-pill" class="timer-pill ${timerRunning ? "running" : ""}">⏱ ${formatSeconds(timerSecondsLeft)}</span>
            <button id="active-timer-btn" class="btn btn-outline btn-sm" onclick="toggleReadingTimer()">${timerRunning ? "暂停计时" : "开始限时"}</button>
            <button class="btn btn-outline btn-sm" onclick="resetReadingTimer(${p.recommendedMinutes})">重置 ${p.recommendedMinutes}m</button>
          </div>
        </div>
      </div>

      ${
        ui.passageSubmitted
          ? `<div class="callout ${correctCount >= 5 ? "success" : "warn"}">
              <strong>📊 本篇得分：${correctCount} / ${p.questions.length}</strong>
              （折算单篇阅读水平约 <strong>Band ${correctCount === 6 ? "7.5+" : correctCount === 5 ? "6.5-7.0" : correctCount === 4 ? "6.0" : "5.0-5.5"}</strong>）。
              错题已自动加入【错题与同义词本】！请点击每道题下方的 <strong>「📍 定位原文绿色证据句」</strong> 核对同义替换。
            </div>`
          : `<div class="callout">
              <strong>💡 机考做题铁律（改掉4.5分习惯）：</strong> 先看右侧第1题划出定位词 → 回左侧按段落顺序扫读 → 找到同义替换句再选答案！切勿先花10分钟把左文从头翻译到尾。
            </div>`
      }

      <div class="reading-simulator">
        <div class="passage-pane" id="passage-text-pane">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span class="badge badge-blue">${escapeHtml(p.topicTag)}</span>
            <span style="font-size:12.5px; color:var(--text-muted);">建议用时：${p.recommendedMinutes} 分钟</span>
          </div>
          <h2 style="font-size:20px; font-weight:800; margin-bottom:16px; line-height:1.35;">${escapeHtml(p.title)}</h2>
          ${p.paragraphs
            .map(
              (para) => `
            <p>
              <strong style="color:var(--primary); margin-right:6px;">[${para.label}]</strong>
              ${para.sentences
                .map((s) => `<span id="${s.id}" class="passage-sentence">${escapeHtml(s.text)} </span>`)
                .join("")}
            </p>
          `
            )
            .join("")}
        </div>

        <div class="questions-pane">
          <h3 style="font-size:16px; font-weight:700; margin-bottom:14px;">Questions 1–${p.questions.length}</h3>
          ${p.questions
            .map((q) => {
              const userVal = ui.passageAnswers[q.id] || "";
              const isRight =
                ui.passageSubmitted &&
                userVal.trim().toLowerCase() === q.answer.trim().toLowerCase();

              return `
              <div style="padding-bottom:16px; margin-bottom:16px; border-bottom:1px solid var(--border);">
                <div style="font-weight:600; font-size:14.5px; margin-bottom:8px;">${escapeHtml(q.prompt)}</div>
                ${
                  q.type === "FILL"
                    ? `<input type="text" class="input-text" style="width:100%;" placeholder="请直接输入原文单词（注意拼写与单复数）..."
                        value="${escapeHtml(userVal)}"
                        ${ui.passageSubmitted ? "disabled" : ""}
                        oninput="setPassageAns('${q.id}', this.value)" />`
                    : `<div class="option-list">
                        ${q.options
                          .map((opt) => {
                            let cls = "";
                            if (ui.passageSubmitted) {
                              if (opt === q.answer) cls = "correct";
                              else if (userVal === opt) cls = "wrong";
                            } else if (userVal === opt) {
                              cls = "selected";
                            }
                            return `<button class="option-btn ${cls}" ${ui.passageSubmitted ? "disabled" : ""} onclick="selectPassageOpt('${q.id}', ${ JSON.stringify(opt).replace(/"/g, "&quot;") })">${escapeHtml(opt)}</button>`;
                          })
                          .join("")}
                      </div>`
                }

                ${
                  ui.passageSubmitted
                    ? `<div style="margin-top:10px; padding:10px 12px; border-radius:8px; background:${isRight ? "var(--success-soft)" : "var(--danger-soft)"}; font-size:13px;">
                        <div style="font-weight:700; margin-bottom:4px;">
                          ${isRight ? "✅ 回答正确！" : `❌ 你的答案：${escapeHtml(userVal || "未填")} ｜ 正确答案：${escapeHtml(q.answer)}`}
                        </div>
                        <div style="color:var(--primary-hover); font-weight:600; margin-bottom:4px;">🔗 同义替换：${escapeHtml(q.synonymNote)}</div>
                        <div style="color:var(--text-secondary); margin-bottom:8px;">${escapeHtml(q.explanation)}</div>
                        <button class="btn btn-outline btn-sm" onclick="flashEvidence('${q.evidenceId}')">📍 定位原文绿色证据句</button>
                      </div>`
                    : ""
                }
              </div>
            `;
            })
            .join("")}

          <div style="display:flex; gap:10px; margin-top:12px;">
            ${
              !ui.passageSubmitted
                ? `<button class="btn btn-primary" style="width:100%;" onclick="submitPassage()">✔ 交卷批改并查看原文定位</button>`
                : `<button class="btn btn-outline" style="width:100%;" onclick="retryPassage()">🔄 清空重做本篇</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function attachPassageHighlightEvents() {
    const pane = document.getElementById("passage-text-pane");
    if (!pane) return;
    pane.addEventListener("mouseup", () => {
      if (!ui.highlightMode) return;
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.toString().trim()) return;
      try {
        const range = sel.getRangeAt(0);
        const mark = document.createElement("span");
        mark.className = "user-highlight";
        mark.title = "点击取消高亮";
        mark.onclick = function (e) {
          e.stopPropagation();
          const parent = mark.parentNode;
          while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
          parent.removeChild(mark);
        };
        range.surroundContents(mark);
        sel.removeAllRanges();
      } catch (e) {
        // Cross-node selection fallback ignored cleanly
      }
    });
  }

  window.toggleHighlightMode = function () {
    ui.highlightMode = !ui.highlightMode;
    renderMain();
  };

  window.toggleReadingTimer = toggleTimer;
  window.resetReadingTimer = resetTimer;

  window.selectPassage = function (idxStr) {
    ui.selectedPassageIdx = Number(idxStr) || 0;
    ui.passageAnswers = {};
    ui.passageSubmitted = false;
    const p = window.READING_DATA.passages[ui.selectedPassageIdx];
    resetTimer(p ? p.recommendedMinutes : 15);
    renderMain();
  };

  window.setPassageAns = function (qid, val) {
    ui.passageAnswers[qid] = val;
  };

  window.selectPassageOpt = function (qid, opt) {
    ui.passageAnswers[qid] = opt;
    renderMain();
  };

  window.submitPassage = function () {
    clearInterval(timerInterval);
    timerRunning = false;
    const p = window.READING_DATA.passages[ui.selectedPassageIdx];
    let right = 0;
    p.questions.forEach((q) => {
      const userVal = (ui.passageAnswers[q.id] || "").trim();
      if (userVal.toLowerCase() === q.answer.trim().toLowerCase()) {
        right++;
      } else {
        addWrongItem({
          category: "阅读机考精练",
          prompt: `[${p.title}] ${q.prompt}`,
          myAnswer: userVal || "未作答",
          rightAnswer: q.answer,
          note: `同义替换：${q.synonymNote} ｜ ${q.explanation}`
        });
      }
    });
    state.stats.readingCorrect += right;
    state.stats.readingTotal += p.questions.length;
    ui.passageSubmitted = true;
    saveState();
    renderMain();
  };

  window.retryPassage = function () {
    ui.passageAnswers = {};
    ui.passageSubmitted = false;
    const p = window.READING_DATA.passages[ui.selectedPassageIdx];
    resetTimer(p ? p.recommendedMinutes : 15);
    renderMain();
  };

  window.flashEvidence = function (sentenceId) {
    document.querySelectorAll(".evidence-flash").forEach((el) => el.classList.remove("evidence-flash"));
    const target = document.getElementById(sentenceId);
    if (target) {
      target.classList.add("evidence-flash");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // --- Reading Tab 2: Synonyms ---
  function renderReadingSynonyms() {
    const sets = window.READING_DATA.synonymSets;
    const curSet = sets[ui.synonymSetIdx] || sets[0];

    // Deterministic shuffled order for right column based on set index
    const rightOrder = curSet.pairs
      .map((pair, idx) => ({ pair, idx, sortKey: ((idx * 7 + 3) % curSet.pairs.length) }))
      .sort((a, b) => a.sortKey - b.sortKey);

    return `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
            <label style="font-weight:700;">选择同义替换主题：</label>
            <select class="input-text" onchange="changeSynonymSet(this.value)">
              ${sets
                .map((s, idx) => `<option value="${idx}" ${idx === ui.synonymSetIdx ? "selected" : ""}>${escapeHtml(s.name)}</option>`)
                .join("")}
            </select>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn ${ui.synonymMode === "game" ? "btn-primary" : "btn-outline"} btn-sm" onclick="setSynonymMode('game')">🎮 配对闯关模式</button>
            <button class="btn ${ui.synonymMode === "table" ? "btn-primary" : "btn-outline"} btn-sm" onclick="setSynonymMode('table')">📖 语境速记对照表</button>
          </div>
        </div>
      </div>

      ${
        ui.synonymMode === "game"
          ? `
        <div class="card">
          <div class="card-title">
            <span>点击左侧【题干常见词】，再点击右侧对应的【剑雅原文同义替换】完成消除！</span>
            <span class="badge badge-green">本组已配对 ${ui.matchedIndices.length} / ${curSet.pairs.length}</span>
          </div>
          ${
            ui.matchedIndices.length === curSet.pairs.length
              ? `<div class="callout success">
                  🎉 太棒了！本组 8 对高频同义替换全部秒杀！切换到「语境速记对照表」看看真题例句，或挑战下一组吧！
                  <button class="btn btn-primary btn-sm" style="margin-left:12px;" onclick="resetSynonymGame()">再刷一遍</button>
                </div>`
              : ""
          }
          <div class="match-grid" style="margin-top:14px;">
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div style="font-size:12.5px; font-weight:700; color:var(--text-muted);">📋 题干常见表达 (Question)</div>
              ${curSet.pairs
                .map((item, idx) => {
                  const isMatched = ui.matchedIndices.includes(idx);
                  const isSelected = ui.selectedLeftIdx === idx;
                  return `<div class="match-card ${isMatched ? "matched" : ""} ${isSelected ? "active" : ""}" onclick="clickLeftSyn(${idx})">
                    ${escapeHtml(item.qExpr)}
                  </div>`;
                })
                .join("")}
            </div>
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div style="font-size:12.5px; font-weight:700; color:var(--text-muted);">📄 剑雅原文替换词 (Passage)</div>
              ${rightOrder
                .map(({ pair, idx }) => {
                  const isMatched = ui.matchedIndices.includes(idx);
                  return `<div class="match-card ${isMatched ? "matched" : ""}" onclick="clickRightSyn(${idx})">
                    ${escapeHtml(pair.pExpr)}
                    ${isMatched ? `<span style="float:right; font-size:12px;">${escapeHtml(pair.cn)}</span>` : ""}
                  </div>`;
                })
                .join("")}
            </div>
          </div>
        </div>
      `
          : `
        <div class="card">
          <div class="card-title">📖 剑雅阅读真题级同义替换对照表（可一键加入生词本）</div>
          <div style="overflow-x:auto;">
            <table class="uni-table">
              <thead>
                <tr><th>题干常见词</th><th>原文高分替换词</th><th>中文释义</th><th>真题语境对比</th><th>操作</th></tr>
              </thead>
              <tbody>
                ${curSet.pairs
                  .map(
                    (p, idx) => `
                  <tr>
                    <td style="font-weight:700; color:var(--primary);">${escapeHtml(p.qExpr)}</td>
                    <td style="font-weight:700; color:#065f46;">${escapeHtml(p.pExpr)}</td>
                    <td>${escapeHtml(p.cn)}</td>
                    <td style="font-size:12.5px; color:var(--text-secondary);">${escapeHtml(p.example)}</td>
                    <td>
                      <button class="btn btn-outline btn-sm" onclick="saveSynToBook(${ui.synonymSetIdx}, ${idx})">⭐ 收藏</button>
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `
      }
    `;
  }

  window.changeSynonymSet = function (idx) {
    ui.synonymSetIdx = Number(idx) || 0;
    ui.selectedLeftIdx = null;
    ui.matchedIndices = [];
    renderMain();
  };

  window.setSynonymMode = function (mode) {
    ui.synonymMode = mode;
    renderMain();
  };

  window.resetSynonymGame = function () {
    ui.selectedLeftIdx = null;
    ui.matchedIndices = [];
    renderMain();
  };

  window.clickLeftSyn = function (idx) {
    if (ui.matchedIndices.includes(idx)) return;
    ui.selectedLeftIdx = idx;
    renderMain();
  };

  window.clickRightSyn = function (rightOriginalIdx) {
    if (ui.selectedLeftIdx === null) return;
    if (ui.selectedLeftIdx === rightOriginalIdx) {
      ui.matchedIndices.push(rightOriginalIdx);
      ui.selectedLeftIdx = null;
      state.stats.synonymMatched += 1;
      saveState();
      renderMain();
    } else {
      const curSet = window.READING_DATA.synonymSets[ui.synonymSetIdx];
      const targetPair = curSet.pairs[ui.selectedLeftIdx];
      addWrongItem({
        category: "同义替换积累",
        prompt: `题干词：${targetPair.qExpr}（${targetPair.cn}）`,
        myAnswer: "配对混淆",
        rightAnswer: targetPair.pExpr,
        note: targetPair.example
      });
      alert(`❌ 配对不对哦！\n「${targetPair.qExpr}」在雅思阅读原文中常替换为 👉 「${targetPair.pExpr}」（${targetPair.cn}）。\n已自动帮你收入错题/生词本加强记忆！`);
      ui.selectedLeftIdx = null;
      renderMain();
    }
  };

  window.saveSynToBook = function (setIdx, pairIdx) {
    const p = window.READING_DATA.synonymSets[setIdx].pairs[pairIdx];
    addWrongItem({
      category: "同义替换积累",
      prompt: `题干词：${p.qExpr}（${p.cn}）`,
      myAnswer: "主动收藏",
      rightAnswer: p.pExpr,
      note: p.example
    });
    alert(`⭐ 已将「${p.qExpr} ↔ ${p.pExpr}」加入复习本！`);
  };

  // --- Reading Tab 3: Sentence X-Ray ---
  function renderReadingXray() {
    const drills = window.READING_DATA.sentenceXrayDrills;
    return `
      <div class="callout">
        <strong>🔬 长难句 5 秒拆解法：</strong> 阅读 4.5 分最大的耗时黑洞是把 40 词长句从左到右逐字翻译。点击每句右上角 <strong>「开启 X 光透视」</strong>，你会发现跳过灰色修饰语和插入语，核心主谓宾只有短短几个词！
      </div>
      <div style="display:flex; flex-direction:column; gap:18px;">
        ${drills
          .map((d, idx) => {
            const st = ui.xrayStates[d.id] || { showXray: false, selectedOpt: null };
            return `
            <div class="card">
              <div class="card-title">
                <span>长难句 #${idx + 1} · ${escapeHtml(d.topic)}</span>
                <button class="btn ${st.showXray ? "btn-primary" : "btn-outline"} btn-sm" onclick="toggleXray('${d.id}')">
                  🔬 ${st.showXray ? "已开启 X 光主干高亮" : "开启 X 光主干透视"}
                </button>
              </div>

              <div class="sentence-box">
                ${d.chunks
                  .map((c) => {
                    const cls = st.showXray
                      ? c.type === "core"
                        ? "chunk-core"
                        : c.type === "logic"
                        ? "chunk-logic"
                        : "chunk-mod"
                      : "";
                    return `<span class="chunk-token ${cls}" title="${escapeHtml(c.role)}">${escapeHtml(c.text)}</span>`;
                  })
                  .join(" ")}
              </div>

              ${
                st.showXray
                  ? `<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px; font-size:12.5px;">
                      <span class="badge badge-blue">深蓝加粗 = 主干核心主谓宾（必读！）</span>
                      <span class="badge badge-amber">琥珀色 = 逻辑连接/让步对比</span>
                      <span class="badge" style="background:#f1f5f9; color:#64748b;">浅灰 = 后置定语/插入语（首遍可略读）</span>
                    </div>`
                  : ""
              }

              <div style="font-weight:700; font-size:14px; margin-top:8px;">${escapeHtml(d.question)}</div>
              <div class="option-list">
                ${d.options
                  .map((opt, oIdx) => {
                    let cls = "";
                    if (st.selectedOpt !== null) {
                      if (oIdx === d.answer) cls = "correct";
                      else if (st.selectedOpt === oIdx) cls = "wrong";
                    }
                    return `<button class="option-btn ${cls}" onclick="answerXray('${d.id}', ${oIdx})">${escapeHtml(opt)}</button>`;
                  })
                  .join("")}
              </div>

              ${
                st.selectedOpt !== null
                  ? `<div style="margin-top:10px; padding:10px 12px; border-radius:8px; background:var(--primary-soft); font-size:13.5px;">
                      <strong>💡 拆句秘籍：</strong> ${escapeHtml(d.tip)}
                    </div>`
                  : ""
              }
            </div>
          `;
          })
          .join("")}
      </div>
    `;
  }

  window.toggleXray = function (id) {
    if (!ui.xrayStates[id]) ui.xrayStates[id] = { showXray: false, selectedOpt: null };
    ui.xrayStates[id].showXray = !ui.xrayStates[id].showXray;
    renderMain();
  };

  window.answerXray = function (id, optIdx) {
    if (!ui.xrayStates[id]) ui.xrayStates[id] = { showXray: true, selectedOpt: optIdx };
    else {
      ui.xrayStates[id].selectedOpt = optIdx;
      ui.xrayStates[id].showXray = true;
    }
    renderMain();
  };

  // --- Reading Tab 4: TFNG Clinic ---
  function renderReadingTfng() {
    const list = window.READING_DATA.tfngClinic;
    return `
      <div class="callout warn">
        <strong>⚖️ T / F / NG 黄金断案口诀：</strong><br/>
        • <strong>TRUE</strong>：题干是原文的同义词改写或合理归纳。<br/>
        • <strong>FALSE</strong>：原文有明确信息直接反驳题干（反义词、时间因果相反、绝对词冲突）。<br/>
        • <strong>NOT GIVEN</strong>：原文没提该细节，尤其是<strong>「原文没比较，题干硬要比较（more than）」</strong>或<strong>「强加主观目的/比例（most/all）」</strong>！千万别靠常识脑补！
      </div>
      <div class="grid-2">
        ${list
          .map((item, idx) => {
            const picked = ui.tfngStates[item.id];
            return `
            <div class="card">
              <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                <span class="badge badge-purple">断案 #${idx + 1}</span>
                <span style="font-size:12px; color:var(--text-muted);">${ picked ? escapeHtml(item.tag) : "请先独立判断" }</span>
              </div>
              <div style="background:var(--surface-alt); padding:12px; border-radius:8px; font-size:14px; margin-bottom:10px;">
                <strong>📄 原文句：</strong>${escapeHtml(item.passage)}
              </div>
              <div style="font-weight:700; font-size:14px; margin-bottom:10px;">
                ❓ 题干判断：${escapeHtml(item.statement)}
              </div>
              <div style="display:flex; gap:8px;">
                ${["TRUE", "FALSE", "NOT GIVEN"]
                  .map((opt) => {
                    let cls = "btn-outline";
                    if (picked) {
                      if (opt === item.answer) cls = "btn-success";
                      else if (picked === opt) cls = "btn-danger-soft";
                    }
                    return `<button class="btn ${cls} btn-sm" style="flex:1;" onclick="pickTfng('${item.id}','${opt}')">${opt}</button>`;
                  })
                  .join("")}
              </div>
              ${
                picked
                  ? `<div style="margin-top:12px; font-size:13px; padding:10px; border-radius:8px; background:${picked === item.answer ? "var(--success-soft)" : "var(--danger-soft)"};">
                      <strong>${picked === item.answer ? "✅ 断案精准！" : `❌ 选错啦！正确答案是 ${item.answer}`}</strong><br/>
                      ${escapeHtml(item.trap)}
                    </div>`
                  : ""
              }
            </div>
          `;
          })
          .join("")}
      </div>
    `;
  }

  window.pickTfng = function (id, val) {
    const item = window.READING_DATA.tfngClinic.find((x) => x.id === id);
    if (!ui.tfngStates[id] && item) {
      state.stats.readingTotal += 1;
      if (val === item.answer) {
        state.stats.readingCorrect += 1;
      } else {
        addWrongItem({
          category: "T/F/NG 逻辑辨析",
          prompt: `原文：${item.passage} ｜ 判断：${item.statement}`,
          myAnswer: val,
          rightAnswer: item.answer,
          note: item.trap
        });
      }
      saveState();
    }
    ui.tfngStates[id] = val;
    renderMain();
  };

  // ==================== 3. LISTENING MODULE ====================
  function renderListening() {
    const tab = state.subTabs.listening || "distractor";
    return `
      <div class="page-header">
        <div>
          <span class="badge badge-amber" style="margin-bottom:6px;">第二优先级 · 当前 5.5 → 目标 7.0+</span>
          <h1 class="page-title">听力精准抓词与反套路训练室</h1>
          <p class="page-subtitle">听力是从 5.5 冲上 7.0 最快的拉分项！专攻「自我修正干扰项、高频易错拼写、复数 -s 与 Part 4 学术同义替换」</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px; padding:12px 18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span style="font-weight:700; font-size:14px;">🎧 语音播报设置：</span>
            <select class="input-text" onchange="setTtsLang(this.value)">
              <option value="en-GB" ${state.ttsLangPref === "en-GB" ? "selected" : ""}>英式口音 (British - 雅思主流)</option>
              <option value="en-CA" ${state.ttsLangPref === "en-CA" ? "selected" : ""}>加拿大/北美口音 (Canadian/US)</option>
              <option value="en-AU" ${state.ttsLangPref === "en-AU" ? "selected" : ""}>澳式口音 (Australian)</option>
            </select>
            <select class="input-text" onchange="setTtsRate(this.value)">
              <option value="0.85" ${Number(state.ttsRate) === 0.85 ? "selected" : ""}>0.85x 慢速拆音</option>
              <option value="1" ${Number(state.ttsRate) === 1 ? "selected" : ""}>1.0x 考场标准语速</option>
              <option value="1.15" ${Number(state.ttsRate) === 1.15 ? "selected" : ""}>1.15x 冲7抗压倍速</option>
            </select>
          </div>
          <button class="btn btn-outline btn-sm" onclick="stopListeningAudio()">⏹ 停止播放</button>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${tab === "distractor" ? "active" : ""}" onclick="navigateTo('listening','distractor')">🪤 Part 1/3 干扰项反套路精听</button>
        <button class="tab-btn ${tab === "dictation" ? "active" : ""}" onclick="navigateTo('listening','dictation')">✍️ 必拼高频易错词听写王</button>
        <button class="tab-btn ${tab === "part4" ? "active" : ""}" onclick="navigateTo('listening','part4')">🎓 Part 4 学术讲座笔记填空</button>
      </div>

      ${tab === "distractor" ? renderListeningDistractor() : ""}
      ${tab === "dictation" ? renderListeningDictation() : ""}
      ${tab === "part4" ? renderListeningPart4() : ""}
    `;
  }

  window.setTtsLang = function (lang) {
    state.ttsLangPref = lang;
    saveState();
  };
  window.setTtsRate = function (rate) {
    state.ttsRate = Number(rate);
    saveState();
  };
  window.stopListeningAudio = stopSpeech;

  function renderListeningDistractor() {
    const list = window.LISTENING_DATA.distractorDrills;
    return `
      <div class="callout">
        <strong>🪤 为什么听力卡在 5.5？</strong> 因为一听到数字、日期或名词就立刻低头写，漏听了紧接着的 <code>oh wait / actually / used to / switched to</code>！练习时听到转折词立刻警觉。
      </div>
      <div style="display:flex; flex-direction:column; gap:18px;">
        ${list
          .map((d) => {
            const submitted = !!ui.distractorSubmitted[d.id];
            const showScript = !!ui.distractorShowScript[d.id];
            return `
            <div class="card">
              <div class="card-title">
                <span>${escapeHtml(d.scene)}</span>
                <div style="display:flex; gap:8px;">
                  <button class="btn btn-primary btn-sm" onclick="playDistractor('${d.id}')">▶ 播放对话音频</button>
                  <button class="btn btn-outline btn-sm" onclick="toggleDistractorScript('${d.id}')">${showScript ? "隐藏原文" : "查看听力原文"}</button>
                </div>
              </div>

              ${
                showScript
                  ? `<div style="background:var(--surface-alt); padding:12px 14px; border-radius:8px; font-size:13.5px; margin-bottom:14px;">
                      ${d.script.map((line) => `<div style="margin-bottom:4px;">${escapeHtml(line)}</div>`).join("")}
                    </div>`
                  : ""
              }

              <div style="display:flex; flex-direction:column; gap:12px;">
                ${d.questions
                  .map((q, qIdx) => {
                    const key = `${d.id}_${qIdx}`;
                    const val = ui.distractorAnswers[key] || "";
                    const accepted = [q.answer, ...(q.altAnswers || [])].map((x) => x.toLowerCase().trim());
                    const isOk = submitted && accepted.includes(val.toLowerCase().trim());
                    return `
                    <div>
                      <label style="font-weight:600; font-size:14px; display:block; margin-bottom:6px;">${escapeHtml(q.q)}</label>
                      <input type="text" class="input-text" style="width:100%; max-width:360px;"
                        placeholder="边听边输入答案..."
                        value="${escapeHtml(val)}"
                        oninput="setDistractorInput('${key}', this.value)" />
                      ${
                        submitted
                          ? `<div style="margin-top:6px; font-size:13px; color:${isOk ? "var(--success)" : "var(--danger)"}; font-weight:600;">
                              ${isOk ? "✅ 精准避坑！" : `❌ 你的答案：${escapeHtml(val || "未填")} ｜ 标准答案：${escapeHtml(q.answer)}`}
                              <div style="color:var(--text-secondary); font-weight:400;">💡 ${escapeHtml(q.trapNote)}</div>
                            </div>`
                          : ""
                      }
                    </div>
                  `;
                  })
                  .join("")}
              </div>

              <div style="margin-top:14px;">
                <button class="btn btn-outline btn-sm" onclick="checkDistractor('${d.id}')">✔ 核对本段答案</button>
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `;
  }

  window.playDistractor = function (id) {
    const d = window.LISTENING_DATA.distractorDrills.find((x) => x.id === id);
    if (!d) return;
    // Strip speaker labels like "Receptionist: " so speech sounds natural
    const spoken = d.script.map((line) => line.replace(/^[A-Za-z]+:\s*/, "")).join(" ... ");
    speakText(spoken);
  };

  window.toggleDistractorScript = function (id) {
    ui.distractorShowScript[id] = !ui.distractorShowScript[id];
    renderMain();
  };

  window.setDistractorInput = function (key, val) {
    ui.distractorAnswers[key] = val;
  };

  window.checkDistractor = function (id) {
    const d = window.LISTENING_DATA.distractorDrills.find((x) => x.id === id);
    if (!d) return;
    d.questions.forEach((q, qIdx) => {
      const key = `${d.id}_${qIdx}`;
      const val = (ui.distractorAnswers[key] || "").trim();
      const accepted = [q.answer, ...(q.altAnswers || [])].map((x) => x.toLowerCase().trim());
      state.stats.listeningTotal += 1;
      if (accepted.includes(val.toLowerCase())) {
        state.stats.listeningCorrect += 1;
      } else {
        addWrongItem({
          category: "听力干扰项精练",
          prompt: `[${d.scene}] ${q.q}`,
          myAnswer: val || "未填",
          rightAnswer: q.answer,
          note: q.trapNote
        });
      }
    });
    ui.distractorSubmitted[id] = true;
    saveState();
    renderMain();
  };

  function renderListeningDictation() {
    const sets = window.LISTENING_DATA.dictationSets;
    const cur = sets[ui.dictSetIdx] || sets[0];

    return `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <label style="font-weight:700;">选择核心词库：</label>
            <select class="input-text" onchange="changeDictSet(this.value)">
              ${sets.map((s, i) => `<option value="${i}" ${i === ui.dictSetIdx ? "selected" : ""}>${escapeHtml(s.title)}</option>`).join("")}
            </select>
          </div>
          <span style="font-size:13px; color:var(--text-muted);">点击「🔊 听音」会先读单词再读真题例句，拼错自动进入错题本</span>
        </div>
      </div>

      <div class="card">
        <div style="display:flex; flex-direction:column; gap:12px;">
          ${cur.words
            .map((w, idx) => {
              const key = `${cur.id}_${idx}`;
              const val = ui.dictInputs[key] || "";
              const checked = ui.dictChecked[key];
              const accepted = [w.word, ...(w.alt || [])].map((x) => x.toLowerCase());
              const isOk = checked && accepted.includes(val.trim().toLowerCase());
              return `
              <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding-bottom:10px; border-bottom:1px solid var(--border);">
                <button class="btn btn-primary btn-sm" onclick="playDictWord(${ui.dictSetIdx}, ${idx})">🔊 听音 #${idx + 1}</button>
                <input type="text" class="input-text" style="width:210px;" placeholder="拼写听到的核心词..."
                  value="${escapeHtml(val)}"
                  oninput="setDictInput('${key}', this.value)"
                  onkeydown="if(event.key==='Enter') checkSingleDict(${ui.dictSetIdx}, ${idx})" />
                <button class="btn btn-outline btn-sm" onclick="checkSingleDict(${ui.dictSetIdx}, ${idx})">核对</button>
                ${
                  checked
                    ? `<span style="font-size:13.5px; font-weight:600; color:${isOk ? "var(--success)" : "var(--danger)"};">
                        ${isOk ? `✅ 正确！(${escapeHtml(w.cn)})` : `❌ 应拼作：${escapeHtml(w.word)} — ${escapeHtml(w.cn)}`}
                      </span>`
                    : `<span style="font-size:12.5px; color:var(--text-muted);">提示词义：${escapeHtml(w.cn.split("（")[0])}</span>`
                }
              </div>
            `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  window.changeDictSet = function (idx) {
    ui.dictSetIdx = Number(idx) || 0;
    renderMain();
  };

  window.playDictWord = function (setIdx, wordIdx) {
    const w = window.LISTENING_DATA.dictationSets[setIdx].words[wordIdx];
    speakText(`${w.word}. ... ${w.sentence}`);
  };

  window.setDictInput = function (key, val) {
    ui.dictInputs[key] = val;
  };

  window.checkSingleDict = function (setIdx, wordIdx) {
    const cur = window.LISTENING_DATA.dictationSets[setIdx];
    const w = cur.words[wordIdx];
    const key = `${cur.id}_${wordIdx}`;
    const val = (ui.dictInputs[key] || "").trim();
    const accepted = [w.word, ...(w.alt || [])].map((x) => x.toLowerCase());
    ui.dictChecked[key] = true;
    state.stats.listeningTotal += 1;
    if (accepted.includes(val.toLowerCase())) {
      state.stats.listeningCorrect += 1;
    } else {
      addWrongItem({
        category: "听力必拼词",
        prompt: `听写拼写：${w.cn}（例句：${w.sentence}）`,
        myAnswer: val || "未填",
        rightAnswer: w.word,
        note: `熟记拼写：${w.word}`
      });
    }
    saveState();
    renderMain();
  };

  function renderListeningPart4() {
    const lec = window.LISTENING_DATA.part4Lectures[0];
    return `
      <div class="card">
        <div class="card-title">
          <div>
            <div style="font-size:17px;">${escapeHtml(lec.title)}</div>
            <div style="font-size:12.5px; color:var(--danger); margin-top:2px;">${escapeHtml(lec.topic)}</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="playFullPart4()">▶ 播放完整讲座</button>
            <button class="btn btn-outline btn-sm" onclick="toggleP4Script()">${ui.p4ShowScript ? "隐藏听力原文" : "查看讲座原文"}</button>
          </div>
        </div>

        <div class="callout" style="margin-top:8px;">
          <strong>🎯 Part 4 冲 7.0 技巧：</strong> 听音前先看蓝色胶囊的<strong>【词性/单复数预判】</strong>；注意题干里的 <code>little / remove / farming / cloth bags</code> 都是对音频原文的同义替换，但<strong>填入空格的必须是听到的原词</strong>！
        </div>

        ${
          ui.p4ShowScript
            ? `<div style="background:var(--surface-alt); padding:14px; border-radius:10px; font-size:13.5px; margin-bottom:16px;">
                ${lec.audioParagraphs
                  .map(
                    (p, i) => `
                  <div style="margin-bottom:8px;">
                    <button class="btn btn-outline btn-sm" style="padding:2px 8px; margin-right:6px;" onclick="playPart4Para(${i})">▶ 第${i + 1}段</button>
                    ${escapeHtml(p)}
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : ""
        }

        <div style="background:#fffef9; border:1px solid var(--border-strong); padding:18px; border-radius:12px; line-height:2.2;">
          <h4 style="margin-bottom:8px;">Lecture Notes: Seagrass Meadows</h4>
          ${lec.notes
            .filter((n) => n.answer)
            .map((n, idx) => {
              const val = ui.p4Inputs[n.id] || "";
              const isOk = ui.p4Submitted && val.trim().toLowerCase() === n.answer.toLowerCase();
              return `
              <div style="margin-bottom:12px;">
                <span>${idx + 1}. ${escapeHtml(n.before)}</span>
                <span class="badge badge-blue" style="margin:0 4px;">预判:${escapeHtml(n.predict)}</span>
                <input type="text" class="input-text" style="width:150px; padding:4px 8px;"
                  value="${escapeHtml(val)}"
                  placeholder="填1词"
                  oninput="setP4Input('${n.id}', this.value)" />
                <span>${escapeHtml(n.after)}</span>
                ${
                  ui.p4Submitted
                    ? `<div style="line-height:1.5; font-size:13px; padding:6px 10px; border-radius:6px; background:${isOk ? "var(--success-soft)" : "var(--danger-soft)"}; margin-top:4px;">
                        <strong>${isOk ? "✅ 正确！" : `❌ 你的答案：${escapeHtml(val || "未填")} ｜ 正确答案：${escapeHtml(n.answer)}`}</strong>
                        — 同义替换：${escapeHtml(n.paraphrase)}
                      </div>`
                    : ""
                }
              </div>
            `;
            })
            .join("")}
        </div>

        <div style="margin-top:16px; display:flex; gap:10px;">
          <button class="btn btn-primary" onclick="submitPart4()">✔ 提交笔记填空</button>
          <button class="btn btn-outline" onclick="resetPart4()">清空重听</button>
        </div>
      </div>
    `;
  }

  window.playFullPart4 = function () {
    const lec = window.LISTENING_DATA.part4Lectures[0];
    speakText(lec.audioParagraphs.join(" ... "));
  };
  window.playPart4Para = function (idx) {
    const lec = window.LISTENING_DATA.part4Lectures[0];
    speakText(lec.audioParagraphs[idx]);
  };
  window.toggleP4Script = function () {
    ui.p4ShowScript = !ui.p4ShowScript;
    renderMain();
  };
  window.setP4Input = function (id, val) {
    ui.p4Inputs[id] = val;
  };
  window.submitPart4 = function () {
    const lec = window.LISTENING_DATA.part4Lectures[0];
    lec.notes
      .filter((n) => n.answer)
      .forEach((n) => {
        const val = (ui.p4Inputs[n.id] || "").trim();
        state.stats.listeningTotal += 1;
        if (val.toLowerCase() === n.answer.toLowerCase()) {
          state.stats.listeningCorrect += 1;
        } else {
          addWrongItem({
            category: "Part 4 讲座填空",
            prompt: `${n.before} [ ___ ] ${n.after}`,
            myAnswer: val || "未填",
            rightAnswer: n.answer,
            note: n.paraphrase
          });
        }
      });
    ui.p4Submitted = true;
    saveState();
    renderMain();
  };
  window.resetPart4 = function () {
    ui.p4Inputs = {};
    ui.p4Submitted = false;
    renderMain();
  };

  // ==================== 4. WRITING MODULE ====================
  function renderWriting() {
    const tab = state.subTabs.writing || "clinic";
    return `
      <div class="page-header">
        <div>
          <span class="badge badge-blue" style="margin-bottom:6px;">第三优先级 · 当前 5.5 → 稳破 6.0 冲 6.5（加本单项红线）</span>
          <h1 class="page-title">学术写作「破 6 冲 6.5」特训工坊</h1>
          <p class="page-subtitle">针对 OSSD 学生「口语词入文、逗号连句、可数名词裸奔、论证跳步」四大 5.5 分病根精准动刀，同时助力 OSSD ENG3U/ENG4U 拿高分</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${tab === "clinic" ? "active" : ""}" onclick="navigateTo('writing','clinic')">🩺 5.5→6.5 病句与口语化急救室</button>
        <button class="tab-btn ${tab === "essay" ? "active" : ""}" onclick="navigateTo('writing','essay')">⌨️ Task 2 计时写作 + 智能诊断台</button>
        <button class="tab-btn ${tab === "task1" ? "active" : ""}" onclick="navigateTo('writing','task1')">📊 Task 1 小作文稳 6.5 公式库</button>
      </div>

      ${tab === "clinic" ? renderWritingClinic() : ""}
      ${tab === "essay" ? renderWritingEssay() : ""}
      ${tab === "task1" ? renderWritingTask1() : ""}
    `;
  }

  function renderWritingClinic() {
    const list = window.WRITING_DATA.clinicDrills;
    return `
      <div style="display:flex; flex-direction:column; gap:16px;">
        ${list
          .map((item) => {
            const picked = ui.writingClinicStates[item.id];
            return `
            <div class="card">
              <div class="badge badge-red" style="margin-bottom:8px;">${escapeHtml(item.errorType)}</div>
              <div style="background:var(--danger-soft); border:1px solid var(--danger-border); padding:12px; border-radius:8px; margin-bottom:10px; font-size:14.5px;">
                <strong>❌ 5.5分典型原句：</strong> <code>${escapeHtml(item.band55)}</code>
              </div>
              <div style="font-weight:700; font-size:14px; margin-bottom:8px;">${escapeHtml(item.question)}</div>
              <div class="option-list">
                ${item.options
                  .map((opt, idx) => {
                    let cls = "";
                    if (picked !== undefined) {
                      if (idx === item.answer) cls = "correct";
                      else if (picked === idx) cls = "wrong";
                    }
                    return `<button class="option-btn ${cls}" onclick="pickWritingClinic('${item.id}', ${idx})">${escapeHtml(opt)}</button>`;
                  })
                  .join("")}
              </div>
              ${
                picked !== undefined
                  ? `<div style="margin-top:10px; padding:12px; border-radius:8px; background:var(--success-soft); font-size:13.5px;">
                      <strong>${picked === item.answer ? "✅ 完美升级！" : "💡 请重点背诵正确改写句型："}</strong><br/>
                      ${escapeHtml(item.explanation)}
                    </div>`
                  : ""
              }
            </div>
          `;
          })
          .join("")}
      </div>
    `;
  }

  window.pickWritingClinic = function (id, idx) {
    const item = window.WRITING_DATA.clinicDrills.find((x) => x.id === id);
    if (ui.writingClinicStates[id] === undefined && item) {
      state.stats.writingClinicDone += 1;
      if (idx !== item.answer) {
        addWrongItem({
          category: "写作 5.5→6.5 句型升级",
          prompt: `病句改写：${item.band55}`,
          myAnswer: item.options[idx],
          rightAnswer: item.options[item.answer],
          note: item.explanation
        });
      }
      saveState();
    }
    ui.writingClinicStates[id] = idx;
    renderMain();
  };

  function renderWritingEssay() {
    const prompts = window.WRITING_DATA.task2Prompts;
    const cur = prompts[ui.selectedPromptIdx] || prompts[0];
    const words = ui.essayDraft.trim() ? ui.essayDraft.trim().split(/\s+/).length : 0;

    return `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <label style="font-weight:700;">选择大作文真题：</label>
            <select class="input-text" onchange="selectWritingPrompt(this.value)">
              ${prompts.map((p, i) => `<option value="${i}" ${i === ui.selectedPromptIdx ? "selected" : ""}>${escapeHtml(p.topic)}</option>`).join("")}
            </select>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <span id="active-timer-pill" class="timer-pill ${timerRunning ? "running" : ""}">⏱ ${formatSeconds(timerSecondsLeft)}</span>
            <button id="active-timer-btn" class="btn btn-outline btn-sm" onclick="toggleTimer()">${timerRunning ? "暂停计时" : "开始40m计时"}</button>
          </div>
        </div>

        <div style="background:var(--primary-soft); border-left:4px solid var(--primary); padding:14px; border-radius:8px; margin-top:14px; font-weight:600;">
          📝 Task 2 题目：${escapeHtml(cur.prompt)}
        </div>

        <details style="margin-top:12px; font-size:13.5px; color:var(--text-secondary);">
          <summary style="cursor:pointer; font-weight:700; color:var(--primary);">💡 展开查看 6.5-7.0 分四段式 PEEL 审题提纲（先想清楚逻辑链再动笔）</summary>
          <ul style="padding-left:20px; margin-top:8px;">
            ${cur.peelHints.map((h) => `<li style="margin-bottom:4px;">${escapeHtml(h)}</li>`).join("")}
          </ul>
        </details>
      </div>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span style="font-weight:700;">✍️ 机考写作输入区（自动关闭拼写纠错模拟考场）</span>
          <span id="live-word-count" class="badge ${words >= 250 ? "badge-green" : "badge-amber"}">当前词数：${words} 词（目标 260–290 词）</span>
        </div>
        <textarea class="essay-textarea" spellcheck="false" placeholder="请在此处按四段式（引言 + 主体段1 + 主体段2 + 结论）输入你的作文..."
          oninput="updateEssayDraft(this.value)">${escapeHtml(ui.essayDraft)}</textarea>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
          <button class="btn btn-primary" onclick="runLocalEssayCheck()">🔍 一键扫描 5.5分口语词与结构诊断（免配置即用）</button>
          <button class="btn btn-outline" onclick="runAiEssayGrader()" ${ui.aiGradingLoading ? "disabled" : ""}>
            🤖 ${ui.aiGradingLoading ? "AI 考官精批中..." : "AI 雅思考官四维打分精改"}
          </button>
          <button class="btn btn-outline" onclick="toggleModelEssay()">📖 ${ui.essayShowModel ? "隐藏 7.0 范文" : "对照 7.0 满分结构范文"}</button>
        </div>

        ${
          ui.essayDiagnostic
            ? `<div style="margin-top:16px; padding:16px; border-radius:12px; background:var(--surface-alt); border:1px solid var(--border-strong);">
                <h4 style="margin-bottom:10px;">🩺 本地智能体检报告</h4>
                <ul style="padding-left:20px; font-size:14px; line-height:1.8;">
                  ${ui.essayDiagnostic.map((line) => `<li>${line}</li>`).join("")}
                </ul>
              </div>`
            : ""
        }

        ${
          ui.aiGradingResult
            ? `<div style="margin-top:16px; padding:16px; border-radius:12px; background:var(--purple-soft); border:1px solid #ddd6fe; white-space:pre-wrap; font-size:14px;">
                <h4 style="color:var(--purple); margin-bottom:8px;">🤖 AI 考官四维详细批改报告</h4>
                ${escapeHtml(ui.aiGradingResult)}
              </div>`
            : ""
        }

        ${
          ui.essayShowModel
            ? `<div style="margin-top:16px; padding:18px; border-radius:12px; background:#fffef9; border:1px solid var(--border-strong);">
                <div class="badge badge-green" style="margin-bottom:8px;">Band 7.5 参考范文（注意段落首句 Topic Sentence 与逻辑递进词）</div>
                <div style="white-space:pre-wrap; font-family:Georgia,serif; font-size:15px; line-height:1.8;">${escapeHtml(cur.modelEssay)}</div>
              </div>`
            : ""
        }
      </div>
    `;
  }

  window.selectWritingPrompt = function (idx) {
    ui.selectedPromptIdx = Number(idx) || 0;
    ui.essayShowModel = false;
    ui.essayDiagnostic = null;
    ui.aiGradingResult = "";
    resetTimer(40);
    renderMain();
  };

  window.updateEssayDraft = function (val) {
    ui.essayDraft = val;
    const words = val.trim() ? val.trim().split(/\s+/).length : 0;
    const badge = document.getElementById("live-word-count");
    if (badge) {
      badge.textContent = `当前词数：${words} 词（目标 260–290 词）`;
      badge.className = `badge ${words >= 250 ? "badge-green" : "badge-amber"}`;
    }
  };

  window.toggleModelEssay = function () {
    ui.essayShowModel = !ui.essayShowModel;
    renderMain();
  };

  window.runLocalEssayCheck = function () {
    const text = ui.essayDraft.trim();
    if (!text) {
      alert("请先在文本框中写几段英文再进行诊断哦！");
      return;
    }
    const words = text.split(/\s+/).length;
    const paras = text.split(/\n\s*\n/).filter(Boolean).length;
    const report = [];

    if (words < 250) {
      report.push(`⚠️ <strong>字数预警（${words} 词）：</strong> 未满 250 词硬性下限，Task Response 会被直接扣分！建议补充具体例子扩充到 265–290 词。`);
    } else {
      report.push(`✅ <strong>字数达标（${words} 词）：</strong> 篇幅充足，符合学术议论文要求。`);
    }

    if (paras < 4 || paras > 5) {
      report.push(`⚠️ <strong>分段检查（当前 ${paras} 段）：</strong> 强烈建议采用清晰的【4段式】（引言 + 让步主体段 + 核心主体段 + 结论），段与段之间空一行。`);
    } else {
      report.push(`✅ <strong>段落结构（${paras} 段）：</strong> 结构清晰，符合考官扫读习惯。`);
    }

    // Check spoken words
    const foundSpoken = [];
    window.WRITING_DATA.bannedSpokenWords.forEach((item) => {
      const reg = new RegExp(`\\b${item.bad}\\b`, "gi");
      if (reg.test(text)) {
        foundSpoken.push(`<code>${escapeHtml(item.bad)}</code> → 建议替换为 <strong>${escapeHtml(item.good)}</strong>`);
      }
    });
    if (foundSpoken.length > 0) {
      report.push(`🚨 <strong>检测到 5.5 分口语化表达（拉低 LR 词汇分）：</strong><br/>` + foundSpoken.join("<br/>"));
    } else {
      report.push(`✅ <strong>学术语体良好：</strong> 未检测到 kids / a lot of / big problem 等典型口语词！`);
    }

    // Check academic connectors
    const connectors = ["however", "nevertheless", "moreover", "furthermore", "consequently", "therefore", "whereas", "while", "although", "admittedly", "in conclusion"];
    const usedConn = connectors.filter((c) => new RegExp(`\\b${c}\\b`, "i").test(text));
    if (usedConn.length < 3) {
      report.push(`⚠️ <strong>逻辑衔接词较少（仅识别到 ${usedConn.length} 个）：</strong> 建议合理加入 <code>Admittedly / Nevertheless / Consequently / Moreover</code> 提升 CC 连贯分。`);
    } else {
      report.push(`✅ <strong>逻辑连接词丰富：</strong> 已使用 ${usedConn.join(", ")}。`);
    }

    // Save draft
    state.savedEssays.unshift({
      date: todayStr(),
      words,
      snippet: text.slice(0, 120) + "..."
    });
    if (state.savedEssays.length > 20) state.savedEssays.pop();
    ui.essayDiagnostic = report;
    saveState();
    renderMain();
  };

  window.runAiEssayGrader = async function () {
    const text = ui.essayDraft.trim();
    if (!text) {
      alert("请先输入你的英文作文草稿！");
      return;
    }
    if (!state.aiConfig.apiKey) {
      alert("提示：尚未配置 AI API Key！\n你可以先使用左侧免费的「🔍 一键扫描口语词与结构诊断」，或者前往左侧菜单【⚙️ 存档同步与 AI 设置】填入 DeepSeek / OpenAI 兼容 API Key 开启无限次 AI 考官逐句精批。");
      return;
    }
    const cur = window.WRITING_DATA.task2Prompts[ui.selectedPromptIdx];
    ui.aiGradingLoading = true;
    renderMain();
    try {
      const resp = await fetch(`${state.aiConfig.baseUrl.replace(/\/$/, "")}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.aiConfig.apiKey}`
        },
        body: JSON.stringify({
          model: state.aiConfig.model || "deepseek-chat",
          messages: [
            {
              role: "system",
              content:
                "你是一位资深雅思前考官，专门辅导一位现居中国国际高中OSSD高二、写作5.5分、目标稳拿6.5分申请加拿大大学的学生。请严格按照雅思官方四项标准（TR, CC, LR, GRA）给出预估总分与单项分，指出文中具体的语法硬伤（逗号连句、冠词单复数、口语词），并挑选3个最需要提升的句子给出 Band 6.5-7.0 的地道改写对比。"
            },
            {
              role: "user",
              content: `题目：${cur.prompt}\n\n学生作文：\n${text}`
            }
          ],
          temperature: 0.3
        })
      });
      const data = await resp.json();
      if (data.error) throw new Error(data.error.message || "API 调用错误");
      ui.aiGradingResult = data.choices?.[0]?.message?.content || "未返回内容";
    } catch (err) {
      ui.aiGradingResult = `调用失败：${err.message}\n请检查【存档同步与 AI 设置】中的 API 地址、Key 和模型名称是否正确。`;
    } finally {
      ui.aiGradingLoading = false;
      renderMain();
    }
  };

  function renderWritingTask1() {
    return `
      <div class="callout">
        <strong>📊 小作文保 6.0 冲 6.5 核心原则：</strong> 只花 <strong>20 分钟</strong>（绝不挤占大作文40分钟！），字数 160–180 词即可。<strong>必须有一段不带具体琐碎数字的 Overview（总体趋势+极值）</strong>，否则最高只能拿 5.0-5.5！
      </div>
      <div style="display:flex; flex-direction:column; gap:14px;">
        ${window.WRITING_DATA.task1Formulas
          .map(
            (f) => `
          <div class="card">
            <div class="badge badge-blue" style="margin-bottom:8px;">${escapeHtml(f.category)}</div>
            <div style="font-weight:700; font-size:14.5px; margin-bottom:8px;">万能句式：<code>${escapeHtml(f.pattern)}</code></div>
            <div style="background:var(--surface-alt); padding:12px; border-radius:8px; font-size:14px; color:var(--text-secondary);">
              <strong>满分示例：</strong>${escapeHtml(f.example)}
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ==================== 5. SPEAKING MODULE ====================
  function renderSpeaking() {
    const cards = window.PLAN_SPEAKING_DATA.speakingCards;
    const cur = cards[ui.speakingIdx] || cards[0];

    return `
      <div class="page-header">
        <div>
          <span class="badge badge-green" style="margin-bottom:6px;">优势科目保温冲刺 · 当前 6.0 → 目标 6.5+</span>
          <h1 class="page-title">口语 6.0 → 6.5 录音自检舱</h1>
          <p class="page-subtitle">孩子已有 6.0 的流利度优势！每天只需练 5-10 分钟，重点自查「Part 2 过去时态不嘴瓢」和「Part 3 学术客观句式」</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <label style="font-weight:700;">切换话题卡：</label>
            <select class="input-text" onchange="selectSpeakingCard(this.value)">
              ${cards.map((c, i) => `<option value="${i}" ${i === ui.speakingIdx ? "selected" : ""}>话题卡 #${i + 1}: ${escapeHtml(c.part2Title)}</option>`).join("")}
            </select>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <span id="active-timer-pill" class="timer-pill ${timerRunning ? "running" : ""}">⏱ ${formatSeconds(timerSecondsLeft)}</span>
            <button class="btn btn-outline btn-sm" onclick="resetTimer(1)">1分钟准备</button>
            <button class="btn btn-outline btn-sm" onclick="resetTimer(2)">2分钟陈述</button>
            <button id="active-timer-btn" class="btn btn-primary btn-sm" onclick="toggleTimer()">${timerRunning ? "暂停" : "开始倒计时"}</button>
          </div>
        </div>

        <div style="background:#fffef9; border:2px solid var(--primary-border); padding:18px; border-radius:12px; margin-bottom:14px;">
          <h3 style="font-size:17px; color:var(--primary-hover); margin-bottom:8px;">Part 2 Cue Card: ${escapeHtml(cur.part2Title)}</h3>
          <div style="font-size:14px; color:var(--text-secondary); margin-bottom:8px;">You should say:</div>
          <ul style="padding-left:20px; font-size:14.5px; margin-bottom:12px;">
            ${cur.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="callout warn" style="margin-bottom:0;">${escapeHtml(cur.tenseAlert)}</div>
        </div>

        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; padding:12px; background:var(--surface-alt); border-radius:10px; margin-bottom:16px;">
          <button class="btn ${ui.isRecording ? "btn-danger-soft" : "btn-primary"}" onclick="toggleVoiceRecord()">
            🎙 ${ui.isRecording ? "正在录音中（点击结束并回放）" : "点击开始本地录音自检"}
          </button>
          ${
            ui.audioUrl
              ? `<audio controls src="${ui.audioUrl}" style="height:36px;"></audio>
                 <span style="font-size:12.5px; color:var(--text-muted);">👂 回听重点：he/she 单三、过去式 ed 有没有漏掉？</span>`
              : `<span style="font-size:13px; color:var(--text-muted);">录音仅保存在当前浏览器内存中，回听自己的语法小失误是 6.0→6.5 最快方法！</span>`
          }
        </div>

        <div style="border-top:1px solid var(--border); padding-top:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <strong style="font-size:15px;">💬 ${escapeHtml(cur.part3Question)}</strong>
            <button class="btn btn-outline btn-sm" onclick="speakPart3(${ui.speakingIdx})">🔊 听考官提问</button>
          </div>
          <div style="font-size:13.5px; color:var(--text-secondary); margin-bottom:6px;">Part 3 冲 6.5+ 学术连接骨架（任选1-2句套入你的观点）：</div>
          <ul style="padding-left:20px; font-size:14px;">
            ${cur.hedgingPhrases.map((h) => `<li style="margin-bottom:4px;"><code>${escapeHtml(h)}</code></li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  window.selectSpeakingCard = function (idx) {
    ui.speakingIdx = Number(idx) || 0;
    resetTimer(2);
    renderMain();
  };

  window.speakPart3 = function (idx) {
    const q = window.PLAN_SPEAKING_DATA.speakingCards[idx].part3Question.replace(/^Part 3 追问：/, "");
    speakText(q);
  };

  window.toggleVoiceRecord = async function () {
    if (ui.isRecording && mediaRecorder) {
      mediaRecorder.stop();
      ui.isRecording = false;
      renderMain();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert("当前浏览器环境不支持麦克风录音，请使用 HTTPS（如挂到 GitHub Pages 后）或本地 localhost 访问。");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: "audio/webm" });
        ui.audioUrl = URL.createObjectURL(blob);
        stream.getTracks().forEach((t) => t.stop());
        renderMain();
      };
      mediaRecorder.start();
      ui.isRecording = true;
      renderMain();
    } catch (err) {
      alert("无法开启麦克风权限，请在浏览器地址栏允许麦克风访问后重试。");
    }
  };

  // ==================== 6. WRONG BOOK ====================
  function renderWrongBook() {
    const categories = ["all", ...new Set(state.wrongBook.map((x) => x.category))];
    const filtered = state.wrongBook.filter((item) =>
      ui.wrongFilter === "all" ? true : item.category === ui.wrongFilter
    );

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">📓 个人错题与同义替换复习本</h1>
          <p class="page-subtitle">所有做错的阅读定位题、T/F/NG 陷阱、拼错的听力词、5.5分病句都会自动汇总到这里，考前反复清零！</p>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn ${ui.hideWrongAnswers ? "btn-primary" : "btn-outline"} btn-sm" onclick="toggleHideWrong()">
            🙈 ${ui.hideWrongAnswers ? "自测遮挡模式已开（先想再看）" : "显示全部解析"}
          </button>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px; padding:12px 16px;">
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <span style="font-weight:700; font-size:13.5px;">按模块筛选：</span>
          ${categories
            .map(
              (c) => `<button class="btn ${ui.wrongFilter === c ? "btn-primary" : "btn-outline"} btn-sm" onclick="setWrongFilter('${escapeHtml(c)}')">
                ${c === "all" ? `全部 (${state.wrongBook.length})` : escapeHtml(c)}
              </button>`
            )
            .join("")}
        </div>
      </div>

      ${
        filtered.length === 0
          ? `<div class="card" style="text-align:center; padding:48px 20px; color:var(--text-muted);">
              <div style="font-size:36px; margin-bottom:8px;">🎯</div>
              <div style="font-weight:700; font-size:16px; color:var(--text);">当前还没有错题记录</div>
              <p style="margin-top:6px;">去完成一篇【阅读仿真机考】或一组【听力必拼词听写】，错题和收藏的同义词会自动出现在这里！</p>
            </div>`
          : `<div style="display:flex; flex-direction:column; gap:12px;">
              ${filtered
                .map(
                  (item) => `
                <div class="card" style="opacity:${item.mastered ? 0.65 : 1};">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
                    <div>
                      <span class="badge badge-purple">${escapeHtml(item.category)}</span>
                      <span style="font-size:12px; color:var(--text-muted); margin-left:6px;">收录于 ${escapeHtml(item.addedAt)}</span>
                    </div>
                    <div style="display:flex; gap:6px;">
                      <button class="btn ${item.mastered ? "btn-outline" : "btn-success"} btn-sm" onclick="toggleMasterWrong('${item.id}')">
                        ${item.mastered ? "↺ 标为未掌握" : "✔ 已吃透"}
                      </button>
                      <button class="btn btn-danger-soft btn-sm" onclick="deleteWrong('${item.id}')">删除</button>
                    </div>
                  </div>
                  <div style="font-weight:700; font-size:14.5px; margin-bottom:8px;">${escapeHtml(item.prompt)}</div>
                  ${
                    ui.hideWrongAnswers
                      ? `<details style="background:var(--surface-alt); padding:10px 12px; border-radius:8px; font-size:13.5px;">
                          <summary style="cursor:pointer; color:var(--primary); font-weight:600;">👀 先在脑中回想答案，点击展开核对</summary>
                          <div style="margin-top:8px;">
                            <div>当时误选/状态：<span style="color:var(--danger);">${escapeHtml(item.myAnswer)}</span></div>
                            <div><strong>✅ 正确答案/替换词：</strong><span style="color:var(--success); font-weight:700;">${escapeHtml(item.rightAnswer)}</span></div>
                            <div style="color:var(--text-secondary); margin-top:4px;">💡 ${escapeHtml(item.note)}</div>
                          </div>
                        </details>`
                      : `<div style="background:var(--surface-alt); padding:10px 12px; border-radius:8px; font-size:13.5px;">
                          <div>当时误选/状态：<span style="color:var(--danger);">${escapeHtml(item.myAnswer)}</span></div>
                          <div><strong>✅ 正确答案/替换词：</strong><span style="color:var(--success); font-weight:700;">${escapeHtml(item.rightAnswer)}</span></div>
                          <div style="color:var(--text-secondary); margin-top:4px;">💡 ${escapeHtml(item.note)}</div>
                        </div>`
                  }
                </div>
              `
                )
                .join("")}
            </div>`
      }
    `;
  }

  window.setWrongFilter = function (f) {
    ui.wrongFilter = f;
    renderMain();
  };
  window.toggleHideWrong = function () {
    ui.hideWrongAnswers = !ui.hideWrongAnswers;
    renderMain();
  };
  window.toggleMasterWrong = function (id) {
    const item = state.wrongBook.find((x) => x.id === id);
    if (item) {
      item.mastered = !item.mastered;
      saveState();
      renderMain();
    }
  };
  window.deleteWrong = function (id) {
    state.wrongBook = state.wrongBook.filter((x) => x.id !== id);
    saveState();
    renderMain();
  };

  // ==================== 7. SETTINGS & BACKUP ====================
  function renderSettings() {
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">⚙️ 学习存档同步 & AI 考官配置</h1>
          <p class="page-subtitle">挂在 GitHub Pages 上完全静态免费运行，所有数据安全保存在本地浏览器，支持跨设备导入导出</p>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">💾 跨设备学习进度备份（学校电脑 ↔ 家里 iPad）</div>
          <p style="font-size:13.5px; color:var(--text-secondary); margin-bottom:14px;">
            由于程序直接托管在 GitHub Pages，无需后台服务器即可运行。如果孩子想把学校电脑上的【错题本和打卡记录】同步到家里的平板，或每周发给家长查看，点击下方导出 JSON 文件即可。
          </p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="exportProgressJson()">⬇ 导出学习存档 (.json)</button>
            <label class="btn btn-outline" style="cursor:pointer;">
              ⬆ 导入存档文件
              <input type="file" accept=".json" style="display:none;" onchange="importProgressJson(event)" />
            </label>
          </div>
        </div>

        <div class="card">
          <div class="card-title">🤖 可选：接入 AI 大作文考官接口（安全保存在本地）</div>
          <p style="font-size:13px; color:var(--text-secondary); margin-bottom:12px;">
            不配置也能正常使用所有阅读、听力、口语题库及本地作文体检！如需开启无限次 AI 逐句作文精批，可填入 DeepSeek 或 OpenAI 兼容格式的 API Key（仅存在当前浏览器缓存，不会上传到 GitHub 仓库，非常安全）。
          </p>
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div>
              <label style="font-size:12.5px; font-weight:600; display:block;">API Base URL：</label>
              <input id="cfg-baseurl" type="text" class="input-text" style="width:100%;" value="${escapeHtml(state.aiConfig.baseUrl)}" placeholder="https://api.deepseek.com/v1" />
            </div>
            <div>
              <label style="font-size:12.5px; font-weight:600; display:block;">API Key：</label>
              <input id="cfg-apikey" type="password" class="input-text" style="width:100%;" value="${escapeHtml(state.aiConfig.apiKey)}" placeholder="sk-..." />
            </div>
            <div>
              <label style="font-size:12.5px; font-weight:600; display:block;">模型名称 (Model)：</label>
              <input id="cfg-model" type="text" class="input-text" style="width:100%;" value="${escapeHtml(state.aiConfig.model)}" placeholder="deepseek-chat 或 gpt-4o-mini" />
            </div>
            <button class="btn btn-success" onclick="saveAiSettings()">✔ 保存 AI 配置到本地浏览器</button>
          </div>
        </div>
      </div>
    `;
  }

  window.exportProgressJson = function () {
    const exportObj = Object.assign({}, state, { aiConfig: { baseUrl: state.aiConfig.baseUrl, apiKey: "", model: state.aiConfig.model } });
    const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ielts-ossd-progress-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  window.importProgressJson = function (event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        const keepKey = state.aiConfig.apiKey;
        state = Object.assign(defaultState(), imported);
        if (keepKey && (!state.aiConfig || !state.aiConfig.apiKey)) {
          state.aiConfig.apiKey = keepKey;
        }
        saveState();
        alert("✅ 学习存档导入成功！");
        renderMain();
      } catch (err) {
        alert("❌ 文件格式有误，请选择导出的 .json 存档文件。");
      }
    };
    reader.readAsText(file);
  };

  window.saveAiSettings = function () {
    state.aiConfig.baseUrl = document.getElementById("cfg-baseurl").value.trim() || "https://api.deepseek.com/v1";
    state.aiConfig.apiKey = document.getElementById("cfg-apikey").value.trim();
    state.aiConfig.model = document.getElementById("cfg-model").value.trim() || "deepseek-chat";
    saveState();
    alert("✅ AI 配置已保存在当前浏览器本地！");
  };

  window.toggleMobileMenu = function () {
    const sb = document.getElementById("sidebar");
    if (sb) sb.classList.toggle("open");
  };

  // ==================== Boot ====================
  document.addEventListener("DOMContentLoaded", () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
    navigateTo(state.activePage || "dashboard");
  });
})();
