const sectionLinks = [...document.querySelectorAll('.rail-link')];
const caseSections = sectionLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        const isCurrent = link.hash === `#${entry.target.id}`;
        link.classList.toggle('is-current', isCurrent);
        if (isCurrent && window.innerWidth <= 720) {
          const railNav = link.parentElement;
          const targetLeft = link.offsetLeft - (railNav.clientWidth - link.offsetWidth) / 2;
          railNav.scrollTo({ left: targetLeft, behavior: 'smooth' });
        }
      });
    });
  }, { rootMargin: '-20% 0px -65% 0px' });
  caseSections.forEach((section) => sectionObserver.observe(section));
}
