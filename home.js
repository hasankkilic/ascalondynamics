
(function(){
  const ARCH = "A01";
  const FX = "embers";
  const ACCENT = "#FF7048";
  const ACCENT2 = "#FFB26D";
  const IS_LIGHT = false;
const STEPS=[{"code": "00 / UMAY", "name": "UMAY", "desc": "Kamera, gözlük, maske ve kulaklığı tek kaskta bir araya getiriyoruz"}, {"code": "01 / OPTİK", "name": "Kamera", "desc": "Gündüz kamerası · Gece kamerası · Termal kamera"}, {"code": "02 / HUD", "name": "Gözlük", "desc": "Kamera görüntülerini ve görev bilgilerini operatörün görüş alanına taşımayı hedefliyoruz"}, {"code": "03 / SES", "name": "Maske", "desc": "Sesin dışarı yayılmasını azaltarak gizli ekip iletişimini ve sesli koordinasyonu desteklemeyi amaçlıyoruz"}, {"code": "04 / İLETİŞİM", "name": "Kulaklık", "desc": "Ses ayrımı ve yön algılama, ekip iletişimi, yapay zekâyla konuşma ve ses kaydı üzerinde çalışıyoruz"}];
  const PIECES = [
    [115,18,792,500, 147,110,698, 394,33,557, 1],
    [603,566,530,418, 219,553,417, 312,659,401, 3],
    [1162,520,362,449, 612,400,228, 729,437,250, 4],
    [25,589,571,310, 166,401,476, 36,377,436, 2],
    [932,172,550,245, 146,246,437, 6,104,378, 1]
  ];
  const ease = n => { const x = Math.max(0, Math.min(1, n)); return x * x * (3 - 2 * x); };

  // 1. Build 5-piece Helmet Rig (Untouched original parts.png)
  const rig = document.getElementById('helmet-rig');
  let rigNodes = [];
  if (rig) {
    rigNodes = PIECES.map(([x,y,w,h]) => {
      const d = document.createElement('div');
      d.style.aspectRatio = w + '/' + h;
      d.style.backgroundSize = (153600 / w) + '% ' + (102400 / h) + '%';
      d.style.backgroundPosition = (x * 100 / (1536 - w)) + '% ' + (y * 100 / (1024 - h)) + '%';
      rig.appendChild(d);
      return d;
    });
  }

  function setRigState(progress, activeStep) {
    if (!rigNodes.length) return;
    PIECES.forEach((p, i) => {
      const k = typeof progress === 'number'
        ? ease(progress)
        : (activeStep === 0 ? 0 : (p[10] <= activeStep ? 1 : 0.35));
      const el = rigNodes[i];
      el.style.left = ((p[4] + (p[7] - p[4]) * k) / 10) + '%';
      el.style.top = ((p[5] + (p[8] - p[5]) * k) / 10) + '%';
      el.style.width = ((p[6] + (p[9] - p[6]) * k) / 10) + '%';
      const focused = activeStep === 0 || (p[10] === activeStep && i !== 0);
      el.style.filter = focused ? 'none' : 'brightness(0.52) saturate(0.75)';
    });
    const tEl = document.getElementById('p-title');
    const dEl = document.getElementById('p-desc');
    const cEl = document.getElementById('p-code');
    document.querySelector(".hud").hidden=activeStep!==2;const s = STEPS[activeStep] || STEPS[0];
    if (tEl) tEl.textContent = s.name;
    if (dEl) dEl.textContent = s.desc;
    if (cEl) cEl.textContent = s.code;
    document.querySelectorAll('[data-part-step]').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.partStep) === activeStep);
    });
  }

  // Initial rig state
  if (ARCH === 'A02') setRigState(0.65, 1);
  else if (ARCH !== 'A01') setRigState(0.75, 0);

  // Interactive part buttons (works across all architectures)
  document.querySelectorAll('[data-part-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.partStep);
      if (ARCH === 'A01'&&!document.body.classList.contains('still')) {
        const story = document.querySelector('.a01-story');
        const stage = document.querySelector('.a01-stage');
        if (story && stage) {
          window.scrollTo({ top: story.offsetTop + (story.offsetHeight - stage.offsetHeight) * (idx + 1) / 5.15, behavior: 'smooth' });
        }
      } else {
        setRigState(idx === 0 ? 0 : 1, idx);
        const rng = document.getElementById('explode-range');
        if (rng) rng.value = idx === 0 ? 0 : 100;
        if (ARCH === 'A03') activateSplitLayer(1);
      }
    });
  });

  // A02 Explode slider
  const explodeRange = document.getElementById('explode-range');
  if (explodeRange) {
    explodeRange.addEventListener('input', () => {
      const val = Number(explodeRange.value) / 100;
      const step = val < 0.15 ? 0 : Math.min(4, Math.ceil(val * 4));
      setRigState(val, step);
    });
  }

  // A01 Scroll-Pinned Hero -> Exploded Parts
  if (ARCH === 'A01') {
    const story = document.querySelector('.a01-story');
    const stage = document.querySelector('.a01-stage');
    const opening = document.querySelector('.a01-opening');
    const partsSec = document.querySelector('.a01-parts');
    const bar = document.getElementById('p-bar');
    function drawA01() {
      if (!story || !stage || document.body.classList.contains('still')) return;
      const maxScroll = Math.max(1, story.offsetHeight - stage.offsetHeight);
      const t = Math.max(0, Math.min(5.15, (window.scrollY - story.offsetTop) * 5.15 / maxScroll));
      const fade = ease((t - 0.04) / 0.69);
      const active = Math.max(0, Math.min(4, Math.floor(t - 0.45)));
      opening.style.opacity = String(1 - fade);
      opening.style.pointerEvents = fade > 0.55 ? 'none' : 'auto';
      partsSec.style.opacity = String(fade);
      partsSec.style.pointerEvents = fade > 0.55 ? 'auto' : 'none';
      const drop = 1 - ease(t);
      if (rig) rig.style.transform = `translate(${drop*3}%,${-drop*12}%) scale(${1 + drop*0.16}) rotate(${drop*12}deg)`;
      if (bar) bar.style.width = Math.min(100, (t / 5.15) * 100) + '%';
      PIECES.forEach((p, i) => {
        const k = ease((t - p[10] - 0.08) / 0.86);
        const el = rigNodes[i];
        if (!el) return;
        el.style.left = ((p[4] + (p[7] - p[4]) * k) / 10) + '%';
        el.style.top = ((p[5] + (p[8] - p[5]) * k) / 10) + '%';
        el.style.width = ((p[6] + (p[9] - p[6]) * k) / 10) + '%';
        el.style.filter = (active === 0 || (p[10] === active && i !== 0)) ? 'none' : 'brightness(0.5)';
      });
      document.querySelector(".hud").hidden=active!==2;const s = STEPS[active];
      const tEl = document.getElementById('p-title'), dEl = document.getElementById('p-desc'), cEl = document.getElementById('p-code');
      if (tEl) tEl.textContent = s.name;
      if (dEl) dEl.textContent = s.desc;
      if (cEl) cEl.textContent = s.code;
      document.querySelectorAll('[data-part-step]').forEach(b => b.classList.toggle('active', Number(b.dataset.partStep) === active));
    }
    window.addEventListener('scroll', () => requestAnimationFrame(drawA01), { passive: true });
    window.addEventListener("resize",drawA01); drawA01();
  }
  document.querySelectorAll('[data-gcs-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.gcsIdx;
      document.querySelectorAll('[data-gcs-idx]').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('[data-gcs-panel]').forEach(p => p.classList.toggle('active', p.dataset.gcsPanel === idx));
    });
  });

  // Video Modal
  const modal = document.getElementById('video-modal');
  const mVid = modal.querySelector('video');
modal.onclose=()=>{if(!modal.open)mVid.pause()};
document.querySelectorAll('.jump,[data-jump]').forEach(b=>b.onclick=e=>{e.preventDefault();document.body.classList.contains("still")?document.querySelector(".a01-parts").scrollIntoView():document.querySelector('[data-part-step="0"]').click()});
  document.querySelectorAll('[data-video]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!modal || !mVid) return;
      mVid.src = btn.dataset.video;
      mVid.defaultPlaybackRate=mVid.playbackRate=btn.dataset.video.includes("Umay-v")?1.5:1;modal.showModal();
      mVid.play().catch(() => {});
    });
  });
  modal?.querySelector('.modal-close')?.addEventListener('click', () => { mVid?.pause(); modal.close(); });
  modal?.addEventListener('click', e => { if (e.target === modal) { mVid?.pause(); modal.close(); } });

  // Scroll Reveal Observer
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in-view'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal-item').forEach(el => revObs.observe(el));

  // Motion Pause Toggle
  const mBtn = document.getElementById('motion-toggle');
  mBtn?.addEventListener('click', () => {
    const still = document.body.classList.toggle('still');
    mBtn.textContent = still ? '▶' : 'II';
    mBtn.setAttribute('aria-pressed', String(still));
  });

  if(matchMedia('(prefers-reduced-motion:reduce)').matches)mBtn.click();
  mBtn.addEventListener('click',()=>{if(document.body.classList.contains('still'))setRigState(1,0);else window.dispatchEvent(new Event('scroll'))});
  if(document.body.classList.contains('still'))setRigState(1,0);
  // Theme-Specific Ambient 2D Canvas Engine (Skipped on A08 which uses Three.js)
  const acv = document.getElementById('ambient-canvas');
  if (acv && ARCH !== 'A08' && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const ctx = acv.getContext('2d');
    let W = 0, H = 0;
    const resize = () => { W = acv.width = innerWidth; H = acv.height = innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const pts = Array.from({ length: 42 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35, vy: -(Math.random() * 0.45 + 0.15),
      a: Math.random() * 0.6 + 0.2
    }));
    function tick(now) {
      requestAnimationFrame(tick);
      if (document.body.classList.contains('still')) return;
      ctx.clearRect(0, 0, W, H);
      if (FX === 'radar_sweep' || FX === 'nvg_scan') {
        const cx = W * 0.72, cy = H * 0.45, rad = Math.min(W, H) * 0.42;
        ctx.strokeStyle = ACCENT; ctx.globalAlpha = 0.14; ctx.lineWidth = 1;
        [0.33, 0.66, 1].forEach(k => { ctx.beginPath(); ctx.arc(cx, cy, rad * k, 0, Math.PI * 2); ctx.stroke(); });
        const ang = (now * 0.00055) % (Math.PI * 2);
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang)*rad, cy + Math.sin(ang)*rad); ctx.globalAlpha = 0.35; ctx.stroke();
      } else if (FX === 'thermal_waves' || FX === 'titanium_beams' || FX === 'gold_caustics') {
        ctx.strokeStyle = ACCENT; ctx.lineWidth = 1;
        for (let j = 0; j < 4; j++) {
          ctx.globalAlpha = 0.08 + j * 0.02;
          ctx.beginPath();
          for (let x = 0; x <= W; x += 36) {
            const y = H * (0.25 + j * 0.18) + Math.sin(x * 0.004 + now * 0.0006 + j) * 28;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (FX === 'swiss_grid' || FX === 'blueprint' || FX === 'nordic_planes') {
        ctx.fillStyle = ACCENT; ctx.globalAlpha = IS_LIGHT ? 0.14 : 0.2;
        const off = (window.scrollY * 0.12) % 72;
        for (let x = 36; x < W; x += 144) {
          for (let y = 36 - off; y < H; y += 144) {
            ctx.fillRect(x - 4, y, 9, 1); ctx.fillRect(x, y - 4, 1, 9);
          }
        }
      }
      // Subtle floating particles/sparks
      ctx.fillStyle = ACCENT2;
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        ctx.globalAlpha = p.a * (IS_LIGHT ? 0.25 : 0.45);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(tick);
  }
})();
