import { navLinks } from '../data/nav-links.js';

const CONTACT_HREF = '/iletisim.html';

function navItemsHtml(className, links = navLinks) {
  return links
    .map(
      (item) =>
        `<li><a class="${className}" href="${item.href}">${item.label}</a></li>`
    )
    .join('');
}

/**
 * Site genelinde tekrar kullanılabilir header component'i.
 * Verilen container elementinin içine markup basar ve
 * mobil hamburger menü davranışını bağlar.
 */
export function renderHeader(container) {
  container.innerHTML = `
    <header class="site-header">
      <a href="/" class="brand">
        <img src="/images/brand/logo1-transparent-132.png" width="158" height="132" alt="Ascalon Dynamics logosu" class="brand-logo" />
        <span class="brand-name">ASCALON DYNAMICS</span>
      </a>

      <nav class="nav-desktop" aria-label="Ana menü">
        <ul>${navItemsHtml('nav-link', navLinks.filter((item) => item.href !== CONTACT_HREF))}</ul>
      </nav>

      <!-- Masaüstünde İletişim linkinin yerini alan birincil CTA; mobil
           menüde İletişim linki olduğu gibi kalır. -->
      <a class="header-cta" href="${CONTACT_HREF}">Görüşme Talep Et</a>

      <button class="hamburger" type="button" aria-label="Menüyü aç" aria-expanded="false">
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

  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  function toggleMenu() {
    const isOpen = mobileMenu.classList.toggle('is-open');
    hamburger.classList.toggle('is-active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  }

  hamburger.addEventListener('click', toggleMenu);
  mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}
