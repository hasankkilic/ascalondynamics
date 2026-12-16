import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderIntro } from './components/intro.js';
import { renderSolutions } from './components/solutions.js';
import { renderUavLineup } from './components/uav-lineup.js';
import { renderFeaturedUmay } from './components/featured-umay.js';
import { renderFinalCta } from './components/final-cta.js';
import { initScrollReveal } from './utils/reveal.js';
import { initI18n, isEnglish } from './i18n.js';

renderHeader(document.getElementById('header-root'));
renderFooter(document.getElementById('footer-root'));
renderIntro(document.getElementById('intro-root'));
renderSolutions(document.getElementById('solutions-root'));
renderUavLineup(document.getElementById('uav-lineup-root'));
renderFeaturedUmay(document.getElementById('featured-umay-root'));
renderFinalCta(document.getElementById('final-cta-root'));

initI18n();
initScrollReveal(document);

// Hero videosu HTML'de preload="none" ve autoplay olmadan gelir. Hareket
// azaltma tercihi yoksa burada yüklenip başlatılır; tercih varsa hiç
// indirilmez, poster sabit kalır.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  document.querySelectorAll('.hero-video').forEach((video) => {
    video.preload = 'auto';
    video.autoplay = true;
    video.play().catch(() => {});
  });
}

// Hero videosu oynat / duraklat (WCAG 2.2.2). Hareket azaltma tercihinde
// video hiç oynamadığı için düğme gizli kalır.
const heroVideo = document.querySelector('.hero-video--main');
const heroToggle = document.querySelector('[data-hero-toggle]');
if (heroVideo && heroToggle && !reduceMotion) {
  const labels = isEnglish()
    ? { pause: 'Pause video', play: 'Play video' }
    : { pause: 'Videoyu duraklat', play: 'Videoyu oynat' };
  const icons = {
    pause: '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="3" height="10" rx="1" /><rect x="8" y="2" width="3" height="10" rx="1" /></svg>',
    play: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2.5v9c0 .6.6.9 1.1.6l7-4.5c.5-.3.5-.9 0-1.2l-7-4.5C4.6 1.6 4 1.9 4 2.5Z" /></svg>',
  };
  const sync = () => {
    const state = heroVideo.paused ? 'play' : 'pause';
    heroToggle.innerHTML = icons[state];
    heroToggle.setAttribute('aria-label', labels[state]);
  };
  heroToggle.hidden = false;
  heroToggle.addEventListener('click', () => {
    if (heroVideo.paused) heroVideo.play().catch(() => {});
    else heroVideo.pause();
  });
  heroVideo.addEventListener('play', sync);
  heroVideo.addEventListener('pause', sync);
  sync();
}
