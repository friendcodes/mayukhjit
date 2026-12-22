/* Mayukhjit Chakraborty portfolio
   Small vanilla JS file with no dependencies. */
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const EMAIL = 'mayukhjit.chakraborty@gmail.com';

  /* Toast */
  const toastEl = $('#toast');
  let toastTimer = 0;
  function showToast(message, duration) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration || 2500);
  }

  /* Header state and active nav link */
  (function () {
    const links = $$('nav a[href^="#"]').map(a => ({ a, section: $(a.getAttribute('href')) })).filter(x => x.section);
    let ticking = false;
    function update() {
      document.body.classList.toggle('scrolled', window.scrollY > 8);
      let current = null;
      links.forEach(item => {
        if (item.section.getBoundingClientRect().top <= 140) current = item.a;
      });
      links.forEach(item => item.a.classList.toggle('active', item.a === current));
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

  /* Age */
  (function () {
    const out = $('#age');
    if (!out) return;
    const dob = new Date('2010-08-23T00:00:00Z');
    const now = new Date();
    let age = now.getUTCFullYear() - dob.getUTCFullYear();
    const m = now.getUTCMonth() - dob.getUTCMonth();
    if (m < 0 || (m === 0 && now.getUTCDate() < dob.getUTCDate())) age--;
    out.textContent = String(age);
  })();

  /* Copy email */
  (function () {
    const btn = $('#copyEmail');
    if (!btn) return;
    btn.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText(EMAIL);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = EMAIL;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        ta.remove();
      }
      showToast('Email copied to clipboard.');
    });
  })();
})();
