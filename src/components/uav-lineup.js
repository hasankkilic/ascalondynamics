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

function lineupCard(vehicle) {
  const src = vehicle.thumb || vehicle.image;
  const media = src
    ? `<img class="uav-lineup-img" src="${src}" alt="${vehicle.codeName} (${vehicle.model})" loading="lazy" decoding="async" />`
    : `<div class="uav-lineup-img uav-lineup-img--empty" aria-hidden="true"></div>`;

  return `
          <li class="uav-lineup-item">
            <a class="uav-lineup-card" href="/insansiz-araclar.html">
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
      </div>
    </section>
  `;
}
