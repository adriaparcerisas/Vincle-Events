document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  if (toggle && header) {
    const isCa = document.documentElement.lang === 'ca';
    const openLabel = toggle.textContent;
    const closeLabel = isCa ? 'Tancar ✕' : 'Cerrar ✕';
    toggle.addEventListener('click', () => {
      const open = header.classList.toggle('is-open');
      toggle.textContent = open ? closeLabel : openLabel;
    });
  }

  // Simple prev/next carousels (data-carousel wrapper, .carousel-track children)
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('.carousel-track');
    const prev = carousel.querySelector('[data-prev]');
    const next = carousel.querySelector('[data-next]');
    if (!track) return;
    const step = () => track.querySelector('.carousel-item')?.offsetWidth + 32 || 300;
    prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  });

});
