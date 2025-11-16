// small behaviors: mobile nav toggle, smooth scroll, pause slider on hover
document.addEventListener('DOMContentLoaded', () => {
  // mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  toggle?.addEventListener('click', () => {
    navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
  });

  // smooth scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });

  // pause slider on hover
  const sliderFig = document.querySelector('.slider figure');
  document.querySelector('.slider')?.addEventListener('mouseenter', () => {
    if (sliderFig) sliderFig.style.animationPlayState = 'paused';
  });
  document.querySelector('.slider')?.addEventListener('mouseleave', () => {
    if (sliderFig) sliderFig.style.animationPlayState = 'running';
  });
});