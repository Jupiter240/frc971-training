// Spartan Robotics Team 971 — Training Application Logic
// Clean, low-clutter FRCDesign.org & Citrus Circuits 1678 layout. Zero emojis.

(function () {
  const STORAGE_KEY = "spartan971_training_state_v2";
  const COOKIE_NAME = "spartan971_progress_v2";
  const COOKIE_MAX_AGE = 365 * 24 * 60 * 60; // 1 year

  const defaultState = {
    theme: "light",
    lessonMode: "focus", // Default to clean 1-step-per-page reader with floating bottom bar; toggleable to "scroll"
    lessonModeV3Migrated: true,
    sidebarStageV3Migrated: true,
    sidebarCollapsed: false,
    openStagesInSidebar: { "stage-1": true },
    expandedHubLessons: {},
    activeTab: "home",
    currentView: "home", // "home" | "course" | "lesson" | "quiz" | "reference"
    currentStageId: "stage-1",
    currentLessonId: null,
    currentStepIndex: 0,
    lastViewed: null,
    completedSteps: {},
    completedQuizzes: {},
    scavengerChecked: {},
    customVideos: {}
  };

  const CHECK_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  let isHandlingPopState = false;

  function readProgressCookie() {
    try {
      const rawCookie = typeof document !== "undefined" ? (document.cookie || "") : "";
      const prefix = COOKIE_NAME + "=";
      const part = rawCookie.split(";").map((c) => c.trim()).find((c) => c.indexOf(prefix) === 0);
      if (!part) return null;
      const decoded = JSON.parse(decodeURIComponent(part.slice(prefix.length)));
      if (!decoded || typeof decoded !== "object") return null;
      const completedSteps = {};
      (decoded.s || []).forEach((id) => { completedSteps[id] = true; });
      const scavengerChecked = {};
      (decoded.sc || []).forEach((id) => { scavengerChecked[id] = true; });
      let lastViewed = null;
      if (Array.isArray(decoded.lv) && decoded.lv[0]) {
        const lid = decoded.lv[0];
        const sIdx = Number(decoded.lv[1]) || 0;
        const stages = window.ALL_CURRICULUM_STAGES || [];
        for (const st of stages) {
          for (const les of st.lessons) {
            if (les.id === lid) {
              lastViewed = {
                stageId: st.id,
                stageTitle: `${st.code}: ${st.title}`,
                lessonId: les.id,
                title: les.title,
                stepIndex: sIdx
              };
            }
          }
        }
      }
      return {
        theme: decoded.t === "dark" ? "dark" : "light",
        lessonMode: decoded.m === "focus" ? "focus" : "scroll",
        lastViewed,
        completedSteps,
        completedQuizzes: decoded.q && typeof decoded.q === "object" ? decoded.q : {},
        scavengerChecked
      };
    } catch (e) {
      return null;
    }
  }

  function writeProgressCookie(s) {
    try {
      if (typeof document === "undefined") return;
      const compact = {
        t: s.theme,
        m: s.lessonMode,
        lv: s.lastViewed ? [s.lastViewed.lessonId, s.lastViewed.stepIndex || 0] : null,
        s: Object.keys(s.completedSteps || {}).filter((k) => s.completedSteps[k]),
        q: s.completedQuizzes || {},
        sc: Object.keys(s.scavengerChecked || {}).filter((k) => s.scavengerChecked[k])
      };
      let encoded = encodeURIComponent(JSON.stringify(compact));
      // Keep well below 4KB browser cookie limit even with heavy usage
      if (encoded.length > 3600) {
        compact.sc = [];
        encoded = encodeURIComponent(JSON.stringify(compact));
      }
      document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
    } catch (e) {
      // ignore cookie errors
    }
  }

  function pushRoute(hash, pageTitle) {
    if (typeof document !== "undefined") {
      document.title = pageTitle
        ? `${pageTitle} — Spartan Robotics 971 Training`
        : "Spartan Robotics 971 — Technical Training";
    }
    if (isHandlingPopState) return;
    if (window.history && window.history.pushState) {
      const currentHash = window.location.hash || "";
      if (currentHash !== hash) {
        window.history.pushState({ hash }, "", hash);
      }
    } else if (window.location) {
      window.location.hash = hash;
    }
  }

  let state = loadState();
  let quizRuntime = {
    quizId: null,
    started: false,
    qIndex: 0,
    selectedOption: null,
    checked: false,
    showHint: false,
    correctCount: 0
  };

  function loadState() {
    let fromStorage = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          fromStorage = parsed;
        }
      }
    } catch (e) {
      fromStorage = null;
    }

    const fromCookie = readProgressCookie();
    if (!fromStorage && !fromCookie) {
      return { ...defaultState };
    }
    const merged = fromStorage || fromCookie;
    if (fromStorage && fromCookie && !fromStorage.lastViewed && fromCookie.lastViewed) {
      merged.lastViewed = fromCookie.lastViewed;
    }
    if (!merged.lessonModeV3Migrated) {
      merged.lessonMode = "focus";
      merged.lessonModeV3Migrated = true;
    }
    if (!merged.sidebarStageV3Migrated) {
      const activeSt = (merged.lastViewed && merged.lastViewed.stageId) || merged.currentStageId || "stage-1";
      merged.openStagesInSidebar = { [activeSt]: true };
      merged.sidebarStageV3Migrated = true;
    }
    return {
      ...defaultState,
      ...merged,
      openStagesInSidebar: (merged && merged.openStagesInSidebar) || { ...defaultState.openStagesInSidebar },
      expandedHubLessons: (merged && merged.expandedHubLessons) || {}
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage errors
    }
    writeProgressCookie(state);
  }

  function getStages() {
    return window.ALL_CURRICULUM_STAGES || [];
  }

  function findLesson(lessonId) {
    for (const stage of getStages()) {
      for (const lesson of stage.lessons) {
        if (lesson.id === lessonId) {
          return { stage, lesson };
        }
      }
    }
    return null;
  }

  function isLessonCompleted(lesson) {
    if (lesson.type === "quiz") {
      return Boolean(state.completedQuizzes[lesson.quizId]);
    }
    if (!lesson.steps || !lesson.steps.length) return false;
    return lesson.steps.every((s) => Boolean(state.completedSteps[s.id]));
  }

  function computeCourseProgress() {
    let totalUnits = 0;
    let doneUnits = 0;
    for (const st of getStages()) {
      for (const l of st.lessons) {
        if (l.type === "quiz") {
          totalUnits += 1;
          if (state.completedQuizzes[l.quizId]) doneUnits += 1;
        } else {
          const steps = l.steps || [];
          totalUnits += steps.length;
          steps.forEach((s) => {
            if (state.completedSteps[s.id]) doneUnits += 1;
          });
        }
      }
    }
    const percent = totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0;
    return { doneUnits, totalUnits, percent };
  }

  function getStageStatus(st) {
    const totalL = st.lessons.length;
    if (!totalL) return "unstarted";
    const doneL = st.lessons.filter((l) => isLessonCompleted(l)).length;
    if (doneL === totalL) return "done";
    const anyStepDone = st.lessons.some((l) =>
      (l.steps || []).some((s) => Boolean(state.completedSteps[s.id]))
    );
    const isLastStage = Boolean(state.lastViewed && state.lastViewed.stageId === st.id);
    if (doneL > 0 || anyStepDone || isLastStage) return "in-progress";
    return "unstarted";
  }

  function getLessonNextStepIdx(lesson) {
    if (lesson.type === "quiz" || !lesson.steps || !lesson.steps.length) return 0;
    if (state.lastViewed && state.lastViewed.lessonId === lesson.id) {
      return Math.min(lesson.steps.length - 1, Math.max(0, state.lastViewed.stepIndex || 0));
    }
    const firstUnfinished = lesson.steps.findIndex((s) => !state.completedSteps[s.id]);
    return firstUnfinished >= 0 ? firstUnfinished : 0;
  }

  function getTabForDiscipline(discipline) {
    const map = {
      onboarding: "learning-course",
      cad: "cad",
      manufacturing: "manufacturing",
      electrical: "electrical",
      software: "software"
    };
    return map[discipline] || "learning-course";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatMathTex(tex) {
    return tex
      .replace(/\\text\{([^}]+)\}/g, "$1")
      .replace(/\\operatorname\{([^}]+)\}/g, "$1")
      .replace(/\\underbrace\{([^}]+)\}_\{([^}]+)\}/g, "($1)<sub>[$2]</sub>")
      .replace(/_\{([^}]+)\}/g, "<sub>$1</sub>")
      .replace(/_([A-Za-z0-9])/g, "<sub>$1</sub>")
      .replace(/\^\\circ/g, "°")
      .replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>")
      .replace(/\^([A-Za-z0-9])/g, "<sup>$1</sup>")
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1) / ($2)")
      .replace(/\\cdot/g, "·")
      .replace(/\\times/g, "×")
      .replace(/\\approx/g, "≈")
      .replace(/\\Omega/g, "Ω")
      .replace(/\\rightarrow/g, "→")
      .replace(/\\int/g, "∫")
      .replace(/\\dot\{r\}/g, "ṙ")
      .replace(/\\,/g, " ");
  }

  function formatInline(str) {
    const codes = [];
    let out = str.replace(/`([^`]+)`/g, (_, c) => {
      const idx = codes.length;
      codes.push(`<code>${escapeHtml(c)}</code>`);
      return `@@INLINECODE_${idx}@@`;
    });

    out = out.replace(/\$([^$\n]+)\$/g, (_, math) => {
      const idx = codes.length;
      codes.push(`<span style="font-family:ui-monospace,Menlo,monospace;font-weight:600;">${formatMathTex(math)}</span>`);
      return `@@INLINECODE_${idx}@@`;
    });

    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");

    out = out.replace(/(https?:\/\/[^\s)<]+)/g, (url) => {
      const idx = codes.length;
      codes.push(`<a href="${url}" target="_blank" rel="noopener">${url}</a>`);
      return `@@INLINECODE_${idx}@@`;
    });

    const glossary = window.GLOSSARY_TERMS || {};
    const glossaryPlaceholders = [];
    Object.keys(glossary)
      .sort((a, b) => b.length - a.length)
      .forEach((term) => {
        const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`\\b(${escapedTerm})\\b(?![^<]*>)`, "i");
        out = out.replace(regex, (match) => {
          const gIdx = glossaryPlaceholders.length;
          glossaryPlaceholders.push(`<span class="glossary-term" data-term="${escapeHtml(term)}">${match}</span>`);
          return `@@GLOSSARY_${gIdx}@@`;
        });
      });

    glossaryPlaceholders.forEach((gHtml, idx) => {
      out = out.replace(`@@GLOSSARY_${idx}@@`, gHtml);
    });

    codes.forEach((c, idx) => {
      out = out.replace(`@@INLINECODE_${idx}@@`, c);
    });
    return out;
  }

  window._codeSnippets = [];

  function formatRichText(mdText) {
    if (!mdText) return "";
    mdText = String(mdText).replace(/\\n/g, "\n");

    const codeBlocks = [];
    let text = mdText.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
      const idx = codeBlocks.length;
      const rawTrimmed = code.trim();
      const snippetIdx = window._codeSnippets.length;
      window._codeSnippets.push(rawTrimmed);
      const escaped = escapeHtml(rawTrimmed);
      codeBlocks.push(`
        <div class="code-block-wrap">
          <button class="code-copy-btn no-print" type="button" onclick="window.App.copyCodeBlock(${snippetIdx}, this)">Copy</button>
          <pre><code class="lang-${lang || "text"}">${escaped}</code></pre>
        </div>
      `);
      return `@@CODEBLOCK_${idx}@@`;
    });

    text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
      const idx = codeBlocks.length;
      codeBlocks.push(`<div style="margin:10px 0;padding:8px 12px;background:var(--bg-subtle);border-radius:6px;font-family:ui-monospace,Menlo,monospace;font-weight:600;text-align:center;">${formatMathTex(math.trim())}</div>`);
      return `\n@@CODEBLOCK_${idx}@@\n`;
    });

    const lines = text.split("\n");
    let html = "";
    let inUl = false;
    let inOl = false;

    function closeLists() {
      if (inUl) { html += "</ul>"; inUl = false; }
      if (inOl) { html += "</ol>"; inOl = false; }
    }

    for (let rawLine of lines) {
      const isSubBullet = /^\s{2,}[-*]\s+/.test(rawLine);
      const line = rawLine.trim();
      if (!line) {
        closeLists();
        continue;
      }
      if (line.startsWith("@@CODEBLOCK_")) {
        closeLists();
        html += line;
        continue;
      }
      if (line.startsWith("### ")) {
        closeLists();
        html += `<h3>${formatInline(line.slice(4))}</h3>`;
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        if (inOl) { html += "</ol>"; inOl = false; }
        if (!inUl) { html += "<ul>"; inUl = true; }
        const subStyle = isSubBullet ? ` style="margin-left:20px;list-style-type:circle;"` : "";
        html += `<li${subStyle}>${formatInline(line.slice(2))}</li>`;
      } else if (/^\d+\.\s+/.test(line)) {
        if (inUl) { html += "</ul>"; inUl = false; }
        if (!inOl) { html += "<ol>"; inOl = true; }
        html += `<li>${formatInline(line.replace(/^\d+\.\s+/, ""))}</li>`;
      } else {
        closeLists();
        html += `<p>${formatInline(line)}</p>`;
      }
    }
    closeLists();

    codeBlocks.forEach((block, i) => {
      html = html.replace(`@@CODEBLOCK_${i}@@`, block);
    });

    return html;
  }

  function renderVideoSection(step) {
    const override = state.customVideos[step.id];
    const videoUrl = override ? override.url : step.videoUrl;
    const videoCaption = (override && override.caption) ? override.caption : (step.videoCaption || "Video Tutorial");

    if (!videoUrl) {
      if (step.videoSlotNote) {
        return `
          <div class="video-slot-placeholder">
            <span>${escapeHtml(step.videoSlotNote)}</span>
            <button class="action-link-btn" onclick="window.App.openMentorStudio('${step.id}')">Attach Video</button>
          </div>
        `;
      }
      return "";
    }

    let embedHtml = "";
    const ytMatch = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    const driveMatch = videoUrl.match(/drive\.google\.com\/file\/d\/([^/]+)/);

    if (ytMatch) {
      embedHtml = `<iframe src="https://www.youtube.com/embed/${ytMatch[1]}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else if (driveMatch) {
      embedHtml = `<iframe src="https://drive.google.com/file/d/${driveMatch[1]}/preview" allow="autoplay" allowfullscreen></iframe>`;
    } else if (/\.(mp4|webm|ogg)(\?|$)/i.test(videoUrl)) {
      embedHtml = `<video controls preload="metadata" src="${escapeHtml(videoUrl)}"></video>`;
    } else {
      embedHtml = `<iframe src="${escapeHtml(videoUrl)}" allowfullscreen></iframe>`;
    }

    const hasImages = step.images && step.images.length > 0;
    return `
      <details class="video-embed-card" ${hasImages ? "" : "open"}>
        <summary class="video-caption-bar" style="cursor:pointer;list-style:none;">
          <span style="font-weight:600;color:var(--text-primary);">Video Walkthrough: ${escapeHtml(videoCaption)} <span style="font-weight:400;color:var(--text-muted);font-size:0.76rem;margin-left:6px;">(Click to expand player)</span></span>
          <a href="${escapeHtml(videoUrl)}" target="_blank" rel="noopener" onclick="event.stopPropagation();" style="font-weight:600;font-size:0.78rem;">Open Video ↗</a>
        </summary>
        <div class="video-frame-wrap">${embedHtml}</div>
      </details>
    `;
  }

  // Render Clean Single-Bar Top Navigation (Home · Course · Reference)
  function renderNavigation() {
    const subnavEl = document.getElementById("subnav-tabs");
    if (!subnavEl) return;

    const inCourse = state.currentView === "course" || state.currentView === "lesson" || state.currentView === "quiz";
    const targetCourseStage = (state.lastViewed && state.lastViewed.stageId) || state.currentStageId || "stage-1";

    const tabs = [
      {
        id: "home",
        label: "Home",
        active: state.currentView === "home",
        onclick: `window.App.selectTab('home')`
      },
      {
        id: "course",
        label: "Course",
        active: inCourse,
        onclick: `window.App.openCourseHub('${escapeHtml(targetCourseStage)}')`
      },
      {
        id: "reference",
        label: "Reference",
        active: state.currentView === "reference",
        onclick: `window.App.openReference('fasteners')`
      }
    ];

    subnavEl.innerHTML = tabs.map((tab) => `
      <li class="subnav-tab-item">
        <button class="subnav-tab-btn ${tab.active ? "active" : ""}" onclick="${tab.onclick}">
          ${escapeHtml(tab.label)}
        </button>
      </li>
    `).join("");
  }

  function syncRootAttributes() {
    if (typeof document === "undefined" || !document.documentElement) return;
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-view", state.currentView || "home");
    document.documentElement.setAttribute("data-sidebar-collapsed", state.sidebarCollapsed ? "true" : "false");
    setTimeout(() => {
      if (typeof window !== "undefined" && window.SpartanAssistant && typeof window.SpartanAssistant.refreshContext === "function") {
        window.SpartanAssistant.refreshContext();
      }
    }, 0);
  }

  function renderSidebar() {
    const sidebar = document.getElementById("course-sidebar");
    if (!sidebar) return;

    if (state.currentView === "home" || state.currentView === "course" || state.currentView === "reference") {
      sidebar.style.display = "none";
      return;
    }

    sidebar.style.display = "block";
    sidebar.classList.toggle("mobile-open", Boolean(state.mobileSidebarOpen));

    const stages = getStages();
    const activeStage = stages.find((s) => s.id === state.currentStageId) || stages[0];
    if (!activeStage) return;

    const hamburgerSvg = `
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <line x1="4" y1="6" x2="20" y2="6" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="18" x2="20" y2="18" />
      </svg>
    `;

    sidebar.innerHTML = `
      <div class="sidebar-collapsed-rail" onclick="window.App.handleSidebarRailClick()" title="Show project sections">
        ${hamburgerSvg}
        <span class="sidebar-rail-label">Project Sections</span>
      </div>
      <div class="sidebar-inner-content">
        <div class="reader-sidebar-header">
          <div class="reader-sidebar-top-actions">
            <button class="sidebar-all-projects-btn" onclick="window.App.openCourseHub('${escapeHtml(activeStage.id)}')">
              <span>←</span>
              <span>All Projects</span>
            </button>
            <button class="sidebar-collapse-icon-btn" onclick="window.App.handleSidebarCollapseBtn()" title="Collapse sidebar">
              ${hamburgerSvg}
            </button>
          </div>
          <div>
            <div class="reader-sidebar-proj-eyebrow">${escapeHtml(activeStage.code)}</div>
            <div class="reader-sidebar-proj-title">${escapeHtml(activeStage.title)}</div>
          </div>
        </div>

        <div class="reader-sections-list">
          ${activeStage.lessons.map((l) => {
            const isActive = state.currentView !== "reference" && l.id === state.currentLessonId;
            const isDone = isLessonCompleted(l);
            const steps = l.steps || [];
            const doneSteps = steps.filter((s) => Boolean(state.completedSteps[s.id])).length;
            const inProg = !isDone && (doneSteps > 0 || isActive);
            const nodeCls = isDone ? "done" : (inProg ? "in-progress" : "");

            return `
              <div>
                <a href="#lesson/${l.id}" class="reader-section-item ${isActive ? "active" : ""}" onclick="window.App.openLesson('${l.id}'); return false;">
                  <span class="reader-sec-node ${nodeCls}">
                    ${isDone ? CHECK_SVG : ""}
                  </span>
                  <span>${escapeHtml(l.title)}</span>
                </a>
                ${isActive && steps.length > 1 ? `
                  <ul class="sidebar-active-steps">
                    ${steps.map((sItem, sIdx) => {
                      const isCurrStep = state.lessonMode === "focus" && sIdx === state.currentStepIndex;
                      const sDone = Boolean(state.completedSteps[sItem.id]);
                      return `
                        <li>
                          <a href="#lesson/${l.id}/step-${sIdx}" class="sidebar-step-skim-link ${isCurrStep ? "current-step" : ""}" onclick="window.App.jumpToLessonStep('${l.id}', ${sIdx}); return false;">
                            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(sItem.title)}</span>
                            ${sDone ? `<span class="sidebar-done-dot" style="width:7px;height:7px;" title="Completed"></span>` : ""}
                          </a>
                        </li>
                      `;
                    }).join("")}
                  </ul>
                ` : ""}
              </div>
            `;
          }).join("")}

          <details class="sidebar-other-projects">
            <summary>
              <span>Switch Project</span>
              <span>▾</span>
            </summary>
            <div style="display:flex;flex-direction:column;gap:2px;margin-top:6px;">
              ${stages.filter((s) => s.id !== activeStage.id).map((st) => `
                <a href="#course/${st.id}" class="sidebar-step-skim-link" onclick="window.App.openCourseHub('${st.id}'); return false;">
                  <span>${escapeHtml(st.title)}</span>
                </a>
              `).join("")}
            </div>
          </details>
        </div>
      </div>
    `;
  }

  // Render Course & Project Dashboard Hub (Full-Height Left Project Timeline + Big Stage Buttons)
  function renderCourseHubView() {
    const mainEl = document.getElementById("main-canvas");
    if (!mainEl) return;

    const stages = getStages();
    if (!stages.length) return;
    const selectedStage = stages.find((s) => s.id === state.currentStageId) || stages[0];
    state.currentStageId = selectedStage.id;
    state.activeTab = getTabForDiscipline(selectedStage.discipline);

    syncRootAttributes();
    renderNavigation();
    renderSidebar();

    const { percent } = computeCourseProgress();

    mainEl.innerHTML = `
      <div class="course-hub-shell">
        <aside class="hub-left-col">
          <div class="hub-progress-card">
            <div class="hub-course-title">Spartan 971 Training</div>
            <div class="hub-progress-label">Overall Progress</div>
            <div class="hub-progress-track">
              <div class="hub-progress-fill ${percent === 100 ? "complete" : ""}" style="width:${percent}%;"></div>
            </div>
            <div class="hub-progress-sub">${percent}% complete</div>
          </div>

          <div class="hub-timeline-card">
            ${stages.map((st) => {
              const status = getStageStatus(st);
              const isSelected = st.id === selectedStage.id;
              const doneCount = st.lessons.filter((l) => isLessonCompleted(l)).length;
              return `
                <button class="hub-timeline-item ${isSelected ? "active" : ""} ${status === "done" ? "done" : ""}" onclick="window.App.openCourseHub('${st.id}')">
                  <span class="hub-node-circle ${status === "done" ? "done" : (status === "in-progress" ? "in-progress" : "")}">
                    ${status === "done" ? CHECK_SVG : ""}
                  </span>
                  <span class="hub-timeline-text">
                    <span class="hub-timeline-title">${escapeHtml(st.title)}</span>
                    <span class="hub-timeline-sub">${doneCount} of ${st.lessons.length} sections</span>
                  </span>
                </button>
              `;
            }).join("")}

            <button class="hub-timeline-item" onclick="window.App.openReference('fasteners')">
              <span class="hub-node-circle"></span>
              <span class="hub-timeline-text">
                <span class="hub-timeline-title">Reference Handbook &amp; Trainer Slides</span>
                <span class="hub-timeline-sub">Hole chart (.201"), Belt C2C, Keybinds &amp; Decks</span>
              </span>
            </button>
          </div>
        </aside>

        <div class="hub-right-workspace">
          <section class="hub-stage-card">
            <div class="hub-stage-eyebrow">
              ${escapeHtml(selectedStage.code)}${selectedStage.disciplineLabel ? ` • ${escapeHtml(selectedStage.disciplineLabel)}` : ""}${selectedStage.estimatedTime ? ` • ${escapeHtml(selectedStage.estimatedTime)}` : ""}
            </div>
            <h1 class="hub-stage-heading">${escapeHtml(selectedStage.title)}</h1>
            <p class="hub-stage-summary">${escapeHtml(selectedStage.summary)}</p>

            <div class="hub-parts-list">
              ${selectedStage.lessons.map((lesson) => {
                const isQuiz = lesson.type === "quiz";
                const steps = lesson.steps || [];
                const nextStepIdx = getLessonNextStepIdx(lesson);

                let partStatus = "unstarted";
                let metaText = "";
                let rightScoreText = "";

                if (isQuiz) {
                  const quizObj = (window.PRACTICE_QUIZZES || {})[lesson.quizId];
                  const qCount = quizObj ? quizObj.questions.length : 0;
                  const savedScore = state.completedQuizzes[lesson.quizId];
                  metaText = `${qCount} practice questions`;
                  if (savedScore && savedScore.total > 0) {
                    partStatus = "done";
                    rightScoreText = `${Math.round((savedScore.score / savedScore.total) * 100)}%`;
                  }
                } else {
                  const doneStepsCount = steps.filter((s) => Boolean(state.completedSteps[s.id])).length;
                  const isLastLesson = Boolean(state.lastViewed && state.lastViewed.lessonId === lesson.id);
                  const stepWord = steps.length === 1 ? "step" : "steps";
                  if (steps.length > 0 && doneStepsCount === steps.length) {
                    partStatus = "done";
                    metaText = `${steps.length} ${stepWord}${lesson.duration ? ` • ${lesson.duration}` : ""}`;
                  } else if (doneStepsCount > 0 || isLastLesson) {
                    partStatus = "in-progress";
                    metaText = `${doneStepsCount} of ${steps.length} ${stepWord} completed${lesson.duration ? ` • ${lesson.duration}` : ""}`;
                  } else {
                    metaText = `${steps.length} ${stepWord}${lesson.duration ? ` • ${lesson.duration}` : ""}`;
                  }
                }

                return `
                  <button class="hub-part-btn" onclick="window.App.openLesson('${lesson.id}', ${nextStepIdx})">
                    <div class="hub-part-left">
                      <span class="hub-node-circle ${partStatus === "done" ? "done" : (partStatus === "in-progress" ? "in-progress" : "")}" style="margin-top:2px;">
                        ${partStatus === "done" ? CHECK_SVG : ""}
                      </span>
                      <div>
                        <div class="hub-part-title">${escapeHtml(lesson.title)}</div>
                        <div class="hub-part-meta">${escapeHtml(metaText)}</div>
                      </div>
                    </div>
                    <div class="hub-part-right">
                      ${rightScoreText ? `<span class="hub-part-score">${escapeHtml(rightScoreText)}</span>` : ""}
                      <span class="hub-part-chevron" aria-hidden="true">›</span>
                    </div>
                  </button>
                `;
              }).join("")}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  // Render Simplified Home Page (Hero + Continue CTA + 4 Core Subteam Tracks + High-Res 971 Photos)
  function renderHomeView() {
    const mainEl = document.getElementById("main-canvas");
    if (!mainEl) return;
    syncRootAttributes();

    let resumeLabel = "";
    if (state.lastViewed && state.lastViewed.lessonId) {
      const lvFound = findLesson(state.lastViewed.lessonId);
      if (lvFound) {
        const stepCount = (lvFound.lesson.steps || []).length;
        const stepNum = Math.min(stepCount, Math.max(1, (state.lastViewed.stepIndex || 0) + 1));
        const stepSuffix = stepCount > 1 ? ` (Step ${stepNum})` : "";
        resumeLabel = `Continue: ${lvFound.stage.code} • ${lvFound.lesson.title}${stepSuffix}`;
      }
    }

    const hasAnyProgress = Boolean(
      resumeLabel ||
      Object.keys(state.completedSteps || {}).length > 0 ||
      Object.keys(state.completedQuizzes || {}).length > 0
    );

    mainEl.innerHTML = `
      <div class="home-wrapper">
        <section class="frc-hero">
          <div class="frc-hero-text" style="max-width:760px;">
            <h1 class="frc-hero-title">Spartan Robotics 971 Training</h1>
            <p class="frc-hero-sub">
              The technical curriculum and engineering reference for FRC Team 971 and 9584.
            </p>
            <div class="frc-hero-actions">
              ${resumeLabel ? `
                <button class="pill-cta" onclick="window.App.resumeLastViewed()">
                  <span>${escapeHtml(resumeLabel)}</span>
                  <span>→</span>
                </button>
              ` : `
                <button class="pill-cta" onclick="window.App.openCourseHub('stage-1')">
                  <span>Start Learning</span>
                  <span>→</span>
                </button>
              `}
              ${hasAnyProgress ? `
                <button class="resume-link-quiet" onclick="window.App.resetProgress()">
                  Reset Progress
                </button>
              ` : ""}
            </div>
          </div>
        </section>

        <section class="citrus-section">
          <h2 class="citrus-heading">TECHNICAL TRAINING</h2>

          <div class="citrus-row">
            <div class="citrus-btn-stack">
              <button class="citrus-track-btn" onclick="window.App.openCourseHub('stage-2')">
                <span>
                  <span class="citrus-track-title">Mechanical &amp; CAD</span>
                  <span class="citrus-track-sub">Onshape setup, Name Tag project, Gearboxes &amp; Full Robot</span>
                </span>
                <span class="citrus-track-arrow">→</span>
              </button>
              <button class="citrus-track-btn" onclick="window.App.openCourseHub('stage-3')">
                <span>
                  <span class="citrus-track-title">Manufacturing &amp; Shop</span>
                  <span class="citrus-track-sub">Lab safety, Bambu P1S 3D printing, Lathe, Router &amp; Mill</span>
                </span>
                <span class="citrus-track-arrow">→</span>
              </button>
            </div>
            <div class="citrus-photo-box">
              <img src="assets/media/home/971-robot-fiddler-2025.jpg" alt="Team 971 Competition Robot Fiddler" />
            </div>
          </div>

          <div class="citrus-row reverse">
            <div class="citrus-photo-box">
              <img src="assets/media/home/971-electrical-software-bringup.jpg" alt="Team 971 Electrical & Software Bringup Lab" />
            </div>
            <div class="citrus-btn-stack">
              <button class="citrus-track-btn" onclick="window.App.openCourseHub('stage-4')">
                <span>
                  <span class="citrus-track-title">Electrical &amp; Wiring</span>
                  <span class="citrus-track-sub">Power distribution, CAN bus, crimping, soldering &amp; debugging</span>
                </span>
                <span class="citrus-track-arrow">→</span>
              </button>
              <button class="citrus-track-btn" onclick="window.App.openCourseHub('stage-7')">
                <span>
                  <span class="citrus-track-title">Robot Software</span>
                  <span class="citrus-track-sub">Git, WPILib simulator, Phoenix 6 PID, Swerve &amp; B-Line Autos</span>
                </span>
                <span class="citrus-track-arrow">→</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderStepInnerBody(step) {
    const toolsMap = window.TOOL_ICONS || {};

    let toolsHtml = "";
    if (step.tools && step.tools.length) {
      toolsHtml = `
        <div class="tools-chips-row">
          ${step.tools.map((tKey) => {
            const t = toolsMap[tKey];
            if (!t) return "";
            return `
              <div class="tool-chip">
                <img src="${escapeHtml(t.icon)}" alt="${escapeHtml(t.name)}" loading="lazy" />
                <span class="tool-chip-name">${escapeHtml(t.name)}</span>
                <span class="tool-chip-key">${escapeHtml(t.keybind)}</span>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    let calloutsHtml = "";
    if (step.callouts && step.callouts.length) {
      calloutsHtml = step.callouts.map((c) => {
        if (c.type === "quiz") {
          return `
            <div class="callout-box">
              <div class="callout-title">${escapeHtml(c.title)}</div>
              <details style="margin-top:4px;cursor:pointer;">
                <summary style="font-weight:600;color:var(--accent);font-size:0.85rem;">Show Answer</summary>
                <div class="callout-text" style="margin-top:6px;">${escapeHtml(c.text)}</div>
              </details>
            </div>
          `;
        }
        return `
          <div class="callout-box ${escapeHtml(c.type || "note")}">
            <div class="callout-title">${escapeHtml(c.title)}</div>
            <div class="callout-text">${escapeHtml(c.text)}</div>
          </div>
        `;
      }).join("");
    }

    let imagesHtml = "";
    if (step.images && step.images.length) {
      imagesHtml = `
        <div class="step-images-grid">
          ${step.images.map((img) => `
            <figure class="step-figure" onclick="window.App.openLightbox('${escapeHtml(img.src)}', '${escapeHtml(img.caption || "")}')">
              <div class="step-figure-img-wrap">
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption || step.title)}" loading="lazy" />
              </div>
              ${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ""}
            </figure>
          `).join("")}
        </div>
      `;
    }

    return `
      <div class="step-body">${formatRichText(step.body)}</div>
      ${toolsHtml}
      ${calloutsHtml}
      ${imagesHtml}
      ${renderVideoSection(step)}
    `;
  }

  const BACK_ARROW_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`;

  // Render Lesson or Quiz View (Clean Top-Progress Reader + Big Text + Big Floating Bottom Bar)
  function renderLessonOrQuiz() {
    const found = findLesson(state.currentLessonId);
    if (!found) {
      state.currentView = "home";
      renderAll();
      return;
    }

    const { stage, lesson } = found;
    state.currentStageId = stage.id;
    state.openStagesInSidebar[stage.id] = true;
    state.activeTab = getTabForDiscipline(lesson.discipline || stage.discipline);

    syncRootAttributes();

    if (lesson.type === "quiz") {
      renderQuizView(stage, lesson);
      return;
    }

    const steps = lesson.steps || [];
    if (state.currentStepIndex >= steps.length) state.currentStepIndex = 0;
    if (state.currentStepIndex < 0) state.currentStepIndex = 0;

    const activeStep = steps[state.currentStepIndex];

    state.lastViewed = {
      stageId: stage.id,
      stageTitle: `${stage.code}: ${stage.title}`,
      lessonId: lesson.id,
      title: lesson.title,
      stepIndex: state.currentStepIndex
    };
    saveState();
    renderNavigation();
    renderSidebar();

    const mainEl = document.getElementById("main-canvas");
    const isFocusMode = state.lessonMode === "focus" && steps.length >= 1;

    const stageLessonIdx = stage.lessons.findIndex((l) => l.id === lesson.id);
    const prevInStage = stageLessonIdx > 0 ? stage.lessons[stageLessonIdx - 1] : null;
    const nextInStage = stageLessonIdx >= 0 && stageLessonIdx < stage.lessons.length - 1 ? stage.lessons[stageLessonIdx + 1] : null;

    if (isFocusMode && activeStep) {
      const stepIdx = state.currentStepIndex;
      const isStepDone = Boolean(state.completedSteps[activeStep.id]);
      const progressPct = Math.max(6, Math.round(((stepIdx + 1) / steps.length) * 100));

      let prevBtnHtml = "";
      if (stepIdx > 0) {
        prevBtnHtml = `<button class="floating-nav-btn prev" onclick="window.App.goToStep(${stepIdx - 1})">‹ Previous</button>`;
      } else if (prevInStage) {
        const prevLastStep = Math.max(0, ((prevInStage.steps && prevInStage.steps.length) || 1) - 1);
        prevBtnHtml = `<button class="floating-nav-btn prev" onclick="window.App.openLesson('${prevInStage.id}', ${prevLastStep})">‹ Previous Section</button>`;
      } else {
        prevBtnHtml = `<button class="floating-nav-btn prev" disabled>‹ Previous</button>`;
      }

      let nextBtnHtml = "";
      if (stepIdx < steps.length - 1) {
        nextBtnHtml = `<button class="floating-nav-btn next" onclick="window.App.completeAndNextStep('${activeStep.id}', ${stepIdx + 1})">Next ›</button>`;
      } else if (nextInStage) {
        nextBtnHtml = `<button class="floating-nav-btn next" onclick="window.App.completeStepAndOpenLesson('${activeStep.id}', '${nextInStage.id}')">Next Section ›</button>`;
      } else {
        nextBtnHtml = `<button class="floating-nav-btn next" onclick="window.App.completeStepAndOpenHub('${activeStep.id}', '${stage.id}')">Finish Project ›</button>`;
      }

      let stepWidgetHtml = "";
      if (lesson.interactiveWidget === "scavenger-hunt") {
        stepWidgetHtml = renderScavengerHuntWidget();
      } else if (lesson.interactiveWidget === "gearbox-calculator" && stepIdx === 0) {
        stepWidgetHtml = renderGearboxCalculatorWidget();
      } else if (lesson.interactiveWidget === "print-flashcards" && stepIdx === 1) {
        stepWidgetHtml = renderPrintFlashcardsWidget();
      }

      mainEl.innerHTML = `
        <div class="reader-page-wrap">
          <div class="reader-top-header no-print">
            <div class="reader-progress-track">
              <div class="reader-progress-fill" style="width:${progressPct}%;"></div>
            </div>
            <div class="reader-controls-row">
              <div class="reader-controls-left">
                <button class="reader-circle-back-btn" onclick="window.App.openCourseHub('${stage.id}')" title="Back to Project Overview">
                  ${BACK_ARROW_SVG}
                </button>
                <div class="reader-crumb-meta">
                  <span class="reader-crumb-stage">${escapeHtml(stage.title)}</span>
                  <span class="reader-crumb-section">${escapeHtml(lesson.title)}</span>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                ${lesson.interactiveWidget === "scavenger-hunt" ? `
                  <button class="action-link-btn" onclick="window.print()">Print Sheet</button>
                ` : ""}
                <button class="step-check-btn ${isStepDone ? "completed" : ""}" onclick="window.App.toggleStepComplete('${activeStep.id}')">
                  ${isStepDone ? "Completed" : "Mark Complete"}
                </button>
                ${steps.length > 1 ? `
                  <div class="mode-toggle-group">
                    <button class="mode-toggle-btn active" onclick="window.App.setLessonMode('focus')">
                      Step-by-Step
                    </button>
                    <button class="mode-toggle-btn" onclick="window.App.setLessonMode('scroll')">
                      All Steps (${steps.length})
                    </button>
                  </div>
                ` : ""}
              </div>
            </div>
          </div>

          <article class="reader-article-col">
            <h1 class="reader-step-heading">${escapeHtml(activeStep.title)}</h1>
            ${renderStepInnerBody(activeStep)}
            ${stepWidgetHtml}
          </article>

          <nav class="floating-step-bar" aria-label="Step navigation">
            ${prevBtnHtml}
            <span class="floating-step-counter">${stepIdx + 1} / ${steps.length}</span>
            ${nextBtnHtml}
          </nav>
        </div>
      `;

      if (lesson.interactiveWidget === "gearbox-calculator" && stepIdx === 0) {
        updateCalculator();
      }
      return;
    }

    // All-Steps Skim Mode ("scroll")
    const allLessons = [];
    for (const s of getStages()) {
      for (const l of s.lessons) {
        allLessons.push({ stage: s, lesson: l });
      }
    }
    const currFlatIdx = allLessons.findIndex((x) => x.lesson.id === lesson.id);
    const prevLessonObj = currFlatIdx > 0 ? allLessons[currFlatIdx - 1] : null;
    const nextLessonObj = currFlatIdx < allLessons.length - 1 ? allLessons[currFlatIdx + 1] : null;

    mainEl.innerHTML = `
      <div class="reader-page-wrap">
        <div class="reader-top-header no-print">
          <div class="reader-controls-row">
            <div class="reader-controls-left">
              <button class="reader-circle-back-btn" onclick="window.App.openCourseHub('${stage.id}')" title="Back to Project Overview">
                ${BACK_ARROW_SVG}
              </button>
              <div class="reader-crumb-meta">
                <span class="reader-crumb-stage">${escapeHtml(stage.title)}</span>
                <span class="reader-crumb-section">${escapeHtml(lesson.title)}</span>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              ${lesson.interactiveWidget === "scavenger-hunt" ? `
                <button class="action-link-btn" onclick="window.print()">Print Sheet</button>
              ` : ""}
              ${steps.length > 1 ? `
                <div class="mode-toggle-group">
                  <button class="mode-toggle-btn" onclick="window.App.setLessonMode('focus')">
                    Step-by-Step
                  </button>
                  <button class="mode-toggle-btn active" onclick="window.App.setLessonMode('scroll')">
                    All Steps (${steps.length})
                  </button>
                </div>
              ` : ""}
            </div>
          </div>
        </div>

        <div class="lesson-layout-wrap" style="padding:32px 40px 80px;">
          <div class="lesson-container">
            <div class="lesson-top-bar">
              <div>
                <div class="lesson-unit-label">${escapeHtml(stage.code)} — ${escapeHtml(stage.title)}</div>
                <h1 class="lesson-main-title">${escapeHtml(lesson.title)}</h1>
              </div>
            </div>

            ${steps.map((step, idx) => renderSingleStepSection(step, idx)).join("")}

            ${lesson.interactiveWidget === "scavenger-hunt" ? renderScavengerHuntWidget() : ""}
            ${lesson.interactiveWidget === "gearbox-calculator" ? renderGearboxCalculatorWidget() : ""}
            ${lesson.interactiveWidget === "print-flashcards" ? renderPrintFlashcardsWidget() : ""}

            <div class="pagination-row">
              ${prevLessonObj ? `
                <div class="pagination-card prev" onclick="window.App.openLesson('${prevLessonObj.lesson.id}')">
                  <span class="pagination-dir">← Previous</span>
                  <span class="pagination-title">${escapeHtml(prevLessonObj.lesson.title)}</span>
                </div>
              ` : `<div></div>`}
              ${nextLessonObj ? `
                <div class="pagination-card next" onclick="window.App.openLesson('${nextLessonObj.lesson.id}')">
                  <span class="pagination-dir">Next →</span>
                  <span class="pagination-title">${escapeHtml(nextLessonObj.lesson.title)}</span>
                </div>
              ` : `<div></div>`}
            </div>
          </div>

          ${steps.length > 1 ? `
            <aside class="lesson-toc-aside">
              <div class="lesson-toc-heading">On This Page</div>
              <ul class="lesson-toc-list">
                ${steps.map((st, idx) => `
                  <li>
                    <a href="#step-${st.id}" class="lesson-toc-link ${idx === 0 ? "active" : ""}" data-step-id="step-${st.id}" onclick="window.App.scrollToStep('${st.id}'); return false;">
                      ${escapeHtml(st.title)}
                    </a>
                  </li>
                `).join("")}
              </ul>
            </aside>
          ` : ""}
        </div>
      </div>
    `;

    if (lesson.interactiveWidget === "gearbox-calculator") {
      updateCalculator();
    }
  }

  function renderSingleStepSection(step) {
    const isDone = Boolean(state.completedSteps[step.id]);
    return `
      <section class="step-section" id="step-${step.id}">
        <div class="step-section-header">
          <h2 class="step-section-title">${escapeHtml(step.title)}</h2>
          <button class="step-check-btn ${isDone ? "completed" : ""}" onclick="window.App.toggleStepComplete('${step.id}')">
            ${isDone ? "Completed" : "Mark Complete"}
          </button>
        </div>
        ${renderStepInnerBody(step)}
      </section>
    `;
  }

  // Render Practice Quiz (Clean 971 Theme, Large Typography, zero emojis)
  function renderQuizView(stage, lesson) {
    const quiz = (window.PRACTICE_QUIZZES || {})[lesson.quizId];
    if (!quiz) return;

    if (quizRuntime.quizId !== quiz.id) {
      quizRuntime = {
        quizId: quiz.id,
        started: false,
        qIndex: 0,
        selectedOption: null,
        checked: false,
        showHint: false,
        correctCount: 0
      };
    }

    state.lastViewed = {
      stageId: stage.id,
      stageTitle: `${stage.code}: ${stage.title}`,
      lessonId: lesson.id,
      title: lesson.title,
      stepIndex: 0
    };
    saveState();
    syncRootAttributes();
    renderNavigation();
    renderSidebar();

    const mainEl = document.getElementById("main-canvas");
    const totalQ = quiz.questions.length;
    const savedQuiz = state.completedQuizzes[quiz.id];
    const qPct = quizRuntime.started
      ? Math.max(8, Math.round(((quizRuntime.qIndex + 1) / totalQ) * 100))
      : (savedQuiz ? 100 : 8);

    const topHeaderHtml = `
      <div class="reader-top-header no-print">
        <div class="reader-progress-track">
          <div class="reader-progress-fill" style="width:${qPct}%;"></div>
        </div>
        <div class="reader-controls-row">
          <div class="reader-controls-left">
            <button class="reader-circle-back-btn" onclick="window.App.openCourseHub('${stage.id}')" title="Back to Project Overview">
              ${BACK_ARROW_SVG}
            </button>
            <div class="reader-crumb-meta">
              <span class="reader-crumb-stage">${escapeHtml(stage.title)}</span>
              <span class="reader-crumb-section">${escapeHtml(quiz.title)}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    if (!quizRuntime.started) {
      mainEl.innerHTML = `
        <div class="reader-page-wrap">
          ${topHeaderHtml}
          <div class="reader-article-col">
            <h1 class="reader-step-heading">${escapeHtml(quiz.title)}</h1>
            <div class="ka-quiz-banner">
              <h2>${savedQuiz ? `Completed (${Math.round((savedQuiz.score / savedQuiz.total) * 100)}% — ${savedQuiz.score} of ${savedQuiz.total})` : "Ready to practice?"}</h2>
              <p>${totalQ} practice questions</p>
              <div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;">
                <button class="btn-primary" style="padding:12px 28px;font-size:1.0rem;" onclick="window.App.startQuiz()">
                  ${savedQuiz ? "Practice Again →" : "Start Practice →"}
                </button>
                ${savedQuiz ? `
                  <button class="action-link-btn" style="background:transparent;color:#f3f4f6;border-color:rgba(255,255,255,0.28);padding:11px 22px;font-size:0.95rem;" onclick="window.App.openCourseHub('${stage.id}')">
                    Back to Project
                  </button>
                ` : ""}
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const q = quiz.questions[quizRuntime.qIndex];
    const letters = ["A", "B", "C", "D"];

    mainEl.innerHTML = `
      <div class="reader-page-wrap">
        ${topHeaderHtml}
        <div class="reader-article-col">
          <div class="ka-question-card">
            <div class="ka-q-progress">Question ${quizRuntime.qIndex + 1} of ${totalQ}</div>
            <div class="ka-q-prompt">${escapeHtml(q.prompt)}</div>
            <div class="ka-options-list">
              ${q.options.map((opt, idx) => {
                let cls = "";
                if (quizRuntime.selectedOption === idx) cls = "selected";
                if (quizRuntime.checked) {
                  if (idx === q.correctIndex) cls = "correct";
                  else if (quizRuntime.selectedOption === idx) cls = "wrong";
                }
                return `
                  <button class="ka-option-btn ${cls}" onclick="window.App.selectQuizOption(${idx})" ${quizRuntime.checked ? "disabled" : ""}>
                    <span class="ka-letter-circle">${letters[idx] || idx + 1}</span>
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `;
              }).join("")}
            </div>

            ${quizRuntime.showHint && !quizRuntime.checked ? `
              <div class="callout-box" style="margin-bottom:16px;">
                <div class="callout-title">Hint</div>
                <div class="callout-text">${escapeHtml(q.hint)}</div>
              </div>
            ` : ""}

            ${quizRuntime.checked ? `
              <div class="callout-box ${quizRuntime.selectedOption === q.correctIndex ? "tip" : "warning"}" style="margin-bottom:16px;">
                <div class="callout-title">
                  ${quizRuntime.selectedOption === q.correctIndex ? "Correct" : "Explanation"}
                </div>
                <div class="callout-text">${escapeHtml(q.explanation)}</div>
              </div>
            ` : ""}

            <div style="display:flex;align-items:center;justify-content:space-between;padding-top:16px;border-top:1px solid var(--border-subtle);">
              <button class="action-link-btn" style="padding:8px 14px;font-size:0.92rem;" onclick="window.App.toggleQuizHint()">
                ${quizRuntime.showHint ? "Hide Hint" : "Show Hint"}
              </button>
              <div>
                ${!quizRuntime.checked ? `
                  <button class="btn-primary" style="padding:11px 24px;font-size:0.98rem;" onclick="window.App.checkQuizAnswer()" ${quizRuntime.selectedOption === null ? "disabled style='opacity:0.5;cursor:default;padding:11px 24px;font-size:0.98rem;'" : ""}>
                    Check Answer
                  </button>
                ` : `
                  <button class="btn-primary" style="padding:11px 24px;font-size:0.98rem;" onclick="window.App.nextQuizQuestion()">
                    ${quizRuntime.qIndex < totalQ - 1 ? "Next Question →" : "Finish →"}
                  </button>
                `}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderScavengerHuntWidget() {
    const v1 = (window.REFERENCE_DATA && window.REFERENCE_DATA.scavengerHuntV1) || [];
    const v2 = (window.REFERENCE_DATA && window.REFERENCE_DATA.scavengerHuntV2) || [];

    const renderList = (items, title) => {
      const doneCount = items.filter((it) => state.scavengerChecked[it.id]).length;
      return `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <h3 style="font-size:1rem;font-weight:700;">${escapeHtml(title)}</h3>
            <span style="font-size:0.78rem;color:var(--text-muted);font-weight:600;">${doneCount} / ${items.length}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${items.map((it) => {
              const checked = Boolean(state.scavengerChecked[it.id]);
              return `
                <label style="display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:6px;border:1px solid var(--border-subtle);background:${checked ? "var(--green-soft)" : "var(--bg-page)"};cursor:pointer;">
                  <input type="checkbox" ${checked ? "checked" : ""} onchange="window.App.toggleScavengerItem('${it.id}')" style="margin-top:4px;" />
                  <div>
                    <div style="font-weight:600;font-size:0.88rem;">${escapeHtml(it.name)}</div>
                    <div style="font-size:0.78rem;color:var(--text-secondary);">${escapeHtml(it.hint)}</div>
                  </div>
                </label>
              `;
            }).join("")}
          </div>
        </div>
      `;
    };

    return `
      <div class="widget-panel">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;">
          ${renderList(v1, "List V1")}
          ${renderList(v2, "List V2")}
        </div>
      </div>
    `;
  }

  const PRINT_FLASHCARDS = [
    {
      id: "pf-1",
      title: "Contoured 3D Camera Mount",
      img: "assets/media/printing3d/image14.png",
      shouldPrint: true,
      reason: "YES — Complex 3D contours and light-load sensor/camera mounts are ideal for the Bambu P1S."
    },
    {
      id: "pf-2",
      title: "Simple Round Spacer",
      img: "assets/media/intro/image38.png",
      shouldPrint: false,
      reason: "NO — Cut round aluminum or plastic stock on the Lathe in under 2 minutes."
    },
    {
      id: "pf-3",
      title: "Custom Pulleys & Molded Rollers",
      img: "assets/media/printing3d/image22.png",
      shouldPrint: true,
      reason: "YES — Custom 3D pulley profiles and light-load rollers are great Bambu P1S prints."
    },
    {
      id: "pf-4",
      title: "Flat 2D Structural Plate",
      img: "assets/media/intro/image40.png",
      shouldPrint: false,
      reason: "NO — Machine flat 2D plates from aluminum or polycarbonate on the CNC Router."
    }
  ];
  const printCardAnswers = {};

  function renderPrintFlashcardsWidget() {
    return `
      <div class="widget-panel">
        <div style="margin-bottom:12px;">
          <h3 style="font-size:1.05rem;font-weight:700;">Quick Check: Print or Machine?</h3>
          <p style="font-size:0.84rem;color:var(--text-secondary);">
            Select whether each part should be 3D printed on the Bambu P1S or machined on shop tools.
          </p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;">
          ${PRINT_FLASHCARDS.map((card) => {
            const ans = printCardAnswers[card.id];
            const answered = ans !== undefined;
            const isCorrect = answered && ans === card.shouldPrint;
            return `
              <div style="border:1px solid var(--border-color);border-radius:8px;padding:12px;background:var(--bg-page);display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <div style="font-weight:700;font-size:0.88rem;margin-bottom:8px;">${escapeHtml(card.title)}</div>
                  <div style="background:#ffffff;border-radius:6px;padding:6px;height:140px;display:flex;align-items:center;justify-content:center;margin-bottom:8px;overflow:hidden;">
                    <img src="${escapeHtml(card.img)}" alt="${escapeHtml(card.title)}" style="max-width:100%;max-height:126px;object-fit:contain;display:block;" />
                  </div>
                </div>
                <div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                    <button class="action-link-btn" style="${answered && ans === true ? "border-color:var(--spartan-gold);font-weight:700;" : ""}" onclick="window.App.answerPrintCard('${card.id}', true)">
                      Print (3DP)
                    </button>
                    <button class="action-link-btn" style="${answered && ans === false ? "border-color:var(--spartan-gold);font-weight:700;" : ""}" onclick="window.App.answerPrintCard('${card.id}', false)">
                      Machine It
                    </button>
                  </div>
                  ${answered ? `
                    <div style="margin-top:8px;font-size:0.78rem;padding:6px 8px;border-radius:4px;background:${isCorrect ? "var(--green-soft)" : "var(--warn-soft)"};color:var(--text-primary);">
                      <strong>${isCorrect ? "Correct:" : "Note:"}</strong> ${escapeHtml(card.reason)}
                    </div>
                  ` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderGearboxCalculatorWidget() {
    return `
      <div class="widget-panel" id="gearbox-calc-widget">
        <h3 style="font-size:1.1rem;font-weight:700;margin-bottom:4px;">Gear Ratio &amp; Belt C2C (+0.003") Calculator</h3>
        <p style="font-size:0.84rem;color:var(--text-secondary);">
          Compute 1- or 2-stage reductions, 20 DP gear center distances, and HTD 5mm belt C2C with the 971 +0.003 in oversize.
        </p>

        <div class="calc-grid">
          <div class="calc-field">
            <label>Motor</label>
            <select id="calc-motor" onchange="window.App.updateCalculator()">
              <option value="6000">Kraken X60 (6000 RPM)</option>
              <option value="5800">Kraken X60 FOC (5800 RPM)</option>
              <option value="6380">Falcon 500 (6380 RPM)</option>
              <option value="5676">REV NEO (5676 RPM)</option>
            </select>
          </div>
          <div class="calc-field">
            <label>Stage 1 Driving Teeth (N1)</label>
            <input type="number" id="calc-n1" value="12" min="8" max="120" oninput="window.App.updateCalculator()" />
          </div>
          <div class="calc-field">
            <label>Stage 1 Driven Teeth (N2)</label>
            <input type="number" id="calc-n2" value="60" min="8" max="120" oninput="window.App.updateCalculator()" />
          </div>
          <div class="calc-field">
            <label>Stage 2 Driving Teeth (1 = None)</label>
            <input type="number" id="calc-n3" value="18" min="1" max="120" oninput="window.App.updateCalculator()" />
          </div>
          <div class="calc-field">
            <label>Stage 2 Driven Teeth (1 = None)</label>
            <input type="number" id="calc-n4" value="36" min="1" max="120" oninput="window.App.updateCalculator()" />
          </div>
          <div class="calc-field">
            <label>Belt Teeth (HTD 5mm)</label>
            <input type="number" id="calc-belt-teeth" value="70" min="20" max="300" oninput="window.App.updateCalculator()" />
          </div>
        </div>

        <div class="calc-results-row" id="calc-results-box"></div>
      </div>
    `;
  }

  function updateCalculator() {
    const box = document.getElementById("calc-results-box");
    if (!box) return;
    const rpm = parseFloat(document.getElementById("calc-motor")?.value || 6000);
    const n1 = Math.max(1, parseFloat(document.getElementById("calc-n1")?.value || 12));
    const n2 = Math.max(1, parseFloat(document.getElementById("calc-n2")?.value || 60));
    const n3 = Math.max(1, parseFloat(document.getElementById("calc-n3")?.value || 1));
    const n4 = Math.max(1, parseFloat(document.getElementById("calc-n4")?.value || 1));
    const beltTeeth = Math.max(10, parseFloat(document.getElementById("calc-belt-teeth")?.value || 70));

    const ratio1 = n2 / n1;
    const ratio2 = n4 / n3;
    const totalRatio = ratio1 * ratio2;
    const outRpm = rpm / totalRatio;
    const gearC2C = (n1 + n2) / 40.0;

    const pitchIn = 5.0 / 25.4;
    const beltLength = beltTeeth * pitchIn;
    const avgTeeth = (n1 + n2) / 2.0;
    const diffTeeth = Math.abs(n2 - n1);
    const rawBeltC2C = (beltLength - avgTeeth * pitchIn) / 2.0 - (Math.pow(diffTeeth * pitchIn, 2) / (8 * Math.PI * Math.PI * Math.max(1, (beltLength - avgTeeth * pitchIn) / 2.0)));
    const validBelt = rawBeltC2C > 0.5;
    const c2c971 = rawBeltC2C + 0.003;

    box.innerHTML = `
      <div class="calc-stat-card">
        <div class="calc-stat-label">Total Ratio</div>
        <div class="calc-stat-val">${totalRatio.toFixed(2)} : 1</div>
      </div>
      <div class="calc-stat-card">
        <div class="calc-stat-label">Output Speed</div>
        <div class="calc-stat-val">${Math.round(outRpm)} RPM</div>
      </div>
      <div class="calc-stat-card">
        <div class="calc-stat-label">20 DP Gear C2C</div>
        <div class="calc-stat-val">${gearC2C.toFixed(3)} in</div>
      </div>
      <div class="calc-stat-card">
        <div class="calc-stat-label">971 Belt C2C (+0.003")</div>
        <div class="calc-stat-val">${validBelt ? c2c971.toFixed(3) + " in" : "N/A"}</div>
      </div>
    `;
  }

  function renderReferenceView(sectionFocus) {
    const mainEl = document.getElementById("main-canvas");
    if (!mainEl) return;

    const fasteners = (window.REFERENCE_DATA && window.REFERENCE_DATA.fastenersAndHoles) || [];
    const slideGroups = (window.REFERENCE_DATA && window.REFERENCE_DATA.trainerSlideshows) || [];
    const trainerDocs = (window.REFERENCE_DATA && window.REFERENCE_DATA.trainerDocs) || [];
    const toolsMap = window.TOOL_ICONS || {};
    const activeSec = sectionFocus || "fasteners";

    mainEl.innerHTML = `
      <div class="reference-page-wrap">
        <div class="lesson-container reference-wide-container">
          <div class="lesson-top-bar">
            <div>
              <div class="lesson-unit-label">Reference Handbook</div>
              <h1 class="lesson-main-title">Fasteners, Calculator, Keybinds &amp; Trainer Decks</h1>
            </div>
            <button class="action-link-btn no-print" onclick="window.print()">Print Sheet</button>
          </div>

          <nav class="ref-jump-bar no-print" aria-label="Reference sections">
            <button class="ref-jump-pill ${activeSec === "fasteners" ? "active" : ""}" onclick="window.App.openReference('fasteners')">
              Fasteners &amp; Hole Chart
            </button>
            <button class="ref-jump-pill ${activeSec === "calculator" ? "active" : ""}" onclick="window.App.openReference('calculator')">
              Ratio &amp; Belt Calculator
            </button>
            <button class="ref-jump-pill ${activeSec === "keybinds" ? "active" : ""}" onclick="window.App.openReference('keybinds')">
              Onshape Keybinds
            </button>
            <button class="ref-jump-pill ${activeSec === "slideshows" ? "active" : ""}" onclick="window.App.openReference('slideshows')">
              Trainer Slideshows &amp; Decks
            </button>
          </nav>

          <section class="step-section" id="ref-fasteners">
            <h2 class="step-section-title" style="margin-bottom:12px;">971 Fasteners &amp; Hole Sizes (.201" Clearance / .159" Tap)</h2>
            <div style="overflow-x:auto;">
              <table class="ref-table">
                <thead>
                  <tr>
                    <th>Fastener / Feature</th>
                    <th>Spec</th>
                    <th>971 Clearance Hole</th>
                    <th>Tap Drill</th>
                    <th>Tools</th>
                  </tr>
                </thead>
                <tbody>
                  ${fasteners.map((f) => `
                    <tr>
                      <td><strong>${escapeHtml(f.item)}</strong></td>
                      <td>${escapeHtml(f.spec)}</td>
                      <td><strong>${escapeHtml(f.clearanceClose)}</strong></td>
                      <td><code>${escapeHtml(f.tapDrill)}</code></td>
                      <td>${escapeHtml(f.tools)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </section>

          <section class="step-section" id="ref-calculator">
            ${renderGearboxCalculatorWidget()}
          </section>

          <section class="step-section" id="ref-keybinds">
            <h2 class="step-section-title" style="margin-bottom:10px;">Onshape Tool Keybinds</h2>
            <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:12px;">
              Shortcuts: <code>Y</code> = Hide part, <code>Shift + Y</code> = Unhide, <code>Shift + T</code> = Transparent, <code>Alt + C</code> = Search tools.
            </p>
            <div class="tools-chips-row">
              ${Object.keys(toolsMap).map((k) => {
                const t = toolsMap[k];
                return `
                  <div class="tool-chip">
                    <img src="${escapeHtml(t.icon)}" alt="${escapeHtml(t.name)}" />
                    <span class="tool-chip-name">${escapeHtml(t.name)}</span>
                    <span class="tool-chip-key">${escapeHtml(t.keybind)}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </section>

          <section class="step-section" id="ref-slideshows">
            <div class="trainer-slides-header">
              <div>
                <div class="trainer-eyebrow">Instructor &amp; Lead Reference</div>
                <h2 class="step-section-title" style="margin-bottom:6px;">Trainer Slideshows &amp; Reference Decks</h2>
                <p style="font-size:0.92rem;color:var(--text-secondary);max-width:740px;">
                  Presentation slideshows and curriculum documents used by trainers, subteam leads, and mentors during in-person sessions. Most decks require a team Google Drive login.
                </p>
              </div>
            </div>

            ${slideGroups.map((group) => `
              <div class="trainer-slides-group">
                <h3 class="trainer-group-heading">${escapeHtml(group.category)}</h3>
                <div class="trainer-slides-grid">
                  ${group.items.map((deck) => `
                    <a href="${escapeHtml(deck.url)}" target="_blank" rel="noopener noreferrer" class="trainer-slide-card">
                      <div class="trainer-slide-top">
                        <span class="trainer-slide-tag">${escapeHtml(deck.tag)}</span>
                        <span class="trainer-slide-ext">Open Slides ↗</span>
                      </div>
                      <div class="trainer-slide-title">${escapeHtml(deck.title)}</div>
                      <div class="trainer-slide-desc">${escapeHtml(deck.desc)}</div>
                    </a>
                  `).join("")}
                </div>
              </div>
            `).join("")}

            ${trainerDocs.length ? `
              <div class="trainer-slides-group">
                <h3 class="trainer-group-heading">Supporting Trainer &amp; Standards Documents</h3>
                <div class="trainer-slides-grid">
                  ${trainerDocs.map((doc) => `
                    <a href="${escapeHtml(doc.url)}" target="_blank" rel="noopener noreferrer" class="trainer-slide-card doc-card">
                      <div class="trainer-slide-top">
                        <span class="trainer-slide-tag">${escapeHtml(doc.tag)}</span>
                        <span class="trainer-slide-ext">Open Doc ↗</span>
                      </div>
                      <div class="trainer-slide-title">${escapeHtml(doc.title)}</div>
                      <div class="trainer-slide-desc">${escapeHtml(doc.desc)}</div>
                    </a>
                  `).join("")}
                </div>
              </div>
            ` : ""}
          </section>
        </div>
      </div>
    `;

    updateCalculator();
    if (sectionFocus) {
      setTimeout(() => {
        const el = document.getElementById(`ref-${sectionFocus}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }

  function renderAll() {
    syncRootAttributes();
    renderNavigation();
    renderSidebar();
    if (state.currentView === "course") {
      renderCourseHubView();
    } else if (state.currentView === "lesson" || state.currentView === "quiz") {
      renderLessonOrQuiz();
    } else if (state.currentView === "reference") {
      renderReferenceView();
    } else {
      renderHomeView();
    }
  }

  window.App = {
    getCurrentContext() {
      const stages = getStages();
      if (state.currentView === "reference") {
        return {
          view: "reference",
          stageId: "",
          stageTitle: "Reference Handbook",
          lessonId: "",
          lessonTitle: "Fasteners, Calculator, Keybinds & Trainer Decks",
          stepIndex: 0,
          stepTitle: "",
          stepBody: "",
          label: "Viewing: Reference Handbook"
        };
      }
      if (state.currentView === "course") {
        const st = stages.find((s) => s.id === state.currentStageId) || stages[0];
        return {
          view: "course",
          stageId: st ? st.id : "",
          stageTitle: st ? `${st.code}: ${st.title}` : "",
          lessonId: "",
          lessonTitle: "",
          stepIndex: 0,
          stepTitle: "",
          stepBody: st ? st.summary : "",
          label: st ? `Viewing: ${st.code} • ${st.title}` : "Course Overview"
        };
      }
      if (state.currentView === "lesson" || state.currentView === "quiz") {
        const found = findLesson(state.currentLessonId);
        if (found) {
          const steps = found.lesson.steps || [];
          const idx = Math.min(Math.max(0, state.currentStepIndex || 0), Math.max(0, steps.length - 1));
          const activeStep = steps[idx] || null;
          const stepSuffix = steps.length > 1 && state.lessonMode === "focus"
            ? ` • Step ${idx + 1}/${steps.length}`
            : "";
          return {
            view: state.currentView,
            stageId: found.stage.id,
            stageTitle: `${found.stage.code}: ${found.stage.title}`,
            lessonId: found.lesson.id,
            lessonTitle: found.lesson.title,
            stepIndex: idx,
            stepTitle: activeStep ? activeStep.title : found.lesson.title,
            stepBody: activeStep ? activeStep.body || "" : found.lesson.subtitle || "",
            label: `${found.stage.code} • ${found.lesson.title}${stepSuffix}`
          };
        }
      }
      return {
        view: "home",
        stageId: "",
        stageTitle: "Home",
        lessonId: "",
        lessonTitle: "",
        stepIndex: 0,
        stepTitle: "",
        stepBody: "",
        label: "Viewing: Home Overview"
      };
    },

    selectTab(tabId) {
      state.activeTab = tabId;
      state.currentView = "home";
      pushRoute("#home", "");
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    openCourseHub(stageId) {
      const stages = getStages();
      const st = stages.find((s) => s.id === stageId) || stages[0];
      if (!st) return;
      state.currentStageId = st.id;
      state.currentView = "course";
      state.mobileSidebarOpen = false;
      state.activeTab = getTabForDiscipline(st.discipline);
      state.openStagesInSidebar = { [st.id]: true };
      pushRoute(`#course/${st.id}`, `${st.code}: ${st.title}`);
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    toggleHubLessonSteps(lessonId, nextVal) {
      state.expandedHubLessons = state.expandedHubLessons || {};
      state.expandedHubLessons[lessonId] = typeof nextVal === "boolean"
        ? nextVal
        : !state.expandedHubLessons[lessonId];
      saveState();
      renderCourseHubView();
    },

    openTrack(trackId) {
      const stageByTrack = {
        "learning-course": (state.lastViewed && state.lastViewed.stageId) || state.currentStageId || "stage-1",
        "cad": "stage-2",
        "manufacturing": "stage-3",
        "electrical": "stage-4",
        "software": "stage-7"
      };
      const targetStage = stageByTrack[trackId] || "stage-1";
      this.openCourseHub(targetStage);
    },

    openStage(stageId) {
      this.openCourseHub(stageId);
    },

    resetProgress() {
      if (typeof window.confirm === "function" && !window.confirm("Clear your saved checkmarks and resume position on this browser?")) {
        return;
      }
      state.lastViewed = null;
      state.completedSteps = {};
      state.completedQuizzes = {};
      state.scavengerChecked = {};
      state.expandedHubLessons = {};
      saveState();
      renderAll();
    },

    openReference(sectionFocus) {
      const sec = sectionFocus || "fasteners";
      state.activeTab = "reference";
      state.currentView = "reference";
      pushRoute(`#reference/${sec}`, "Reference Handbook");
      saveState();
      syncRootAttributes();
      renderNavigation();
      renderSidebar();
      renderReferenceView(sec);
    },

    openLesson(lessonId, stepIdx = 0) {
      const found = findLesson(lessonId);
      if (!found) return;
      if (state.currentStageId !== found.stage.id) {
        state.openStagesInSidebar = { [found.stage.id]: true };
      } else {
        state.openStagesInSidebar[found.stage.id] = true;
      }
      state.currentStageId = found.stage.id;
      state.currentLessonId = lessonId;
      state.currentStepIndex = stepIdx;
      state.mobileSidebarOpen = false;
      state.currentView = found.lesson.type === "quiz" ? "quiz" : "lesson";
      if (found.lesson.type === "quiz") {
        quizRuntime.quizId = null;
      }
      const stepPart = (state.lessonMode === "focus" && stepIdx > 0) ? `/step-${stepIdx}` : "";
      pushRoute(`#lesson/${lessonId}${stepPart}`, found.lesson.title);
      saveState();
      renderAll();
      if (state.lessonMode === "scroll" && stepIdx > 0 && found.lesson.steps && found.lesson.steps[stepIdx]) {
        const targetStepId = found.lesson.steps[stepIdx].id;
        setTimeout(() => {
          const el = document.getElementById(`step-${targetStepId}`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },

    jumpToLessonStep(lessonId, stepIdx) {
      state.mobileSidebarOpen = false;
      if (state.currentLessonId === lessonId && state.currentView === "lesson") {
        if (state.lessonMode === "focus") {
          this.goToStep(stepIdx);
        } else {
          const found = findLesson(lessonId);
          const st = found && found.lesson.steps && found.lesson.steps[stepIdx];
          renderSidebar();
          if (st) this.scrollToStep(st.id);
        }
        return;
      }
      this.openLesson(lessonId, stepIdx);
    },

    resumeLastViewed() {
      if (!state.lastViewed) return;
      this.openLesson(state.lastViewed.lessonId, state.lastViewed.stepIndex || 0);
    },

    setLessonMode(mode) {
      state.lessonMode = mode;
      const found = findLesson(state.currentLessonId);
      if (found && state.currentView === "lesson") {
        const stepPart = (mode === "focus" && state.currentStepIndex > 0) ? `/step-${state.currentStepIndex}` : "";
        pushRoute(`#lesson/${found.lesson.id}${stepPart}`, found.lesson.title);
      }
      saveState();
      renderLessonOrQuiz();
    },

    goToStep(idx) {
      state.currentStepIndex = idx;
      const found = findLesson(state.currentLessonId);
      if (found && state.lessonMode === "focus") {
        const stepPart = idx > 0 ? `/step-${idx}` : "";
        pushRoute(`#lesson/${found.lesson.id}${stepPart}`, found.lesson.title);
      }
      saveState();
      renderLessonOrQuiz();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    toggleStepComplete(stepId) {
      if (state.completedSteps[stepId]) {
        delete state.completedSteps[stepId];
      } else {
        state.completedSteps[stepId] = true;
      }
      saveState();
      renderLessonOrQuiz();
    },

    completeAndNextStep(stepId, nextIdx) {
      state.completedSteps[stepId] = true;
      state.currentStepIndex = nextIdx;
      const found = findLesson(state.currentLessonId);
      if (found && state.lessonMode === "focus") {
        pushRoute(`#lesson/${found.lesson.id}/step-${nextIdx}`, found.lesson.title);
      }
      saveState();
      renderLessonOrQuiz();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    completeStepAndOpenLesson(stepId, nextLessonId) {
      if (stepId) state.completedSteps[stepId] = true;
      saveState();
      this.openLesson(nextLessonId, 0);
    },

    completeStepAndOpenHub(stepId, stageId) {
      if (stepId) state.completedSteps[stepId] = true;
      saveState();
      this.openCourseHub(stageId);
    },

    handleSidebarRailClick() {
      if (typeof window !== "undefined" && window.innerWidth && window.innerWidth <= 900) {
        state.mobileSidebarOpen = !state.mobileSidebarOpen;
      } else {
        state.sidebarCollapsed = false;
        saveState();
        syncRootAttributes();
      }
      renderSidebar();
    },

    handleSidebarCollapseBtn() {
      if (typeof window !== "undefined" && window.innerWidth && window.innerWidth <= 900) {
        state.mobileSidebarOpen = false;
      } else {
        state.sidebarCollapsed = true;
        saveState();
        syncRootAttributes();
      }
      renderSidebar();
    },

    toggleMobileSidebar() {
      state.mobileSidebarOpen = !state.mobileSidebarOpen;
      renderSidebar();
    },

    toggleSidebarCollapse() {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      saveState();
      syncRootAttributes();
      renderSidebar();
    },

    toggleStageGroup(stageId) {
      state.openStagesInSidebar[stageId] = !state.openStagesInSidebar[stageId];
      saveState();
      renderSidebar();
    },

    toggleTheme() {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      syncRootAttributes();
    },

    toggleScavengerItem(id) {
      state.scavengerChecked[id] = !state.scavengerChecked[id];
      saveState();
      renderLessonOrQuiz();
    },

    updateCalculator,

    startQuiz() {
      quizRuntime.started = true;
      quizRuntime.qIndex = 0;
      quizRuntime.selectedOption = null;
      quizRuntime.checked = false;
      quizRuntime.showHint = false;
      quizRuntime.correctCount = 0;
      renderLessonOrQuiz();
    },

    selectQuizOption(idx) {
      if (quizRuntime.checked) return;
      quizRuntime.selectedOption = idx;
      renderLessonOrQuiz();
    },

    toggleQuizHint() {
      quizRuntime.showHint = !quizRuntime.showHint;
      renderLessonOrQuiz();
    },

    checkQuizAnswer() {
      if (quizRuntime.selectedOption === null) return;
      const quiz = window.PRACTICE_QUIZZES[quizRuntime.quizId];
      const q = quiz.questions[quizRuntime.qIndex];
      quizRuntime.checked = true;
      if (quizRuntime.selectedOption === q.correctIndex) {
        quizRuntime.correctCount++;
      }
      renderLessonOrQuiz();
    },

    nextQuizQuestion() {
      const quiz = window.PRACTICE_QUIZZES[quizRuntime.quizId];
      if (quizRuntime.qIndex < quiz.questions.length - 1) {
        quizRuntime.qIndex++;
        quizRuntime.selectedOption = null;
        quizRuntime.checked = false;
        quizRuntime.showHint = false;
        renderLessonOrQuiz();
      } else {
        state.completedQuizzes[quiz.id] = {
          score: quizRuntime.correctCount,
          total: quiz.questions.length
        };
        saveState();
        quizRuntime.started = false;
        renderLessonOrQuiz();
      }
    },

    openLightbox(src, caption) {
      const modal = document.getElementById("lightbox-modal");
      const img = document.getElementById("lightbox-img");
      const cap = document.getElementById("lightbox-caption");
      if (modal && img && cap) {
        img.src = src;
        cap.textContent = caption || "";
        modal.classList.add("open");
      }
    },

    closeModals() {
      document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    },

    openSearch() {
      const modal = document.getElementById("search-modal");
      const input = document.getElementById("search-input");
      if (modal && input) {
        modal.classList.add("open");
        input.value = "";
        this.runSearch("");
        setTimeout(() => input.focus(), 50);
      }
    },

    runSearch(query) {
      const box = document.getElementById("search-results");
      if (!box) return;
      const q = (query || "").trim().toLowerCase();
      const results = [];

      for (const stage of getStages()) {
        for (const lesson of stage.lessons) {
          if (!q || lesson.title.toLowerCase().includes(q) || (lesson.subtitle || "").toLowerCase().includes(q)) {
            results.push({
              title: lesson.title,
              crumb: `${stage.code}`,
              snippet: lesson.subtitle || stage.summary,
              action: () => { this.closeModals(); this.openLesson(lesson.id, 0); }
            });
          }
          if (lesson.steps && q) {
            lesson.steps.forEach((st, idx) => {
              if (st.title.toLowerCase().includes(q) || (st.body || "").toLowerCase().includes(q)) {
                results.push({
                  title: `${st.title} — ${lesson.title}`,
                  crumb: `${stage.code}`,
                  snippet: st.body.replace(/[#*`]/g, "").slice(0, 120),
                  action: () => { this.closeModals(); this.openLesson(lesson.id, idx); }
                });
              }
            });
          }
        }
      }

      if (q) {
        const fasteners = (window.REFERENCE_DATA && window.REFERENCE_DATA.fastenersAndHoles) || [];
        fasteners.forEach((row) => {
          const hay = `${row.item} ${row.spec} ${row.clearanceClose} ${row.tapDrill} ${row.tools}`.toLowerCase();
          if (hay.includes(q)) {
            results.push({
              title: `Fastener & Hole Spec: ${row.item}`,
              crumb: "Reference Handbook",
              snippet: `Clearance: ${row.clearanceClose} | Tap: ${row.tapDrill} | Tool: ${row.tools}`,
              action: () => { this.closeModals(); this.openReference("fasteners"); }
            });
          }
        });

        Object.values(window.TOOL_ICONS || {}).forEach((t) => {
          if (`${t.name} ${t.keybind}`.toLowerCase().includes(q)) {
            results.push({
              title: `Onshape Tool: ${t.name} (${t.keybind})`,
              crumb: "Reference Handbook",
              snippet: `Keyboard shortcut / location: ${t.keybind}`,
              action: () => { this.closeModals(); this.openReference("keybinds"); }
            });
          }
        });

        Object.entries(window.GLOSSARY_TERMS || {}).forEach(([term, def]) => {
          if (`${term} ${def}`.toLowerCase().includes(q)) {
            results.push({
              title: `Glossary: ${term}`,
              crumb: "Engineering Reference",
              snippet: def,
              action: () => { this.closeModals(); this.openReference("fasteners"); }
            });
          }
        });

        const slideGroups = (window.REFERENCE_DATA && window.REFERENCE_DATA.trainerSlideshows) || [];
        slideGroups.forEach((group) => {
          (group.items || []).forEach((deck) => {
            if (`${deck.title} ${deck.desc} ${deck.tag} ${group.category} slideshow slides presentation`.toLowerCase().includes(q)) {
              results.push({
                title: `Slideshow: ${deck.title}`,
                crumb: `Trainer Decks • ${deck.tag}`,
                snippet: deck.desc,
                action: () => { this.closeModals(); this.openReference("slideshows"); }
              });
            }
          });
        });

        const trainerDocs = (window.REFERENCE_DATA && window.REFERENCE_DATA.trainerDocs) || [];
        trainerDocs.forEach((doc) => {
          if (`${doc.title} ${doc.desc} ${doc.tag} trainer doc`.toLowerCase().includes(q)) {
            results.push({
              title: `Trainer Doc: ${doc.title}`,
              crumb: `Reference Handbook • ${doc.tag}`,
              snippet: doc.desc,
              action: () => { this.closeModals(); this.openReference("slideshows"); }
            });
          }
        });
      }

      window._searchCallbacks = results.map((r) => r.action);
      box.innerHTML = results.slice(0, 12).map((r, i) => `
        <div class="search-result-item" onclick="window._searchCallbacks[${i}]()">
          <div style="font-size:0.7rem;font-weight:700;color:var(--accent);text-transform:uppercase;">${escapeHtml(r.crumb)}</div>
          <div style="font-weight:600;font-size:0.92rem;color:var(--text-primary);">${escapeHtml(r.title)}</div>
          <div style="font-size:0.8rem;color:var(--text-secondary);">${escapeHtml(r.snippet)}</div>
        </div>
      `).join("") || `<div style="padding:12px;color:var(--text-muted);">No matching results.</div>`;
    },

    copyCodeBlock(idx, btnEl) {
      const code = (window._codeSnippets || [])[idx] || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code);
      }
      if (btnEl) {
        btnEl.textContent = "Copied";
        setTimeout(() => { btnEl.textContent = "Copy"; }, 1400);
      }
    },

    scrollToStep(stepId) {
      const el = document.getElementById(`step-${stepId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },

    answerPrintCard(cardId, choice) {
      printCardAnswers[cardId] = choice;
      renderLessonOrQuiz();
    },

    openMentorStudio(defaultStepId) {
      const modal = document.getElementById("studio-modal");
      const selectEl = document.getElementById("studio-step-select");
      const urlEl = document.getElementById("studio-video-url");
      const capEl = document.getElementById("studio-video-caption");
      if (!modal || !selectEl) return;

      const allSteps = [];
      for (const s of getStages()) {
        for (const l of s.lessons) {
          if (l.steps) {
            l.steps.forEach((st) => {
              allSteps.push({
                id: st.id,
                label: `[${s.code}] ${l.title} — ${st.title}`,
                videoUrl: (state.customVideos[st.id] && state.customVideos[st.id].url) || st.videoUrl || "",
                videoCaption: (state.customVideos[st.id] && state.customVideos[st.id].caption) || st.videoCaption || ""
              });
            });
          }
        }
      }

      selectEl.innerHTML = allSteps.map((st) => `
        <option value="${st.id}" ${st.id === defaultStepId ? "selected" : ""}>${escapeHtml(st.label)}</option>
      `).join("");

      const syncFields = () => {
        const picked = allSteps.find((x) => x.id === selectEl.value) || allSteps[0];
        if (picked) {
          urlEl.value = picked.videoUrl;
          capEl.value = picked.videoCaption;
        }
      };
      selectEl.onchange = syncFields;
      syncFields();
      modal.classList.add("open");
    },

    saveMentorVideo() {
      const selectEl = document.getElementById("studio-step-select");
      const urlEl = document.getElementById("studio-video-url");
      const capEl = document.getElementById("studio-video-caption");
      if (!selectEl || !urlEl) return;

      const stepId = selectEl.value;
      const url = urlEl.value.trim();
      const caption = capEl.value.trim();

      if (url) {
        state.customVideos[stepId] = { url, caption };
      } else {
        delete state.customVideos[stepId];
      }
      saveState();
      this.closeModals();
      renderAll();
    },

    copyStudioSnippet() {
      const selectEl = document.getElementById("studio-step-select");
      const urlEl = document.getElementById("studio-video-url");
      const capEl = document.getElementById("studio-video-caption");
      const btn = document.getElementById("studio-copy-js-btn");
      if (!selectEl || !urlEl) return;
      const snippet = `// Step ID: ${selectEl.value}\nvideoUrl: ${JSON.stringify(urlEl.value.trim())},\nvideoCaption: ${JSON.stringify(capEl.value.trim() || "Video Tutorial")},`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(snippet);
      }
      if (btn) {
        btn.textContent = "Copied JS Snippet";
        setTimeout(() => { btn.textContent = "Copy JS Snippet"; }, 1500);
      }
    },

    exportVideoConfig() {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.customVideos, null, 2));
      const a = document.createElement("a");
      a.setAttribute("href", dataStr);
      a.setAttribute("download", "971-custom-videos.json");
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

  let scrollSaveTimer = null;

  window.addEventListener("scroll", () => {
    const links = document.querySelectorAll(".lesson-toc-link");
    if (!links.length) return;
    let activeId = null;
    let activeIdx = 0;
    links.forEach((link, idx) => {
      const id = link.getAttribute("data-step-id");
      const sec = document.getElementById(id);
      if (sec) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 180) {
          activeId = id;
          activeIdx = idx;
        }
      }
    });
    if (!activeId && links[0]) {
      activeId = links[0].getAttribute("data-step-id");
      activeIdx = 0;
    }
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-step-id") === activeId);
    });

    if (state.currentView === "lesson" && state.lessonMode === "scroll" && state.lastViewed && state.lastViewed.lessonId === state.currentLessonId) {
      if (state.lastViewed.stepIndex !== activeIdx) {
        state.currentStepIndex = activeIdx;
        state.lastViewed.stepIndex = activeIdx;
        if (scrollSaveTimer) clearTimeout(scrollSaveTimer);
        scrollSaveTimer = setTimeout(() => {
          saveState();
        }, 250);
      }
    }
  }, { passive: true });

  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      window.App.openSearch();
    } else if (e.key === "Escape") {
      window.App.closeModals();
    } else if (state.currentView === "lesson" && state.lessonMode === "focus" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
      const found = findLesson(state.currentLessonId);
      const maxSteps = found?.lesson?.steps?.length || 0;
      if (e.key === "ArrowRight" && state.currentStepIndex < maxSteps - 1) {
        window.App.goToStep(state.currentStepIndex + 1);
      } else if (e.key === "ArrowLeft" && state.currentStepIndex > 0) {
        window.App.goToStep(state.currentStepIndex - 1);
      }
    }
  });

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest(".glossary-term");
    const tooltip = document.getElementById("glossary-tooltip");
    if (!tooltip) return;
    if (target) {
      const term = target.getAttribute("data-term");
      const def = (window.GLOSSARY_TERMS || {})[term];
      if (def) {
        tooltip.innerHTML = `<strong style="display:block;margin-bottom:2px;">${escapeHtml(term)}</strong>${escapeHtml(def)}`;
        tooltip.style.display = "block";
        const rect = target.getBoundingClientRect();
        tooltip.style.left = Math.min(window.innerWidth - 300, Math.max(12, rect.left)) + "px";
        tooltip.style.top = (rect.bottom + 8) + "px";
      }
    } else {
      tooltip.style.display = "none";
    }
  });

  function applyHashRoute(isInitialBoot) {
    const hash = window.location.hash || "";
    if (hash.startsWith("#course")) {
      const stId = hash.replace("#course/", "").replace("#course", "").trim() || state.currentStageId || "stage-1";
      const stages = getStages();
      const st = stages.find((s) => s.id === stId) || stages[0];
      if (st) {
        state.currentStageId = st.id;
        state.currentView = "course";
        state.activeTab = getTabForDiscipline(st.discipline);
        state.openStagesInSidebar = { [st.id]: true };
        if (typeof document !== "undefined") {
          document.title = `${st.code}: ${st.title} — Spartan Robotics 971 Training`;
        }
        renderAll();
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }
    } else if (hash.startsWith("#lesson/")) {
      const rawPath = hash.replace("#lesson/", "").trim();
      const parts = rawPath.split("/");
      const lid = parts[0];
      let stepIdx = 0;
      if (parts[1] && parts[1].startsWith("step-")) {
        stepIdx = Math.max(0, parseInt(parts[1].replace("step-", ""), 10) || 0);
      }
      const found = findLesson(lid);
      if (found) {
        if (state.currentStageId !== found.stage.id) {
          state.openStagesInSidebar = { [found.stage.id]: true };
        } else {
          state.openStagesInSidebar[found.stage.id] = true;
        }
        state.currentLessonId = lid;
        state.currentStageId = found.stage.id;
        state.currentStepIndex = stepIdx;
        state.currentView = found.lesson.type === "quiz" ? "quiz" : "lesson";
        if (typeof document !== "undefined") {
          document.title = `${found.lesson.title} — Spartan Robotics 971 Training`;
        }
        renderAll();
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }
    } else if (hash.startsWith("#reference")) {
      const focus = hash.replace("#reference/", "").replace("#reference", "").trim();
      state.activeTab = "reference";
      state.currentView = "reference";
      if (typeof document !== "undefined") {
        document.title = "Reference Handbook — Spartan Robotics 971 Training";
      }
      syncRootAttributes();
      renderNavigation();
      renderSidebar();
      renderReferenceView(focus || "fasteners");
      return;
    }

    // Default / empty hash / #home -> land cleanly on Home (showing Continue CTA + Stage progress)
    state.activeTab = "home";
    state.currentView = "home";
    if (typeof document !== "undefined") {
      document.title = "Spartan Robotics 971 — Technical Training";
    }
    if (isInitialBoot && !hash && window.history && window.history.replaceState) {
      window.history.replaceState({ hash: "#home" }, "", "#home");
    }
    renderAll();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function handleHistoryNavigation() {
    isHandlingPopState = true;
    try {
      applyHashRoute(false);
    } finally {
      isHandlingPopState = false;
    }
  }

  window.addEventListener("popstate", handleHistoryNavigation);
  window.addEventListener("hashchange", handleHistoryNavigation);
  window.addEventListener("DOMContentLoaded", () => applyHashRoute(true));
})();
