(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Mobile menu
  const btn = document.querySelector('.nav__menu');
  const mnav = document.getElementById('mnav');
  const close = () => { mnav.classList.remove('open'); btn.setAttribute('aria-expanded', false); btn.textContent = 'Menu'; };
  btn.addEventListener('click', () => {
    const open = mnav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  });
  mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));

  // Highlight the current section in the nav
  const links = [...document.querySelectorAll('.nav__links a')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => spy.observe(s));

  if (!window.gsap || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  // Hero: name rises letter by letter
  document.querySelectorAll('.hero__name .split').forEach(el => {
    el.innerHTML = [...el.textContent].map(c => `<span class="ch">${c}</span>`).join('');
  });
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('.hero__hi', { opacity: 0, y: 12, duration: .8 })
    .from('.hero__name .ch', { yPercent: 110, duration: 1.3, stagger: .035 }, '-=.5')
    .from('.accent-dot', { scale: 0, transformOrigin: '50% 80%', duration: .8, ease: 'back.out(3)' }, '-=.7')
    .from('.hero__lead, .hero__actions', { opacity: 0, y: 24, duration: 1, stagger: .1 }, '-=.8')
    .from('.facts li', { opacity: 0, y: 24, duration: .9, stagger: .08 }, '-=.7')
    .from('.hero__canvas', { opacity: 0, scale: .9, duration: 2.2, ease: 'power2.out' }, .2);

  document.querySelectorAll('.count').forEach(el => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.to, duration: 2, ease: 'power3.out', delay: 1,
      onUpdate: () => { el.textContent = Math.round(o.v); } });
  });

  gsap.to('.hero__name', { yPercent: -15, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Section reveals
  gsap.utils.toArray('.kicker').forEach(k => gsap.from(k, { opacity: 0, x: -16, duration: .8, ease: 'power3.out',
    scrollTrigger: { trigger: k, start: 'top 90%' } }));
  gsap.utils.toArray('.reveal').forEach(el => gsap.from(el, { opacity: 0, y: 36, duration: 1.1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 90%' } }));

  // Work: cards rise in pairs, screenshots drift slightly
  ScrollTrigger.batch('.w', { start: 'top 92%',
    onEnter: b => gsap.from(b, { opacity: 0, y: 60, duration: 1.2, stagger: .12, ease: 'power3.out' }) });
  gsap.utils.toArray('.w__img img').forEach(img => gsap.fromTo(img, { yPercent: -3 }, { yPercent: 3, ease: 'none',
    scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } }));

  // Email link leans toward the cursor
  const mag = document.querySelector('.big-mail');
  mag.addEventListener('pointermove', e => {
    const r = mag.getBoundingClientRect();
    gsap.to(mag, { x: (e.clientX - r.left - r.width / 2) * .1, y: (e.clientY - r.top - r.height / 2) * .2, duration: .5, ease: 'power3.out' });
  });
  mag.addEventListener('pointerleave', () => gsap.to(mag, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
})();
