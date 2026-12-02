// Spartan Robotics Team 971 — Training Curriculum Data (Part 2: Stages 4–7)
// Concise, scannable FRCDesign.org style. Zero emojis.

window.CURRICULUM_STAGES_PART2 = [
  {
    id: "stage-4",
    number: 4,
    code: "Stage 4",
    title: "Electrical Training",
    discipline: "electrical",
    disciplineLabel: "Electrical",
    estimatedTime: "4 hrs",
    summary: "Robot power & CAN flow, wire crimping (Ferrule, Molex SL, Ring, Anderson), components, soldering, and multimeter debugging.",
    lessons: [
      {
        id: "elec-week1-intro",
        type: "lesson",
        title: "Week 1: Electrical Basics & Power Flow",
        subtitle: "Voltage, current, resistance, wire gauges (AWG), and power vs. CAN signal paths.",
        duration: "30 min",
        discipline: "electrical",
        steps: [
          {
            id: "elec-fundamentals",
            title: "1. Core Terms & Wire Gauges",
            body: "- **Voltage ($V$)**: Electrical potential ($12.6\\text{ V}-13.0\\text{ V}$ on a charged FRC battery).\n- **Current ($I$)**: Charge flow in Amps.\n- **Resistance ($R$)**: Opposition in Ohms ($V = I \\times R$).\n- **Wire Gauge (AWG)**: Smaller number = thicker wire:\n  - `4–6 AWG`: Battery & 120A main breaker\n  - `10–12 AWG`: Kraken X60 motor power\n  - `18–22 AWG`: Sensors & CAN bus (Yellow/Green)",
            images: [
              { src: "assets/media/intro/image8.png", caption: "CTRE Power Distribution Panel (PDP)" },
              { src: "assets/media/intro/image17.png", caption: "NI roboRIO robot controller" },
              { src: "assets/media/intro/image25.png", caption: "Lab wire drawer organized by AWG gauge" }
            ]
          },
          {
            id: "elec-power-vs-signal",
            title: "2. Power Path vs. CAN Network",
            body: "- **Power Path (Red `+12V`, Black `GND`)**: Battery -> 120A Main Breaker -> PDH/PDP -> Motors, VRM, Radio, and RoboRIO.\n- **CAN Bus (Yellow `CAN H`, Green `CAN L`)**: Daisy-chain from RoboRIO / CANivore to all Kraken X60 motors, CANcoders, and PDH, terminated at both ends with $120\\,\\Omega$ resistors ($60\\,\\Omega$ total parallel resistance).",
            images: [
              { src: "assets/media/intro/image47.png", caption: "Battery power distribution and daisy-chained CAN bus" }
            ]
          }
        ]
      },
      {
        id: "elec-week2-crimping",
        type: "lesson",
        title: "Week 2: Wire Crimping Guide",
        subtitle: "Step-by-step instructions for Ferrule, Molex SL, Ring Terminal, and Anderson Powerpole crimps.",
        duration: "45 min",
        discipline: "electrical",
        steps: [
          {
            id: "crimp-ferrule",
            title: "1. Ferrule Crimps (PDH & RoboRIO Lever Ports)",
            body: "1. Strip wire to the length of the metal barrel.\n2. Slide the ferrule over the wire so zero copper is exposed behind the collar.\n3. Insert into the **Ferrule Crimper** and squeeze until the ratchet releases.\n4. Trim any excess copper protruding from the tip with flush cutters and tug-test.",
            callouts: [
              {
                type: "note",
                title: "Good Practice",
                text: "Match the ferrule size to the wire AWG. Never reuse old ferrules."
              }
            ],
            images: [
              { src: "assets/media/crimping/image8.png", caption: "1. Strip to barrel length" },
              { src: "assets/media/crimping/image6.png", caption: "2. Insert into ferrule" },
              { src: "assets/media/crimping/image12.png", caption: "3. Load into Ferrule Crimper" },
              { src: "assets/media/crimping/image15.png", caption: "4. Squeeze until release" },
              { src: "assets/media/crimping/image11.png", caption: "5. Finished ferrule crimp" }
            ]
          },
          {
            id: "crimp-molex-sl",
            title: "2. Molex SL Crimps (CAN & Sensors)",
            body: "1. Strip insulation to the length of the **second (inner) bucket**:\n   - **First (outer) bucket**: grips insulation\n   - **Second (inner) bucket**: grips bare copper\n2. Load into the **SL Crimper** and squeeze handles completely.\n3. Insert into the Molex SL housing until it clicks, then tug-test.\n\n**SL Male vs. Female**: Male has a solid pin; Female has a hollow socket.",
            images: [
              { src: "assets/media/crimping/image13.png", caption: "1. Outer bucket = insulation, inner bucket = copper" },
              { src: "assets/media/crimping/image14.png", caption: "2. Squeeze in SL Crimper" },
              { src: "assets/media/crimping/image5.png", caption: "3. Finished Molex SL contact" }
            ]
          },
          {
            id: "crimp-ring-terminal",
            title: "3. Ring Terminal Crimps (Grounds & Breakers)",
            body: "1. Strip wire to barrel length and twist copper strands.\n2. Slide heat shrink onto the wire, then insert wire into the ring terminal barrel.\n3. Crimp in the matching AWG slot of the ratcheting crimper.\n4. Slide heat shrink over the barrel and shrink with the heat gun.",
            images: [
              { src: "assets/media/crimping/image17.png", caption: "1. Strip and twist strands" },
              { src: "assets/media/crimping/image3.png", caption: "2. Insert into barrel" },
              { src: "assets/media/crimping/image16.png", caption: "3. Crimp in matching AWG slot" },
              { src: "assets/media/crimping/image9.png", caption: "4. Apply heat shrink" }
            ]
          },
          {
            id: "crimp-anderson",
            title: "4. Anderson Powerpole Crimps (Motor Power)",
            body: "1. Strip wire to the depth of the contact barrel and bottom out the wire inside the contact.\n2. Place in the **Anderson Crimper** (15A / 30A / 45A bucket) and squeeze completely.\n3. Push the contact into the plastic housing until it **clicks** and locks over the internal leaf spring, then tug-test.",
            images: [
              { src: "assets/media/crimping/image4.png", caption: "1. Strip insulation to contact barrel depth" },
              { src: "assets/media/crimping/image7.png", caption: "2. Load contact and wire into 30A Anderson crimper slot" },
              { src: "assets/media/crimping/image10.png", caption: "3. Squeeze crimper completely until ratchet releases" },
              { src: "assets/media/crimping/image2.png", caption: "4. Finished Anderson Powerpole crimp ready for housing" }
            ]
          }
        ]
      },
      {
        id: "elec-week3-5-components-soldering-multimeter",
        type: "lesson",
        title: "Weeks 3–5: Components, Soldering & Multimeter",
        subtitle: "Robot electronics walkthrough, soldering technique, and multimeter fault diagnosis.",
        duration: "45 min",
        discipline: "electrical",
        steps: [
          {
            id: "elec-components-walkthrough",
            title: "Week 3: Core Robot Components",
            body: "- **120A Main Breaker**: Master power switch and emergency cutoff.\n- **PDH / PDP**: Distributes 12V battery power across individual fused channels.\n- **RoboRIO**: Main robot controller.\n- **CANivore**: High-speed USB-to-CAN FD bus interface for Kraken X60 motors and CANcoders.\n- **RSL (Robot Signal Light)**: Solid orange when disabled; blinking orange when enabled.",
            images: [
              { src: "assets/media/intro/image22.png", caption: "Robot subsystem wiring and bringup in the lab" }
            ]
          },
          {
            id: "elec-soldering",
            title: "Week 4: Soldering",
            body: "- Wear safety glasses and turn on the fume extractor.\n- Keep the iron tip tinned and clean with the brass sponge.\n- Heat **both the component pad and wire/lead** for 1–2 seconds, then feed solder into the joint (not onto the iron tip).",
            images: [
              { src: "assets/media/intro/image16.png", caption: "Through-hole PCB soldering with iron and solder" }
            ]
          },
          {
            id: "elec-multimeter",
            title: "Week 5: Multimeter Debugging",
            body: "- **Continuity Mode** *(Power OFF)*: Beeps at $0\\,\\Omega$. Check for broken wires and verify `+12V` and `GND` are not shorted before plugging in a battery.\n- **DC Voltage Mode** *(Power ON)*: Measure battery voltage ($>12.4\\text{ V}$) and PDH port outputs.\n- **Resistance Mode** *(Power OFF)*: Measure between CAN High (Yellow) and CAN Low (Green):\n  - `60 Ω`: Healthy (two $120\\,\\Omega$ resistors in parallel)\n  - `120 Ω`: One termination resistor missing/unplugged\n  - `OL`: Open circuit / broken wire"
          }
        ]
      },
      {
        id: "quiz-electrical",
        type: "quiz",
        quizId: "quiz-electrical",
        title: "Practice: Electrical & Crimping",
        subtitle: "5 questions",
        duration: "5 min",
        discipline: "electrical"
      }
    ]
  },
  {
    id: "stage-5",
    number: 5,
    code: "Stage 5",
    title: "Gearbox Project & Mini-Challenge",
    discipline: "cad",
    disciplineLabel: "CAD & Design",
    estimatedTime: "6 hrs",
    summary: "FRCDesign.org bridge exercises, Hex/ThunderHex shafts, bearings, gear ratios, +0.003\" Belt C2C rules, and the Mini-Challenge.",
    lessons: [
      {
        id: "cad-frcdesign-hex-bearings",
        type: "lesson",
        title: "FRC Design Bridge, Shafts & Bearings",
        subtitle: "Parametric CAD habits, 1/2\" Hex vs. ThunderHex shafts, and 1.125\" OD flanged bearings.",
        duration: "40 min",
        discipline: "cad",
        steps: [
          {
            id: "frcdesign-bridge",
            title: "1. Parametric Modeling & MKCad",
            body: "- Drive mechanisms from a single master **Layout Sketch** using geometric constraints (`Horizontal`, `Vertical`, `Equal`, `Tangent`, `Concentric`).\n- Insert COTS motors, gears, and bearings from **MKCad** or `Spartan Robotics > Parts Library`.\n- Reference: https://www.frcdesign.org/learning-course/ and https://www.frcdesign.org/best-practices/"
          },
          {
            id: "hex-shafts-and-bearings",
            title: "2. ThunderHex Shafts & Bearings",
            body: "- **ThunderHex (`1/2\" Hex`)**: Rounded outer corners (`.500\"` OD) fit directly inside round `.500\"` bearings or hex hubs; central hole taps for `#10-32` or `1/4-20` end retention.\n- **Model ThunderHex shafts directly inside the Part Studio**.\n- **Flanged Bearings**: Standard `1/2\"` hex bearing bore in a plate is **`1.125 in` OD**."
          }
        ]
      },
      {
        id: "gearbox-project",
        type: "lesson",
        title: "Gearbox Project & Ratio/Belt Calculator",
        subtitle: "Gear reduction math, 20 DP center distances, +0.003\" Belt C2C rule, and interactive calculator.",
        duration: "60 min",
        discipline: "cad",
        interactiveWidget: "gearbox-calculator",
        steps: [
          {
            id: "gearbox-theory",
            title: "1. Gear Ratios & Belt C2C (+0.003\" Rule)",
            body: "- **Reduction Ratio**: $\\text{Ratio} = \\frac{N_{\\text{driven}}}{N_{\\text{driving}}}$ (e.g., $12\\text{T}$ driving $60\\text{T}$ = $5:1$ reduction).\n- **20 DP Gear C2C**: $\\text{C2C} = \\frac{N_1 + N_2}{40}\\text{ in}$.\n- **971 Belt C2C Standard**: Oversize all HTD belt center-to-center distances by **`+0.003 in` (`3 thou`)** for proper belt tension.",
            callouts: [
              {
                type: "important",
                title: "Part Studio Checklist for Gearboxes",
                text: "• Always use the Hole tool (never extrude-remove circles) for bolt holes.\n• Ensure every bolt head and motor pinion has tool access.\n• Oversize belt C2C distances by +0.003 in."
              }
            ]
          },
          {
            id: "gearbox-project-spec",
            title: "2. Gearbox Project Deliverables",
            body: "- **Layout Sketch**: Pitch circles for gears/pulleys and `.201 in` `#10-32` standoff locations.\n- **Part Studio**: Paired aluminum plates (`1.125 in` bearing bores), ThunderHex shafts, and spacers.\n- **Assembly**: Kraken X60 motor, gears/belts, flanged bearings, `#10-32` Socket Head Cap Screws, and the 971 `10-32 Lock Nut`.",
            tools: ["circle", "dimension", "extrude", "fillet", "hole", "fastenedMate", "replicate"]
          }
        ]
      },
      {
        id: "mini-challenge-cadathon",
        type: "lesson",
        title: "Mini-Challenge & WCP CADathon",
        subtitle: "Design, manufacture, and wire a mechanism under game rules.",
        duration: "45 min",
        discipline: "cad",
        steps: [
          {
            id: "mini-challenge-overview",
            title: "Mini-Challenge Workflow",
            body: "- Read the game manual rules and size limits first.\n- Block out the mechanism in **Crayola CAD**.\n- Reserve **electrical keep-out zones** for battery, PDH, RoboRIO, and wire routing from Day 1.\n- Favor simple router plates, lathe spacers, and COTS transmission parts.",
            images: [
              { src: "assets/media/intro/image40.png", caption: "Student-designed router plates" },
              { src: "assets/media/intro/image46.png", caption: "Testing mechanisms on the field" }
            ]
          }
        ]
      },
      {
        id: "quiz-gearbox-cad",
        type: "quiz",
        quizId: "quiz-gearbox-cad",
        title: "Practice: Gearboxes & Belt C2C",
        subtitle: "4 questions",
        duration: "5 min",
        discipline: "cad"
      }
    ]
  },
  {
    id: "stage-6",
    number: 6,
    code: "Stage 6",
    title: "Full Robot Design & 971 Standards",
    discipline: "cad",
    disciplineLabel: "CAD & Design",
    estimatedTime: "4 hrs",
    summary: "Robot archetypes, Crayola CAD, the 971 multi-document Onshape system, and the Design Constitution.",
    lessons: [
      {
        id: "predbot-archetypes",
        type: "lesson",
        title: "Robot Archetypes (Prediction & Third Robot)",
        subtitle: "Compare Vertical, Diagonal, and Pivoting Elevators, Telescoping and Pivoting Arms, and Turrets.",
        duration: "35 min",
        discipline: "cad",
        steps: [
          {
            id: "predbot-intro-games",
            title: "1. Pick & Place Case Studies",
            body: "Study how game pieces travel from the intake to scoring nodes across seasons (`1997`, `2007`, `2011`, `2015`, `2018`, `2019`, `2023 Charged Up`, `2025 Reefscape`).\n\n- Compare intake-to-outtake handoffs vs. pass-through superstructures.\n- Watch how cycle time, center of gravity, and bumper clearance shape each robot's architecture.",
            videoUrl: "https://www.youtube.com/watch?v=0zpflsYc4PA",
            videoCaption: "2023 Charged Up Robot Architecture Case Study"
          },
          {
            id: "predbot-6-archetypes",
            title: "2. The 6 Superstructure Archetypes",
            body: "- **Vertical Elevator**: Simple linear motion; often paired with a wrist.\n- **Diagonal Elevator**: Extends up and out along one axis for fast point-to-point scoring.\n- **Pivoting Elevator**: Large 2-DOF workspace; higher pivot load.\n- **Telescoping Arm**: Compact stow; requires low-friction bearing stages.\n- **Pivoting Arm**: Simple rotary joints; watch swing arc clearance.\n- **Turret Elevator**: $360^\\circ$ scoring independent of chassis heading.",
            images: [
              { src: "assets/media/predbot/image9.png", caption: "Vertical Elevator" },
              { src: "assets/media/predbot/image18.png", caption: "Diagonal Elevator" },
              { src: "assets/media/predbot/image16.png", caption: "Pivoting Elevator" },
              { src: "assets/media/predbot/image17.png", caption: "Telescoping Arm" },
              { src: "assets/media/predbot/image15.png", caption: "Pivoting Arm" },
              { src: "assets/media/predbot/image11.png", caption: "Turret Elevator" }
            ]
          }
        ]
      },
      {
        id: "crayola-cad-doc-system",
        type: "lesson",
        title: "Crayola CAD & 971 Document System",
        subtitle: "Master layout blockouts, multi-document Derive workflow, and weight/motor budgets.",
        duration: "35 min",
        discipline: "cad",
        steps: [
          {
            id: "crayola-cad-workflow",
            title: "1. Crayola CAD",
            body: "- Defines the **game piece path** through the robot.\n- Locks in frame perimeter, intake positions, scoring positions, and space allocation.\n- Catches subsystem intersections before detailed CAD begins.",
            images: [
              { src: "assets/media/predbot/image7.png", caption: "1. Early Crayola CAD 3D blockout" },
              { src: "assets/media/predbot/image6.png", caption: "2. Master 2D side-profile layout sketch" },
              { src: "assets/media/predbot/image4.png", caption: "3. Multi-subsystem 3D master layout sketches" },
              { src: "assets/media/intro/image42.png", caption: "4. Final detailed robot CAD derived from master sketches" }
            ]
          },
          {
            id: "onshape-doc-system",
            title: "2. 971 Multi-Document Onshape System",
            body: "1. **Crayola CAD / Concept Document**: Holds master layout sketches for all subsystems.\n2. **Subsystem Folder**:\n   - **Subsystem Document**: Part Studio uses **Derive** to pull in the master layout sketch.\n   - **Subsystem Imports Document**: Stores heavy COTS imports separately to reduce CAD lag.\n3. **Main Robot Assembly**: Combines versioned subsystem assemblies.",
            images: [
              { src: "assets/media/nametag/image56.png", caption: "Organized Onshape feature tree and folder structure" }
            ]
          }
        ]
      },
      {
        id: "971-design-constitution-standards",
        type: "lesson",
        title: "971 Design, Part Studio & Assembly Practices",
        subtitle: "Core mechanical rules, Part Studio standards, and Assembly fastener standards.",
        duration: "30 min",
        discipline: "cad",
        steps: [
          {
            id: "design-practices-rules",
            title: "1. Design Practices",
            body: "- **Keep CG Low**: Use the battery weight low on the chassis.\n- **Intakes**: \"Touch it, own it\" and easily swappable.\n- **Core Systems (Drivetrain, Elevator)**: Built never to break.\n- **Cantilevers, Arms & End-Effectors**: Keep cantilevers and arms as short as possible, and end-effectors as light as possible.\n- **Collaboration**: Max 4 editors in a document at once; 1 person per task; create **Versions** before and after major edits."
          },
          {
            id: "part-studio-and-assembly-rules",
            title: "2. Part Studio & Assembly Practices",
            body: "### Part Studio\n- Derive layout sketch from the Concept document; model parts in-place.\n- Name all features/parts and organize into folders.\n- Only use approved FeatureScripts (**Belt/Chain Generator**, **Part Lighten**).\n- Model **ThunderHex** shafts in the Part Studio.\n- Always use **Hole** (not extruded circles); oversize belt C2C by `+0.003 in`.\n\n### Assembly\n- Use the `10-32 Lock Nut` from `Spartan Robotics -> Parts Library -> Fasteners`.\n- Use **Socket Head** bolts whenever possible (Button Heads only when space is minimal).\n- Include every fastener/insert in CAD and use **Replicate**."
          }
        ]
      },
      {
        id: "quiz-robot-design-standards",
        type: "quiz",
        quizId: "quiz-robot-design-standards",
        title: "Practice: 971 Design Standards",
        subtitle: "5 questions",
        duration: "5 min",
        discipline: "cad"
      }
    ]
  },
  {
    id: "stage-7",
    number: 7,
    code: "Stage 7",
    title: "Software Training Track",
    discipline: "software",
    disciplineLabel: "Software",
    estimatedTime: "8 hrs",
    summary: "Weeks 1–7: Git & WPILib setup, Simulator & AdvantageScope, PID & CTRE Phoenix 6, Superstructure logic, Swerve, B-Line Autos, and Deploying.",
    lessons: [
      {
        id: "sw-week1-git-setup",
        type: "lesson",
        title: "Week 1: Tooling Setup, Git & GitHub",
        subtitle: "WPILib VS Code installation, Git branch workflow, and training code standards.",
        duration: "45 min",
        discipline: "software",
        steps: [
          {
            id: "sw-expectations-java",
            title: "1. Expectations & No-AI Training Policy",
            body: "- Complete the Java evaluation (interfaces, inheritance, OOP).\n- **Policy**: No AI / ChatGPT copy-pasting during training. Tasks focus on reading documentation and building debugging intuition.",
            images: [
              { src: "assets/media/intro/image28.png", caption: "Robot code and AprilTag vision development in the lab" }
            ]
          },
          {
            id: "sw-git-github-workflow",
            title: "2. WPILib & Git Workflow",
            body: "Install the **WPILib Suite**, then use feature branches and Pull Requests:\n```bash\ngit clone https://github.com/frc971/<repo>.git\ngit checkout -b feat/yourname-task\ngit add .\ngit commit -m \"Implement subsystem sim\"\ngit push -u origin feat/yourname-task\n```"
          }
        ]
      },
      {
        id: "sw-week2-codebase-sim",
        type: "lesson",
        title: "Week 2: Codebase, Simulator & AdvantageScope",
        subtitle: "Subsystem IO abstraction, running WPILib Sim, and 3D visualization in AdvantageScope.",
        duration: "45 min",
        discipline: "software",
        steps: [
          {
            id: "sw-codebase-structure",
            title: "1. Codebase Structure",
            body: "- `Robot.java`: Lifecycle methods (`robotPeriodic`, `teleopPeriodic`).\n- `RobotContainer.java`: Subsystem instantiation and controller button bindings.\n- `subsystems/`: Hardware abstraction (`SubsystemIO`, `TalonFX`, `Sim`).\n- `Constants.java`: CAN IDs, gear ratios, and PID gains."
          },
          {
            id: "sw-simulator-advantagescope",
            title: "2. WPILib Simulator & AdvantageScope",
            body: "- Run `WPILib: Simulate Robot Code` (`Cmd/Ctrl + Shift + P`).\n- Open **AdvantageScope**, connect to **NetworkTables 4 (Simulation)**, and inspect 2D/3D field views and signal line graphs.",
            images: [
              { src: "assets/media/intro/image13.png", caption: "3D Field robot simulation in AdvantageScope" },
              { src: "assets/media/intro/image24.png", caption: "Limelight AprilTag localization and field telemetry" }
            ]
          }
        ]
      },
      {
        id: "sw-week3-4-superstructure-pid",
        type: "lesson",
        title: "Weeks 3 & 4: Superstructure (PID, CTRE & State Logic)",
        subtitle: "Closed-loop PID + Feedforward control, CTRE Phoenix 6 requests, and subsystem thresholding.",
        duration: "60 min",
        discipline: "software",
        steps: [
          {
            id: "sw-pid-ctre-theory",
            title: "Week 3: PID & CTRE Phoenix 6",
            body: "$$u(t) = k_P e(t) + k_I \\int e(t)\\,dt + k_D \\frac{de}{dt} + k_S \\operatorname{sgn}(\\dot{r}) + k_V \\dot{r} + k_G$$\n- **$k_P$**: Proportional output toward target.\n- **$k_D$**: Damping against oscillation.\n- **$k_V, k_G$**: Velocity and gravity feedforward.\n```java\nvar slot0 = new Slot0Configs().withKP(12.0).withKD(0.4).withKV(0.12).withKG(0.35);\ntalonFX.getConfigurator().apply(slot0);\ntalonFX.setControl(positionReq.withPosition(targetRotations));\n```"
          },
          {
            id: "sw-week4-superstructure-logic",
            title: "Week 4: Superstructure Thresholding",
            body: "- Coordinate multi-DOF subsystems (Elevator, Pivot, Intake) using state machines.\n- Gate movements on measured position thresholds (e.g., wait until `elevator.getHeightMeters() >= SAFE_HEIGHT` before pivoting)."
          }
        ]
      },
      {
        id: "sw-week5-7-drivetrain-autos-deploy",
        type: "lesson",
        title: "Weeks 5–7: Drivetrain, B-Line Autos & Deploying",
        subtitle: "CTRE Swerve API, B-Line autonomous paths on XRP, Driver Station deployment, and Spacebar disable.",
        duration: "60 min",
        discipline: "software",
        steps: [
          {
            id: "sw-week5-6-drivetrain-autos",
            title: "Weeks 5 & 6: Swerve Drivetrain & B-Line Autos",
            body: "- **Swerve**: 4 modules (Drive Kraken + Steer Kraken + CANcoder) controlled via `SwerveRequest.FieldCentric`.\n- **Autonomous**: Build path-following commands with **B-Line** and test on an **XRP** or offseason robot."
          },
          {
            id: "sw-week7-deploy-debugging",
            title: "Week 7: Deploying & Paired Robot Debugging",
            body: "- Connect to the robot, verify green `Communications` and `Robot Code` in the **FRC Driver Station**, and run `WPILib: Deploy Robot Code` (`Shift + F5`).\n- Shout **\"ENABLING!\"** before enabling.\n- Keep one finger over the **Spacebar** (immediately disables the robot).",
            callouts: [
              {
                type: "warning",
                title: "Emergency Disable: Spacebar",
                text: "Pressing the Spacebar when the FRC Driver Station is focused immediately disables the robot."
              }
            ]
          }
        ]
      },
      {
        id: "quiz-software",
        type: "quiz",
        quizId: "quiz-software",
        title: "Practice: Software & Control",
        subtitle: "5 questions",
        duration: "5 min",
        discipline: "software"
      }
    ]
  }
];

window.ALL_CURRICULUM_STAGES = [
  ...(window.CURRICULUM_STAGES_PART1 || []),
  ...(window.CURRICULUM_STAGES_PART2 || [])
];
