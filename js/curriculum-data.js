/* ============================================================
   SMART START MANUFACTURING - CURRICULUM DATA
   Populated from: Lesson_Plans_Complete.pdf, Units 1-16
   CPT-Aligned | Grades 10-12 | WEF + AFT Smart Start Program

   HOW TO UPDATE CURRICULUM DATA:
   - Each year (year1=Grade10, year2=Grade11, year3=Grade12)
     contains an array of unit objects.
   - Each unit has instructionalActivities, learningObjectives, etc.
   - The AI handler reads this structure to generate all resources.
   ============================================================ */

const curriculum = {
  year1: {
    gradeLevel: "Grade 10",
    label: "Year 1",
    totalCredits: "4.0",
    totalUnits: 6,
    description: "Foundation year covering workplace safety, quality measurement, CAD design, additive manufacturing, and CNC machining fundamentals.",
    units: [
      {
        unitNumber: "1",
        unitName: "Manufacturing Safety & OSHA-10 Certification",
        duration: "10 weeks (Months 1-2)",
        credits: "0.5",
        prerequisites: "None",
        description: "This foundational unit introduces workplace safety culture, hazard identification, PPE, emergency procedures, and OSHA-10 certification.",
        learningObjectives: [
          "Identify and classify workplace hazards (electrical, mechanical, chemical, ergonomic)",
          "Apply OSHA standards and regulations to manufacturing environments",
          "Demonstrate proper use of PPE and safety equipment",
          "Develop emergency response and evacuation procedures",
          "Earn OSHA-10 certification (passing score on official exam)",
          "Communicate safety concerns and near-miss reports effectively",
          "Understand rights and responsibilities under OSHA regulations",
          "Recognize and prevent common manufacturing hazards"
        ],
        essentialQuestions: [
          "How do safety practices protect workers and improve production efficiency?",
          "What is my responsibility in maintaining a safe workplace?",
          "How do OSHA standards apply to real manufacturing operations?",
          "What are the consequences of ignoring safety protocols?"
        ],
        keyVocabulary: [
          { term: "Hazard", definition: "A source of potential harm or danger in the workplace" },
          { term: "Risk", definition: "The probability that a hazard will cause injury or illness" },
          { term: "PPE", definition: "Personal Protective Equipment worn to minimize exposure to hazards" },
          { term: "OSHA", definition: "Occupational Safety and Health Administration - federal workplace safety agency" },
          { term: "Lockout/Tagout (LOTO)", definition: "Safety procedure to isolate energy sources during maintenance" },
          { term: "Ergonomics", definition: "Study of how to design work to fit the worker" },
          { term: "Near-miss", definition: "An incident that could have resulted in injury but did not" },
          { term: "SDS", definition: "Safety Data Sheet - information about chemical hazards and safe handling" },
          { term: "Machine Guarding", definition: "Physical barriers to prevent contact with moving machine parts" },
          { term: "Confined Space", definition: "Area with limited entry/exit not designed for continuous occupancy" },
          { term: "OSHA Citation", definition: "Official notice of a safety violation with associated penalties" },
          { term: "Incident Report", definition: "Documentation of workplace accidents or near-misses" }
        ],
        instructionalActivities: [
          "Manufacturing Safety Overview - video, discussion, OSHA rights worksheet (2 hrs)",
          "Hazard Identification - scavenger hunt in school lab, photo analysis (2 hrs)",
          "PPE Selection and Proper Use - hands-on demonstration lab (2 hrs)",
          "OSHA-10 Online Training Modules 1-2: Introduction to OSHA, Recognizing Hazards (2 hrs)",
          "OSHA-10 Online Training Modules 3-4: Focus Four Hazards, PPE (2 hrs)",
          "OSHA-10 Online Training Modules 5-6: Health Hazards, Materials Handling (2 hrs)",
          "OSHA-10 Online Training Modules 7-8: Electrical Safety, Fire Prevention (2 hrs)",
          "OSHA-10 Online Training Modules 9-10: Tools and Equipment, Machine Guarding (2 hrs)",
          "Emergency Response & Evacuation - drill, first-aid basics (2 hrs)",
          "Safety Audit Project - students audit the school shop for hazards (3 hrs)",
          "OSHA-10 Exam Preparation - review session, practice test (2 hrs)",
          "OSHA-10 Certification Exam - official proctored exam (2 hrs)",
          "Safety Poster Project - create instructional poster for shop (2 hrs)",
          "Unit 1 Review & Final Assessment (2 hrs)"
        ],
        certificationTarget: "OSHA-10 Certification",
        careerConnections: ["Safety Coordinator", "Safety Inspector", "EHS Specialist", "Manufacturing Supervisor"]
      },
      {
        unitNumber: "2",
        unitName: "Quality Practices & Measurement",
        duration: "5 weeks (Months 2-3)",
        credits: "0.5",
        prerequisites: "Unit 1",
        description: "Introduces measurement tools, quality standards, engineering drawings, and statistical process control in precision manufacturing.",
        learningObjectives: [
          "Use calipers, micrometers, and gauges to measure parts to specification",
          "Read and interpret engineering drawings and GD&T symbols",
          "Apply tolerance concepts and stack-up analysis",
          "Perform quality inspection procedures and document non-conformances",
          "Use Statistical Process Control (SPC) to monitor quality",
          "Understand ISO 9001 quality management standards",
          "Operate a Coordinate Measuring Machine (CMM)",
          "Distinguish between accuracy and precision"
        ],
        essentialQuestions: [
          "Why does measurement accuracy matter in manufacturing?",
          "How do quality standards protect manufacturers and customers?",
          "What is the relationship between tolerances and manufacturing cost?",
          "How do you find and fix quality problems before they become costly defects?"
        ],
        keyVocabulary: [
          { term: "Caliper", definition: "Precision measuring tool for internal, external, and depth measurements" },
          { term: "Micrometer", definition: "High-precision instrument accurate to 0.0001 inches" },
          { term: "Tolerance", definition: "Allowable variation from a specified dimension" },
          { term: "GD&T", definition: "Geometric Dimensioning and Tolerancing - standardized system for engineering drawings" },
          { term: "CMM", definition: "Coordinate Measuring Machine - automated precision measurement system" },
          { term: "SPC", definition: "Statistical Process Control - using statistics to monitor and control quality" },
          { term: "ISO 9001", definition: "International quality management system standard" },
          { term: "Non-conformance", definition: "A part or process that fails to meet specified requirements" },
          { term: "Go/No-Go Gauge", definition: "Quick-check tool verifying a dimension is within tolerance" },
          { term: "Control Chart", definition: "Statistical tool monitoring process stability over time" }
        ],
        instructionalActivities: [
          "Quality in Manufacturing - why quality matters, cost of poor quality",
          "Introduction to Measurement - units, accuracy vs. precision, measurement error",
          "Calipers and Micrometers Lab - hands-on measuring sample parts",
          "Gauges and Go/No-Go Tools - production inspection application",
          "Understanding Tolerances - bilateral vs. unilateral tolerances",
          "Reading Engineering Drawings - orthographic views, section views",
          "GD&T Fundamentals - symbols, datums, feature control frames",
          "Tolerance Stack-Up Analysis - worst-case assembly tolerance",
          "Quality Inspection Procedures - incoming, in-process, final inspection",
          "Statistical Process Control - control charts, Cp/Cpk analysis",
          "Non-Conformance Documentation - writing NCRs, root cause analysis",
          "CMM Operation and Measurement Lab",
          "ISO Quality Systems Overview",
          "Measurement Lab and Final Practice",
          "Unit 2 Review and Assessment"
        ],
        certificationTarget: "MSSC Quality Practices (CPT component)",
        careerConnections: ["Quality Inspector", "Metrology Technician", "Quality Engineer", "CMM Operator"]
      },
      {
        unitNumber: "3",
        unitName: "Introduction to CAD & Design Thinking",
        duration: "5 weeks (Months 3-4)",
        credits: "0.5",
        prerequisites: "Units 1-2",
        description: "Students learn design thinking methodology and CAD software to create 2D technical drawings and 3D parametric models.",
        learningObjectives: [
          "Apply the design thinking process to engineering problems",
          "Create 2D technical drawings using CAD software",
          "Build 3D parametric models using features and constraints",
          "Apply proper dimensioning, tolerancing, and annotation standards",
          "Create drawings following ASME/ANSI drafting standards",
          "Use design constraints and parametric relationships",
          "Develop a design portfolio documenting the process",
          "Collaborate on design projects using shared CAD files"
        ],
        essentialQuestions: [
          "How does the design thinking process lead to better solutions?",
          "How do CAD drawings communicate design intent to manufacturers?",
          "Why must designers consider manufacturing capabilities?",
          "What is the role of iteration in professional engineering design?"
        ],
        keyVocabulary: [
          { term: "CAD", definition: "Computer-Aided Design - software for creating digital engineering drawings and models" },
          { term: "Parametric Modeling", definition: "3D modeling using dimensions and constraints that can be changed" },
          { term: "Feature", definition: "A shape or operation added to a CAD model (extrude, cut, fillet)" },
          { term: "Constraint", definition: "A rule limiting movement or position of geometry in a sketch" },
          { term: "Orthographic Projection", definition: "Showing 3D objects in multiple 2D views" },
          { term: "Design Thinking", definition: "Human-centered problem-solving process with five stages" },
          { term: "Prototype", definition: "An early sample built to test and refine a design concept" },
          { term: "Bill of Materials (BOM)", definition: "Complete list of parts and materials needed for a product" }
        ],
        instructionalActivities: [
          "Design Thinking Introduction - empathy interviews, problem framing",
          "CAD Software Overview - interface navigation, file management",
          "2D Drawing Basics - lines, circles, constraints, dimensioning",
          "3D Modeling Basics - extrude, revolve, cut, fillet operations",
          "Creating Technical Drawings - extracting 2D views from 3D models",
          "Dimensioning and Tolerancing - applying ASME Y14.5 standards",
          "Annotations and Notes - material callouts, specifications",
          "Drawing Standards and Best Practices - title blocks, revision tracking",
          "Advanced 3D Modeling - lofts, sweeps, shell, patterns",
          "Design Constraints and Relationships - fully defined sketches",
          "Design Optimization - lightweight design, material selection",
          "Design Thinking Project - model a solution to a real school problem",
          "CAD Model Creation Project - model a real manufactured part",
          "Collaborative Design - share and review team designs",
          "Design Portfolio Development",
          "Unit 3 Review and Assessment"
        ],
        certificationTarget: "Autodesk Certified User (ACU)",
        careerConnections: ["CAD Designer", "Product Designer", "Manufacturing Engineer", "Industrial Designer"]
      },
      {
        unitNumber: "4",
        unitName: "3D Modeling & Additive Manufacturing",
        duration: "5 weeks (Months 4-5)",
        credits: "0.5",
        prerequisites: "Unit 3",
        description: "Deep dive into additive manufacturing including FDM and SLA/DLP processes. Students design for 3D printing and apply quality control.",
        learningObjectives: [
          "Explain the principles of major additive manufacturing technologies",
          "Design parts optimized for 3D printing (design for AM)",
          "Prepare STL files and configure print parameters in slicing software",
          "Operate FDM and SLA printers safely and effectively",
          "Monitor print quality and troubleshoot common printing issues",
          "Apply post-processing techniques to improve surface finish",
          "Analyze cost and material tradeoffs for printed parts",
          "Understand rapid prototyping applications in manufacturing"
        ],
        essentialQuestions: [
          "How has 3D printing changed the way products are designed and manufactured?",
          "What are the tradeoffs between different additive manufacturing technologies?",
          "How do you design a part that prints successfully with minimal support material?",
          "When should a manufacturer choose 3D printing versus traditional machining?"
        ],
        keyVocabulary: [
          { term: "Additive Manufacturing", definition: "Building parts by adding material layer by layer" },
          { term: "FDM", definition: "Fused Deposition Modeling - 3D printing using plastic filament" },
          { term: "SLA/DLP", definition: "Stereolithography/Digital Light Processing - resin-based high-resolution printing" },
          { term: "STL File", definition: "Standard Triangle Language - file format for 3D printing geometry" },
          { term: "Slicing Software", definition: "Program converting a 3D model into printer machine instructions" },
          { term: "Layer Height", definition: "Thickness of each printed layer; smaller means higher resolution" },
          { term: "Infill", definition: "Internal structure pattern and density of a 3D printed part" },
          { term: "Support Structures", definition: "Temporary material printed under overhangs to prevent collapse" },
          { term: "Post-Processing", definition: "Steps after printing: sanding, painting, annealing, or machining" }
        ],
        instructionalActivities: [
          "Additive Manufacturing Overview - history, technologies, industry applications",
          "3D Printing Technologies - compare FDM, SLA, SLS, DMLS processes",
          "Design for 3D Printing - overhangs, wall thickness, supports, orientation",
          "STL File Preparation - export from CAD, repair files",
          "3D Printer Setup and Calibration - bed leveling, nozzle calibration",
          "FDM Printing Process - load filament, start print, monitor first layers",
          "SLA/DLP Printing Process - resin handling safety, exposure settings",
          "Print Monitoring and Troubleshooting - warping, stringing, delamination",
          "Post-Processing and Finishing - sanding, priming, painting",
          "Quality Control for Printed Parts - dimensional accuracy testing",
          "Cost Analysis and Material Selection - cost-per-part calculations",
          "3D Printing Project - design and print a functional tool holder",
          "Rapid Prototyping Applications - aerospace, medical, automotive cases",
          "Unit 4 Review and Assessment"
        ],
        certificationTarget: "MSSC Manufacturing Processes (component)",
        careerConnections: ["3D Printing Technician", "AM Engineer", "Prototyping Specialist", "Product Development Engineer"]
      },
      {
        unitNumber: "5",
        unitName: "CNC Basics & Programming Fundamentals",
        duration: "5 weeks (Months 5-6)",
        credits: "0.5",
        prerequisites: "Units 1-3",
        description: "Introduction to CNC machine fundamentals, G-code programming, CAM software, and toolpath generation for mills and lathes.",
        learningObjectives: [
          "Identify components of CNC milling machines and lathes",
          "Navigate the CNC coordinate system (X, Y, Z axes)",
          "Write basic G-code programs for machining operations",
          "Use M-codes for machine function control",
          "Use CAM software to generate toolpaths from 3D models",
          "Simulate CNC programs before running on a machine",
          "Select appropriate cutting tools, speeds, and feeds",
          "Optimize CNC programs for efficiency and surface finish"
        ],
        essentialQuestions: [
          "How does a CNC machine read and execute a program?",
          "Why is simulation critical before running a CNC program?",
          "What factors determine the correct speeds and feeds for machining?",
          "How does CAM software connect design intent to machined parts?"
        ],
        keyVocabulary: [
          { term: "CNC", definition: "Computer Numerical Control - automated machine control using programmed instructions" },
          { term: "G-code", definition: "Programming language controlling CNC machine movements and operations" },
          { term: "M-code", definition: "Miscellaneous function codes controlling coolant, spindle, tool changes" },
          { term: "CAM", definition: "Computer-Aided Manufacturing - software generating machine tool paths from CAD" },
          { term: "Toolpath", definition: "The programmed path a cutting tool follows to machine a part" },
          { term: "Spindle Speed (RPM)", definition: "Rotational speed of the cutting tool" },
          { term: "Feed Rate", definition: "Speed at which the tool moves through material (IPM or mm/min)" },
          { term: "Depth of Cut", definition: "How deep the tool cuts into the material per pass" },
          { term: "Work Offset", definition: "Programmed reference point establishing part location on the machine" },
          { term: "Tool Radius Compensation", definition: "G-code command adjusting path based on actual tool diameter" }
        ],
        instructionalActivities: [
          "CNC Machine Overview - types, axis conventions, major components",
          "CNC Coordinate Systems - absolute vs. incremental positioning",
          "G-Code Fundamentals - G00 rapid, G01 linear, G02/G03 arcs, canned cycles",
          "M-Code and Machine Functions - spindle, coolant, tool changes",
          "CAM Software Introduction - importing models, defining operations",
          "Toolpath Generation - facing, pocketing, contouring, drilling",
          "CNC Program Simulation - virtual machining verification",
          "CNC Program Optimization - cycle time and surface finish",
          "Tool Selection and Speeds/Feeds - SFM calculations",
          "CNC Programming Project - write a program to machine a test part",
          "Program Verification and Testing - single-step mode run",
          "Unit 5 Review and Assessment"
        ],
        certificationTarget: "NIMS CNC Machining Level 1 (preparation)",
        careerConnections: ["CNC Programmer", "CAM Engineer", "Machinist", "Manufacturing Technician"]
      },
      {
        unitNumber: "6",
        unitName: "CNC Machining Operations & Hands-On Production",
        duration: "12 weeks (Months 7-10)",
        credits: "1.5",
        prerequisites: "Units 1-5",
        description: "Capstone unit for Grade 10. Students run CNC mills and lathes to produce precision parts with full quality documentation.",
        learningObjectives: [
          "Set up CNC machines with proper tools and work-holding devices",
          "Operate CNC mills and lathes safely and efficiently",
          "Monitor machining processes and adjust parameters",
          "Inspect finished parts for tolerance and quality conformance",
          "Perform routine machine maintenance and troubleshooting",
          "Optimize cutting parameters for efficiency and quality",
          "Complete a production run with full quality documentation"
        ],
        essentialQuestions: [
          "How do machine setup and parameter selection affect part quality?",
          "What monitoring and adjustments are needed during machining?",
          "How can operators prevent tool breakage and machine damage?",
          "What does a professional production run look like from setup to documentation?"
        ],
        keyVocabulary: [
          { term: "Work-Holding", definition: "Device securing the part during machining (chuck, vise, clamp, fixture)" },
          { term: "Tool Offset", definition: "Stored compensation value for tool length and diameter" },
          { term: "Spindle Load Meter", definition: "Indicator showing how hard the spindle is working during cutting" },
          { term: "Coolant", definition: "Fluid cooling the tool and part while flushing away chips" },
          { term: "In-Process Inspection", definition: "Measuring parts during machining to catch problems early" },
          { term: "Surface Finish (Ra)", definition: "Measurement of surface roughness" },
          { term: "Chip Formation", definition: "How material is removed during cutting; indicates correct parameters" },
          { term: "Production Run", definition: "Manufacturing multiple identical parts to specification" }
        ],
        instructionalActivities: [
          "CNC Machine Setup Overview - safety review, startup checklist",
          "Tool Installation and Offset Setting - presetter use, test cuts",
          "Work-Holding and Part Clamping - vise, chuck, fixture plate",
          "Work Offset and Coordinate System Setup - probing part origin",
          "CNC Mill Startup and Operation - first production part",
          "Monitoring Mill Operations - spindle load, tool wear",
          "Parameter Adjustment During Operation",
          "Tool Change and Maintenance - indexable inserts replacement",
          "CNC Lathe Startup and Operation",
          "Turning and Facing Operations",
          "Threading and Special Operations",
          "In-Process Inspection - calipers and micrometers during runs",
          "Final Part Inspection - full dimensional report",
          "Troubleshooting and Problem Solving - chatter, poor finish",
          "Production Planning - routing, time estimates",
          "Production Run Execution - 10+ parts with quality records",
          "Quality Documentation and Analysis - SPC charts",
          "Machine Maintenance and Care - daily/weekly PM",
          "Unit 6 Review and Final Assessment"
        ],
        certificationTarget: "NIMS CNC Machining Level 1 Certification",
        careerConnections: ["CNC Machinist", "Machine Operator", "Manufacturing Technician", "Tool and Die Maker"]
      }
    ]
  },

  year2: {
    gradeLevel: "Grade 11",
    label: "Year 2",
    totalCredits: "3.0",
    totalUnits: 5,
    description: "Intermediate year covering advanced CAD assemblies, materials science, digital twin technology, robotics, and a community capstone project.",
    units: [
      {
        unitNumber: "7",
        unitName: "Intermediate CAD & Assemblies",
        duration: "5 weeks (Months 1-2)",
        credits: "0.5",
        prerequisites: "Unit 3",
        description: "Advanced CAD skills focused on multi-part assemblies, assembly drawings, exploded views, BOM, and design documentation packages.",
        learningObjectives: [
          "Create multi-part assemblies with proper constraints and mates",
          "Analyze assembly motion and verify design functionality",
          "Create assembly drawings with exploded views",
          "Generate Bills of Materials (BOM) from assemblies",
          "Apply GD&T to assembly-level dimensions",
          "Document designs with complete engineering packages",
          "Perform design analysis and simulation",
          "Collaborate on multi-person CAD projects"
        ],
        essentialQuestions: [
          "How does assembly design differ from single-part design?",
          "What information must an assembly drawing communicate to manufacturing?",
          "How do assembly constraints simulate real-world mechanical behavior?",
          "Why is documentation critical in professional design work?"
        ],
        keyVocabulary: [
          { term: "Assembly", definition: "A collection of multiple parts joined together in a CAD model" },
          { term: "Mate/Constraint", definition: "Relationship defining how parts fit together in an assembly" },
          { term: "Exploded View", definition: "Drawing showing parts separated to reveal assembly sequence" },
          { term: "BOM", definition: "Bill of Materials - complete list of parts with quantities and specifications" },
          { term: "Subassembly", definition: "A group of parts forming a component of a larger assembly" },
          { term: "Interference Detection", definition: "CAD tool checking whether parts physically overlap" },
          { term: "Motion Study", definition: "Animation showing how an assembly moves through its range of motion" }
        ],
        instructionalActivities: [
          "Assembly Design Concepts - mates, degrees of freedom, hierarchy",
          "Creating Assemblies in CAD - inserting parts, applying mates",
          "Assembly Constraints and Relationships - coincident, parallel, distance",
          "Assembly Verification and Motion - check interference, animate motion",
          "Creating Assembly Drawings - views, dimensions, balloons",
          "Dimensioning Assembly Drawings - reference vs. driven dimensions",
          "Annotations and Assembly Notes - surface finish, weld symbols",
          "Bill of Materials Creation - automatic BOM from assembly",
          "Creating Assembly Instructions - step-by-step graphics",
          "Exploded Views and Visualization - animation for manufacturing",
          "Design Documentation Package - complete engineering release",
          "Subassemblies and Hierarchy - complex product structures",
          "Design Analysis and Simulation - load analysis, factor of safety",
          "Collaborative Design Project - team-designed product",
          "Assembly Design Final Project",
          "Unit 7 Review and Assessment"
        ],
        certificationTarget: "Autodesk Certified Professional (ACP)",
        careerConnections: ["Mechanical Designer", "Product Engineer", "Design Engineer", "Manufacturing Engineer"]
      },
      {
        unitNumber: "8",
        unitName: "Materials, Metrology & Quality Systems",
        duration: "5 weeks (Months 2-3)",
        credits: "0.5",
        prerequisites: "Unit 2",
        description: "Advanced materials science, precision metrology, and formal quality management including ISO 9001 and continuous improvement methodologies.",
        learningObjectives: [
          "Classify and select materials based on mechanical and chemical properties",
          "Interpret material datasheets and specifications",
          "Perform hardness testing and tensile testing",
          "Apply heat treatment concepts to modify material properties",
          "Operate CMM for complex multi-feature inspection",
          "Apply GD&T in quality control contexts",
          "Understand ISO 9001 quality management requirements",
          "Apply Kaizen and continuous improvement principles"
        ],
        essentialQuestions: [
          "How do material properties determine the right material for a manufacturing application?",
          "What does ISO 9001 certification mean for a manufacturing company?",
          "How does continuous improvement create competitive advantage?",
          "Why must material properties be verified before and after production?"
        ],
        keyVocabulary: [
          { term: "Hardness Testing", definition: "Measuring resistance to indentation (Rockwell, Brinell, Vickers scales)" },
          { term: "Tensile Strength", definition: "Maximum stress a material can withstand before breaking" },
          { term: "Heat Treatment", definition: "Controlled heating/cooling to change material properties" },
          { term: "Annealing", definition: "Heat treatment to soften metal and reduce internal stress" },
          { term: "Kaizen", definition: "Japanese philosophy of continuous incremental improvement" },
          { term: "ISO 9001", definition: "International standard for quality management systems" },
          { term: "Yield Strength", definition: "Stress at which material begins to deform permanently" },
          { term: "Fatigue", definition: "Material failure from repeated cyclic loading below yield strength" }
        ],
        instructionalActivities: [
          "Material Classification and Properties - metals, polymers, ceramics, composites",
          "Material Datasheets and Specifications - reading Matweb, ASM data",
          "Material Selection for Applications - process, property, cost tradeoffs",
          "Heat Treatment and Material Modification - annealing, quenching, tempering",
          "CMM Operation and Setup - fixtures, qualification, routine",
          "CMM Measurement Procedures - feature measurement, reporting",
          "GD&T Application in Quality Control - measuring form, orientation, location",
          "Measurement Uncertainty and Accuracy - calibration, traceability",
          "Hardness Testing Lab - Rockwell and Brinell tests",
          "Tensile Testing and Properties - stress-strain curves",
          "Corrosion and Environmental Testing - salt spray, humidity exposure",
          "ISO 9001 Quality Management - clauses, documentation, auditing",
          "Quality Control Procedures - incoming inspection, first article",
          "Continuous Improvement and Kaizen - 5S, waste elimination",
          "Material and Quality Analysis Project",
          "Unit 8 Review and Assessment"
        ],
        certificationTarget: "MSSC Quality Practices and Measurement (full)",
        careerConnections: ["Materials Engineer", "Metallurgist", "Quality Systems Manager", "Metrologist"]
      },
      {
        unitNumber: "9",
        unitName: "Digital Twins & Simulation Technology",
        duration: "5 weeks (Months 3-4)",
        credits: "0.5",
        prerequisites: "Units 3, 8",
        description: "Introduction to digital twin concepts and simulation software for stress analysis, thermal modeling, motion studies, and predictive maintenance.",
        learningObjectives: [
          "Explain digital twin concepts and Industry 4.0 applications",
          "Create virtual machine models for simulation",
          "Perform basic mechanical and stress analysis simulations",
          "Conduct motion studies and kinematics analysis",
          "Understand thermal and fluid simulation basics",
          "Validate simulation results against physical testing",
          "Apply simulation to predictive maintenance scenarios",
          "Present digital twin findings professionally"
        ],
        essentialQuestions: [
          "What is a digital twin and how does it save money in manufacturing?",
          "How can simulation replace or reduce physical prototyping?",
          "What are the limits of simulation vs. real-world testing?",
          "How are companies using digital twins to predict equipment failures?"
        ],
        keyVocabulary: [
          { term: "Digital Twin", definition: "A virtual replica of a physical machine or system mirroring real-world behavior" },
          { term: "FEA", definition: "Finite Element Analysis - simulation dividing structures to calculate stress" },
          { term: "CFD", definition: "Computational Fluid Dynamics - simulation of fluid flow and heat transfer" },
          { term: "Kinematics", definition: "Study of motion without considering forces" },
          { term: "Simulation Validation", definition: "Comparing simulation results to physical test data" },
          { term: "Predictive Maintenance", definition: "Using data to predict equipment failure before it happens" },
          { term: "Von Mises Stress", definition: "Combined stress measure used to predict yielding in materials" }
        ],
        instructionalActivities: [
          "Digital Twin Concepts - IoT sensors, data streams, virtual models",
          "Virtual Machine Modeling - building parametric machine models",
          "Simulation Software Overview - FEA tools in SolidWorks/Fusion 360",
          "Basic Mechanical Simulation - applying loads and constraints",
          "Motion Studies and Kinematics - mechanism animation and analysis",
          "Stress Analysis Fundamentals - factor of safety, failure modes",
          "Thermal Simulation - heat sources, conduction, convection",
          "Fluid Dynamics Basics - flow visualization, pressure drop",
          "Multi-Physics Simulation - coupled thermal-structural analysis",
          "Simulation Validation - compare to physical test results",
          "Predictive Maintenance Modeling - sensor data and failure prediction",
          "Digital Twin Applications - real industry case studies",
          "Simulation Project - full analysis report on a manufacturing component",
          "Unit 9 Review and Assessment"
        ],
        certificationTarget: "Industry 4.0 Digital Technologies (component)",
        careerConnections: ["Simulation Engineer", "Digital Twin Specialist", "Reliability Engineer", "Process Engineer"]
      },
      {
        unitNumber: "10",
        unitName: "Robotics & Automation Fundamentals",
        duration: "5 weeks (Months 4-5)",
        credits: "0.5",
        prerequisites: "Units 3, 5",
        description: "Introduction to industrial robotics, robot programming, path planning, end-effectors, safety, and automated cell design.",
        learningObjectives: [
          "Identify major types of industrial robots and their applications",
          "Understand robot anatomy: joints, links, end-effectors, controllers",
          "Program basic robot movements using teach pendant and offline software",
          "Plan and optimize robot paths for manufacturing tasks",
          "Design automated manufacturing cell layouts",
          "Apply robot safety standards and guarding requirements",
          "Integrate vision systems with robot guidance",
          "Simulate and verify robot programs before deployment"
        ],
        essentialQuestions: [
          "What types of manufacturing jobs are best suited for robots?",
          "How do programmers tell a robot what to do?",
          "What safety systems protect humans working alongside robots?",
          "How are robots changing career opportunities in manufacturing?"
        ],
        keyVocabulary: [
          { term: "End-Effector", definition: "The robot tool interacting with parts (gripper, welder, drill, camera)" },
          { term: "Teach Pendant", definition: "Handheld device used to manually program robot movements" },
          { term: "Degrees of Freedom (DOF)", definition: "Number of independent axes a robot can move" },
          { term: "Payload", definition: "Maximum weight a robot can carry at its wrist" },
          { term: "Work Envelope", definition: "The 3D space a robot arm can reach" },
          { term: "Cobot", definition: "Collaborative robot designed to work safely alongside humans" },
          { term: "PLC", definition: "Programmable Logic Controller - industrial computer controlling automated systems" },
          { term: "Vision System", definition: "Camera and software enabling robots to see and locate parts" }
        ],
        instructionalActivities: [
          "Robotics Overview and Applications - welding, assembly, pick-and-place",
          "Robot Types and Configurations - SCARA, articulated, delta, cartesian",
          "Robot Anatomy and Components - joints, links, motors, controllers",
          "Robot Kinematics and Motion - forward and inverse kinematics",
          "Robot Programming Basics - waypoints, speeds, I/O signals",
          "Robot Simulation Software - RoboDK or similar platform",
          "Teach Pendant Operation - jogging, recording positions",
          "Path Planning and Trajectory - smooth motion, singularity avoidance",
          "End-Effectors and Tooling - gripper design, tool changers",
          "Robot Safety and Guarding - ISO 10218, light curtains, safety zones",
          "Automated Cell Design - layout, conveyors, fixtures",
          "Vision System Integration - 2D/3D camera guidance",
          "Robotics Project - program a robot to complete a manufacturing task",
          "Unit 10 Review and Assessment"
        ],
        certificationTarget: "Robot Operator Certification (component)",
        careerConnections: ["Robotics Technician", "Automation Engineer", "Robot Programmer", "Systems Integrator"]
      },
      {
        unitNumber: "11",
        unitName: "Community Capstone & Industry Partnership",
        duration: "5 weeks (Months 5-6)",
        credits: "0.5",
        prerequisites: "Units 7-10",
        description: "Students apply all Year 2 skills to design and build a solution for a real community partner challenge, culminating in a professional presentation.",
        learningObjectives: [
          "Define a real-world problem in collaboration with a community partner",
          "Apply the full engineering design process from problem to solution",
          "Fabricate and test a prototype using available manufacturing processes",
          "Document the project with engineering drawings, BOM, and test reports",
          "Present findings professionally to community stakeholders",
          "Reflect on learning and identify areas for improvement",
          "Demonstrate professional communication and teamwork skills"
        ],
        essentialQuestions: [
          "How do engineers solve problems that matter to real communities?",
          "What does it look like to apply everything you have learned to one big project?",
          "How do you communicate technical solutions to non-technical audiences?",
          "What makes a manufacturing solution worth implementing?"
        ],
        keyVocabulary: [
          { term: "Community Partner", definition: "Local business or organization providing a real design challenge" },
          { term: "Design Brief", definition: "Document defining project requirements, constraints, and success criteria" },
          { term: "Prototype", definition: "Physical test model built to validate design concepts" },
          { term: "Validation", definition: "Testing to confirm the design meets stated requirements" },
          { term: "Technical Report", definition: "Professional document describing project background, methods, and results" },
          { term: "Stakeholder", definition: "Person or group with interest in the project outcome" }
        ],
        instructionalActivities: [
          "Community Partner Engagement - site visit, problem definition meeting",
          "Project Definition and Planning - scope, schedule, roles",
          "Design and Engineering - CAD models, simulations, material selection",
          "Prototype Development - fabrication in school lab",
          "Testing and Validation - measure against design requirements",
          "Documentation and Reporting - technical report and drawings",
          "Community Presentation - present solution to partner",
          "Reflection and Learning - what worked, what to improve",
          "Unit 11 Review and Final Assessment"
        ],
        certificationTarget: "Capstone Portfolio (all CPT components)",
        careerConnections: ["Project Engineer", "Manufacturing Engineer", "Industrial Designer", "Product Manager"]
      }
    ]
  },

  year3: {
    gradeLevel: "Grade 12",
    label: "Year 3",
    totalCredits: "4.0",
    totalUnits: 5,
    description: "Advanced year covering simulation mastery, intelligent robotics, employer challenge capstone, entrepreneurship, and CPT certification preparation.",
    units: [
      {
        unitNumber: "12",
        unitName: "Advanced Manufacturing Systems & Digital Twins",
        duration: "5 weeks (Months 1-2)",
        credits: "0.5",
        prerequisites: "Unit 9",
        description: "Advanced FEA, vibration analysis, thermal simulation, nonlinear analysis, and digital twin integration with live sensor data.",
        learningObjectives: [
          "Create high-fidelity digital twins with live data integration",
          "Perform FEA for stress, vibration, and thermal analysis",
          "Apply topology optimization for lightweight design",
          "Validate simulation models against physical test data",
          "Model predictive maintenance systems using sensor data",
          "Integrate Industry 4.0 data with simulation environments",
          "Present advanced simulation findings to industry audiences"
        ],
        essentialQuestions: [
          "How do advanced simulations reduce time-to-market in manufacturing?",
          "What data do companies need to build accurate digital twins?",
          "How does predictive maintenance prevent costly equipment failures?",
          "What is the future of manufacturing in an AI-driven world?"
        ],
        keyVocabulary: [
          { term: "FEA", definition: "Finite Element Analysis - computational method for stress, heat, and vibration analysis" },
          { term: "Topology Optimization", definition: "Algorithm removing unnecessary material while maintaining structural performance" },
          { term: "Modal Analysis", definition: "Finding the natural vibration frequencies of a structure" },
          { term: "Condition Monitoring", definition: "Continuously tracking equipment health through sensor data" },
          { term: "Industry 4.0", definition: "Fourth industrial revolution integrating cyber-physical systems and IoT" },
          { term: "OPC-UA", definition: "Machine communication protocol for Industry 4.0 data exchange" }
        ],
        instructionalActivities: [
          "High-Fidelity Digital Twin Creation - IoT sensor integration",
          "FEA Fundamentals - mesh creation, boundary conditions, load application",
          "Stress Analysis and Optimization - identify failure points, reduce weight",
          "Vibration and Modal Analysis - resonance frequencies, damping",
          "Thermal Analysis and Heat Transfer - steady-state and transient",
          "Nonlinear and Transient Analysis - dynamic loading scenarios",
          "Design Optimization Using Simulation - generative design",
          "Simulation Validation and Verification - physical test correlation",
          "Predictive Maintenance Modeling - sensor data to failure prediction",
          "Condition Monitoring and Data Integration - live dashboards",
          "Advanced Industry 4.0 Applications - smart factory case studies",
          "Advanced Simulation Project - full FEA report for a real part",
          "Unit 12 Review and Assessment"
        ],
        certificationTarget: "CSWA-S Simulation (SolidWorks Simulation Associate)",
        careerConnections: ["FEA Analyst", "Simulation Engineer", "Digital Manufacturing Engineer", "R&D Engineer"]
      },
      {
        unitNumber: "13",
        unitName: "Advanced Robotics & Intelligent Systems Integration",
        duration: "10 weeks (Months 2-4)",
        credits: "1.0",
        prerequisites: "Unit 10",
        description: "Advanced robotics including multi-robot coordination, machine learning for quality inspection, computer vision, cobots, and intelligent automated cell design.",
        learningObjectives: [
          "Program multi-robot coordinated manufacturing systems",
          "Integrate machine vision for robot guidance and inspection",
          "Apply machine learning fundamentals to quality control",
          "Program collaborative robots (cobots) for human-robot work",
          "Design complex automated cells with multiple process stations",
          "Apply AI-powered visual inspection to manufacturing defect detection",
          "Develop predictive analytics models for manufacturing processes"
        ],
        essentialQuestions: [
          "How does machine learning improve robot performance over time?",
          "What does AI-powered quality inspection mean for human inspectors?",
          "How do engineers design safe environments for collaborative robots?",
          "What manufacturing jobs will be most impacted by intelligent automation?"
        ],
        keyVocabulary: [
          { term: "Machine Learning", definition: "AI systems that improve performance through data without explicit programming" },
          { term: "Neural Network", definition: "AI model inspired by the human brain used for pattern recognition" },
          { term: "Computer Vision", definition: "AI ability to interpret and analyze digital images and video" },
          { term: "Cobot", definition: "Collaborative robot designed to work safely with humans without hard guarding" },
          { term: "Reinforcement Learning", definition: "AI training method using reward and penalty feedback" },
          { term: "Deep Learning", definition: "Multi-layer neural network for complex pattern recognition" },
          { term: "AOI", definition: "Automated Optical Inspection - machine vision for quality checking" }
        ],
        instructionalActivities: [
          "Multi-Robot Coordination - sequencing, handshaking, shared zones",
          "Advanced Robot Programming Techniques - macro programs, sub-routines",
          "Robot Vision Integration - 2D/3D camera calibration and guidance",
          "Collaborative Robot Programming - force sensing, safety modes",
          "Machine Learning Fundamentals - supervised vs. unsupervised learning",
          "Deep Learning and Neural Networks - training image classification models",
          "Computer Vision with Deep Learning - defect detection with CNNs",
          "Machine Learning for Quality Control - real defect classification project",
          "Advanced Vision System Design - multi-camera inspection station",
          "AI-Powered Quality Inspection - build and test an inspection system",
          "Predictive Analytics for Manufacturing - failure prediction models",
          "Reinforcement Learning for Control - simulation-based robot training",
          "Complex Automated Cell Design - multi-robot production cell",
          "System Integration and Testing - full cell commissioning",
          "Flexible and Reconfigurable Manufacturing - modular cell design",
          "Unit 13 Review and Assessment"
        ],
        certificationTarget: "Advanced Robotics Certification",
        careerConnections: ["Robotics Engineer", "AI/ML Engineer for Manufacturing", "Automation Specialist", "Systems Integrator"]
      },
      {
        unitNumber: "14",
        unitName: "Employer Challenge & Real-World Manufacturing Problem",
        duration: "10 weeks (Months 4-6)",
        credits: "1.0",
        prerequisites: "Units 12-13",
        description: "Students receive a real manufacturing challenge from an industry partner and develop a complete solution with professional presentation to the employer.",
        learningObjectives: [
          "Analyze a real-world manufacturing problem systematically",
          "Develop and evaluate multiple solution strategies",
          "Plan and execute a project to professional standards",
          "Design, build, and test a solution prototype",
          "Create professional technical documentation",
          "Present to industry stakeholders with confidence",
          "Develop a professional portfolio and career plan"
        ],
        essentialQuestions: [
          "What does a real manufacturing engineering project look like?",
          "How do you manage a complex project with real deadlines?",
          "What makes a technical presentation compelling to industry professionals?",
          "How does this experience prepare me for a career in manufacturing?"
        ],
        keyVocabulary: [
          { term: "RFP", definition: "Request for Proposal - formal document describing a problem and requesting solutions" },
          { term: "Project Charter", definition: "Document formally authorizing a project and defining scope" },
          { term: "Gantt Chart", definition: "Visual project schedule showing tasks, duration, and dependencies" },
          { term: "ROI", definition: "Return on Investment - measuring financial benefit of a solution" },
          { term: "Technical Report", definition: "Formal document documenting background, methodology, results, recommendations" },
          { term: "Executive Summary", definition: "Brief overview of a report for decision-makers" }
        ],
        instructionalActivities: [
          "Industry Partner Engagement - problem presentation and Q&A",
          "Problem Analysis and Research - root cause analysis, data collection",
          "Solution Strategy Development - brainstorm and evaluate options",
          "Project Planning and Timeline - Gantt chart, milestones, resources",
          "Design and Engineering - full CAD, simulation, programming",
          "Prototype Development - fabrication and assembly",
          "Testing and Validation - performance against requirements",
          "Solution Refinement - incorporate feedback and improve",
          "Professional Documentation - complete engineering package",
          "Technical Report Writing - formal report",
          "Presentation Development - slides, demo, Q&A preparation",
          "Presentation to Employer - live professional presentation",
          "Portfolio Development - showcase of all three years",
          "Career Exploration and Networking - industry panel",
          "Professional Development Planning",
          "Unit 14 Review and Final Assessment"
        ],
        certificationTarget: "CPT Exam Preparation (all domains)",
        careerConnections: ["Manufacturing Engineer", "Project Engineer", "Process Engineer", "Plant Manager"]
      },
      {
        unitNumber: "15",
        unitName: "Entrepreneurship, Business Skills & Career Planning",
        duration: "10 weeks (Months 6-8)",
        credits: "1.0",
        prerequisites: "Units 12-14",
        description: "Manufacturing business operations, business plan development, and detailed career pathway planning aligned to manufacturing interests.",
        learningObjectives: [
          "Understand manufacturing business models and market dynamics",
          "Develop a basic business plan for a manufacturing startup",
          "Perform market research and competitive analysis",
          "Calculate manufacturing costs and pricing strategies",
          "Create a marketing strategy for a manufacturing product",
          "Understand supply chain and inventory management",
          "Develop a personalized career pathway plan",
          "Build a professional LinkedIn profile and resume"
        ],
        essentialQuestions: [
          "What does it take to start a manufacturing business?",
          "How do manufacturers determine if a product is worth making?",
          "What career paths are available in advanced manufacturing?",
          "How can a manufacturing education lead to entrepreneurship?"
        ],
        keyVocabulary: [
          { term: "Business Plan", definition: "Document describing a business idea, market, operations, and finances" },
          { term: "Gross Margin", definition: "Revenue minus cost of goods sold - measures profitability before overhead" },
          { term: "Supply Chain", definition: "Network of suppliers, manufacturers, and distributors delivering a product" },
          { term: "Make-or-Buy Decision", definition: "Analysis determining whether to manufacture or purchase a component" },
          { term: "Lean Manufacturing", definition: "Production philosophy focused on eliminating waste" },
          { term: "Value Proposition", definition: "Unique reason customers choose your product or service" }
        ],
        instructionalActivities: [
          "Manufacturing Business Overview - business models, industry structure",
          "Business Plan Development - executive summary, market analysis",
          "Market Research and Analysis - target customers, market size",
          "Competitive Analysis - competitor mapping, differentiation",
          "Manufacturing Cost Analysis - COGS, overhead allocation",
          "Pricing Strategy Development - cost-plus, value-based, competitive",
          "Financial Projections - income statement, cash flow, break-even",
          "Funding and Financial Management - loans, investors, bootstrapping",
          "Product Branding - naming, positioning, visual identity",
          "Marketing Strategy - channels, messaging, content",
          "Digital Marketing and Social Media - LinkedIn for manufacturing",
          "Supply Chain and Inventory Management - JIT, MRP basics",
          "Business Plan Presentation - pitch to a panel",
          "Career Pathway Planning",
          "Unit 15 Review and Assessment"
        ],
        certificationTarget: "CPT Career Readiness Module",
        careerConnections: ["Manufacturing Entrepreneur", "Operations Manager", "Sales Engineer", "Supply Chain Manager"]
      },
      {
        unitNumber: "16",
        unitName: "Portfolio Development & Industry Certification",
        duration: "5 weeks (Months 8-9)",
        credits: "0.5",
        prerequisites: "Units 12-15",
        description: "Students compile their three-year portfolio, prepare for the CPT exam, and participate in a professional portfolio showcase event.",
        learningObjectives: [
          "Organize and curate a professional three-year portfolio",
          "Select work samples demonstrating CPT competency areas",
          "Write professional reflections on learning and growth",
          "Prepare for and pass the CPT Industry Certification Exam",
          "Develop LinkedIn profile and professional resume",
          "Practice professional interview skills",
          "Present portfolio confidently to industry guests",
          "Plan next steps: college, apprenticeship, or direct employment"
        ],
        essentialQuestions: [
          "What evidence best demonstrates my manufacturing competency?",
          "How do I present three years of work as a coherent professional story?",
          "What does CPT certification mean to employers?",
          "What are my next steps after completing this program?"
        ],
        keyVocabulary: [
          { term: "Portfolio", definition: "Curated collection of work samples demonstrating skills and achievements" },
          { term: "CPT", definition: "Certified Production Technician - industry-recognized manufacturing certification from MSSC" },
          { term: "Apprenticeship", definition: "Structured on-the-job training program combining work and study" },
          { term: "Technical Interview", definition: "Job interview testing specific technical knowledge and problem-solving" },
          { term: "Professional Network", definition: "Connections with industry professionals who can provide opportunities and advice" }
        ],
        instructionalActivities: [
          "Portfolio Organization and Structure - sections, themes, navigation",
          "Work Sample Selection and Curation - choosing best evidence",
          "Documentation Compilation - drawings, reports, certifications",
          "Reflection and Learning Narrative - written reflections per unit",
          "Portfolio Presentation Development - slides and talking points",
          "Industry Certification Preparation - CPT domain review",
          "CPT Exam Preparation - practice tests, study strategies",
          "Professional Networking and LinkedIn - profile optimization",
          "Job Search and Interview Preparation - mock interviews",
          "Portfolio Showcase Event - present to industry guests",
          "Unit 16 Review and Final Assessment"
        ],
        certificationTarget: "MSSC Certified Production Technician (CPT) - Full Certification",
        careerConnections: ["All Advanced Manufacturing Careers", "College Engineering Programs", "Registered Apprenticeships"]
      }
    ]
  }
};

// Helper functions
function getAllLessons() {
  const lessons = [];
  ['year1','year2','year3'].forEach(year => {
    curriculum[year].units.forEach(unit => {
      unit.instructionalActivities.forEach((activity, idx) => {
        lessons.push({ year, gradeLevel: curriculum[year].gradeLevel, unitNumber: unit.unitNumber, unitName: unit.unitName, lessonName: activity, lessonIndex: idx + 1, unitData: unit });
      });
    });
  });
  return lessons;
}

function getUnitsByYear(year) { return curriculum[year]?.units || []; }
function getUnitById(year, unitNumber) { return curriculum[year]?.units.find(u => u.unitNumber === unitNumber); }
function getYearLabel(year) { return curriculum[year]?.label || year; }
function getAllUnitsFlat() {
  const flat = [];
  ['year1','year2','year3'].forEach(year => {
    curriculum[year].units.forEach(unit => { flat.push({ year, yearLabel: curriculum[year].label, gradeLevel: curriculum[year].gradeLevel, ...unit }); });
  });
  return flat;
}

function parseCurriculumUpdate(googleDocContent, targetYear, targetUnitNumber) {
  // INSERT CURRICULUM DATA HERE when teacher uploads updated Google Doc
  console.log('[Curriculum Parser] Parsing update for', targetYear, 'Unit', targetUnitNumber);
}

if (typeof module !== 'undefined') {
  module.exports = { curriculum, getAllLessons, getUnitsByYear, getUnitById, getYearLabel, getAllUnitsFlat };
}
