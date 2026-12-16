/**
 * "Çözümlerimiz" — ürün ailesi. Eskiden ayrı olan "Çözümlerimiz" (3 medya
 * kartı) ve "Tek Ekosistemde Saha Kabiliyeti" (6 metin kartı) bölümleri
 * burada birleşti: her ürün tek kez, gerçek görüntüsüyle anlatılır.
 * Metinler önceki kartlardan (src/data/product-pillars.js) birebir alınmıştır.
 *
 * Medya: video kartları görünüme girince oynar (initMissionCards); GCS ve
 * YZ kartları gerçek ekran görüntüsü / sistem görselini kullanır.
 */
const cards = [
  {
    href: '/umay.html',
    media: { video: '/images/umay/umay-cinematic.mp4', poster: '/images/umay/umay-scenario-urban-web.jpg', width: 1600, height: 894 },
    status: 'GİYİLEBİLİR SİSTEM',
    tag: 'MODÜL 01',
    kicker: 'AR-HUD · SENSÖR FÜZYONU',
    title: 'UMAY',
    text: 'Kask üstü AR sistemi; termal, optik ve İHA beslemelerini tek görüş alanında birleştirir.',
    cta: "UMAY'ı İncele",
  },
  {
    href: '/insansiz-araclar.html',
    media: { video: '/images/uav/attack-card.mp4', poster: '/images/uav/attack-card-poster.jpg', width: 480, height: 376 },
    status: 'HAVA PLATFORMU',
    tag: 'MODÜL 02',
    kicker: 'İHA · DİKEY KALKIŞ · KÜÇÜK İHA',
    title: 'ÇEVRE BİRİMLERİ',
    text: 'Keşif, gözetleme ve saha desteği için göreve göre yapılandırılabilir modüler İHA platformları.',
    cta: 'İncele',
  },
  {
    href: '/gcs.html',
    media: { image: '/images/gcs/gcs-ui-card.jpg', width: 1200, height: 678 },
    status: 'Komuta Kontrol',
    tag: 'MODÜL 03',
    kicker: 'GCS',
    title: 'Yer Kontrol İstasyonu',
    text: 'Tüm platformların tek arayüzden komuta kontrolü için canlı telemetri, görev planlama ve çok platformlu koordinasyon katmanı.',
    cta: 'İncele',
  },
  {
    href: '/yapay-zeka-yazilim.html',
    media: { image: '/images/ai-software/ai-software-card.jpg', width: 1200, height: 555 },
    status: 'Yazılım Katmanı',
    tag: 'MODÜL 04',
    kicker: 'YZ ÇEKİRDEĞİ',
    title: 'Yapay Zekâ & Yazılım Katmanı',
    text: 'Mevcut donanımı yazılım güncellemeleriyle yenileyen YZ katmanı; otonom algılama, veri füzyonu ve karar desteğini sahada güncellenebilir hale getirir.',
    cta: 'İncele',
  },
  {
    href: '/ar-ge.html',
    wide: true,
    media: { video: '/images/swarm/swarm-protection.mp4', poster: '/images/swarm/swarm-protection-poster.jpg', width: 848, height: 478 },
    status: 'AR-GE',
    tag: 'MODÜL 05',
    kicker: 'SÜRÜ İHA · AĞLA YAKALAMA · KRİTİK ALTYAPI',
    title: 'KORUMA PROJELERİ',
    text: "Enerji tesisleri, gemiler ve havalimanları için çoklu İHA ile koruma ve izinsiz İHA'lara karşı yakalama projeleri.",
    cta: 'Projeleri İncele',
  },
];

function mediaHtml(media) {
  if (media.video) {
    // Dekoratif: kartın anlamı başlık ve metinde; ekran okuyucu videoyu atlar.
    return `<video class="mission-card-media" src="${media.video}" poster="${media.poster}" width="${media.width}" height="${media.height}" aria-hidden="true" muted loop playsinline preload="metadata"></video>`;
  }
  return `<img class="mission-card-media" src="${media.image}" width="${media.width}" height="${media.height}" alt="" loading="lazy" decoding="async" />`;
}

function missionCard(card) {
  return `
          <a class="mission-card${card.wide ? ' mission-card--wide' : ''}${card.media.image ? ' mission-card--still' : ''}" href="${card.href}" data-mission-card>
            ${mediaHtml(card.media)}
            <div class="mission-card-overlay" aria-hidden="true"></div>
            <span class="hud-corner hud-corner--tl" aria-hidden="true"></span>
            <span class="hud-corner hud-corner--tr" aria-hidden="true"></span>
            <span class="hud-corner hud-corner--bl" aria-hidden="true"></span>
            <span class="hud-corner hud-corner--br" aria-hidden="true"></span>
            <div class="mission-card-body">
              <div class="mission-card-head">
                <span class="hud-status"><span class="hud-status-dot" aria-hidden="true"></span>${card.status}</span>
                <span class="hud-tag">${card.tag}</span>
              </div>
              <span class="mission-card-kicker">${card.kicker}</span>
              <h3 class="mission-card-title">${card.title}</h3>
              <p class="mission-card-text">${card.text}</p>
              <span class="mission-card-cta">${card.cta} <span aria-hidden="true">→</span></span>
            </div>
          </a>`;
}

export function renderSolutions(container) {
  container.innerHTML = `
    <section class="solutions reveal" id="solutions" aria-labelledby="solutions-title">
      <div class="solutions-inner">
        <div class="eyebrow-tag">
          <span class="eyebrow-tag-dot" aria-hidden="true"></span>
          ÜRÜN AİLESİ
        </div>
        <h2 class="solutions-title" id="solutions-title">ÇÖZÜMLERİMİZ</h2>

        <div class="solutions-grid">${cards.map(missionCard).join('')}
        </div>
      </div>
    </section>
  `;

  initMissionCards(container);
}

/**
 * Performans + erişilebilirlik: video yalnızca görünümdeyken oynatılır,
 * "prefers-reduced-motion" tercihinde ilk kare sabit kalır.
 */
function initMissionCards(container) {
  const videos = container.querySelectorAll('video.mission-card-media');
  if (!videos.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // `autoplay` bilinçli olarak yok: videolar yalnızca görünüme girince
  // oynatılır; reduced-motion'da poster sabit kalır.
  if (reduceMotion) return;

  if (!('IntersectionObserver' in window)) {
    videos.forEach((video) => video.play().catch(() => {}));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.2 }
  );

  videos.forEach((video) => observer.observe(video));
}
