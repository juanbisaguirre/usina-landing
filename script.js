/* ══════════════════════════════════════════
   USINA — Software Factory Ágil
   script.js
   ══════════════════════════════════════════ */

/* ── CUSTOM CURSOR ───────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursorRing');
  let rx = 0, ry = 0, mx = 0, my = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  // Lag ring follows cursor with lerp
  function animateRing() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Scale up on interactive elements
  const interactiveSelectors = 'a, button, .service-card, .value-card, .stat-item, .eco-card, .process-step';
  document.querySelectorAll(interactiveSelectors).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2)';
      ring.style.width   = '60px';
      ring.style.height  = '60px';
      ring.style.opacity = '0.7';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.width   = '38px';
      ring.style.height  = '38px';
      ring.style.opacity = '0.45';
    });
  });
})();

/* ── SCROLL REVEAL ───────────────────────── */
(function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    }),
    { threshold: 0.08 }
  );
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
