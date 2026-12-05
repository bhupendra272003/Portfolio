(() => {
  const root = document.documentElement;
  const body = document.body;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.primary-nav');
  const menu = document.querySelector('.menu-toggle');
  const theme = document.querySelector('.theme-toggle');

  // Theme toggle: dark is the default; choice stays in this browser.
  try {
    const saved = localStorage.getItem('bsd-theme');
    if (saved === 'light') body.classList.add('theme-light');
  } catch (_) {}
  const updateThemeLabel = () => theme?.setAttribute('aria-label', body.classList.contains('theme-light') ? 'Switch to dark theme' : 'Switch to light theme');
  updateThemeLabel();
  theme?.addEventListener('click', () => {
    body.classList.toggle('theme-light');
    const value = body.classList.contains('theme-light') ? 'light' : 'dark';
    try { localStorage.setItem('bsd-theme', value); } catch (_) {}
    updateThemeLabel();
  });

  // Mobile navigation.
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', String(open));
    menu.firstChild.textContent = open ? 'CLOSE ' : 'MENU ';
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menu?.setAttribute('aria-expanded', 'false');
    if (menu) menu.firstChild.textContent = 'MENU ';
  }));

  // Hide the sticky navigation while scrolling down; reveal it on the way up.
  const progress = document.querySelector('.scroll-progress span');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progress.style.width = (ratio * 100) + '%';
  };
  updateProgress();
  let lastY = window.scrollY;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      updateProgress();
      if (header && y > 180 && y > lastY + 5 && !nav?.classList.contains('is-open')) header.classList.add('is-hidden');
      if (header && (y < lastY - 5 || y < 80)) header.classList.remove('is-hidden');
      lastY = y;
      ticking = false;
    });
  }, { passive: true });

  // Reveal content as it enters the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-in'));

  // Project filters.
  const filters = document.querySelectorAll('.filter');
  const rows = document.querySelectorAll('.project-row[data-kind]');
  const initialFilter = document.querySelector('.filter.is-active')?.dataset.filter || 'all';
  rows.forEach(row => row.classList.toggle('is-hidden', initialFilter !== 'all' && row.dataset.kind !== initialFilter));
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    rows.forEach(row => row.classList.toggle('is-hidden', filter !== 'all' && row.dataset.kind !== filter));
  }));

  // Floating "VIEW" cursor and project preview. Disabled on touch / coarse pointers.
  const cursor = document.querySelector('.cursor');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (cursor && finePointer && !reduced) {
    window.addEventListener('pointermove', event => {
      cursor.style.left = event.clientX + 'px';
      cursor.style.top = event.clientY + 'px';
      cursor.classList.add('is-visible');
    }, { passive: true });
    document.querySelectorAll('.project-row').forEach(row => {
      const preview = row.querySelector('.row-preview');
      row.addEventListener('pointerenter', () => cursor.classList.add('is-view'));
      row.addEventListener('pointermove', event => {
        if (preview) { preview.style.left = event.clientX + 'px'; preview.style.top = event.clientY + 'px'; }
      }, { passive: true });
      row.addEventListener('pointerleave', () => cursor.classList.remove('is-view'));
    });
  }

  // Copy contact email.
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      const old = button.innerHTML;
      button.textContent = 'COPIED ✓';
      window.setTimeout(() => { button.innerHTML = old; }, 1600);
    } catch (_) {
      window.location.href = 'mailto:' + value;
    }
  }));

  // Small parallax on portrait only; no continuous animation loop.
  const portrait = document.querySelector('.portrait-frame');
  if (portrait && finePointer && !reduced) {
    portrait.addEventListener('pointermove', event => {
      const r = portrait.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - .5;
      const y = (event.clientY - r.top) / r.height - .5;
      portrait.style.transform = 'perspective(700px) rotateY(' + (x * 3) + 'deg) rotateX(' + (-y * 3) + 'deg)';
    });
    portrait.addEventListener('pointerleave', () => portrait.style.transform = '');
  }
})();