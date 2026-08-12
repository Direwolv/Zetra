// Sticky nav shrink/shadow state + mobile hamburger drawer toggle
import { qs, qsa } from '../utils/helpers.js';

export function initNavbar() {
  const navbar = qs('.navbar');
  if (!navbar) return;

  const toggle = qs('.navbar__toggle', navbar);
  const drawer = qs('.navbar__drawer', navbar);

  toggle?.addEventListener('click', () => {
    const isOpen = navbar.getAttribute('data-menu-open') === 'true';
    navbar.setAttribute('data-menu-open', String(!isOpen));
    toggle.setAttribute('aria-expanded', String(!isOpen));
    document.body.style.overflow = !isOpen ? 'hidden' : '';
  });

  // Close drawer when a link is tapped
  qsa('.navbar__drawer-link', drawer).forEach((link) => {
    link.addEventListener('click', () => {
      navbar.setAttribute('data-menu-open', 'false');
      toggle?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Highlight active link by matching current pathname
  const current = window.location.pathname.split('/').pop() || 'index.html';
  qsa('.navbar__link, .navbar__drawer-link').forEach((link) => {
    const href = link.getAttribute('href')?.split('/').pop();
    if (href === current) link.classList.add('is-active');
  });
}
