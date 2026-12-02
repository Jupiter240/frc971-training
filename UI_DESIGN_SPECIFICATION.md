# Spartan Robotics Team 971 — Complete UI Design System, Learnings & Specification

- **Project:** Spartan Robotics Team 971 & 9584 Technical Training Platform
- **Live Production Site:** `https://training.spartanrobotics.org/` (`frc971/971-training-app` via Google Cloud Run)
- **Portfolio Mirror Site:** `https://jupiter240.github.io/frc971-training/#home` (`jupiter240/frc971-training` via GitHub Pages)
- **Primary Stylesheet:** `css/styles.css`
- **Primary UI Controller:** `js/app.js`
- **Shell Markup:** `index.html`

This document compiles **every UI instruction, critique, screen-recording reference, design iteration learning, and technical rule** established while building the platform so it can be reused to maintain this site or build future Spartan Robotics web applications with the exact same visual profile.

---

## 1. Core UI Philosophy & Non-Negotiable Rules

1. **Minimalism & Low Clutter First**
   - Every screen must prioritize whitespace, clear hierarchy, and immediate scannability.
   - Avoid noisy status strips, decorative badges, nested boxes-within-boxes, or unnecessary chrome. Any new control must blend quietly into existing typography and borders.
2. **Single-Entry Navigation — Zero Redundant Menus**
   - Never give users 3–4 competing places on the same screen to access the exact same stages (for example, do **not** combine a 7-tab subteam header bar + hero stage buttons + an 8-button track grid + an 8-card stage list on one page).
   - Keep **one single `60px` top bar** (`Home · Course · Reference`), **one primary `Continue` CTA** in the Home hero, and **one 4-track showcase** on Home—letting the dedicated Course Dashboard (`#course/<stageId>`) own full stage/project browsing.
3. **Generous Scale: Large Typography & Big Hit Targets**
   - Favor large, confident text (`2.25rem–2.35rem` headings, `1.14rem–1.2rem` interactive titles and step body copy) and spacious full-width button rows (`padding: 20px–22px`, `12px–14px` radii) over small cramped text, tiny pill toggles (`Steps (6) ▾`), or crowded multi-action rows.
4. **Strictly Zero Emojis (`0` Pictographs)**
   - Never use emojis (`🔧`, `✅`, `⚠️`, `📚`, etc.) anywhere in navigation, buttons, callouts, quizzes, headings, or lesson text.
   - Use clean typography, `2px–4px` accent borders, circular status rings with crisp stroke SVGs, or minimal geometric line icons (theme sun/moon, search magnifier, back arrow `←`, and `☰` menu icon).
5. **Understated Spartan Robotics 971 Color Palette (Never Bright or Obtrusive)**
   - Use Team 971's classic **Charcoal Slate (`#202729` / `#232a2d`)** and **Muted Spartan Old Gold (`#c59b27` / `#8f6d13`)** over warm, low-glare neutral surfaces (`#f3f3ef` light / `#15181a` dark), paired with **Muted Green (`#2f6f44`)** strictly for completed checkmarks and progress fills.
   - Never use blinding neon yellow, bright lime green, teal, or royal blue (`#1865f2`) blocks. Active states use soft warm-gold tints (`rgba(197, 155, 39, 0.14)`) with crisp `3px–4px` gold accent bars.
6. **Concise, Scannable Lesson Copy**
   - Keep text short and direct: 1–4 short bullet points per step, with exact dimensions (`4 in`, `.201 in`, `+0.003 in`) and keyboard shortcuts (`Shift + E`, `D`, `Alt + C`) in inline `<code>` tags rather than long paragraphs.
7. **High-Resolution Photography Standard (`>= 1400px` Landscape)**
   - Every Home or showcase photo must be an authentic, tack-sharp landscape photo (`naturalWidth >= 1400px`) sourced from official `spartanrobotics.org` galleries or high-resolution team media.
   - Never place portrait-oriented or low-resolution cropped images (e.g. `657×1080`) inside wide `object-fit: cover` landscape containers, which magnifies blur.
8. **Self-Serve Browser State & Native Browser Navigation (No Login / No Tracking)**
   - Every view and step transition pushes real URL history entries (`history.pushState` + `popstate`) so browser **Back (`←`)** and **Forward (`→`)** buttons work natively.
   - Progress (active stage, active lesson, step index, completed steps, quiz scores, scavenger items, and light/dark theme) is persisted locally in **both** `localStorage` (`spartan971_training_state_v2`) and a **365-day first-party cookie** (`spartan971_progress_v2`, `SameSite=Lax`) so returning users see `Continue: Stage X • [Lesson] (Step Y) →` immediately.

---

## 2. Evolution of UI Inputs, Critiques & Reference Inspirations

| Iteration / Reference | What Was Adopted | What Was Rejected or Replaced |
| :--- | :--- | :--- |
| **Khan Academy** *(Initial Screenshots)* | Self-test `"Ready to practice?"` multiple-choice quiz cards with hints, instant explanations, and completion percentage scores. | Mandatory accounts, streaks/gamification, mentor tracking spreadsheets, and royal-blue (`#1865f2`) buttons. |
| **FRCDesign.org** *(Curriculum Reference)* | Concise bullet-point CAD steps; Onshape tool/keybind chips; right-margin `"On This Page"` scroll spy (in *All Steps* mode); light/dark theme toggle; collapsible video walkthroughs below step screenshots. | Long multi-paragraph prose; redundant two-bar 7-tab top header (later simplified to 1 bar). |
| **Citrus Circuits 1678** *(Technical Training Grid)* | Uppercase `TECHNICAL TRAINING` section heading over a crisp horizontal rule; alternating 2-column split rows pairing subteam track buttons with authentic robot/lab photography. | Bright green (`#4caf50`) buttons (replaced with 971 Charcoal `#232a2d` + `4px` `#c59b27` gold left bar); cramped 2×2 8-button grid (simplified to 4 spacious subteam buttons). |
| **v1 Critique & Cleanup** *(Annotated Screenshot)* | Stripped all emojis/icons; halved word count into crisp bullets; placed sidebars in dedicated flex/grid columns that never overlap lesson text; added `<= 900px` split-screen support for side-by-side Onshape use. | Floating overlay sidebars that cut off lesson titles; wordy explanations; emoji clutter. |
| **971 Slide Palette** | Toned-down Spartan Charcoal (`#202729`) + Muted Spartan Gold (`#c59b27`); warm off-white page canvas (`#f3f3ef`). | High-glare pure-white page backgrounds or overly bright yellow accents. |
| **Browser History & Cookie Persistence** | `history.pushState` + `popstate` + dynamic `document.title`; dual `localStorage` + 365-day cookie persistence; prominent Hero `Continue: Stage X • Lesson (Step Y) →` button. | `history.replaceState` (which greyed out browser Back/Forward arrows); losing step position when closing the tab. |
| **DriversEd Screen Recording (`00:00–00:23`) + Project Sections Bar** | Full-height flush `390px` Left Project Bar (`Overall Progress` overhang + connected `28px` circular-checkmark timeline of all projects); spacious Right Project Card (`2.35rem` heading + big full-width hoverable stage buttons with quiz `%` scores); full-surface immersive Step Reader with `7px` animated top progress bar, `44×44px` circular `←` back button, `2.25rem` headings, `1.14rem` body text, open `330px` Project Sections & Steps sidebar, and `680px` floating bottom bar (`‹ Previous   1 / N   Next ›`). | Small text (`0.85rem–1.0rem`), boxed sub-drawers (`Steps (6) ▾` clutter buttons), DriversEd's teal/blue color scheme, or hiding project sections while inside a lesson. |
| **Navigation Simplification & High-Res Photo Upgrade** | Consolidated two-bar 7-tab header into a single `60px` header (`Home · Course · Reference`); kept Hero `Continue` pill; reduced Home down to 4 large subteam buttons (`Mechanical & CAD`, `Manufacturing & Shop`, `Electrical & Wiring`, `Robot Software`); removed duplicate `Recommended Course Order` 8-card wall from Home; upgraded photos to official `1920×1080` (*Fiddler*) and `1413×942` (electronics/software bringup) `spartanrobotics.org` images. | Having 4 different menus on Home pointing to the same stages; blurry `657×1080` portrait phone crop stretched across a wide landscape box. |

---

## 3. Color System & CSS Design Tokens

Defined on `:root` (Light Mode default) and `[data-theme="dark"]` in [styles.css](file:///Users/ayan/Documents/Training%20App/css/styles.css):

| Token | Light Mode (`default`) | Dark Mode (`[data-theme="dark"]`) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-page` | `#f3f3ef` | `#15181a` | Warm, low-glare main page & hub canvas |
| `--bg-surface` | `#ffffff` | `#1e2326` | Project cards, full-screen reader surface, sidebars, tables |
| `--bg-elevated` | `#ffffff` | `#242a2d` | Floating bottom step bar and modals |
| `--bg-subtle` | `#eae9e3` | `#252c2f` | Row hover states, inline `<code>`, progress tracks |
| `--bg-header-top` | `#202729` | `#181d1f` | Single `60px` top brand & navigation bar |
| `--text-primary` | `#1c2224` | `#eceee8` | Headings, button titles, and primary reader copy |
| `--text-secondary` | `#4a5255` | `#b8c0be` | Summaries, subtitles, inactive sidebar items |
| `--text-muted` | `#6c7578` | `#87918f` | Step counts, durations, keyboard shortcut hints |
| `--border-color` | `#d5d4cd` | `#31393c` | Card borders, inputs, and pane dividers |
| `--border-subtle` | `#e5e4de` | `#282f32` | Inner section dividers and hover outlines |
| `--spartan-gold` | `#c59b27` | `#c59b27` | Primary 971 muted gold accent bars, active underlines, in-progress rings |
| `--spartan-gold-bright` | `#d4a82a` | `#d4a82a` | Hover border & arrow highlight on charcoal track buttons |
| `--spartan-gold-deep` | `#8f6d13` | `#d4a82a` | Accessible gold text/link accent |
| `--spartan-charcoal` | `#232a2d` | `#252c30` | Primary `Continue` CTA pill, Home subteam buttons, quiz intro banner |
| `--spartan-charcoal-hover`| `#2d363a` | `#2f383d` | Hover fill for charcoal buttons |
| `--accent` | `#8f6d13` | `#d4a82a` | Eyebrows, `Next ›` button text, links |
| `--accent-soft` | `rgba(197, 155, 39, 0.14)` | `rgba(212, 168, 42, 0.15)` | Selected project/section full-bleed row highlight |
| `--green-pill` | `#2f6f44` | `#3b8252` | Completed circular checkmark nodes & reader top progress bar |
| `--green-soft` | `rgba(47, 111, 68, 0.12)` | `rgba(59, 130, 82, 0.16)` | Correct quiz option & completed badge soft background |
| `--warn-amber` | `#b87414` | `#d4942a` | Warning / Important callout `4px` left border |
| `--info-teal` | `#2b6777` | `#5294a6` | Note / Info callout `4px` left border |
| `--danger-red` | `#b91c1c` | `#b91c1c` | Incorrect quiz option border |

### Border Radii & Elevation
- **Radii:** `5px` (inputs, code tags), `8px–10px` (subteam buttons, figures, quiz options), `12px–16px` (project stage rows, photo frames, right project card, `680px` floating bottom bar), `99px` (hero `Continue` CTA pill and progress bars).
- **Shadows:** Static cards use subtle `1px solid var(--border-color)` + `--shadow-sm`; elevated shadow (`0 10px 32px rgba(0,0,0,0.12)`) is reserved for the floating bottom step bar and modals, plus a soft bottom overhang (`0 6px 18px rgba(0,0,0,0.05)`) on the sticky `Overall Progress` header inside the left project bar.

---

## 4. Typography Scale & Content Formatting

- **Primary Font Stack:** `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` (`-webkit-font-smoothing: antialiased`).
- **Monospace Font Stack:** `ui-monospace, SFMono-Regular, Menlo, monospace` (used for inline `<code>`, keyboard shortcuts, code blocks, and math formulas).
- **Large, High-Clarity Type Scale:**
  - **Home Hero Title (`.frc-hero-title`):** `3.1rem` (`2.15rem` on `<= 720px`), `font-weight: 800`, `line-height: 1.1`, `letter-spacing: -0.03em`.
  - **Project Hub Heading (`.hub-stage-heading`):** `2.35rem` (`37.6px`), `font-weight: 800`, `letter-spacing: -0.02em`.
  - **Reader Step Heading (`.reader-step-heading`):** `2.25rem` (`36px`), `font-weight: 800`, `line-height: 1.2`.
  - **Home Section Heading (`.citrus-heading`):** `1.95rem`, `font-weight: 800`, uppercase, `1.5px` bottom rule.
  - **Hub Left Course Title (`.hub-course-title`):** `1.62rem`, `font-weight: 800`.
  - **Project Stage Button Title (`.hub-part-title`):** `1.2rem` (`19.2px`), `font-weight: 600`.
  - **Home Subteam Button Title (`.citrus-track-title`):** `1.14rem`, `font-weight: 700`.
  - **Reader Step Body & Bullets (`.reader-article-col .step-body`):** `1.14rem` (`18.2px`), `line-height: 1.76`, `10px` spacing between list items.
  - **Project Timeline Item (`.hub-timeline-title`):** `1.04rem`, `font-weight: 600` (`800` when active).

---

## 5. Complete Page & Component UI Blueprint

### 5.1 Single-Bar Global Header (`.top-header`)
Sticky at `top: 0; z-index: 200` (`height: 60px` in [index.html](file:///Users/ayan/Documents/Training%20App/index.html)):
- **Left Group (`.header-left-group`):**
  - **Brand Mark (`.brand-logo`):** Official Spartan Robotics Wrench-Crest Helmet logo (`assets/media/home/spartan-helmet-logo.png`, `34×34px` rendered from `529×517` transparent Spartan Gold `#deb53e` PNG, also used as the site favicon) + `Spartan Robotics Training` (clicks to `#home`).
  - **Inline Primary Links (`#subnav-tabs`):** Strictly **3 links**—`Home`, `Course`, and `Reference`. Active link uses `#e5be4c` text and a `2.5px solid var(--spartan-gold)` bottom underline.
- **Right Controls (`.header-right`):** `Add Video` button, Light/Dark theme toggle SVG, and `Search ⌘K` modal trigger.

### 5.2 Simplified Home View (`#home`)
Rendered by [`renderHomeView`](file:///Users/ayan/Documents/Training%20App/js/app.js) inside `.home-wrapper` (`max-width: 1120px`) with **zero duplicated stage lists**:
1. **Hero Section (`.frc-hero`):**
   - `Spartan Robotics 971 Training` heading + concise 1-sentence subtitle.
   - **Primary Pill CTA (`.pill-cta`):**
     - Returning user: **`Continue: Stage X • [Lesson Title] (Step Y) →`** (jumps directly into the exact saved lesson & step) + quiet `Reset Progress` pill.
     - First-time user: **`Start Learning →`** (opens `#course/stage-1`).
2. **Single `TECHNICAL TRAINING` Showcase (`.citrus-section`):**
   - Alternating 2-row split layout (`1fr 1.15fr` and `1.15fr 1fr`, `gap: 40px`) pairing **4 large subteam buttons** (`.citrus-track-btn`, `padding: 22px 24px`, `4px` gold left accent, title + 1-line summary + `→`) with **2 sharp full-HD official `spartanrobotics.org` photos** (`height: 290px`, `border-radius: 12px`):
     - **Row 1:** `Mechanical & CAD` (`#course/stage-2`) + `Manufacturing & Shop` (`#course/stage-3`) paired with `assets/media/home/971-robot-fiddler-2025.jpg` (`1920×1080`).
     - **Row 2:** `assets/media/home/971-electrical-software-bringup.jpg` (`1413×942`) paired with `Electrical & Wiring` (`#course/stage-4`) + `Robot Software` (`#course/stage-7`).

### 5.3 Full-Height Project Dashboard Hub (`#course/<stageId>`)
Rendered by [`renderCourseHubView`](file:///Users/ayan/Documents/Training%20App/js/app.js) in a full-bleed 2-pane grid (`.course-hub-shell`, `grid-template-columns: 390px 1fr`, `min-height: calc(100vh - 60px)`):
1. **Flush Left Project Timeline (`.hub-left-col`, sticky `top: 60px; height: calc(100vh - 60px)`):**
   - **Sticky Progress Header (`.hub-progress-card`):** `Spartan 971 Training` (`1.62rem`), `Overall Progress`, `14px` rounded progress bar, and `% complete` with a curved `18px` bottom shadow overhang.
   - **Connected Vertical Project Stepper (`.hub-timeline-card`):** Lists all 7 curriculum projects (*Onboarding & Safety*, *CAD Fundamentals & Name Tag Project*, *3D Printing & Manufacturing*, *Electrical Training*, *Gearbox Project & Mini-Challenge*, *Full Robot Design & 971 Standards*, *Software Training Track*) plus *Reference Handbook & Calculators*, connected by a continuous `2px` vertical line through `28×28px` circular checkmark/status nodes (`.hub-node-circle`). Active project uses `--accent-soft` + `4px` inset gold bar.
2. **Spacious Right Project Card (`.hub-right-workspace` > `.hub-stage-card`):**
   - `padding: 48px 56px`, `max-width: 980px`, `border-radius: 16px`.
   - Displays stage eyebrow (`Stage X • Discipline • Est. Time`), `2.35rem` bold project title, `1.08rem` project overview, and **large full-width hoverable stage buttons** (`.hub-part-btn`, `padding: 20px 22px`) showing `28px` status circles, `1.2rem` titles, step/question counts (`9 steps • 45 min`), right-aligned `%` scores on completed quizzes, and a subtle `›` arrow.

### 5.4 Immersive Big-Text Step Reader & Open Project Sections Bar (`#lesson/<lessonId>/step-<idx>`)
Rendered by [`renderSidebar`](file:///Users/ayan/Documents/Training%20App/js/app.js) + [`renderLessonOrQuiz`](file:///Users/ayan/Documents/Training%20App/js/app.js):
1. **Left Project Sections Sidebar (`#course-sidebar`):**
   - Open at `330px` on desktop (`> 960px`) by default so users immediately see **`← All Projects`**, **all sections of the current project** (`.reader-section-item` with `20px` circular checkmarks), **all step options** under the active section (`.sidebar-active-steps`), and a quiet `Switch Project ▾` drawer at the bottom.
   - Collapses to a `54px` `☰` rail on desktop when clicking the collapse icon (`data-sidebar-collapsed="true"`), and stacks into a `44px` `[☰] Project Sections` top tap bar at `<= 900px` for side-by-side Onshape split-screen work.
2. **Sticky Reader Top Header (`.reader-top-header`, `top: 60px`):**
   - Full-width `7px` animated progress bar (`.reader-progress-track` > `.reader-progress-fill` in `--green-pill`) advancing across `1 / N` → `N / N`.
   - `44×44px` circular `←` back button (`.reader-circle-back-btn`, returning to `#course/<stageId>`), project/section title, `Completed` / `Mark Complete` pill, and `Step-by-Step` / `All Steps (N)` toggle.
3. **Large-Typography Reading Column (`.reader-article-col`, `max-width: 840px`):**
   - `2.25rem` step `<h1>`, `1.14rem` (`18px`) body & bullet copy, hoverable `.glossary-term` definitions, copyable `<pre><code>` blocks, Onshape tool keybind chips, `4px`-border callouts, zoomable screenshots, collapsible video walkthroughs, and step-matched interactive widgets.
4. **Big Centered Floating Bottom Bar (`.floating-step-bar`):**
   - `width: min(680px, calc(100vw - var(--reader-sidebar-w, 0px) - 48px))`, horizontally centered directly beneath the reading column via `left: calc(50% + (var(--reader-sidebar-w, 0px) / 2)); transform: translateX(-50%)`.
   - Features `1.06rem` bold `‹ Previous` / `Next ›` buttons (`padding: 10px 16px`) and a centered `1 / N` counter (`Next ›` automatically marks the current step completed and transitions to `Next Section ›` or `Finish Project ›` on the final step).

### 5.5 Practice Quizzes, Interactive Widgets & Print Mode
- **Practice Quizzes (`renderQuizView`):** Shares the exact Reader shell (`Left Project Sections Bar` + `7px` top progress bar + `44px` circular `←` back button), `#232a2d` charcoal intro/completion banner with `3px` `#c59b27` top border, `1.28rem` question prompts, `1.04rem` `A`–`D` option buttons, `Show Hint` toggle, and instant explanations.
- **Interactive Engineering Widgets (`.widget-panel`):**
  - **971 Gear Ratio & Belt C2C (`+0.003"`) Calculator** (also available under `Reference`), **3D Print `"Print or Machine?"` Flashcards**, and **Lab Tool Scavenger Hunt (Lists V1 & V2)**.
- **Printable Shop Sheet (`@media print`):** Hides `.top-header`, `.course-sidebar`, `.reader-top-header`, `.floating-step-bar`, and `.no-print` controls for clean 1-page black-on-white shop printouts.

### 5.6 Reference Handbook & Trainer Slideshow Directory (`#reference` / `#reference/slideshows`)
- **Full-Width Centered Reference Shell (`.reference-page-wrap` > `.reference-wide-container`, `max-width: 1040px`):** Hides `#course-sidebar` (`--reader-sidebar-w: 0px`) so engineering tables, calculators, and deck grids aren't squeezed next to an unrelated lesson sidebar.
- **Quick-Jump Section Pills (`.ref-jump-bar`):** Top pill bar (`Fasteners & Hole Chart`, `Ratio & Belt Calculator`, `Onshape Keybinds`, `Trainer Slideshows & Decks`) smooth-scrolling directly to `#ref-<section>`.
- **Trainer Slideshows & Reference Decks (`#ref-slideshows`):** Categorized 2–3 column card grid (`.trainer-slides-grid` > `.trainer-slide-card`) grouping all 15 official Google Slides decks (*Onboarding & Lab Safety*, *Mechanical, CAD & Hardware*, *Electrical Weeks 1–5*, and *Trainer & Program Planning*) plus supporting reference docs (*971 Design Constitution*, *101 Training Playbook*, *Lab Safety Guidelines*, *Historical Slideshows Index*), indexed in `Cmd/Ctrl + K` search.

### 5.7 Spartan Assistant — Context-Aware AI Mentor Drawer (`#spartan-ai-fab` & `#spartan-ai-drawer`)
- **Single Bottom-Right Launcher (`#spartan-ai-fab`):**
  - Clean `#232a2d` Charcoal Slate pill (`height: 48px`, `border: 1.5px solid rgba(197, 155, 39, 0.65)`, `24px` Spartan Helmet mark + `Ask AI`) anchored at `right: 24px; bottom: 24px; z-index: 175` (also toggleable via `Cmd/Ctrl + J`).
  - **Zero Top-Bar Duplication:** Intentionally omitted from `.top-header` so global navigation stays focused on `Home · Course · Reference` and `Search ⌘K`.
  - **Automatic Step-Bar Clearance:** On `html[data-view="lesson"]` at `<= 1380px` (`bottom: 96px`) and on mobile `<= 600px` (`bottom: 76px`), shifts above `.floating-step-bar` so the two controls never collide. Hidden in `@media print`.
- **Minimal Drawer Header & Body (`#spartan-ai-drawer`, `415×635px` max):**
  - **Uncluttered Header (`.spartan-ai-header`):** `#232a2d` background with `3px` `#c59b27` top accent border, `30px` Spartan Helmet crest, **`Spartan Assistant`** title, live context subtitle (`Viewing: Stage 2 • Name Tag Phase 1 • Step 5/7`), and a single `✕` (`Esc`) close button—no status badges or extra reset buttons cluttering the title bar.
  - **Dynamic Topic Pills (`.ai-prompt-pill`):** 4 rounded 1-tap question pills that automatically update whenever the student navigates to a different Stage, Lesson, or Reference view.
  - **Mentor-Style Guidance & Jump Links:** Powered by `gemini-3.5-flash-lite` (with automatic failover to `gemini-flash-lite-latest` / `gemini-3.8-flash`), coaching students through concepts first rather than dumping copy-paste answers straight away, with clickable `.ai-step-jump-link` pills (`#lesson/...`) and zero emojis.
  - **Auto-Expanding Multi-Line Prompt Input (`#spartan-ai-input`):** Vertical `<textarea rows="1" maxlength="400">` (`min-height: 38px; max-height: 124px; resize: none`) that expands smoothly as long prompts wrap onto multiple lines (`Enter` sends, `Shift + Enter` inserts a newline, resets to `38px` on submit).
- **50+-Student Lab Rate Limiting, Live Quota Awareness & Token Architecture:**
  - **Per-Student Device Quota (`spartan971_ai_cid` in `localStorage` + 365-day cookie):** `12 questions / hour` and `30 questions / day` per student, `5-second` send cooldown, `400-character` max question length, and `8-message` (4-turn) rolling history.
  - **Live Quota Awareness:** Both the Gemini backend (`STUDENT AI QUOTA STATUS` prompt injection) and the built-in Local Curriculum Guide know the student's exact remaining hourly (`X of 12`) and daily (`Y of 30`) allowance whenever asked.
  - **NAT-Safe Lab Wi-Fi Guard + Global Cap:** `180 requests / 15 min` per IP (allowing 50+ students on a single school Wi-Fi IP simultaneously while blocking bots) + `800 requests / day` global circuit breaker.
  - **88% Context Token Trimming (`~2,200 tokens/req` vs. `~20,000`):** Dynamically slices only the curriculum map, full active lesson, top 6 matched steps, fastener chart, keybinds, and matched glossary terms—multiplying Free-Tier TPM concurrency by ~8×.
  - **Quiet Low-Quota Bar & Zero-Dead-End Fallback:** `.spartan-ai-quota-note` stays completely `display: none` until `<= 4` hourly/daily questions remain; if a limit is hit, the drawer seamlessly answers via the built-in Local Curriculum Guide with a reset timer.

---

## 6. Responsive Breakpoints Summary

| Viewport Width | Layout Behavior |
| :--- | :--- |
| **`> 1380px` (Wide Desktop)** | Project Hub (`390px` left timeline), Step Reader (`330px` sidebar + `840px` column + `680px` centered bottom bar), and bottom-right `Ask AI` pill (`bottom: 24px; right: 24px`) all sit on independent non-overlapping lanes. |
| **`1181px – 1380px` (Standard Laptop)** | On `#lesson`, `#spartan-ai-fab` shifts to `bottom: 96px` so it never touches the centered `680px` `.floating-step-bar`. |
| **`961px – 1180px` (Compact Laptop)** | Right `On This Page` rail hides in *All Steps* mode; Project Hub and Step Reader retain full 2-pane desktop proportions. |
| **`901px – 960px` (Small Laptop / Tablet Landscape)** | Project Hub stacks to 1 column (`1fr`); floating bottom bar centers across full viewport (`left: 50%`). |
| **`721px – 900px` (Tablet / Half-Screen Onshape Split-View)** | Left sidebar converts to a top `44px` `[☰] Project Sections` tap bar with zero blank space when closed; Home `TECHNICAL TRAINING` split rows stack cleanly to 1 column. |
| **`<= 720px` / `<= 600px` (Mobile Phone)** | Header compacts (Spartan Helmet mark + `Home · Course · Reference` + compact Search); headings scale cleanly (`2.15rem` hero, `1.65rem` step/hub); `#spartan-ai-drawer` spans full mobile width (`left: 10px; right: 10px`). |

---

## 7. Key UI Learnings & Anti-Patterns to Avoid

1. **Eliminate Competing Navigation Paths:** Adding top subteam tabs + hero buttons + a track button grid + a stage card grid makes a training app feel busy even when colors are muted. Give each screen **one clear primary action** (`Continue` on Home, Project selection on the Hub left bar, Step progression on the Reader bottom bar).
2. **Match Centering Math to Sidebar Width:** A `position: fixed` bottom bar at `left: 50%` looks off-center whenever a `330px` left sidebar is open. Always center fixed reader chrome over the content column using `left: calc(50% + (var(--reader-sidebar-w, 0px) / 2))`.
3. **Avoid Nested Cards Inside Reader Views:** Wrapping a step inside a bordered card sitting inside a padded grey canvas with separate breadcrumb bars and todo banners creates visual noise. Making the reader canvas itself a clean surface (`--bg-surface`) with a top progress strip, `2.25rem` title, `1.14rem` text, and floating bottom bar feels dramatically cleaner.
4. **Auto-Complete on `Next ›` Instead of Extra Banners:** Automatically marking a step completed when clicking `Next ›` (with a quiet `Completed` pill in the top bar for manual toggling) removes an entire row of UI clutter from every single step.
5. **Audit Image Aspect Ratio & `naturalWidth` Before Using `object-fit: cover`:** Always check `sips -g pixelWidth -g pixelHeight` (or `img.naturalWidth`) before putting an image in a wide card; never crop a narrow vertical screenshot into a horizontal showcase box.
6. **Never Constrain `.step-figure-img-wrap` to a Smaller `max-height` Than Its Child `<img>`:** Setting `max-height: 340px; display: flex; align-items: center` on an image wrapper while overriding `.reader-article-col img { max-height: 420px }` causes every tall/square photo to overflow vertically out of the wrapper and cover `<figcaption>`. Always use `display: flex; flex-direction: column; overflow: hidden` on `<figure>`, let `.step-figure-img-wrap` size naturally (`overflow: hidden`) around `img { max-height: 360px; object-fit: contain }`, and keep `figcaption` on a solid `z-index: 2` surface.
7. **Test `<= 900px` Split-Screen Width Explicitly:** CAD students keep the training site on half of a laptop screen next to Onshape (`~700px–880px` wide). Hidden sidebar content must use `display: none` (not just `opacity: 0`) so it never reserves invisible vertical height.
8. **Keep AI Assistant Chrome Minimal & Separate From Global Nav:** Don't put an `Ask AI` button in both the top header and the bottom-right corner, and avoid technical status pills (`Live AI`) or extra `Reset` buttons in a `415px` drawer header—just show the Spartan crest, title, current page context, and `✕` close button, surfacing quota notes only when `<= 4` questions remain.
9. **Design AI Quotas for Shared School NAT Wi-Fi & Token-Per-Minute Limits:** In a 50+-student robotics lab, every laptop shares one public IP. Enforce personal quotas (`12/hr`, `30/day`) per browser `clientId` rather than low per-IP caps, trim context per request to `~2,200 tokens`, and fall back to local curriculum search instead of hard error screens.

---

## 8. Reusable Prompt Snippet for Future Spartan Robotics Projects

Copy and paste the block below into any future AI coding session or design brief when building another Spartan Robotics web tool with this exact UI profile:

```text
Design and build this web interface using the Spartan Robotics Team 971 minimalist design system:
- Information Architecture (Zero Redundancy): Use a single 60px dark top header containing only the Spartan Helmet mark + title, 3 primary links ("Home", "Course", "Reference"), theme toggle, and Cmd/Ctrl+K search—never add a second multi-tab subnav bar, duplicate card grids on Home, or duplicate AI buttons in the header. On Home, feature a prominent "Continue: ... ->" hero pill CTA above a single 2-row "TECHNICAL TRAINING" showcase pairing 4 large subteam buttons with verified high-resolution (>=1400px landscape) authentic Team 971 photos.
- Course Hub & Immersive Step Reader: Structure the course hub (#course/<stageId>) with a full-height flush 390px left panel (sticky "Overall Progress" 14px bar + connected vertical timeline with 28px circular SVG checkmark nodes) and a spacious right project card (2.35rem heading + large full-width hoverable stage buttons). Clicking a stage opens a full-surface reader (#lesson/<id>/step-<n>) with an open/collapsible 330px left Project Sections & Steps sidebar, a 7px animated top progress bar, a 44px circular "<-" back button, large typography (2.25rem headings, 1.14rem / 1.76 line-height concise bullet copy), zero-overlap flex <figure> image cards, and a 680px floating bottom bar ("‹ Previous   1 / N   Next ›") centered beneath the reading column via calc(50% + var(--reader-sidebar-w)/2).
- Spartan Assistant (Minimalist AI Mentor): Provide a single bottom-right Charcoal Slate "Ask AI" pill (shifting above the reader step bar below 1380px) opening a 415px drawer with only the Spartan crest, "Spartan Assistant", active page context, and "✕" close button—dynamic page-matched prompt pills, mentor-style guidance, NAT-safe per-student quotas (12/hr, 30/day, ~2.2k trimmed tokens/req), and automatic local reference fallback.
- Color Palette (Understated, Never Bright): Warm off-white page canvas (#f3f3ef light / #15181a dark), crisp surfaces (#ffffff / #1e2326), 971 Charcoal Slate headers & buttons (#202729 / #232a2d), Muted Spartan Old Gold accents (#c59b27 borders/bars, #8f6d13 light-mode text accent, rgba(197, 155, 39, 0.14) active row fill), and Muted Green (#2f6f44) for completed checkmarks/progress bars.
- Strict Zero-Emoji Rule: Use 0 emojis anywhere in the UI, curriculum, or AI responses. Rely on clean typography, subtle 1px borders (#d5d4cd), circular SVG checkmarks, and 3.5px–4px left accent bars.
- State & History: Push real browser history entries (history.pushState + popstate) so browser Back/Forward arrows work natively, and persist progress in both localStorage and a 365-day SameSite=Lax cookie.
```
