// Ascalon Ground Station v2.0.0 — ürün föyü 05D'den (Kasım 2026).
const groundStationSpecs = [
  { label: 'Platform Uyumu', value: 'Sabit kanat ve VTOL İHA platformları' },
  { label: 'Görev Planlama', value: 'Harita üzerinde waypoint tabanlı görev; PLAN / UÇUŞ / KURULUM / ANALİZ sekmeleri' },
  { label: 'Görünüm', value: 'Yan yana harita + 3B arazi görünümü; araca/göreve ortalama, iz takibi' },
  { label: 'Uçuş Komutları', value: 'ARM/DISARM, otomatik görev, bekleme, eve dönüş (RTL), otomatik iniş, pas geç, hız verme, acil motor durdurma' },
  { label: 'Uçuş Öncesi Kontrol', value: 'Otomatik kontrol listesi: otopilot ön kontrol, GPS, EKF, home konumu, sensörler, RC bağlantısı, batarya, görev yükü' },
  { label: 'Canlı Telemetri', value: 'GPS/RTK durumu, EKF, batarya, RC, eve uzaklık, kalan uçuş süresi, yapay ufuk (PFD)' },
  { label: 'Parametre Yönetimi', value: 'Seyir hızı, yatış/burun limitleri, tırmanma-alçalma hızı ve bekleme yarıçapını arayüzden okuma/yazma' },
  { label: 'Eğitim ve Prova', value: 'Yerleşik prova modu: araç uçurulmadan görev provası ve operatör eğitimi' },
  { label: 'Kayıt ve Analiz', value: 'Olay günlüğü, sistem sağlığı izleme, uçuş verisi analizi' },
  { label: 'Konum Formatları', value: 'Enlem/boylam ve MGRS askeri grid' },
];

// Görseller: Ascalon Ground Station'ın gerçek ekran görüntüleri (Aralık 2026).
const gcsCapabilities = [
  {
    title: 'Uçuş Ekranı',
    text: 'Birincil uçuş göstergesi, harita ile 3B arazi görünümü, görev ilerlemesi, uçuş öncesi hazırlık listesi ve komut paneli tek ekranda.',
    status: 'Canlı telemetri',
    image: '/images/gcs/gcs-ui-flight.jpg',
    alt: 'Ascalon Ground Station uçuş ekranı: yapay ufuk, harita, 3B arazi görünümü ve komut paneli',
    points: ['Yapay ufuk, hız ve irtifa şeritleri', 'Harita + 3B arazi yan yana görünüm', 'Hazırlık listesi ve onaylı komutlar'],
  },
  {
    title: 'Görev Planlama',
    text: 'Harita üzerinde kalkış, waypoint, loiter, iniş ve RTL adımlarıyla görev oluşturma; yüklemeden önce arazi ve rota denetimi.',
    status: 'Görev yüklendi',
    image: '/images/gcs/gcs-ui-plan.jpg',
    alt: 'Ascalon Ground Station görev planlama ekranı: waypoint tablosu ve harita üzerinde rota',
    points: ['Waypoint, geofence ve rally noktaları', 'Tarama (survey) rotası üretimi', 'Arazi açıklığı ve rota denetimi'],
  },
  {
    title: 'Telemetri ve Analiz',
    text: 'Canlı telemetri grafikleri, araç üstü uçuş kayıtlarının indirilmesi ve kara kutu oynatıcı ile uçuş sonrası değerlendirme.',
    status: 'Kayıt aktif',
    image: '/images/gcs/gcs-ui-analysis.jpg',
    alt: 'Ascalon Ground Station analiz ekranı: irtifa, yer hızı ve batarya grafikleri',
    points: ['İrtifa, hız ve batarya grafikleri', 'Uçuş kayıtları ve kara kutu oynatıcı', 'CSV olarak dışa aktarma'],
  },
  {
    title: 'Kurulum ve Güvenlik',
    text: 'RC kaybı, yer istasyonu bağlantısı ve batarya failsafe ayarları tek ekranda; her değişiklik araçtan geri okunarak doğrulanır.',
    status: 'Failsafe etkin',
    image: '/images/gcs/gcs-ui-failsafe.jpg',
    alt: 'Ascalon Ground Station kurulum ekranı: RC, yer istasyonu ve batarya failsafe ayarları',
    points: ['RC, bağlantı ve batarya failsafe', 'Uçuş modları ve RC kalibrasyonu', 'Doğrulamalı parametre yazımı'],
  },
];

export function renderGcsPage(container) {
  if (!container) return;

  container.innerHTML = `
    <section class="gcs-hero" aria-labelledby="gcs-hero-title">
      <img class="gcs-hero-bg" fetchpriority="high" src="/images/gcs/gcs-ui-hero.jpg" alt="" aria-hidden="true" />
      <div class="gcs-hero-inner">
        <div class="gcs-hero-copy reveal">
          <div class="eyebrow-tag">
            <span class="eyebrow-tag-dot" aria-hidden="true"></span>
            KONTROL ARAYÜZÜ
          </div>
          <h1 class="gcs-hero-title" id="gcs-hero-title">Tüm platformlar<br />için tek<br />komuta kontrol<br />arayüzü</h1>
          <p class="gcs-hero-text">Ascalon Ground Station; görev planlamadan canlı uçuş takibine ve uçuş sonrası analize kadar tüm İHA operasyonunu tek ekrandan yöneten, kendi geliştirdiğimiz Türkçe arayüzlü yer kontrol yazılımıdır.</p>
          <div class="gcs-hero-actions">
            <a class="gcs-primary-link" href="#gcs-capabilities">Kabiliyetleri İncele <span aria-hidden="true">→</span></a>
            <a class="gcs-secondary-link" href="/iletisim.html">İletişime Geç</a>
          </div>
        </div>
      </div>
    </section>

    <section class="gcs-overview" aria-labelledby="gcs-overview-title">
      <div class="gcs-overview-inner reveal">
        <div>
          <div class="eyebrow-tag">
            <span class="eyebrow-tag-dot" aria-hidden="true"></span>
            OPERASYON MERKEZİ
          </div>
          <h2 class="gcs-section-title" id="gcs-overview-title">Canlı telemetri,<br />görev planlama ve<br />çok platformlu<br />koordinasyon</h2>
        </div>
        <p class="gcs-section-lead">Arayüz, operatörün harita, uçuş göstergesi, telemetri ve komut panelleri arasında kopmadan çalışması için tasarlanmıştır. Sayfadaki görseller Ascalon Ground Station'ın gerçek ekran görüntüleridir.</p>
      </div>
    </section>

    <section class="gcs-specs" id="ground-station" aria-labelledby="gcs-specs-title">
      <div class="gcs-specs-inner reveal">
        <div class="eyebrow-tag">
          <span class="eyebrow-tag-dot" aria-hidden="true"></span>
          GELİŞTİRİLDİ VE ÇALIŞIR DURUMDA
        </div>
        <h2 class="gcs-section-title" id="gcs-specs-title">Ascalon Ground Station v2.0.0</h2>
        <p class="gcs-section-lead">Tüm Ascalon İHA platformlarında kullanılabilen masaüstü yer kontrol yazılımı. Uçuş öncesi otomatik kontrol listesi ve tek tıkla acil komutlar operasyon güvenliğini artırır.</p>
        <dl class="gcs-spec-list">
          ${groundStationSpecs
            .map((spec) => `<div class="gcs-spec"><dt>${spec.label}</dt><dd>${spec.value}</dd></div>`)
            .join('')}
        </dl>
      </div>
    </section>

    <section class="gcs-capabilities" id="gcs-capabilities" aria-labelledby="gcs-capabilities-title">
      <div class="gcs-capabilities-inner reveal">
        <div class="eyebrow-tag">
          <span class="eyebrow-tag-dot" aria-hidden="true"></span>
          KABİLİYETLER
        </div>
        <h2 class="gcs-section-title" id="gcs-capabilities-title">Operatörün beklediği temel kontroller</h2>
        <div class="gcs-capability-grid">
          ${gcsCapabilities
            .map(
              (item, index) => `
            <button class="gcs-capability-card${index === 0 ? ' is-active' : ''}" type="button" data-gcs-capability="${index}" aria-pressed="${index === 0}">
              <span class="gcs-capability-number">0${index + 1}</span>
              <span class="gcs-capability-status"><i aria-hidden="true"></i>${item.status}</span>
              <h3>${item.title}</h3>
              <p>${item.text}</p>
              <span class="gcs-capability-action">Ekranı aç <b aria-hidden="true">→</b></span>
            </button>`
            )
            .join('')}
        </div>
        <div class="gcs-capability-detail" data-gcs-capability-detail aria-live="polite">
          <figure class="gcs-capability-visual">
            <button type="button" class="gcs-expand" aria-label="Ekranı büyüt"><img loading="lazy" decoding="async" data-gcs-detail-image src="${gcsCapabilities[0].image}" alt="${gcsCapabilities[0].alt}" /></button>
            <figcaption>
              <span data-gcs-detail-status><i aria-hidden="true"></i>${gcsCapabilities[0].status}</span>
              <span data-gcs-detail-index>01 / 04</span>
            </figcaption>
          </figure>
          <div class="gcs-capability-detail-copy">
            <span class="gcs-capability-detail-label">SEÇİLİ MODÜL</span>
            <h3 data-gcs-detail-title>${gcsCapabilities[0].title}</h3>
            <p data-gcs-detail-text>${gcsCapabilities[0].text}</p>
            <ul data-gcs-detail-points>
              ${gcsCapabilities[0].points.map((point) => `<li>${point}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="gcs-cta" aria-labelledby="gcs-cta-title">
      <div class="gcs-cta-inner reveal">
        <h2 id="gcs-cta-title">GCS entegrasyonunu konuşalım</h2>
        <p>Mevcut İHA, sensör ve komuta kontrol yapınızı tek arayüz altında nasıl toplayabileceğimizi birlikte değerlendirelim.</p>
        <a class="gcs-primary-link" href="/iletisim.html">İletişime Geç <span aria-hidden="true">→</span></a>
      </div>
    </section>
  `;

  container.insertAdjacentHTML('beforeend', `
    <dialog class="gcs-viewer" aria-labelledby="gcs-view-name">
      <div><strong id="gcs-view-name"></strong><button type="button" aria-label="Kapat">×</button></div>
      <img alt="" />
    </dialog>`);
  initGcsCapabilities(container);
}

function initGcsCapabilities(container) {
  const cards = container.querySelectorAll('[data-gcs-capability]');
  const title = container.querySelector('[data-gcs-detail-title]');
  const text = container.querySelector('[data-gcs-detail-text]');
  const points = container.querySelector('[data-gcs-detail-points]');
  const image = container.querySelector('[data-gcs-detail-image]');
  const status = container.querySelector('[data-gcs-detail-status]');
  const index = container.querySelector('[data-gcs-detail-index]');
  if (!cards.length || !title || !text || !points || !image || !status || !index) return;

  const viewer = container.querySelector('.gcs-viewer');
  const preview = viewer.querySelector('img');
  function openView() {
    preview.src = image.src;
    preview.alt = image.alt;
    viewer.querySelector('strong').textContent = title.textContent;
    viewer.showModal();
  }
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  container.querySelector('.gcs-expand').onclick = openView;
  // Warm the four screens only as the module approaches the viewport.
  if ('IntersectionObserver' in window && !navigator.connection?.saveData) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      for (const item of gcsCapabilities) {
        const preload = new Image();
        preload.fetchPriority = 'low';
        preload.src = item.image;
      }
    }, { rootMargin: '550px' });
    observer.observe(cards[0].parentElement);
  }
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const capability = gcsCapabilities[Number(card.dataset.gcsCapability)];
      if (!capability) return;
      cards.forEach((item) => {
        const isActive = item === card;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });
      title.textContent = capability.title;
      text.textContent = capability.text;
      image.src = capability.image;
      image.alt = capability.alt;
      status.innerHTML = `<i aria-hidden="true"></i>${capability.status}`;
      index.textContent = `${String(Number(card.dataset.gcsCapability) + 1).padStart(2, '0')} / ${String(gcsCapabilities.length).padStart(2, '0')}`;
      points.innerHTML = capability.points.map((point) => `<li>${point}</li>`).join('');
      openView();
    });
  });
}
