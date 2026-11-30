/**
 * İnsansız Araçlar — "Koruma Projeleri" bölümü: kritik varlıkların
 * korunmasına yönelik Ar-Ge projeleri (enerji tesisi, Interceptor güdüm,
 * gemi, havalimanı).
 *
 * Kaynak: proje föyleri 05J / 05K / 05L (Kasım 2026) ve Ar-Ge yol haritası. Projeler geliştirme
 * aşamasındadır; metinler bilinçli olarak bu seviyede tutulur — saha
 * doğrulaması, başarı oranı veya fiyat iddiası yok. Görseller sunumdaki
 * konsept görselleridir.
 */
const projects = [
  {
    id: 'enerji-tesisi',
    stage: 'AR-GE',
    code: 'PROJE 01',
    title: 'Enerji Tesisleri İçin Sürü Koordinasyonu',
    text: 'Enerji tesisleri ve kritik altyapının güvenliği için çoklu İHA koordinasyonu. Mevcut sürü yazılımımız üzerine kuruludur.',
    image: '/images/projects/project-energy.jpg',
    facts: ['60 araçlık sürü yazılımı'],
    next: 'Tesis ortamına uyarlama ve kontrollü kavram doğrulama (PoC).',
  },
  {
    id: 'interceptor-gudum',
    stage: 'AR-GE',
    code: 'PROJE 02',
    title: 'Interceptor Otonom Güdüm Sistemi',
    text: 'Görüntü tabanlı hedef kilitleme ve takip ile Interceptor’ın pilot kontrolünden yarı-otonom güdüme geçişi.',
    image: '/images/projects/project-interceptor-guidance.jpg',
    facts: ['Görüntü tabanlı hedef kilitleme', 'Yarı-otonom güdüm'],
    next: 'Güdümlü Interceptor prototipi.',
  },
  {
    id: 'gemi-koruma',
    stage: 'AR-GE',
    code: 'PROJE 03',
    title: 'Gemiler İçin Çoklu İHA Koruması',
    text: 'Petrol tankerleri ve ticari gemilerin güvenliğine yönelik, gemi çevresinde koordineli hareket eden çoklu İHA ile koruma katmanı.',
    image: '/images/projects/project-ship.jpg',
    facts: ['3 gerçek İHA ile sürü uçuş gösterimi'],
    next: 'Deniz koşullarına uygunluk değerlendirmesi ve müşteriyle kavram doğrulama (PoC).',
  },
  {
    id: 'havalimani',
    stage: 'KONSEPT',
    code: 'PROJE 04',
    title: 'Havalimanları İçin Ağla Yakalama',
    text: "Havalimanı ve çevresindeki izinsiz İHA olaylarına karşı, tehdidi ağla yakalayarak etkisiz hale getirmeyi inceleyen proje.",
    image: '/images/projects/project-airport.jpg',
    facts: ['Kamera tabanlı algılama çalışmaları'],
    next: 'Prototip ve saha doğrulaması; ilgili kurumların yetkilendirmesine bağlı.',
  },
];

export function renderSwarmProtection(container) {
  container.innerHTML = `
    <section class="swarm" id="koruma-projeleri" aria-labelledby="swarm-title">
      <div class="swarm-inner">
        <div class="eyebrow-tag reveal">
          <span class="eyebrow-tag-dot" aria-hidden="true"></span>
          AR-GE PROJELERİ
        </div>
        <h2 class="swarm-title reveal" id="swarm-title">KRİTİK VARLIK KORUMA PROJELERİ</h2>
        <p class="swarm-lead reveal">Enerji tesisleri, gemiler ve havalimanları gibi kritik varlıkları izinsiz İHA'lara ve tehditlere karşı korumaya yönelik projeler. Hepsi mevcut sürü yazılımımız ve algılama çalışmalarımız üzerine kuruludur.</p>

        <figure class="swarm-media reveal">
          <span class="hud-corner hud-corner--tl" aria-hidden="true"></span>
          <span class="hud-corner hud-corner--tr" aria-hidden="true"></span>
          <span class="hud-corner hud-corner--bl" aria-hidden="true"></span>
          <span class="hud-corner hud-corner--br" aria-hidden="true"></span>
          <video
            class="swarm-video"
            src="/images/swarm/swarm-protection.mp4"
            poster="/images/swarm/swarm-protection-poster.jpg"
            muted
            loop
            playsinline
            preload="none"
            aria-label="Sürü İHA ile enerji tesisi koruma senaryosu"
          ></video>
        </figure>

        <div class="project-grid">
          ${projects
            .map(
              (p) => `
          <article class="project-card reveal" id="${p.id}">
            <div class="project-card-media">
              <img src="${p.image}" alt="${p.title}" loading="lazy" />
              <span class="project-card-stage"><span class="hud-status-dot" aria-hidden="true"></span>${p.stage}</span>
            </div>
            <div class="project-card-body">
              <span class="project-card-code">${p.code}</span>
              <h3 class="project-card-title">${p.title}</h3>
              <p class="project-card-text">${p.text}</p>
              <ul class="project-card-facts">
                ${p.facts.map((f) => `<li>${f}</li>`).join('')}
              </ul>
              <p class="project-card-next">
                <span class="project-card-next-label">Sonraki Aşama</span>
                ${p.next}
              </p>
            </div>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;

  initSwarmVideo(container);
}

/** Video yalnızca görünümdeyken oynar; hareket azaltma tercihinde poster kalır. */
function initSwarmVideo(container) {
  const video = container.querySelector('.swarm-video');
  if (!video) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (!('IntersectionObserver' in window)) {
    video.play().catch(() => {});
    return;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    },
    { threshold: 0.25 }
  );
  observer.observe(video);
}
