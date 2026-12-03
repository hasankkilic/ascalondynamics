/**
 * UMAY sayfası — sistem özeti ve geliştirme planı.
 * Kaynak: ürün föyü 05A (Kasım 2026). Fiyat bilgisi bilinçli olarak yok.
 */
const umaySpecs = [
  { label: 'Tür', value: 'Kask üstü AR durumsal farkındalık sistemi (giyilebilir)' },
  { label: 'Sensör Füzyonu', value: 'Termal, optik ve İHA beslemelerinin tek AR görünümünde birleştirilmesi' },
  {
    label: 'Hedef Tespit Desteği',
    value: 'Nesne tespiti çıktılarının operatöre önceliklendirilebilir uyarı ve işaretlemeler olarak sunulması',
  },
  {
    label: 'İHA Entegrasyonu',
    value: 'Devriye İHA’sı ile kasktaki operatörü aynı veri akışında buluşturur; Ascalon İHA platformları ve sürü sistemiyle uyumlu çalışacak şekilde tasarlanır',
  },
  { label: 'Optik Başlık', value: 'UMAY HMD MK-II — çok spektrumlu optik konsepti' },
];

const roadmap = ['Sistem Temeli', 'AR Entegrasyonu', 'Saha Testi', 'Pilot Hazırlığı'];

export function renderUmaySpecs(container) {
  if (!container) return;

  container.innerHTML = `
    <section class="umay-specs reveal" id="umay-sistem" aria-labelledby="umay-specs-title">
      <div class="umay-specs-inner">
        <div class="umay-specs-head">
          <div>
            <div class="eyebrow-tag">
              <span class="eyebrow-tag-dot" aria-hidden="true"></span>
              SİSTEM ÖZETİ
            </div>
            <h2 class="umay-specs-title" id="umay-specs-title">Taktik AR Durumsal Farkındalık Sistemi</h2>
          </div>
          <span class="umay-specs-stage"><span class="hud-status-dot" aria-hidden="true"></span>MVP TAMAMLANDI</span>
        </div>

        <dl class="umay-spec-list">
          ${umaySpecs
            .map((spec) => `<div class="umay-spec"><dt>${spec.label}</dt><dd>${spec.value}</dd></div>`)
            .join('')}
        </dl>

        <div class="umay-roadmap">
          <span class="umay-roadmap-label">Geliştirme Planı</span>
          <ol class="umay-roadmap-steps">
            ${roadmap
              .map(
                (step, i) => `<li><span class="umay-roadmap-num">0${i + 1}</span><span class="umay-roadmap-name">${step}</span></li>`
              )
              .join('')}
          </ol>
        </div>
      </div>
    </section>
  `;
}
