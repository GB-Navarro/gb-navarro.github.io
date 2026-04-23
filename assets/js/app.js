(function () {
  'use strict';

  /* ── ELEMENTS ─────────────────────────────────────────────── */
  const nav       = document.getElementById('nav');
  const navLinks  = document.querySelectorAll('.nav-link');
  const pages     = document.querySelectorAll('.page');
  const toggle    = document.querySelector('.nav-toggle');
  const navList   = document.querySelector('.nav-list');
  const subTabs   = document.querySelectorAll('.sub-tab');
  const subsects  = document.querySelectorAll('.subsection');

  /* ── ROUTING ──────────────────────────────────────────────── */
  const VALID = ['about', 'professional', 'academic'];

  function getHash() {
    return window.location.hash.replace('#', '') || 'about';
  }

  function showPage(id) {
    const target = VALID.includes(id) ? id : 'about';

    pages.forEach(p => p.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active'));

    const page = document.getElementById(target);
    if (page) page.classList.add('active');

    const link = document.querySelector(`.nav-link[href="#${target}"]`);
    if (link) link.classList.add('active');

    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.addEventListener('hashchange', () => showPage(getHash()));
  showPage(getHash());

  /* ── MOBILE MENU ──────────────────────────────────────────── */
  function closeMobileMenu() {
    navList.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) closeMobileMenu();
  });

  /* ── ACADEMIC SUB-NAVIGATION ──────────────────────────────── */
  subTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.target;

      subTabs.forEach(t => t.classList.remove('active'));
      subsects.forEach(s => s.classList.remove('active'));

      tab.classList.add('active');
      const target = document.getElementById('sub-' + key);
      if (target) {
        target.classList.add('active');
        renderMath(target);
      }
    });
  });

  /* ── NAV SCROLL SHADOW ────────────────────────────────────── */
  window.addEventListener('scroll', () => {
    nav.style.borderBottomColor =
      window.scrollY > 8 ? 'rgba(99,102,241,0.22)' : '';
  }, { passive: true });

  /* ── KATEX ────────────────────────────────────────────────── */
  function renderMath(el) {
    if (typeof renderMathInElement === 'function') {
      renderMathInElement(el || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\(', right: '\\)', display: false },
        ],
        throwOnError: false,
      });
    }
  }

  /* KaTeX auto-renders the body when it loads via the onload attr
     on the auto-render script tag in index.html (window.initKatex). */
  window.initKatex = function () { renderMath(); };

})();
