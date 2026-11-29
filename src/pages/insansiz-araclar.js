import { renderHeader } from '../components/header.js';
import { renderFooter } from '../components/footer.js';
import { renderVehiclePanel } from '../components/vehicle-panel.js';
import { renderSwarmProtection } from '../components/swarm-protection.js';
import { initScrollReveal } from '../utils/reveal.js';
import { initI18n } from '../i18n.js';

renderHeader(document.getElementById('header-root'));
renderFooter(document.getElementById('footer-root'));
renderVehiclePanel(document.getElementById('uav-panel-root'));
renderSwarmProtection(document.getElementById('swarm-root'));

initI18n();
initScrollReveal(document);
