/* VAM Coffee House v2: smooth scroll, the travelling cup, chapters, gallery, menu. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = () => innerWidth < 768;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduced && window.Lenis && hasGsap) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollToY = (y) => lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  const navH = () => parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) || 64;
  const goTo = (el) => {
    const y = el.getBoundingClientRect().top + scrollY - (el.matches('.mcat') ? navH() + 80 : 0);
    scrollToY(Math.max(0, y));
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const el = id === '#top' ? document.body : $(id);
    if (!el) return;
    e.preventDefault();
    closeSheet();
    if (id === '#top') scrollToY(0); else goTo(el);
    history.replaceState(null, '', id);
  });

  /* ---------- loader ---------- */
  const loader = $('.loader');
  const count = $('.loader__count');
  const start = performance.now();
  let loaded = document.readyState === 'complete';
  addEventListener('load', () => { loaded = true; });
  const minT = reduced ? 0 : 1100;
  const step = () => {
    const t = performance.now() - start;
    const target = loaded ? 100 : Math.min(90, t / 25);
    const n = Math.min(100, Math.round(Math.min(target, (t / Math.max(minT, 1)) * 100)));
    if (count) count.textContent = n;
    if (n >= 100 && t >= minT && loaded) return reveal();
    if (t > 6000) return reveal();
    requestAnimationFrame(step);
  };
  let revealed = false;
  function reveal() {
    if (revealed) return; revealed = true;
    loader && loader.classList.add('is-done');
    root.classList.add('is-ready');
    introCup();
    setTimeout(() => loader && loader.remove(), 1100);
  }
  requestAnimationFrame(step);

  /* ---------- the cup ---------- */
  const canvas = $('[data-stage]');
  const cup = window.VAMCup;
  const intro = { y: reduced ? 0 : -3.2, r: reduced ? 0 : -1.4 };
  const pose = { x: 0, y: innerWidth < 768 ? -0.45 : -1.55, rotY: -0.35, tiltZ: 0.14, tiltX: 0.08, scale: 1, beansY: 0, beans: 1 };
  let cupOn = false;
  function introCup() {
    if (!cupOn || reduced || !hasGsap) return;
    gsap.to(intro, { y: 0, r: 0, duration: 1.8, ease: 'expo.out', delay: 0.15 });
  }
  function applyPose() {
    if (!cupOn) return;
    const s = cup.state;
    s.x = pose.x; s.y = pose.y + intro.y; s.rotY = pose.rotY + intro.r;
    s.tiltZ = pose.tiltZ; s.tiltX = pose.tiltX; s.scale = pose.scale;
    s.beansY = pose.beansY; s.beans = pose.beans;
  }
  function startCup() {
    if (!canvas || !cup) return;
    try { cup.init(canvas); } catch (err) { canvas.remove(); return; }
    cupOn = true;
    if (hasGsap) gsap.ticker.add(applyPose); else applyPose();
    buildCupScroll();
    if (revealed) introCup();
  }
  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]) : Promise.resolve();
  fontsReady.then(startCup);

  function buildCupScroll() {
    if (!hasGsap) return;
    const vam = $('#vam');
    const W = () => cup.viewW();
    const H = () => cup.viewH;
    // hero -> chapter pose (cup rises and steps right on desktop, centres on phones)
    gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: reduced ? false : 1, invalidateOnRefresh: true } })
      .fromTo(pose,
        { x: 0, y: () => phone() ? -0.45 : -1.55, rotY: -0.35, tiltZ: 0.14, scale: () => phone() ? 0.72 : 1, beansY: 0, beans: () => phone() ? 0.7 : 1 },
        { x: () => phone() ? 0 : W() * 0.2, y: () => phone() ? H() * 0.06 : 0, rotY: Math.PI * 2, tiltZ: -0.1, scale: () => phone() ? 0.72 : 1.12, beansY: 1.4, beans: () => phone() ? 0.7 : 1, ease: 'none' });
    // through the chapters: one and a half turns, a gentle sway, beans drift up
    const ir = { immediateRender: false };
    gsap.timeline({ scrollTrigger: { trigger: vam, start: 'top top', end: 'bottom bottom', scrub: reduced ? false : 1 } })
      .fromTo(pose, { rotY: Math.PI * 2, beansY: 1.4 }, { rotY: Math.PI * 5, beansY: 4.2, ease: 'none', duration: 3, ...ir }, 0)
      .fromTo(pose, { tiltZ: -0.1 }, { tiltZ: 0.12, duration: 1, ease: 'sine.inOut', ...ir }, 0)
      .fromTo(pose, { tiltZ: 0.12 }, { tiltZ: -0.08, duration: 1, ease: 'sine.inOut', ...ir }, 1)
      .fromTo(pose, { tiltZ: -0.08 }, { tiltZ: 0.04, duration: 1, ease: 'sine.inOut', ...ir }, 2);
    // leave upward as the story slides over
    gsap.timeline({ scrollTrigger: { trigger: vam, start: 'bottom bottom', end: 'bottom top', scrub: reduced ? false : 1, invalidateOnRefresh: true } })
      .fromTo(pose, { y: () => phone() ? H() * 0.06 : 0, rotY: Math.PI * 5 }, { y: () => H() * 0.7, rotY: Math.PI * 5.6, ease: 'none', ...ir });
    ScrollTrigger.create({
      trigger: vam, start: 'top bottom', end: 'bottom top',
      onToggle: self => {
        const on = self.isActive || scrollY < innerHeight;
        cup.state.visible = on; canvas.classList.toggle('is-off', !on);
      }
    });
  }

  /* ---------- V A M chapters ---------- */
  const vam = $('[data-vam]');
  if (vam) {
    const words = $$('.vam__word', vam), chs = $$('.vam__ch', vam), thumbs = $$('.vam__thumbs button', vam);
    const colours = ['#2e4a36', '#7a3f1f', '#231713'];
    let cur = 0;
    const setCh = (i) => {
      if (i === cur) return;
      words.forEach((w, k) => { w.classList.toggle('is-on', k === i); w.classList.toggle('was', k < i); });
      chs.forEach((c, k) => c.classList.toggle('is-on', k === i));
      thumbs.forEach((t, k) => { t.classList.toggle('is-on', k === i); t.setAttribute('aria-pressed', k === i); });
      cur = i;
    };
    thumbs.forEach((t, k) => t.setAttribute('aria-pressed', k === 0));
    if (reduced || !hasGsap) {
      vam.classList.add('is-static');
      chs.forEach(c => c.classList.add('is-on'));
    } else {
      const tl = gsap.timeline({ scrollTrigger: { trigger: vam, start: 'top top', end: 'bottom bottom', scrub: 0.6,
        onUpdate: self => setCh(Math.min(2, Math.floor(self.progress * 3 + 0.0001))) } });
      tl.to(vam, { '--vam-bg': colours[0], duration: 0.6 })
        .to(vam, { '--vam-bg': colours[1], duration: 0.4 })
        .to(vam, { '--vam-bg': colours[1], duration: 0.6 })
        .to(vam, { '--vam-bg': colours[2], duration: 0.4 })
        .to(vam, { '--vam-bg': colours[2], duration: 1 });
      thumbs.forEach((t, k) => t.addEventListener('click', () => {
        const top = vam.getBoundingClientRect().top + scrollY;
        const run = vam.offsetHeight - innerHeight;
        scrollToY(top + run * ((k + 0.5) / 3));
      }));
    }
  }

  /* ---------- nav colour follows the section under it ---------- */
  const nav = $('[data-nav]');
  const themed = $$('[data-theme]');
  const navTheme = () => {
    const y = navH() / 2;
    let dark = false, under = null;
    for (const s of themed) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) { dark = s.dataset.theme === 'dark'; under = s; break; } }
    nav.classList.toggle('on-dark', dark);
    nav.classList.toggle('is-solid', !!under && !dark && !under.classList.contains('hero'));
  };
  /* ---------- action bar on phones ---------- */
  const bar = $('[data-actionbar]'), hero = $('.hero'), visit = $('#visit'), footer = $('.footer');
  const barCheck = () => {
    if (!bar) return;
    const afterHero = hero ? hero.getBoundingClientRect().bottom < 0 : true;
    const vr = visit && visit.getBoundingClientRect(), fr = footer && footer.getBoundingClientRect();
    const overVisit = (vr && vr.top < innerHeight * 0.6) && (fr && fr.bottom > 0);
    bar.classList.toggle('is-shown', afterHero && !overVisit);
  };
  let ticking = false;
  const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; navTheme(); barCheck(); }); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------- phone sheet ---------- */
  const toggle = $('.nav__toggle'), sheet = $('#sheet');
  function closeSheet() {
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu');
    nav.classList.remove('sheet-open'); lenis && lenis.start();
  }
  toggle && toggle.addEventListener('click', () => {
    if (!sheet.hidden) return closeSheet();
    sheet.hidden = false; toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', 'Close menu');
    nav.classList.add('sheet-open'); lenis && lenis.stop();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $$('[data-reveal], [data-lines], [data-word]').forEach(el => io.observe(el));

  /* ---------- good food, good mood: lines slide against each other ---------- */
  if (hasGsap && !reduced) {
    $$('[data-slide] .sl').forEach(el => {
      const d = +el.dataset.dir || 1;
      gsap.fromTo(el, { xPercent: -12 * d }, { xPercent: 12 * d, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* ---------- gallery ---------- */
  const galStage = $('[data-gal-stage]');
  const galThumbs = $$('[data-gallery] button');
  const shots = galThumbs.map(b => { const i = $('img', b); return { src: i.dataset.full, alt: i.alt }; });
  let gi = 0;
  const showShot = (i) => {
    i = (i + shots.length) % shots.length;
    if (i === gi && $('.gallery__img', galStage)) return;
    const old = $$('.gallery__img', galStage);
    const img = new Image();
    img.className = 'gallery__img'; img.alt = shots[i].alt;
    const base = shots[i].src.replace(/\.webp$/, '');
    img.src = base + '.webp';
    galStage.appendChild(img);
    const go = () => requestAnimationFrame(() => requestAnimationFrame(() => {
      img.classList.add('is-on');
      setTimeout(() => old.forEach(o => o.remove()), reduced ? 0 : 1150);
    }));
    img.decode ? img.decode().then(go, go) : go();
    galThumbs.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-pressed', k === i); });
    gi = i;
  };
  galThumbs.forEach((b, k) => {
    b.setAttribute('aria-label', 'Show: ' + shots[k].alt);
    b.setAttribute('aria-pressed', k === 0);
    b.addEventListener('click', () => showShot(k));
  });

  /* ---------- lightbox ---------- */
  const lb = $('[data-lb]');
  if (lb) {
    const lbImg = $('.lb__fig img', lb), lbCount = $('.lb__count', lb);
    let li = 0, lastFocus = null;
    const paint = () => { lbImg.removeAttribute('srcset'); lbImg.src = shots[li].src; lbImg.alt = shots[li].alt; lbCount.textContent = `${li + 1} / ${shots.length}`; };
    const open = (i) => {
      li = i; paint(); lastFocus = document.activeElement;
      lb.hidden = false; lenis && lenis.stop();
      requestAnimationFrame(() => lb.classList.add('is-open'));
      if (!reduced && lbImg.animate) lbImg.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.23,1,.32,1)' });
      $('.lb__close', lb).focus();
    };
    const close = () => {
      lb.classList.remove('is-open'); lb.hidden = true; lenis && lenis.start();
      showShot(li); lastFocus && lastFocus.focus();
    };
    const nav2 = (d) => { li = (li + d + shots.length) % shots.length; paint(); };
    $('[data-gal-open]') && $('[data-gal-open]').addEventListener('click', () => open(gi));
    $('.lb__close', lb).addEventListener('click', close);
    $('.lb__prev', lb).addEventListener('click', () => nav2(-1));
    $('.lb__next', lb).addEventListener('click', () => nav2(1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') nav2(1);
      else if (e.key === 'ArrowLeft') nav2(-1);
      else if (e.key === 'Tab') {
        const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let sx = null;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) nav2(dx < 0 ? 1 : -1); sx = null; });
  }

  /* ---------- menu tabs follow the scroll ---------- */
  const tabs = $('[data-menu-tabs]');
  if (tabs) {
    const links = $$('a', tabs), ink = $('.menu__ink', tabs), frame = $('[data-menu-frame]');
    const cats = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    let active = null;
    const setTab = (id) => {
      if (id === active) return; active = id;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + id;
        a.setAttribute('aria-current', on ? 'true' : 'false');
        if (on) {
          if (ink) ink.style.transform = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth / 100})`;
          const l = a.offsetLeft - tabs.clientWidth / 2 + a.offsetWidth / 2;
          tabs.scrollTo({ left: l, behavior: reduced ? 'auto' : 'smooth' });
        }
      });
      if (frame) $$('img', frame).forEach(img => img.classList.toggle('is-on', img.dataset.for === id));
    };
    const mio = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) setTab(e.target.id); });
    }, { rootMargin: '-35% 0px -60% 0px' });
    cats.forEach(c => mio.observe(c));
    if (cats[0]) setTab(cats[0].id);
    addEventListener('resize', () => { const a = active; active = null; a && setTab(a); });
  }

  if (hasGsap) addEventListener('load', () => ScrollTrigger.refresh());
})();
