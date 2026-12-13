// Complete Engineering Essentials Final Prep Dataset
// 9 Topics | 72 Questions (8 per topic) | Study Guides | 36 Flashcards

const TOPICS = [
  {
    id: 'design-process',
    name: 'Engineering Design Process',
    shortName: 'Design Process',
    badge: 'Unit 1',
    summary: '6-step PLTW cycle, criteria vs. constraints, design briefs, decision matrices, and iteration.',
    formulas: [
      { expr: '6 Steps', desc: 'Define -> Generate -> Develop -> Construct/Test -> Evaluate -> Present' },
      { expr: 'Criteria', desc: 'Measurable goals/requirements the solution should meet' },
      { expr: 'Constraints', desc: 'Hard limits (budget, time, materials, size, safety)' }
    ],
    keyPoints: [
      'The Engineering Design Process is iterative (cyclic) — engineers loop back to earlier steps whenever testing reveals a flaw.',
      'A Design Brief documents the client, target consumer, designer, problem statement, design statement, criteria, and constraints.',
      'Brainstorming rules: defer judgment, aim for quantity, welcome wild ideas, and build on others\' ideas.',
      'A Decision Matrix objectively scores multiple candidate concepts against criteria (often weighted) so the best design is chosen with evidence, not guesswork.',
      'A prototype is a working, testable model built to collect performance data before final production.'
    ],
    examTrap: 'Exam Trap: Don\'t confuse Criteria with Constraints! Criteria are desired performance targets ("weighs under 2 lb" or "easy to assemble"), while Constraints are strict boundaries you cannot break ("max budget $25", "due Friday", "PLA only").'
  },
  {
    id: 'dial-caliper',
    name: 'Dial Caliper',
    shortName: 'Dial Caliper',
    badge: 'Measurement',
    summary: 'Parts, 4 measurement types, reading to 0.001", zeroing, accuracy vs. precision, and tolerance.',
    formulas: [
      { expr: 'Reading = In + 0.1" + 0.001"', desc: 'Whole inches (beam) + Tenths (beam) + Thousandths (dial)' },
      { expr: '1 Dial Rev = 0.100"', desc: '100 ticks around dial -> each tick = 0.001"' },
      { expr: 'Tolerance = Max - Min', desc: 'e.g., 1.250" +/- 0.005" -> 1.245" to 1.255" (tol = 0.010")' }
    ],
    keyPoints: [
      'Four measurement types: Outside Jaws (outer diameter/thickness), Inside Jaws (inner diameter/slot width), Depth Rod (hole depth), and Step Faces (step height).',
      'Always wipe the jaws clean, close them gently, and rotate the dial bezel to align the needle with 0 before measuring.',
      'Accuracy = how close a measurement is to the true value. Precision = how closely repeated measurements agree with each other.',
      'When the dial needle is near 95–99 (just before 0), the beam slider edge looks very close to the next tenth mark — do NOT count that next tenth yet!'
    ],
    examTrap: 'Exam Trap: If the slider is just barely shy of the 5 mark past 1" and the dial needle points to 96, the reading is 1.496", NOT 1.596". Always check whether the needle has passed 0!'
  },
  {
    id: 'gear-ratios',
    name: 'Gear Ratios',
    shortName: 'Gear Ratios',
    badge: 'Mechanisms',
    summary: 'Driven/driver ratios, speed vs. torque tradeoff, direction of rotation, idler gears, and compound trains.',
    formulas: [
      { expr: 'GR = N_out / N_in', desc: 'Driven teeth divided by Driver teeth (also d_out / d_in)' },
      { expr: 'GR = w_in / w_out', desc: 'Input speed (RPM) / Output speed (RPM)' },
      { expr: 'GR = T_out / T_in', desc: 'Output torque / Input torque' },
      { expr: 'GR_total = GR_1 x GR_2', desc: 'Compound gear train (two gears locked on same shaft)' }
    ],
    keyPoints: [
      'Small driver -> Large driven (GR > 1): output spins SLOWER with MORE torque (great for climbing or lifting).',
      'Large driver -> Small driven (GR < 1): output spins FASTER with LESS torque (great for high-speed fans or wheels).',
      'Two meshing external gears always rotate in OPPOSITE directions. An odd number of gears in a simple train means input & output rotate the SAME direction.',
      'An Idler Gear sits between driver and driven: it reverses output direction and bridges distance, but does NOT change the overall gear ratio.',
      'In a compound gear train, two gears fixed on the same intermediate shaft rotate at the exact same RPM and direction.'
    ],
    examTrap: 'Exam Trap: Always put DRIVEN (output) on top and DRIVER (input) on the bottom: GR = Out / In. And remember — an idler gear\'s tooth count cancels out!'
  },
  {
    id: 'levers',
    name: 'Levers',
    shortName: 'Levers',
    badge: 'Simple Machines',
    summary: '1st, 2nd, and 3rd class levers (FLE 123), effort & resistance arms, IMA, and static equilibrium.',
    formulas: [
      { expr: 'FLE 1-2-3', desc: 'Middle component: 1st = Fulcrum, 2nd = Load, 3rd = Effort' },
      { expr: 'IMA = d_e / d_r', desc: 'Effort arm (fulcrum->effort) / Resistance arm (fulcrum->load)' },
      { expr: 'F_e x d_e = F_r x d_r', desc: 'Static equilibrium (balanced moments/torques)' }
    ],
    keyPoints: [
      '1st Class (Fulcrum in middle): seesaw, crowbar, scissors, pliers. Can multiply force (IMA > 1), speed (IMA < 1), or equal (IMA = 1); reverses force direction.',
      '2nd Class (Load in middle): wheelbarrow, nutcracker, bottle opener. Effort arm is ALWAYS longer than resistance arm -> IMA is ALWAYS > 1.',
      '3rd Class (Effort in middle): tweezers, broom, fishing rod, human forearm. Effort arm is ALWAYS shorter than resistance arm -> IMA is ALWAYS < 1 (increases speed & range of motion).',
      'Both d_e and d_r are ALWAYS measured from the fulcrum — never from the load to the effort!'
    ],
    examTrap: 'Exam Trap: In 2nd and 3rd class levers, students often use the distance between the load and effort instead of measuring BOTH distances all the way back to the fulcrum.'
  },
  {
    id: 'isometric-sketches',
    name: 'Isometric Sketches',
    shortName: 'Isometric Sketches',
    badge: 'Technical Drawing',
    summary: '30° receding axes, isometric vs. orthographic multiview, best front view, line types, and shading.',
    formulas: [
      { expr: '30° / 90° / 30°', desc: 'Receding axes sit 30° above horizontal (120° apart)' },
      { expr: 'Glass Box Views', desc: 'Top sits above Front; Right Side sits right of Front' }
    ],
    keyPoints: [
      'Isometric drawings are 3D pictorial sketches with equal scale along height (vertical), width (30° left/right), and depth (30° left/right).',
      'Orthographic (multiview) projections show true 2D shapes and dimensions from Front, Top, and Right Side views — no foreshortening.',
      'Best Front View rule: shows the longest dimension, most descriptive contour/shape, and the fewest hidden lines.',
      'Line types: Object/Visible = thick solid; Hidden = short dashed; Center = long-short-long dash; Construction = very thin light guidelines.',
      'Circles drawn on isometric faces appear as ellipses. Tonal shading (lightest top, medium front, darkest side) adds 3D realism.'
    ],
    examTrap: 'Exam Trap: Isometric axes are 30° above horizontal (120° between axes) — NOT 45°! (45° is used in cabinet/cavalier oblique sketches.)'
  },
  {
    id: 'tinkercad',
    name: '3D Printing & Tinkercad',
    shortName: '3D Print & Tinkercad',
    badge: 'CAD & Sim',
    summary: 'Tinkercad 3D solid/hole/group workflow, STL -> Slicer -> G-code, infill/supports, and Tinkercad Circuits.',
    formulas: [
      { expr: 'CAD -> .STL -> Slicer -> .gcode', desc: 'Standard FDM 3D printing pipeline' },
      { expr: 'Overhang > 45°', desc: 'Usually requires removable support structures' }
    ],
    keyPoints: [
      'In Tinkercad 3D: turn any shape into a Hole and Group (Ctrl+G) with a Solid to subtract/cut material. Use Align (L) to center shapes precisely and Workplane (W) to sketch on any face.',
      'FDM (Fused Deposition Modeling) melts thermoplastic filament (commonly PLA at ~200°C) and deposits it layer by layer.',
      'Slicer settings: Infill % controls internal strength vs. material/time; Layer Height trades surface smoothness vs. print speed; Brim/Raft helps bed adhesion.',
      'In Tinkercad Circuits: wire components on a virtual breadboard, click Start Simulation, use the virtual multimeter, and test micro:bit code safely before building on real hardware.'
    ],
    examTrap: 'Exam Trap: A 3D printer cannot directly print an .STL file — the .STL mesh must first be processed by a SLICER into layer-by-layer .gcode instructions.'
  },
  {
    id: 'circuits',
    name: 'Electrical Circuits',
    shortName: 'Electrical Circuits',
    badge: 'Electronics',
    summary: 'Ohm\'s Law, electrical power, series vs. parallel rules, breadboards, LEDs, and open/short circuits.',
    formulas: [
      { expr: 'V = I x R', desc: 'Ohm\'s Law: Voltage (V) = Current (A) x Resistance (Ohms)' },
      { expr: 'P = V x I', desc: 'Electrical Power in Watts (W)' },
      { expr: 'Series: R_t = R_1 + R_2', desc: 'Same current everywhere; voltages add up' },
      { expr: 'Parallel: 1/R_t = 1/R_1 + 1/R_2', desc: 'Same voltage on each branch; R_t < smallest resistor' }
    ],
    keyPoints: [
      'Series circuit: one path for current. If one bulb/wire opens, everything shuts off. Total resistance increases as you add resistors.',
      'Parallel circuit: multiple branches. Each branch gets full source voltage. Adding parallel branches DECREASES total resistance and increases total current.',
      'Breadboards: +/- power rails run lengthwise along the edges; inner terminal rows (a–e and f–j) are connected in 5-hole groups split by the center trench.',
      'LEDs are polarized: Anode (+, longer leg) goes toward positive; Cathode (-, shorter leg / flat edge) goes toward ground. Always use a current-limiting resistor!',
      'Short circuit: an unintended near-zero resistance path directly from + to -, causing dangerously high current and heat.'
    ],
    examTrap: 'Exam Trap: Adding a resistor in PARALLEL makes total resistance GO DOWN, not up — because you opened another lane for current to flow!'
  },
  {
    id: 'microbits-motors',
    name: 'micro:bits and Motors',
    shortName: 'micro:bits & Motors',
    badge: 'Embedded',
    summary: 'micro:bit inputs/outputs, MakeCode events, PWM, DC vs. servo motors, motor drivers, and common ground.',
    formulas: [
      { expr: 'Digital: 0 or 1', desc: 'LOW (0V) or HIGH (3V) on pins P0, P1, P2' },
      { expr: 'Analog/PWM: 0 - 1023', desc: 'Controls LED brightness or motor speed' },
      { expr: 'Servo: 0° - 180°', desc: '3 wires: Power (Red), GND (Brown/Blk), Signal (Org/Yel)' }
    ],
    keyPoints: [
      'micro:bit inputs: Buttons A & B, accelerometer (shake/tilt), light sensor, temperature sensor, compass, touch logo (v2), pins P0/P1/P2.',
      'micro:bit outputs: 5x5 LED matrix, pins P0/P1/P2, speaker (v2), radio/Bluetooth.',
      'DC motors spin continuously (speed via PWM, direction via H-bridge/motor driver). Standard servo motors move to exact angles (0°–180°) via a PWM signal.',
      'Never power a DC motor directly from a micro:bit signal pin — GPIO pins only supply a few milliamps at 3V and can be damaged. Use an external battery pack + motor driver.',
      'Common Ground: when using an external battery for motors/servos, connect the battery GND to the micro:bit GND so the control signal has a shared 0V reference.'
    ],
    examTrap: 'Exam Trap: If a servo or motor driver has its own battery pack and doesn\'t respond to micro:bit code, the #1 cause is a missing COMMON GROUND (GND) wire between the micro:bit and the external power supply.'
  },
  {
    id: 'mechanical-advantage',
    name: 'Mechanical Advantage',
    shortName: 'Mech. Advantage',
    badge: 'Physics',
    summary: 'IMA vs. AMA, efficiency, work, simple machine formulas (ramp, pulley, wheel & axle, wedge, screw), and compound machines.',
    formulas: [
      { expr: 'IMA = d_e / d_r', desc: 'Ideal MA (distances, ignores friction)' },
      { expr: 'AMA = F_r / F_e', desc: 'Actual MA (real measured forces, includes friction)' },
      { expr: 'Eff = (AMA / IMA) x 100%', desc: 'Efficiency is always <= 100% due to friction' },
      { expr: 'W = F x d', desc: 'Work (Joules or ft-lb); machines trade force for distance' },
      { expr: 'MA_total = MA_1 x MA_2', desc: 'Compound machines multiply their individual MAs' }
    ],
    keyPoints: [
      'Because of friction, AMA is always LESS than IMA in real machines, and efficiency is always less than 100%.',
      'Simple machines do NOT reduce the total work needed — they let you push with less force over a longer distance (or vice versa).',
      'Inclined Plane: IMA = Length / Height. Pulley: IMA = number of supporting rope strands lifting the load. Wheel & Axle: IMA = R_effort / R_resistance.',
      'Wedge: IMA = Length / Thickness. Screw: IMA = Circumference / Pitch = (2 * pi * r) / pitch.',
      'Compound machine: combine two or more simple machines; multiply (do NOT add) their mechanical advantages.'
    ],
    examTrap: 'Exam Trap: Don\'t swap IMA and AMA! Remember: "IMA is Ideal Distances (d_e / d_r)" and "AMA is Actual Forces (F_r / F_e)" — notice effort is on top for IMA, while resistance is on top for AMA!'
  }
];

const QUESTIONS = [
  // ================= 1. ENGINEERING DESIGN PROCESS (8) =================
  {
    id: 'dp-1',
    topic: 'design-process',
    difficulty: 'Core',
    question: 'In the PLTW 6-step Engineering Design Process, which step comes immediately after "Generate Concepts"?',
    choices: [
      'Define Problem',
      'Develop a Solution',
      'Construct and Test Prototype',
      'Evaluate Solution'
    ],
    answer: 1,
    explanation: 'The 6 steps in order are: (1) Define Problem -> (2) Generate Concepts -> (3) Develop a Solution -> (4) Construct and Test Prototype -> (5) Evaluate Solution -> (6) Present Solution. After brainstorming and picking a concept, you develop detailed drawings/plans for that solution.',
    formula: 'Define -> Generate -> Develop -> Construct/Test -> Evaluate -> Present'
  },
  {
    id: 'dp-2',
    topic: 'design-process',
    difficulty: 'Core',
    question: 'A team is designing a phone stand. The teacher states: "It must cost under $10 in filament and fit inside a 100 mm cube." What are these two requirements?',
    choices: [
      'Criteria',
      'Constraints',
      'Decision matrix weights',
      'Design statements'
    ],
    answer: 1,
    explanation: 'Budget limits ($10) and strict size boundaries (100 mm cube) are CONSTRAINTS — hard limitations the design cannot violate. Criteria are measurable performance goals used to judge how well a solution performs.',
    formula: 'Constraints = hard limits (cost, time, size, materials)'
  },
  {
    id: 'dp-3',
    topic: 'design-process',
    difficulty: 'Core',
    question: 'What is the primary purpose of a Decision Matrix during the Engineering Design Process?',
    choices: [
      'To calculate the gear ratio of a mechanism',
      'To objectively compare and rank multiple design concepts against criteria',
      'To list the exact dimensions for 3D printing',
      'To assign homework tasks to team members'
    ],
    answer: 1,
    explanation: 'A Decision Matrix scores each candidate concept against agreed-upon criteria (such as cost, durability, ease of use) so the team selects the best design using evidence instead of personal bias.',
    formula: 'Highest weighted total score = best-fit concept'
  },
  {
    id: 'dp-4',
    topic: 'design-process',
    difficulty: 'Core',
    question: 'During prototype testing, a bridge collapses at 60% of the target load. What should an engineering team do next according to the design process?',
    choices: [
      'Present the failed prototype as the final solution',
      'Change the target load in the design brief so it passes',
      'Iterate by analyzing the failure mode and returning to earlier steps to redesign',
      'Skip evaluation and build a second identical bridge'
    ],
    answer: 2,
    explanation: 'The Engineering Design Process is ITERATIVE. When a prototype fails to meet criteria, engineers analyze why it failed and loop back to Generate Concepts or Develop a Solution to improve the design.',
    formula: 'Iteration = test -> analyze -> redesign -> retest'
  },
  {
    id: 'dp-5',
    topic: 'design-process',
    difficulty: 'Core',
    question: 'Which rule is an essential best practice during a team brainstorming session?',
    choices: [
      'Critique each idea immediately to save time',
      'Stop as soon as you have one workable idea',
      'Defer judgment and encourage quantity and wild ideas',
      'Only allow the team leader to suggest concepts'
    ],
    answer: 2,
    explanation: 'Effective brainstorming defers criticism, aims for a high quantity of ideas, encourages wild ideas, and builds on teammates\' suggestions. Judging ideas happens later during concept selection (decision matrix).',
    formula: 'Brainstorming: defer judgment, go for quantity, build on ideas'
  },
  {
    id: 'dp-6',
    topic: 'design-process',
    difficulty: 'Core',
    question: 'Which document summarizes the client, target consumer, problem statement, design statement, criteria, and constraints at the start of a project?',
    choices: [
      'Bill of Materials',
      'Design Brief',
      'G-code File',
      'Schematic Diagram'
    ],
    answer: 1,
    explanation: 'A Design Brief is the foundational written agreement created during "Define Problem" that clearly defines who the solution is for, what problem is being solved, and the criteria and constraints.',
    formula: 'Design Brief = Client + Problem + Design Statement + Criteria/Constraints'
  },
  {
    id: 'dp-7',
    topic: 'design-process',
    difficulty: 'Challenge',
    question: 'In a decision matrix, Concept A scores 4 on Durability (weight 3) and 2 on Cost (weight 2). Concept B scores 2 on Durability (weight 3) and 5 on Cost (weight 2). Which concept wins and by how many points?',
    choices: [
      'Concept A wins by 0 points (tie at 16)',
      'Concept A wins by 2 points (18 vs 16)',
      'Concept B wins by 2 points (18 vs 16)',
      'Concept B wins by 1 point (7 vs 6)'
    ],
    answer: 0,
    explanation: 'Multiply each score by its weight and sum: Concept A = (4 x 3) + (2 x 2) = 12 + 4 = 16. Concept B = (2 x 3) + (5 x 2) = 6 + 10 = 16. They are tied at 16 points, so the team should add another criterion or test both!',
    formula: 'Weighted Score = Sum(Score x Weight)'
  },
  {
    id: 'dp-8',
    topic: 'design-process',
    difficulty: 'Core',
    question: 'How does a working prototype differ from a simple appearance model?',
    choices: [
      'A prototype is always made of metal',
      'A prototype is functional and used to test performance against design criteria',
      'A prototype is built before defining the problem',
      'A prototype cannot be modified after it is built'
    ],
    answer: 1,
    explanation: 'While an appearance/concept model only shows shape or scale, a working prototype functions like the intended solution so engineers can test it, collect data, and verify whether it meets criteria.',
    formula: 'Prototype = functional, testable model'
  },

  // ================= 2. DIAL CALIPER (8) =================
  {
    id: 'dc-1',
    topic: 'dial-caliper',
    difficulty: 'Core',
    question: 'Read the inch dial caliper shown below to the nearest 0.001".',
    diagram: { type: 'caliper', reading: 1.347 },
    choices: ['1.347"', '1.447"', '1.307"', '0.347"'],
    answer: 0,
    explanation: 'Step 1 (Whole inches on beam): slider is past 1" -> 1.000". Step 2 (Tenths on beam): last fully visible mark is 3 -> 0.300". Step 3 (Dial): needle points to 47 -> 0.047". Total = 1.000 + 0.300 + 0.047 = 1.347".',
    formula: 'Reading = Whole In + Tenths + Dial (0.001")'
  },
  {
    id: 'dc-2',
    topic: 'dial-caliper',
    difficulty: 'Core',
    question: 'Read the inch dial caliper shown below to the nearest 0.001".',
    diagram: { type: 'caliper', reading: 0.625 },
    choices: ['0.625"', '0.675"', '1.625"', '0.525"'],
    answer: 0,
    explanation: 'The slider is past 0" (0.000") and past the 6th tenth mark (0.600"). The dial needle points directly to 25 (0.025"). Adding them gives 0.000 + 0.600 + 0.025 = 0.625".',
    formula: '0.000" + 0.600" + 0.025" = 0.625"'
  },
  {
    id: 'dc-3',
    topic: 'dial-caliper',
    difficulty: 'Challenge',
    question: 'Careful! Read the inch dial caliper shown below. Pay close attention to the dial needle position.',
    diagram: { type: 'caliper', reading: 1.496 },
    choices: ['1.596"', '1.496"', '1.504"', '1.406"'],
    answer: 1,
    explanation: 'Classic exam trap! The slider edge looks right next to the 5 mark, BUT the dial needle is at 96 — meaning it has NOT yet reached 0 for the next tenth! So the tenths digit is still 4: 1.000 + 0.400 + 0.096 = 1.496".',
    formula: 'Needle at 96 = 0.004" BEFORE 1.500" -> 1.496"'
  },
  {
    id: 'dc-4',
    topic: 'dial-caliper',
    difficulty: 'Core',
    question: 'Which part of a dial caliper is used to measure the inside diameter of a drilled hole or the width of a slot?',
    choices: [
      'Outside measuring jaws',
      'Inside measuring jaws (top smaller jaws)',
      'Depth rod',
      'Dial lock screw'
    ],
    answer: 1,
    explanation: 'The smaller upper jaws are the inside measuring jaws, designed to expand inside holes and slots. The large lower jaws measure outside dimensions, and the rod extending from the tail measures depth.',
    formula: '4 modes: Outside jaws, Inside jaws, Depth rod, Step faces'
  },
  {
    id: 'dc-5',
    topic: 'dial-caliper',
    difficulty: 'Core',
    question: 'On a standard inch dial caliper, how much distance does ONE complete revolution of the dial needle represent?',
    choices: ['0.001"', '0.010"', '0.100"', '1.000"'],
    answer: 2,
    explanation: 'Each small tick on the dial equals 0.001", and there are 100 ticks around the circle: 100 x 0.001" = 0.100" per full revolution (which equals one tenth mark on the beam).',
    formula: '100 ticks x 0.001" = 0.100" per revolution'
  },
  {
    id: 'dc-6',
    topic: 'dial-caliper',
    difficulty: 'Core',
    question: 'Before measuring a part with a dial caliper, you close the jaws completely and notice the needle points to 0.003" instead of 0. What should you do?',
    choices: [
      'Force the jaws tighter with pliers',
      'Wipe the jaws clean, close them gently, and rotate the dial bezel until the needle aligns with 0',
      'Ignore it because 0.003" does not matter',
      'Measure using only the depth rod instead'
    ],
    answer: 1,
    explanation: 'Always zero a dial caliper before use: wipe dirt off the jaw faces, close them gently with the thumb wheel, loosen the bezel lock if needed, and rotate the dial face so 0 lines up under the needle.',
    formula: 'Zeroing eliminates systematic zero-offset error'
  },
  {
    id: 'dc-7',
    topic: 'dial-caliper',
    difficulty: 'Core',
    question: 'A 3D-printed block has a true width of 1.000". A student measures it four times and gets: 0.962", 0.963", 0.962", and 0.961". How are these measurements best described?',
    choices: [
      'High accuracy and high precision',
      'Low accuracy and high precision',
      'High accuracy and low precision',
      'Low accuracy and low precision'
    ],
    answer: 1,
    explanation: 'The four readings are tightly clustered together (high precision / repeatability), but they are all ~0.038" away from the true value of 1.000" (low accuracy — likely an unzeroed caliper!).',
    formula: 'Accuracy = close to true value | Precision = tightly grouped'
  },
  {
    id: 'dc-8',
    topic: 'dial-caliper',
    difficulty: 'Challenge',
    question: 'An engineering drawing specifies a shaft diameter of 2.500" +/- 0.008". Which measured diameter is OUT of tolerance?',
    choices: ['2.493"', '2.500"', '2.508"', '2.511"'],
    answer: 3,
    explanation: 'Acceptable range is 2.500" - 0.008" = 2.492" (minimum) up to 2.500" + 0.008" = 2.508" (maximum). 2.511" exceeds the 2.508" upper limit and is out of tolerance.',
    formula: 'Acceptable range: [2.492", 2.508"] | Total tolerance = 0.016"'
  },

  // ================= 3. GEAR RATIOS (8) =================
  {
    id: 'gr-1',
    topic: 'gear-ratios',
    difficulty: 'Core',
    question: 'A 12-tooth driver gear meshes with a 36-tooth driven gear. What is the gear ratio (GR)?',
    diagram: {
      type: 'gears',
      gears: [
        { teeth: 12, radius: 28, role: 'driver', label: 'Driver (In)', dir: 'CW' },
        { teeth: 36, radius: 56, role: 'driven', label: 'Driven (Out)' }
      ],
      caption: 'Simple 2-gear train'
    },
    choices: ['1:3', '3:1', '12:1', '24:1'],
    answer: 1,
    explanation: 'Gear Ratio = N_out / N_in = 36 / 12 = 3, written as 3:1. The driver must spin 3 times for the driven gear to complete 1 revolution.',
    formula: 'GR = N_out / N_in = 36 / 12 = 3:1'
  },
  {
    id: 'gr-2',
    topic: 'gear-ratios',
    difficulty: 'Core',
    question: 'In a gear train where a small driver gear turns a larger driven gear (GR > 1), how do the output speed and torque compare to the input?',
    choices: [
      'Speed increases and torque increases',
      'Speed decreases and torque increases',
      'Speed increases and torque decreases',
      'Speed decreases and torque decreases'
    ],
    answer: 1,
    explanation: 'Gear trains conserve power (P = torque x speed). When GR > 1 (small driving large), output speed drops by the factor GR while output torque multiplies by GR — ideal for lifting heavy loads or climbing ramps.',
    formula: 'GR > 1 -> Slower speed, Higher torque'
  },
  {
    id: 'gr-3',
    topic: 'gear-ratios',
    difficulty: 'Core',
    question: 'A 40-tooth driver gear spinning at 150 RPM drives a 10-tooth output gear. What is the output gear\'s speed?',
    choices: ['37.5 RPM', '150 RPM', '400 RPM', '600 RPM'],
    answer: 3,
    explanation: 'GR = N_out / N_in = 10 / 40 = 0.25 (or 1:4). Output speed = w_in / GR = 150 / 0.25 = 600 RPM. Since a large gear drives a smaller gear, the output spins 4x faster!',
    formula: 'w_out = w_in x (N_in / N_out) = 150 x (40 / 10) = 600 RPM'
  },
  {
    id: 'gr-4',
    topic: 'gear-ratios',
    difficulty: 'Core',
    question: 'In the 3-gear train below (15T driver -> 30T idler -> 45T driven), what is the overall gear ratio AND which way does the 45T gear spin if the 15T driver spins clockwise (CW)?',
    diagram: {
      type: 'gears',
      gears: [
        { teeth: 15, radius: 26, role: 'driver', label: 'Driver', dir: 'CW' },
        { teeth: 30, radius: 40, role: 'idler', label: 'Idler' },
        { teeth: 45, radius: 54, role: 'driven', label: 'Driven' }
      ],
      caption: 'Simple gear train with an idler gear'
    },
    choices: [
      'GR = 3:1, spins Clockwise (CW)',
      'GR = 3:1, spins Counter-Clockwise (CCW)',
      'GR = 6:1, spins Clockwise (CW)',
      'GR = 2:1, spins Counter-Clockwise (CCW)'
    ],
    answer: 0,
    explanation: 'An idler gear does NOT change the gear ratio: GR = (30/15) x (45/30) = 45/15 = 3:1. Direction alternates at each mesh: Driver (CW) -> Idler (CCW) -> Driven (CW).',
    formula: 'GR = N_out / N_in = 45 / 15 = 3:1 (idler cancels)'
  },
  {
    id: 'gr-5',
    topic: 'gear-ratios',
    difficulty: 'Challenge',
    question: 'A compound gear train has Stage 1 (12T driver -> 36T) and Stage 2 (10T on the same middle shaft -> 40T output). What is the total gear ratio?',
    diagram: {
      type: 'gears',
      gears: [
        { teeth: 12, radius: 26, role: 'driver', label: '12T In', dir: 'CW' },
        { teeth: 36, radius: 52, role: 'idler', label: '36T (Middle)' },
        { teeth: 10, radius: 22, role: 'driver', sameShaft: true, label: '10T (Same Shaft)' },
        { teeth: 40, radius: 56, role: 'driven', label: '40T Out' }
      ],
      caption: 'Compound gear train: 36T and 10T are locked on the same shaft'
    },
    choices: ['7:1', '12:1', '3.33:1', '4:1'],
    answer: 1,
    explanation: 'For a compound gear train, multiply the ratios of each meshing stage: GR_1 = 36 / 12 = 3, GR_2 = 40 / 10 = 4. Total GR = 3 x 4 = 12:1.',
    formula: 'GR_total = (36/12) x (40/10) = 3 x 4 = 12:1'
  },
  {
    id: 'gr-6',
    topic: 'gear-ratios',
    difficulty: 'Challenge',
    question: 'If the 12:1 compound gear train above receives 240 RPM and 2 N-m of input torque (ignoring friction), what are the output speed and output torque?',
    choices: [
      '20 RPM and 24 N-m',
      '2880 RPM and 24 N-m',
      '20 RPM and 0.17 N-m',
      '120 RPM and 12 N-m'
    ],
    answer: 0,
    explanation: 'With GR = 12:1, output speed divides by 12: w_out = 240 / 12 = 20 RPM. Output torque multiplies by 12: T_out = 2 N-m x 12 = 24 N-m.',
    formula: 'w_out = w_in / GR | T_out = T_in x GR'
  },
  {
    id: 'gr-7',
    topic: 'gear-ratios',
    difficulty: 'Core',
    question: 'Why would an engineer insert an idler gear between a driver gear and a driven gear?',
    choices: [
      'To double the mechanical advantage',
      'To make the output gear spin the same direction as the input gear and span distance between shafts',
      'To eliminate friction between teeth',
      'To allow two gears with different tooth sizes (pitches) to mesh'
    ],
    answer: 1,
    explanation: 'An idler gear serves two practical jobs: (1) reversing the output direction so driver and driven spin the same way, and (2) bridging physical distance between shafts without using huge gears. It does not change GR.',
    formula: 'Idler gear -> changes direction & spacing, NOT gear ratio'
  },
  {
    id: 'gr-8',
    topic: 'gear-ratios',
    difficulty: 'Core',
    question: 'Two gears in a compound gear train are rigidly pinned to the exact same axle/shaft. What must be true about them?',
    choices: [
      'They have the same number of teeth',
      'They rotate in opposite directions',
      'They rotate at the exact same angular speed (RPM) and direction',
      'They cannot transfer torque'
    ],
    answer: 2,
    explanation: 'Because both gears are locked to the same shaft, they turn together as one unit — sharing the exact same RPM and direction of rotation.',
    formula: 'Same shaft -> same RPM and same direction'
  },

  // ================= 4. LEVERS (8) =================
  {
    id: 'lv-1',
    topic: 'levers',
    difficulty: 'Core',
    question: 'What class of lever is shown below, and what is its Ideal Mechanical Advantage (IMA)?',
    diagram: {
      type: 'lever',
      fulcrum: 0.25,
      load: 0.05,
      effort: 0.85,
      effortDir: 'down',
      loadLabel: '120 lb',
      effortLabel: 'Fe = ?',
      deLabel: 'de = 6 ft',
      drLabel: 'dr = 2 ft'
    },
    choices: [
      '1st class lever, IMA = 3',
      '1st class lever, IMA = 0.33',
      '2nd class lever, IMA = 3',
      '3rd class lever, IMA = 4'
    ],
    answer: 0,
    explanation: 'The Fulcrum is between the Load and the Effort -> 1st class lever (FLE 123). IMA = d_e / d_r = 6 ft / 2 ft = 3.',
    formula: '1st Class (Fulcrum in middle) | IMA = d_e / d_r = 6 / 2 = 3'
  },
  {
    id: 'lv-2',
    topic: 'levers',
    difficulty: 'Core',
    question: 'In the 1st class lever above (d_e = 6 ft, d_r = 2 ft, Load = 120 lb), what effort force (F_e) is required to hold the beam in static equilibrium?',
    choices: ['30 lb', '40 lb', '60 lb', '360 lb'],
    answer: 1,
    explanation: 'Set moments equal: F_e x d_e = F_r x d_r -> F_e x 6 = 120 x 2 = 240 -> F_e = 240 / 6 = 40 lb. (Or simply F_r / IMA = 120 / 3 = 40 lb.)',
    formula: 'F_e = (F_r x d_r) / d_e = (120 x 2) / 6 = 40 lb'
  },
  {
    id: 'lv-3',
    topic: 'levers',
    difficulty: 'Core',
    question: 'A wheelbarrow has its wheel (fulcrum) at the front, dirt (load) in the bucket, and your hands lifting the handles (effort) at the back. Which class of lever is it?',
    diagram: {
      type: 'lever',
      fulcrum: 0.1,
      load: 0.42,
      effort: 0.9,
      effortDir: 'up',
      loadLabel: 'Load',
      effortLabel: 'Effort (Up)',
      deLabel: 'de = 4 ft',
      drLabel: 'dr = 1 ft'
    },
    choices: [
      '1st class lever',
      '2nd class lever',
      '3rd class lever',
      'Not a lever (it is a wheel and axle)'
    ],
    answer: 1,
    explanation: 'Remember FLE 1-2-3! The Load (Resistance) is in the middle between the Fulcrum and Effort -> 2nd class lever. A 2nd class lever ALWAYS has IMA > 1.',
    formula: 'FLE 123: Load in middle = 2nd Class (IMA always > 1)'
  },
  {
    id: 'lv-4',
    topic: 'levers',
    difficulty: 'Core',
    question: 'Why does a 3rd class lever (like tweezers, a broom, or your forearm) ALWAYS have an Ideal Mechanical Advantage less than 1?',
    choices: [
      'Because the fulcrum is at the center',
      'Because the effort is applied between the fulcrum and the load, so d_e is always shorter than d_r',
      'Because 3rd class levers have more friction',
      'Because the load is always heavier than the effort'
    ],
    answer: 1,
    explanation: 'In a 3rd class lever, Effort is in the middle (between Fulcrum and Load), so the effort arm d_e is always smaller than the resistance arm d_r. That makes IMA = d_e / d_r < 1 — trading force for greater speed and reach.',
    formula: '3rd Class: d_e < d_r -> IMA < 1 (gains speed & distance)'
  },
  {
    id: 'lv-5',
    topic: 'levers',
    difficulty: 'Core',
    question: 'Which set of everyday tools are ALL 3rd class levers?',
    choices: [
      'Wheelbarrow, nutcracker, bottle opener',
      'Seesaw, crowbar, scissors',
      'Tweezers, fishing rod, baseball bat',
      'Pliers, wheelbarrow, tweezers'
    ],
    answer: 2,
    explanation: 'Tweezers, fishing rods, brooms, and baseball bats all have the effort applied between the fulcrum (pivot/end) and the load (tip), making them 3rd class levers.',
    formula: '3rd Class = Effort in middle (tweezers, broom, fishing rod)'
  },
  {
    id: 'lv-6',
    topic: 'levers',
    difficulty: 'Challenge',
    question: 'A 2nd class lever has a total length of 5.0 ft from the fulcrum to the effort handle. The load sits 3.5 ft away from the effort handle (toward the fulcrum). What is the IMA?',
    choices: ['1.43', '2.33', '3.33', '0.30'],
    answer: 2,
    explanation: 'Watch out! Both arms must be measured from the FULCRUM. d_e = 5.0 ft. Since the load is 3.5 ft back from the effort handle, its distance from the fulcrum is d_r = 5.0 - 3.5 = 1.5 ft. IMA = d_e / d_r = 5.0 / 1.5 = 3.33.',
    formula: 'd_r = 5.0 - 3.5 = 1.5 ft -> IMA = 5.0 / 1.5 = 3.33'
  },
  {
    id: 'lv-7',
    topic: 'levers',
    difficulty: 'Challenge',
    question: 'On a balanced seesaw, an 80 N weight sits 1.5 m to the left of the fulcrum. How far to the right of the fulcrum must a 60 N weight be placed to balance it?',
    choices: ['1.13 m', '1.50 m', '2.00 m', '2.50 m'],
    answer: 2,
    explanation: 'For static equilibrium, clockwise moment = counter-clockwise moment: 80 N x 1.5 m = 120 N-m. Divide by 60 N: d = 120 / 60 = 2.00 m.',
    formula: 'F_1 x d_1 = F_2 x d_2 -> (80 x 1.5) / 60 = 2.0 m'
  },
  {
    id: 'lv-8',
    topic: 'levers',
    difficulty: 'Core',
    question: 'Which lever class is the ONLY one capable of having an IMA greater than 1, equal to 1, OR less than 1 depending on where the fulcrum is placed?',
    choices: [
      '1st class lever',
      '2nd class lever',
      '3rd class lever',
      'All three classes'
    ],
    answer: 0,
    explanation: 'Because the fulcrum sits between effort and load in a 1st class lever, moving the fulcrum closer to the load gives IMA > 1, centering it gives IMA = 1, and moving it closer to the effort gives IMA < 1.',
    formula: '1st Class: IMA can be >1, =1, or <1'
  },

  // ================= 5. ISOMETRIC SKETCHES (8) =================
  {
    id: 'iso-1',
    topic: 'isometric-sketches',
    difficulty: 'Core',
    question: 'In the standard isometric sketch shown below, what angle (theta) do the two receding axes make above the horizontal baseline?',
    diagram: { type: 'isometric', variant: 'axes' },
    choices: ['15°', '30°', '45°', '60°'],
    answer: 1,
    explanation: 'Isometric sketches use a vertical axis (90°) and two receding axes angled at 30° above the horizontal — placing all three axes 120° apart.',
    formula: 'Isometric axes: 30° above horizontal (120° apart)'
  },
  {
    id: 'iso-2',
    topic: 'isometric-sketches',
    difficulty: 'Core',
    question: 'Look at the three technical drawing line types below. Which correctly identifies Line A, Line B, and Line C?',
    diagram: { type: 'isometric', variant: 'lines' },
    choices: [
      'A = Object/Visible, B = Hidden, C = Center',
      'A = Center, B = Object/Visible, C = Hidden',
      'A = Construction, B = Center, C = Hidden',
      'A = Object/Visible, B = Center, C = Hidden'
    ],
    answer: 0,
    explanation: 'Thick solid lines (A) are Object/Visible edges; evenly spaced short dashes (B) are Hidden lines showing unseen internal edges; alternating long-short-long dashes (C) are Center lines marking holes and symmetry axes.',
    formula: 'Solid = Visible | Short-dash = Hidden | Long-short-long = Center'
  },
  {
    id: 'iso-3',
    topic: 'isometric-sketches',
    difficulty: 'Core',
    question: 'What is the main advantage of an orthographic (multiview) drawing over an isometric pictorial sketch?',
    choices: [
      'It looks more realistic to non-engineers',
      'It shows true 2D shapes, angles, and exact dimensions without 3D distortion',
      'It uses only one view instead of three',
      'It never requires hidden lines'
    ],
    answer: 1,
    explanation: 'An isometric sketch is great for visualizing 3D form quickly, while orthographic multiviews (Front, Top, Right Side) show true lengths, true circular holes, and exact dimensions for manufacturing.',
    formula: 'Isometric = 3D visualization | Orthographic = true 2D dimensions'
  },
  {
    id: 'iso-4',
    topic: 'isometric-sketches',
    difficulty: 'Core',
    question: 'In standard third-angle orthographic projection (the "Glass Box" method), where are the Top view and Right Side view positioned relative to the Front view?',
    choices: [
      'Top view below Front; Right Side view to the left of Front',
      'Top view directly above Front; Right Side view directly to the right of Front',
      'Top view to the right of Front; Right Side view above Front',
      'They can be placed anywhere on the page'
    ],
    answer: 1,
    explanation: 'Unfolding the Glass Box places the Top view directly ABOVE the Front view (sharing width) and the Right Side view directly to the RIGHT of the Front view (sharing height).',
    formula: 'Top above Front (shared width) | Right next to Front (shared height)'
  },
  {
    id: 'iso-5',
    topic: 'isometric-sketches',
    difficulty: 'Core',
    question: 'When choosing the BEST Front View for a multiview drawing of a part, which criteria should you prioritize?',
    choices: [
      'Shortest side and maximum hidden lines',
      'Longest dimension, most descriptive shape/contour, and fewest hidden lines',
      'Whichever face is facing north',
      'Always the circular face, even if it hides other features'
    ],
    answer: 1,
    explanation: 'The best Front View communicates the most information clearly: it shows the object\'s natural orientation, longest dimension, most distinctive profile, and the fewest hidden lines.',
    formula: 'Best Front View = most descriptive + longest + fewest hidden lines'
  },
  {
    id: 'iso-6',
    topic: 'isometric-sketches',
    difficulty: 'Core',
    question: 'How does a circular hole on the flat face of a block appear when drawn accurately in an isometric sketch?',
    choices: [
      'As a perfect circle',
      'As a square',
      'As an ellipse (isometric circle)',
      'As a straight line'
    ],
    answer: 2,
    explanation: 'Because isometric faces are tilted 30° from the viewer, a true circle on an isometric plane projects as an ellipse.',
    formula: 'Circle on isometric plane -> Ellipse'
  },
  {
    id: 'iso-7',
    topic: 'isometric-sketches',
    difficulty: 'Core',
    question: 'Why do engineers add tonal shading (lightest on one face, medium on another, darkest on the third) to a hand-drawn isometric sketch?',
    choices: [
      'To hide dimension errors',
      'To indicate material weight in grams',
      'To create contrast between faces and enhance 3D depth perception',
      'To replace object lines'
    ],
    answer: 2,
    explanation: 'Tonal shading simulates a directional light source (typically top lightest, front medium, right side darkest), making the 3D form pop off the page.',
    formula: 'Tonal shading = 3 value levels (light, medium, dark)'
  },
  {
    id: 'iso-8',
    topic: 'isometric-sketches',
    difficulty: 'Challenge',
    question: 'What does the prefix "iso-metric" literally mean in technical drawing?',
    choices: [
      'Drawn only in metric millimeters',
      '"Equal measure" — all three principal axes (height, width, depth) use the exact same scale',
      'Drawn with two vanishing points',
      'Only two faces are visible at once'
    ],
    answer: 1,
    explanation: '"Iso" = equal, "metric" = measure. In an isometric projection, height, width, and depth are all drawn to the exact same scale along their 30°/90° axes (unlike cabinet oblique where depth is drawn at half scale).',
    formula: 'Isometric = equal scale on all 3 axes'
  },

  // ================= 6. 3D PRINTING & TINKERCAD (8) =================
  {
    id: 'tc-1',
    topic: 'tinkercad',
    difficulty: 'Core',
    question: 'What is the correct end-to-end file workflow to 3D print a part designed in Tinkercad?',
    choices: [
      'Tinkercad -> .PDF -> Printer',
      'Tinkercad -> Export .STL -> Slicer software -> .gcode -> 3D Printer',
      'Tinkercad -> .gcode -> Slicer -> .STL -> 3D Printer',
      'Tinkercad -> .PNG -> 3D Printer'
    ],
    answer: 1,
    explanation: 'First export the 3D mesh from Tinkercad as an .STL (or .OBJ). Next, load the .STL into a Slicer (like Cura or PrusaSlicer) to set infill, supports, and layer height, which outputs .gcode toolpaths for the printer.',
    formula: 'CAD -> .STL -> Slicer -> .gcode -> Printer'
  },
  {
    id: 'tc-2',
    topic: 'tinkercad',
    difficulty: 'Core',
    question: 'In Tinkercad 3D Design, how do you cut a cylindrical hole all the way through a solid rectangular block?',
    choices: [
      'Place a solid cylinder on top and click Align',
      'Set the cylinder to "Hole", position it through the block, select both shapes, and click Group (Ctrl+G)',
      'Delete the block and keep only the cylinder',
      'Export the file as an STL without grouping'
    ],
    answer: 1,
    explanation: 'Tinkercad uses constructive solid geometry (CSG): turning a shape into a Hole and Grouping (Ctrl+G) it with a Solid subtracts the hole\'s volume from the solid.',
    formula: 'Solid + Hole + Group (Ctrl+G) = Subtracted cut'
  },
  {
    id: 'tc-3',
    topic: 'tinkercad',
    difficulty: 'Core',
    question: 'When slicing a 3D model, how does increasing the infill percentage from 15% to 60% affect the print?',
    choices: [
      'Faster print time and weaker part',
      'Stronger and heavier part, but uses more filament and longer print time',
      'Smoother exterior surface without changing print time',
      'Eliminates the need for supports on overhangs'
    ],
    answer: 1,
    explanation: 'Infill is the internal lattice structure inside a 3D print. Higher infill % makes the part stronger and heavier, at the cost of extra filament and longer print time.',
    formula: 'Higher Infill % -> Stronger + Heavier + Longer Print'
  },
  {
    id: 'tc-4',
    topic: 'tinkercad',
    difficulty: 'Core',
    question: 'A 3D model has a horizontal T-shaped arm sticking straight out into mid-air (a 90° overhang). What slicer feature is needed so the molten filament does not droop into spaghetti?',
    choices: [
      'Skirt only',
      'Support structures (or reorienting the part flat on the build plate)',
      'Lower bed temperature',
      'Turning infill to 0%'
    ],
    answer: 1,
    explanation: 'FDM printers cannot print plastic into thin air! Overhangs steeper than ~45° need removable Support structures — or even better, rotating the part flat on the build plate so no overhang exists.',
    formula: 'Overhangs > 45° need Supports (or smarter part orientation)'
  },
  {
    id: 'tc-5',
    topic: 'tinkercad',
    difficulty: 'Core',
    question: 'In Tinkercad 3D, what is the purpose of the Align tool (shortcut L)?',
    choices: [
      'To slice the model into G-code',
      'To precisely line up two or more selected objects along their X, Y, or Z edges and centers',
      'To change filament color',
      'To convert a Solid into a Hole'
    ],
    answer: 1,
    explanation: 'Selecting multiple objects and pressing L (Align) displays black dot handles so you can center or flush-align objects accurately along all three axes instead of eyeballing it.',
    formula: 'Align (L) = exact edge/center alignment on X, Y, Z'
  },
  {
    id: 'tc-6',
    topic: 'tinkercad',
    difficulty: 'Core',
    question: 'How does decreasing the layer height from 0.30 mm to 0.12 mm affect an FDM 3D print?',
    choices: [
      'Finer detail and smoother curved surfaces, but significantly longer print time',
      'Rougher surface and faster print time',
      'Makes the part physically smaller in height',
      'Changes the filament from PLA to ABS'
    ],
    answer: 0,
    explanation: 'Thinner layers (smaller layer height) produce higher vertical resolution and less visible stair-stepping on curves, but the nozzle must make many more passes, increasing print time.',
    formula: 'Smaller layer height -> Smoother detail + Longer print time'
  },
  {
    id: 'tc-7',
    topic: 'tinkercad',
    difficulty: 'Core',
    question: 'In Tinkercad Circuits, you connect a red LED directly across a 9V battery and click "Start Simulation". A red explosion/warning icon appears on the LED. Why?',
    choices: [
      'The battery is dead',
      'The LED is wired backward',
      'Too much current is flowing through the LED because there is no current-limiting resistor',
      'Tinkercad does not support 9V batteries'
    ],
    answer: 2,
    explanation: 'LEDs have very low internal resistance once turned on. Connecting an LED straight to 9V without a series current-limiting resistor (typically 220–470 Ohms) pushes far more than its ~20 mA rating and burns it out!',
    formula: 'Always place a current-limiting resistor in series with an LED'
  },
  {
    id: 'tc-8',
    topic: 'tinkercad',
    difficulty: 'Challenge',
    question: 'Why is PLA (Polylactic Acid) the most common filament used in school Engineering Essentials 3D printers?',
    choices: [
      'It requires a 300°C heated chamber',
      'It prints at relatively low temperatures (~200°C), warps very little, and has minimal fumes',
      'It is electrically conductive like copper',
      'It dissolves instantly in cold water'
    ],
    answer: 1,
    explanation: 'PLA is a plant-derived thermoplastic that extrudes smoothly around 190–215°C, adheres well with minimal warping, and produces very low odor — making it ideal for classroom FDM printers.',
    formula: 'PLA = ~200°C nozzle, low warping, beginner-friendly'
  },

  // ================= 7. ELECTRICAL CIRCUITS (8) =================
  {
    id: 'ec-1',
    topic: 'circuits',
    difficulty: 'Core',
    question: 'Using Ohm\'s Law, how much current flows through a 450 Ohm resistor connected across a 9V battery?',
    choices: ['0.02 A (20 mA)', '0.05 A (50 mA)', '2.0 A', '4,050 A'],
    answer: 0,
    explanation: 'Ohm\'s Law: I = V / R = 9 V / 450 Ohms = 0.02 A. Multiply by 1,000 to convert to milliamps: 0.02 A = 20 mA.',
    formula: 'I = V / R = 9 / 450 = 0.02 A (20 mA)'
  },
  {
    id: 'ec-2',
    topic: 'circuits',
    difficulty: 'Core',
    question: 'In the series circuit shown below (9V battery, R1 = 100 Ohms, R2 = 200 Ohms), what is the total resistance and total current?',
    diagram: {
      type: 'circuit',
      layout: 'series',
      voltage: '9V',
      resistors: ['R1 = 100Ω', 'R2 = 200Ω']
    },
    choices: [
      'R_total = 300 Ohms, I = 0.03 A (30 mA)',
      'R_total = 66.7 Ohms, I = 0.135 A',
      'R_total = 300 Ohms, I = 3.0 A',
      'R_total = 200 Ohms, I = 0.045 A'
    ],
    answer: 0,
    explanation: 'In a series circuit, resistances add: R_total = 100 + 200 = 300 Ohms. Then I = V / R_total = 9 V / 300 Ohms = 0.03 A (30 mA), and this same 30 mA flows through both resistors.',
    formula: 'Series: R_t = R_1 + R_2 = 300Ω | I = 9 / 300 = 0.03 A'
  },
  {
    id: 'ec-3',
    topic: 'circuits',
    difficulty: 'Challenge',
    question: 'In the parallel circuit shown below (12V battery, R1 = 60 Ohms, R2 = 60 Ohms), what is the total resistance (R_total) and total current from the battery?',
    diagram: {
      type: 'circuit',
      layout: 'parallel',
      voltage: '12V',
      resistors: ['R1 = 60Ω', 'R2 = 60Ω']
    },
    choices: [
      'R_total = 120 Ohms, I_total = 0.1 A',
      'R_total = 30 Ohms, I_total = 0.4 A',
      'R_total = 60 Ohms, I_total = 0.2 A',
      'R_total = 15 Ohms, I_total = 0.8 A'
    ],
    answer: 1,
    explanation: 'For two parallel resistors: R_total = (R1 x R2)/(R1 + R2) = (60 x 60)/(60 + 60) = 3600 / 120 = 30 Ohms. Total current = V / R_total = 12 V / 30 Ohms = 0.4 A (0.2 A in each branch).',
    formula: 'Parallel: R_t = (60x60)/(60+60) = 30Ω | I_t = 12/30 = 0.4 A'
  },
  {
    id: 'ec-4',
    topic: 'circuits',
    difficulty: 'Core',
    question: 'In a house wired with parallel light circuits, one light bulb burns out (creates an open branch). What happens to the other bulbs on the same parallel circuit?',
    choices: [
      'All other bulbs immediately turn off',
      'The other bulbs stay lit at the same voltage',
      'The other bulbs burn out from double voltage',
      'The circuit becomes a short circuit'
    ],
    answer: 1,
    explanation: 'In a parallel circuit, every branch has its own independent path to the power source. If one branch opens, current stops only in that branch — the other branches still receive full source voltage.',
    formula: 'Parallel: independent paths -> other branches keep working'
  },
  {
    id: 'ec-5',
    topic: 'circuits',
    difficulty: 'Core',
    question: 'How are the metal clips connected underneath a standard solderless breadboard?',
    choices: [
      'Every hole on the entire board is connected together',
      'Outer +/- power rails run lengthwise; inner terminal strips (a-e and f-j) connect in 5-hole rows separated by the center trench',
      'Inner holes connect lengthwise from row 1 to row 30',
      'Power rails are only connected when a resistor is inserted'
    ],
    answer: 1,
    explanation: 'Power rails (+ and -) run down the long sides. The middle area is divided by a center gap/trench; on each side, 5 holes in the same numbered row (a–e, or f–j) are electrically connected.',
    formula: 'Breadboard: +/- rails lengthwise | a-e & f-j in 5-hole rows'
  },
  {
    id: 'ec-6',
    topic: 'circuits',
    difficulty: 'Core',
    question: 'How do you identify the positive (+) and negative (-) legs of a standard through-hole LED?',
    choices: [
      'LEDs are not polarized and work in either direction',
      'Longer leg = Anode (+); shorter leg / flat edge on plastic rim = Cathode (-)',
      'Shorter leg = Anode (+); longer leg = Cathode (-)',
      'Both legs are always connected to ground'
    ],
    answer: 1,
    explanation: 'An LED is a diode (one-way valve for current). The longer leg is the Anode (+) and the shorter leg (next to the flat notch on the rim) is the Cathode (-, toward ground).',
    formula: 'LED: Long leg = Anode (+) | Short leg / flat edge = Cathode (-)'
  },
  {
    id: 'ec-7',
    topic: 'circuits',
    difficulty: 'Core',
    question: 'A 12V motor draws 0.5 A of current. How much electrical power (in Watts) does it consume?',
    choices: ['6 W', '12.5 W', '24 W', '0.04 W'],
    answer: 0,
    explanation: 'Electrical power is P = V x I = 12 V x 0.5 A = 6 Watts.',
    formula: 'P = V x I = 12 V x 0.5 A = 6 W'
  },
  {
    id: 'ec-8',
    topic: 'circuits',
    difficulty: 'Challenge',
    question: 'You want to power a red LED (2V forward voltage, 20 mA target current) from a 9V battery. What series resistor value is needed?',
    choices: ['100 Ohms', '350 Ohms', '450 Ohms', '700 Ohms'],
    answer: 1,
    explanation: 'First find the voltage the resistor must drop: V_R = V_supply - V_LED = 9 V - 2 V = 7 V. Convert 20 mA to 0.02 A. Then R = V_R / I = 7 / 0.02 = 350 Ohms (in practice you\'d pick the nearest standard value like 330 or 390 Ohms).',
    formula: 'R = (V_s - V_LED) / I = (9 - 2) / 0.02 = 350 Ω'
  },

  // ================= 8. MICRO:BITS AND MOTORS (8) =================
  {
    id: 'mb-1',
    topic: 'microbits-motors',
    difficulty: 'Core',
    question: 'Which list contains ONLY built-in INPUT sensors on a BBC micro:bit?',
    choices: [
      'Buttons A & B, accelerometer, temperature sensor, light sensor',
      '5x5 LED matrix, speaker, servo motor',
      'DC motor, breadboard, 9V battery',
      '3V pin, GND pin, USB cable'
    ],
    answer: 0,
    explanation: 'Inputs gather data from the user or environment: Buttons A & B, accelerometer (tilt/shake), temperature sensor, compass, light sensor, and (on v2) touch logo and microphone. The 5x5 LED grid and speaker are outputs.',
    formula: 'Inputs = Buttons, Accelerometer, Temp, Light, Compass'
  },
  {
    id: 'mb-2',
    topic: 'microbits-motors',
    difficulty: 'Core',
    question: 'How does a standard servo motor differ from a standard DC motor?',
    choices: [
      'A DC motor only turns 90°, while a servo spins at 10,000 RPM',
      'A standard servo moves to a precise target angle (0°–180°) using a control signal, while a DC motor spins continuously',
      'A servo requires only 1 wire',
      'A DC motor cannot reverse direction'
    ],
    answer: 1,
    explanation: 'A standard positional servo has internal feedback gears + a potentiometer so it holds a commanded angle from 0° to 180°. A regular DC motor spins continuously when voltage is applied.',
    formula: 'Standard Servo = 0°-180° angle | DC Motor = continuous spin'
  },
  {
    id: 'mb-3',
    topic: 'microbits-motors',
    difficulty: 'Core',
    question: 'Why should you NOT connect a DC motor directly to a micro:bit GPIO pin (P0, P1, or P2) for power?',
    choices: [
      'micro:bit pins only output AC power',
      'GPIO pins can only supply very small current at 3V — a motor draws far more current and can underperform or damage the micro:bit',
      'DC motors only work with MakeCode Python, not blocks',
      'Pins P0–P2 are strictly for Bluetooth'
    ],
    answer: 1,
    explanation: 'micro:bit pins are signal pins (designed for a few milliamps at 3V). Motors draw hundreds of milliamps, so you must use a motor driver/transistor + external battery pack to supply the motor current safely.',
    formula: 'Signal pin -> Motor Driver / H-bridge -> External Battery -> Motor'
  },
  {
    id: 'mb-4',
    topic: 'microbits-motors',
    difficulty: 'Challenge',
    question: 'A student powers a servo motor from an external 4.5V battery pack and connects the servo\'s orange signal wire to micro:bit Pin P0, but the servo jitters and won\'t obey code. What wire is missing?',
    choices: [
      'A wire connecting the 4.5V battery (+) directly to micro:bit Pin P1',
      'A Common Ground (GND) wire connecting the external battery (-) to the micro:bit GND pin',
      'A second orange signal wire to Pin P2',
      'A 10,000 Ohm resistor on the battery'
    ],
    answer: 1,
    explanation: 'Whenever a micro:bit sends a signal to a component powered by a separate battery pack, BOTH grounds (GND) must be connected together so they share the same 0V reference.',
    formula: 'External Battery GND <-> micro:bit GND = Common Ground'
  },
  {
    id: 'mb-5',
    topic: 'microbits-motors',
    difficulty: 'Core',
    question: 'In MakeCode for micro:bit, what is the difference between the "on start" block and the "forever" block?',
    choices: [
      '"on start" runs repeatedly forever; "forever" runs once',
      '"on start" runs once when powered on/reset; "forever" loops continuously in the background',
      'Both run only when Button A is pressed',
      '"forever" shuts down the micro:bit after 10 seconds'
    ],
    answer: 1,
    explanation: '"on start" is used for one-time initialization (setting variables, homing a servo to 90°). "forever" continuously repeats its code (checking sensors, updating displays/motors).',
    formula: 'on start = runs 1 time | forever = infinite loop'
  },
  {
    id: 'mb-6',
    topic: 'microbits-motors',
    difficulty: 'Core',
    question: 'What are the three wires on a standard hobby servo motor (Red, Brown/Black, Orange/Yellow)?',
    choices: [
      'Red = Signal, Black = Power, Yellow = Ground',
      'Red = Power (+V), Brown/Black = Ground (GND), Orange/Yellow = Control Signal (PWM)',
      'All three wires are interchangeable',
      'Red = Left, Black = Right, Yellow = Stop'
    ],
    answer: 1,
    explanation: 'Standard servo color coding: Red (center wire) = Power (+V), Brown or Black = Ground (GND), and Orange, Yellow, or White = PWM Signal wire connected to a micro:bit pin (like P0).',
    formula: 'Servo: Red (+V) | Brown/Black (GND) | Orange/Yellow (Signal)'
  },
  {
    id: 'mb-7',
    topic: 'microbits-motors',
    difficulty: 'Core',
    question: 'How does an H-bridge motor driver reverse the spin direction of a DC motor?',
    choices: [
      'By flipping the polarity (+ and -) of the voltage applied across the two motor terminals',
      'By physically flipping the motor upside down',
      'By turning off the battery completely',
      'By adding a gear ratio inside the wire'
    ],
    answer: 0,
    explanation: 'A DC motor reverses direction when current flows through it in the opposite direction. An H-bridge uses electronic switches controlled by micro:bit pins to safely flip the motor\'s voltage polarity.',
    formula: 'Reverse polarity (+ / -) -> Reverse DC motor direction'
  },
  {
    id: 'mb-8',
    topic: 'microbits-motors',
    difficulty: 'Challenge',
    question: 'On a micro:bit, analog/PWM write accepts values from 0 to 1023. What does setting a pin to 512 do to an LED or motor driver speed input?',
    choices: [
      'Turns it completely off',
      'Outputs roughly 50% duty cycle (about half brightness or half speed)',
      'Outputs 512 Volts',
      'Rotates a servo 512 degrees'
    ],
    answer: 1,
    explanation: 'PWM (Pulse Width Modulation) rapidly switches the pin HIGH and LOW. 512 / 1023 is approximately 50% duty cycle, delivering half average power for ~50% LED brightness or motor speed.',
    formula: 'Duty Cycle = (Value / 1023) x 100% -> 512/1023 ~= 50%'
  },

  // ================= 9. MECHANICAL ADVANTAGE (8) =================
  {
    id: 'ma-1',
    topic: 'mechanical-advantage',
    difficulty: 'Core',
    question: 'What is the key difference between Ideal Mechanical Advantage (IMA) and Actual Mechanical Advantage (AMA)?',
    choices: [
      'IMA uses real forces; AMA uses distances',
      'IMA is calculated from distances assuming NO friction; AMA is calculated from measured forces and INCLUDES friction',
      'AMA is always larger than IMA',
      'There is no difference; they are always equal'
    ],
    answer: 1,
    explanation: 'IMA = d_e / d_r depends only on geometry/distances (frictionless ideal). AMA = F_r / F_e uses real measured output & input forces, so friction reduces AMA below IMA.',
    formula: 'IMA = d_e / d_r (ideal) | AMA = F_r / F_e (actual)'
  },
  {
    id: 'ma-2',
    topic: 'mechanical-advantage',
    difficulty: 'Core',
    question: 'A wheelchair ramp is 12 ft long along the slope and rises 3 ft vertically. What is the Ideal Mechanical Advantage (IMA) of this inclined plane?',
    choices: ['0.25', '4', '9', '36'],
    answer: 1,
    explanation: 'For an inclined plane, effort distance is the slope length L = 12 ft, and resistance distance is the vertical height H = 3 ft. IMA = L / H = 12 / 3 = 4.',
    formula: 'Inclined Plane: IMA = L / H = 12 / 3 = 4'
  },
  {
    id: 'ma-3',
    topic: 'mechanical-advantage',
    difficulty: 'Core',
    question: 'A machine has an IMA of 5. In real testing, it takes 100 N of effort force to lift a 400 N load. What are the AMA and Efficiency?',
    choices: [
      'AMA = 4, Efficiency = 80%',
      'AMA = 5, Efficiency = 100%',
      'AMA = 0.25, Efficiency = 25%',
      'AMA = 4, Efficiency = 125%'
    ],
    answer: 0,
    explanation: 'Step 1: AMA = F_r / F_e = 400 N / 100 N = 4. Step 2: Efficiency = (AMA / IMA) x 100% = (4 / 5) x 100% = 80%. The missing 20% is lost to friction/heat.',
    formula: 'AMA = 400/100 = 4 | Eff = (4/5) x 100% = 80%'
  },
  {
    id: 'ma-4',
    topic: 'mechanical-advantage',
    difficulty: 'Core',
    question: 'A block-and-tackle pulley system has 4 rope strands directly supporting the moving load. Ignoring friction, how much effort force is needed to lift a 200 N crate?',
    choices: ['200 N', '100 N', '50 N', '800 N'],
    answer: 2,
    explanation: 'For a pulley system, IMA = number of supporting strands lifting the load = 4. Ideal effort force = Load / IMA = 200 N / 4 = 50 N (and you must pull 4x as much rope!).',
    formula: 'Pulley IMA = supporting strands = 4 | F_e = 200 / 4 = 50 N'
  },
  {
    id: 'ma-5',
    topic: 'mechanical-advantage',
    difficulty: 'Core',
    question: 'A steering wheel has a radius of 10 inches and turns an axle with a radius of 2 inches. What is the IMA when effort is applied to the wheel?',
    choices: ['0.2', '5', '8', '20'],
    answer: 1,
    explanation: 'For a wheel and axle with effort on the wheel: IMA = R_effort / R_resistance = 10 in / 2 in = 5.',
    formula: 'Wheel & Axle: IMA = R_effort / R_resistance = 10 / 2 = 5'
  },
  {
    id: 'ma-6',
    topic: 'mechanical-advantage',
    difficulty: 'Challenge',
    question: 'A compound machine combines a lever with MA = 3 and a wheel-and-axle with MA = 4. What is the total Mechanical Advantage of the compound machine?',
    choices: ['7', '12', '1.33', '0.75'],
    answer: 1,
    explanation: 'In a compound machine, individual mechanical advantages MULTIPLY (not add!): MA_total = MA_1 x MA_2 = 3 x 4 = 12.',
    formula: 'MA_total = MA_1 x MA_2 = 3 x 4 = 12'
  },
  {
    id: 'ma-7',
    topic: 'mechanical-advantage',
    difficulty: 'Core',
    question: 'You push a cart with a constant force of 50 N over a distance of 4 meters. How much mechanical work did you perform?',
    choices: ['12.5 J', '54 J', '200 J', '400 J'],
    answer: 2,
    explanation: 'Work = Force x Distance (in the direction of motion): W = 50 N x 4 m = 200 Joules (J).',
    formula: 'W = F x d = 50 N x 4 m = 200 J'
  },
  {
    id: 'ma-8',
    topic: 'mechanical-advantage',
    difficulty: 'Core',
    question: 'Which statement about simple machines and work is ALWAYS true?',
    choices: [
      'A simple machine reduces the total amount of work required',
      'A simple machine can achieve 120% efficiency if well lubricated',
      'A simple machine cannot reduce total work — it trades force for distance (less force over a longer distance)',
      'A single fixed pulley has an IMA of 2'
    ],
    answer: 2,
    explanation: 'By conservation of energy, output work can never exceed input work. Simple machines make tasks easier by trading force for distance (e.g., half the force over twice the distance). A single fixed pulley only has IMA = 1 (it just changes direction).',
    formula: 'W_out <= W_in (Efficiency always <= 100%)'
  }
];

const FLASHCARDS = [
  // Design Process
  { topic: 'design-process', front: 'List the 6 steps of the PLTW Engineering Design Process in order.', back: '1. Define Problem -> 2. Generate Concepts -> 3. Develop a Solution -> 4. Construct & Test Prototype -> 5. Evaluate Solution -> 6. Present Solution.' },
  { topic: 'design-process', front: 'Criteria vs. Constraints', back: 'Criteria = measurable performance goals you want to achieve. Constraints = strict limits you cannot break (budget, time, size, materials).' },
  { topic: 'design-process', front: 'What is a Decision Matrix?', back: 'A table that scores multiple design concepts against weighted criteria to choose the best solution objectively.' },
  { topic: 'design-process', front: 'What does "iterative" mean in engineering design?', back: 'The process is cyclic — you loop back to redesign and retest whenever testing reveals weaknesses.' },

  // Dial Caliper
  { topic: 'dial-caliper', front: 'What are the 4 measurements a dial caliper can take?', back: '1. Outside (lower jaws), 2. Inside (upper jaws), 3. Depth (depth rod), 4. Step (step faces).' },
  { topic: 'dial-caliper', front: 'What is the resolution of a standard inch dial caliper, and how much is 1 full dial revolution?', back: 'Resolution = 0.001" per tick. 1 full revolution = 0.100" (100 ticks).' },
  { topic: 'dial-caliper', front: 'Accuracy vs. Precision', back: 'Accuracy = closeness to the true value. Precision = repeatability / how tightly clustered repeated readings are.' },
  { topic: 'dial-caliper', front: 'How do you zero a dial caliper?', back: 'Wipe the jaws clean, close them gently with the thumb wheel, and rotate the dial bezel until the needle aligns with 0.' },

  // Gear Ratios
  { topic: 'gear-ratios', front: 'Write all four equivalent Gear Ratio (GR) formulas.', back: 'GR = N_out / N_in = d_out / d_in = w_in / w_out = T_out / T_in (Driven / Driver).' },
  { topic: 'gear-ratios', front: 'Small driver -> Large driven (GR > 1): what happens to speed and torque?', back: 'Output speed DECREASES, output torque INCREASES.' },
  { topic: 'gear-ratios', front: 'What does an Idler Gear do?', back: 'Reverses output direction (so input & output spin the same way) and bridges distance between shafts. It does NOT change the gear ratio.' },
  { topic: 'gear-ratios', front: 'How do you find the total GR of a Compound Gear Train?', back: 'Multiply the gear ratio of each meshing stage: GR_total = GR_1 x GR_2. Two gears locked on the same shaft share the same RPM.' },

  // Levers
  { topic: 'levers', front: 'What does the mnemonic "FLE 1-2-3" mean?', back: 'Tells you what is in the MIDDLE of each lever class: 1st = Fulcrum, 2nd = Load, 3rd = Effort.' },
  { topic: 'levers', front: 'Which lever class ALWAYS has IMA > 1, and which ALWAYS has IMA < 1?', back: '2nd class (wheelbarrow, nutcracker) ALWAYS has IMA > 1. 3rd class (tweezers, broom, forearm) ALWAYS has IMA < 1.' },
  { topic: 'levers', front: 'Static Equilibrium (Moment) equation for a lever', back: 'F_e x d_e = F_r x d_r (both distances d_e and d_r are measured from the FULCRUM).' },
  { topic: 'levers', front: 'Give 2 examples of each lever class (1st, 2nd, 3rd).', back: '1st: seesaw, crowbar, scissors. 2nd: wheelbarrow, nutcracker, bottle opener. 3rd: tweezers, fishing rod, broom.' },

  // Isometric Sketches
  { topic: 'isometric-sketches', front: 'At what angle are the receding axes drawn in an isometric sketch?', back: '30° above the horizontal baseline (120° apart from each other), with vertical lines at 90°.' },
  { topic: 'isometric-sketches', front: 'Identify: Solid thick line, Short-dashed line, Long-short-long line.', back: 'Solid = Object/Visible edge. Short-dashed = Hidden line. Long-short-long = Center line.' },
  { topic: 'isometric-sketches', front: 'How are Front, Top, and Right Side views arranged in Glass Box (orthographic) projection?', back: 'Top view directly ABOVE Front (aligned width); Right Side view directly to the RIGHT of Front (aligned height).' },
  { topic: 'isometric-sketches', front: 'What makes the "Best Front View"?', back: 'Shows the longest dimension, most descriptive contour/shape, natural orientation, and fewest hidden lines.' },

  // Tinkercad & 3D Printing
  { topic: 'tinkercad', front: 'What is the 3D printing file pipeline from Tinkercad to the printer?', back: 'Tinkercad CAD -> Export .STL -> Slicer software (Cura/PrusaSlicer) -> .gcode -> FDM 3D Printer.' },
  { topic: 'tinkercad', front: 'How do you cut a hole in Tinkercad 3D?', back: 'Change the cutting shape to "Hole", overlap it with the Solid, select both, and Group (Ctrl+G).' },
  { topic: 'tinkercad', front: 'When do you need 3D printing Supports, and what does Infill % control?', back: 'Supports hold up steep overhangs (> ~45°) and floating parts. Infill % sets internal density (strength vs. filament & print time).' },
  { topic: 'tinkercad', front: 'Why does Tinkercad Circuits show a warning icon on an LED connected directly to a 9V battery?', back: 'Excessive current burns out the LED — you must wire a current-limiting resistor in series with it.' },

  // Electrical Circuits
  { topic: 'circuits', front: 'State Ohm\'s Law and the Electrical Power formula.', back: 'Ohm\'s Law: V = I x R (Volts = Amps x Ohms). Power: P = V x I (Watts).' },
  { topic: 'circuits', front: 'Compare Series vs. Parallel circuits (current, voltage, resistance).', back: 'Series: same I everywhere, V adds, R_t = R1+R2. Parallel: same V per branch, I adds, 1/R_t = 1/R1 + 1/R2 (R_t < smallest R).' },
  { topic: 'circuits', front: 'How are breadboard holes connected internally?', back: 'Outer +/- rails run lengthwise along the edges; inner rows (a-e and f-j) connect in 5-hole groups split by the center trench.' },
  { topic: 'circuits', front: 'Anode vs. Cathode on an LED', back: 'Anode = positive (+), longer leg. Cathode = negative (-), shorter leg & flat edge on rim.' },

  // micro:bits & Motors
  { topic: 'microbits-motors', front: 'DC Motor vs. Standard Servo Motor', back: 'DC Motor: spins continuously (direction via polarity/H-bridge). Standard Servo: moves to exact angles 0°–180° via PWM signal.' },
  { topic: 'microbits-motors', front: 'Why do you need a motor driver & external battery with a micro:bit?', back: 'micro:bit pins only output a few milliamps at 3V — directly powering a motor can underpower it or damage the micro:bit.' },
  { topic: 'microbits-motors', front: 'What is "Common Ground" and why is it required?', back: 'Connecting the external battery GND to the micro:bit GND so both share the same 0V reference for control signals.' },
  { topic: 'microbits-motors', front: 'What are the 3 wire colors on a standard servo motor?', back: 'Red = Power (+V), Brown/Black = Ground (GND), Orange/Yellow = Control Signal (PWM).' },

  // Mechanical Advantage
  { topic: 'mechanical-advantage', front: 'Write the formulas for IMA, AMA, and Efficiency.', back: 'IMA = d_e / d_r. AMA = F_r / F_e. Efficiency = (AMA / IMA) x 100%.' },
  { topic: 'mechanical-advantage', front: 'Why is Efficiency always less than 100% in real machines?', back: 'Friction converts part of the input energy into heat, making AMA < IMA.' },
  { topic: 'mechanical-advantage', front: 'Quick IMA formulas: Ramp, Pulley, Wheel & Axle, Wedge, Screw', back: 'Ramp: L/H. Pulley: # supporting strands. Wheel & Axle: R_e/R_r. Wedge: L/t. Screw: (2*pi*r)/pitch.' },
  { topic: 'mechanical-advantage', front: 'How do you calculate the total MA of a Compound Machine?', back: 'MULTIPLY the MAs of each simple machine: MA_total = MA_1 x MA_2 x ...' }
];
