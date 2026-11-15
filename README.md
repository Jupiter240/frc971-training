# Spartan Robotics Team 971 & 9584 — Technical Training

**Live Site:** [https://jupiter240.github.io/frc971-training/](https://jupiter240.github.io/frc971-training/)

Interactive technical training curriculum and engineering reference for **FRC Team 971 (Spartan Robotics)** and **FTC Team 9584**, covering:

1. **Stage 1 — Onboarding & Safety**: Team structure, MVHS lab safety rules, FIRST Youth Protection Program (YPP), and interactive Lab Tool Scavenger Hunt (Lists V1 & V2).
2. **Stage 2 — CAD Fundamentals & Name Tag Project**: Onshape setup, 44-step Name Tag project (3D-printed enclosure, sheet metal backing plate, spacers, Replicate assembly, and engineering drawings).
3. **Stage 3 — 3D Printing & Manufacturing**: Bambu Lab P1S slicing/printing workflow, Level 1 & Level 2 shop tools, Lathe, CNC Router, Mill, and Laser Cutter modules.
4. **Stage 4 — Electrical Training**: Power & CAN bus paths, wire crimping (Ferrule, Molex SL, Ring, Anderson Powerpole), soldering, and multimeter troubleshooting.
5. **Stage 5 — Gearbox Project & Mini-Challenge**: Torque/speed ratios, 20 DP gear C2C, HTD 5mm belt C2C (`+0.003"` 971 rule), and Kraken X60 plate gearbox CAD.
6. **Stage 6 — Full Robot Design**: FRC subsystem archetypes, Crayola CAD layout, and the 971 Design Constitution.
7. **Stage 7 — Software Training Track**: Git & VS Code setup, Java & WPILib command-based architecture, AdvantageScope simulation, PID control, and autonomous routines.
8. **Reference Handbook & Calculators**: `#10-32` (`.201"` clearance / `.159"` tap) fastener lookup table, interactive 1- & 2-stage Gear Ratio + Belt C2C (`+0.003"`) calculator, and Onshape keyboard shortcuts.

---

## Pushing Changes Directly from the Local Workspace

Any changes committed and pushed to `main` automatically deploy to GitHub Pages via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml):

```bash
git add -A
git commit -m "Update training curriculum"
git push
```

## Running Locally

```bash
python3 -m http.server 8971
# Open http://localhost:8971
```
