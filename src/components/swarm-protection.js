/**
 * İnsansız Araçlar — "Sürü Görevleri" bölümü: çoklu İHA ile kritik enerji
 * varlıklarının (tankerler, petrol tesisleri) korunması projesi.
 *
 * Proje ön doğrulama aşamasındadır; metinler bilinçli olarak bu seviyede
 * tutulur (saha doğrulaması iddiası yok). Rakamlar proje föyünden
 * alınmıştır: 3 gerçek İHA ile sürü uçuş gösterimi, 60 araca kadar sürü
 * yönetimi (simülasyon ortamında). Durum değişince yalnızca `facts` güncellenir.
 */
const facts = [
  { value: '3', label: 'Gerçek İHA ile sürü uçuş gösterimi' },
  { value: '60', label: 'Araca kadar sürü yönetimi senaryosu' },
];

export function renderSwarmProtection(container) {
  container.innerHTML = `
    <section class="swarm" id="suru-koruma" aria-labelledby="swarm-title">
      <div class="swarm-inner">
        <div class="eyebrow-tag reveal">
          <span class="eyebrow-tag-dot" aria-hidden="true"></span>
          SÜRÜ GÖREVLERİ
        </div>
        <h2 class="swarm-title reveal" id="swarm-title">SÜRÜ İHA İLE KRİTİK VARLIK KORUMASI</h2>
        <p class="swarm-lead reveal">Petrol tankerleri ve enerji tesisleri gibi kritik varlıkların çevresinde koordineli hareket eden çoklu İHA ile erken tespit ve koruma katmanı oluşturmayı hedefleyen proje. Mevcut sürü yazılımımız, projenin araştırma ve doğrulama temelini oluşturur.</p>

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
            aria-label="Sürü İHA koruma senaryosu görüntüsü"
          ></video>
        </figure>

        <dl class="swarm-facts">
          ${facts
            .map(
              (f) => `
          <div class="swarm-fact reveal">
            <dt class="swarm-fact-value">${f.value}</dt>
            <dd class="swarm-fact-label">${f.label}</dd>
          </div>`
            )
            .join('')}
        </dl>

        <p class="swarm-next reveal">
          <span class="swarm-next-label">Sonraki Aşama</span>
          Deniz koşullarına uygunluk değerlendirmesi ve müşteriyle kavram doğrulama (PoC) çalışması.
        </p>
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
