import { navLinks } from '../data/nav-links.js';

// Yasal sayfalar henüz yayında değil. Bir link gerçek bir adrese
// bağlanmadıkça "Yasal" sütunu gösterilmez; hepsi bağlanınca (href '#'
// olmaktan çıkınca) sütun kendiliğinden geri gelir.
const legalLinks = [
  { label: 'Gizlilik Politikası', href: '#' },
  { label: 'Çerez Politikası', href: '#' },
  { label: 'Kullanım Koşulları', href: '#' },
  { label: 'KVKK Aydınlatma Metni', href: '#' },
];
const legalReady = legalLinks.every((item) => item.href && item.href !== '#');

/**
 * Site genelinde tekrar kullanılabilir footer component'i.
 * Diğer sayfalar oluşturulduğunda aynı fonksiyon import edilip
 * bir container elementine mount edilerek kullanılabilir.
 */
export function renderFooter(container) {
  container.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner${legalReady ? ' footer-inner--legal' : ''}">
        <div class="footer-col footer-brand">
          <a href="/" class="footer-brand-row">
            <img src="/images/brand/logo1-transparent-132.png" width="158" height="132" alt="Ascalon Dynamics logosu" class="footer-logo" />
            <span class="footer-brand-name">ASCALON DYNAMICS</span>
          </a>
          <p class="footer-tagline">Saha için otonom teknolojiler.</p>
          <p class="footer-location">Ankara, Türkiye</p>
        </div>

        <div class="footer-col">
          <h2>Hızlı Bağlantılar</h2>
          <ul>
            ${navLinks
              .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
              .join('')}
          </ul>
        </div>

        <div class="footer-col">
          <h2>İletişim</h2>
          <ul>
            <li><a href="/iletisim.html">İletişim</a></li>
          </ul>
        </div>

        ${
          legalReady
            ? `<div class="footer-col">
          <h2>Yasal</h2>
          <ul>
            ${legalLinks.map((item) => `<li><a href="${item.href}">${item.label}</a></li>`).join('')}
          </ul>
        </div>`
            : ''
        }
      </div>

      <div class="footer-bottom">
        <hr class="footer-divider" />
        <p>© ${new Date().getFullYear()} Ascalon Dynamics. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  `;
}
