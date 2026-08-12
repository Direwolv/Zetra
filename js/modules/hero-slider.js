// Hero background slider: autoplay, arrow controls, dot navigation
import { qs, qsa } from '../utils/helpers.js';

export function initHeroSlider() {
  const hero = qs('.hero');
  if (!hero) return;

  const slides = qsa('.hero__slide', hero);
  const dots = qsa('.hero__dot', hero);
  const prevBtn = qs('.hero__arrow--prev', hero);
  const nextBtn = qs('.hero__arrow--next', hero);
  if (slides.length <= 1) return;

  let index = 0;
  let timer;
  const AUTOPLAY_MS = 6000;

  function show(i) {
    slides[index].classList.remove('is-active');
    dots[index]?.classList.remove('is-active');
    index = (i + slides.length) % slides.length;
    slides[index].classList.add('is-active');
    dots[index]?.classList.add('is-active');
  }

  function next() { show(index + 1); }
  function prev() { show(index - 1); }

  function play() {
    stop();
    timer = setInterval(next, AUTOPLAY_MS);
  }
  function stop() { clearInterval(timer); }

  nextBtn?.addEventListener('click', () => { next(); play(); });
  prevBtn?.addEventListener('click', () => { prev(); play(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); play(); }));

  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', play);

  play();
}
