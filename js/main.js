/* ── PRODUCT TABS ─────────────────────────────────────── */
function initTabs() {
  const tabs = document.querySelectorAll('.product-tab');
  const cards = document.querySelectorAll('.product-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.tab;
      cards.forEach(card => {
        if (card.dataset.cat === cat) {
          card.classList.add('visible');
        } else {
          card.classList.remove('visible');
        }
      });
    });
  });

  // activate first tab
  if (tabs.length) tabs[0].click();
}

/* ── REVIEW CAROUSEL ─────────────────────────────────── */
function initReviewCarousel() {
  const carousel = document.querySelector('.review-carousel');
  const prevBtn = document.querySelector('.review-prev');
  const nextBtn = document.querySelector('.review-next');
  if (!carousel || !prevBtn || !nextBtn) return;

  const scrollAmount = 296;

  nextBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
  prevBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });
}

/* ── MOBILE NAV ──────────────────────────────────────── */
function initMobileNav() {
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.nav-mobile');
  const closeBtn = document.querySelector('.nav-mobile-close');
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
    const btn = form.querySelector('button');
    btn.textContent = 'You\'re in!';
    btn.style.background = '#D4956B';
    btn.style.color = '#3a1f14';
    input.value = '';
    input.placeholder = 'Thanks for joining!';
  });
}

/* ── SCROLL FADE-IN ──────────────────────────────────── */
function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

/* ── INIT ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initReviewCarousel();
  initMobileNav();
  initNewsletter();
  initFadeIn();
});
