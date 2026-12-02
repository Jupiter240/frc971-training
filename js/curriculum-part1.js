// Spartan Robotics Team 971 — Training Curriculum Data (Part 1: Stages 1–3)
// Concise, scannable FRCDesign.org style. Zero emojis.

window.TOOL_ICONS = {
  dimension: { name: "Dimension", keybind: "D", icon: "assets/media/nametag/image10.png" },
  midpoint: { name: "Midpoint", keybind: "Shift + M", icon: "assets/media/nametag/image3.png" },
  centerRect: { name: "Center Point Rectangle", keybind: "R", icon: "assets/media/nametag/image19.png" },
  text: { name: "Text", keybind: "Toolbar", icon: "assets/media/nametag/image7.png" },
  extrude: { name: "Extrude", keybind: "Shift + E", icon: "assets/media/nametag/image11.png" },
  shell: { name: "Shell", keybind: "Toolbar", icon: "assets/media/nametag/image9.png" },
  fillet: { name: "Fillet", keybind: "Shift + F", icon: "assets/media/nametag/image12.png" },
  plane: { name: "Offset Plane", keybind: "Toolbar", icon: "assets/media/nametag/image22.png" },
  horizontal: { name: "Horizontal", keybind: "H", icon: "assets/media/nametag/image24.png" },
  vertical: { name: "Vertical", keybind: "V", icon: "assets/media/nametag/image26.png" },
  equals: { name: "Equal", keybind: "E", icon: "assets/media/nametag/image27.png" },
  sheetMetal: { name: "Sheet Metal Model", keybind: "Toolbar", icon: "assets/media/nametag/image44.png" },
  flange: { name: "Flange", keybind: "Toolbar", icon: "assets/media/nametag/image30.png" },
  arc3Pt: { name: "3 Point Arc", keybind: "A", icon: "assets/media/nametag/image34.png" },
  line: { name: "Line", keybind: "L", icon: "assets/media/nametag/image35.png" },
  construction: { name: "Construction", keybind: "Q", icon: "assets/media/nametag/image38.png" },
  point: { name: "Point", keybind: "Shift + S", icon: "assets/media/nametag/image40.png" },
  mirror: { name: "Mirror", keybind: "Toolbar", icon: "assets/media/nametag/image43.png" },
  coincident: { name: "Coincident", keybind: "I", icon: "assets/media/nametag/image46.png" },
  hole: { name: "Hole", keybind: "Toolbar", icon: "assets/media/nametag/image48.png" },
  concentric: { name: "Concentric", keybind: "Shift + O", icon: "assets/media/nametag/image49.png" },
  circle: { name: "Center Point Circle", keybind: "C", icon: "assets/media/nametag/image47.png" },
  fastenedMate: { name: "Fastened Mate", keybind: "M", icon: "assets/media/nametag/image60.png" },
  replicate: { name: "Replicate", keybind: "Toolbar", icon: "assets/media/nametag/image58.png" },
  flatView: { name: "Sheet Metal Flat View", keybind: "Right Panel", icon: "assets/media/nametag/image76.png" },
  holeCallout: { name: "Hole / Thread Callout", keybind: "Drawing Toolbar", icon: "assets/media/nametag/image79.png" }
};

window.CURRICULUM_STAGES_PART1 = [
  {
    id: "stage-1",
    number: 1,
    code: "Stage 1",
    title: "Onboarding & Safety",
    discipline: "onboarding",
    disciplineLabel: "Onboarding",
    estimatedTime: "1 hr",
    summary: "Team structure, lab safety rules, Youth Protection Program (YPP), and the lab tool scavenger hunt.",
    lessons: [
      {
        id: "welcome-to-971",
        type: "lesson",
        title: "Welcome to 971 & 9584",
        subtitle: "Onboarding steps, core subsystems, and training sequence.",
        duration: "15 min",
        discipline: "onboarding",
        steps: [
          {
            id: "welcome-overview",
            title: "Onboarding Checklist",
            body: "- Complete registration at https://www.spartanrobotics.org/join\n- Submit the team safety form\n- Join the 971 Slack workspace (`#2027-training`)",
            videoUrl: "https://www.youtube.com/watch?v=SebMftdHsic",
            videoCaption: "FRC 971 Robot Reveals",
            images: [
              { src: "assets/media/intro/image5.png", caption: "Joining checklist at spartanrobotics.org/join" }
            ]
          },
          {
            id: "welcome-subsystems",
            title: "Subsystems Overview",
            body: "- **CAD & Design**: 2D/3D robot modeling in Onshape.\n- **Manufacturing**: Mill, CNC Router, Lathe, and 3D printing.\n- **Electrical**: Power distribution (PDP/PDH), RoboRIO, crimping, soldering, and CAN wiring.\n- **Software**: Java robot code, WPILib simulation, AdvantageScope, PID control, and autos.\n- **Entrepreneurship**: Team funding, outreach, and operations.",
            images: [
              { src: "assets/media/intro/image42.png", caption: "CAD: Full robot assembly modeled in Onshape" },
              { src: "assets/media/intro/image31.png", caption: "Manufacturing: Mill, CNC Router, and Lathe in the shop" },
              { src: "assets/media/intro/image22.png", caption: "Electrical & Bringup: Robot wiring and subsystem testing" },
              { src: "assets/media/intro/image13.png", caption: "Software: 3D robot simulation in AdvantageScope" }
            ]
          },
          {
            id: "welcome-structure",
            title: "Recommended Pathway",
            body: "1. **Stage 1**: Onboarding, Safety & Lab Scavenger Hunt\n2. **Stage 2**: CAD Basics & Name Tag Project\n3. **Stage 3**: 3D Printing & Shop Machines\n4. **Stage 4**: Electrical Training\n5. **Stage 5**: Gearbox Project & Mini-Challenge\n6. **Stage 6**: Full Robot Design (Prediction Bot & Third Robot)\n7. **Stage 7**: Software Training Track",
            callouts: [
              {
                type: "note",
                title: "Questions & Sign-Offs",
                text: "Reach out to a CAD/Mechanical, Manufacturing, Electrical, or Software lead or mentor in #2027-training."
              }
            ]
          }
        ]
      },
      {
        id: "lab-safety-ypp",
        type: "lesson",
        title: "Lab Safety & YPP",
        subtitle: "Shop rules, active robot protocols, and FIRST Youth Protection guidelines.",
        duration: "15 min",
        discipline: "onboarding",
        steps: [
          {
            id: "safety-core-rules",
            title: "Lab Safety Rules",
            body: "- **Safety Glasses**: Wear ANSI safety glasses at all times in active lab areas.\n- **Shout \"ENABLING!\"**: Always call out \"ENABLING!\" and wait for confirmation before enabling a robot.\n- **Shop Attire**: Closed-toe shoes required. Tie back long hair and remove loose jewelry/drawstrings before using spinning tools.\n- **Machine Clearance**: Only operate machines you have been trained and cleared to use.\n- **Cleanup**: Return all tools and sort hardware at the end of every meeting.",
            images: [
              { src: "assets/media/intro/image9.jpg", caption: "ANSI safety glasses are required in active lab areas" },
              { src: "assets/media/intro/image31.png", caption: "Shop machines require training and sign-off" }
            ]
          },
          {
            id: "ypp-guidelines",
            title: "Youth Protection Program (YPP)",
            body: "- **Never 1-on-1 with an adult**: Always have at least 2 students with 1 mentor, or 2 mentors with 1 student.\n- **Slack DMs & Email**: Never DM or email an adult mentor 1-on-1. Always include another student or mentor in the group thread.\n- **Parent Supervision**: MVLA-approved parent supervisors are required to keep the lab open and run events.",
            callouts: [
              {
                type: "important",
                title: "Rule of Three in Person & Online",
                text: "Every in-person conversation, Slack group DM, or email thread involving an adult mentor must include at least one additional student or mentor."
              }
            ]
          }
        ]
      },
      {
        id: "tool-scavenger-hunt",
        type: "lesson",
        title: "Lab Tool Scavenger Hunt",
        subtitle: "Locate all 8 items in the shop and return them to their home bins.",
        duration: "20 min",
        discipline: "onboarding",
        interactiveWidget: "scavenger-hunt",
        steps: [
          {
            id: "scavenger-instructions",
            title: "Instructions",
            body: "- Split into small groups.\n- Find all 8 items on List V1 or List V2 below.\n- Check off each item with a training lead, then return every item to its exact bin.",
            images: [
              { src: "assets/media/intro/image39.png", caption: "L-key and Red Bondhus T-handle Allen wrenches" },
              { src: "assets/media/intro/image25.png", caption: "Organized lab wire and hardware drawers" }
            ]
          }
        ]
      },
      {
        id: "quiz-safety-onboarding",
        type: "quiz",
        quizId: "quiz-safety-onboarding",
        title: "Practice: Safety & YPP",
        subtitle: "4 questions",
        duration: "5 min",
        discipline: "onboarding"
      }
    ]
  },
  {
    id: "stage-2",
    number: 2,
    code: "Stage 2",
    title: "CAD Fundamentals & Name Tag Project",
    discipline: "cad",
    disciplineLabel: "CAD & Design",
    estimatedTime: "6 hrs",
    summary: "Onshape setup, basic tube and plate modeling, and the 44-step guided Name Tag project.",
    lessons: [
      {
        id: "cad-first-tubes-plates",
        type: "lesson",
        title: "Onshape Setup & First Tube/Plate",
        subtitle: "Set default units to inches, use Search Tools (Alt+C), and model a basic tube and motor plate.",
        duration: "45 min",
        discipline: "cad",
        steps: [
          {
            id: "onshape-units-setup",
            title: "1. Set Units to Inches & Tool Search",
            body: "- Check **Account > Preferences > Units** and set length to **Inches (in)**.\n- Each CAD step lists the required **Tool Icon**, **Name**, and **Keybind**.\n- Press `Alt + C` in Onshape anytime to search for a tool by name.",
            images: [
              { src: "assets/media/nametag/image14.png", caption: "Open Account Preferences" },
              { src: "assets/media/nametag/image20.png", caption: "Set default units to Inches" },
              { src: "assets/media/nametag/image5.png", caption: "Search Tools shortcut" }
            ]
          },
          {
            id: "first-tube-plate-exercise",
            title: "2. Warm-Up: Tube, Motor Plate & Spacer",
            body: "- **Tube**: Sketch a `2\" x 1\"` box tube, extrude, and pattern holes.\n- **Motor Plate**: Sketch a plate, **Fillet** (`Shift + F`) outer corners, and use the **Hole** tool for `.201 in` `#10-32` clearance holes.\n- **1\" Spacer**: Sketch concentric circles and extrude `1.0 in`.\n- **Assembly**: Insert a motor from **MKCad**, mate parts with **Fastened Mate** (`M`), and add bolts + the 971 `10-32 Lock Nut` (`Spartan Robotics > Parts Library > Fasteners`).",
            tools: ["centerRect", "dimension", "extrude", "fillet", "hole", "fastenedMate"]
          }
        ]
      },
      {
        id: "nametag-phase-1",
        type: "lesson",
        title: "Name Tag Phase 1: 3D Printed Enclosure",
        subtitle: "Steps 1–6: Document creation, 4\"x2\" sketch, 1.3\" extrude, 1/8\" shell, Intersect cutout, and 1/16\" fillet.",
        duration: "45 min",
        discipline: "cad",
        steps: [
          {
            id: "nt-overview",
            title: "Project Overview",
            body: "Design a wearable LED name tag with 5 components:\n- 3D Printed Name Enclosure\n- Tapped Spacers\n- Sheet Metal Backing Plate\n- String Holes\n- `#10-32` Bolts",
            images: [
              { src: "assets/media/nametag/image15.png", caption: "Completed Name Tag assembly (front view)" },
              { src: "assets/media/nametag/image37.png", caption: "Sheet metal backing plate and tapped spacers" }
            ]
          },
          {
            id: "nt-step-1",
            title: "Step 1: Create Your Onshape Document",
            body: "- Open `Spartan Robotics > 2026 Offseason > CAD Course`.\n- Create a folder with your name (`First Last`).\n- Create a document named `Day 1 and Level 1`.",
            images: [
              { src: "assets/media/nametag/image2.png", caption: "Create folder and 'Day 1 and Level 1' document" }
            ]
          },
          {
            id: "nt-step-2",
            title: "Step 2: Sketch Rectangle & Name",
            body: "- Start a sketch on the **Front Plane**.\n- Draw a **Center Point Rectangle** (`R`) centered on the origin: **Length `4 in`**, **Height `2 in`**.\n- Add your name with **Text**, dimension (`D`), and center it using **Midpoint** (`Shift + M`).",
            videoUrl: "https://drive.google.com/file/d/1wbn8RSUD4hR5fzGQfijSnkWkbrYoXkVs/view",
            videoCaption: "Step 2 Video: Sketching the 4\" x 2\" box and text",
            tools: ["dimension", "midpoint", "centerRect", "text"],
            images: [
              { src: "assets/media/nametag/image4.jpg", caption: "4 in x 2 in centered rectangle with name text" }
            ]
          },
          {
            id: "nt-step-3",
            title: "Step 3: Extrude Solid Block",
            body: "- Select the **entire sketch** (both rectangle and letters) so it extrudes as a solid block.\n- **Depth**: `1.3 in`.\n- Flip the arrow to extrude **backwards**.",
            videoUrl: "https://drive.google.com/file/d/1pLgTRGL9LrWTRoXHCNLSKs1HK99SJxBH/view",
            videoCaption: "Step 3 Video: Extruding 1.3 in backwards",
            tools: ["extrude"],
            images: [
              { src: "assets/media/nametag/image28.png", caption: "Extrude Solid -> New from Sketch 1" }
            ]
          },
          {
            id: "nt-step-4",
            title: "Step 4: Shell the Enclosure",
            body: "- Select the **back face** and **bottom face**.\n- Set **Shell thickness** to `1/8 in` (`0.125 in`).",
            tools: ["shell"],
            callouts: [
              {
                type: "warning",
                title: "Check Shell Side",
                text: "Shell the backside of the part (opposite your Front sketch plane), not the front face."
              }
            ],
            images: [
              { src: "assets/media/nametag/image29.png", caption: "Shell back and bottom faces at 0.125 in thickness" }
            ]
          },
          {
            id: "nt-step-5",
            title: "Step 5: Cut Name with Extrude Intersect",
            body: "- Unhide **Sketch 1** in the Feature Tree and view the **Front** plane.\n- Open **Extrude** (`Shift + E`) and select **Intersect**.\n- Click the outer rectangle region (everything *except* the text) to cut out the name while keeping inner letter islands.",
            tools: ["extrude"],
            images: [
              { src: "assets/media/nametag/image17.gif", caption: "Extrude Intersect removes the letters cleanly" },
              { src: "assets/media/nametag/image13.png", caption: "Unhide Enclosure Sketch in the Feature Tree" }
            ]
          },
          {
            id: "nt-step-6",
            title: "Step 6: Fillet Edges & Name Features",
            body: "- Use **Fillet** (`Shift + F`) with radius `1/16 in` (`0.0625 in`).\n- Select outer faces **except** the text faces.\n- Rename all features in your Feature Tree and group them into folders.",
            tools: ["fillet"],
            callouts: [
              {
                type: "quiz",
                title: "Quick Check: What is wrong with the middle screenshot below?",
                text: "The features aren't named. Always rename features and group related steps into folders."
              }
            ],
            images: [
              { src: "assets/media/nametag/image16.png", caption: "1/16 in fillet on outer walls (avoid text)" },
              { src: "assets/media/nametag/image21.png", caption: "Incorrect: Unnamed features" },
              { src: "assets/media/nametag/image25.png", caption: "Correct: Named features in folders" }
            ]
          }
        ]
      },
      {
        id: "nametag-phase-2",
        type: "lesson",
        title: "Name Tag Phase 2: Sheet Metal & Spacers",
        subtitle: "Steps 7–17: Offset plane, sheet metal model, flange, button slot, .201\" holes, and .159\" tapped spacers.",
        duration: "50 min",
        discipline: "cad",
        steps: [
          {
            id: "nt-step-7",
            title: "Step 7: Offset Plane",
            body: "- Use **Plane** to create an offset plane `1.3 in` behind the **Front** plane (flush with the back of the enclosure).",
            videoUrl: "https://drive.google.com/file/d/1_dwEcEQVybOFOmSrS5QZ3vaknbnDgAFQ/view",
            videoCaption: "Step 7 Video: Offset plane",
            tools: ["plane"],
            images: [
              { src: "assets/media/nametag/image33.jpg", caption: "Plane 1 offset at the back of the enclosure" }
            ]
          },
          {
            id: "nt-step-8",
            title: "Step 8: Sketch the Backplate",
            body: "- Sketch a **Center Point Rectangle** (`R`) on the offset plane.\n- Hover over the origin and move straight down before clicking to infer a **Vertical** (`V`) constraint.\n- Constrain and dimension (`D`) to match the enclosure back.",
            videoUrl: "https://drive.google.com/file/d/1GZPhi4KBMbKtHPZXm1DpM_iwN2W1ofDt/view",
            videoCaption: "Step 8 Video: Backplate sketch",
            tools: ["centerRect", "horizontal", "equals", "dimension", "vertical"],
            images: [
              { src: "assets/media/nametag/image18.jpg", caption: "Enclosure back plane ready for the backplate sketch" }
            ]
          },
          {
            id: "nt-step-9-10",
            title: "Steps 9 & 10: Sheet Metal Model & Bottom Flange",
            body: "- **Step 9**: Click **Sheet Metal Model**, select **Thicken**, and pick your backplate sketch.\n- **Step 10**: Click **Flange** and select the bottom edge of the plate to bend a bottom lip under the enclosure.",
            tools: ["sheetMetal", "flange"],
            images: [
              { src: "assets/media/nametag/image41.png", caption: "Step 9: Sheet Metal Thicken" },
              { src: "assets/media/nametag/image39.png", caption: "Step 10: Bottom Flange" }
            ]
          },
          {
            id: "nt-step-11-12",
            title: "Steps 11 & 12: Button Cutout",
            body: "- **Step 11**: Sketch the button slot on the backplate using **Line** (`L`) and **3 Point Arc** (`A`).\n- **Step 12**: **Extrude** (`Shift + E`) -> **Remove** with end condition set to **Up to next**.",
            videoUrl: "https://drive.google.com/file/d/19IX62sscoJShr-qMqzBH8auApglXr7mP/view",
            videoCaption: "Step 11 Video: Button cutout sketch",
            tools: ["arc3Pt", "line", "dimension", "extrude"],
            images: [
              { src: "assets/media/nametag/image32.jpg", caption: "Sheet metal backplate with bottom flange" },
              { src: "assets/media/nametag/image52.png", caption: "Step 12: Extrude Remove (Up to next)" }
            ]
          },
          {
            id: "nt-step-13-15",
            title: "Steps 13–15: Mirrored Hole Points & .201\" Holes",
            body: "- **Step 13**: Sketch a vertical **Construction** (`Q`) midline on the top face, place 2 points on the left (inner = string hole, outer = spacer hole), and **Mirror** across the midline.\n- **Step 14**: Create two **Hole** features at `.201 in` diameter (`#10-32` clearance fit):\n  - **String holes (inner)**: `Up to next`\n  - **Spacer holes (outer)**: `Through all`\n- **Step 15**: Click **Finish Sheet Metal Model**.",
            videoUrl: "https://drive.google.com/file/d/1RSHVBiY9Ky0lcomUrsXue7aCx8-3vBWP/view",
            videoCaption: "Step 13 Video: Construction midline and Mirror",
            tools: ["line", "construction", "point", "mirror", "coincident", "hole"],
            callouts: [
              {
                type: "important",
                title: "Standard 971 Clearance Hole",
                text: "0.201 in is the standard clearance hole diameter for a #10-32 bolt."
              }
            ],
            images: [
              { src: "assets/media/nametag/image51.png", caption: "Step 13: Mirrored hole points on top face" },
              { src: "assets/media/nametag/image75.png", caption: "Steps 14–15: .201 in holes & Finish Sheet Metal Model" }
            ]
          },
          {
            id: "nt-step-16-17",
            title: "Steps 16 & 17: Tapped Spacer (.159\" ID)",
            body: "- **Step 16**: Sketch two **Circles** (`C`) aligned with the spacer hole using **Concentric** (`Shift + O`). Set inner diameter to `.159 in` (`#10-32` tap drill size).\n- **Step 17**: **Extrude** (`Shift + E`) the spacer and verify all parts/features in the Part Studio are named.",
            videoUrl: "https://drive.google.com/file/d/13Bq31DsXs1ri14rHrFzgp2qiB1WfCt6a/view",
            videoCaption: "Step 17 Video: Extruding the spacer",
            tools: ["concentric", "circle", "dimension", "extrude"],
            images: [
              { src: "assets/media/nametag/image54.png", caption: "Step 16: .159 in inner tap diameter & .375 in OD" },
              { src: "assets/media/nametag/image53.jpg", caption: "Step 17: Spacer sketch & top holes in Part Studio" },
              { src: "assets/media/nametag/image56.png", caption: "Named Part Studio feature tree" }
            ]
          }
        ]
      },
      {
        id: "nametag-phase-3",
        type: "lesson",
        title: "Name Tag Phase 3: Assembly & Replicate",
        subtitle: "Steps 18–24: Insert Part Studio, Fix backplate, Fastened Mate, and Replicate spacers and bolts.",
        duration: "30 min",
        discipline: "cad",
        steps: [
          {
            id: "nt-step-18-19",
            title: "Steps 18 & 19: Insert Parts & Fix Backplate",
            body: "- **Step 18**: Switch to the **Assembly** tab and **Insert** your Part Studio.\n- **Step 19**: Right-click the sheet metal backplate and select **Fix**.",
            videoUrl: "https://drive.google.com/file/d/1zaID-tvrhAlWQswzHeL6uiF5K6cq5Sf3/view",
            videoCaption: "Step 18 Video: Inserting parts into Assembly",
            images: [
              { src: "assets/media/nametag/image57.jpg", caption: "Step 18: Switch to Assembly tab from Part Studio" },
              { src: "assets/media/nametag/image71.png", caption: "Step 19: Right-click backplate and select Fix" }
            ]
          },
          {
            id: "nt-step-20-22",
            title: "Steps 20–22: Mate & Replicate Spacers and 3D Print",
            body: "- **Step 20**: Press `Y` over the 3D print to hide it, then use **Fastened Mate** (`M`) to attach the spacer to the backplate hole.\n- **Step 21**: Use **Replicate** to duplicate the spacer across the remaining mounting holes.\n- **Step 22**: Unhide the 3D print (`Shift + Y`) and **Fastened Mate** (`M`) it onto the spacers.",
            videoUrl: "https://drive.google.com/file/d/1aUz1nbrmxnxzd1NTRl_9gStLCXoVMYUL/view",
            videoCaption: "Step 20 Video: Fastened Mate on spacer",
            tools: ["fastenedMate", "replicate"],
            images: [
              { src: "assets/media/nametag/image59.jpg", caption: "Step 20: First spacer fastened to backplate" },
              { src: "assets/media/nametag/image37.png", caption: "Step 21: Replicated spacers on backplate" },
              { src: "assets/media/nametag/image63.png", caption: "Step 22: Mate connector on spacer top face" }
            ]
          },
          {
            id: "nt-step-23-24",
            title: "Steps 23 & 24: Insert & Replicate Bolts",
            body: "- **Step 23**: Insert and mate a `#10-32` bolt into one corner hole.\n- **Step 24**: Open **Replicate**, switch to **Match individual edges**, and pick only the 3 remaining bolt holes (so bolts don't populate into the string holes).",
            videoUrl: "https://drive.google.com/file/d/1u-4WrJlrapRhnlLjji62sqT1EoCaKzNJ/view",
            videoCaption: "Step 24 Video: Replicating bolts with Match individual edges",
            tools: ["replicate"],
            images: [
              { src: "assets/media/nametag/image66.gif", caption: "Step 23: Insert #10-32 bolt" },
              { src: "assets/media/nametag/image68.jpg", caption: "Position first corner bolt with Fastened Mate" },
              { src: "assets/media/nametag/image80.png", caption: "Step 24: Select 'Match individual edges'" }
            ]
          }
        ]
      },
      {
        id: "nametag-phase-4-5",
        type: "lesson",
        title: "Name Tag Phases 4 & 5: Drawings & 3D Printing",
        subtitle: "Steps 25–44: Part drawings, CAD approval form, and slicing in Bambu Studio.",
        duration: "45 min",
        discipline: "cad",
        steps: [
          {
            id: "nt-step-25-29",
            title: "Steps 25–29: 3D Print Isometric Drawing",
            body: "- Right-click the 3D printed part -> **Create Drawing** using the **971 Template**.\n- Place **1 Isometric view** (no dimensions needed for 3D prints).\n- Adjust scale in **Sheet properties** and place the tab inside a `Drawings` folder.",
            images: [
              { src: "assets/media/nametag/image95.png", caption: "Select 971 Drawing Template" },
              { src: "assets/media/nametag/image78.png", caption: "Single Isometric view for 3D print" },
              { src: "assets/media/nametag/image74.png", caption: "Organize into Drawings folder" }
            ]
          },
          {
            id: "nt-step-30-34",
            title: "Steps 30–34: Sheet Metal Flat View Drawing",
            body: "- Open the right-side **Sheet Metal Table and Flat View**, right-click the flat pattern -> **Create Drawing**.\n- Keep **Isometric, Top, and Side** views.\n- Dimension (`D`) key lengths/widths (never dimension the Isometric view) and add **Hole/Thread Callouts** (`2x`, `4x`).",
            videoUrl: "https://drive.google.com/file/d/1eYfQ_SdZb0-gmHTJ5NEj78cS8K9gU8Ud/view",
            videoCaption: "Step 33 Video: Dimensioning the sheet metal drawing",
            tools: ["flatView", "dimension", "holeCallout"],
            images: [
              { src: "assets/media/nametag/image126.png", caption: "Create drawing of Flat Pattern" },
              { src: "assets/media/nametag/image84.jpg", caption: "Place flat & isometric views on 971 template" },
              { src: "assets/media/nametag/image82.jpg", caption: "Dimension orthographic views (never isometric)" }
            ]
          },
          {
            id: "nt-step-35-38",
            title: "Steps 35–38: Spacer Drawing & CAD Approval",
            body: "- Press `Shift + T` to make outer parts transparent, right-click the spacer -> **Create Drawing** (Isometric, Bottom, Side views), and dimension (`D`).\n- Submit your completed CAD for approval before manufacturing: https://docs.google.com/forms/d/e/1FAIpQLSeyHEPa4Z1Wr5meGT8fwFxfDfCjwjU4_a3d1d20Cwh8IAdOWg/viewform",
            videoUrl: "https://drive.google.com/file/d/1oZVjtFR4Yr_z-1oDD7PqyXsAIriyCLv0/view",
            videoCaption: "Step 37 Video: Spacer drawing",
            images: [
              { src: "assets/media/nametag/image91.jpg", caption: "Spacer orthographic and isometric views" },
              { src: "assets/media/nametag/image85.png", caption: "All 3 drawings organized in Drawings folder" }
            ]
          },
          {
            id: "nt-step-39-44",
            title: "Steps 39–44: Export STL & Slice in Bambu Studio",
            body: "- Install **Bambu Studio** and select the **Bambu Lab P1S** printer.\n- In Onshape, right-click the enclosure -> **Export** as **STL**.\n- Open the STL in Bambu Studio, orient flat on the plate (no supports needed), and check in with a 3DP lead to print.",
            videoUrl: "https://drive.google.com/file/d/1RhhQlA6fkBYgHlqJf0_yL6zhKfRDvsMu/view",
            videoCaption: "Step 43 Video: Slicing in Bambu Studio",
            images: [
              { src: "assets/media/nametag/image141.png", caption: "Export enclosure from Part Studio" },
              { src: "assets/media/nametag/image114.png", caption: "STL export settings" },
              { src: "assets/media/nametag/image89.jpg", caption: "Bambu Studio preview" }
            ]
          }
        ]
      },
      {
        id: "quiz-nametag-cad",
        type: "quiz",
        quizId: "quiz-nametag-cad",
        title: "Practice: Onshape & Hole Sizes",
        subtitle: "5 questions",
        duration: "5 min",
        discipline: "cad"
      }
    ]
  },
  {
    id: "stage-3",
    number: 3,
    code: "Stage 3",
    title: "3D Printing & Manufacturing",
    discipline: "manufacturing",
    disciplineLabel: "Manufacturing",
    estimatedTime: "4 hrs",
    summary: "Bambu Lab P1S workflow, print selection (Yes vs. No), troubleshooting, and shop machine trainings.",
    lessons: [
      {
        id: "3d-printer-training",
        type: "lesson",
        title: "3D Printer Training (Bambu P1S)",
        subtitle: "Bambu Studio login, what to print vs. machine, and fixing adhesion or wet filament.",
        duration: "30 min",
        discipline: "manufacturing",
        interactiveWidget: "print-flashcards",
        steps: [
          {
            id: "3dp-setup",
            title: "1. Bambu Studio Setup & Login",
            body: "- Download **Bambu Studio** for macOS or Windows.\n- Click **Login / Register** in Bambu Studio and sign in using the shared team credentials pinned in `#bambu-printer` on Slack.",
            callouts: [
              {
                type: "note",
                title: "Shared Lab Printer Login",
                text: "Check the pinned message in #bambu-printer on the team Slack workspace for the current Bambu Lab P1S login credentials."
              }
            ],
            images: [
              { src: "assets/media/printing3d/image7.png", caption: "Download Bambu Studio" },
              { src: "assets/media/printing3d/image16.png", caption: "Click Login/Register in Bambu Studio" }
            ]
          },
          {
            id: "3dp-yes-vs-no",
            title: "2. What Should vs. Shouldn't Be 3D Printed",
            body: "- **YES (Print)**: Complex 3D geometries, contoured camera/sensor mounts, custom pulleys, and molded rollers.\n- **NO (Do Not Print)**: High-load metal gears (use **COTS steel/aluminum gears**), simple round spacers (use the **Lathe**), flat structural plates (use the **CNC Router**), or high-load bearing blocks.",
            images: [
              { src: "assets/media/printing3d/image14.png", caption: "YES: Contoured 3D camera mount" },
              { src: "assets/media/printing3d/image22.png", caption: "YES: Custom 3D-printed pulleys & rollers" },
              { src: "assets/media/printing3d/image15.png", caption: "NO: High-load drivetrain gears (use COTS metal)" },
              { src: "assets/media/printing3d/image10.png", caption: "NO: High-load hex shaft bearing block (machine metal)" }
            ]
          },
          {
            id: "3dp-troubleshooting",
            title: "3. Troubleshooting: Bed Adhesion & Wet Filament",
            body: "- **Bad Bed Adhesion**: Glue the bed, wash plates with warm water and dish soap, dry filament, and check plate alignment.\n- **Wet Prints (Stringing/Rough Walls)**: Dry filament in the dryer and keep the printer door closed.",
            images: [
              { src: "assets/media/printing3d/image11.png", caption: "Warping from poor bed adhesion" },
              { src: "assets/media/printing3d/image19.png", caption: "Dry vs. wet filament surface quality" },
              { src: "assets/media/printing3d/image12.png", caption: "Brass wire brushes for nozzle & support cleanup" }
            ]
          }
        ]
      },
      {
        id: "mfg-level1-level2-tools",
        type: "lesson",
        title: "Level 1 & Level 2 Shop Tools",
        subtitle: "Hand tools, calipers, tapping, bandsaw, drill press, belt sander, and arbor press.",
        duration: "45 min",
        discipline: "manufacturing",
        steps: [
          {
            id: "mfg-level-1",
            title: "Level 1 Tools (Hand & Portable Tools)",
            body: "- **Fasteners**: Red Bondhus Allen keys = Imperial (SAE), Blue = Metric. `3/8\"` wrench fits `#10-32` Nyloc nuts.\n- **Measurement**: Dial/digital calipers (`.001 in` precision) and layout tools.\n- **Drilling & Tapping**: Cordless hand drills, `#10-32` tapping with cutting fluid, and deburring all cut edges.",
            videoSlotNote: "Attach the Level 1 Tool Training video via Add Video in the top bar."
          },
          {
            id: "mfg-level-2",
            title: "Level 2 Tools (Stationary Power Tools)",
            body: "- **Bandsaw**: Clamp box tubing securely; keep fingers outside the blade guard.\n- **Drill Press**: Always clamp workpieces in a vise (never hold small plates by hand).\n- **Belt/Disc Sander**: Sand aluminum/plastics only on the downward-moving side of the disc.\n- **Arbor Press**: Press `1.125 in` OD flanged bearings squarely into plates.",
            videoSlotNote: "Attach the Level 2 Stationary Tools video via Add Video in the top bar."
          }
        ]
      },
      {
        id: "mfg-lathe-router-mill",
        type: "lesson",
        title: "Lathe, CNC Router, Mill & Laser Cutter",
        subtitle: "Turning spacers and hex shafts, routing plates, milling tubes, and laser cutting.",
        duration: "60 min",
        discipline: "manufacturing",
        steps: [
          {
            id: "mfg-lathe",
            title: "Lathe (Levels 1–3)",
            body: "- **Safety Rule**: Never leave the chuck key in the chuck. Never wear gloves on rotating machinery.\n- **Level 1–2**: Facing stock, center-drilling, drilling `.201\"` or `.159\"` bores, and parting spacers to length.\n- **Level 3**: Turning shaft shoulders and cutting snap-ring grooves on Hex/ThunderHex shafts.",
            videoSlotNote: "Attach the Lathe training video via Add Video in the top bar.",
            images: [
              { src: "assets/media/intro/image38.png", caption: "Lathe-turned aluminum spacers" }
            ]
          },
          {
            id: "mfg-router-mill-laser",
            title: "CNC Router, Mill & Laser Cutter",
            body: "- **CNC Router**: Cuts aluminum and polycarbonate plates. Progression badges: *Knows How* -> *Supervised* -> *Unsupervised*.\n- **Mill**: Hole patterns, bearing bores, and lightening pockets in `1x1` and `2x1` box tubing.\n- **Laser Cutter**: Prototyping in wood, Delrin, and acrylic (never cut PVC/vinyl or polycarbonate).",
            videoSlotNote: "Attach the CNC Router / Mill training video via Add Video in the top bar.",
            images: [
              { src: "assets/media/intro/image31.png", caption: "Mill, CNC Router, and Lathe" },
              { src: "assets/media/intro/image40.png", caption: "Router-cut aluminum plates" }
            ]
          }
        ]
      },
      {
        id: "quiz-3dp-manufacturing",
        type: "quiz",
        quizId: "quiz-3dp-manufacturing",
        title: "Practice: 3DP & Shop Machines",
        subtitle: "4 questions",
        duration: "5 min",
        discipline: "manufacturing"
      }
    ]
  }
];
