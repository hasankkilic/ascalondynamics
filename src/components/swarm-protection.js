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
    image: '/images/projects/project-ship-loop-poster.jpg',
    // Kartta sessiz döngü; "Senaryoyu İzle" ile tam senaryo (sesli) açılır.
    loop: '/images/projects/project-ship-loop.mp4',
    film: {
      src: '/images/projects/ship-defence-full.mp4',
      poster: '/images/projects/ship-defence-full-poster.jpg',
    },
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
              ${
                p.loop
                  ? `<video class="project-card-video" src="${p.loop}" poster="${p.image}" muted loop playsinline preload="none" aria-label="${p.title}"></video>`
                  : `<img src="${p.image}" alt="${p.title}" loading="lazy" />`
              }
              <span class="project-card-stage"><span class="hud-status-dot" aria-hidden="true"></span>${p.stage}</span>
              ${
                p.film
                  ? `<button class="project-card-play" type="button" data-film-src="${p.film.src}" data-film-poster="${p.film.poster}" data-film-title="${p.title}">
                <span class="project-card-play-icon" aria-hidden="true">▶</span>Senaryoyu İzle
              </button>`
                  : ''
              }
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

      <dialog class="film-dialog" aria-labelledby="film-dialog-title">
        <div class="film-dialog-frame">
          <div class="film-dialog-head">
            <span class="film-dialog-title" id="film-dialog-title"></span>
            <button class="film-dialog-close" type="button" aria-label="Kapat">✕</button>
          </div>
          <video class="film-dialog-video" controls playsinline preload="none"></video>
        </div>
      </dialog>
    </section>
  `;

  initSwarmVideo(container);
  initCardLoops(container);
  initFilmDialog(container);
}

/** Kart döngü videoları yalnızca görünümdeyken oynar. */
function initCardLoops(container) {
  const videos = container.querySelectorAll('.project-card-video');
  if (!videos.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (!('IntersectionObserver' in window)) {
    videos.forEach((v) => v.play().catch(() => {}));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) target.play().catch(() => {});
        else target.pause();
      });
    },
    { threshold: 0.3 }
  );
  videos.forEach((v) => observer.observe(v));
}

/** "Senaryoyu İzle" → tam senaryo videosunu sesli olarak büyük oynatıcıda açar. */
function initFilmDialog(container) {
  const dialog = container.querySelector('.film-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const video = dialog.querySelector('.film-dialog-video');
  const title = dialog.querySelector('.film-dialog-title');

  container.querySelectorAll('.project-card-play').forEach((btn) => {
    btn.addEventListener('click', () => {
      title.textContent = btn.closest('.project-card')?.querySelector('.project-card-title')?.textContent || '';
      video.poster = btn.dataset.filmPoster || '';
      video.src = btn.dataset.filmSrc;
      dialog.showModal();
      video.play().catch(() => {});
    });
  });

  const close = () => dialog.close();
  dialog.querySelector('.film-dialog-close').addEventListener('click', close);
  // Çerçeve dışına (arka plana) tıklayınca kapan.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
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
