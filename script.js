// Native anchor navigation also works without JavaScript.
(() => {
  const navLinks = [...document.querySelectorAll('nav a[href^="#"]')];
  // Also clear the previous highlight when scrolling into More or Education.
  const sections = document.querySelectorAll('main > section[id]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        navLinks.forEach(link => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    }, { rootMargin: '-15% 0px -65% 0px' });
    sections.forEach(section => observer.observe(section));
  }

  const radar = document.getElementById('radar-diagram');
  const zoom = document.querySelector('.diagram-zoom');
  if (radar && zoom) {
    zoom.hidden = false;
    zoom.addEventListener('click', () => {
      const enlarged = radar.classList.toggle('enlarged');
      zoom.textContent = enlarged ? 'Fit to width' : 'Enlarge';
      radar.scrollLeft = 0;
      radar.closest('figure').scrollIntoView({ block: 'nearest', behavior: 'instant' });
    });
  }

  // A direct link to a project gives keyboard and screen-reader users a focus target.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();
