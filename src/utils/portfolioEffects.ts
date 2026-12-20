export function setupRevealsAndScrubs(container: HTMLElement | null) {
  if (!container) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rvs = Array.from(container.querySelectorAll<HTMLElement>('.rv'));
  let io: IntersectionObserver | null = null;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    rvs.forEach((el) => el.classList.add('in'));
  } else {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    rvs.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      io?.observe(el);
    });
  }

  // Scroll-scrubbed [data-scrub] text
  const scrubItems = Array.from(container.querySelectorAll<HTMLElement>('[data-scrub]')).map((el) => {
    const raw = el.dataset.rawText || el.textContent?.trim() || '';
    el.dataset.rawText = raw;
    const words = raw.split(/\s+/).filter(Boolean);
    el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join('');
    return { el, spans: Array.from(el.children) as HTMLElement[] };
  });

  const updateScrub = () => {
    const vh = window.innerHeight;
    scrubItems.forEach(({ el, spans }) => {
      if (reducedMotion) {
        spans.forEach((s) => s.classList.add('on'));
        return;
      }
      const r = el.getBoundingClientRect();
      const start = vh * 0.85;
      const end = vh * 0.35;
      let p = (start - r.top) / (start - end + r.height * 0.6);
      p = Math.max(0, Math.min(1, p));
      const n = p * spans.length;
      spans.forEach((s, i) => {
        s.classList.toggle('on', i < Math.floor(n));
        s.classList.toggle('cur', i === Math.floor(n) && p > 0 && p < 1);
      });
    });
  };

  updateScrub();
  window.addEventListener('scroll', updateScrub, { passive: true });
  window.addEventListener('resize', updateScrub);

  return () => {
    io?.disconnect();
    window.removeEventListener('scroll', updateScrub);
    window.removeEventListener('resize', updateScrub);
  };
}

export function setupMarquees(container: HTMLElement | null) {
  if (!container) return () => {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tracks = Array.from(
    container.querySelectorAll<HTMLElement>('.ticker .track, .wk-track, .svm-track')
  ).map((t) => ({
    t,
    dir: t.closest('.rev') ? -1 : 1,
    g: 0,
    ns: t.classList.contains('wk-track'),
  }));

  if (!tracks.length) return () => {};

  const AUTO = 14;
  let auto = 0;
  let last = performance.now();

  const measure = () => {
    tracks.forEach((o) => {
      o.g = o.t.scrollWidth / 2;
    });
  };
  measure();
  window.addEventListener('resize', measure);

  const tick = () => {
    const now = performance.now();
    const dt = Math.min(now - last, 100);
    last = now;
    if (!reducedMotion) auto += (AUTO * dt) / 1000;
    const sy = reducedMotion ? 0 : window.scrollY || 0;
    tracks.forEach((o) => {
      if (!o.g) o.g = o.t.scrollWidth / 2;
      if (!o.g) return;
      const parent = o.t.parentElement;
      if (!parent) return;
      const b = parent.getBoundingClientRect();
      if (b.bottom < -300 || b.top > window.innerHeight + 300) return;
      const p = (((auto + (o.ns ? 0 : sy)) % o.g) + o.g) % o.g;
      o.t.style.transform = `translate3d(${o.dir > 0 ? -p : p - o.g}px,0,0)`;
    });
  };

  tick();
  const id = window.setInterval(tick, 16);

  return () => {
    window.clearInterval(id);
    window.removeEventListener('resize', measure);
  };
}
