/* ============================================================
   SMART START MANUFACTURING — PROGRESS TRACKER
   LocalStorage-based student progress and achievement badges
   ============================================================ */

const ProgressTracker = {
  storageKey: 'ssmfg_progress',

  defaultState: {
    topicsExplored: [],
    totalXP: 0,
    badges: [],
    quizzesCompleted: 0,
    lastVisit: null,
    streak: 0
  },

  badges: {
    'first_explore': { name: 'Explorer', emoji: '🧭', desc: 'Explored your first topic' },
    'safety_first':  { name: 'Safety Pro', emoji: '⛑️', desc: 'Studied Safety & OSHA' },
    'quiz_ace':      { name: 'Quiz Ace', emoji: '🏆', desc: 'Scored 90%+ on a quiz' },
    'career_scout':  { name: 'Career Scout', emoji: '💼', desc: 'Visited Careers section' },
    'vocab_master':  { name: 'Vocab Master', emoji: '📖', desc: 'Searched the glossary' },
    'week_streak':   { name: 'Week Warrior', emoji: '🔥', desc: '7-day learning streak' },
    'all_years':     { name: 'All-In', emoji: '🎓', desc: 'Explored topics from all 3 years' },
    'cnc_curious':   { name: 'CNC Curious', emoji: '⚙️', desc: 'Explored a CNC topic' },
    'robot_ready':   { name: 'Robot Ready', emoji: '🤖', desc: 'Explored Robotics & Automation' },
    'download_pro':  { name: 'Download Pro', emoji: '📥', desc: 'Downloaded your first resource' }
  },

  getState() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? { ...this.defaultState, ...JSON.parse(stored) } : { ...this.defaultState };
    } catch (e) {
      return { ...this.defaultState };
    }
  },

  saveState(state) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(state));
    } catch (e) { /* localStorage not available */ }
  },

  trackTopic(year, unitNumber, unitName) {
    const state = this.getState();
    const topicKey = `${year}_${unitNumber}`;
    if (!state.topicsExplored.includes(topicKey)) {
      state.topicsExplored.push(topicKey);
      state.totalXP += 25;

      // Check badge conditions
      if (state.topicsExplored.length === 1) this.unlockBadge('first_explore', state);
      if (unitName?.includes('Safety') || unitNumber === '1') this.unlockBadge('safety_first', state);
      if (unitName?.includes('CNC')) this.unlockBadge('cnc_curious', state);
      if (unitName?.includes('Robot')) this.unlockBadge('robot_ready', state);

      // All years badge
      const years = new Set(state.topicsExplored.map(t => t.split('_')[0]));
      if (years.size === 3) this.unlockBadge('all_years', state);
    }
    state.lastVisit = new Date().toISOString();
    this.saveState(state);
    this.updateUI(state);
  },

  addXP(amount) {
    const state = this.getState();
    state.totalXP = (state.totalXP || 0) + amount;
    this.saveState(state);
  },

  unlockBadge(badgeKey, state) {
    state = state || this.getState();
    if (!state.badges.includes(badgeKey) && this.badges[badgeKey]) {
      state.badges.push(badgeKey);
      this.saveState(state);
      this.showBadgeNotification(this.badges[badgeKey]);
    }
  },

  showBadgeNotification(badge) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = 'var(--color-warning)';
    toast.innerHTML = `
      <span style="font-size:1.5rem">${badge.emoji}</span>
      <div>
        <strong style="display:block">Badge Unlocked!</strong>
        <span style="font-size:0.8rem;color:var(--color-text-light)">${badge.name}: ${badge.desc}</span>
      </div>`;

    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(40px)'; toast.style.transition = 'all 0.4s ease'; setTimeout(() => toast.remove(), 400); }, 3500);
  },

  updateUI(state) {
    state = state || this.getState();

    // Update progress bar
    const bar = document.querySelector('.progress-bar-fill[data-progress="topics"]');
    if (bar) {
      const pct = Math.min((state.topicsExplored.length / 30) * 100, 100);
      bar.style.width = pct + '%';
    }

    // Update counts
    const counters = document.querySelectorAll('[data-progress-count="topics"]');
    counters.forEach(el => el.textContent = state.topicsExplored.length);

    const xpEl = document.querySelectorAll('[data-progress-count="xp"]');
    xpEl.forEach(el => el.textContent = state.totalXP);

    // Update badge display
    const badgeContainer = document.getElementById('badges-container');
    if (badgeContainer) {
      this.renderBadges(badgeContainer, state);
    }
  },

  renderBadges(container, state) {
    state = state || this.getState();
    container.innerHTML = Object.entries(this.badges).map(([key, badge]) => {
      const unlocked = state.badges.includes(key);
      return `
        <div class="achievement-badge ${unlocked ? '' : 'locked'}" title="${badge.name}: ${badge.desc}">
          <span>${badge.emoji}</span>
          <div class="achievement-badge-tooltip">${badge.name}</div>
        </div>`;
    }).join('');
  },

  getTopicsCount() { return this.getState().topicsExplored.length; },
  getTotalXP()     { return this.getState().totalXP; },
  getBadgesCount() { return this.getState().badges.length; },

  reset() {
    localStorage.removeItem(this.storageKey);
    location.reload();
  }
};

// Auto-initialize on load
document.addEventListener('DOMContentLoaded', () => {
  ProgressTracker.updateUI();
});
