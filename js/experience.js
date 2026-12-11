(() => {
  'use strict';
  const root = document.documentElement;
  const body = document.body;
  const intro = document.getElementById('intro');
  const main = document.getElementById('main');
  const header = document.getElementById('site-header');
  const footer = document.querySelector('.site-footer');
  const skip = document.getElementById('skip-intro');
  const replay = document.getElementById('replay-intro');
  const motionButton = document.getElementById('motion-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const lowPower = navigator.connection?.saveData ||
    (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4);
  let preference = 'on';
  try { preference = localStorage.getItem('kiana-motion') || 'on'; } catch (_) {}
  let motion = !reduced.matches && preference === 'on';
  let introActive = false;
  let introTimers = [];
  let returnFocus = main;
  let leavingTimer = 0;
  const background = [main, header, footer, document.querySelector('.skip-link'), document.getElementById('wish-toast')];

  function clearIntroTimers() {
    introTimers.forEach(clearTimeout);
    introTimers = [];
    clearTimeout(window.kianaIntroSafety);
    clearTimeout(leavingTimer);
  }
  function setBlocked(blocked) {
    background.forEach(element => { element.inert = blocked; });
  }
  function finishIntro(animate = false) {
    if (!introActive) return;
    clearIntroTimers();
    introActive = false;
    const showArrival = animate && motion && !lowPower;
    intro.classList.toggle('is-leaving', showArrival);
    root.classList.remove('intro-boot');
    setBlocked(false);
    returnFocus.focus({ preventScroll: true });
    intro.inert = true;
    intro.setAttribute('aria-hidden', 'true');
    body.classList.toggle('just-arrived', showArrival);
    try { sessionStorage.setItem('kiana-v3-arrived', '1'); } catch (_) {}
    leavingTimer = setTimeout(() => {
      intro.classList.remove('is-leaving');
      body.classList.remove('just-arrived');
    }, 1800);
    updateStarLoop();
  }
  function startIntro(manual = false) {
    clearIntroTimers();
    if (manual) window.scrollTo({ top: 0, behavior: 'instant' });
    returnFocus = manual ? replay : main;
    introActive = true;
    const still = !motion || lowPower;
    intro.classList.toggle('film-still', still);
    intro.classList.remove('is-leaving');
    body.classList.remove('just-arrived');
    intro.dataset.phase = still ? 'travel' : 'logo';
    intro.inert = false;
    intro.setAttribute('aria-hidden', 'false');
    root.classList.add('intro-boot');
    skip.focus({ preventScroll: true });
    setBlocked(true);
    updateStarLoop();
    if (!still) {
      introTimers.push(setTimeout(() => { intro.dataset.phase = 'travel'; }, 2050));
      introTimers.push(setTimeout(() => { intro.dataset.phase = 'arrival'; }, 5000));
    }
    introTimers.push(setTimeout(() => finishIntro(!still), still ? 3200 : 6400));
  }
  skip.addEventListener('click', () => finishIntro());
  replay.addEventListener('click', () => startIntro(true));
  intro.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); finishIntro(); }
    if (event.key === 'Tab') { event.preventDefault(); skip.focus(); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finishIntro();
  });

  function syncMotion() {
    motion = !reduced.matches && preference === 'on';
    body.classList.toggle('motion-off', !motion);
    root.classList.toggle('instant-scroll', !motion);
    motionButton.textContent = reduced.matches ? '已跟随系统减弱动态' : motion ? '动效 ON' : '动效 OFF';
    motionButton.setAttribute('aria-pressed', String(motion));
    motionButton.disabled = reduced.matches;
    if (!motion && introActive) finishIntro();
    updateStarLoop();
  }
  motionButton.addEventListener('click', () => {
    preference = preference === 'off' ? 'on' : 'off';
    try { localStorage.setItem('kiana-motion', preference); } catch (_) {}
    syncMotion();
  });
  reduced.addEventListener('change', syncMotion);

  const reveals = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && !lowPower) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (motion) entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08, rootMargin: '0px 0px 20px 0px' });
    reveals.forEach(element => observer.observe(element));
  }

  const audio = document.getElementById('music-audio');
  const showPlayback = () => body.classList.toggle('music-is-playing', !audio.paused && !audio.ended);
  ['playing', 'pause', 'ended', 'error', 'waiting'].forEach(name => audio.addEventListener(name, () => {
    if (name === 'waiting') body.classList.remove('music-is-playing');
    else showPlayback();
  }));

  const hero = document.getElementById('welcome');
  const art = document.getElementById('hero-art');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  hero.addEventListener('pointermove', event => {
    if (!motion || lowPower || !finePointer.matches) return;
    const rect = hero.getBoundingClientRect();
    art.style.setProperty('--parallax-x', ((event.clientX / rect.width - .5) * 13).toFixed(1) + 'px');
    art.style.setProperty('--parallax-y', (((event.clientY - rect.top) / rect.height - .5) * 9).toFixed(1) + 'px');
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    art.style.setProperty('--parallax-x', '0px');
    art.style.setProperty('--parallax-y', '0px');
  });

  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let raf = 0, width = 0, height = 0, last = 0, visible = true;
  const stars = Array.from({ length: 76 }, (_, index) => ({
    x: ((index * 73.37 + 15) % 100) / 100,
    y: ((index * 31.91 + 7) % 100) / 100,
    r: index % 9 === 0 ? 1.35 : .6,
    phase: index * 1.13,
    alpha: .22 + (index % 5) * .1
  }));
  function drawStars(time = 0) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
      const pulse = motion ? Math.sin(time * .0005 + star.phase) * .2 + .8 : 1;
      ctx.fillStyle = 'rgba(221,209,251,' + (star.alpha * pulse) + ')';
      const x = star.x * width, y = star.y * height;
      ctx.beginPath(); ctx.arc(x, y, star.r, 0, Math.PI * 2); ctx.fill();
      if (star.r > 1) {
        ctx.strokeStyle = 'rgba(203,185,239,' + star.alpha * pulse * .28 + ')';
        ctx.lineWidth = .6;
        ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y);
        ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4); ctx.stroke();
      }
    });
  }
  function starFrame(time) {
    if (time - last > 45) { drawStars(time); last = time; }
    raf = requestAnimationFrame(starFrame);
  }
  function updateStarLoop() {
    if (!ctx) return;
    cancelAnimationFrame(raf);
    raf = 0;
    if (document.hidden || !visible || introActive) return;
    drawStars();
    if (motion && !lowPower) raf = requestAnimationFrame(starFrame);
  }
  function resizeStars() {
    if (!ctx) return;
    width = hero.clientWidth; height = hero.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawStars();
  }
  if ('ResizeObserver' in window) new ResizeObserver(resizeStars).observe(hero);
  else window.addEventListener('resize', resizeStars, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; updateStarLoop(); }, { threshold: 0 }).observe(hero);
  }
  document.addEventListener('visibilitychange', updateStarLoop);
  window.addEventListener('pagehide', () => {
    if (introActive) finishIntro();
    clearIntroTimers();
    cancelAnimationFrame(raf);
    intro.classList.remove('is-leaving');
    body.classList.remove('just-arrived');
  });
  window.addEventListener('pageshow', () => { if (!introActive) setBlocked(false); updateStarLoop(); });
  resizeStars();
  syncMotion();
  if (root.classList.contains('intro-boot') && motion) startIntro();
  else {
    clearTimeout(window.kianaIntroSafety);
    root.classList.remove('intro-boot');
    intro.inert = true;
    intro.setAttribute('aria-hidden', 'true');
  }
})();
