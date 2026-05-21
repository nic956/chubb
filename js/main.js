/* ── PRODUCT TABS ─────────────────────────────────────── */
function initTabs() {
  const tabs = document.querySelectorAll('.product-tab');
  const cards = document.querySelectorAll('.product-card');

  function activateTab(cat) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === cat));
    cards.forEach(card => card.classList.toggle('visible', card.dataset.cat === cat));
  }

  tabs.forEach(tab => tab.addEventListener('click', () => activateTab(tab.dataset.tab)));

  if (tabs.length) activateTab(tabs[0].dataset.tab);

  window.switchToBoxes = () => {
    activateTab('boxes');
    const section = document.getElementById('products');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };
}

/* ── MOBILE NAV ──────────────────────────────────────── */
function initMobileNav() {
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.nav-mobile');
  const closeBtn  = document.querySelector('.nav-mobile-close');
  if (!hamburger || !mobileNav || !closeBtn) return;

  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  closeBtn.addEventListener('click', () => mobileNav.classList.remove('open'));
}

/* ── NEWSLETTER ──────────────────────────────────────── */
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    const btn   = form.querySelector('button');
    btn.textContent = 'You\'re in!';
    btn.style.background = '#D4956B';
    btn.style.color = '#3a1f14';
    input.value = '';
    input.placeholder = 'Thanks for joining!';
  });
}

/* ── REVIEWS AUTO-SCROLL ─────────────────────────────── */
function initReviewScroll() {
  const row1 = document.getElementById('reviews-row-1');
  const row2 = document.getElementById('reviews-row-2');
  if (!row1 || !row2 || typeof gsap === 'undefined') return;

  const loopW1 = () => row1.scrollWidth / 2;
  const loopW2 = () => row2.scrollWidth / 2;
  let x1 = 0, x2 = 0, paused = false;
  const speed = 0.55;

  gsap.ticker.add(() => {
    if (paused) return;
    x1 += speed;
    if (x1 >= loopW1()) x1 -= loopW1();
    gsap.set(row1, { x: -x1 });

    x2 -= speed;
    if (x2 <= -loopW2()) x2 += loopW2();
    gsap.set(row2, { x: x2 });
  });

  document.addEventListener('visibilitychange', () => { paused = document.hidden; });
}

/* ── GSAP ANIMATIONS ─────────────────────────────────── */
function initGSAP() {
  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  /* Hero entrance */
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl
    .from('.hero-badge',       { opacity: 0, y: 20, duration: 0.55, delay: 0.15 })
    .from('.hero-content h1',  { opacity: 0, y: 36, duration: 0.7  }, '-=0.25')
    .from('.hero-cta',         { opacity: 0, y: 20, duration: 0.5  }, '-=0.35')
    .from('.hero-image-wrap',  { opacity: 0, x: 56, duration: 0.85, ease: 'power2.out' }, '-=0.75');

  /* Proof bar */
  gsap.from('.proof-bar h2, .proof-stars', {
    opacity: 0, y: 24, duration: 0.6, stagger: 0.15, ease: 'power2.out',
    scrollTrigger: { trigger: '.proof-bar', start: 'top 82%' }
  });

  /* Products */
  gsap.from('.product-tabs', {
    opacity: 0, y: 20, duration: 0.5, ease: 'power2.out',
    scrollTrigger: { trigger: '.products', start: 'top 80%' }
  });

  /* Story */
  gsap.from('.story-text', {
    opacity: 0, x: -48, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { trigger: '.story', start: 'top 78%' }
  });
  gsap.from('.story-img', {
    opacity: 0, x: 48, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { trigger: '.story', start: 'top 78%' }
  });

  /* Feature pills */
  gsap.from('.feature-pill', {
    opacity: 0, y: 20, duration: 0.5, stagger: 0.1, ease: 'power2.out',
    scrollTrigger: { trigger: '.features', start: 'top 84%' }
  });

  /* More section */
  gsap.from('.more h2, .more-link', {
    opacity: 0, y: 24, duration: 0.6, stagger: 0.1, ease: 'power2.out',
    scrollTrigger: { trigger: '.more', start: 'top 82%' }
  });
  gsap.from('.more-card', {
    opacity: 0, y: 40, duration: 0.6, stagger: 0.12, ease: 'power2.out',
    scrollTrigger: { trigger: '.more-grid', start: 'top 84%' }
  });

  /* Newsletter */
  gsap.from('.newsletter-inner', {
    opacity: 0, y: 32, duration: 0.7, ease: 'power2.out',
    scrollTrigger: { trigger: '.newsletter', start: 'top 82%' }
  });

  /* Footer */
  gsap.from('.footer-brand, .footer-col', {
    opacity: 0, y: 20, duration: 0.55, stagger: 0.08, ease: 'power2.out',
    scrollTrigger: { trigger: 'footer', start: 'top 88%' }
  });

  /* Micro-interactions: product cards */
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => gsap.to(card, { y: -6, duration: 0.25, ease: 'power2.out' }));
    card.addEventListener('mouseleave', () => gsap.to(card, { y: 0,  duration: 0.3,  ease: 'power2.inOut' }));
  });

  /* Micro-interactions: more cards */
  document.querySelectorAll('.more-card').forEach(card => {
    card.addEventListener('mouseenter', () => gsap.to(card, { scale: 1.03, duration: 0.25, ease: 'power2.out' }));
    card.addEventListener('mouseleave', () => gsap.to(card, { scale: 1,    duration: 0.3,  ease: 'power2.inOut' }));
  });

  /* Micro-interactions: CTAs */
  document.querySelectorAll('.hero-cta, .more-link').forEach(btn => {
    btn.addEventListener('mouseenter', () => gsap.to(btn, { scale: 1.04, y: -2, duration: 0.2, ease: 'power2.out' }));
    btn.addEventListener('mouseleave', () => gsap.to(btn, { scale: 1,    y: 0,  duration: 0.25, ease: 'power2.inOut' }));
  });

  /* Micro-interactions: nav icons */
  document.querySelectorAll('.nav-icons button').forEach(btn => {
    btn.addEventListener('mouseenter', () => gsap.to(btn, { scale: 1.15, duration: 0.2, ease: 'power2.out' }));
    btn.addEventListener('mouseleave', () => gsap.to(btn, { scale: 1,    duration: 0.25, ease: 'power2.inOut' }));
  });
}

/* ── INIT ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initMobileNav();
  initNewsletter();
  initGSAP();
  initReviewScroll();
});
