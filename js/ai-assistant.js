/* ==========================================================================
   Spartan Assistant — Context-Aware 971 Training Help Drawer
   - Bottom-right launcher + clean 971 Charcoal & Muted Gold drawer (zero emojis).
   - 50+-User Lab Rate Limiting:
     * Per-student device ID (localStorage + cookie): 12 questions/hr, 30/day
     * 5-second cooldown between questions, 400-character max question length
     * Last 4 turns (8 messages) conversation window
     * Smart Context Trimming (~2,200 tokens/req instead of ~20,000) for high TPM concurrency
   - Gracefully falls back to instant Local Curriculum Guide when limits are reached or offline.
   ========================================================================== */

(function () {
  "use strict";

  // Optional production Worker URL (used when hosted on static domains like GitHub Pages / Cloud Run)
  const PROD_WORKER_URL = window.SPARTAN_AI_ENDPOINT || "";

  const CLIENT_ID_KEY = "spartan971_ai_cid";
  const USAGE_STORAGE_KEY = "spartan971_ai_usage_v1";

  const LIMITS = {
    hourlyMax: 12,
    dailyMax: 30,
    cooldownMs: 5000,
    maxChars: 400,
    maxHistoryMessages: 8, // last 4 user+assistant turns
    lowQuotaWarnThreshold: 4,
  };

  const assistantState = {
    open: false,
    loading: false,
    configured: null,
    cooldownNotice: "",
    messages: [], // { role: 'user' | 'assistant', content: string, mode?: 'ai' | 'guide' }
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function readCookie(name) {
    if (typeof document === "undefined" || !document.cookie) return "";
    const parts = document.cookie.split(";");
    for (const raw of parts) {
      const [k, ...rest] = raw.trim().split("=");
      if (k === name) return decodeURIComponent(rest.join("="));
    }
    return "";
  }

  function writeCookie(name, value, days) {
    if (typeof document === "undefined") return;
    const maxAge = (days || 365) * 86400;
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
  }

  function getOrCreateClientId() {
    let cid = "";
    try {
      cid = (window.localStorage && window.localStorage.getItem(CLIENT_ID_KEY)) || "";
    } catch {
      cid = "";
    }
    if (!cid) {
      cid = readCookie(CLIENT_ID_KEY);
    }
    if (!cid || cid.length < 8) {
      const rand = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-6);
      cid = `s971_${rand}`;
    }
    try {
      if (window.localStorage) window.localStorage.setItem(CLIENT_ID_KEY, cid);
    } catch {
      // ignore storage errors
    }
    writeCookie(CLIENT_ID_KEY, cid, 365);
    return cid;
  }

  function loadUsageTimestamps() {
    const now = Date.now();
    const dayAgo = now - 24 * 3600 * 1000;
    try {
      const raw = window.localStorage && window.localStorage.getItem(USAGE_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        return parsed.filter((ts) => typeof ts === "number" && ts > dayAgo && ts <= now + 60000);
      }
    } catch {
      // ignore
    }
    return [];
  }

  function saveUsageTimestamps(list) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(USAGE_STORAGE_KEY, JSON.stringify(list.slice(-LIMITS.dailyMax)));
      }
    } catch {
      // ignore
    }
  }

  function getQuotaStatus() {
    const now = Date.now();
    const hourAgo = now - 3600 * 1000;
    const dayStamps = loadUsageTimestamps();
    const hourStamps = dayStamps.filter((t) => t > hourAgo);
    const lastSend = dayStamps.length ? dayStamps[dayStamps.length - 1] : 0;

    const hourlyLeft = Math.max(0, LIMITS.hourlyMax - hourStamps.length);
    const dailyLeft = Math.max(0, LIMITS.dailyMax - dayStamps.length);
    const remaining = Math.min(hourlyLeft, dailyLeft);

    let resetMinutes = 0;
    if (hourlyLeft === 0 && hourStamps.length) {
      resetMinutes = Math.max(1, Math.ceil((hourStamps[0] + 3600 * 1000 - now) / 60000));
    } else if (dailyLeft === 0 && dayStamps.length) {
      resetMinutes = Math.max(1, Math.ceil((dayStamps[0] + 24 * 3600 * 1000 - now) / 60000));
    }

    const cooldownLeftMs = Math.max(0, lastSend + LIMITS.cooldownMs - now);

    return {
      hourlyLeft,
      dailyLeft,
      remaining,
      limitType: dailyLeft === 0 ? "daily" : "hourly",
      resetMinutes,
      cooldownLeftMs,
    };
  }

  function recordAiUsage() {
    const stamps = loadUsageTimestamps();
    stamps.push(Date.now());
    saveUsageTimestamps(stamps);
  }

  function getApiBase() {
    const host = (typeof window !== "undefined" && window.location && window.location.hostname) || "";
    if (host === "localhost" || host === "127.0.0.1") {
      return "";
    }
    return PROD_WORKER_URL.replace(/\/$/, "");
  }

  function getPageContext() {
    if (window.App && typeof window.App.getCurrentContext === "function") {
      return window.App.getCurrentContext();
    }
    return { view: "home", label: "Home Overview" };
  }

  // Smart Context Trimmer (~2,200 tokens instead of ~20,000 for 50+-user TPM sustainability)
  function buildRelevantKnowledgeSlice(question, ctx) {
    const recentText = assistantState.messages
      .slice(-4)
      .map((m) => m.content || "")
      .join(" ");
    const queryStr = `${question} ${recentText}`.toLowerCase();
    const stopWords = new Set([
      "what", "when", "where", "which", "why", "how", "does", "should", "with",
      "from", "this", "that", "have", "into", "your", "help", "explain", "walk",
      "through", "tell", "about", "the", "and", "for", "are", "can", "use", "step"
    ]);
    const tokens = Array.from(
      new Set(
        queryStr
          .replace(/[^a-z0-9.#+-]+/g, " ")
          .split(/\s+/)
          .filter((w) => w.length >= 2 && !stopWords.has(w))
      )
    );

    const out = [];
    const stages = window.ALL_CURRICULUM_STAGES || [];

    // 1. Compact Curriculum Map (Stage & Lesson titles + routes so the AI always knows where everything lives)
    out.push("## 971 Curriculum Map");
    for (const st of stages) {
      const lessonLinks = (st.lessons || [])
        .map((l) => `[${l.title}](#lesson/${l.id})`)
        .join(", ");
      out.push(`- ${st.code}: ${st.title} (#course/${st.id}) -> ${lessonLinks}`);
    }

    // 2. Full steps of the student's active lesson (so "next step" / "previous step" questions have complete context)
    if (ctx.lessonId) {
      for (const st of stages) {
        const activeLesson = (st.lessons || []).find((l) => l.id === ctx.lessonId);
        if (activeLesson && activeLesson.steps) {
          out.push(`\n## Active Lesson Steps: ${activeLesson.title} (#lesson/${activeLesson.id})`);
          activeLesson.steps.forEach((s, idx) => {
            const route = idx > 0 ? `#lesson/${activeLesson.id}/step-${idx}` : `#lesson/${activeLesson.id}`;
            const body = String(s.body || "").replace(/\s+/g, " ").trim();
            out.push(`- [${s.title}](${route}): ${body}`);
            (s.callouts || []).forEach((c) => {
              out.push(`  - ${c.title}: ${String(c.text || "").replace(/\s+/g, " ").trim()}`);
            });
          });
        }
      }
    }

    // 3. Top 6 most relevant steps across all other lessons matched to the question
    const scoredSteps = [];
    for (const st of stages) {
      for (const l of st.lessons || []) {
        if (l.id === ctx.lessonId) continue;
        if (l.type === "quiz") {
          const qz = (window.PRACTICE_QUIZZES || {})[l.quizId];
          if (qz && qz.questions) {
            qz.questions.forEach((qObj, qi) => {
              const hay = `${l.title} ${qObj.prompt} ${qObj.hint || ""}`.toLowerCase();
              let score = 0;
              tokens.forEach((tk) => { if (hay.includes(tk)) score += 3; });
              if (score > 0) {
                scoredSteps.push({
                  score,
                  line: `- [Quiz: ${l.title} Q${qi + 1}](#lesson/${l.id}): ${qObj.prompt} (Hint: ${qObj.hint || ""})`,
                });
              }
            });
          }
          continue;
        }
        (l.steps || []).forEach((s, idx) => {
          const hay = `${st.title} ${l.title} ${s.title} ${s.body || ""}`.toLowerCase();
          let score = 0;
          tokens.forEach((tk) => {
            if (hay.includes(tk)) score += 3;
            if (s.title.toLowerCase().includes(tk)) score += 4;
          });
          if (score > 0) {
            const route = idx > 0 ? `#lesson/${l.id}/step-${idx}` : `#lesson/${l.id}`;
            const body = String(s.body || "").replace(/\s+/g, " ").trim();
            scoredSteps.push({
              score,
              line: `- [${l.title} — ${s.title}](${route}): ${body}`,
            });
          }
        });
      }
    }
    scoredSteps.sort((a, b) => b.score - a.score);
    if (scoredSteps.length) {
      out.push("\n## Matched Curriculum Steps");
      scoredSteps.slice(0, 6).forEach((item) => out.push(item.line));
    }

    // 4. Compact Reference Tables (Fasteners + Onshape Keybinds + Relevant Glossary)
    const fasteners = (window.REFERENCE_DATA && window.REFERENCE_DATA.fastenersAndHoles) || [];
    if (fasteners.length) {
      out.push("\n## 971 Fasteners & Hole Chart (#reference/fasteners)");
      fasteners.forEach((f) => {
        out.push(`- ${f.item}: Clearance=${f.clearanceClose}, Tap=${f.tapDrill}, Tools=${f.tools}`);
      });
    }

    const tools = window.TOOL_ICONS || {};
    if (Object.keys(tools).length) {
      out.push("\n## Onshape Keybinds (#reference/keybinds)");
      out.push(
        Object.values(tools)
          .map((t) => `${t.name} (${t.keybind})`)
          .join(" | ")
      );
    }

    const glossary = window.GLOSSARY_TERMS || {};
    const matchedGlossary = Object.entries(glossary).filter(([term, def]) => {
      const hay = `${term} ${def}`.toLowerCase();
      return tokens.some((tk) => hay.includes(tk));
    });
    if (matchedGlossary.length) {
      out.push("\n## Relevant 971 Glossary");
      matchedGlossary.slice(0, 6).forEach(([k, v]) => out.push(`- ${k}: ${v}`));
    }

    return out.join("\n").slice(0, 12000);
  }

  // Contextual quick-prompt chips tailored to active page
  function getSuggestedPrompts(ctx) {
    const lid = ctx.lessonId || "";
    const sid = ctx.stageId || "";

    if (ctx.view === "reference") {
      return [
        "What hole & wrench sizes for #10-32?",
        "Why does 971 add +0.003 in to belt C2C?",
        "Most useful Onshape keyboard shortcuts",
        "Where are the electrical trainer slideshows?",
      ];
    }

    if (lid.startsWith("nametag-phase-1")) {
      return [
        "Help me check my setup on this step",
        "Why did Extrude Intersect delete my whole part?",
        "Why is my Step 6 Fillet showing red?",
        "How do I unhide Sketch 1 in the Feature Tree?",
      ];
    }
    if (lid.startsWith("nametag-phase-2")) {
      return [
        "Explain .201 in clearance vs .159 in tap holes",
        "When do I use Up to next vs Through all?",
        "How do I mirror hole points cleanly?",
        "How do I finish the Sheet Metal model?",
      ];
    }
    if (lid.startsWith("nametag-phase-3") || lid.startsWith("nametag-phase-4")) {
      return [
        "Why use Match individual edges in Replicate?",
        "Why do we Fix the backplate in the Assembly?",
        "Which views belong on a sheet metal vs 3DP drawing?",
        "How do I export and orient my STL in Bambu Studio?",
      ];
    }
    if (sid === "stage-1") {
      return [
        "What are the 5 onboarding steps to join?",
        "Explain the YPP Rule of Three",
        "What must I do before enabling a robot?",
        "Difference between Red and Blue Allen keys?",
      ];
    }
    if (sid === "stage-3") {
      return [
        "Should I 3D print or machine a round spacer?",
        "How do I fix poor bed adhesion or warping?",
        "How do I spot and fix wet filament?",
        "Key safety rules for the Lathe and Drill Press",
      ];
    }
    if (sid === "stage-4") {
      return [
        "Which Molex SL bucket crimps insulation vs copper?",
        "Walk me through a clean Ferrule crimp",
        "What resistance should a healthy CAN bus read?",
        "How do I heat a joint properly when soldering?",
      ];
    }
    if (sid === "stage-5" || sid === "stage-6") {
      return [
        "Explain 971's +0.003 in Belt C2C rule",
        "Why use ThunderHex and 1.125 in bearings?",
        "How does Crayola CAD Derive work across docs?",
        "Socket Head vs Button Head bolt standards",
      ];
    }
    if (sid === "stage-7") {
      return [
        "How do I run code in AdvantageScope simulation?",
        "Guide me on how kP, kD, and kG work together",
        "What is subsystem thresholding?",
        "How do I immediately disable the robot in testing?",
      ];
    }

    return [
      "Where should a new 971/9584 member start?",
      "What clearance and tap drill sizes for #10-32?",
      "How do I set Onshape default units to inches?",
      "Explain 971's CAN bus 60-ohm resistance check",
    ];
  }

  // Smart local curriculum mentor fallback when rate limit is reached or offline
  function generateLocalGuidedAnswer(question, ctx) {
    const q = question.toLowerCase();
    const stopWords = new Set([
      "what", "when", "where", "which", "why", "how", "does", "should", "with",
      "from", "this", "that", "have", "into", "your", "help", "explain", "walk",
      "through", "tell", "about", "the", "and", "for", "are", "can", "use", "step"
    ]);
    const tokens = q
      .replace(/[^a-z0-9.#+-]+/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !stopWords.has(w));

    if (
      q.includes("quota") ||
      (q.includes("limit") && (q.includes("question") || q.includes("ai") || q.includes("ask") || q.includes("left") || q.includes("remain") || q.includes("usage"))) ||
      ((q.includes("how many") || q.includes("how much")) && (q.includes("question") || q.includes("prompt") || q.includes("ask") || q.includes("left") || q.includes("remain")))
    ) {
      const qs = getQuotaStatus();
      return [
        "Here is your current **Spartan Assistant** question quota on this device:",
        `- **Hourly allowance:** \`${qs.hourlyLeft}\` of \`${LIMITS.hourlyMax}\` AI questions remaining (rolling 60-minute window).`,
        `- **Daily allowance:** \`${qs.dailyLeft}\` of \`${LIMITS.dailyMax}\` AI questions remaining (rolling 24-hour window).`,
        `- **Send pace:** \`5-second\` cooldown between messages, up to \`${LIMITS.maxChars}\` characters per prompt.`,
        "- Even if you reach your hourly or daily AI cap, you can keep asking curriculum lookup questions here using the built-in 971 reference guide."
      ].join("\n");
    }

    if (q.includes("10-32") || q.includes(".201") || q.includes(".159") || (q.includes("hole") && q.includes("size"))) {
      return [
        "On Team 971, `#10-32` is our primary structural fastener. Check which fit your part needs:",
        "- **Clearance fit (bolt slides through freely):** Use `0.201 in` via the Onshape **Hole** tool.",
        "- **Tapped threads (bolt threads into spacer/shaft):** Use `0.159 in` (`#21` tap drill).",
        "- **Tools:** `5/32\"` Allen for Socket Heads (preferred), `1/8\"` Allen for Button Heads, and `3/8\"` wrench for `10-32` Nyloc lock nuts.",
        "",
        "Reference: [Fasteners & Hole Chart](#reference/fasteners) and [Name Tag Phase 2: Mirrored Holes](#lesson/nametag-phase-2/step-4)."
      ].join("\n");
    }

    if (q.includes("intersect") || (q.includes("delete") && q.includes("part"))) {
      return [
        "When **Extrude -> Intersect** removes your entire block or leaves only letters, check which sketch region is selected:",
        "- **Intersect** keeps only volume shared by the existing shell *and* your new extrude.",
        "- Make sure **Enclosure Sketch** is unhidden, then click the **outer rectangle profile** (everything *except* the letters) rather than clicking inside the letters.",
        "- Verify the extrude direction arrow points into the shelled block (`1.3 in`) so the two volumes overlap.",
        "",
        "Review: [Name Tag Phase 1 — Step 5: Cut Name with Extrude Intersect](#lesson/nametag-phase-1/step-5)."
      ].join("\n");
    }

    if (q.includes("fillet") && (q.includes("red") || q.includes("fail") || q.includes("error") || q.includes("step 6"))) {
      return [
        "If your `1/16 in` **Fillet** turns red in Step 6, inspect two common causes:",
        "- **Text edges selected:** Tight corners inside letters cannot fit a `0.0625 in` radius. Deselect the front letter cutouts and select only the outer enclosure faces/edges.",
        "- **Wall thickness mismatch:** Check Step 4 (**Shell**) to confirm wall thickness is `1/8 in` (`0.125 in`) on the back and bottom faces.",
        "",
        "Review: [Name Tag Phase 1 — Step 6: Fillet Edges](#lesson/nametag-phase-1/step-6)."
      ].join("\n");
    }

    if (q.includes("molex") || (q.includes("bucket") && q.includes("crimp"))) {
      return [
        "On a **Molex SL** contact (`22–24 AWG` CAN & sensor wires), inspect the two crimp buckets before squeezing:",
        "- **First (outer) bucket:** Grips the **wire insulation** for strain relief.",
        "- **Second (inner) bucket:** Crimps the **bare stripped copper strands**.",
        "- Strip insulation only to the length of that inner bucket, crimp completely in the SL crimper, click into the housing, and perform a tug-test.",
        "",
        "Review: [Electrical Week 2 — Molex SL Crimps](#lesson/elec-week2-crimping/step-1)."
      ].join("\n");
    }

    if (q.includes("can bus") || q.includes("60") || q.includes("120") || (q.includes("resistance") && q.includes("can"))) {
      return [
        "To check **CAN bus health** with a multimeter, power the robot **OFF** first and set the meter to **Resistance (`Ω`)** across Yellow (`CAN H`) and Green (`CAN L`):",
        "- **`60 Ω`:** Healthy bus (two `120 Ω` termination resistors at opposite ends in parallel).",
        "- **`120 Ω`:** One termination resistor is missing or a branch is unplugged.",
        "- **`OL` (Open Loop):** Broken wire or disconnected daisy-chain segment.",
        "",
        "Review: [Week 5: Multimeter Debugging](#lesson/elec-week3-5-components-soldering-multimeter/step-2)."
      ].join("\n");
    }

    if (q.includes("0.003") || q.includes("3 thou") || (q.includes("belt") && q.includes("c2c"))) {
      return [
        "On Team 971, all HTD `5mm` timing belt center-to-center (**C2C**) distances are oversized by **`+0.003 in` (`3 thou`)** in CAD:",
        "- This slight oversize pre-tensions the belt on fixed bearing bores without needing an extra mechanical tensioner.",
        "- Always verify your pulley tooth counts and belt tooth count in the calculator before locking your master Layout Sketch.",
        "",
        "Try it here: [Ratio & Belt C2C Calculator](#reference/calculator) or [Gearbox Project](#lesson/gearbox-project)."
      ].join("\n");
    }

    const matches = [];
    for (const st of window.ALL_CURRICULUM_STAGES || []) {
      for (const l of st.lessons || []) {
        (l.steps || []).forEach((s, sIdx) => {
          const hay = `${st.title} ${l.title} ${s.title} ${s.body || ""}`.toLowerCase();
          let score = 0;
          tokens.forEach((tk) => {
            if (hay.includes(tk)) score += 3;
            if (s.title.toLowerCase().includes(tk)) score += 4;
          });
          if (ctx.lessonId === l.id && ctx.stepIndex === sIdx) score += 2;
          if (score > 0) {
            const route = sIdx > 0 ? `#lesson/${l.id}/step-${sIdx}` : `#lesson/${l.id}`;
            matches.push({ score, stage: st, lesson: l, step: s, route });
          }
        });
      }
    }
    matches.sort((a, b) => b.score - a.score);

    if (matches.length > 0) {
      const top = matches[0];
      const bullets = String(top.step.body || "")
        .split("\n")
        .map((ln) => ln.trim())
        .filter((ln) => ln && !ln.startsWith("```"))
        .slice(0, 4);

      const out = [
        `Here is what to check first in **${top.lesson.title} — ${top.step.title}**:`,
        ...bullets.map((b) => (b.startsWith("-") || /^\d+\./.test(b) ? b : `- ${b}`)),
        "",
        `Open step: [${top.lesson.title}: ${top.step.title}](${top.route})`,
      ];
      if (matches[1]) {
        out.push(`Related: [${matches[1].lesson.title}: ${matches[1].step.title}](${matches[1].route})`);
      }
      return out.join("\n");
    }

    if (ctx.lessonId && ctx.stepTitle) {
      return [
        `You are currently on **${ctx.lessonTitle} — ${ctx.stepTitle}**.`,
        "- Tell me which specific part of this step is giving you trouble (for example, a sketch constraint turning red, a tool shortcut, or a hardware spec) and we can troubleshoot it step by step.",
        "- You can also check [Reference Handbook](#reference/fasteners) for `.201\"` hole charts, belt C2C math, and Onshape keybinds."
      ].join("\n");
    }

    return [
      "I can help guide you through Onshape CAD, the 44-step Name Tag project, 3D printing, shop safety, wire crimping, gearboxes, or WPILib robot code.",
      "- Try asking a specific question like *\"Why did Extrude Intersect remove my block?\"*, *\"What hole diameter for #10-32?\"*, or *\"How do I test CAN bus resistance?\"*",
      "- New to the team? Start at [Stage 1: Onboarding & Lab Safety](#course/stage-1)."
    ].join("\n");
  }

  function renderAssistantMarkdown(md) {
    const codeBlocks = [];
    let text = String(md || "").replace(/```([\w-]*)\n([\s\S]*?)```/g, (_, _lang, code) => {
      const idx = codeBlocks.length;
      codeBlocks.push(`<pre class="ai-code-block"><code>${escapeHtml(code.trim())}</code></pre>`);
      return `@@AICODE_${idx}@@`;
    });

    const formatInline = (line) => {
      let safe = escapeHtml(line);
      safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
      safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      safe = safe.replace(/\[([^\]]+)\]\((#[a-zA-Z0-9/_-]+)\)/g, (_, label, hash) => {
        return `<a href="${hash}" class="ai-step-jump-link" onclick="window.SpartanAssistant.navigateInternal('${hash}'); return false;">${label} →</a>`;
      });
      return safe;
    };

    const lines = text.split("\n");
    const htmlParts = [];
    let inUl = false;
    let inOl = false;

    const closeLists = () => {
      if (inUl) { htmlParts.push("</ul>"); inUl = false; }
      if (inOl) { htmlParts.push("</ol>"); inOl = false; }
    };

    for (const raw of lines) {
      const trimmed = raw.trim();
      if (!trimmed) {
        closeLists();
        continue;
      }
      const codeMatch = trimmed.match(/^@@AICODE_(\d+)@@$/);
      if (codeMatch) {
        closeLists();
        htmlParts.push(codeBlocks[Number(codeMatch[1])] || "");
        continue;
      }
      if (/^[-•]\s+/.test(trimmed)) {
        if (inOl) { htmlParts.push("</ol>"); inOl = false; }
        if (!inUl) { htmlParts.push('<ul class="ai-msg-list">'); inUl = true; }
        htmlParts.push(`<li>${formatInline(trimmed.replace(/^[-•]\s+/, ""))}</li>`);
        continue;
      }
      if (/^\d+\.\s+/.test(trimmed)) {
        if (inUl) { htmlParts.push("</ul>"); inUl = false; }
        if (!inOl) { htmlParts.push('<ol class="ai-msg-list">'); inOl = true; }
        htmlParts.push(`<li>${formatInline(trimmed.replace(/^\d+\.\s+/, ""))}</li>`);
        continue;
      }
      closeLists();
      htmlParts.push(`<p>${formatInline(trimmed)}</p>`);
    }
    closeLists();

    return htmlParts.join("");
  }

  async function checkBackendHealth() {
    const base = getApiBase();
    const host = (window.location && window.location.hostname) || "";
    const isLocal = host === "localhost" || host === "127.0.0.1";
    if (!isLocal && !base) {
      assistantState.configured = false;
      renderDrawer();
      return;
    }

    try {
      const resp = await fetch(`${base}/api/health`, { method: "GET" });
      if (resp.ok) {
        const data = await resp.json();
        assistantState.configured = Boolean(data.configured);
      } else {
        assistantState.configured = false;
      }
    } catch {
      assistantState.configured = false;
    }
    renderDrawer();
  }

  async function sendQuestion(rawQuestion) {
    const q = String(rawQuestion || "").trim().slice(0, LIMITS.maxChars);
    if (!q || assistantState.loading) return;

    const quota = getQuotaStatus();
    if (quota.cooldownLeftMs > 0) {
      const waitSec = Math.max(1, Math.ceil(quota.cooldownLeftMs / 1000));
      assistantState.cooldownNotice = `Please wait ${waitSec}s before sending another question.`;
      renderDrawer(false);
      setTimeout(() => {
        assistantState.cooldownNotice = "";
        renderDrawer(false);
      }, quota.cooldownLeftMs + 150);
      return;
    }

    assistantState.cooldownNotice = "";
    const inputEl = document.getElementById("spartan-ai-input");
    if (inputEl) {
      inputEl.value = "";
      inputEl.style.height = "38px";
    }

    assistantState.messages.push({ role: "user", content: q });
    assistantState.loading = true;
    renderDrawer(true);

    const ctx = getPageContext();
    const base = getApiBase();
    const host = (window.location && window.location.hostname) || "";
    const isLocal = host === "localhost" || host === "127.0.0.1";

    // Check personal hourly/daily AI quota before calling upstream
    if (quota.remaining <= 0) {
      const resetNote = quota.resetMinutes > 60
        ? `${Math.ceil(quota.resetMinutes / 60)}h`
        : `${quota.resetMinutes}m`;
      const label = quota.limitType === "daily" ? "Daily" : "Hourly";
      assistantState.messages.push({
        role: "assistant",
        content: `*${label} AI question limit reached (resets in ${resetNote}) — showing matching reference from the 971 curriculum:*\n\n${generateLocalGuidedAnswer(q, ctx)}`,
        mode: "guide",
      });
      assistantState.loading = false;
      renderDrawer(true);
      return;
    }

    if (isLocal || base) {
      try {
        const resp = await fetch(`${base}/api/ask`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientId: getOrCreateClientId(),
            messages: assistantState.messages.slice(-LIMITS.maxHistoryMessages).map((m) => ({
              role: m.role,
              content: String(m.content || "").slice(0, 1200),
            })),
            pageContext: ctx,
            knowledgeBase: buildRelevantKnowledgeSlice(q, ctx),
          }),
        });

        const data = await resp.json();
        if (resp.ok && data.rateLimited) {
          const resetStr = data.resetMinutes ? ` (resets in ${data.resetMinutes}m)` : "";
          assistantState.messages.push({
            role: "assistant",
            content: `*${data.reason || "Usage limit reached"}${resetStr} — showing matching reference from the 971 curriculum:*\n\n${generateLocalGuidedAnswer(q, ctx)}`,
            mode: "guide",
          });
          assistantState.loading = false;
          renderDrawer(true);
          return;
        }

        if (resp.ok && data.configured && data.answer) {
          recordAiUsage();
          assistantState.configured = true;
          assistantState.messages.push({
            role: "assistant",
            content: data.answer,
            mode: "ai",
          });
          assistantState.loading = false;
          renderDrawer(true);
          return;
        }

        if (data && data.error) {
          assistantState.messages.push({
            role: "assistant",
            content: `*AI temporarily busy — showing matching reference from the 971 curriculum:*\n\n${generateLocalGuidedAnswer(q, ctx)}`,
            mode: "guide",
          });
          assistantState.loading = false;
          renderDrawer(true);
          return;
        }

        assistantState.configured = false;
      } catch {
        assistantState.configured = false;
      }
    }

    assistantState.messages.push({
      role: "assistant",
      content: generateLocalGuidedAnswer(q, ctx),
      mode: "guide",
    });
    assistantState.loading = false;
    renderDrawer(true);
  }

  function renderDrawer(scrollToBottom) {
    const drawer = document.getElementById("spartan-ai-drawer");
    const fab = document.getElementById("spartan-ai-fab");
    if (!drawer) return;

    drawer.classList.toggle("open", assistantState.open);
    if (fab) {
      fab.classList.toggle("drawer-open", assistantState.open);
    }

    if (!assistantState.open) return;

    const ctx = getPageContext();
    const prompts = getSuggestedPrompts(ctx);
    const bodyEl = document.getElementById("spartan-ai-body");
    const ctxBadgeEl = document.getElementById("spartan-ai-context-label");
    const quotaEl = document.getElementById("spartan-ai-quota-note");

    if (ctxBadgeEl) {
      ctxBadgeEl.textContent = ctx.label || "971 Curriculum";
    }

    // Subtle low-quota or cooldown notice right above input (invisible during normal usage)
    if (quotaEl) {
      const quota = getQuotaStatus();
      if (assistantState.cooldownNotice) {
        quotaEl.textContent = assistantState.cooldownNotice;
        quotaEl.style.display = "block";
      } else if (quota.remaining === 0) {
        const waitTxt = quota.resetMinutes > 60 ? `${Math.ceil(quota.resetMinutes / 60)}h` : `${quota.resetMinutes}m`;
        quotaEl.textContent = `${quota.limitType === "daily" ? "Daily" : "Hourly"} AI limit reached (resets in ${waitTxt}) • Local curriculum guide active`;
        quotaEl.style.display = "block";
      } else if (quota.hourlyLeft <= LIMITS.lowQuotaWarnThreshold) {
        quotaEl.textContent = `${quota.hourlyLeft} of ${LIMITS.hourlyMax} hourly AI questions remaining`;
        quotaEl.style.display = "block";
      } else if (quota.dailyLeft <= LIMITS.lowQuotaWarnThreshold) {
        quotaEl.textContent = `${quota.dailyLeft} of ${LIMITS.dailyMax} daily AI questions remaining`;
        quotaEl.style.display = "block";
      } else {
        quotaEl.textContent = "";
        quotaEl.style.display = "none";
      }
    }

    if (!bodyEl) return;

    const host = (window.location && window.location.hostname) || "";
    const isLocal = host === "localhost" || host === "127.0.0.1";
    const setupNoticeHtml =
      isLocal && assistantState.configured === false
        ? `
          <div class="ai-setup-banner">
            <div>
              <strong>Local Curriculum Mode:</strong> Add <code>GEMINI_API_KEY</code> in <code>.env.local</code> to enable live AI.
            </div>
            <button type="button" class="ai-recheck-btn" onclick="window.SpartanAssistant.recheckKey()">Check Key</button>
          </div>
        `
        : "";

    const welcomeHtml = `
      <div class="ai-welcome-card">
        <div class="ai-agent-badge">Spartan Assistant</div>
        <p class="ai-welcome-copy">
          Stuck on a CAD feature, wire crimp, machine rule, or robot simulation step? Ask below or pick a topic—I will help guide you through it using Team 971 standards.
        </p>
      </div>
      <div class="ai-QuickPills-wrap">
        ${prompts
          .map(
            (p, idx) => `
              <button type="button" class="ai-prompt-pill" data-prompt-idx="${idx}">
                ${escapeHtml(p)}
              </button>
            `
          )
          .join("")}
      </div>
    `;

    const historyHtml = assistantState.messages
      .map((msg) => {
        if (msg.role === "user") {
          return `
            <div class="ai-msg-row user">
              <div class="ai-msg-bubble user">${escapeHtml(msg.content)}</div>
            </div>
          `;
        }
        return `
          <div class="ai-msg-row assistant">
            <div class="ai-msg-bubble assistant">
              ${renderAssistantMarkdown(msg.content)}
            </div>
          </div>
        `;
      })
      .join("");

    const loadingHtml = assistantState.loading
      ? `
        <div class="ai-msg-row assistant">
          <div class="ai-msg-bubble assistant ai-typing-bubble">
            <span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span>
            <span style="margin-left:6px;font-size:0.82rem;color:var(--text-muted);">Thinking through 971 curriculum...</span>
          </div>
        </div>
      `
      : "";

    bodyEl.innerHTML = `${setupNoticeHtml}${welcomeHtml}${historyHtml}${loadingHtml}`;

    bodyEl.querySelectorAll(".ai-prompt-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-prompt-idx"));
        if (prompts[i]) sendQuestion(prompts[i]);
      });
    });

    if (scrollToBottom) {
      bodyEl.scrollTop = bodyEl.scrollHeight;
    }
  }

  window.SpartanAssistant = {
    toggle() {
      assistantState.open = !assistantState.open;
      renderDrawer(false);
      if (assistantState.open) {
        checkBackendHealth();
        setTimeout(() => {
          const inp = document.getElementById("spartan-ai-input");
          if (inp) inp.focus();
        }, 60);
      }
    },

    open() {
      if (!assistantState.open) {
        this.toggle();
      }
    },

    close() {
      assistantState.open = false;
      renderDrawer(false);
    },

    recheckKey() {
      checkBackendHealth();
    },

    submitForm(event) {
      if (event) event.preventDefault();
      const inp = document.getElementById("spartan-ai-input");
      if (!inp) return;
      sendQuestion(inp.value);
    },

    autoResizeInput(el) {
      if (!el) return;
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 124)}px`;
    },

    handleInputKeydown(event) {
      if (!event) return;
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        this.submitForm(event);
      }
    },

    refreshContext() {
      if (assistantState.open && !assistantState.loading) {
        renderDrawer(false);
      }
    },

    navigateInternal(hash) {
      if (!hash) return;
      window.location.hash = hash;
    },
  };

  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
      e.preventDefault();
      window.SpartanAssistant.toggle();
    } else if (e.key === "Escape" && assistantState.open) {
      window.SpartanAssistant.close();
    }
  });
})();
