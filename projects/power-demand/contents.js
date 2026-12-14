(() => {
  const links = Array.from(document.querySelectorAll('.rail a[href^="#"]'));
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  let frame = 0;
  let active = -1;

  function updateContents() {
    frame = 0;
    const readingLine = Math.max(72, window.innerHeight * 0.2);
    let next = -1;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= readingLine) next = index;
    });
    const page = document.documentElement;
    if (window.scrollY > 0 && page.scrollHeight - window.scrollY - window.innerHeight <= 4) {
      next = sections.length - 1;
    }
    if (next === active) return;
    links.forEach((link, index) => {
      link.classList.toggle('on', index === next);
      if (index === next) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    active = next;
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateContents);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate, { once: true });
  scheduleUpdate();
})();
