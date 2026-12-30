(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Mobile menu
  const btn = document.querySelector('.nav__menu');
  const mnav = document.getElementById('mnav');
  btn.addEventListener('click', () => {
    const open = mnav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  });
  mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mnav.classList.remove('open'); btn.setAttribute('aria-expanded', false); btn.textContent = 'Menu';
  }));

  // Active nav link
  const links = [...document.querySelectorAll('.nav__links a')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => io.observe(s));

  if (!window.gsap || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  // Split hero name into letters
  document.querySelectorAll('.hero__name .split').forEach(el => {
    el.innerHTML = [...el.textContent].map(c => `<span class="ch">${c}</span>`).join('');
  });

  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro
    .from('.hero__top', { opacity: 0, y: -10, duration: .8 })
    .from('.hero__name .ch', { yPercent: 110, duration: 1.3, stagger: .035 }, '-=.5')
    .from('.accent-dot', { scale: 0, transformOrigin: '50% 80%', duration: .8, ease: 'back.out(3)' }, '-=.7')
    .from('.hero__grid, .hero .reveal', { opacity: 0, y: 24, duration: 1, stagger: .08 }, '-=.9')
    .from('.stat', { opacity: 0, y: 30, duration: 1, stagger: .08 }, '-=.8')
    .from('.hero__canvas', { opacity: 0, scale: .9, duration: 2.2, ease: 'power2.out' }, 0.2);

  // Count-up stats
  document.querySelectorAll('.count').forEach(el => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.to, duration: 2, ease: 'power3.out', delay: 1,
      onUpdate: () => el.textContent = Math.round(o.v) });
  });

  // Hero name drifts on scroll
  gsap.to('.hero__name', { yPercent: -18, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Section labels: line draws in
  gsap.utils.toArray('.label').forEach(l => {
    gsap.from(l, { opacity: 0, x: -20, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: l, start: 'top 88%' } });
  });

  // Generic reveals (outside the hero)
  gsap.utils.toArray('.sec .reveal').forEach(el => {
    gsap.from(el, { opacity: 0, y: 40, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  // Work cards: staggered rise + image parallax
  ScrollTrigger.batch('.w', {
    start: 'top 92%',
    onEnter: b => gsap.from(b, { opacity: 0, y: 60, duration: 1.2, stagger: .12, ease: 'power3.out' })
  });
  gsap.utils.toArray('.w__img img').forEach(img => {
    gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none',
      scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  ScrollTrigger.batch('.rows li', {
    start: 'top 95%',
    onEnter: b => gsap.from(b, { opacity: 0, x: -30, duration: .9, stagger: .07, ease: 'power3.out' })
  });

  // Marquee
  const track = document.querySelector('.marquee__track');
  track.innerHTML += track.innerHTML;
  const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
  ScrollTrigger.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top',
    onUpdate: s => gsap.to(loop, { timeScale: s.direction === 1 ? 1 : -1, duration: .4, overwrite: true }) });

  // Magnetic effect on the big email link
  const mag = document.querySelector('.big-mail');
  mag.addEventListener('pointermove', e => {
    const r = mag.getBoundingClientRect();
    gsap.to(mag, { x: (e.clientX - r.left - r.width / 2) * .12, y: (e.clientY - r.top - r.height / 2) * .25, duration: .5, ease: 'power3.out' });
  });
  mag.addEventListener('pointerleave', () => gsap.to(mag, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
})();
