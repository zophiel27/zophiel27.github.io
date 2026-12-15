// Page motion: content below the fold eases in as it is reached, and the menu
// marks the section being read. Nothing is hidden if this script does not run.

const still = window.matchMedia('(prefers-reduced-motion: reduce)');

const GROUPS = [
  '.band > h2',
  '.job',
  '.cards article',
  '.facts > div',
  '.contact .mail, .contact .actions',
];

if (!still.matches) {
  const arrive = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        arrive.unobserve(target);
        target.classList.add('arrived');
        // Hand the element back to its normal styles once it has settled.
        target.addEventListener('animationend', () => target.classList.remove('waiting', 'arrived'), { once: true });
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );

  for (const group of GROUPS) {
    for (const element of document.querySelectorAll(group)) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      const place = [...element.parentElement.children].indexOf(element);
      element.style.setProperty('--wait', element.matches('.cards article') ? place % 2 : 0);
      element.classList.add('waiting');
      arrive.observe(element);
    }
  }
}

const links = new Map(
  [...document.querySelectorAll('nav a[href^="#"]')].map((link) => [document.querySelector(link.hash), link]),
);

function markSection() {
  const line = window.innerHeight * 0.35;
  const top = (section) => Math.round(section.getBoundingClientRect().top);
  const passed = [...links.keys()].map(top).filter((y) => y <= line);
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  // Skills and Education share a row on wide screens, so both can be current.
  // Contact has no menu link, so nothing is marked at the very end.
  const current = passed.length && !atEnd ? Math.max(...passed) : null;
  for (const [section, link] of links) {
    if (current !== null && top(section) === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

let queued = false;
window.addEventListener(
  'scroll',
  () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      markSection();
    });
  },
  { passive: true },
);
markSection();
