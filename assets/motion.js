/* motion.js: small, optional motion for the landing and case-study pages.
   Without it the pages read the same: numbers show their final values, the
   project list opens and closes as plain <details>. Nothing runs under
   reduced motion. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ── count-up: case-study figures run from 0 to their value ──────────
     Only boxes whose text is purely numeric (signs, $, %, pp, arrows and
     separators allowed) are animated; labels such as "Aug 25", "83 weeks"
     or "ρ = 0.697" stay as they are. The text in .unit spans is untouched,
     and every frame keeps the original decimals and thousands commas. */
  const NUM = /\d[\d,]*(?:\.\d+)?/g;
  const numericOnly = (s) => /^[\s$+−\-→·%≈,.]*$/.test(s.replace(NUM, '').replace(/pp/g, ''));
  const textNodes = (el) => {
    const out = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest('.unit') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  };
  const fmt = (tok, k) => {
    const comma = tok.includes(',');
    const dec = (tok.split('.')[1] || '').length;
    const v = Number(tok.replace(/,/g, '')) * k;
    let s = v.toFixed(dec);
    if (comma) {
      const [i, f] = s.split('.');
      s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
    }
    return s;
  };

  const targets = [];
  document.querySelectorAll('.pick .val, .stat .v, .callout .money').forEach((el) => {
    const nodes = textNodes(el);
    const text = nodes.map((n) => n.textContent).join('');
    if (!/\d/.test(text) || !numericOnly(text)) return;
    targets.push({ el, parts: nodes.map((n) => ({ n, src: n.textContent })) });
  });

  const paint = (t, k) => t.parts.forEach((p) => { p.n.textContent = p.src.replace(NUM, (tok) => fmt(tok, k)); });
  const run = (t) => {
    const t0 = performance.now(), dur = 1100;
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      paint(t, 1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(step);
      else t.parts.forEach((q) => { q.n.textContent = q.src; });   // exact original text
    };
    requestAnimationFrame(step);
  };

  if (targets.length && 'IntersectionObserver' in window) {
    const byEl = new Map(targets.map((t) => [t.el, t]));
    const restore = (t) => t.parts.forEach((q) => { q.n.textContent = q.src; });
    const go = (t) => {
      if (t.state !== 'primed') return;
      t.state = 'done';
      clearTimeout(t.timer);
      prime.unobserve(t.el);
      start.unobserve(t.el);
      run(t);
    };
    // A box is set to 0 just before it scrolls in and counts up once it is
    // mostly visible (or after a short wait if it is only partly visible).
    // If it leaves before counting, its real value is put back, so a fast
    // scroll or a jump from the contents rail never leaves a 0 behind.
    const start = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const t = byEl.get(e.target);
        clearTimeout(t.timer);
        if (!e.isIntersecting) return;
        if (e.intersectionRatio >= 0.6) go(t);
        else t.timer = setTimeout(() => go(t), 600);
      });
    }, { threshold: [0, 0.6] });
    const prime = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const t = byEl.get(e.target);
        if (t.state === 'done') return;
        if (e.isIntersecting && t.state !== 'primed') {
          t.state = 'primed';
          paint(t, 0);
          start.observe(t.el);
        } else if (!e.isIntersecting && t.state === 'primed') {
          t.state = 'idle';
          clearTimeout(t.timer);
          start.unobserve(t.el);
          restore(t);
        }
      });
    }, { rootMargin: '0px 0px 25% 0px' });
    targets.forEach((t) => { t.state = 'idle'; prime.observe(t.el); });
  }

  /* ── image reveal: a closed project's thumbnail follows the cursor ───
     Landing page only (.acc); mouse and wide screens only. */
  const items = document.querySelectorAll('.acc details');
  if (!items.length) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px)');
  const pop = document.createElement('div');
  pop.className = 'reveal';
  pop.setAttribute('aria-hidden', 'true');
  const img = document.createElement('img');
  img.alt = '';
  pop.appendChild(img);
  document.body.appendChild(pop);

  let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
  const aim = (e) => {
    x = Math.min(e.clientX + 24, innerWidth - 284);
    y = Math.min(e.clientY + 24, innerHeight - 186);
  };
  const loop = () => {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    pop.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    raf = pop.classList.contains('on') ? requestAnimationFrame(loop) : 0;
  };
  const hide = () => pop.classList.remove('on');

  items.forEach((d) => {
    const s = d.querySelector('summary');
    const src = d.querySelector('.pshot img')?.getAttribute('src');
    if (!s || !src) return;
    s.addEventListener('pointerenter', (e) => { aim(e); cx = x; cy = y; });
    s.addEventListener('pointermove', (e) => {
      aim(e);
      if (!fine.matches || d.open) { hide(); return; }
      if (img.getAttribute('src') !== src) img.src = src;
      pop.classList.add('on');
      if (!raf) raf = requestAnimationFrame(loop);
    });
    s.addEventListener('pointerleave', hide);
    d.addEventListener('toggle', () => { if (d.open) hide(); });
  });
})();
