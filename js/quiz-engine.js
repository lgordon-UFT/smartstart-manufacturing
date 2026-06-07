/* ============================================================
   SMART START MANUFACTURING — QUIZ ENGINE
   Interactive quiz with scoring, feedback, and progress tracking
   ============================================================ */

const QuizEngine = {
  currentQuestions: [],
  currentIndex: 0,
  score: 0,
  answers: [],

  init(questions) {
    this.currentQuestions = questions;
    this.currentIndex = 0;
    this.score = 0;
    this.answers = [];
    sessionStorage.setItem('quiz_score', '0');
    this.renderQuestion();
  },

  selectAnswer(btn, selected, correct, explanation, allQuestions, nextIndex) {
    // Disable all options
    const allOptions = btn.closest('.quiz-options').querySelectorAll('.quiz-option');
    allOptions.forEach(opt => { opt.disabled = true; opt.style.pointerEvents = 'none'; });

    const feedback = document.getElementById('quiz-feedback');
    const isCorrect = selected === correct;

    if (isCorrect) {
      btn.classList.add('correct');
      this.score++;
      sessionStorage.setItem('quiz_score', this.score.toString());
      if (feedback) {
        feedback.className = 'quiz-feedback show correct';
        feedback.innerHTML = `<i class="fas fa-check-circle"></i> <strong>Correct!</strong> ${explanation}`;
      }
      ProgressTracker.addXP(10);
    } else {
      btn.classList.add('incorrect');
      // Highlight correct answer
      allOptions.forEach(opt => {
        if (opt.dataset.letter === correct) opt.classList.add('correct');
      });
      if (feedback) {
        feedback.className = 'quiz-feedback show incorrect';
        feedback.innerHTML = `<i class="fas fa-times-circle"></i> <strong>Not quite.</strong> The correct answer is <strong>${correct}</strong>. ${explanation}`;
      }
    }

    // Auto-advance after delay
    setTimeout(() => {
      const area = document.getElementById('quiz-question-area');
      if (area) {
        if (nextIndex >= allQuestions.length) {
          area.innerHTML = renderQuizComplete(allQuestions, this.score);
        } else {
          area.innerHTML = renderQuizQuestion(allQuestions, nextIndex);
        }
      }
    }, 2200);
  }
};

function renderQuizQuestion(questions, index) {
  if (index >= questions.length) return renderQuizComplete(questions, QuizEngine.score);
  const q = questions[index];
  const diffColor = q.difficulty === 'easy' ? 'green' : q.difficulty === 'hard' ? 'amber' : 'cyan';
  const allQJson = JSON.stringify(questions).replace(/"/g, '&quot;');
  return `
    <div class="quiz-progress-row">
      <span class="quiz-question-num">Question ${index + 1} of ${questions.length}</span>
      <span class="badge badge-${diffColor}">${q.difficulty || 'medium'}</span>
    </div>
    <div class="progress-bar-wrap" style="margin-bottom:24px">
      <div class="progress-bar-fill" style="width:${(index / questions.length) * 100}%"></div>
    </div>
    <p class="quiz-question-text">${q.question}</p>
    <div class="quiz-options">
      ${Object.entries(q.options).map(([letter, text]) => `
        <button class="quiz-option"
          onclick="QuizEngine.selectAnswer(this, '${letter}', '${q.correct}', '${(q.explanation||'').replace(/'/g,'\\'+'\'').replace(/"/g,'\\'+'\"')}', JSON.parse(this.dataset.questions), ${index + 1})"
          data-letter="${letter}"
          data-questions="${allQJson}">
          <span class="quiz-option-letter">${letter}</span>
          <span>${text}</span>
        </button>`).join('')}
    </div>
    <div class="quiz-feedback" id="quiz-feedback"></div>
    <div style="text-align:right;margin-top:16px">
      <span style="font-size:0.8rem;color:var(--color-text-light)">Score: ${QuizEngine.score}/${index}</span>
    </div>`;
}

function renderQuizComplete(questions, score) {
  const total = questions.length;
  const pct = Math.round((score / total) * 100);
  let msg, emoji;
  if (pct >= 90) { msg = "Outstanding! You're a manufacturing pro in training!"; emoji = "🏆"; }
  else if (pct >= 75) { msg = "Great work! Strong understanding of the concepts!"; emoji = "⭐"; }
  else if (pct >= 60) { msg = "Good effort! A little more review and you'll ace it!"; emoji = "💪"; }
  else { msg = "Keep practicing! Manufacturing takes time to learn!"; emoji = "📚"; }

  // Unlock badge if perfect or near-perfect
  if (pct >= 90) ProgressTracker.unlockBadge('quiz_ace');

  return `
    <div class="quiz-score-display">
      <div style="font-size:3rem;margin-bottom:16px">${emoji}</div>
      <div class="quiz-score-circle">
        <div class="quiz-score-num">${score}</div>
        <div class="quiz-score-denom">/ ${total}</div>
      </div>
      <div class="quiz-score-msg">${msg}</div>
      <p style="color:var(--color-text-light);margin-bottom:8px">${pct}% correct</p>
      <div style="display:flex;gap:12px;justify-content:center;margin-top:20px;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="QuizEngine.init(window._quizData || [])">
          <i class="fas fa-redo"></i> Try Again
        </button>
        <button class="btn btn-outline" onclick="downloadQuizResults(${score}, ${total})">
          <i class="fas fa-download"></i> Save Score
        </button>
      </div>
    </div>`;
}

function downloadQuizResults(score, total) {
  const text = `Smart Start Manufacturing Quiz Results\n${'='.repeat(40)}\nScore: ${score}/${total} (${Math.round(score/total*100)}%)\nDate: ${new Date().toLocaleDateString()}\n\nKeep studying! Visit the site to generate more practice quizzes.`;
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'quiz-results.txt';
  a.click();
  URL.revokeObjectURL(url);
}
