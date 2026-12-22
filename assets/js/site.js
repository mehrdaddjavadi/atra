(() => {
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const updateHeader = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'بستن فهرست' : 'باز کردن فهرست');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Subtle pointer parallax for the hero visual; disabled for touch and reduced-motion users.
  const scene = document.querySelector('.security-scene');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (scene && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    scene.addEventListener('pointermove', event => {
      const rect = scene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      const core = scene.querySelector('.scene-core');
      if (core) core.style.transform = `translate(${x * 8}px,${y * 8}px)`;
    });
    scene.addEventListener('pointerleave', () => {
      const core = scene.querySelector('.scene-core');
      if (core) core.style.transform = 'translateY(4px)';
    });
  }
})();