import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderIntro } from './components/intro.js';
import { renderSolutions } from './components/solutions.js';
import { renderUavLineup } from './components/uav-lineup.js';
import { renderFeaturedUmay } from './components/featured-umay.js';
import { renderFinalCta } from './components/final-cta.js';
import { initScrollReveal } from './utils/reveal.js';
import { initI18n } from './i18n.js';

renderHeader(document.getElementById('header-root'));
renderFooter(document.getElementById('footer-root'));
renderIntro(document.getElementById('intro-root'));
renderSolutions(document.getElementById('solutions-root'));
renderUavLineup(document.getElementById('uav-lineup-root'));
renderFeaturedUmay(document.getElementById('featured-umay-root'));
renderFinalCta(document.getElementById('final-cta-root'));

initI18n();
initScrollReveal(document);

// Hareket azaltma tercihinde hero videosu oynamaz, poster sabit kalır.
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.hero-video').forEach((video) => {
    video.removeAttribute('autoplay');
    video.pause();
  });
}
