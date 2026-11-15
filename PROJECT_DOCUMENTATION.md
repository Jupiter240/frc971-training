# Spartan Robotics Team 971 — Training Application Documentation

- **Live Public URL:** [https://jupiter240.github.io/frc971-training/](https://jupiter240.github.io/frc971-training/)
- **GitHub Repository:** [https://github.com/Jupiter240/frc971-training](https://github.com/Jupiter240/frc971-training)
- **Local Workspace:** `/Users/ayan/Documents/Training App`

---

## 1. How to Set Up a Custom Domain for `https://jupiter240.github.io/frc971-training/`

You have two ways to attach a custom domain to this GitHub Pages site:

### Option A: Use a Subdomain on Team 971's Existing Domain (Free — e.g. `training.frc971.org`)
If a mentor or webmaster with access to `frc971.org`'s DNS provider (e.g., Cloudflare, Google Domains/Squarespace, Route53) adds one DNS record, you do not need to buy a new domain:
1. **Add a `CNAME` DNS record** in `frc971.org`'s DNS settings:
   - **Type:** `CNAME`
   - **Name / Host:** `training`
   - **Target / Value:** `jupiter240.github.io`
   - **Proxy Status (if Cloudflare):** DNS Only (gray cloud) until GitHub issues the SSL certificate.
2. **Add a `CNAME` file** to the root of this repository containing `training.frc971.org` and push to `main`.
3. **Configure GitHub Pages**:
   - Go to `https://github.com/Jupiter240/frc971-training/settings/pages`
   - Under **Custom domain**, enter `training.frc971.org` and click **Save**.
   - Once DNS check completes (2–15 minutes), check **Enforce HTTPS**.

### Option B: Buy a Dedicated Custom Domain (e.g. `frc971training.org` or `971training.com`, ~$10/yr)
1. **Register the domain** at a registrar such as Cloudflare Registrar, Porkbun, or Namecheap.
2. **Add DNS records** at your registrar's DNS dashboard:
   - **For the root/apex domain (`frc971training.org`):** Add four `A` records pointing `@` to GitHub Pages' IP addresses:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **For `www` (`www.frc971training.org`):** Add a `CNAME` record with Host `www` pointing to `jupiter240.github.io`.
3. **Add a `CNAME` file** in the root of this folder containing your custom domain (e.g. `frc971training.org`), commit, and `git push`.
4. **Enable Custom Domain & HTTPS on GitHub**:
   - Visit `https://github.com/Jupiter240/frc971-training/settings/pages`, enter your domain under **Custom domain**, click **Save**, and enable **Enforce HTTPS**.

---

## 2. Chronological Record of All User Prompts

Below is the complete verbatim sequence of prompts provided during the design and build of the application:

### Prompt 1 — Initial Vision, Source Material & Visual References
> `/grill-me /browser I am a member of Spartan Robotics Team 971. Currently, we have a lot of training resources for all our members. In the folder that I uploaded, it has a bunch of our slideshows and Google documents that we use to train members in a variety of different things, from software, 3D printing trainings, CAD trainings, etc. However, I want to build an app that has all of these features in it just so that it's easier for members to access and use. I uploaded a couple of screenshots from Khan Academy because that's kind of the type of visual profile that I want to emulate. So, take all the resources from that training document and create an application that has all those training resources in it that can easily be navigated to and from, and if someone wants to follow along or follow something, there should be a way for that to happen. Another example, if you go to FRC Design, go on the browser and find that online. That's an example of a team that compiled a bunch of FRC robotics information into an app for someone to navigate, so also try to emulate aspects of that in terms of how curriculum is given, how curriculum is developed for people to access. Ask me as many questions as you need to do this.`
- **Attached Reference Screenshots:** Two Khan Academy screenshots showing a collapsible left course outline rail, clean unit list, and a `"Ready to practice?"` self-test quiz card.

### Prompt 2 — Member Level & Recommended Curriculum Sequence
> `Member level isn't really important. All the curriculum is basically for new members. Each person should be able to see all of the curriculum, with the rough order that they should be completed (for example, the name tag project before the gearbox project). However the user should make the choice. Don't include stuff from your third question. Keep asking me questions, about everything.`

### Prompt 3 — Clean Formatting, Citrus Circuits & FRCDesign.org Inspiration, Zero Emojis
> `Look at this example from Citrus circuits. Look at how clean, and few words it has, compared to what you made. Also, the icons/emojis are all terrible, remove them all.`
>
> `I like the content, but the formatting needs to be cleaner, with less clutter, and less wordy. Look at FRC design page. Try and incorporate these elements to make the site easier to use`
- **Attached Reference Screenshots:**
  1. **Citrus Circuits 1678 Technical Training (`TECHNICAL TRAINING`)**: Clean uppercase section heading with a thin bottom rule and staggered 2×2 track button grids paired alongside lab/software photos.
  2. **FRCDesign.org Home & Lesson Layout**: Two-bar dark header, generous whitespace, concise bullet-point steps, and a dedicated non-overlapping left course sidebar column.
  3. **Annotated v1 UI Screenshot**: Highlighting where the floating v1 sidebar overlapped lesson text (`Step 4: Shell Out the Enclosure`) and where excessive badges/emojis created visual clutter.

### Prompt 4 — Spartan Robotics 971 Color Theme
> `Just make the color theme 971 themed, with the old color scheme. It shouldnt be tooo bright or obtrusive`

### Prompt 5 — Public Hosting & Direct Git Push Workflow
> `This is great. Next, I want this to be public hosted and be able to be found online. I'm thinking a Git repository, because I want to be able to push changes directly from here.`
>
> `What are your thoughts? /plan`

### Prompt 6 — Custom Domain, Comprehensive Documentation & End-to-End Verification
> `How do I get a custom domain? The URL is : https://jupiter240.github.io/frc971-training/`
>
> `Once that is done, I want you to make comprehensive documentation that combines all the prompts I gave and questions I answered, along with all the design and UI criteria that I fed you, and store this documentation in the training app folder.`
>
> `Once you have done that, run an end to end verification and testing of everything. Do a complete run through the app to ensure an UI glitches or errors or fixed, bugs are resolved, and propose changes to improve the site's usability and function.`

---

## 3. Complete Record of Interactive Design & Curriculum Q&A

Every design and architecture question asked during discovery (`ask_question`) and the exact user response:

### Q1 — Platform & Hosting Target
- **Question:** *What kind of app should this be, and how will members open it?*
- **User Answer:** `(Recommended) A website that works on laptops and phones, hosted for free (GitHub Pages or Vercel), so members just open a link like 971training.org`

### Q2 — Progress Tracking & Accounts
- **Question:** *Khan Academy's key feature is tracking progress ('Not started' / done, streaks, levels). How much tracking do you want? Right now you track this in sheets like 'Software Training Tracker' (Finished / In Progress / Needs Review).*
- **User Answer:** `The software training tracker is an example of it being too interactive. Look more toward how FRC design works. The progress/where the user is on the site should be saved, so they can easily navigate between steps, however, we are not tracking their progress. The site should just have a bunch of different training projects that are organized, that they user can access and work on. Does that makes sense? please ask me clarifications`

### Q2b — Local Browser State (`localStorage`)
- **Question:** *Since there's no login and nothing is reported to mentors, which of these should the site remember on a member's own device?*
- **User Answer:** `(Recommended) Both: a 'Continue where you left off' card on the home page, plus optional checkmarks that a member can tick on steps or lessons. Everything is saved only in their own browser, mentors never see it, and there's no login.`

### Q3 — Curriculum Organization & Hover Navigation
- **Question:** *How should the curriculum and projects be organized so new members see the recommended order (e.g., Name Tag before Gearbox) while still being free to jump into anything across CAD, 3D Printing, Electrical, and Software?*
- **User Answer:** `#1 [(Recommended) Both: a main 'Learning Pathway' view showing the recommended step-by-step order (Onboarding -> Name Tag -> 3DP & Electrical -> Gearbox -> Mini-Challenge -> Prediction/3rd Robot), PLUS top navigation tabs to browse directly by discipline (CAD, Manufacturing/3DP, Electrical, Software, Reference Handbook)]. In addition, I want to make sure the formatting is clear, so the bars should be popup when the cursor hovers over a certain part, instead of just having bars and menus popping into the main area.`

### Q4 — Top Bar & Left Sidebar Hover/Collapse Behavior
- **Question:** *To make sure I get your hover navigation behavior right and keep the main content area clean and uncluttered, how should the top bar and left lesson sidebar behave on hover?*
- **User Answer:** `(Recommended) Both: (1) Top nav tabs reveal clean hover dropdown previews of their projects/units, and (2) Inside a lesson, the left curriculum sidebar tucks away into a slim edge tab so the lesson takes full focus, sliding out smoothly when you hover the left edge (with a pin button if you want to keep it open like Khan Academy)`
- *(Refined in Prompt 3 so the left sidebar lives in its own dedicated flex column and never overlaps or clips lesson text when open or collapsed).*

### Q5 — Visual Theme & Branding
- **Question:** *For the visual style, how should we blend Khan Academy's clean visual profile with Spartan Robotics Team 971's branding?*
- **User Answer:** `(Recommended) Khan Academy's crisp light-mode layout as the default (white/light-gray workspace, dark top header bar, clean cards) styled with Spartan Robotics 971 branding (dark navy/charcoal header + Spartan gold & blue accents), plus a light/dark theme toggle like FRC Design`
- *(Refined in Prompt 4 to use Team 971's classic Charcoal Slate `#202729` & Muted Spartan Gold `#c59b27` palette without bright or obtrusive colors).*

### Q6 — Lesson Presentation Format
- **Question:** *When a member opens a training project (like the 44-step Name Tag CAD & 3D Printing course) to follow along while working in Onshape or the lab, how should the lesson content be presented?*
- **User Answer:** `(Recommended) Native interactive web lessons (FRC Design + Khan Academy style) built from your slides & docs—with extracted images/GIFs (click-to-zoom), embedded step videos, Onshape tool/keybind callout badges, Tip/Warning boxes, and a toggle between 'Step-by-Step Focus Mode' (one step at a time, great for side-by-side with Onshape) and 'Full Page Scroll Mode'`

### Q7 — Practice / Self-Test Quizzes
- **Question:** *Your Khan Academy screenshots highlight the 'Ready to practice?' quiz screen, and your docs mention trivia/quizzes on 971 fasteners (#10-32, .201 clearance holes), CAD naming, 3D printing, Electrical, and Safety. How should practice questions work in the app?*
- **User Answer:** `(Recommended) Yes: include optional Khan Academy-style 'Practice / Quick Check' quizzes (marked with the pencil icon in the unit list) for key topics—like 971 Fasteners & Hole Sizes (.201 vs .159, #10-32), CAD Best Practices, 3D Print Yes/No & Troubleshooting, Electrical Components/Crimping, and Lab Safety—with instant feedback and hints, purely for self-testing`

### Q8 — Outlined Lessons & Manufacturing Video Support
- **Question:** *In your zip, some topics have full slide decks (Name Tag CAD, 3D Printing, Intro/Safety, YPP, Prediction Bot, plus the linked Crimping deck), while others (Software Weeks 1–6, Gearbox Project, Electrical Components/CAN/Multimeter, Manufacturing machines) are detailed outlines inside '2026_ 971 training_.docx' with links to private Google Slides. How should we handle those outlined lessons?*
- **User Answer:** `Option 1 [(Recommended) Flesh out those outlined lessons into full, rich tutorials using all details in '2026_ 971 training_.docx' + FRC Design / WPILib / 971 standards (plus pull in the public Crimping slide deck linked in your doc), AND keep direct links to the original Google Slides/Docs so mentors can swap or update them anytime]. We also plan to have manufacturing videos, so there should be an option on our end to incorporate videos into the site.`

### Q9 — Workflow for Adding Videos & Editing Content
- **Question:** *Since you plan to add manufacturing videos (for Lathe, Router, Mill, Level 1 & 2 Tools, Laser Cutter, 3DP, etc.) and update lessons over time, how would you like your team to add videos and edit content?*
- **User Answer:** `(Recommended) Both: (1) Clean, well-structured curriculum data files where anyone can drop a YouTube/Google Drive link or local .mp4 path, PLUS (2) an in-app 'Mentor Studio / Add Video' modal on every lesson page where you can paste a video URL, edit steps, preview it live, and export/save the updated curriculum file with one click`

### Q10 — Exclusion of Mentor Docs, Proposals & Student PII
- **Question:** *Your zip also includes a few mentor/project documents ('How to Mentor Training', 'AI Log Analyzer Project Plan', 'Printer Proposal 2027 V2') plus spreadsheets with student emails/responses. How should we handle those?*
- **User Answer:** `Dont include them`

### Q11 — Full 7-Stage Curriculum Sequence
- **Question:** *Looking at all your training materials, here is the full curriculum lineup: (1) Onboarding, Safety, YPP & Tool Scavenger Hunt -> (2) CAD Basics & 44-Step Name Tag Project -> (3) 3D Printing & Shop Machines (Level 1/2, Lathe, Router, Mill, Laser) -> (4) Electrical (Intro, Crimping, Components/CAN, Soldering, Multimeter) -> (5) Gearbox Project & Mini-Challenge -> (6) Full Robot Design (Archetypes, Crayola CAD, Prediction/3rd Robot) -> (7) Software (Weeks 1-7: Git, Sim/AdvantageScope, PID/CTRE, Superstructure, Drivetrain, Autos, Deploying) + a Reference Handbook. Does this sequence match what you want?*
- **User Answer:** `(Recommended) Yes, include all 7 stages in that recommended order plus the Reference Handbook tab (971 Fasteners/Hole Chart, Onshape Tool/Keybind Cheat Sheet, Design Standards)`

### Q12 — Interactive Engineering Tools & Search
- **Question:** *Final design question before we build: Which of these FRC Design / 971 helper features should we include alongside the lessons and practice quizzes?*
- **User Answer:** `(Recommended) Include all four: (1) Instant Search bar (Cmd/Ctrl+K) across all steps/tools/docs, (2) FRC Design-style hover glossary tooltips for robotics/CAD terms, (3) an interactive Gear Ratio & Belt C2C (+0.003") calculator + 971 Hole/Fastener quick-lookup in the Gearbox & Reference pages, and (4) an interactive mobile-friendly Tool Scavenger Hunt checklist`

### Q13 — Git Repository & Public Hosting Preferences
- **Question 1:** *Which public hosting service would you like to use with your Git repository?*
  - **Answer:** `(Recommended) GitHub Pages — Free, hosted directly from the GitHub repo via a GitHub Actions workflow (same as FRCDesign.org)`
- **Question 2:** *Where should the GitHub repository live?*
  - **Answer:** `(Recommended) Under my personal GitHub account (Jupiter240), e.g. Jupiter240/frc971-training`
- **Question 3:** *How should we handle the extracted image assets before the first Git commit?*
  - **Answer:** `(Recommended) Yes — remove unreferenced slide images and resize oversized 4K PNGs so the repo is fast and lightweight (~20 MB)`

---

## 4. Consolidated Design, UI, Content & Privacy Criteria

| Category | Requirement / Specification |
| :--- | :--- |
| **Visual Inspiration** | Combine **Citrus Circuits 1678 Technical Training** (`TECHNICAL TRAINING` 2×2 track grids paired with lab photos), **FRCDesign.org** (two-bar header, clean 2-column stage cards, dedicated left course tree, concise bullet steps), and **Khan Academy** (self-test practice quizzes). |
| **Color Palette** | Understated **Spartan Robotics Team 971** theme: Charcoal Slate (`#202729` / `#171c1e`) + Muted Spartan Old Gold (`#c59b27` / `#8f6d13`) over warm neutral surfaces (`#f3f3ef` light / `#15181a` dark). Never too bright, neon, or obtrusive. |
| **Zero Emojis** | Strictly zero emojis (`0` Unicode pictographs) anywhere in the HTML, CSS, JS, navigation, callouts, or curriculum text. |
| **Low Clutter & Concise Copy** | Short, scannable bullet points (1–4 bullets per step) with exact dimensions and keybinds in inline code tags. No noisy top status strips or excessive badge clutter. |
| **Non-Overlapping Sidebar** | Left course sidebar (`#course-sidebar`) lives in its own dedicated `280px` flex column on lesson/quiz/reference pages so it never overlaps or clips lesson cards. Collapsible to a `42px` rail (`‹`) that expands on hover/click. |
| **Hover Navigation** | Top sub-navigation tabs (`Learning Course`, `CAD & Design`, `Manufacturing & 3DP`, `Electrical`, `Software`, `Reference Handbook`) reveal clean hover flyout menus for jumping directly to any lesson. |
| **Dual Lesson Modes** | Toggle between **All Steps** (FRCDesign.org scrollable page, default) and **Step-by-Step** (single-step focus view with `←` / `→` keyboard navigation for side-by-side Onshape work). |
| **Media & Video Presentation** | Step screenshots and animated GIFs appear immediately below step bullets and Onshape tool chips (click-to-zoom lightbox). Step videos appear in a collapsible `Video Walkthrough` bar below the screenshots so dark video iframes never block the page. |
| **Local-Only Progress** | No login and no mentor progress tracking. `localStorage` (`frc971_training_state_v2`) saves only the user's last-viewed lesson (`Resume` pill on Home), completed step checkmarks, quiz scores, and Scavenger Hunt checkboxes on their own device. |
| **Privacy & Exclusions** | Strictly exclude `Printer Proposal 2027 V2.docx`, `AI Log Analyzer Project Plan.docx`, `Training mentor presentation frc 971.pptx`, and all student rosters/emails/PII. Block `*.zip` and `.unreferenced_assets_backup/` in `.gitignore`. |

---

## 5. Application File Structure

- [index.html](index.html): Main application shell, SEO/OpenGraph metadata, two-bar 971 header, dedicated sidebar + main canvas layout, search modal (`⌘K`), video attachment studio modal, and image lightbox.
- [css/styles.css](css/styles.css): Complete light/dark design system using the 971 Charcoal Slate (`#202729`) & Muted Spartan Gold (`#c59b27`) palette, responsive breakpoints, Citrus Circuits `TECHNICAL TRAINING` grid, and FRCDesign.org lesson typography.
- [js/curriculum-part1.js](js/curriculum-part1.js):
  - `window.TOOL_ICONS`: 26 extracted Onshape tool icons (`assets/media/nametag/`) mapped to their exact tool names and keyboard shortcuts.
  - `window.CURRICULUM_STAGES_PART1`: Stages 1–3 (Onboarding/Safety/YPP/Scavenger Hunt, Onshape Setup + 44-step Name Tag CAD project across Phases 1–5, Bambu P1S 3D Printing + Shop Machines).
- [js/curriculum-part2.js](js/curriculum-part2.js):
  - `window.CURRICULUM_STAGES_PART2`: Stages 4–7 (Electrical Weeks 1–5 + Crimping guide, Gearbox Project + `+0.003"` Belt C2C rule + Mini-Challenge, Robot Archetypes + Crayola CAD + 971 Design Constitution, Software Weeks 1–7).
- [js/quizzes-glossary.js](js/quizzes-glossary.js):
  - `window.PRACTICE_QUIZZES`: 7 interactive practice quizzes with instant explanations and hints.
  - `window.GLOSSARY_TERMS`: Hover glossary definitions for FRC/CAD/971 engineering terms.
  - `window.FASTENER_TABLE`: `#10-32` (`.201"` clearance / `.159"` tap), `#8-32`, `1/4"-20`, `1/2" Hex` bearing bore, and Kraken X60 lookup chart.
  - `window.SCAVENGER_HUNT_ITEMS`: Lab Tool Scavenger Hunt V1 & V2 checklists.
- [js/app.js](js/app.js): SPA router, state manager, rich-text/LaTeX-style formatter, interactive Gear Ratio & Belt C2C (`+0.003"`) calculator, Scavenger Hunt widget, Practice Quiz engine, `⌘K` instant search, and Video Studio.
- [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml): GitHub Actions workflow that deploys `main` to GitHub Pages on every push.
