import { navLinks } from '../data/nav-links.js';

const CONTACT_HREF = '/iletisim.html';

// "Ürünler" panelindeki sayfalar. Görseller gerçek kayıt ve fotoğraflar;
// alt satırlar sitede zaten kullanılan etiketler (i18n'de karşılıkları var).
const PRODUCT_LINKS = [
  {
    href: '/insansiz-araclar.html',
    label: 'Çevre Birimleri',
    line: 'İHA · DİKEY KALKIŞ · KÜÇÜK İHA',
    image: '/images/uav/atmaca-thumb.webp',
    width: 480,
    height: 360,
  },
  {
    href: '/umay.html',
    label: 'UMAY',
    line: 'AR-HUD · SENSÖR FÜZYONU',
    image: '/images/umay/umay-live-1-hero-poster.jpg',
    width: 1280,
    height: 720,
  },
  {
    href: '/gcs.html',
    label: 'Kontrol Arayüzü',
    line: 'Komuta Kontrol',
    image: '/images/gcs/gcs-ui-card.jpg',
    width: 1200,
    height: 678,
  },
];
const PRODUCT_HREFS = PRODUCT_LINKS.map((item) => item.href);

// Geçerli sayfa: /en öneki ve /index.html ana sayfa sayılır.
function currentPath() {
  const path = window.location.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return path === '/index.html' ? '/' : path;
}

function navItemsHtml(className, links = navLinks) {
  const here = currentPath();
  return links
    .map((item) => {
      const current = item.href === here ? ' aria-current="page"' : '';
      return `<li><a class="${className}" href="${item.href}"${current}>${item.label}</a></li>`;
    })
    .join('');
}

function link(item, here) {
  const current = item.href === here ? ' aria-current="page"' : '';
  return `<li><a class="nav-link" href="${item.href}"${current}>${item.label}</a></li>`;
}

function productCard(item, here) {
  const current = item.href === here ? ' aria-current="page"' : '';
  return `
              <li>
                <a class="nav-panel-card" href="${item.href}"${current}>
                  <span class="nav-panel-media"><img src="${item.image}" width="${item.width}" height="${item.height}" alt="" loading="lazy" decoding="async" fetchpriority="low" /></span>
                  <span class="nav-panel-title">${item.label}</span>
                  <span class="nav-panel-line">${item.line}</span>
                </a>
              </li>`;
}

/**
 * Site genelinde tekrar kullanılabilir header component'i.
 * Masaüstünde: Ana Sayfa, "Ürünler" açılır paneli (Çevre Birimleri, UMAY,
 * Kontrol Arayüzü) ve Ar-Ge; sağda dil düğmesi ve birincil CTA.
 * Mobilde hamburger, canlı sitedeki menü listesini olduğu gibi açar.
 */
export function renderHeader(container) {
  const here = currentPath();
  const home = navLinks.find((item) => item.href === '/');
  const rest = navLinks.filter(
    (item) => item.href !== '/' && item.href !== CONTACT_HREF && !PRODUCT_HREFS.includes(item.href)
  );
  const productsCurrent = PRODUCT_HREFS.includes(here) ? ' nav-link--current' : '';

  container.innerHTML = `
    <header class="site-header">
      <a href="/" class="brand">
        <img src="/images/brand/logo-navy-158.png" width="158" height="135" alt="Ascalon Dynamics logosu" class="brand-logo" />
        <span class="brand-name">ASCALON DYNAMICS</span>
      </a>

      <nav class="nav-desktop" aria-label="Ana menü">
        <ul>
          ${home ? link(home, here) : ''}
          <li class="nav-products">
            <button class="nav-link nav-products-toggle${productsCurrent}" type="button" aria-expanded="false" aria-controls="nav-products-panel">
              Ürünler
              <svg class="nav-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
            <div class="nav-panel" id="nav-products-panel">
              <ul class="nav-panel-grid">${PRODUCT_LINKS.map((item) => productCard(item, here)).join('')}
              </ul>
            </div>
          </li>
          ${rest.map((item) => link(item, here)).join('')}
        </ul>
      </nav>

      <!-- Masaüstünde İletişim linkinin yerini alan birincil CTA; mobil
           menüde İletişim linki olduğu gibi kalır. -->
      <a class="header-cta" href="${CONTACT_HREF}">Görüşme Talep Et</a>

      <button class="hamburger" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="mobile-menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>

    <div class="mobile-menu" id="mobile-menu">
      <nav aria-label="Mobil menü">
        <ul>${navItemsHtml('mobile-nav-link')}</ul>
      </nav>
    </div>
  `;

  const hamburger = container.querySelector('.hamburger');
  const mobileMenu = container.querySelector('#mobile-menu');
  const productsItem = container.querySelector('.nav-products');
  const productsToggle = container.querySelector('.nav-products-toggle');

  function closeMenu({ restoreFocus = false } = {}) {
    if (!mobileMenu.classList.contains('is-open')) return;
    mobileMenu.classList.remove('is-open');
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    if (restoreFocus) hamburger.focus();
  }

  function toggleMenu() {
    const isOpen = mobileMenu.classList.toggle('is-open');
    hamburger.classList.toggle('is-active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
    // Açılınca klavye odağı menünün ilk linkine geçer (menü açılırken
    // visibility anında görünür olur, bkz. .mobile-menu.is-open).
    if (isOpen) mobileMenu.querySelector('.mobile-nav-link')?.focus();
  }

  // Ürünler paneli: fareyle üzerine gelince ya da tıklayınca açılır;
  // Esc, dışarı tıklama veya odağın panelden çıkması kapatır.
  function setProducts(open, { restoreFocus = false } = {}) {
    productsItem.classList.toggle('is-open', open);
    productsToggle.setAttribute('aria-expanded', String(open));
    if (!open && restoreFocus) productsToggle.focus();
  }

  let hoverTimer = 0;
  productsItem.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => setProducts(true), 120);
  });
  productsItem.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => setProducts(false), 160);
  });
  productsToggle.addEventListener('click', () => {
    clearTimeout(hoverTimer);
    setProducts(!productsItem.classList.contains('is-open'));
  });
  productsItem.addEventListener('focusout', (event) => {
    if (!productsItem.contains(event.relatedTarget)) setProducts(false);
  });
  document.addEventListener('click', (event) => {
    if (!productsItem.contains(event.target)) setProducts(false);
  });

  hamburger.addEventListener('click', toggleMenu);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (productsItem.classList.contains('is-open')) {
      setProducts(false, { restoreFocus: productsItem.contains(document.activeElement) });
      return;
    }
    closeMenu({ restoreFocus: true });
  });
  mobileMenu.querySelectorAll('.mobile-nav-link').forEach((item) => {
    item.addEventListener('click', closeMenu);
  });
}
