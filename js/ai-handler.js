/* ============================================================
   SMART START MANUFACTURING — AI HANDLER
   API calls, prompt templates, response management
   ============================================================ */

// ── API Configuration ─────────────────────────────────────
const AI_CONFIG = {
  // Replace with your actual OpenAI API key
  apiKey: 'YOUR_OPENAI_API_KEY_HERE',
  // API endpoint - swap for other providers (Anthropic, etc.)
  endpoint: 'https://api.openai.com/v1/chat/completions',
  model: 'gpt-4o',
  maxTokens: 2000,
  temperature: 0.7,
  // Cache responses in sessionStorage to avoid redundant calls
  useCache: true
};

// ── Prompt Template Functions ─────────────────────────────

function generateStudyGuidePrompt(unitData) {
  return `You are an engaging educational content creator for high school manufacturing students (Grade 9-10 reading level). 

Using this lesson data: ${JSON.stringify({
    unitName: unitData.unitName,
    learningObjectives: unitData.learningObjectives,
    keyVocabulary: unitData.keyVocabulary,
    essentialQuestions: unitData.essentialQuestions
  })}, create a comprehensive, engaging study guide that:

1. Opens with a "Why This Matters" hook connecting to real manufacturing jobs and wages
2. Explains each key concept in clear, engaging language with manufacturing analogies
3. Includes 2-3 "Did You Know?" fact boxes with real manufacturing statistics
4. Has a "Key Vocabulary" section with student-friendly definitions and examples
5. Includes a concept map description (key terms and their relationships)
6. Ends with real-world application examples from actual US manufacturers

Tone: Conversational, encouraging, use active voice. Think "cool engineering teacher" not textbook.
Format: Use markdown with headers, bullet points, and emoji for visual interest.
Length: 600-900 words.`;
}

function generateQuizPrompt(unitData) {
  return `Create 8 multiple-choice quiz questions for high school manufacturing students about: "${unitData.unitName}".

Learning objectives covered: ${unitData.learningObjectives.join('; ')}
Key vocabulary: ${unitData.keyVocabulary.map(v => v.term).join(', ')}

Requirements:
- Mix of difficulty (3 easy, 3 medium, 2 hard)
- All questions based on real manufacturing scenarios
- 4 answer choices each (A, B, C, D)
- Include the correct answer and a brief explanation (1-2 sentences)
- Scenario-based questions preferred over pure definition recall
- Encouragement messages for correct answers

Return as JSON array: [{
  question: string,
  options: {A: string, B: string, C: string, D: string},
  correct: "A"|"B"|"C"|"D",
  explanation: string,
  difficulty: "easy"|"medium"|"hard"
}]`;
}

function generateVideoRecommendationsPrompt(unitData) {
  return `Generate a curated resource list for high school manufacturing students studying "${unitData.unitName}".

Create recommendations in these categories:
1. YouTube Search Topics (5-7 specific search queries that will find great educational videos)
2. Websites & Online Simulations (4-5 free resources with descriptions)
3. Virtual Tour Suggestions (2-3 manufacturing facility types to search for virtual tours)
4. Podcast Episodes to Search For (2-3 specific topics on manufacturing podcasts)

For each resource, explain:
- What students will learn from it
- Why it connects to ${unitData.unitName}
- Approximate time commitment

Keep it practical and free. Target grade 10-12 students.
Format with clear sections and bullet points.`;
}

function generateGlossaryPrompt(unitData) {
  return `Create a comprehensive, engaging glossary for the manufacturing topic: "${unitData.unitName}".

Base vocabulary: ${JSON.stringify(unitData.keyVocabulary)}

For each term, provide:
- Student-friendly definition (grade 9-10 language)
- Real manufacturing example (specific, concrete)
- Industry usage note (how professionals actually use this term on the job)
- Related terms (2-3 connections)

Also add 3-5 additional relevant terms not in the base list.

Format as JSON array: [{
  term: string,
  definition: string,
  example: string,
  industryUsage: string,
  relatedTerms: string[]
}]`;
}

function generateCareerConnectionsPrompt(unitData) {
  return `Create a career connections guide for high school students studying "${unitData.unitName}".

Generate profiles for 4-5 manufacturing careers directly related to this topic.

For each career:
- Job Title
- What they do day-to-day (2-3 sentences, engaging narrative)
- Why this topic matters for this job
- Salary range (entry level to experienced, US national average)
- Required education/training path
- Key certifications (OSHA, NIMS, MSSC, AWS, etc.)
- Example employers (mix of large companies and smaller manufacturers)
- Growth outlook (BLS data or similar)
- A "Day in the Life" snapshot (1 paragraph, first-person perspective)

Tone: Exciting and aspirational. Show students that manufacturing careers are high-tech and well-paying.
Include at least one career that doesn't require a 4-year degree.

Format as JSON array of career objects.`;
}

function generateDifferentiationPrompt(unitData, studentType) {
  const strategies = {
    'IEP': 'students with Individualized Education Programs (IEPs) - focus on accommodations, modifications, scaffolding, alternative assessments, and sensory considerations',
    'ELL': 'English Language Learners - focus on visual supports, vocabulary scaffolding, sentence frames, bilingual resources, and comprehensible input strategies',
    'gifted': 'advanced/gifted students - focus on enrichment, acceleration, depth and complexity, independent projects, and higher-order thinking extensions'
  };

  return `You are an expert special education and differentiation specialist. 

Create differentiation strategies for teaching "${unitData.unitName}" to ${strategies[studentType] || studentType}.

Provide:
1. Instructional Modifications (5-7 specific strategies for this content)
2. Assessment Alternatives (3-4 options)
3. Scaffolding Tools (specific graphic organizers, templates, sentence frames)
4. Technology Supports (apps, tools, assistive technology)
5. Materials Adaptations (how to modify existing materials)
6. Collaborative Strategies (peer support, flexible grouping)
7. Parent/Guardian Communication tips

Make every strategy specific to manufacturing content, not generic.
Include examples of how each strategy applies to this specific unit.
Be practical and immediately usable by a classroom teacher.`;
}

function generateStandardsCrosswalkPrompt(unitData, state, framework) {
  return `Generate a standards crosswalk table for the manufacturing curriculum unit "${unitData.unitName}" (Grade: ${unitData.unitNumber <= 6 ? '10' : unitData.unitNumber <= 11 ? '11' : '12'}).

State: ${state}
Standards Framework: ${framework}

Learning objectives from the unit:
${unitData.learningObjectives.join('\n')}

Key topics covered:
${unitData.instructionalActivities.slice(0, 8).join('\n')}

Create a crosswalk table with:
- Standard code (use realistic format for ${framework})
- Standard description
- Alignment level: FULL (directly addressed), PARTIAL (some overlap), or SUPPLEMENTAL (minor connection)
- Specific lesson activity that addresses this standard
- Notes for the teacher

⚠️ IMPORTANT NOTE: Include a disclaimer that AI-generated standard alignments should be verified against current ${state} Department of Education publications and ${framework} official standards documents before use in accreditation or reporting.

Format as JSON array: [{
  standardCode: string,
  standardDescription: string,
  alignmentLevel: "FULL"|"PARTIAL"|"SUPPLEMENTAL",
  specificActivity: string,
  notes: string
}]`;
}

function generateAssessmentPrompt(unitData) {
  return `Create a comprehensive assessment toolkit for the manufacturing unit "${unitData.unitName}".

Include:
1. Formative Assessments (5 options: exit tickets, think-pair-share, quick checks)
2. Summative Assessment Options:
   - Traditional test outline (with point distribution)
   - Performance-based assessment rubric (4-point scale)
   - Project-based assessment description
3. A complete rubric for the main unit project
4. Vocabulary assessment strategies (3 options)
5. Safety observation checklist (if applicable)
6. Self-assessment tool for students

All assessments must:
- Align to the unit learning objectives
- Include both recall and application questions
- Be realistic for a CTE manufacturing classroom
- Include accommodations notes where appropriate

Learning objectives: ${unitData.learningObjectives.join('; ')}`;
}

function generateDiscussionPromptsPrompt(unitData) {
  return `Create 10 discussion prompts and Socratic questions for the manufacturing unit "${unitData.unitName}".

Include:
- 3 Opening Discussion starters (to activate prior knowledge)
- 4 Deep Dive Socratic Questions (to provoke critical thinking)
- 3 Real-World Connection prompts (connecting to current events, local industry)

For each prompt:
- The question itself
- Guiding follow-up probes
- Expected student outcomes
- Connection to learning objective

Essential questions from unit: ${unitData.essentialQuestions.join(' | ')}

Tone: Thought-provoking, industry-authentic. Questions should make students think like engineers.`;
}

// ── Main API Handler ───────────────────────────────────────

async function callAI(prompt, options = {}) {
  const cacheKey = `ai_cache_${btoa(prompt.substring(0, 100))}`;

  // Check cache first
  if (AI_CONFIG.useCache) {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      console.log('[AI Handler] Returning cached response');
      return JSON.parse(cached);
    }
  }

  // DEMO MODE: Return sample data if no API key configured
  if (AI_CONFIG.apiKey === 'YOUR_OPENAI_API_KEY_HERE') {
    return generateDemoResponse(prompt, options);
  }

  try {
    const response = await fetch(AI_CONFIG.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AI_CONFIG.apiKey}`
      },
      body: JSON.stringify({
        model: options.model || AI_CONFIG.model,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: options.maxTokens || AI_CONFIG.maxTokens,
        temperature: options.temperature || AI_CONFIG.temperature
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    // Cache the response
    if (AI_CONFIG.useCache) {
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify({ content, timestamp: Date.now() }));
      } catch (e) { /* Storage quota exceeded */ }
    }

    return { content, timestamp: Date.now() };

  } catch (error) {
    console.error('[AI Handler] API call failed:', error);
    throw error;
  }
}

// ── UI Integration Functions ───────────────────────────────

async function generateWithUI(promptFn, unitData, containerEl, options = {}) {
  // Show loading state
  containerEl.innerHTML = `
    <div class="content-generating">
      <div class="loading-dots">
        <span></span><span></span><span></span>
      </div>
      <p class="loading-text" style="margin-top:16px">
        <strong>AI is generating your resources...</strong><br>
        <span style="font-size:0.8rem;color:var(--color-text-light)">
          This may take 10-30 seconds for the first request
        </span>
      </p>
    </div>`;

  try {
    const prompt = promptFn(unitData, options.extra);
    const result = await callAI(prompt, options);

    const betaNotice = `
      <div class="beta-notice" style="margin-bottom:16px">
        <i class="fas fa-flask"></i>
        <span><strong>Beta Content:</strong> AI-generated content should be reviewed by an educator before use. 
        Verify facts and alignment to your specific curriculum needs.</span>
      </div>`;

    containerEl.innerHTML = betaNotice + renderAIContent(result.content, options.type);

  } catch (error) {
    containerEl.innerHTML = `
      <div class="alert alert-danger">
        <i class="fas fa-exclamation-circle"></i>
        <div>
          <strong>Generation failed.</strong><br>
          ${error.message.includes('API key') || error.message.includes('401')
            ? 'Please configure your OpenAI API key in js/ai-handler.js'
            : `Error: ${error.message}. Please try again.`}
        </div>
      </div>`;
  }
}

function renderAIContent(content, type) {
  // Try to parse JSON responses for structured content
  if (type === 'quiz' || type === 'glossary' || type === 'careers' || type === 'crosswalk') {
    try {
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const data = JSON.parse(jsonMatch[0]);
        return renderStructuredContent(data, type);
      }
    } catch (e) { /* Fall through to markdown */ }
  }

  // Render as markdown-like HTML
  return markdownToHTML(content);
}

function renderStructuredContent(data, type) {
  switch (type) {
    case 'quiz':      return renderQuizHTML(data);
    case 'glossary':  return renderGlossaryHTML(data);
    case 'careers':   return renderCareersHTML(data);
    case 'crosswalk': return renderCrosswalkHTML(data);
    default:          return `<pre>${JSON.stringify(data, null, 2)}</pre>`;
  }
}

function renderQuizHTML(questions) {
  return `
    <div class="quiz-card" id="ai-quiz">
      <div id="quiz-question-area">
        ${renderQuizQuestion(questions, 0)}
      </div>
    </div>`;
  // Full quiz engine wired in quiz-engine.js
}

function renderQuizQuestion(questions, index) {
  if (index >= questions.length) {
    return renderQuizComplete(questions);
  }
  const q = questions[index];
  return `
    <div class="quiz-progress-row">
      <span class="quiz-question-num">Question ${index + 1} of ${questions.length}</span>
      <span class="badge badge-${q.difficulty === 'easy' ? 'green' : q.difficulty === 'hard' ? 'amber' : 'cyan'}">${q.difficulty}</span>
    </div>
    <div class="progress-bar-wrap" style="margin-bottom:24px">
      <div class="progress-bar-fill" style="width:${((index) / questions.length) * 100}%"></div>
    </div>
    <p class="quiz-question-text">${q.question}</p>
    <div class="quiz-options">
      ${Object.entries(q.options).map(([letter, text]) => `
        <button class="quiz-option" onclick="QuizEngine.selectAnswer(this, '${letter}', '${q.correct}', ${JSON.stringify(q.explanation).replace(/"/g,"'")}, ${JSON.stringify(questions).replace(/"/g,"'")}, ${index + 1})" data-letter="${letter}">
          <span class="quiz-option-letter">${letter}</span>
          <span>${text}</span>
        </button>`).join('')}
    </div>
    <div class="quiz-feedback" id="quiz-feedback"></div>`;
}

function renderQuizComplete(questions) {
  const score = parseInt(sessionStorage.getItem('quiz_score') || '0');
  const pct = Math.round((score / questions.length) * 100);
  const msgs = ['Keep practicing! You\'ve got this! 💪', 'Good effort! Review the concepts and try again! 📚', 'Nice work! You\'re getting it! ⭐', 'Great job! Strong understanding! 🎉', 'Outstanding! Manufacturing expert in training! 🏆'];
  const msg = pct >= 90 ? msgs[4] : pct >= 75 ? msgs[3] : pct >= 60 ? msgs[2] : pct >= 40 ? msgs[1] : msgs[0];
  return `
    <div class="quiz-score-display">
      <div class="quiz-score-circle">
        <div class="quiz-score-num">${score}</div>
        <div class="quiz-score-denom">/ ${questions.length}</div>
      </div>
      <div class="quiz-score-msg">${msg}</div>
      <p style="color:var(--color-text-light);margin-bottom:24px">${pct}% correct</p>
      <button class="btn btn-primary" onclick="location.reload()">
        <i class="fas fa-redo"></i> Try Again
      </button>
    </div>`;
}

function renderGlossaryHTML(terms) {
  return `
    <div class="glossary-search-wrap">
      <input type="text" class="form-input glossary-search" placeholder="Search terms..." oninput="filterGlossary(this.value)" id="glossary-search">
    </div>
    <div class="glossary-grid" id="glossary-grid">
      ${terms.map(t => `
        <div class="glossary-term-card" data-term="${t.term.toLowerCase()}">
          <div class="glossary-term">${t.term}</div>
          <div class="glossary-def">${t.definition}</div>
          <div class="glossary-industry-note">
            <i class="fas fa-industry"></i>
            <span><strong>In the shop:</strong> ${t.industryUsage || t.example || ''}</span>
          </div>
        </div>`).join('')}
    </div>`;
}

function renderCareersHTML(careers) {
  const icons = ['⚙️','🔧','🤖','📐','🔩','💡','🏭','🛠️'];
  return `
    <div class="career-cards-grid">
      ${careers.map((c, i) => `
        <div class="career-card">
          <div class="career-card-header">
            <div class="career-icon">${icons[i % icons.length]}</div>
            <div>
              <div class="career-title">${c.jobTitle || c.title || c.career}</div>
              <div class="career-salary-range">${c.salaryRange || c.salary || 'Salary varies by region'}</div>
            </div>
          </div>
          <div class="career-card-body">
            <p class="career-desc">${c.dayInTheLife || c.description || c.whatTheyDo || ''}</p>
            <div class="career-certs">
              ${(c.certifications || c.requiredCertifications || []).map(cert => `<span class="career-cert-tag">${cert}</span>`).join('')}
            </div>
            <p class="career-employers"><span>Employers:</span> ${(c.employers || c.exampleEmployers || []).join(', ')}</p>
          </div>
        </div>`).join('')}
    </div>`;
}

function renderCrosswalkHTML(standards) {
  return `
    <div class="alert alert-warning" style="margin-bottom:16px">
      <i class="fas fa-exclamation-triangle"></i>
      <div><strong>Verification Required:</strong> AI-generated standards alignments should be verified against official state DOE publications before use in accreditation reporting.</div>
    </div>
    <div class="crosswalk-table-wrap">
      <table class="crosswalk-table">
        <thead><tr>
          <th>Standard Code</th>
          <th>Description</th>
          <th>Alignment</th>
          <th>Lesson Activity</th>
          <th>Notes</th>
        </tr></thead>
        <tbody>
          ${standards.map(s => `
            <tr>
              <td><code>${s.standardCode}</code></td>
              <td>${s.standardDescription}</td>
              <td><span class="alignment-${s.alignmentLevel?.toLowerCase()}">${s.alignmentLevel}</span></td>
              <td style="font-size:0.8rem">${s.specificActivity || '-'}</td>
              <td style="font-size:0.8rem;color:var(--color-text-light)">${s.notes || '-'}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

// Simple markdown-to-HTML converter
function markdownToHTML(md) {
  return md
    .replace(/^# (.*?)$/gm, '<h2 style="color:var(--color-navy);margin:24px 0 12px;font-size:1.5rem">$1</h2>')
    .replace(/^## (.*?)$/gm, '<h3 style="color:var(--color-navy);margin:20px 0 10px;font-size:1.2rem">$1</h3>')
    .replace(/^### (.*?)$/gm, '<h4 style="color:var(--color-navy);margin:16px 0 8px">$1</h4>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code style="background:var(--color-bg);padding:2px 6px;border-radius:4px;font-family:monospace">$1</code>')
    .replace(/^- (.*?)$/gm, '<li style="margin:6px 0;padding-left:8px">$1</li>')
    .replace(/^(\d+)\. (.*?)$/gm, '<li style="margin:6px 0;padding-left:8px"><strong>$1.</strong> $2</li>')
    .replace(/(<li.*<\/li>\n?)+/g, match => `<ul style="padding-left:20px;margin:8px 0">${match}</ul>`)
    .replace(/\n\n/g, '</p><p style="line-height:1.7;color:var(--color-text-mid);margin:12px 0">')
    .replace(/^(?!<)(.+)$/gm, '<p style="line-height:1.7;color:var(--color-text-mid);margin:12px 0">$1</p>');
}

// ── Demo Response Generator (no API key needed) ─────────────

function generateDemoResponse(prompt, options) {
  const type = options.type || 'text';

  const demoContent = {
    quiz: JSON.stringify([
      { question: "What does OSHA stand for?", options: { A: "Occupational Safety and Health Administration", B: "Office of Safety and Hazard Analysis", C: "Operational Standards for Hazardous Areas", D: "Occupational Standards and Health Act" }, correct: "A", explanation: "OSHA (Occupational Safety and Health Administration) is the federal agency that sets and enforces workplace safety standards.", difficulty: "easy" },
      { question: "A worker notices a leaking chemical container on the shop floor. What is the FIRST action they should take?", options: { A: "Clean it up immediately without PPE", B: "Notify a supervisor and isolate the area", C: "Continue working and report it at the end of the shift", D: "Pour it into a different container" }, correct: "B", explanation: "The first step is always to notify a supervisor and prevent others from entering the hazard zone. Never handle unknown chemical spills without proper PPE and training.", difficulty: "medium" },
      { question: "Which PPE is required when operating a CNC mill?", options: { A: "Safety glasses only", B: "Steel-toed boots only", C: "Safety glasses, hearing protection, and steel-toed boots", D: "Hard hat and gloves" }, correct: "C", explanation: "CNC machining generates chips, noise, and requires foot protection. Safety glasses protect from flying debris, hearing protection from sustained noise, and steel-toed boots from dropped tooling.", difficulty: "easy" }
    ]),
    glossary: JSON.stringify([
      { term: "Hazard", definition: "Any condition, object, or activity with the potential to cause harm or injury in the workplace.", example: "An oil spill on a shop floor is a slip hazard.", industryUsage: "Machinists conduct daily hazard assessments before starting production.", relatedTerms: ["Risk", "Near-miss", "Safety audit"] },
      { term: "PPE", definition: "Personal Protective Equipment — specialized gear worn to reduce exposure to hazards that can cause injuries or illnesses.", example: "Safety glasses, hard hats, hearing protection, and steel-toed boots.", industryUsage: "PPE is always the last line of defense — engineering controls come first.", relatedTerms: ["Hazard", "OSHA", "Machine Guarding"] }
    ]),
    studyguide: `# Manufacturing Safety: Your First Line of Defense\n\n## Why This Matters\nEvery 7 seconds, a worker in America is injured on the job. In manufacturing, those numbers hit harder — but here's the thing: **most accidents are preventable**. Understanding safety isn't just about following rules; it's about coming home in one piece and building a career that lasts.\n\n**Did You Know?** Workplaces with strong safety cultures have 70% fewer injuries AND 20% higher productivity. Safety and efficiency go hand in hand.\n\n## Key Concepts\n\n### The Hazard Hierarchy\nEngineers attack hazards in order — PPE is the LAST resort, not the first:\n1. **Elimination** — Remove the hazard entirely\n2. **Substitution** — Use a less dangerous material or process\n3. **Engineering Controls** — Machine guards, ventilation\n4. **Administrative Controls** — Training, procedures, schedules\n5. **PPE** — Your personal last line of defense\n\n### OSHA: Your Rights at Work\nOSHA doesn't just create rules — it gives YOU rights. You have the right to:\n- A safe workplace\n- Training in your language\n- Review your workplace injury records\n- **Refuse unsafe work** without losing your job\n\n## Real-World Connection\nToyota's safety record is legendary in manufacturing. Their "stop the line" culture — where ANY worker can halt the entire production line for a safety concern — has made them one of the safest and most productive manufacturers in the world.`
  };

  const content = demoContent[type] || demoContent.studyguide;
  console.log('[AI Handler] Demo mode - returning sample content. Configure API key for real AI generation.');

  return { content, timestamp: Date.now(), isDemo: true };
}

// ── Utility ───────────────────────────────────────────────

function filterGlossary(query) {
  const grid = document.getElementById('glossary-grid');
  if (!grid) return;
  const cards = grid.querySelectorAll('.glossary-term-card');
  cards.forEach(card => {
    const term = card.dataset.term || '';
    const text = card.textContent.toLowerCase();
    card.style.display = (!query || text.includes(query.toLowerCase())) ? '' : 'none';
  });
}

// Export for use in other modules
if (typeof module !== 'undefined') {
  module.exports = { callAI, generateWithUI, generateStudyGuidePrompt, generateQuizPrompt, generateGlossaryPrompt, generateCareerConnectionsPrompt, generateDifferentiationPrompt, generateStandardsCrosswalkPrompt, generateAssessmentPrompt, generateDiscussionPromptsPrompt, generateVideoRecommendationsPrompt };
}
