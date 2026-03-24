/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — Router
   Navigation, Modals, Toasts, URL Params
   ══════════════════════════════════════════════════════════ */

const Router = {

  /* ── Navigation ── */

  navigate(page) {
    window.location.href = page;
  },

  currentPage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path.replace('.html', '');
  },

  /* ── URL Params ── */

  getParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  },

  setParam(key, value) {
    const url = new URL(window.location);
    url.searchParams.set(key, value);
    window.history.replaceState({}, '', url);
  },

  removeParam(key) {
    const url = new URL(window.location);
    url.searchParams.delete(key);
    window.history.replaceState({}, '', url);
  },

  /* ── Modals ── */

  openModal(modalId) {
    const backdrop = document.getElementById(modalId + '-backdrop');
    const modal = document.getElementById(modalId);
    if (backdrop) backdrop.classList.add('active');
    if (modal) modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  closeModal(modalId) {
    const backdrop = document.getElementById(modalId + '-backdrop');
    const modal = document.getElementById(modalId);
    if (backdrop) backdrop.classList.remove('active');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  },

  closeAllModals() {
    document.querySelectorAll('.modal-backdrop.active').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.modal.active').forEach(el => el.classList.remove('active'));
    document.body.style.overflow = '';
  },

  /* ── Toasts ── */

  toast(message, type = 'info', duration = 4000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  /* ── Tab System ── */

  initTabs(containerSelector, callback) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const tabs = container.querySelectorAll('[data-tab]');
    const panels = document.querySelectorAll('[data-tab-panel]');
    const activeTab = this.getParam('tab');

    tabs.forEach(tab => {
      if (activeTab && tab.dataset.tab === activeTab) {
        tab.classList.add('active');
      }

      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        panels.forEach(p => {
          p.classList.toggle('hidden', p.dataset.tabPanel !== tab.dataset.tab);
        });

        this.setParam('tab', tab.dataset.tab);
        if (callback) callback(tab.dataset.tab);
      });
    });

    // Activate first or URL-specified tab
    const target = activeTab || tabs[0]?.dataset.tab;
    if (target) {
      const targetTab = container.querySelector(`[data-tab="${target}"]`);
      if (targetTab) targetTab.click();
    }
  },

  /* ── Init ── */

  init() {
    // Close modals on backdrop click
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-backdrop')) {
        this.closeAllModals();
      }
    });

    // Close modals on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeAllModals();
    });

    // Hamburger toggle
    const hamburger = document.querySelector('.nav-hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
      });
    }

    // Active nav link
    const page = this.currentPage();
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href') || '';
      if (href.includes(page)) {
        link.classList.add('active');
      }
    });
  },
};

// Auto-init on DOM ready
document.addEventListener('DOMContentLoaded', () => Router.init());
