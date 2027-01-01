
(function(){
  const ARCH = "A01";
  const coarsePointer = matchMedia('(pointer: coarse)').matches;
  const FX = "embers";
  const ACCENT = "#FF7048";
  const ACCENT2 = "#FFB26D";
  const IS_LIGHT = false;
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
      el.style.transform = '';
      el.style.left = ((p[4] + (p[7] - p[4]) * k) / 10) + '%';
      el.style.top = ((p[5] + (p[8] - p[5]) * k) / 10) + '%';
      el.style.width = ((p[6] + (p[9] - p[6]) * k) / 10) + '%';
      const focused = activeStep === 0 || (p[10] === activeStep && i !== 0);
      el.style.filter = focused ? 'none' : 'brightness(0.52) saturate(0.75)';
    });
    displayPart(activeStep);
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
    // Scroll defines the destination. Elapsed time limits the motion, even on a fling.
    const end = 5.15, descentRate = 2.4, separationRate = 1.32;
    let frame = 0, previous = 0, release = 0;
    let distance, origin, height;
    const nativeTouch = coarsePointer && !!opening && !!document.getElementById('saha');
    // Native snap stops limit momentum without writing to the scroll position.
    const markers = [];
    if (nativeTouch) {
      for (let i = 0; i <= 5; i++) {
        const marker = document.createElement('span');
        marker.className = 'part-stop';
        marker.setAttribute('aria-hidden', 'true');
        story.appendChild(marker);
        markers.push(marker);
      }
    }
    function measure() {
      height = stage.offsetHeight;
      origin = story.offsetTop;
      distance = Math.max(1, story.offsetHeight - height);
      markers.forEach((marker, i) => {
        const top = i * distance / end + 'px';
        if (marker.style.top !== top) marker.style.top = top;
      });
    }
    measure();
    if (nativeTouch) document.documentElement.classList.add("touch-story");
    const destination = () => Math.min(end, Math.max(0, (scrollY - origin) * end / distance));
    let position = destination();
    rig.style.transition = 'none';
    const steps=document.querySelectorAll('[data-part-step]');
    let lastActive=-1;
    function paint(t) {
      const fade = !opening ? 1 : ease((t - 0.02) / 0.79);
      const active = Math.max(0, Math.min(4, Math.floor(t - 0.45)));
      if(opening)opening.style.opacity = String(1 - fade);
      if(opening)opening.style.pointerEvents = fade > 0.55 ? 'none' : 'auto';
      partsSec.style.opacity = String(fade);
      partsSec.style.pointerEvents = fade > 0.55 ? 'auto' : 'none';
      const drop = opening ? 1 - ease(t) : 0;
      if (rig) rig.style.transform = `translate(${drop*3}%,${-drop*23}%) scale(${1 + drop*0.16}) rotate(${drop*12}deg)`;
      if (bar) bar.style.width = Math.min(100, (t / 5.15) * 100) + '%';
      PIECES.forEach((p, i) => {
        const k = ease((t - p[10] - 0.08) / 0.86);
        const el = rigNodes[i];
        if (!el) return;
        if(lastActive<0){
          el.style.left=p[4]/10+'%';
          el.style.top=p[5]/10+'%';
          el.style.width=p[6]/10+'%';
          el.style.transformOrigin='0 0';
        }
        const x=(p[7]-p[4])*100*k/p[6], y=(p[8]-p[5])*100*k*p[2]/(p[6]*p[3]);
        el.style.transform='translate3d('+x+'%,'+y+'%,0) scale('+(1+(p[9]/p[6]-1)*k)+')';
        if(lastActive!==active)el.style.filter = (active === 0 || (p[10] === active && i !== 0)) ? 'none' : 'brightness(0.5)';
      });
      if(lastActive===active)return;
      lastActive=active;
      displayPart(active);
      steps.forEach(b => b.classList.toggle('active', Number(b.dataset.partStep) === active));
    }
    function queue() {
      if (!frame && !document.body.classList.contains('still')) frame = requestAnimationFrame(advance);
    }
    // Limit one fling to one chapter. Do not intercept links, keyboard navigation
    // or the scrollbar. Re-measure on each new gesture (captions can expand).
    if (!nativeTouch && opening && document.getElementById('saha')) {
      const nav = document.querySelector('.site-nav');
      const sections = document.querySelectorAll('#saha,#filo,#gcs,#suru,#suru .three,#iletisim');
      let bounds, lastWheel = -Infinity, direction = 0;
      let reachedAt = null, lastMagnitude = 0;
      function clearGesture() {
        bounds = null;
        lastWheel = -Infinity;
      }
      function limits() {
        const y = scrollY;
        const top = nav.getBoundingClientRect().bottom + 12;
        const stops = [0];
        if (!document.body.classList.contains('still')) {
          for (let i=1; i<=5; i++) stops.push(origin + distance * i / end);
        }
        for (const section of sections) {
          const padding = parseFloat(getComputedStyle(section).paddingTop);
          stops.push(y + section.getBoundingClientRect().top - Math.max(0, top - padding));
        }
        return {
          recordings: stops[stops.length - sections.length],
          min: stops.filter(s => s < y - 8).at(-1) ?? 0,
          max: stops.find(s => s > y + 8) ?? Infinity
        };
      }
      function clampScroll(y) {
        // While the helmet is finishing, never scroll the underlying page past
        // the first recording. A fresh gesture can continue after it releases.
        const max = stage.hasAttribute('data-holding')
          ? Math.min(bounds.max, bounds.recordings) : bounds.max;
        return Math.round(Math.max(bounds.min, Math.min(y, max)));
      }
      function nested(e) {
        return e.target.closest('dialog, .menu[open], .locale[open], textarea, select, [contenteditable]');
      }
      window.addEventListener('wheel', e => {
        if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || nested(e)) {
          clearGesture();
          return;
        }
        const now = performance.now();
        const sign = Math.sign(e.deltaY);
        const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
        const magnitude = Math.abs(delta);
        const next = scrollY + delta;
        // Hold a boundary briefly, never extend the hold on every wheel event.
        // A sustained wheel or a new push must advance without a forced pause.
        const fresh = !bounds || now - lastWheel > 150 || direction !== sign;
        if (fresh) {
          bounds = limits();
          reachedAt = null;
        }
        const edge = sign > 0 ? bounds.max : bounds.min;
        if (sign * (next - edge) >= 0) {
          if (reachedAt === null) reachedAt = now;
          const continuing = magnitude >= lastMagnitude;
          if (now - reachedAt >= 320 && continuing && Math.abs(scrollY - edge) <= 8) {
            bounds = limits();
            reachedAt = null;
          }
        }
        lastMagnitude = magnitude;
        lastWheel = now;
        direction = sign;
        if (e.cancelable && (next > bounds.max || next < bounds.min || stage.hasAttribute('data-holding'))) {
          e.preventDefault();
          window.scrollTo({top:clampScroll(next),behavior:'instant'});
        }
      },{passive:false});
      // Hybrid devices can switch from a mouse to touch at any time.
      window.addEventListener('touchstart', clearGesture, {passive:true});
      window.addEventListener('scroll', () => {
        if (!bounds || performance.now() - lastWheel > 450) return;
        const y = clampScroll(scrollY);
        if (Math.abs(y - scrollY) > 1) window.scrollTo({top:y,behavior:'instant'});
      },{passive:true});
      for (const type of ['click','keydown','pointerdown','hashchange','pageshow']) {
        window.addEventListener(type, clearGesture, true);
      }
    }
    function pin() {
      if (stage.hasAttribute('data-holding')) return;
      stage.setAttribute('data-holding','');
      Object.assign(stage.style,{position:'fixed', inset:'0 0 auto', zIndex:'3'});
    }
    function unpin() {
      if (!stage.hasAttribute('data-holding')) return;
      stage.removeAttribute('data-holding');
      for (const key of ['position','inset','z-index','transform']) stage.style.removeProperty(key);
      release = 0;
    }
    function advance(now) {
      frame = 0;
      if (document.body.classList.contains('still')) { unpin(); previous = 0; return; }
      const dt = previous ? Math.min(.04, (now - previous) / 1000) : 1 / 60;
      previous = now;
      const target = destination();
      const gap = target - position;
      const rate = gap < 0 ? 2.35 : position < 1 ? descentRate : separationRate;
      // Keep up with repeated swipes before the sticky region leaves the screen.
      const speed = nativeTouch ? Math.max(rate, Math.min(3.5, Math.abs(gap) * 2)) : rate;
      const step = Math.min(speed * dt, Math.abs(gap) * (1 - Math.exp(-12 * dt)));
      position = Math.abs(gap) < .001 ? target : position + Math.sign(gap) * step;
      paint(position);

      // Keep the story visible if a scroll gesture crosses the entire sticky region.
      // The document remains natively scrollable. Never change the user's scroll position.
      const over = Math.min(height, scrollY - origin - distance);
      if (!nativeTouch && over > 0 && (position < end || stage.hasAttribute('data-holding'))) {
        if (position === end) release = Math.min(over, release + height * dt * 2.6);
        if (release < over) {
          pin();
          stage.style.transform = 'translateY(' + (-release) + 'px)';
        } else unpin();
      } else unpin();
      if (position !== target || stage.hasAttribute('data-holding')) queue();
      else previous = 0;
    }
    function reset() {
      unpin();
      previous = 0;
      measure();
      position = destination();
      if (!document.body.classList.contains('still')) paint(position);
    }
    window.addEventListener('scroll',()=>{
      if (document.body.classList.contains('still')) return;
      if (!nativeTouch && scrollY > origin + distance && position < end) pin();
      if (destination() !== position || stage.hasAttribute('data-holding')) queue();
    },{passive:true});
    window.addEventListener('resize',()=>{measure();queue()});
    window.addEventListener('pageshow',event=>{if(event.persisted)reset()});
    window.addEventListener('hashchange',reset);
    document.getElementById("motion-toggle")?.addEventListener('click',()=>queueMicrotask(reset));
    reset();
  }
  if(document.querySelector(".standalone")){
    if(matchMedia("(prefers-reduced-motion:reduce)").matches){document.body.classList.add("still");setRigState(0,0)}
    return;
  }
  document.querySelectorAll("[data-gcs-idx]").forEach(btn => {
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

  if (document.body.classList.contains('still')) {
    // The startup timeout already switched to the static layout.
    mBtn.textContent = '▶';
    mBtn.setAttribute('aria-pressed', 'true');
  } else if (matchMedia('(prefers-reduced-motion:reduce)').matches) mBtn.click();
  mBtn.addEventListener('click',()=>{if(document.body.classList.contains('still'))setRigState(1,0);else window.dispatchEvent(new Event('scroll'))});
  if(document.body.classList.contains('still'))setRigState(1,0);
  if (window.releaseIntro) {
    const helmet = new Image();
    helmet.src = '/previews/parts-1536.webp';
    const ready = () => window.releaseIntro?.(true);
    helmet.decode().then(ready, ready);
  }
  // Theme-Specific Ambient 2D Canvas Engine (Skipped on A08 which uses Three.js)
  const acv = document.getElementById('ambient-canvas');
  if (acv && ARCH !== 'A08' && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const ctx = acv.getContext('2d');
    let W = 0, H = 0;
    const resize = () => { W = acv.width = innerWidth; H = acv.height = innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const pts = Array.from({ length: coarsePointer ? 16 : 42 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35, vy: -(Math.random() * 0.45 + 0.15),
      a: Math.random() * 0.6 + 0.2
    }));
    let lastTick=0;
    function tick(now) {
      requestAnimationFrame(tick);
      if (document.body.classList.contains('still') || now-lastTick<(coarsePointer ? 50 : 32) || modal.open) return;
      const dt=Math.min(3,(now-lastTick)/16.67);lastTick=now;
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
        p.x += p.vx*dt; p.y += p.vy*dt;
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
