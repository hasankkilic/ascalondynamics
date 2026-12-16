import { vehicles } from '../data/vehicles.js';

/**
 * Ana sayfa İHA şeridi — filonun tamamı, her araç için iki föy değeriyle.
 * Değerler src/data/vehicles.js'ten okunur; burada hiçbir sayı elle
 * yazılmaz. Föy güncellenince şerit de güncellenir.
 *
 * Sütunlar sabittir (Havada Kalış, Faydalı Yük) ki araçlar
 * karşılaştırılabilsin. INTERCEPTOR'un föyünde faydalı yük olmadığından
 * onun yerine Azami Hız gösterilir.
 */
const DEFAULT_SPECS = ['Havada Kalış', 'Faydalı Yük'];
const SPEC_OVERRIDES = { interceptor: ['Havada Kalış', 'Azami Hız'] };

function specRows(vehicle) {
  const labels = SPEC_OVERRIDES[vehicle.id] || DEFAULT_SPECS;
  return labels
    .map((label) => vehicle.specs.find((spec) => spec.label === label))
    .filter(Boolean)
    .map(
      (spec) => `
              <div class="uav-lineup-spec">
                <dt>${spec.label}</dt>
                <dd>${spec.value}</dd>
              </div>`
    )
    .join('');
}

// Kart görsellerinin gerçek boyutları (yer ayırma, CLS). Alt metin boş:
// kod adı ve model kartın kendi metninde okunuyor, tekrar edilmiyor.
const THUMB_SIZES = {
  '/images/uav/atmaca-card.jpg': [720, 566],
  '/images/uav/argus-card.jpg': [720, 569],
  '/images/uav/sahin-card.jpg': [536, 360],
  '/images/uav/interceptor-card.jpg': [720, 480],
  '/images/uav/katapult-card.jpg': [720, 405],
};

function sizeAttrs(src) {
  const size = THUMB_SIZES[src];
  return size ? ` width="${size[0]}" height="${size[1]}"` : '';
}

function lineupCard(vehicle) {
  const src = vehicle.thumb || vehicle.image;
  const media = src
    ? `<img class="uav-lineup-img" src="${src}"${sizeAttrs(src)} alt="" loading="lazy" decoding="async" />`
    : `<div class="uav-lineup-img uav-lineup-img--empty" aria-hidden="true"></div>`;

  return `
          <li class="uav-lineup-item">
            <a class="uav-lineup-card" href="/insansiz-araclar.html#${vehicle.id}">
              <div class="uav-lineup-media">${media}</div>
              <div class="uav-lineup-body">
                <span class="uav-lineup-code">${vehicle.codeName}</span>
                <span class="uav-lineup-model">${vehicle.model}</span>
                <dl class="uav-lineup-specs">${specRows(vehicle)}
                </dl>
              </div>
            </a>
          </li>`;
}

export function renderUavLineup(container) {
  if (!container) return;

  container.innerHTML = `
    <section class="uav-lineup reveal" id="uav-lineup" aria-labelledby="uav-lineup-title">
      <div class="uav-lineup-inner">
        <div class="eyebrow-tag">
          <span class="eyebrow-tag-dot" aria-hidden="true"></span>
          FİLO KATALOĞU
        </div>
        <h2 class="uav-lineup-title" id="uav-lineup-title">İNSANSIZ HAVA SİSTEMLERİ</h2>
        <p class="uav-lineup-lead">Keşif, gözetleme ve saha desteği için modüler platformlar. Her yapılandırma, görev tipine ve mevcut komuta kontrol ekosistemine uyum odağıyla ele alınır.</p>

        <ul class="uav-lineup-list">${vehicles.map(lineupCard).join('')}
        </ul>
        <p class="uav-lineup-count" aria-hidden="true"><span data-uav-count>1</span> / ${vehicles.length}</p>
      </div>
    </section>
  `;

  initLineupCount(container);
}

/**
 * Dar ekranda şerit yatay kayar; sayaç en solda tam görünen kartın sırasını
 * gösterir. Geniş ekranda sayaç CSS ile gizlidir.
 */
function initLineupCount(container) {
  const list = container.querySelector('.uav-lineup-list');
  const count = container.querySelector('[data-uav-count]');
  if (!list || !count) return;
  const items = [...list.children];
  let frame = 0;
  const update = () => {
    frame = 0;
    const left = list.getBoundingClientRect().left;
    const index = items.findIndex((item) => item.getBoundingClientRect().right > left + 8);
    // Sona gelindiyse son kartın sırası gösterilir.
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
    count.textContent = String(atEnd ? items.length : Math.max(index, 0) + 1);
  };
  list.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(update);
  }, { passive: true });
}
