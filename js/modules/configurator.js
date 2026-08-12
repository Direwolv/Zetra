// Build & Price interactivity for pages/configurator.html
import { qs, qsa, formatPrice } from '../utils/helpers.js';

const BASE_PRICE = 36800; // Zetra Kai base MSRP

const TRIMS = { base: 0, sport: 3400, premium: 6900 };
const WHEELS = { standard: 0, sport18: 900, forged19: 1800 };
const COLORS = {
  navy: { price: 0, label: 'Deep Navy' },
  fog: { price: 0, label: 'Fog White' },
  gold: { price: 650, label: 'Muted Gold' }
};

export function initConfigurator() {
  const root = qs('[data-configurator]');
  if (!root) return;

  const priceEl = qs('[data-total-price]', root);
  const swatchButtons = qsa('[data-color]', root);
  const trimRadios = qsa('input[name="trim"]', root);
  const wheelRadios = qsa('input[name="wheels"]', root);
  const colorLabel = qs('[data-color-label]', root);
  const preview = qs('[data-preview]', root);

  let state = { trim: 'base', wheels: 'standard', color: 'navy' };

  const PREVIEW_IMAGES = {
    navy: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
    fog: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80',
    gold: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80'
  };

  function update() {
    const total = BASE_PRICE + TRIMS[state.trim] + WHEELS[state.wheels] + COLORS[state.color].price;
    if (priceEl) priceEl.textContent = formatPrice(total);
    if (colorLabel) colorLabel.textContent = COLORS[state.color].label;
    if (preview) preview.src = PREVIEW_IMAGES[state.color];

    swatchButtons.forEach((btn) => btn.classList.toggle('is-selected', btn.dataset.color === state.color));
  }

  swatchButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.color = btn.dataset.color;
      update();
    });
  });
  trimRadios.forEach((r) => r.addEventListener('change', () => { state.trim = r.value; update(); }));
  wheelRadios.forEach((r) => r.addEventListener('change', () => { state.wheels = r.value; update(); }));

  update();
}
