/* ============================================================
   SMART START MANUFACTURING — GLOBAL FUNCTIONS
   Navigation, scroll effects, accessibility, modals
   ============================================================ */

// ── Sticky Nav Scroll Effect ──────────────────────────────
function initStickyNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ── Mobile Menu ───────────────────────────────────────────
function initMobileMenu() {
  const ham = document.querySelector('.nav-hamburger');
  const links = document.querySelector('.nav-links');
  if (!ham || !links) return;

  ham.addEventListener('click', () => {
    links.classList.toggle('mobile-open');
    ham.classList.toggle('active');
  });
}

// ── Scroll Reveal ─────────────────────────────────────────
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale')
    .forEach(el => observer.observe(el));
}

// ── Scroll Progress Bar ───────────────────────────────────
function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? window.scrollY / total : 0;
    bar.style.transform = `scaleX(${progress})`;
  }, { passive: true });
}

// ── Accessibility Controls ────────────────────────────────
function initA11yControls() {
  // High contrast toggle
  const hcBtn = document.querySelector('[data-a11y="contrast"]');
  if (hcBtn) {
    if (localStorage.getItem('a11y_contrast') === 'true') document.body.classList.add('high-contrast');
    hcBtn.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
      localStorage.setItem('a11y_contrast', document.body.classList.contains('high-contrast'));
    });
  }

  // Font size cycling
  const fsBtn = document.querySelector('[data-a11y="font-size"]');
  if (fsBtn) {
    const sizes = ['', 'font-medium', 'font-large', 'font-small'];
    let idx = parseInt(localStorage.getItem('a11y_font_idx') || '0');
    document.body.classList.add(sizes[idx]);
    fsBtn.addEventListener('click', () => {
      sizes.forEach(s => s && document.body.classList.remove(s));
      idx = (idx + 1) % sizes.length;
      if (sizes[idx]) document.body.classList.add(sizes[idx]);
      localStorage.setItem('a11y_font_idx', idx);
    });
  }
}

// ── Modal Helpers ─────────────────────────────────────────
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('open');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('open');
}

// ── Toast Notifications ───────────────────────────────────
function showToast(message, type = 'info', icon = 'info-circle') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  const colors = { info: 'var(--color-cyan)', success: 'var(--color-success)', warning: 'var(--color-warning)', danger: 'var(--color-danger)' };
  toast.style.borderLeftColor = colors[type] || colors.info;
  toast.innerHTML = `
    <i class="fas fa-${icon}" style="color:${colors[type] || colors.info}"></i>
    <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    toast.style.transition = 'all 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ── Animated Counters ────────────────────────────────────
function animateCounter(el, target, duration = 1500) {
  const start = 0;
  const startTime = performance.now();

  function tick(now) {
    const elapsed = Math.min((now - startTime) / duration, 1);
    // ease-out
    const eased = 1 - Math.pow(1 - elapsed, 3);
    el.textContent = Math.round(start + (target - start) * eased).toLocaleString();
    if (elapsed < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initCounters() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const target = parseInt(entry.target.dataset.counter || '0');
        animateCounter(entry.target, target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-counter]').forEach(el => observer.observe(el));
}

// ── Tab Systems ───────────────────────────────────────────
function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const buttons = group.querySelectorAll('[data-tab]');
    const panels = document.querySelectorAll(`[data-tab-panel][data-tabs-group="${group.dataset.tabs}"]`);

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        buttons.forEach(b => b.classList.toggle('active', b === btn));
        panels.forEach(p => p.classList.toggle('active', p.dataset.tabPanel === target));
      });
    });
  });
}

// ── Init Everything ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initStickyNav();
  initMobileMenu();
  initScrollReveal();
  initScrollProgress();
  initA11yControls();
  initCounters();
  initTabs();
});
