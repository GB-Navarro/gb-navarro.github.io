(function () {
  'use strict';

  const slides    = Array.from(document.querySelectorAll('.slide'));
  const dots      = Array.from(document.querySelectorAll('.dot'));
  const btnPrev   = document.getElementById('btn-prev');
  const btnNext   = document.getElementById('btn-next');
  const counterEl = document.getElementById('slide-counter');
  const total     = slides.length;

  let current  = 0;
  let busy     = false;
  let startX   = 0;

  /* ── CORE NAVIGATION ─────────────────────────────────────── */
  function goTo(target) {
    if (target === current || busy || target < 0 || target >= total) return;
    busy = true;

    const prev   = current;
    const forward = target > prev;
    current = target;

    /* Instantly position all non-animated slides */
    slides.forEach((s, i) => {
      if (i !== prev && i !== target) {
        s.style.transition = 'none';
        s.classList.toggle('is-past', i < target);
        s.classList.remove('is-active');
      }
    });

    /* Position the incoming slide off-screen (no transition) */
    const incoming = slides[target];
    incoming.style.transition = 'none';
    incoming.classList.remove('is-active', 'is-past');
    if (!forward) incoming.classList.add('is-past');

    /* Force layout recalc before re-enabling transitions */
    incoming.getBoundingClientRect();

    /* Animate */
    requestAnimationFrame(() => {
      slides[prev].style.transition = '';
      incoming.style.transition = '';

      slides[prev].classList.remove('is-active');
      slides[prev].classList.toggle('is-past', forward);

      incoming.classList.remove('is-past');
      incoming.classList.add('is-active');

      updateUI();

      setTimeout(() => {
        busy = false;
        slides.forEach(s => { s.style.transition = ''; });
        renderMath(incoming);
      }, 680);
    });
  }

  function prev() { goTo(current - 1); }
  function next() { goTo(current + 1); }

  /* ── UI ───────────────────────────────────────────────────── */
  function updateUI() {
    btnPrev.disabled = current === 0;
    btnNext.disabled = current === total - 1;

    if (counterEl) {
      counterEl.innerHTML = `<span>${current + 1}</span> / ${total}`;
    }

    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  /* ── KATEX ────────────────────────────────────────────────── */
  function renderMath(el) {
    if (typeof renderMathInElement === 'function') {
      renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\(', right: '\\)', display: false },
        ],
        throwOnError: false,
      });
    }
  }

  /* ── KEYBOARD ─────────────────────────────────────────────── */
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
      e.preventDefault(); next();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault(); prev();
    } else if (e.key === 'Home') {
      e.preventDefault(); goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault(); goTo(total - 1);
    }
  });

  /* ── BUTTONS ──────────────────────────────────────────────── */
  btnPrev.addEventListener('click', prev);
  btnNext.addEventListener('click', next);

  /* ── DOTS ─────────────────────────────────────────────────── */
  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

  /* ── TOUCH / SWIPE ────────────────────────────────────────── */
  const stage = document.getElementById('stage');

  stage.addEventListener('touchstart', e => {
    startX = e.changedTouches[0].clientX;
  }, { passive: true });

  stage.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) {
      dx < 0 ? next() : prev();
    }
  }, { passive: true });

  /* ── INIT ─────────────────────────────────────────────────── */
  slides[0].classList.add('is-active');
  updateUI();

  /* Render math in first slide immediately */
  window.addEventListener('load', () => {
    renderMath(slides[0]);
  });

})();
