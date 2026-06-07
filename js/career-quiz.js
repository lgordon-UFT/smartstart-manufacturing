/* ============================================================
   SMART START MANUFACTURING — CAREER MATCH QUIZ
   10-question interest inventory with manufacturing career matches
   ============================================================ */

const CareerQuiz = {
  questions: [
    {
      q: "Which sounds more fun to you?",
      options: [
        { text: "Building something with my hands", tags: ['hands-on','machining','fabrication'] },
        { text: "Designing on a computer", tags: ['design','cad','technology'] },
        { text: "Solving a tricky puzzle", tags: ['analysis','quality','engineering'] },
        { text: "Programming a robot to do something", tags: ['robotics','programming','automation'] }
      ]
    },
    {
      q: "What kind of problems do you like to solve?",
      options: [
        { text: "Why isn't this machine working right?", tags: ['maintenance','troubleshooting'] },
        { text: "How can we make this part stronger?", tags: ['engineering','materials','design'] },
        { text: "How do we make this 10% faster?", tags: ['process','automation','industrial'] },
        { text: "What's the safest way to do this?", tags: ['safety','quality'] }
      ]
    },
    {
      q: "Pick a class you'd love at school:",
      options: [
        { text: "Math (especially geometry)", tags: ['cad','design','engineering'] },
        { text: "Shop / fabrication class", tags: ['machining','welding','hands-on'] },
        { text: "Computer programming", tags: ['robotics','programming','automation'] },
        { text: "Physics / chemistry", tags: ['materials','engineering','quality'] }
      ]
    },
    {
      q: "Which work environment sounds best?",
      options: [
        { text: "Active shop floor with machines running", tags: ['machining','operator','hands-on'] },
        { text: "Modern lab with robots and computers", tags: ['robotics','automation','engineering'] },
        { text: "Quiet design office", tags: ['cad','design'] },
        { text: "Mix of office and shop floor", tags: ['quality','process','engineering'] }
      ]
    },
    {
      q: "Do you prefer routine or variety?",
      options: [
        { text: "Routine — I like getting really good at one thing", tags: ['operator','machining','welding'] },
        { text: "Variety — every day should be different", tags: ['engineering','process','robotics'] },
        { text: "Some routine, some new challenges", tags: ['quality','programming','design'] },
        { text: "Lots of new tech to learn constantly", tags: ['automation','robotics','cad'] }
      ]
    },
    {
      q: "Pick a tool you'd want to master:",
      options: [
        { text: "CNC mill or lathe", tags: ['machining','operator'] },
        { text: "TIG welding torch", tags: ['welding','fabrication'] },
        { text: "CAD software", tags: ['cad','design'] },
        { text: "Industrial robot arm", tags: ['robotics','automation'] }
      ]
    },
    {
      q: "What matters most in a career?",
      options: [
        { text: "Making good money without 4-year college", tags: ['operator','machining','welding'] },
        { text: "Cutting-edge tech and innovation", tags: ['robotics','automation','engineering'] },
        { text: "Creating new products and designs", tags: ['design','cad','engineering'] },
        { text: "Helping make things better and safer", tags: ['quality','safety','process'] }
      ]
    },
    {
      q: "Which job perk excites you most?",
      options: [
        { text: "Producing real parts I can hold", tags: ['machining','welding','fabrication'] },
        { text: "Working alongside robots", tags: ['robotics','automation'] },
        { text: "Designing things people use every day", tags: ['design','cad'] },
        { text: "Improving how a whole factory runs", tags: ['process','industrial','engineering'] }
      ]
    },
    {
      q: "When you're learning something new, you...",
      options: [
        { text: "Want to try it hands-on right away", tags: ['operator','machining','welding'] },
        { text: "Watch tutorials and read documentation", tags: ['cad','programming','quality'] },
        { text: "Take it apart to see how it works", tags: ['maintenance','robotics','engineering'] },
        { text: "Sketch and plan before I start", tags: ['design','cad','engineering'] }
      ]
    },
    {
      q: "Pick your dream first job after high school:",
      options: [
        { text: "CNC machine operator at a precision shop", tags: ['machining','operator'] },
        { text: "Welder at a steel fabrication shop", tags: ['welding','fabrication'] },
        { text: "Robotics technician at a tech-forward factory", tags: ['robotics','automation'] },
        { text: "CAD designer at a product company", tags: ['cad','design'] }
      ]
    }
  ],

  careerMatches: {
    'machining': { title: 'CNC Machinist', desc: 'You love precision and building real parts. CNC machinists set up and operate computer-controlled mills and lathes to make components for everything from cars to medical devices.', salary: '$45,000 - $75,000+', certs: ['NIMS CNC L1', 'OSHA-10'], emoji: '⚙️', units: [5, 6] },
    'welding': { title: 'Welder / Fabricator', desc: 'You love hands-on work and the satisfaction of joining metal. Welders work in everything from skyscrapers to spacecraft, and certified welders are in serious demand.', salary: '$42,000 - $80,000+', certs: ['AWS SENSE', 'OSHA-10'], emoji: '🔥', units: [1] },
    'robotics': { title: 'Robotics Technician', desc: 'You\'re fascinated by automation and the future of manufacturing. Robotics techs program, maintain, and integrate robots that work alongside humans.', salary: '$55,000 - $95,000+', certs: ['Fanuc/KUKA Cert', 'PLC Programming'], emoji: '🤖', units: [10, 13] },
    'automation': { title: 'Automation Engineer', desc: 'You see how to make things run smarter and faster. Automation engineers design systems where robots, sensors, and software work together seamlessly.', salary: '$65,000 - $110,000', certs: ['Industry 4.0', 'PLC/HMI'], emoji: '🔧', units: [10, 12, 13] },
    'cad': { title: 'CAD Designer / Drafter', desc: 'You think in 3D and love turning ideas into precise drawings. CAD designers create the technical drawings that make manufacturing possible.', salary: '$48,000 - $85,000', certs: ['Autodesk Certified Pro', 'CSWA'], emoji: '📐', units: [3, 7] },
    'design': { title: 'Manufacturing Engineer', desc: 'You love the big picture — designing not just parts, but entire production processes. Manufacturing engineers make products, processes, and systems all work together.', salary: '$70,000 - $115,000', certs: ['Six Sigma', 'PMP'], emoji: '💡', units: [3, 7, 9, 14] },
    'quality': { title: 'Quality Inspector / Engineer', desc: 'You have an eye for detail and a passion for getting things right. Quality professionals make sure every part meets spec — critical for safety and reliability.', salary: '$50,000 - $95,000', certs: ['ASQ CQI', 'MSSC Quality'], emoji: '🔍', units: [2, 8] },
    'safety': { title: 'Safety Coordinator / EHS Specialist', desc: 'You care about people and want to make workplaces safer. Safety pros write procedures, train workers, and prevent the accidents that cost companies millions.', salary: '$48,000 - $88,000', certs: ['OSHA-30', 'CSP'], emoji: '⛑️', units: [1] },
    'process': { title: 'Process Engineer', desc: 'You love optimization. Process engineers analyze and improve how products are made, eliminating waste and boosting efficiency across the entire factory.', salary: '$65,000 - $105,000', certs: ['Lean Six Sigma', 'IE'], emoji: '📈', units: [8, 12, 14] },
    'maintenance': { title: 'Maintenance Technician', desc: 'You love figuring out why things break and fixing them. Maintenance techs keep multi-million-dollar equipment running, with great pay and constant variety.', salary: '$48,000 - $82,000', certs: ['CMRP', 'PLC Cert'], emoji: '🛠️', units: [6, 12] },
    'operator': { title: 'Production Operator', desc: 'You like real, tangible work and steady pay. Production operators are the backbone of manufacturing — and many companies offer fast advancement.', salary: '$38,000 - $68,000', certs: ['MSSC CPT', 'OSHA-10'], emoji: '🏭', units: [5, 6] },
    'fabrication': { title: 'Sheet Metal Fabricator', desc: 'You love working with metal and seeing your work in the real world. Fabricators cut, bend, and assemble metal parts for HVAC, automotive, aerospace and more.', salary: '$42,000 - $72,000', certs: ['AWS', 'PMI Sheet Metal'], emoji: '🔩', units: [1, 6] },
    'engineering': { title: 'Manufacturing Engineer', desc: 'You think in systems and love a challenge. Manufacturing engineers design processes, troubleshoot production problems, and lead continuous improvement.', salary: '$70,000 - $115,000', certs: ['PE', 'Six Sigma'], emoji: '👷', units: [9, 12, 14] },
    'industrial': { title: 'Industrial Engineer', desc: 'You see how to make things flow better. Industrial engineers optimize entire production systems — workflow, layout, scheduling, ergonomics — to maximize efficiency.', salary: '$72,000 - $110,000', certs: ['Lean Six Sigma', 'IE'], emoji: '📊', units: [8, 14, 15] },
    'programming': { title: 'CNC Programmer', desc: 'You love making computers do exactly what you want. CNC programmers write the code that turns 3D designs into precise machined parts.', salary: '$58,000 - $95,000', certs: ['NIMS CAM', 'CSWA-CAM'], emoji: '💻', units: [5, 13] },
    'materials': { title: 'Materials Engineer', desc: 'You love understanding why things work the way they do at a molecular level. Materials engineers select and develop the metals, plastics, and composites that make modern manufacturing possible.', salary: '$72,000 - $120,000', certs: ['ASM', 'Materials Eng PE'], emoji: '🧪', units: [4, 8] },
    'troubleshooting': { title: 'Equipment Service Technician', desc: 'You love being the person who can fix anything. Service techs travel to factories around the world to install, troubleshoot, and repair high-value manufacturing equipment.', salary: '$55,000 - $90,000', certs: ['Equipment-specific', 'Electrical'], emoji: '🔧', units: [6, 10, 12] },
    'hands-on': { title: 'Skilled Trades Apprentice', desc: 'You learn by doing. Apprenticeship programs in manufacturing pay you to learn — graduating debt-free with industry-recognized certifications and a guaranteed job.', salary: '$42,000 - $80,000+', certs: ['Apprenticeship', 'Trade-specific'], emoji: '👐', units: [1, 5, 6] },
    'technology': { title: 'Manufacturing Technology Specialist', desc: 'You love staying on the cutting edge. Tech specialists implement new manufacturing technologies — IoT, AI, AR/VR — that are transforming the industry.', salary: '$65,000 - $105,000', certs: ['Industry 4.0', 'IT Cert'], emoji: '📱', units: [9, 12, 13] }
  },

  current: 0,
  scores: {},

  init(container) {
    this.current = 0;
    this.scores = {};
    this.container = container;
    this.render();
  },

  render() {
    if (this.current >= this.questions.length) {
      this.showResults();
      return;
    }
    const q = this.questions[this.current];
    this.container.innerHTML = `
      <div class="career-quiz-card">
        <div class="career-quiz-icon">🎯</div>
        <div style="font-size:0.8rem;font-weight:700;color:var(--color-cyan);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px">
          Question ${this.current + 1} of ${this.questions.length}
        </div>
        <div class="progress-bar-wrap" style="margin-bottom:24px">
          <div class="progress-bar-fill" style="width:${(this.current / this.questions.length) * 100}%"></div>
        </div>
        <h3 class="career-quiz-question">${q.q}</h3>
        <div class="career-quiz-options">
          ${q.options.map((opt, i) => `
            <button class="career-quiz-option" onclick="CareerQuiz.answer(${i})">
              ${opt.text}
            </button>`).join('')}
        </div>
      </div>`;
  },

  answer(optIdx) {
    const q = this.questions[this.current];
    const opt = q.options[optIdx];
    opt.tags.forEach(tag => { this.scores[tag] = (this.scores[tag] || 0) + 1; });

    // Visual feedback
    const buttons = this.container.querySelectorAll('.career-quiz-option');
    buttons[optIdx].classList.add('selected');

    setTimeout(() => {
      this.current++;
      this.render();
    }, 350);
  },

  showResults() {
    const sorted = Object.entries(this.scores).sort((a, b) => b[1] - a[1]);
    const topMatches = sorted.slice(0, 3).map(([tag]) => this.careerMatches[tag]).filter(Boolean);

    this.container.innerHTML = `
      <div class="career-quiz-card">
        <div class="career-quiz-icon">${topMatches[0]?.emoji || '🎉'}</div>
        <h3 style="font-size:1.5rem;color:var(--color-navy);margin-bottom:8px">Your Top Career Matches</h3>
        <p style="color:var(--color-text-light);margin-bottom:32px">Based on your interests, here are 3 manufacturing careers worth exploring:</p>

        <div style="display:grid;gap:16px;text-align:left">
          ${topMatches.map((m, i) => `
            <div style="background:var(--color-bg);border-radius:var(--radius-md);padding:20px;border-left:3px solid var(--color-cyan)">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
                <span style="font-size:2rem">${m.emoji}</span>
                <div>
                  <div style="font-weight:700;font-size:1.1rem;color:var(--color-navy)">${i+1}. ${m.title}</div>
                  <div style="font-size:0.85rem;color:var(--color-cyan);font-weight:600">${m.salary}</div>
                </div>
              </div>
              <p style="font-size:0.9rem;color:var(--color-text-mid);line-height:1.6;margin:8px 0">${m.desc}</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px">
                ${m.certs.map(c => `<span class="career-cert-tag">${c}</span>`).join('')}
              </div>
            </div>`).join('')}
        </div>

        <div style="margin-top:32px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="CareerQuiz.init(CareerQuiz.container)">
            <i class="fas fa-redo"></i> Take Again
          </button>
          <a href="student-hub.html" class="btn btn-outline">
            <i class="fas fa-graduation-cap"></i> Explore Topics
          </a>
        </div>
      </div>`;

    ProgressTracker.unlockBadge('career_scout');
    ProgressTracker.addXP(50);
  }
};
