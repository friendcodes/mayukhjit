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

  /* Hero typewriter */
  (function () {
    const textEl = $('#typerText');
    const wrapper = $('#typer');
    if (!textEl || !wrapper) return;
    const words = ['web apps', 'maths tools', 'music tools', 'useful software'];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      textEl.textContent = words[0];
      return;
    }
    let idx = 0;
    let current = '';
    const wait = ms => new Promise(r => setTimeout(r, ms));
    function randomDelay(min, max) { return Math.floor(min + Math.random() * (max - min)); }
    async function typeText(text) {
      for (const ch of text) {
        current += ch;
        textEl.textContent = current;
        await wait(randomDelay(45, 110));
      }
    }
    async function backspace(count) {
      for (let i = 0; i < count; i++) {
        current = current.slice(0, -1);
        textEl.textContent = current;
        await wait(randomDelay(28, 65));
      }
    }
    (async function loop() {
      for (;;) {
        const word = words[idx % words.length];
        await typeText(word);
        await wait(3000);
        await backspace(word.length);
        await wait(150);
        idx++;
      }
    })();
  })();

  /* Scroll reveal */
  (function () {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = $$('.hero .kicker, .hero .title, .hero .subtitle, .hero .availability, .hero .cta, .section-head, .card, .marquee, .wave');
    targets.forEach(el => el.setAttribute('data-reveal', ''));
    $$('.grid, .skills-container, .cert-list').forEach(parent => {
      Array.from(parent.children).forEach((child, i) => {
        if (child.hasAttribute('data-reveal')) child.style.setProperty('--reveal-delay', Math.min(i * 55, 330) + 'ms');
      });
    });
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(el => io.observe(el));
  })();

  /* Hero particle field */
  (function () {
    const canvas = $('#heroCanvas');
    const hero = canvas && canvas.parentElement;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1;
    let particles = [];
    let raf = 0, running = false, inView = true;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = hero.getBoundingClientRect();
      w = canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      h = canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      const count = Math.round(Math.min(64, Math.max(22, (rect.width * rect.height) / 30000)));
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.16 * dpr,
          vy: (Math.random() - 0.5) * 0.16 * dpr,
          r: (0.9 + Math.random() * 1.5) * dpr,
          a: 0.2 + Math.random() * 0.45
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const linkDist = 135 * dpr;
      const repel = 95 * dpr;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dxm = p.x - mouse.x, dym = p.y - mouse.y;
        const dm2 = dxm * dxm + dym * dym;
        if (dm2 < repel * repel && dm2 > 0.01) {
          const d = Math.sqrt(dm2);
          const f = (1 - d / repel) * 0.7;
          p.x += (dxm / d) * f;
          p.y += (dym / d) * f;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x += w;
        if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        if (p.y > h) p.y -= h;
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDist * linkDist) {
            const alpha = (1 - Math.sqrt(d2) / linkDist) * 0.15;
            ctx.strokeStyle = 'rgba(255,184,107,' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 0.7 * dpr;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = 'rgba(255,184,107,' + p.a.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    resize();
    if (reduce) { draw(); return; }

    function frame() {
      if (!running) return;
      draw();
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running || !inView || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        entries.forEach(entry => { inView = entry.isIntersecting; });
        inView ? start() : stop();
      }, { threshold: 0 }).observe(hero);
    }
    document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { resize(); if (reduce) draw(); }, 150);
    });

    hero.addEventListener('pointermove', e => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * dpr;
      mouse.y = (e.clientY - rect.top) * dpr;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { mouse.x = -9999; mouse.y = -9999; });

    start();
  })();

  /* Music wave bars */
  (function () {
    const wave = $('#musicWave');
    if (!wave) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = Math.min(56, Math.max(24, Math.round(window.innerWidth / 22)));
    for (let i = 0; i < count; i++) {
      const bar = document.createElement('span');
      if (!reduce) {
        bar.style.animationDuration = (0.8 + Math.random() * 1.1).toFixed(2) + 's';
        bar.style.animationDelay = (-Math.random() * 1.5).toFixed(2) + 's';
        bar.style.transform = 'scaleY(' + (0.25 + Math.random() * 0.55).toFixed(2) + ')';
      }
      wave.appendChild(bar);
    }
  })();

  /* Card glow and project tilt */
  (function () {
    const cards = $$('.card');
    if (!cards.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    cards.forEach(card => {
      const isProject = !!$('.thumb', card);
      card.addEventListener('pointermove', e => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--mx', ((px + 0.5) * 100).toFixed(1) + '%');
        card.style.setProperty('--my', ((py + 0.5) * 100).toFixed(1) + '%');
        if (isProject && !reduce) {
          card.classList.add('tilt');
          card.style.transform = 'perspective(900px) rotateX(' + (-py * 4).toFixed(2) + 'deg) rotateY(' + (px * 4).toFixed(2) + 'deg) translateY(-2px)';
        }
      });
      card.addEventListener('pointerleave', () => {
        if (isProject) {
          card.style.transform = '';
          setTimeout(() => card.classList.remove('tilt'), 250);
        }
      });
    });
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
