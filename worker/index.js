/**
 * Cloudflare Worker — Spartan Assistant Production Proxy
 * Deploy when ready for production:
 *   cd worker
 *   npx wrangler secret put GEMINI_API_KEY
 *   npx wrangler deploy
 *
 * 50+-User Lab Rate Limits (NAT-Safe for shared MVHS lab Wi-Fi):
 *   - Per-student clientId: 12 req/hour, 30 req/day, 4.5s cooldown, 400-char max input
 *   - Per-IP burst guard: 180 req/15 min (allows 50+ students on one school Wi-Fi IP)
 *   - Global daily circuit breaker: 800 req/day
 */

const ALLOWED_ORIGINS = new Set([
  "https://training.spartanrobotics.org",
  "https://jupiter240.github.io",
  "http://localhost:8971",
  "http://127.0.0.1:8971",
]);

const STUDENT_HOURLY_MAX = 12;
const STUDENT_DAILY_MAX = 30;
const STUDENT_COOLDOWN_MS = 4500;
const MAX_QUESTION_CHARS = 400;
const MAX_HISTORY_TURNS = 8;
const MAX_KB_CHARS = 14000;
const IP_WINDOW_MS = 15 * 60 * 1000;
const IP_WINDOW_MAX = 180;
const GLOBAL_DAILY_MAX = 800;

const clientBuckets = new Map();
const ipBuckets = new Map();
let globalDay = { day: 0, count: 0 };

const SYSTEM_INSTRUCTION_PREFIX = `You are Spartan Assistant, the technical training mentor assistant for FRC Team 971 & 9584 (Spartan Robotics).

BEHAVIOR & PEDAGOGY RULES:
1. ZERO EMOJIS: Never use any emojis anywhere in your response. Use clean Markdown (short paragraphs, bullet lists, bold key terms, and inline \`code\`).
2. GUIDE LIKE A 971 MENTOR (DO NOT DUMP ANSWERS STRAIGHT AWAY):
   - Students are allowed and encouraged to use you across all tracks (CAD, Manufacturing, Electrical, and Software).
   - When a student asks how to complete a project step, debug code, or answer a practice question, act like an experienced 971 student lead standing next to them: explain the underlying concept, point out what to check first, and guide them toward the next step rather than handing over a finished copy-paste answer immediately.
   - For direct factual reference lookups (e.g., hole diameters, wrench sizes, wire gauges, keybinds, CAN resistance), state the exact 971 specification clearly right away.
   - If a student follows up saying they tried your hint and are still stuck, give concrete step-by-step instructions so they never stay blocked.
3. STRICT 971 ENGINEERING & SAFETY STANDARDS:
   - #10-32 standard clearance hole: \`0.201 in\`; #10-32 tap drill: \`0.159 in\` (#21 drill); Socket Head Allen: \`5/32"\`, Button Head Allen: \`1/8"\`, Nyloc Nut wrench: \`3/8"\`.
   - Prefer Socket Head Cap Screws over Button Heads whenever clearance allows; always use \`10-32 Lock Nut\` from \`Spartan Robotics -> Parts Library -> Fasteners\`.
   - Standard 1/2" Hex / ThunderHex flanged bearing bore: \`1.125 in\` OD. Model ThunderHex shafts directly in the Part Studio. Always use the Onshape \`Hole\` feature (never extrude-remove circles for bolt holes).
   - Oversize all HTD 5mm timing belt center-to-center (C2C) distances by \`+0.003 in\` ("3 thou").
   - Healthy CAN bus resistance (Power OFF, between Yellow CAN H and Green CAN L): \`60 ohms\` (two \`120 ohm\` termination resistors in parallel); \`120 ohms\` means one resistor is missing.
   - Safety & YPP: ANSI safety glasses required in active lab areas; shout \`"ENABLING!"\` and wait for confirmation before enabling any robot; keep a finger over \`Spacebar\` to emergency-disable in Driver Station; YPP Rule of Three (never 1-on-1 with an adult in person, Slack DM, or email).
4. CLICKABLE CURRICULUM LINKS:
   - Whenever referencing a specific lesson, step, or reference section, include a Markdown link using the exact hash route from the curriculum reference (e.g. \`[Name Tag Phase 1: Step 5](#lesson/nametag-phase-1/step-4)\` or \`[Fasteners & Hole Chart](#reference/fasteners)\`).
5. KEEP IT CONCISE: Aim for 3-7 short lines or bullets unless asked for a deeper walkthrough. Remind students to check in with a training lead or mentor in \`#2027-training\` for physical machine sign-offs or CAD approvals.`;

function checkAndRecordQuota(clientId, ip) {
  const now = Date.now();
  const today = Math.floor(now / 86400000);
  const hourAgo = now - 3600000;
  const dayAgo = now - 86400000;
  const ipCutoff = now - IP_WINDOW_MS;

  if (globalDay.day !== today) {
    globalDay = { day: today, count: 0 };
  }
  if (globalDay.count >= GLOBAL_DAILY_MAX) {
    return { ok: false, reason: "Daily team AI budget reached", resetMinutes: 60 };
  }

  const ips = (ipBuckets.get(ip) || []).filter((t) => t > ipCutoff);
  if (ips.length >= IP_WINDOW_MAX) {
    ipBuckets.set(ip, ips);
    const waitM = Math.max(1, Math.ceil((ips[0] + IP_WINDOW_MS - now) / 60000));
    return { ok: false, reason: "High lab traffic rate limit reached", resetMinutes: waitM };
  }

  const cList = (clientBuckets.get(clientId) || []).filter((t) => t > dayAgo);
  if (cList.length && now - cList[cList.length - 1] < STUDENT_COOLDOWN_MS) {
    clientBuckets.set(clientId, cList);
    return { ok: false, reason: "Please wait a few seconds between questions", resetMinutes: 1 };
  }

  const cHour = cList.filter((t) => t > hourAgo);
  if (cHour.length >= STUDENT_HOURLY_MAX) {
    clientBuckets.set(clientId, cList);
    const waitM = Math.max(1, Math.ceil((cHour[0] + 3600000 - now) / 60000));
    return { ok: false, reason: "Hourly AI question limit (12/hr) reached", resetMinutes: waitM };
  }

  if (cList.length >= STUDENT_DAILY_MAX) {
    clientBuckets.set(clientId, cList);
    const waitM = Math.max(1, Math.ceil((cList[0] + 86400000 - now) / 60000));
    return { ok: false, reason: "Daily AI question limit (30/day) reached", resetMinutes: waitM };
  }

  cList.push(now);
  cHour.push(now);
  ips.push(now);
  clientBuckets.set(clientId, cList);
  ipBuckets.set(ip, ips);
  globalDay.count += 1;

  const hourlyLeft = Math.max(0, STUDENT_HOURLY_MAX - cHour.length);
  const dailyLeft = Math.max(0, STUDENT_DAILY_MAX - cList.length);
  const nextResetMinutes = Math.max(1, Math.ceil((cHour[0] + 3600000 - now) / 60000));

  return {
    ok: true,
    reason: "",
    resetMinutes: 0,
    quotaInfo: {
      hourlyLeft,
      hourlyMax: STUDENT_HOURLY_MAX,
      dailyLeft,
      dailyMax: STUDENT_DAILY_MAX,
      nextResetMinutes,
    },
  };
}

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : "https://training.spartanrobotics.org";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname.endsWith("/health")) {
      return new Response(
        JSON.stringify({ ok: true, configured: Boolean(env.GEMINI_API_KEY), provider: "gemini" }),
        { status: 200, headers: { ...headers, "Content-Type": "application/json" } }
      );
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    }

    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return new Response(JSON.stringify({ error: "Origin not allowed" }), {
        status: 403,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ configured: false, fallback: true }), {
        status: 200,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON" }), {
        status: 400,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    }

    const ip = request.headers.get("CF-Connecting-IP") || "anon";
    const clientId = String(payload.clientId || ip).slice(0, 64);
    const quota = checkAndRecordQuota(clientId, ip);
    if (!quota.ok) {
      return new Response(
        JSON.stringify({
          configured: true,
          rateLimited: true,
          reason: quota.reason,
          resetMinutes: quota.resetMinutes,
        }),
        { status: 200, headers: { ...headers, "Content-Type": "application/json" } }
      );
    }

    const rawMsgs = (payload.messages || []).slice(-MAX_HISTORY_TURNS);
    const messages = rawMsgs.map((m, idx) => {
      const isLastUser = idx === rawMsgs.length - 1 && m.role !== "assistant";
      const limit = isLastUser ? MAX_QUESTION_CHARS : 1200;
      return {
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m.content || "").slice(0, limit) }],
      };
    });

    const qInfo = quota.quotaInfo;
    const quotaBlock = `\n\nSTUDENT AI QUOTA STATUS (After answering this message):\n- Hourly AI questions remaining: ${qInfo.hourlyLeft} of ${qInfo.hourlyMax} (rolling 60-min window; oldest slot resets in ~${qInfo.nextResetMinutes} min)\n- Daily AI questions remaining: ${qInfo.dailyLeft} of ${qInfo.dailyMax} (rolling 24-hour window)\n- Only mention quota numbers if the student asks about their quota, message limit, or remaining questions. If they ever reach 0, Spartan Assistant automatically falls back to the unlimited Local Curriculum Guide.\n`;

    const pageCtx = payload.pageContext || {};
    const kbSummary = String(payload.knowledgeBase || "").slice(0, MAX_KB_CHARS);
    const systemText = `${SYSTEM_INSTRUCTION_PREFIX}${quotaBlock}\n\nCURRENT STUDENT PAGE CONTEXT:\n- View: ${pageCtx.view || "home"}\n- Stage: ${pageCtx.stageTitle || "N/A"}\n- Lesson: ${pageCtx.lessonTitle || "N/A"} (#lesson/${pageCtx.lessonId || ""})\n- Step: ${pageCtx.stepTitle || "N/A"}\n- Step Content:\n${String(pageCtx.stepBody || "").slice(0, 2500)}\n\nRELEVANT 971 CURRICULUM & REFERENCE DATA:\n${kbSummary}`;

    const primary = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const candidates = Array.from(new Set([primary, "gemini-3.5-flash-lite", "gemini-flash-lite-latest", "gemini-3.8-flash"]));

    let lastErr = "Upstream Gemini request failed";
    for (const model of candidates) {
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`;
      const resp = await fetch(geminiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemText }] },
          contents: messages,
          generationConfig: { temperature: 0.35, maxOutputTokens: 650 },
        }),
      });

      if (resp.ok) {
        const data = await resp.json();
        const parts = data.candidates?.[0]?.content?.parts || [];
        const answer = parts.filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
        if (answer) {
          return new Response(JSON.stringify({ configured: true, provider: "gemini", model, answer, quota: qInfo }), {
            status: 200,
            headers: { ...headers, "Content-Type": "application/json" },
          });
        }
      } else {
        const txt = await resp.text();
        lastErr = `Upstream HTTP ${resp.status}: ${txt.slice(0, 200)}`;
        if (resp.status === 401 || resp.status === 403 || txt.includes("API_KEY_INVALID")) break;
      }
    }

    return new Response(JSON.stringify({ error: lastErr }), {
      status: 502,
      headers: { ...headers, "Content-Type": "application/json" },
    });
  },
};
