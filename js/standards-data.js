/* ============================================================
   SMART START MANUFACTURING — STANDARDS DATABASE
   CTE, MSSC, NIMS, AWS, OSHA standards reference structure
   NOTE: AI-generated alignments must be verified against
   current state DOE publications before official use.
   ============================================================ */

const standardsFrameworks = {
  CTE: {
    name: "CTE Standards",
    description: "Career & Technical Education Standards by State",
    note: "State CTE standards vary significantly. Verify against current state DOE publications.",
    states: {
      "Alabama": { code: "AL-CTE-MFG", name: "Alabama CTE Manufacturing Standards" },
      "Alaska": { code: "AK-CTE-MFG", name: "Alaska CTE Manufacturing Standards" },
      "Arizona": { code: "AZ-CTE-MFG", name: "Arizona CTE Manufacturing Standards" },
      "Arkansas": { code: "AR-CTE-MFG", name: "Arkansas CTE Manufacturing Standards" },
      "California": { code: "CA-CTE-MFG", name: "California CTE Manufacturing & Product Development" },
      "Colorado": { code: "CO-CTE-MFG", name: "Colorado CTE Manufacturing Standards" },
      "Connecticut": { code: "CT-CTE-MFG", name: "Connecticut CTE Manufacturing Standards" },
      "Delaware": { code: "DE-CTE-MFG", name: "Delaware CTE Manufacturing Standards" },
      "District of Columbia": { code: "DC-CTE-MFG", name: "DC CTE Manufacturing Standards" },
      "Florida": { code: "FL-CTE-MFG", name: "Florida CTE Manufacturing Standards" },
      "Georgia": { code: "GA-CTE-MFG", name: "Georgia CTE Manufacturing Standards" },
      "Hawaii": { code: "HI-CTE-MFG", name: "Hawaii CTE Manufacturing Standards" },
      "Idaho": { code: "ID-CTE-MFG", name: "Idaho CTE Manufacturing Standards" },
      "Illinois": { code: "IL-CTE-MFG", name: "Illinois CTE Manufacturing Standards" },
      "Indiana": { code: "IN-CTE-MFG", name: "Indiana CTE Manufacturing Standards" },
      "Iowa": { code: "IA-CTE-MFG", name: "Iowa CTE Manufacturing Standards" },
      "Kansas": { code: "KS-CTE-MFG", name: "Kansas CTE Manufacturing Standards" },
      "Kentucky": { code: "KY-CTE-MFG", name: "Kentucky CTE Manufacturing Standards" },
      "Louisiana": { code: "LA-CTE-MFG", name: "Louisiana CTE Manufacturing Standards" },
      "Maine": { code: "ME-CTE-MFG", name: "Maine CTE Manufacturing Standards" },
      "Maryland": { code: "MD-CTE-MFG", name: "Maryland CTE Manufacturing Standards" },
      "Massachusetts": { code: "MA-CTE-MFG", name: "Massachusetts CTE Manufacturing Standards" },
      "Michigan": { code: "MI-CTE-MFG", name: "Michigan CTE Manufacturing Standards" },
      "Minnesota": { code: "MN-CTE-MFG", name: "Minnesota CTE Manufacturing Standards" },
      "Mississippi": { code: "MS-CTE-MFG", name: "Mississippi CTE Manufacturing Standards" },
      "Missouri": { code: "MO-CTE-MFG", name: "Missouri CTE Manufacturing Standards" },
      "Montana": { code: "MT-CTE-MFG", name: "Montana CTE Manufacturing Standards" },
      "Nebraska": { code: "NE-CTE-MFG", name: "Nebraska CTE Manufacturing Standards" },
      "Nevada": { code: "NV-CTE-MFG", name: "Nevada CTE Manufacturing Standards" },
      "New Hampshire": { code: "NH-CTE-MFG", name: "New Hampshire CTE Manufacturing Standards" },
      "New Jersey": { code: "NJ-CTE-MFG", name: "New Jersey CTE Manufacturing Standards" },
      "New Mexico": { code: "NM-CTE-MFG", name: "New Mexico CTE Manufacturing Standards" },
      "New York": { code: "NY-CTE-MFG", name: "New York CTE Manufacturing Standards" },
      "North Carolina": { code: "NC-CTE-MFG", name: "North Carolina CTE Manufacturing Standards" },
      "North Dakota": { code: "ND-CTE-MFG", name: "North Dakota CTE Manufacturing Standards" },
      "Ohio": { code: "OH-CTE-MFG", name: "Ohio CTE Manufacturing Standards" },
      "Oklahoma": { code: "OK-CTE-MFG", name: "Oklahoma CTE Manufacturing Standards" },
      "Oregon": { code: "OR-CTE-MFG", name: "Oregon CTE Manufacturing Standards" },
      "Pennsylvania": { code: "PA-CTE-MFG", name: "Pennsylvania CTE Manufacturing Standards" },
      "Rhode Island": { code: "RI-CTE-MFG", name: "Rhode Island CTE Manufacturing Standards" },
      "South Carolina": { code: "SC-CTE-MFG", name: "South Carolina CTE Manufacturing Standards" },
      "South Dakota": { code: "SD-CTE-MFG", name: "South Dakota CTE Manufacturing Standards" },
      "Tennessee": { code: "TN-CTE-MFG", name: "Tennessee CTE Manufacturing Standards" },
      "Texas": { code: "TX-CTE-MFG", name: "Texas CTE Manufacturing TEKS" },
      "Utah": { code: "UT-CTE-MFG", name: "Utah CTE Manufacturing Standards" },
      "Vermont": { code: "VT-CTE-MFG", name: "Vermont CTE Manufacturing Standards" },
      "Virginia": { code: "VA-CTE-MFG", name: "Virginia CTE Manufacturing Standards" },
      "Washington": { code: "WA-CTE-MFG", name: "Washington CTE Manufacturing Standards" },
      "West Virginia": { code: "WV-CTE-MFG", name: "West Virginia CTE Manufacturing Standards" },
      "Wisconsin": { code: "WI-CTE-MFG", name: "Wisconsin CTE Manufacturing Standards" },
      "Wyoming": { code: "WY-CTE-MFG", name: "Wyoming CTE Manufacturing Standards" }
    }
  },

  MSSC: {
    name: "MSSC / CPT Standards",
    description: "Manufacturing Skill Standards Council — Certified Production Technician",
    website: "https://www.msscusa.org",
    certifications: ["CPT", "CLTD", "CPIM"],
    areas: [
      {
        code: "MSSC-S",
        name: "Safety",
        description: "Safety practices and OSHA compliance in manufacturing environments",
        competencies: [
          "Identify workplace hazards and apply risk assessment",
          "Demonstrate proper use and selection of PPE",
          "Follow OSHA lockout/tagout procedures",
          "Respond to emergency situations",
          "Understand OSHA rights and responsibilities"
        ]
      },
      {
        code: "MSSC-Q",
        name: "Quality Practices & Measurement",
        description: "Quality systems, measurement tools, and process control",
        competencies: [
          "Use precision measurement tools (calipers, micrometers, gauges)",
          "Read and interpret engineering drawings and GD&T",
          "Apply SPC and control chart analysis",
          "Understand ISO quality management systems",
          "Document non-conformances and corrective actions"
        ]
      },
      {
        code: "MSSC-MP",
        name: "Manufacturing Processes & Production",
        description: "Production operations, setup, and process optimization",
        competencies: [
          "Set up and operate production equipment",
          "Monitor and adjust production processes",
          "Plan and schedule production runs",
          "Apply lean manufacturing principles",
          "Document production records"
        ]
      },
      {
        code: "MSSC-MA",
        name: "Maintenance Awareness",
        description: "Preventive and predictive maintenance principles",
        competencies: [
          "Perform routine preventive maintenance tasks",
          "Identify signs of equipment wear and failure",
          "Follow maintenance documentation procedures",
          "Understand reliability and predictive maintenance",
          "Apply 5S workplace organization principles"
        ]
      }
    ]
  },

  NIMS: {
    name: "NIMS Standards",
    description: "National Institute for Metalworking Skills",
    website: "https://www.nims-skills.org",
    areas: [
      {
        code: "NIMS-CNC-L1",
        name: "CNC Machining Level 1",
        description: "Fundamental CNC machine operation, setup, and programming",
        competencies: [
          "Set up and operate CNC machining centers",
          "Write and edit basic CNC programs (G-code, M-code)",
          "Perform tool length and diameter offsets",
          "Conduct in-process measurement and inspection",
          "Perform routine machine maintenance"
        ]
      },
      {
        code: "NIMS-CNC-L2",
        name: "CNC Machining Level 2",
        description: "Advanced CNC programming and multi-axis machining",
        competencies: [
          "Program complex parts using CAM software",
          "Set up and operate multi-axis CNC machines",
          "Optimize toolpaths for efficiency",
          "Troubleshoot advanced machining problems"
        ]
      },
      {
        code: "NIMS-M",
        name: "Measurement, Materials & Safety",
        description: "Precision measurement, materials, and shop safety",
        competencies: [
          "Use precision instruments for dimensional inspection",
          "Read engineering drawings and GD&T symbols",
          "Identify material types and properties",
          "Apply shop safety and OSHA standards"
        ]
      },
      {
        code: "NIMS-CAD",
        name: "CAD/CAM",
        description: "Computer-aided design and manufacturing",
        competencies: [
          "Create 2D and 3D CAD models",
          "Generate CAM toolpaths from CAD models",
          "Apply GD&T to CAD drawings",
          "Simulate machining operations"
        ]
      }
    ]
  },

  AWS: {
    name: "AWS Standards",
    description: "American Welding Society Standards & Certifications",
    website: "https://www.aws.org",
    areas: [
      {
        code: "AWS-SENSE-L1",
        name: "SENSE Level 1 Entry Welder",
        description: "Entry-level welding fundamentals",
        competencies: [
          "Identify welding safety hazards and apply protective measures",
          "Operate SMAW, GMAW, and GTAW processes",
          "Interpret basic welding symbols and drawings",
          "Perform visual inspection of welds",
          "Understand weld quality standards"
        ]
      },
      {
        code: "AWS-SENSE-L2",
        name: "SENSE Level 2 Advanced Welder",
        description: "Advanced welding and fabrication",
        competencies: [
          "Perform structural welds to AWS D1.1 standards",
          "Weld in multiple positions",
          "Interpret complex welding procedure specifications",
          "Perform non-destructive testing basics"
        ]
      },
      {
        code: "AWS-CWI-PREP",
        name: "CWI Preparation",
        description: "Preparation for Certified Welding Inspector exam",
        competencies: [
          "AWS D1.1 Structural Welding Code interpretation",
          "Welding procedure qualification",
          "Welder performance qualification",
          "Document review and acceptance criteria"
        ]
      }
    ]
  },

  OSHA: {
    name: "OSHA Standards",
    description: "Occupational Safety and Health Administration Standards",
    website: "https://www.osha.gov",
    areas: [
      {
        code: "OSHA-29-CFR-1910",
        name: "General Industry Standards",
        description: "OSHA 29 CFR 1910 General Industry regulations",
        competencies: [
          "Understand OSHA general industry standards and their application",
          "Apply lockout/tagout (1910.147)",
          "Implement hazard communication (1910.1200)",
          "Follow machine guarding requirements (1910.212)",
          "Apply electrical safety standards (1910.301-399)"
        ]
      },
      {
        code: "OSHA-10",
        name: "OSHA-10 General Industry",
        description: "10-hour OSHA outreach training for general industry workers",
        competencies: [
          "Identify workplace hazards in general industry",
          "Understand worker rights and employer responsibilities",
          "Recognize Focus Four hazards: falls, struck-by, caught-in, electrical",
          "Apply PPE selection and use standards",
          "Understand OSHA inspection and citation process"
        ]
      },
      {
        code: "OSHA-30",
        name: "OSHA-30 General Industry",
        description: "30-hour OSHA training for supervisors and managers",
        competencies: [
          "All OSHA-10 competencies",
          "Manage safety programs and training",
          "Conduct workplace safety audits",
          "Develop emergency action plans",
          "Apply advanced hazard recognition techniques"
        ]
      }
    ]
  },

  CommonCore: {
    name: "Common Core Connections",
    description: "Common Core Math and ELA connections in manufacturing curriculum",
    areas: [
      {
        code: "CCSS-MATH-G10",
        name: "Mathematics Grade 10 Connections",
        description: "Common Core math standards reinforced in manufacturing",
        competencies: [
          "Precision measurement (geometry, measurement, data analysis)",
          "Tolerances and statistical quality control (statistics)",
          "CNC coordinate systems (geometry, algebra)",
          "Cost analysis and financial calculations (algebraic reasoning)",
          "Reading technical drawings (geometry, spatial reasoning)"
        ]
      },
      {
        code: "CCSS-ELA-CTE",
        name: "ELA Career & Technical Reading/Writing",
        description: "Common Core ELA standards in technical context",
        competencies: [
          "Reading technical manuals and engineering drawings",
          "Writing technical reports and documentation",
          "Interpreting data in charts and tables",
          "Presenting technical information orally",
          "Writing safety procedures and incident reports"
        ]
      }
    ]
  }
};

// Helper functions for standards data
function getAllStates() {
  return Object.keys(standardsFrameworks.CTE.states).sort();
}

function getFrameworkList() {
  return Object.entries(standardsFrameworks).map(([key, val]) => ({
    key,
    name: val.name,
    description: val.description
  }));
}

function getFrameworkAreas(frameworkKey) {
  const fw = standardsFrameworks[frameworkKey];
  return fw?.areas || (fw?.states ? Object.entries(fw.states).map(([state, data]) => ({ code: data.code, name: state })) : []);
}

if (typeof module !== 'undefined') {
  module.exports = { standardsFrameworks, getAllStates, getFrameworkList, getFrameworkAreas };
}
