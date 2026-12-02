// Spartan Robotics Team 971 — Practice Quizzes (Khan Academy Style), Hover Glossary & Reference Handbook Data

window.PRACTICE_QUIZZES = {
  "quiz-safety-onboarding": {
    id: "quiz-safety-onboarding",
    title: "Lab Safety, YPP & Shop Norms",
    courseTitle: "Stage 1: Onboarding & Safety",
    questions: [
      {
        prompt: "Before enabling any robot in the 971 lab or pit, what MUST you shout loudly and wait for everyone nearby to acknowledge?",
        options: [
          "\"ENABLING!\"",
          "\"CLEAR THE FIELD!\"",
          "\"DEPLOYING!\"",
          "\"POWERING ON!\""
        ],
        correctIndex: 0,
        hint: "Check Step 1 of the Lab Safety lesson—there is a specific single word we yell every time a robot is about to be enabled.",
        explanation: "Always shout \"ENABLING!\" loudly and verify everyone around the robot is clear and alert before pressing Enable on the Driver Station."
      },
      {
        prompt: "Under FIRST's Youth Protection Program (YPP), what is the rule when sending a Slack DM or email to an adult mentor?",
        options: [
          "Never message an adult 1-on-1; always include at least a second student or second adult mentor in the DM/email thread",
          "You can DM an adult 1-on-1 as long as it is about CAD or robot code",
          "Only team captains are allowed to message mentors",
          "YPP only applies at in-person competitions, not on Slack or email"
        ],
        correctIndex: 0,
        hint: "Remember the 2-deep leadership rule shown in the YPP presentation.",
        explanation: "NEVER communicate 1-on-1 in private with an adult mentor. Always ensure there are at least 3 people total (you + another student + mentor, or you + 2 mentors) in any DM, email, or in-person conversation."
      },
      {
        prompt: "Which of the following is REQUIRED before operating any spinning machinery (such as the Lathe, Drill Press, or Mill) in the lab?",
        options: [
          "Safety glasses on, closed-toe shoes, long hair tied back, loose drawstrings/jewelry removed, and machine training clearance",
          "Heavy winter gloves to protect your hands while holding spinning stock",
          "Only watching a 2-minute YouTube video with no mentor checkoff",
          "Open-toed sandals are fine if you stand back"
        ],
        correctIndex: 0,
        hint: "Never wear gloves on rotating machinery like a lathe or drill press—they can catch and pull your hand in!",
        explanation: "Always wear ANSI safety glasses, closed-toe shoes, tie back long hair, remove loose jewelry/drawstrings (and NEVER wear gloves on spinning machines like the Lathe), and complete machine training."
      },
      {
        prompt: "When you finish the Lab Tool Scavenger Hunt (or any work session in the shop), what is the final mandatory rule?",
        options: [
          "Return every single tool and fastener to its exact labeled home and participate in lab cleanup",
          "Leave tools on the main table so the next group can find them",
          "Put all metric and imperial Allen wrenches into the same bin",
          "Only clean up if you used the CNC Router"
        ],
        correctIndex: 0,
        hint: "Every meeting ends with a dedicated cleanup rotation.",
        explanation: "Instilling a clean lab mindset is core to 971—always return every tool to its home and help sort bolts and clean tables at the end of the meeting."
      }
    ]
  },

  "quiz-nametag-cad": {
    id: "quiz-nametag-cad",
    title: "Onshape Tools, 971 Hole Sizes & Name Tag CAD",
    courseTitle: "Stage 2: CAD Fundamentals & Name Tag Project",
    questions: [
      {
        prompt: "On Spartan Robotics 971, what diameter do we set in the Onshape Hole tool for a standard clearance hole for a #10-32 bolt?",
        options: [
          "0.201 in",
          "0.159 in",
          "0.125 in",
          "0.250 in"
        ],
        correctIndex: 0,
        hint: "Look at Step 14 of the Name Tag project: the bolt major diameter is 0.190 in, so a clearance hole is slightly larger.",
        explanation: "A #10-32 bolt has a 0.190\" major diameter. On 971, we use 0.201 in for a standard #10-32 clearance hole, whereas 0.159 in is used when the hole will be tapped (threaded)."
      },
      {
        prompt: "Why did we dimension the inner circle of the Name Tag spacer to 0.159 in (in Step 16) instead of 0.201 in?",
        options: [
          "Because 0.159 in is the tap drill diameter so the spacer can be threaded (tapped) for a #10-32 bolt to screw into",
          "Because the spacer uses a smaller #6-32 screw",
          "Because 3D printers always shrink holes by 0.042 in",
          "So the neck lanyard string can fit tightly"
        ],
        correctIndex: 0,
        hint: "Think about how the bolt fastens into the aluminum spacer.",
        explanation: "0.159 in (#21 drill) is the tap drill diameter for #10-32 threads. Tapping the inside of the spacer lets a #10-32 bolt thread directly into the spacer!"
      },
      {
        prompt: "In Step 5 of the Name Tag project, why do we use Extrude -> Intersect (selecting the outer rectangle around the text) to cut your name out?",
        options: [
          "Intersect keeps everything where the selection overlaps the solid block, cleanly removing the letters while preserving inner letter islands (like inside 'A' or 'O')",
          "Intersect automatically adds a 1/16 in fillet to the letters",
          "Onshape does not allow Extrude -> Remove on text sketches",
          "Intersect converts the part into a Sheet Metal Model"
        ],
        correctIndex: 0,
        hint: "What happens to the solid block when you intersect it with the region outside the letters?",
        explanation: "Intersecting the solid block with everything except the name removes the name cutout in one clean operation."
      },
      {
        prompt: "In Step 24 (Assembly), why must we switch the Replicate tool from 'Match edges on face' to 'Match individual edges' when replicating the corner bolts?",
        options: [
          "Because 'Match edges on face' would also put bolts into the two .201 in lanyard string holes!",
          "Because 'Match edges on face' only works on metric holes",
          "Because the backplate is not fixed in space",
          "Because Replicate cannot copy socket head cap screws"
        ],
        correctIndex: 0,
        hint: "Both the spacer holes and the string holes are on the same face and have a .201 in diameter.",
        explanation: "Since the string holes and spacer bolt holes share the same diameter on the face, 'Match individual edges' lets you select only the 3 remaining corner spacer holes."
      },
      {
        prompt: "When creating a manufacturing drawing for a bent Sheet Metal part (Step 30) vs. a 3D Printed part (Step 26), how do the views differ?",
        options: [
          "The 3D print only needs 1 Isometric view, while the Sheet Metal part must be created from its Flat View with multiple views, dimensions (D), and hole callouts",
          "Both only need 1 Isometric view with no dimensions",
          "Only the Isometric view should have dimensions placed on it",
          "3D printed parts must be unfolded into a flat pattern first"
        ],
        correctIndex: 0,
        hint: "Remember how sheet metal is cut flat on the router before bending, whereas 3D prints are sliced directly from an STL.",
        explanation: "3D prints only need an un-dimensioned Isometric reference view, whereas machined/sheet-metal parts require orthographic views (from the Flat View for sheet metal) with critical dimensions and hole/thread callouts."
      }
    ]
  },

  "quiz-3dp-manufacturing": {
    id: "quiz-3dp-manufacturing",
    title: "3D Printing & Shop Machine Selection",
    courseTitle: "Stage 3: 3D Printing & Shop Manufacturing",
    questions: [
      {
        prompt: "You need a simple 1.0-inch long round aluminum spacer and a flat 1/8\" aluminum gearbox plate. Which machines should you use instead of 3D printing them?",
        options: [
          "Turn the round spacer on the Lathe, and cut the flat aluminum plate on the CNC Router",
          "3D print both on the Bambu P1S with 100% infill",
          "Cut the round spacer on the Laser Cutter and make the plate on the Lathe",
          "Cut both by hand with flush cutters"
        ],
        correctIndex: 0,
        hint: "Review the 'Yes vs. No' slides in the 3D Printer Training lesson.",
        explanation: "Simple cylindrical spacers belong on the Lathe, and flat structural plates belong on the CNC Router. Save 3D printing for complex 3D geometries, sensor housings, covers, and pulleys!"
      },
      {
        prompt: "Your Bambu Lab P1S print detached from the build plate on the first few layers and turned into spaghetti (bad bed adhesion). Which of these is NOT a recommended fix?",
        options: [
          "Touch the build plate surface with bare oily fingers before starting the print",
          "Wash the PEI build plate with warm water and dish soap, and apply glue stick if needed",
          "Dry the filament before printing",
          "Check that the build plate is seated flat against the alignment stops"
        ],
        correctIndex: 0,
        hint: "Skin oils on a build plate prevent plastic from sticking!",
        explanation: "Washing the plate, applying glue, drying filament, and proper bed seating fix adhesion; finger oils cause prints to peel off."
      },
      {
        prompt: "If a 3D print comes out stringy, bubbly, and with rough weak walls ('wet print'), what two steps fix the problem?",
        options: [
          "Dry the filament in the filament dryer and keep the printer door / AMS closed",
          "Scale the model 2x larger in Onshape and remove all fillets",
          "Switch the Onshape document units from inches to millimeters",
          "Spray WD-40 onto the build plate"
        ],
        correctIndex: 0,
        hint: "Check Slide 16 ('Wet prints') of the 3D Printer Training presentation.",
        explanation: "Hygroscopic filaments absorb moisture from the air. Drying filament and keeping the printer door closed prevents steam bubbles and stringing."
      },
      {
        prompt: "On the manual Lathe, what is the #1 critical safety rule regarding the chuck key?",
        options: [
          "NEVER leave the chuck key in the chuck—keep your hand on it while tightening and remove it immediately",
          "Leave the chuck key inserted in the chuck so you Don't lose it",
          "Wear loose fabric gloves while holding the chuck key with the spindle spinning",
          "Use the chuck key to clear metal chips while the lathe is running"
        ],
        correctIndex: 0,
        hint: "If the lathe spindle turns on with the chuck key left inside, the key can be launched across the shop at high speed.",
        explanation: "Never take your hand off the chuck key while it is in the lathe chuck—remove it immediately every single time."
      }
    ]
  },

  "quiz-electrical": {
    id: "quiz-electrical",
    title: "Crimping, Robot Components & Multimeter Debugging",
    courseTitle: "Stage 4: Electrical Training",
    questions: [
      {
        prompt: "When crimping a Molex SL terminal (used for CAN bus and sensors), how should the wire be positioned in the two buckets of the contact?",
        options: [
          "The first (outer) bucket crimps onto the wire insulation, and the second (inner) bucket crimps onto the bare copper strands",
          "Both buckets should only touch bare copper with 1/2 inch of copper sticking out the back",
          "Both buckets crimp over unstripped insulation without stripping the wire",
          "You solder the wire instead of using the SL crimper"
        ],
        correctIndex: 0,
        hint: "Check Step 3 (Molex SL) in the 971 Wire Crimping Guide.",
        explanation: "In a Molex SL contact, the first bucket provides strain relief on the insulation, and the second bucket crimps all bare copper strands for electrical contact."
      },
      {
        prompt: "After crimping an Anderson Powerpole contact onto a 10 AWG motor wire, how do you know it is properly seated inside the red/black plastic housing?",
        options: [
          "Push the contact all the way in until it clicks and locks over the internal metal leaf spring, then tug-test to confirm it cannot pull out",
          "Wrap electrical tape around the back because Anderson housings don't lock",
          "Heat-shrink over the outside of the red plastic housing",
          "Leave the metal contact halfway out so you can see the copper"
        ],
        correctIndex: 0,
        hint: "Look at the Extra Tips on Slide 5 (Anderson) of the Crimping presentation.",
        explanation: "Anderson contacts must be pushed all the way into the housing until they click and lock into place over the retention spring, followed by a firm pull test."
      },
      {
        prompt: "With the robot powered OFF, you use a multimeter in Resistance (Ω) mode to measure between CAN High (Yellow) and CAN Low (Green). What reading indicates a healthy, properly terminated CAN bus?",
        options: [
          "~60 Ω (two 120 Ω termination resistors in parallel)",
          "0 Ω (direct short circuit between Yellow and Green)",
          "OL / Infinite resistance",
          "12.6 V"
        ],
        correctIndex: 0,
        hint: "A CAN bus has a 120 Ω resistor at each end of the daisy-chain.",
        explanation: "Two 120 Ω termination resistors in parallel give 120 / 2 = 60 Ω. If you read 120 Ω, one end of the bus is disconnected; if you read OL, there is a broken wire."
      },
      {
        prompt: "Which wire gauge (AWG) is thickest and used for high-current motor power vs. thin signal/CAN wiring?",
        options: [
          "10 AWG is thick (high-current motor power); 22 AWG is thin (low-current CAN & sensors)",
          "22 AWG is thicker than 10 AWG",
          "All wires on an FRC robot must be 18 AWG",
          "AWG measures the color of the insulation, not wire diameter"
        ],
        correctIndex: 0,
        hint: "In American Wire Gauge (AWG), smaller numbers mean larger diameter wire.",
        explanation: "Smaller AWG = thicker wire. We use 4–6 AWG for main battery leads, 10–12 AWG for Kraken motors, and 18–22 AWG for CAN and sensors."
      },
      {
        prompt: "When crimping a Ferrule (for PDH or RoboRIO lever ports), what should you check before and after squeezing the ferrule crimper?",
        options: [
          "Match the ferrule size to the wire AWG, use a brand-new ferrule, ensure zero bare copper is exposed behind the plastic collar, and trim any excess tip flush",
          "Reuse an old crushed ferrule from the scrap bin to save parts",
          "Leave 1/4 inch of bare copper exposed behind the plastic collar",
          "Stop squeezing halfway before the crimper ratchet releases"
        ],
        correctIndex: 0,
        hint: "Review Slide 2 (Ferrule Extra Tips for Good Practice) in the Crimping lesson.",
        explanation: "Always use a fresh ferrule matched to your wire gauge, squeeze the ratcheting crimper until it fully releases, and verify no bare copper is exposed behind the collar."
      }
    ]
  },

  "quiz-gearbox-cad": {
    id: "quiz-gearbox-cad",
    title: "Gear Ratios, Belt C2C (+0.003\") & Shafts",
    courseTitle: "Stage 5: Gearbox Project & Mini-Challenge",
    questions: [
      {
        prompt: "A Kraken X60 motor (6000 RPM free speed) has a 12-tooth driving pinion meshing with a 60-tooth driven gear. What is the gear reduction and the output shaft free speed?",
        options: [
          "5:1 reduction -> 1200 RPM output (5x slower speed, 5x higher torque)",
          "1:5 overdrive -> 30,000 RPM output",
          "48:1 reduction -> 125 RPM output",
          "5:1 reduction -> 6000 RPM output"
        ],
        correctIndex: 0,
        hint: "Ratio = N_driven / N_driving = 60 / 12.",
        explanation: "60 / 12 = 5:1 reduction. The output shaft spins 5 times slower (6000 / 5 = 1200 RPM) and delivers 5 times the motor's torque."
      },
      {
        prompt: "What is the theoretical center-to-center (C2C) distance between a 20-tooth gear and a 60-tooth gear using standard 20 DP (Diametral Pitch) FRC gears?",
        options: [
          "2.000 in",
          "4.000 in",
          "1.500 in",
          "0.201 in"
        ],
        correctIndex: 0,
        hint: "Use C2C = (N1 + N2) / (2 * DP) = (20 + 60) / 40.",
        explanation: "For 20 DP gears, C2C = (20 + 60) / (2 * 20) = 80 / 40 = 2.000 inches."
      },
      {
        prompt: "According to 971 Part Studio Standards, how should all belt center-to-center (C2C) distances be modified in CAD?",
        options: [
          "Oversized by +0.003 in (3 thou) so the belt runs tightly without needing an extra tensioner",
          "Undersized by -0.050 in so the belt hangs loose",
          "Rounded to the nearest whole inch",
          "Left unconstrained so you can drag the pulleys in the assembly"
        ],
        correctIndex: 0,
        hint: "Check the Part Studio Practices slide from the Prediction Bot / Design Standards presentation.",
        explanation: "On Team 971, all belt C2C distances are oversized by 0.003 in ('3 thou') to ensure proper belt tension."
      },
      {
        prompt: "Which two rules MUST you follow when modeling holes and shafts in a 971 Gearbox Part Studio?",
        options: [
          "Always use the Hole feature (never an extruded circle) for bolt holes, and make sure every bolt head and motor pinion has tool access!",
          "Always extrude-remove circles instead of using the Hole feature, and hide bolts behind gears",
          "Model all shafts in a separate document with random lengths",
          "Use un-named features and never use folders"
        ],
        correctIndex: 0,
        hint: "Think about how manufacturing drawings read hole callouts and how you will physically tighten motor bolts with an Allen wrench.",
        explanation: "Using the Hole feature enables proper drawing callouts and standard clearances, and leaving wrench/pinion access ensures the gearbox can actually be assembled!"
      }
    ]
  },

  "quiz-robot-design-standards": {
    id: "quiz-robot-design-standards",
    title: "Robot Archetypes, Crayola CAD & 971 Design Standards",
    courseTitle: "Stage 6: Full Robot Design",
    questions: [
      {
        prompt: "What is the primary purpose of building 'Crayola CAD' before starting detailed subsystem Part Studios?",
        options: [
          "To block out the game piece path through the robot, set envelope dimensions, verify intake/scoring positions, and catch subsystem collisions early",
          "To render photorealistic colors for sponsor stickers",
          "To generate CNC Router G-code directly from 2D sketches",
          "To skip making layout sketches"
        ],
        correctIndex: 0,
        hint: "Review Slide 17 & 18 ('Crayola CAD') from the Prediction Bot Kickoff presentation.",
        explanation: "Crayola CAD defines the master layout sketches, game piece path, and spatial envelopes for every subsystem so teams don't design conflicting mechanisms."
      },
      {
        prompt: "In the 971 Multi-Document Onshape System, how does each subsystem's Part Studio stay synchronized with the master robot geometry?",
        options: [
          "Each subsystem Part Studio uses the Derive feature to import its Layout Sketch from the communal Crayola CAD / Concept document",
          "Every student eyeballs the dimensions from a screenshot on Slack",
          "All 30 students edit the exact same Part Studio simultaneously",
          "Subsystems are only mated together after all parts are machined"
        ],
        correctIndex: 0,
        hint: "Check Slide 19 ('Document System') and Slide 28 ('Part studio practices').",
        explanation: "Deriving the master layout sketch from the communal Concept/Crayola CAD document ensures every subsystem shares the exact same reference origin and mounting interfaces."
      },
      {
        prompt: "What is Team 971's Assembly rule regarding Socket Head Cap Screws (SHCS) vs. Button Head Cap Screws (BHCS) and Lock Nuts?",
        options: [
          "Use Socket Heads whenever possible (only use Button Heads when clearance is minimal), and always use the 10-32 Lock Nut from Spartan Robotics -> Parts Library -> Fasteners",
          "Use Button Heads everywhere because they have a smaller hex socket",
          "Leave fasteners out of CAD assemblies to save time",
          "Mix metric M5 bolts and #10-32 bolts randomly on the same subsystem"
        ],
        correctIndex: 0,
        hint: "Check Slide 29 ('Assembly practices') of the Prediction Bot Kickoff deck.",
        explanation: "Socket head cap screws have a deeper, larger hex drive (5/32\" for #10-32) that resists stripping much better than button heads (1/8\" hex)."
      },
      {
        prompt: "According to 971 Design Practices, how should Core Systems (Drivetrain, Elevator) vs. Perimeter Systems (Intakes) and End-Effectors be designed?",
        options: [
          "Core systems should never break; intakes should be 'touch it, own it' and easily swappable; end-effectors & cantilevers should be as short and light as possible",
          "End-effectors at the tip of an arm should be as heavy as possible",
          "Mount the 13-lb battery at the very top of the elevator to raise the CG",
          "Make intakes complex and permanently welded to the frame"
        ],
        correctIndex: 0,
        hint: "Check Slide 24 ('Design practices') of the Prediction Bot Kickoff deck.",
        explanation: "Low CG (using battery weight low), ultra-light end effectors, short cantilevers, rock-solid core structures, and easily swappable 'touch it, own it' intakes are foundational 971 design principles."
      },
      {
        prompt: "What are 971's Onshape collaboration rules when working on a shared subsystem document?",
        options: [
          "Max 4 people in a document at once, 1 person working on a given task at once, make Versions before/after big changes, and always ask before reverting",
          "Revert the document to yesterday's version whenever you see a red feature without asking anyone",
          "Have 20 people edit the same sketch at the same time",
          "Keep all design changes secret in private DMs"
        ],
        correctIndex: 0,
        hint: "Check Slide 25 ('CAD practices').",
        explanation: "Limiting concurrent editors to <=4, assigning 1 person per task, creating Versions before/after major edits, and communicating in public Slack channels prevents CAD overwrites."
      }
    ]
  },

  "quiz-software": {
    id: "quiz-software",
    title: "Git, Simulation, PID/CTRE & Robot Deployment Safety",
    courseTitle: "Stage 7: Software Training Track",
    questions: [
      {
        prompt: "In a PID + Feedforward controller for an elevator or shooter, what do the gains kP, kD, and kG each do?",
        options: [
          "kP applies output proportional to error; kD dampens oscillation based on rate of change; kG applies feedforward voltage to counteract gravity",
          "kP measures CAN bus resistance; kD disables the motor; kG sets the Git branch name",
          "kP only works in autonomous; kD only works in teleop",
          "Setting kP to 1,000,000 is always safe on the first test"
        ],
        correctIndex: 0,
        hint: "Review Week 3 (Superstructure PID & CTRE Phoenix 6 Theory).",
        explanation: "kP drives the mechanism toward the setpoint, kD provides damping against overshoot/oscillation, and kG compensates for gravity on elevators and arms."
      },
      {
        prompt: "While testing new code on a physical robot during Drive Practice, what key on your laptop keyboard immediately DISABLES the robot when the FRC Driver Station is focused?",
        options: [
          "Spacebar",
          "Shift + E",
          "Cmd + K",
          "Tab"
        ],
        correctIndex: 0,
        hint: "Always keep one finger hovering over this large key whenever a robot is enabled!",
        explanation: "Pressing the Spacebar in the FRC Driver Station immediately disables the robot."
      },
      {
        prompt: "Which two tools let you run and visualize 971 robot code in 2D/3D on your laptop before deploying to a physical robot?",
        options: [
          "WPILib Robot Simulator + AdvantageScope",
          "Bambu Studio + Ferrule Crimper",
          "Onshape Drawing Sheet + Calipers",
          "Google Forms + Kahoot"
        ],
        correctIndex: 0,
        hint: "Check Week 2 of the Software Training Track.",
        explanation: "WPILib Simulate Robot Code runs the physics/IO simulation locally, and AdvantageScope visualizes live telemetry, line graphs, and 3D CAD mechanisms."
      },
      {
        prompt: "What is Team 971's Software Training policy regarding AI / ChatGPT ('vibe coding') during training?",
        options: [
          "No AI during training—tasks are designed to build genuine understanding and debugging intuition so you can write and debug code independently at Drive Practice",
          "Copy-paste every prompt directly into ChatGPT without reading the codebase",
          "Push unreviewed AI-generated code directly to the main branch",
          "Skip the simulator and test untested code at full speed on the robot"
        ],
        correctIndex: 0,
        hint: "Check Week 1 ('Software Member Expectations & No-AI Training Policy').",
        explanation: "We prohibit AI copy-pasting during training so every software member learns to read docs, understand our Java architecture, and debug real issues under pressure."
      },
      {
        prompt: "In our Superstructure code (Week 4), what is 'subsystem thresholding'?",
        options: [
          "Waiting until one mechanism (e.g., Elevator height) crosses a safe threshold before allowing another mechanism (e.g., Pivot arm) to move through a potential collision zone",
          "Deleting all current limits on Kraken X60 motors",
          "Setting every CAN ID to 0",
          "Running four autonomous routines at the same time"
        ],
        correctIndex: 0,
        hint: "Think about how an elevator and wrist/arm avoid hitting the frame rails as they move between states.",
        explanation: "Subsystem thresholding sequences multi-DOF mechanisms safely by gating state transitions on measured position tolerances."
      }
    ]
  }
};

window.GLOSSARY_TERMS = {
  "parametric": "Designed using geometric constraints and dimensions so that updating one measurement automatically updates related features without breaking the model.",
  "COTS": "Commercial Off-The-Shelf — pre-made standard parts purchased from vendors (like WCP, REV, CTRE, McMaster-Carr) rather than custom-machined.",
  "Crayola CAD": "Team 971's fast 2D/3D conceptual blockout CAD used at the start of a project to define game piece paths, subsystem boundaries, and master layout sketches.",
  "ThunderHex": "1/2-inch hexagonal aluminum shaft stock with rounded outer corners (.500\" OD) and a central bore ready for tapping, allowing it to fit both hex hubs and round 0.500\" bearings.",
  "clearance fit": "A hole slightly larger than the bolt's major diameter (.201 in for a #10-32 bolt) so the bolt slides cleanly through without threading into the part.",
  "ferrule": "A metal tube crimped over stripped stranded wire (using a ratcheting ferrule crimper) to create a solid pin for lever/spring terminals on the PDH and RoboRIO.",
  "Molex SL": "A compact locking signal/CAN connector where the first crimp bucket grips wire insulation and the second bucket crimps bare 22–24 AWG copper strands.",
  "Anderson Powerpole": "Genderless high-current power connector used on FRC robots for motors and power distribution; crimped contacts must click and lock over the housing's internal leaf spring.",
  "CAN bus": "Controller Area Network — the 2-wire (Yellow = CAN High, Green = CAN Low) daisy-chained communication network connecting the RoboRIO/CANivore to motor controllers and sensors, terminated with two 120 Ω resistors (60 Ω total).",
  "RoboRIO": "The main real-time controller (brain) on an FRC robot that runs our Java WPILib code and communicates with the Driver Station, sensors, and CAN bus.",
  "CANivore": "CTRE's USB-to-CAN FD network controller that provides higher bandwidth and faster update rates for Kraken X60 motors and CANcoders.",
  "Kraken X60": "High-performance brushless FRC motor with an integrated TalonFX controller, controlled via CTRE Phoenix 6 over CAN.",
  "AdvantageScope": "FRC telemetry and log analysis application used on 971 to graph signals, inspect state machines, and visualize simulated 3D robot mechanisms.",
  "PID": "Proportional-Integral-Derivative closed-loop control algorithm that calculates motor voltage based on the error between a target setpoint and measured sensor feedback.",
  "Replicate": "An Onshape Assembly tool that automatically copies a part (like a bolt, nut, or spacer) and its mate across matching holes.",
  "3 thou": "0.003 inches (three thousandths of an inch). On 971, all HTD belt center-to-center (C2C) distances are oversized by +0.003 in for proper belt tension."
};

window.REFERENCE_DATA = {
  fastenersAndHoles: [
    {
      item: "#10-32 Bolt (Standard FRC Structural Fastener)",
      spec: "0.190\" Major Dia",
      clearanceClose: "0.201 in (Standard 971 Hole)",
      clearanceFree: "0.196 in – 0.204 in",
      tapDrill: "0.159 in (#21 Drill)",
      tools: "5/32\" Allen (Socket Head) | 1/8\" Allen (Button Head) | 3/8\" Wrench (Nyloc Nut)"
    },
    {
      item: "#8-32 Bolt (Light Brackets / Sensors / Electronics)",
      spec: "0.164\" Major Dia",
      clearanceClose: "0.172 in",
      clearanceFree: "0.177 in",
      tapDrill: "0.136 in (#29 Drill)",
      tools: "9/64\" Allen (Socket Head) | 3/32\" Allen (Button Head) | 11/32\" Wrench (Nut)"
    },
    {
      item: "1/4\"-20 Bolt (Heavy Structural / High-Load Pivots)",
      spec: "0.250\" Major Dia",
      clearanceClose: "0.257 in (Letter F)",
      clearanceFree: "0.266 in",
      tapDrill: "0.201 in (#7 Drill)",
      tools: "3/16\" Allen (Socket Head) | 5/32\" Allen (Button Head) | 7/16\" Wrench (Nut)"
    },
    {
      item: "1/2\" Hex / ThunderHex Bearing Bore",
      spec: "0.500\" Hex ID / 1.125\" OD Flanged Bearing",
      clearanceClose: "1.125 in (Bearing Bore in Plate)",
      clearanceFree: "0.500 in Round / Hex Shaft",
      tapDrill: "#10-32 or 1/4-20 End Tap",
      tools: "Arbor Press for bearing installation"
    },
    {
      item: "Kraken X60 Motor Mounting Pattern",
      spec: "2.00\" Bolt Circle (M4 or #10-32 holes)",
      clearanceClose: "0.201 in mounting holes + center pilot boss",
      clearanceFree: "Ensure pinion & bolt head tool access!",
      tapDrill: "Pre-threaded on motor face",
      tools: "Allen key access holes required in mating plates"
    }
  ],

  scavengerHuntV1: [
    { id: "v1-1", name: "1. Red Allen Wrench (SAE / Imperial Bondhus Set)", hint: "Check the main tool chests—Red handles are imperial (inches), used for #10-32 bolts!" },
    { id: "v1-2", name: "2. Calipers (Dial or Digital)", hint: "Used for measuring spacers, shaft ODs, and hole diameters to 0.001 in." },
    { id: "v1-3", name: "3. 32-Tooth Gear (20 DP)", hint: "Check the COTS transmission / gear bins." },
    { id: "v1-4", name: "4. Wire Stripper", hint: "Check the Electrical tool cart / crimping station." },
    { id: "v1-5", name: "5. Masking Tape", hint: "Used for temporary labeling and layout marking." },
    { id: "v1-6", name: "6. Bearing (of any kind, e.g., 1/2\" Hex Flanged Bearing)", hint: "Check the hardware/bearing drawers." },
    { id: "v1-7", name: "7. 3/8\" Wrench (Box / Open-End)", hint: "The standard wrench size for holding #10-32 Nyloc lock nuts!" },
    { id: "v1-8", name: "8. Compression / Compliant Wheel", hint: "Soft durometer intake/indexer wheel in the mechanism bins." }
  ],

  scavengerHuntV2: [
    { id: "v2-1", name: "1. Blue Allen Wrench (Metric Bondhus Set)", hint: "Blue handles are metric (mm)—know where both Red (SAE) and Blue (Metric) live!" },
    { id: "v2-2", name: "2. Measuring Tape", hint: "Used for robot frame perimeter, elevator extension, and field measurements." },
    { id: "v2-3", name: "3. Gear (of any tooth count)", hint: "Check the gear organizer bins and identify its tooth count stamped on the face." },
    { id: "v2-4", name: "4. Pliers (Needle-nose or Slip-joint)", hint: "Hand tool drawers in the main lab." },
    { id: "v2-5", name: "5. Timing Belt (HTD 5mm or 3mm)", hint: "Check the belts/pulleys storage rack." },
    { id: "v2-6", name: "6. Plastic Parts Bag (for kitting subsystem hardware)", hint: "Used to keep spacers, bearings, and machined parts organized by subsystem." },
    { id: "v2-7", name: "7. 3/8\" Wrench", hint: "Our most-used wrench for #10-32 lock nuts." },
    { id: "v2-8", name: "8. Compression Wheel", hint: "Check the intake/shooter wheel bins." }
  ],

  trainerSlideshows: [
    {
      category: "Onboarding & Lab Safety Decks",
      items: [
        {
          title: "Intro to Training Orientation Presentation",
          tag: "Stage 1",
          desc: "Kickoff orientation deck covering 971/9584 structure, subteams, lab expectations, and training roadmap.",
          url: "https://docs.google.com/presentation/d/1Hro1ZHH2wfaeSgAmJ3RABQ2PGeiqtVAQGLvDU2saeX4/edit"
        },
        {
          title: "Lab Safety & Active Robot Protocols",
          tag: "Stage 1",
          desc: "Core lab safety rules, ANSI safety glasses, shop attire, and active robot 'ENABLING!' callouts.",
          url: "https://docs.google.com/presentation/d/1gm0HtFE-0mFV-qTdouyiqjIK2bUQXS249CcWH4JHxNU/edit"
        },
        {
          title: "Manufacturing & Shop Machine Safety",
          tag: "Stage 3",
          desc: "Stationary power tool clearances, machine sign-off rules, clamping workpieces, and shop cleanup.",
          url: "https://docs.google.com/presentation/d/1HWtD4ayLNnjnMgwMiBiDbnExKLq2oPee7ryOCLs5_-w/edit"
        },
        {
          title: "Onboarding Day & Tool Scavenger Hunt Slides",
          tag: "Stage 1",
          desc: "Instructor deck for running first-day lab groups and the 8-item shop tool scavenger hunt.",
          url: "https://docs.google.com/presentation/d/1cgklpa74zCaqOXkZr3f2m0SGpL9OTARrw-80RFSQVEc/edit"
        }
      ]
    },
    {
      category: "Mechanical, CAD & Hardware Decks",
      items: [
        {
          title: "Fasteners, Hole Sizes (.201\") & Hardware Review",
          tag: "Stage 2 & 5",
          desc: "Standard #10-32 clearance (.201\") and tap (.159\") drills, Socket vs. Button heads, Nyloc nuts, and COTS hardware.",
          url: "https://docs.google.com/presentation/d/1a018Kiwvr_uGi_Nyx7XeGioBiSlnIvR7ExitcEPts6A/edit"
        },
        {
          title: "Hex & ThunderHex Shafts / Gearbox Slides",
          tag: "Stage 5",
          desc: "1/2\" Hex vs. ThunderHex shaft retention, 1.125\" OD flanged bearings, and gearbox transmission concepts.",
          url: "https://docs.google.com/presentation/d/1RAlV5up13TnySmVgUkO7hQSnMaWIhW3C90jI7dqTiTY/edit"
        }
      ]
    },
    {
      category: "Electrical Training Decks (Weeks 1–5)",
      items: [
        {
          title: "Electrical Week 1: Intro to Electricity & Terms",
          tag: "Stage 4",
          desc: "Voltage, current, resistance, wire gauges (AWG), and 12V power distribution vs. signal paths.",
          url: "https://docs.google.com/presentation/d/1fLKEhRl8ERV45wJqCKVEEBWcoGpeUMwo1McSFkNl8VM/edit"
        },
        {
          title: "Electrical Week 2: Wire Crimping Stations",
          tag: "Stage 4",
          desc: "Large-group briefing and station guide for Ferrule, Molex SL, Ring Terminal, and Anderson Powerpole crimps.",
          url: "https://docs.google.com/presentation/d/1JAIUQn6xtvCyJhFDKqVtuSO_dMYg9i5sUztvGBGh-K0/edit"
        },
        {
          title: "Electrical Week 3A: Robot Electrical Components",
          tag: "Stage 4",
          desc: "Main 120A breaker, PDH/PDP, RoboRIO, CANivore, radio, VRM, and Robot Signal Light (RSL) walkthrough.",
          url: "https://docs.google.com/presentation/d/1JXdONC3kX3-VO4iEsjgegt7wcFx4qxAJQLKETbg298s/edit"
        },
        {
          title: "Electrical Week 3B: CAN Bus Architecture",
          tag: "Stage 4",
          desc: "CAN High/Low wiring, daisy-chain topology, 120-ohm termination resistors (60 ohms total), and device IDs.",
          url: "https://docs.google.com/presentation/d/1WsZ3nt0FCCHA5uEdx1yW1UTXqLyHXD6oIELfiUrdEzs/edit"
        },
        {
          title: "Electrical Week 5: Multimeter Basics & Debugging",
          tag: "Stage 4",
          desc: "Using continuity, DC voltage, and resistance modes to isolate shorts, open wires, and CAN faults.",
          url: "https://docs.google.com/presentation/d/1g-zkZ9B6Vk6hBhMnlqIicippdWTJGAew8ZCQEdwwsus/edit"
        }
      ]
    },
    {
      category: "Trainer & Program Planning Decks",
      items: [
        {
          title: "Training Mentor Expectations & Teaching Guide",
          tag: "Trainers",
          desc: "How to mentor hands-on sessions: skill preparation, student pacing, check-offs, and lab engagement.",
          url: "https://docs.google.com/presentation/d/1kGC2ZqFLcbw6_AgxzQ15-mzw-lIffjYXZLaNC5yn5eE/edit"
        },
        {
          title: "971 Training Lead Curriculum Plan",
          tag: "Trainers",
          desc: "Offseason training schedule, project sequence, and subteam lead responsibilities.",
          url: "https://docs.google.com/presentation/d/1cJ59Y3e-JJMlwqJyI50JgiBx9iSlGyjM8tvyrp0BFCA/edit"
        },
        {
          title: "Training Program Structure & Proposal Deck",
          tag: "Trainers",
          desc: "Overview of 101/201/301 training progression, mini-challenges, and offseason readiness.",
          url: "https://docs.google.com/presentation/d/1PzJbrec_qBFu6MhTfty6QugkLDv7xiyvcKO4OzAYytc/edit"
        },
        {
          title: "Middle School Outreach Presentation",
          tag: "Outreach",
          desc: "Introductory presentation on FIRST Robotics and Spartan Robotics for prospective students and outreach demos.",
          url: "https://docs.google.com/presentation/d/1ger5SHnK8UHe08TOo9NMYur2HJGQcdQjhb72jQGKRcM/edit"
        }
      ]
    }
  ],

  trainerDocs: [
    {
      title: "971 Design Constitution",
      tag: "Reference Doc",
      desc: "Foundational Spartan Robotics mechanical design standards, Part Studio rules, and assembly practices.",
      url: "https://docs.google.com/document/d/1GqJcN4TNc5E86K5k8LozfG8a9miWbDxnGQ6GqaklPCQ/edit"
    },
    {
      title: "101 Training Playbook",
      tag: "Trainer Doc",
      desc: "Session-by-session instructor notes and station checklists for running introductory training.",
      url: "https://docs.google.com/document/d/14I7OcKDI1M0k_4V2wCZXXMn-U4hWcxi7mUGVn8I95d0/edit"
    },
    {
      title: "Lab Safety Guidelines Document",
      tag: "Safety Doc",
      desc: "Written shop safety policies and machine operating rules referenced by the annual safety test.",
      url: "https://docs.google.com/document/d/1gEt8mtPTZIhMNp72lSzKbdujfrSYl-U6nnEQNcHvKgA/edit"
    },
    {
      title: "Historical Slideshows & Training Index",
      tag: "Archive Doc",
      desc: "Archive index of past Spartan Robotics training decks and reference material.",
      url: "https://docs.google.com/document/d/1siYRWwLDT6ACWzbtVe0k5q8fpFBcaxhQ_J1PbQgaTYY/edit"
    }
  ]
};
