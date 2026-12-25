const projects = [
  {
    name: 'Maris',
    text: 'Körfez’deki havalimanlarına yönelik İHA saldırılarını önlemeye yardımcı olmak için Maris’i geliştiriyoruz.',
    src: '/images/projects/maris.mp4',
    poster: '/images/projects/maris.jpg',
  },
  {
    name: 'Argus',
    text: 'Petrol sahalarını ve veri merkezlerini korumak için birden fazla İHA’nın birlikte çalışmasını sağlayan sürü algoritmaları geliştiriyoruz.',
    src: '/images/swarm/swarm-protection.mp4',
    poster: '/images/swarm/swarm-protection-poster.jpg',
  },
  {
    name: 'Talos',
    text: 'Açık denizdeki petrol sondaj gemilerini korumak için gemi çevresini birlikte izleyen İHA sürüleri üzerinde çalışıyoruz.',
    src: '/images/projects/ship-defence-full.mp4',
    poster: '/images/projects/talos.jpg',
  },
];

export function renderSwarmProtection(container) {
  container.innerHTML = `
    <section class="swarm" id="koruma-projeleri" aria-labelledby="swarm-title">
      <div class="swarm-inner">
        <h2 class="swarm-title" id="swarm-title">ÇALIŞTIĞIMIZ PROJELER</h2>
        ${projects.map(({name, text, src, poster}) => `
          <article class="research-project" id="${name.toLowerCase()}">
            <div><h3>${name}</h3><p>${text}</p></div>
            <video controls playsinline preload="none" width="960" height="540" aria-label="${name}" poster="${poster}" src="${src}"></video>
          </article>`).join('')}
      </div>
    </section>`;
  const films = container.querySelectorAll('video');
  // Start metadata requests only when the player is near the viewport.
  if ('IntersectionObserver' in window && !navigator.connection?.saveData) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.preload = 'metadata';
        observer.unobserve(entry.target);
      }
    }, {rootMargin:'320px 0px'});
    films.forEach(film => observer.observe(film));
  }
  for (const film of films) {
    film.addEventListener('play', () => {
      for (const other of films) if (other !== film) other.pause();
    });
  }
}
