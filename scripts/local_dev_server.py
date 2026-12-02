#!/usr/bin/env python3
"""
Local development server for Spartan Robotics 971 Training App (Port 8971).
- Serves all static files from the project root.
- Exposes GET /api/health and POST /api/ask for Spartan Assistant.
- Enforces 50+-user lab-sustainable rate limits:
    * Per-student clientId: 12 req/hour, 30 req/day, 4.5s cooldown, 400-char max question
    * Shared lab Wi-Fi IP cap: 180 req/15 min per IP
    * Global circuit breaker: 800 req/day
- Dynamically reads .env.local on every API call.
"""

import http.server
import json
import math
import os
import socketserver
import sys
import threading
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
ENV_FILE = ROOT_DIR / ".env.local"
PORT = int(os.environ.get("PORT", "8971"))

# 50+-User Lab Rate Limit Constants
STUDENT_HOURLY_MAX = 12
STUDENT_DAILY_MAX = 30
STUDENT_COOLDOWN_SEC = 4.5
MAX_QUESTION_CHARS = 400
MAX_HISTORY_TURNS = 8
MAX_KB_CHARS = 14_000
IP_WINDOW_SEC = 15 * 60
IP_WINDOW_MAX = 180
GLOBAL_DAILY_MAX = 800

rate_lock = threading.Lock()
client_stamps = {}  # clientId -> [timestamps]
ip_stamps = {}      # ip -> [timestamps]
global_day_bucket = {"day": 0, "count": 0}

SYSTEM_INSTRUCTION_PREFIX = """You are Spartan Assistant, the technical training mentor assistant for FRC Team 971 & 9584 (Spartan Robotics).

BEHAVIOR & PEDAGOGY RULES:
1. ZERO EMOJIS: Never use any emojis anywhere in your response. Use clean Markdown (short paragraphs, bullet lists, bold key terms, and inline `code`).
2. GUIDE LIKE A 971 MENTOR (DO NOT DUMP ANSWERS STRAIGHT AWAY):
   - Students are allowed and encouraged to use you across all tracks (CAD, Manufacturing, Electrical, and Software).
   - When a student asks how to complete a project step, debug code, or answer a practice question, act like an experienced 971 student lead standing next to them: explain the underlying concept, point out what to check first, and guide them toward the next step rather than handing over a finished copy-paste answer immediately.
   - For direct factual reference lookups (e.g., hole diameters, wrench sizes, wire gauges, keybinds, CAN resistance), state the exact 971 specification clearly right away.
   - If a student follows up saying they tried your hint and are still stuck, give concrete step-by-step instructions so they never stay blocked.
3. STRICT 971 ENGINEERING & SAFETY STANDARDS:
   - #10-32 standard clearance hole: `0.201 in`; #10-32 tap drill: `0.159 in` (#21 drill); Socket Head Allen: `5/32"`, Button Head Allen: `1/8"`, Nyloc Nut wrench: `3/8"`.
   - Prefer Socket Head Cap Screws over Button Heads whenever clearance allows; always use `10-32 Lock Nut` from `Spartan Robotics -> Parts Library -> Fasteners`.
   - Standard 1/2" Hex / ThunderHex flanged bearing bore: `1.125 in` OD. Model ThunderHex shafts directly in the Part Studio. Always use the Onshape `Hole` feature (never extrude-remove circles for bolt holes).
   - Oversize all HTD 5mm timing belt center-to-center (C2C) distances by `+0.003 in` ("3 thou").
   - Healthy CAN bus resistance (Power OFF, between Yellow CAN H and Green CAN L): `60 ohms` (two `120 ohm` termination resistors in parallel); `120 ohms` means one resistor is missing.
   - Safety & YPP: ANSI safety glasses required in active lab areas; shout `"ENABLING!"` and wait for confirmation before enabling any robot; keep a finger over `Spacebar` to emergency-disable in Driver Station; YPP Rule of Three (never 1-on-1 with an adult in person, Slack DM, or email).
4. CLICKABLE CURRICULUM LINKS:
   - Whenever referencing a specific lesson, step, or reference section, include a Markdown link using the exact hash route from the curriculum reference (for example: `[Name Tag Phase 1: Step 5](#lesson/nametag-phase-1/step-4)` or `[Fasteners & Hole Chart](#reference/fasteners)`).
5. KEEP IT CONCISE: Aim for 3-7 short lines or bullets unless the user explicitly asks for a deep walkthrough. Remind students to check in with a training lead or mentor in `#2027-training` for physical machine sign-offs or CAD approvals.
"""


def check_and_record_quota(client_id, ip_addr):
    now = time.time()
    today_num = int(now // 86400)
    hour_ago = now - 3600
    day_ago = now - 86400
    ip_cutoff = now - IP_WINDOW_SEC

    with rate_lock:
        if global_day_bucket["day"] != today_num:
            global_day_bucket["day"] = today_num
            global_day_bucket["count"] = 0

        if global_day_bucket["count"] >= GLOBAL_DAILY_MAX:
            return False, "Daily team AI budget reached", 60, None

        ips = [t for t in ip_stamps.get(ip_addr, []) if t > ip_cutoff]
        if len(ips) >= IP_WINDOW_MAX:
            wait_m = max(1, math.ceil((ips[0] + IP_WINDOW_SEC - now) / 60))
            ip_stamps[ip_addr] = ips
            return False, "High lab traffic rate limit reached", wait_m, None

        c_list = [t for t in client_stamps.get(client_id, []) if t > day_ago]
        if c_list and (now - c_list[-1]) < STUDENT_COOLDOWN_SEC:
            client_stamps[client_id] = c_list
            return False, "Please wait a few seconds between questions", 1, None

        c_hour = [t for t in c_list if t > hour_ago]
        if len(c_hour) >= STUDENT_HOURLY_MAX:
            wait_m = max(1, math.ceil((c_hour[0] + 3600 - now) / 60))
            client_stamps[client_id] = c_list
            return False, "Hourly AI question limit (12/hr) reached", wait_m, None

        if len(c_list) >= STUDENT_DAILY_MAX:
            wait_m = max(1, math.ceil((c_list[0] + 86400 - now) / 60))
            client_stamps[client_id] = c_list
            return False, "Daily AI question limit (30/day) reached", wait_m, None

        c_list.append(now)
        c_hour.append(now)
        ips.append(now)
        client_stamps[client_id] = c_list
        ip_stamps[ip_addr] = ips
        global_day_bucket["count"] += 1

        hourly_left = max(0, STUDENT_HOURLY_MAX - len(c_hour))
        daily_left = max(0, STUDENT_DAILY_MAX - len(c_list))
        next_hour_reset_m = max(1, math.ceil((c_hour[0] + 3600 - now) / 60))
        quota_info = {
            "hourlyLeft": hourly_left,
            "hourlyMax": STUDENT_HOURLY_MAX,
            "dailyLeft": daily_left,
            "dailyMax": STUDENT_DAILY_MAX,
            "nextResetMinutes": next_hour_reset_m,
        }
        return True, "", 0, quota_info


def load_env_local():
    cfg = {}
    if ENV_FILE.exists():
        for raw in ENV_FILE.read_text(encoding="utf-8", errors="ignore").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            cfg[k] = v
    for k in ("GEMINI_API_KEY", "GEMINI_MODEL", "OPENAI_API_KEY", "OPENAI_MODEL"):
        if os.environ.get(k) and not cfg.get(k):
            cfg[k] = os.environ[k].strip()
    return cfg


def call_gemini(api_key, model_name, system_text, messages):
    models_to_try = [
        model_name or "gemini-3.5-flash-lite",
        "gemini-3.5-flash-lite",
        "gemini-flash-lite-latest",
        "gemini-3.8-flash",
    ]
    seen = []
    contents = []
    for idx, m in enumerate(messages[-MAX_HISTORY_TURNS:]):
        role = "model" if m.get("role") == "assistant" else "user"
        max_len = MAX_QUESTION_CHARS if (idx == len(messages[-MAX_HISTORY_TURNS:]) - 1 and role == "user") else 1200
        text = str(m.get("content", "")).strip()[:max_len]
        if text:
            contents.append({"role": role, "parts": [{"text": text}]})

    if not contents:
        raise ValueError("Empty message list")

    payload = {
        "systemInstruction": {"parts": [{"text": system_text}]},
        "contents": contents,
        "generationConfig": {
            "temperature": 0.35,
            "maxOutputTokens": 650,
        },
    }
    body_bytes = json.dumps(payload).encode("utf-8")

    last_err = None
    for candidate in models_to_try:
        if candidate in seen:
            continue
        seen.append(candidate)
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{candidate}:generateContent?key={api_key}"
        req = urllib.request.Request(
            url,
            data=body_bytes,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=14) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                cands = data.get("candidates") or []
                if cands:
                    parts = (cands[0].get("content") or {}).get("parts") or []
                    answer = "".join(
                        p.get("text", "") for p in parts if not p.get("thought")
                    ).strip()
                    if answer:
                        return answer, candidate
                last_err = "Empty response from Gemini API."
        except urllib.error.HTTPError as e:
            err_txt = e.read().decode("utf-8", errors="ignore")
            last_err = f"Gemini HTTP {e.code}: {err_txt[:280]}"
            if e.code in (401, 403) or "API_KEY_INVALID" in err_txt:
                break
        except Exception as e:
            last_err = str(e)

    raise RuntimeError(last_err or "Gemini request failed")


def call_openai(api_key, model_name, system_text, messages):
    model = model_name or "gpt-4o-mini"
    oa_msgs = [{"role": "system", "content": system_text}]
    for m in messages[-MAX_HISTORY_TURNS:]:
        role = "assistant" if m.get("role") == "assistant" else "user"
        text = str(m.get("content", "")).strip()[:1200]
        if text:
            oa_msgs.append({"role": role, "content": text})

    payload = {
        "model": model,
        "messages": oa_msgs,
        "temperature": 0.35,
        "max_tokens": 650,
    }
    req = urllib.request.Request(
        "https://api.openai.com/v1/chat/completions",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        answer = data["choices"][0]["message"]["content"].strip()
        return answer, model


class TrainingDevHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, status_code, obj):
        raw = json.dumps(obj).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        if self.path.startswith("/api/health"):
            cfg = load_env_local()
            gemini_key = cfg.get("GEMINI_API_KEY", "")
            openai_key = cfg.get("OPENAI_API_KEY", "")
            if gemini_key:
                self._send_json(200, {
                    "ok": True,
                    "configured": True,
                    "provider": "gemini",
                    "model": cfg.get("GEMINI_MODEL") or "gemini-3.5-flash-lite",
                })
            elif openai_key:
                self._send_json(200, {
                    "ok": True,
                    "configured": True,
                    "provider": "openai",
                    "model": cfg.get("OPENAI_MODEL") or "gpt-4o-mini",
                })
            else:
                self._send_json(200, {
                    "ok": True,
                    "configured": False,
                    "provider": "local-fallback",
                    "model": "curriculum-guide",
                })
            return

        clean_path = self.path.split("?", 1)[0].split("#", 1)[0]
        if "/.env" in clean_path or clean_path.startswith("/.git"):
            self._send_json(403, {"error": "Forbidden"})
            return

        return super().do_GET()

    def do_POST(self):
        if not self.path.startswith("/api/ask"):
            self._send_json(404, {"error": "Not found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw_body = self.rfile.read(min(length, 60_000)).decode("utf-8")
            payload = json.loads(raw_body)
        except Exception:
            self._send_json(400, {"error": "Invalid JSON body"})
            return

        cfg = load_env_local()
        gemini_key = cfg.get("GEMINI_API_KEY", "")
        openai_key = cfg.get("OPENAI_API_KEY", "")

        if not gemini_key and not openai_key:
            self._send_json(200, {
                "configured": False,
                "fallback": True,
                "message": "No API key found in .env.local yet.",
            })
            return

        client_id = str(payload.get("clientId") or "anon")[:64]
        ip_addr = self.client_address[0] if self.client_address else "local"
        allowed, reason, reset_mins, quota_info = check_and_record_quota(client_id, ip_addr)
        if not allowed:
            self._send_json(200, {
                "configured": True,
                "rateLimited": True,
                "reason": reason,
                "resetMinutes": reset_mins,
            })
            return

        messages = payload.get("messages") or []
        page_ctx = payload.get("pageContext") or {}
        kb_summary = str(payload.get("knowledgeBase") or "")[:MAX_KB_CHARS]

        quota_block = (
            f"\n\nSTUDENT AI QUOTA STATUS (After answering this message):\n"
            f"- Hourly AI questions remaining: {quota_info['hourlyLeft']} of {quota_info['hourlyMax']} (rolling 60-min window; oldest slot resets in ~{quota_info['nextResetMinutes']} min)\n"
            f"- Daily AI questions remaining: {quota_info['dailyLeft']} of {quota_info['dailyMax']} (rolling 24-hour window)\n"
            f"- Only mention quota numbers if the student asks about their quota, message limit, or remaining questions. If they ever reach 0, Spartan Assistant automatically falls back to the unlimited Local Curriculum Guide.\n"
        )

        ctx_block = (
            f"\n\nCURRENT STUDENT PAGE CONTEXT:\n"
            f"- View: {page_ctx.get('view', 'home')}\n"
            f"- Stage: {page_ctx.get('stageTitle', 'N/A')}\n"
            f"- Lesson: {page_ctx.get('lessonTitle', 'N/A')} (#lesson/{page_ctx.get('lessonId', '')})\n"
            f"- Current Step: {page_ctx.get('stepTitle', 'N/A')}\n"
            f"- Current Step Content:\n{str(page_ctx.get('stepBody', ''))[:2500]}\n"
        )
        full_system = f"{SYSTEM_INSTRUCTION_PREFIX}{quota_block}{ctx_block}\n\nRELEVANT 971 CURRICULUM & REFERENCE DATA:\n{kb_summary}"

        try:
            if gemini_key:
                answer, used_model = call_gemini(
                    gemini_key, cfg.get("GEMINI_MODEL"), full_system, messages
                )
                provider = "gemini"
            else:
                answer, used_model = call_openai(
                    openai_key, cfg.get("OPENAI_MODEL"), full_system, messages
                )
                provider = "openai"

            self._send_json(200, {
                "configured": True,
                "provider": provider,
                "model": used_model,
                "answer": answer,
                "quota": quota_info,
            })
        except Exception as e:
            self._send_json(502, {
                "configured": True,
                "error": str(e),
            })


class ReusableThreadingServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    print(f"Spartan 971 Dev Server running at http://localhost:{PORT}/")
    with ReusableThreadingServer(("127.0.0.1", PORT), TrainingDevHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            sys.exit(0)
