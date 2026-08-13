// Theme toggle (light/dark) — persists preference and honours the
// system preference when no explicit choice has been made.
import { qs } from '../utils/helpers.js';

const STORAGE_KEY = 'zetra-theme';

function readStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStoredTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage unavailable — theme still applies for this session */
  }
}

export function initThemeToggle() {
  const root = document.documentElement;
  const toggle = qs('[data-theme-toggle]');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
      toggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  const stored = readStoredTheme();
  apply(stored === 'dark' || (!stored && prefersDark.matches) ? 'dark' : 'light');

  toggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    writeStoredTheme(next);
  });

  // Follow the OS if the visitor has never explicitly chosen a theme.
  prefersDark.addEventListener?.('change', (e) => {
    if (!readStoredTheme()) apply(e.matches ? 'dark' : 'light');
  });
}
