import { CONTACT_EMAIL, CONTACT_ADDRESS_LINES } from '../data/contact.js';

/**
 * İletişim çağrı bölümü — ana sayfanın son kısmı, footer'dan hemen önce.
 * Doğrudan iletişim bilgileri (e-posta, adres) src/data/contact.js'ten gelir.
 */
export function renderFinalCta(container) {
  container.innerHTML = `
    <section class="final-cta reveal" id="final-cta" aria-labelledby="final-cta-title">
      <div class="final-cta-inner">
        <h2 class="final-cta-title" id="final-cta-title">Sahadaki ihtiyacınızı konuşalım</h2>
        <p class="final-cta-text">Operasyonel ihtiyacınızı ve olası çözüm yaklaşımını birlikte değerlendirelim.</p>
        <a class="final-cta-button" href="/iletisim.html">Görüşme Talep Et <span aria-hidden="true">→</span></a>

        <dl class="final-cta-contact">
          <div class="final-cta-contact-item">
            <dt>E-posta</dt>
            <dd><a class="final-cta-contact-link" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></dd>
          </div>
          <div class="final-cta-contact-item">
            <dt>Adres</dt>
            <dd>${CONTACT_ADDRESS_LINES.join('<br />')}</dd>
          </div>
        </dl>
      </div>
    </section>
  `;
}
