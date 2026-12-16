import { renderHeader } from '../components/header.js';
import { renderFooter } from '../components/footer.js';
import { renderVehiclePanel } from '../components/vehicle-panel.js';
import { initScrollReveal } from '../utils/reveal.js';
import { initI18n } from '../i18n.js';

renderHeader(document.getElementById('header-root'));
renderFooter(document.getElementById('footer-root'));
renderVehiclePanel(document.getElementById('uav-panel-root'));

initI18n();
initScrollReveal(document);

// Ana sayfadaki İHA kartları /insansiz-araclar.html#<araç-id> adresine
// gider. Liste JS ile çizildiği için tarayıcının kendi çapa atlaması
// çalışmaz; çizimden sonra ilgili araca burada kaydırılır.
const targetId = decodeURIComponent(window.location.hash.slice(1));
const target = targetId && document.getElementById(targetId);
if (target) {
  target.classList.add('reveal-visible');
  target.scrollIntoView({ block: 'start' });
}
