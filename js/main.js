// Entry point — imports every module and boots the page
import { initNavbar } from './modules/navbar.js';
import { initHeroSlider } from './modules/hero-slider.js';
import { initScrollAnimations } from './modules/scrollAnimations.js';
import { initFormValidation } from './modules/formValidation.js';
import { initConfigurator } from './modules/configurator.js';
import { initThemeToggle } from './modules/theme.js';
import { qs, formatPrice } from './utils/helpers.js';

async function renderModelGrid() {
  const grid = qs('[data-model-grid]');
  if (!grid) return;

  try {
    const res = await fetch(`${import.meta.env.BASE_URL}data/models.json`);
    const models = await res.json();

    grid.innerHTML = models
      .map(
        (m) => `
      <article class="model-card reveal">
        <div class="model-card__media">
          ${m.badge ? `<span class="model-card__badge">${m.badge}</span>` : ''}
          <img src="${m.image}" alt="${m.name}, ${m.category}" loading="lazy" width="900" height="560">
        </div>
        <div class="model-card__body">
          <span class="text-small">${m.category}</span>
          <h3 class="model-card__name">${m.name}</h3>
          <p class="model-card__tagline">${m.tagline}</p>
          <div class="model-card__footer">
            <span class="model-card__price">${formatPrice(m.price)}<span>Starting MSRP</span></span>
            <a href="pages/configurator.html" class="btn btn--ghost btn--sm">Configure</a>
          </div>
        </div>
      </article>`
      )
      .join('');

    // Re-run the reveal observer for the freshly injected cards
    initScrollAnimations();
  } catch (err) {
    grid.innerHTML = '<p>Model lineup is temporarily unavailable. Please refresh.</p>';
    console.error('Could not load models.json', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbar();
  initHeroSlider();
  initScrollAnimations();
  initFormValidation();
  initConfigurator();
  renderModelGrid();

  // Footer year
  const yearEl = qs('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
